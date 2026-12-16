// lib/readingPassage.js
// Pure helpers (no React): quote matching, trimming the passage to the lines the
// questions actually use, and answer checking.

const CHAR_MAP = {
  "\u2018": "'",
  "\u2019": "'",
  "\u201C": '"',
  "\u201D": '"',
  "\u2013": "-",
  "\u2014": "-",
};

// Lower-cases, unifies curly quotes/dashes and collapses whitespace, while
// remembering where every output character came from in the original text.
function normalise(text) {
  let out = "";
  const map = [];
  let lastSpace = false;
  for (let i = 0; i < text.length; i++) {
    let ch = CHAR_MAP[text[i]] ?? text[i];
    if (/\s/.test(ch)) {
      if (lastSpace) continue;
      ch = " ";
      lastSpace = true;
    } else {
      lastSpace = false;
    }
    for (const c of ch.toLowerCase()) {
      out += c;
      map.push(i);
    }
  }
  return { out, map };
}

// Returns [start, end) of `quote` inside `text` (original offsets) or null.
export function findQuote(text, quote) {
  if (!quote) return null;
  const hay = normalise(text);
  const needle = normalise(quote).out.trim();
  if (!needle) return null;
  const at = hay.out.indexOf(needle);
  if (at === -1) return null;
  return [hay.map[at], hay.map[at + needle.length - 1] + 1];
}

// Splits raw passage text into paragraphs. Handles both "[Paragraph A] text"
// and a lone "A" line followed by the paragraph text.
export function parsePassage(text) {
  const blocks = text
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean);
  const paras = [];
  let pending = null;
  for (const b of blocks) {
    if (/^[A-I]$/.test(b)) {
      pending = b;
      continue;
    }
    const m = b.match(/^\[Paragraph ([A-Z])\]\s*/);
    if (m) {
      paras.push({ label: m[1], text: b.slice(m[0].length) });
    } else {
      paras.push({ label: pending, text: b });
    }
    pending = null;
  }
  return paras;
}

function sentenceStart(text, from) {
  const head = text.slice(0, from);
  const re = /[.!?]["'\u2019\u201D)]*\s+/g;
  let last = 0;
  let m;
  while ((m = re.exec(head))) last = m.index + m[0].length;
  return last;
}

function sentenceEnd(text, to) {
  const re = /[.!?]["'\u2019\u201D)]*(?=\s|$)/g;
  re.lastIndex = Math.max(to - 1, 0);
  const m = re.exec(text);
  return m ? m.index + m[0].length : text.length;
}

export function mergeRanges(ranges) {
  const sorted = [...ranges].sort((a, b) => a.start - b.start);
  const out = [];
  for (const r of sorted) {
    const prev = out[out.length - 1];
    if (prev && r.start < prev.end) {
      prev.end = Math.max(prev.end, r.end);
      prev.ns.push(...r.ns);
    } else {
      out.push({ start: r.start, end: r.end, ns: [...r.ns] });
    }
  }
  return out;
}

/**
 * Builds the trimmed passage view.
 *  mode "sentence"  -> starts at the first sentence any answer uses, ends at the last one
 *  mode "paragraph" -> whole paragraphs from the first to the last one used
 * Falls back to the full passage when no answer has a findable `quote`.
 * Each returned paragraph: { pi, label, text, ranges: [{ start, end, ns: [questionNumbers] }] }
 */
export function getPassageView(passageText, answers, mode = "sentence") {
  const paras = parsePassage(passageText);
  const hits = [];

  Object.entries(answers ?? {}).forEach(([n, data]) => {
    const quote =
      data && typeof data === "object" && !Array.isArray(data)
        ? data.quote
        : null;
    if (!quote) return;
    // A quote may skip text with "..." — each piece is searched on its own.
    const pieces = quote
      .split(/\s*(?:\.{3}|\u2026)\s*/)
      .map((x) => x.trim())
      .filter(Boolean);
    let found = false;
    for (const piece of pieces) {
      for (let pi = 0; pi < paras.length; pi++) {
        const r = findQuote(paras[pi].text, piece);
        if (r) {
          hits.push({ pi, start: r[0], end: r[1], n: Number(n) });
          found = true;
          break;
        }
      }
    }
    if (!found && process.env.NODE_ENV !== "production") {
      console.warn(`[practice] quote for Q${n} was not found in the passage`);
    }
  });

  if (!hits.length) {
    return paras.map((p, pi) => ({ pi, ...p, ranges: [] }));
  }

  const first = hits.reduce((a, b) =>
    b.pi < a.pi || (b.pi === a.pi && b.start < a.start) ? b : a,
  );
  const last = hits.reduce((a, b) =>
    b.pi > a.pi || (b.pi === a.pi && b.end > a.end) ? b : a,
  );

  const view = [];
  for (let pi = first.pi; pi <= last.pi; pi++) {
    const p = paras[pi];
    let from = 0;
    let to = p.text.length;
    if (mode === "sentence") {
      if (pi === first.pi) from = sentenceStart(p.text, first.start);
      if (pi === last.pi) to = sentenceEnd(p.text, last.end);
    }
    view.push({
      pi,
      label: p.label,
      text: p.text.slice(from, to),
      ranges: hits
        .filter((h) => h.pi === pi)
        .map((h) => ({ start: h.start - from, end: h.end - from, ns: [h.n] })),
    });
  }
  return view;
}

// Works for plain answers, arrays of accepted answers and the rich
// { answer, explanation, location, quote } format.
export function checkAnswer(user, data) {
  const correct =
    data && typeof data === "object" && !Array.isArray(data)
      ? data.answer
      : data;
  const clean = (s) => String(s ?? "").trim().toLowerCase().replace(/\s+/g, " ");
  const u = clean(user);
  if (!u) return false;
  return (Array.isArray(correct) ? correct : [correct]).some(
    (c) => clean(c) === u,
  );
}