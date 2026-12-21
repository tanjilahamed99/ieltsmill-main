// lib/readingPractice.js
// Everything the new "passage → questions → explanation" practice layout needs:
//  - the question types and how each one is answered (keep in sync with
//    backend/src/config/readingPractice.js)
//  - turning a set saved by the admin panel, or one of the built-in Cambridge
//    sets in /data, into ONE common shape that the player understands
//  - checking an answer
import { parsePassage, findQuote } from "@/lib/readingPassage";

export const TFNG_OPTIONS = ["TRUE", "FALSE", "NOT GIVEN"];
export const YNNG_OPTIONS = ["YES", "NO", "NOT GIVEN"];

// format "choice" = pick one option, "text" = type the answer.
export const TYPE_META = {
  tfng: { format: "choice", preset: TFNG_OPTIONS, verdict: "statement", hint: "Do the statements agree with the information in the passage? Choose TRUE, FALSE or NOT GIVEN." },
  ynng: { format: "choice", preset: YNNG_OPTIONS, verdict: "writer", hint: "Do the statements agree with the writer's views or claims? Choose YES, NO or NOT GIVEN." },
  mcq: { format: "choice", verdict: "answer", hint: "Choose the correct answer." },
  headings: { format: "choice", verdict: "answer", hint: "Choose the correct heading for each paragraph." },
  matching_information: { format: "choice", verdict: "answer", hint: "Choose the paragraph that contains each piece of information." },
  matching_features: { format: "choice", verdict: "answer", hint: "Match each statement with the correct option." },
  sentence_endings: { format: "choice", verdict: "answer", hint: "Choose the correct ending for each sentence." },
  sentence_completion: { format: "text", verdict: "answer", hint: "Complete the sentences using words from the passage." },
  summary_completion: { format: "text", verdict: "answer", hint: "Complete the summary using words from the passage." },
  note_completion: { format: "text", verdict: "answer", hint: "Complete the notes using words from the passage." },
  table_completion: { format: "text", verdict: "answer", hint: "Complete the table using words from the passage." },
  flowchart_completion: { format: "text", verdict: "answer", hint: "Complete the flow-chart using words from the passage." },
  diagram: { format: "text", verdict: "answer", hint: "Label the diagram using words from the passage." },
  short_answer: { format: "text", verdict: "answer", hint: "Answer the questions using words from the passage." },
};

export const TYPE_IDS = Object.keys(TYPE_META);

const clean = (s) => String(s ?? "").trim().toLowerCase().replace(/\s+/g, " ");

export function isCorrect(q, value) {
  const v = clean(value);
  if (!v) return false;
  if (q.format === "choice") return v === clean(q.answer);
  return [q.answer, ...(q.alternatives || [])].some((a) => clean(a) === v);
}

/** The text to show as "the correct answer". */
export function answerLabel(q) {
  if (q.format === "choice") {
    const hit = (q.options || []).find((o) => clean(o.id) === clean(q.answer));
    return hit && hit.text && clean(hit.text) !== clean(hit.id) ? `${hit.id}. ${hit.text}` : q.answer;
  }
  return q.answer;
}

/** "So, the statement is FALSE." / "So, the correct answer is B." */
export function verdictLine(type, q) {
  const kind = TYPE_META[type]?.verdict;
  if (kind === "statement") return `So, the statement is ${q.answer}.`;
  if (kind === "writer") return `So, the answer is ${q.answer}.`;
  return `So, the correct answer is ${answerLabel(q)}.`;
}

// ─────────────────────────────────────────────
// Sets saved by the admin panel
// ─────────────────────────────────────────────
export function normaliseDbSet(doc) {
  const meta = TYPE_META[doc.type] || TYPE_META.mcq;
  let n = 0;
  return {
    id: `db-${doc._id}`,
    source: "db",
    type: doc.type,
    book: doc.book || "",
    testNo: doc.testNo,
    passageNo: doc.passageNo,
    title: doc.title,
    instruction: meta.hint,
    blocks: (doc.blocks || []).map((b) => ({
      label: "",
      passage: b.passage,
      instruction: b.instruction || "",
      questions: (b.questions || []).map((q) => {
        n += 1;
        const own = (q.options || []).length ? q.options : b.options || [];
        return {
          n,
          text: q.text,
          afterText: q.afterText || "",
          format: meta.format,
          options: meta.preset ? meta.preset.map((id) => ({ id, text: id })) : own,
          answer: q.answer,
          alternatives: q.alternatives || [],
          keywords: q.keywords || [],
          evidence: q.evidence || "",
          explanation: q.explanation || "",
          location: "",
        };
      }),
    })),
  };
}

// ─────────────────────────────────────────────
// Built-in Cambridge sets (/data/*) → same shape
// ─────────────────────────────────────────────
const TITLE_RE =
  /^(?:Book\s*(\d+)\s*-\s*)?Test\s*(\d+)\s*-\s*Passage\s*(\d+)\s*:\s*(.+?)(?:\s*\(practice questions\))?\s*$/i;

export function parseSetTitle(set) {
  const m = TITLE_RE.exec(set.title || "");
  if (!m) return { book: "Practice sets", testNo: 0, passageNo: 0, name: set.title };
  const bookFromId = /^b(\d+)-/.exec(set.id || "");
  const bookNo = m[1] || (bookFromId && bookFromId[1]) || "10"; // un-prefixed sets are Cambridge 10
  return { book: `Cambridge ${bookNo}`, testNo: +m[2], passageNo: +m[3], name: m[4] };
}

const CONVERTIBLE = new Set(["tfng", "mcq", "short"]);

/** Static set → common shape, or null when it has a block type the new layout cannot show yet. */
export function convertStaticSet(set, typeId) {
  const blocks = set.questions || [];
  if (!blocks.length || !blocks.every((b) => CONVERTIBLE.has(b.type))) return null;
  const answers = set.answers || {};
  const paras = parsePassage(set.passage || "");
  if (!paras.length) return null;

  const paraOf = (quote) => {
    if (!quote) return -1;
    for (const piece of quote.split(/\s*(?:\.{3}|\u2026)\s*/).map((p) => p.trim()).filter(Boolean)) {
      for (let i = 0; i < paras.length; i++) if (findQuote(paras[i].text, piece)) return i;
    }
    return -1;
  };

  const flat = [];
  for (const b of blocks) {
    const isYn = b.type === "tfng" && b.options?.some((o) => /^yes$/i.test(o));
    const kind = b.type === "tfng" ? (isYn ? "ynng" : "tfng") : b.type === "mcq" ? "mcq" : "short_answer";
    for (const it of b.items || []) {
      const a = answers[it.n];
      if (!a) return null;
      const ans = typeof a === "object" && !Array.isArray(a) ? a : { answer: a };
      const list = Array.isArray(ans.answer) ? ans.answer : [ans.answer];
      const meta = TYPE_META[kind];
      flat.push({
        pi: paraOf(ans.quote),
        q: {
          n: it.n,
          text: it.text,
          afterText: it.afterText || "",
          format: meta?.format || "text",
          options:
            kind === "mcq" ? it.options || [] : meta?.preset ? meta.preset.map((id) => ({ id, text: id })) : [],
          answer: String(list[0]),
          alternatives: list.slice(1).map(String),
          keywords: [],
          evidence: ans.quote || "",
          explanation: ans.explanation || "",
          location: ans.location || "",
          kind,
        },
      });
    }
  }
  if (flat.some((f) => f.pi < 0)) return null;
  flat.sort((a, b) => a.q.n - b.q.n);

  // Questions that sit in the same paragraph share one passage excerpt.
  const out = [];
  for (const f of flat) {
    const last = out[out.length - 1];
    if (last && last.pi === f.pi) last.questions.push(f.q);
    else
      out.push({
        pi: f.pi,
        label: f.q.location || (paras[f.pi].label ? `Paragraph ${paras[f.pi].label}` : ""),
        passage: paras[f.pi].text,
        instruction: "",
        questions: [f.q],
      });
  }

  const first = blocks[0];
  const info = parseSetTitle(set);
  return {
    id: set.id,
    source: "static",
    type: typeId,
    book: info.book,
    testNo: info.testNo,
    passageNo: info.passageNo,
    title: info.name,
    instruction: [first.title, first.sub].filter(Boolean).join(" "),
    blocks: out,
  };
}

/** Group a list of sets by book, in natural order: Cambridge 9 before Cambridge 10. */
export function groupByBook(sets) {
  const map = new Map();
  for (const s of sets) {
    const key = s.book || "Other sets";
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(s);
  }
  const num = (k) => +(/\d+/.exec(k) || [0])[0];
  return [...map.entries()]
    .sort((a, b) => num(a[0]) - num(b[0]) || a[0].localeCompare(b[0]))
    .map(([book, list]) => ({
      book,
      sets: list.sort(
        (a, b) => (a.testNo || 0) - (b.testNo || 0) || (a.passageNo || 0) - (b.passageNo || 0),
      ),
    }));
}
