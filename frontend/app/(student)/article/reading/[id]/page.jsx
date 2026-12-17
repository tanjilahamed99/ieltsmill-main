"use client";

// pages/article/reading/[id].jsx
import { useState, useRef, useEffect, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import { articleById } from "@/action/student";
import { recordAttempt, unrecordAttempt } from "@/lib/recordAttempt";

// ─── Offset helpers (character offset <-> DOM text node) ──────────────────────
function getTextOffset(container, targetNode, targetOffset) {
  let total = 0;
  const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, null);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node === targetNode) return total + targetOffset;
    total += node.textContent.length;
  }
  return total;
}

function getNodeAtCharOffset(container, targetOffset) {
  let total = 0;
  const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, null);
  let node = walker.nextNode();
  let last = null;
  while (node) {
    const len = node.textContent.length;
    if (total + len >= targetOffset) return { node, offset: targetOffset - total };
    total += len;
    last = node;
    node = walker.nextNode();
  }
  return last ? { node: last, offset: last.textContent.length } : null;
}

// ─── Highlight interval helpers ────────────────────────────────────────────
// These operate purely on [start, end) character ranges so overlapping
// selections never blow away unrelated highlights — only the overlapping
// slice is ever touched.
function genId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

// Removes the [start, end) slice from every highlight, keeping whatever
// remains on either side as its own highlight. This is the core fix: a
// highlight is only ever clipped where it actually overlaps, never dropped
// wholesale just because *some* other highlight elsewhere overlaps too.
function subtractRange(highlights, start, end) {
  const result = [];
  for (const h of highlights) {
    if (h.end <= start || h.start >= end) {
      // no overlap at all — keep as-is
      result.push(h);
      continue;
    }
    if (h.start < start) {
      result.push({ id: genId(), start: h.start, end: start });
    }
    if (h.end > end) {
      result.push({ id: genId(), start: end, end: h.end });
    }
    // the middle slice that overlaps [start, end) is intentionally dropped
  }
  return result.sort((a, b) => a.start - b.start);
}

// Adds a new highlight over [start, end): trims anything underneath it
// first (so no double-highlighted overlap survives), then merges any
// touching/adjacent ranges into one continuous highlight for cleanliness.
function addRange(highlights, start, end) {
  const trimmed = subtractRange(highlights, start, end);
  const merged = [...trimmed, { id: genId(), start, end }].sort(
    (a, b) => a.start - b.start,
  );
  const out = [];
  for (const h of merged) {
    const last = out[out.length - 1];
    if (last && h.start <= last.end) {
      last.end = Math.max(last.end, h.end);
    } else {
      out.push({ ...h });
    }
  }
  return out;
}

// ─── Completion tracking (localStorage) ────────────────────────────────────
// Stored per practice `type` as a JSON array of completed ids, e.g.
// localStorage["macron_completed_reading"] = ["64f...", "64f..."]
const COMPLETED_PREFIX = "macron_completed_";

function getCompletedIds(type) {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(COMPLETED_PREFIX + type);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function markCompleted(type, id) {
  if (typeof window === "undefined") return;
  const ids = getCompletedIds(type);
  if (!ids.includes(id)) {
    ids.push(id);
    localStorage.setItem(COMPLETED_PREFIX + type, JSON.stringify(ids));
  }
}

function clearCompleted(type, id) {
  if (typeof window === "undefined") return;
  const ids = getCompletedIds(type).filter((x) => x !== id);
  localStorage.setItem(COMPLETED_PREFIX + type, JSON.stringify(ids));
}

// ─── Icons ───────────────────────────────────────────────────────────────────
const ChevronLeft = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 18 9 12 15 6" />
  </svg>
);
const ClockIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);
const MarkerIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);
const BookIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
  </svg>
);

// Tilted highlighter marker (chisel-tip pen), matches the orange icon.
const HighlighterIcon = ({ className }) => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m9 11-6 6v3h9l3-3" />
    <path d="m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4" />
  </svg>
);

// Pen-with-underline "edit" glyph, used here to erase/trim a highlight.
const EraseIcon = ({ className }) => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 20h9" />
    <path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.854.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z" />
  </svg>
);

// Checkmark, used for the completion toggle.
const CheckIcon = ({ className }) => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

// ─── Passage renderer (rect-based highlight overlay, highlight-anywhere) ──────
function Passage({ text, highlights, onSelect }) {
  const ref = useRef(null);
  const [rects, setRects] = useState([]);

  const handlePointerUp = useCallback(() => {
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed || !sel.toString().trim()) return;
    const range = sel.getRangeAt(0);
    const container = ref.current;
    if (!container) return;
    if (
      !container.contains(range.startContainer) ||
      !container.contains(range.endContainer)
    )
      return;

    const a = getTextOffset(container, range.startContainer, range.startOffset);
    const b = getTextOffset(container, range.endContainer, range.endOffset);
    if (a === b) return;
    const [start, end] = a < b ? [a, b] : [b, a];
    if (!container.textContent.slice(start, end).trim()) return;

    const rect = range.getBoundingClientRect();
    onSelect({
      start,
      end,
      rect: { top: rect.top, bottom: rect.bottom, left: rect.left, right: rect.right },
    });
  }, [onSelect]);

  const recompute = useCallback(() => {
    const container = ref.current;
    if (!container) return;
    const containerRect = container.getBoundingClientRect();
    const allRects = [];

    highlights.forEach((h) => {
      const s = getNodeAtCharOffset(container, h.start);
      const en = getNodeAtCharOffset(container, h.end);
      if (!s || !en) return;
      try {
        const r = document.createRange();
        r.setStart(s.node, s.offset);
        r.setEnd(en.node, en.offset);
        const clientRects = r.getClientRects();
        for (const cr of clientRects) {
          if (cr.width === 0 && cr.height === 0) continue;
          allRects.push({
            top: cr.top - containerRect.top,
            left: cr.left - containerRect.left,
            width: cr.width,
            height: cr.height,
          });
        }
      } catch {
        // stale range — skip
      }
    });
    setRects(allRects);
  }, [highlights]);

  useEffect(() => {
    recompute();
    window.addEventListener("resize", recompute);
    return () => window.removeEventListener("resize", recompute);
  }, [recompute]);

  return (
    <div
      ref={ref}
      onMouseUp={handlePointerUp}
      onTouchEnd={handlePointerUp}
      className="relative cursor-text select-text whitespace-pre-wrap font-serif text-xl leading-loose text-black"
      style={{ fontFamily: "var(--font-source-serif), Georgia, serif" }}>
      {rects.map((r, i) => (
        <div
          key={i}
          className="absolute rounded-sm bg-[#ffff00] pointer-events-none z-0"
          style={{ top: r.top, left: r.left, width: r.width, height: r.height }}
        />
      ))}
      <span className="relative z-10">{text}</span>
    </div>
  );
}

function SelectionPopup({ selection, canHighlight, canErase, onHighlight, onErase, onDismiss }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ top: -999, left: -999, ready: false });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const pw = el.offsetWidth || 76;
    const ph = el.offsetHeight || 40;
    const { rect } = selection;
    const scrollY = window.scrollY;
    const scrollX = window.scrollX;
    const centerX = (rect.left + rect.right) / 2 + scrollX;
    let top = rect.top + scrollY - ph - 12;
    if (top < scrollY + 8) top = rect.bottom + scrollY + 12;
    let left = centerX - pw / 2;
    left = Math.max(8, Math.min(left, window.innerWidth - pw - 8));
    setPos({ top, left, ready: true });
  }, [selection]);

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) onDismiss();
    };
    document.addEventListener("mousedown", handler);
    document.addEventListener("touchstart", handler);
    return () => {
      document.removeEventListener("mousedown", handler);
      document.removeEventListener("touchstart", handler);
    };
  }, [onDismiss]);

  return (
    <div
      ref={ref}
      className="absolute z-500 flex items-stretch gap-2 p-1 overflow-hidden rounded-[10px] border border-gray-500
       bg-white shadow-[0_8px_28px_rgba(0,0,0,0.16)] transition-opacity duration-150"
      style={{
        top: pos.top,
        left: pos.left,
        opacity: pos.ready ? 1 : 0,
        pointerEvents: pos.ready ? "auto" : "none",
      }}>
      <button
        onClick={onHighlight}
        disabled={!canHighlight}
        title="Highlight"
        className="flex items-center justify-center rounded-[7px] border bg-transparent border-black p-2 text-[#ff8c00] 
        transition-colors hover:bg-amber-50 disabled:cursor-not-allowed disabled:text-slate-300 cursor-pointer
        disabled:hover:bg-transparent">
        <HighlighterIcon />
      </button>
      <button
        onClick={onErase}
        disabled={!canErase}
        title="Erase highlight"
        className="flex items-center justify-center rounded-[7px] border bg-transparent p-2 text-slate-700 
        transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:text-slate-300 cursor-pointer
         disabled:hover:bg-transparent">
        <EraseIcon />
      </button>
    </div>
  );
}

// ─── Vocabulary Section ───────────────────────────────────────────────────────
function VocabularySection({ vocabulary }) {
  if (!vocabulary || !vocabulary.trim()) return null;

  const entries = vocabulary
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  return (
    <div className="mb-7 overflow-hidden rounded-[20px] border border-green-200 bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
      <div className="flex items-center gap-2 border-b border-green-200 bg-green-50 px-7 py-3.5 text-sm font-bold text-green-800">
        <BookIcon />
        <span>Vocabulary</span>
        <span className="ml-auto rounded-full bg-green-200 px-2.5 py-0.5 text-[11px] font-bold text-green-800">
          {entries.length} words
        </span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2">
        {entries.map((entry, i) => {
          const sepMatch = entry.match(/^(.+?)\s*[–\-:]\s*(.+)$/);
          const isLastRow = i >= entries.length - (entries.length % 2 === 0 ? 2 : 1);
          const isRightCol = i % 2 === 1;
          return (
            <div
              key={i}
              className={`flex flex-col gap-1 px-7 py-4 border-b border-slate-100 ${
                isRightCol ? "" : "sm:border-r sm:border-slate-100"
              } ${isLastRow ? "sm:border-b-0" : ""}`}>
              {sepMatch ? (
                <>
                  <span
                    className="font-bold text-[15px] text-slate-900"
                    style={{ fontFamily: "var(--font-source-serif), Georgia, serif" }}>
                    {sepMatch[1].trim()}
                  </span>
                  <span className="text-[13px] leading-relaxed text-slate-600">
                    {sepMatch[2].trim()}
                  </span>
                </>
              ) : (
                <span className="text-sm text-slate-700">{entry}</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Main page component ──────────────────────────────────────────────────────
export default function ReadingDetail() {
  const params = useParams();
  const router = useRouter();
  const id = params.id;

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [highlights, setHighlights] = useState([]);
  const [selection, setSelection] = useState(null);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (!id) return;
    const fetch = async () => {
      const { data } = await articleById({ id, type: "reading" });
      if (data.success) {
        setData(data.data);
        setLoading(false);
      }
    };
    fetch();
  }, [id]);

  // Load completion state from localStorage once we know the id.
  useEffect(() => {
    if (!id) return;
    setIsComplete(getCompletedIds("reading").includes(id));
  }, [id]);

  // How much of the current selection is already highlighted / not yet
  // highlighted — drives which popup buttons are enabled.
  const overlapAmount = selection
    ? highlights.reduce((sum, h) => {
        const s = Math.max(h.start, selection.start);
        const e = Math.min(h.end, selection.end);
        return sum + Math.max(0, e - s);
      }, 0)
    : 0;
  const selectionLen = selection ? selection.end - selection.start : 0;
  const canErase = selection ? overlapAmount > 0 : false;
  const canHighlight = selection ? overlapAmount < selectionLen : false;

  const handleSelect = useCallback((sel) => setSelection(sel), []);

  const handleHighlight = () => {
    if (!selection) return;
    setHighlights((prev) => addRange(prev, selection.start, selection.end));
    window.getSelection()?.removeAllRanges();
    setSelection(null);
  };

  const handleErase = () => {
    if (!selection) return;
    setHighlights((prev) => subtractRange(prev, selection.start, selection.end));
    window.getSelection()?.removeAllRanges();
    setSelection(null);
  };

  const dismiss = () => {
    setSelection(null);
    window.getSelection()?.removeAllRanges();
  };

  const handleMarkComplete = () => {
    markCompleted("reading", id);
    setIsComplete(true);
    recordAttempt({
      kind: "article_reading",
      clientId: `article_reading:${id}`,
      refKey: id,
      title: data?.title || "Reading article",
      meta: { level: data?.level, category: data?.category },
    });
  };

  const handleClearComplete = () => {
    clearCompleted("reading", id);
    setIsComplete(false);
    unrecordAttempt(`article_reading:${id}`);
  };

  // Use browser history to go back instead of always navigating to
  // /article fresh — this is what preserves the list page's
  // previously selected tab and pagination page (which live in its URL).
  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push("/article");
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-red-500"></div>
      </div>
    );
  }

  return (
    <>
      <div className="-mx-4 sm:-mx-6 -my-6 sm:-my-8 bg-slate-50">
        {/* Top bar */}
        <header className="sticky top-20 z-10 flex items-center justify-between gap-4 border-b border-slate-200 bg-white px-7 py-3.5">
          <button
            type="button"
            onClick={handleBack}
            className="flex shrink-0 items-center gap-1.5 whitespace-nowrap border-none bg-transparent p-0 text-sm font-medium text-slate-500 cursor-pointer transition-colors hover:text-blue-700">
            <ChevronLeft /> Back
          </button>

          <div className="flex min-w-0 flex-1 items-center justify-center gap-2.5">
            <span className="shrink-0 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.75 text-[11px] font-bold tracking-wide text-blue-700">
              {data.level}
            </span>
            <span
              className="overflow-hidden text-ellipsis whitespace-nowrap text-[15px] font-semibold text-slate-900"
              style={{ fontFamily: "var(--font-source-serif), Georgia, serif" }}>
              {data.title}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2.5">
            {/* Completion toggle */}
            {isComplete ? (
              <>
                <span className="flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-green-200 bg-green-50 px-3.5 py-1.5 text-[13px] font-semibold text-green-700">
                  <CheckIcon /> Completed
                </span>
                <button
                  onClick={handleClearComplete}
                  className="flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-[13px] font-semibold text-slate-500 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600">
                  Clear
                </button>
              </>
            ) : (
              <button
                onClick={handleMarkComplete}
                className="flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-green-200 bg-green-50 px-3.5 py-1.5 text-[13px] font-semibold text-green-700 transition-colors hover:bg-green-100">
                <CheckIcon /> Mark as Complete
              </button>
            )}

            <button
              onClick={() => {
                setHighlights([]);
                setSelection(null);
              }}
              className="flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-[13px] font-semibold text-slate-500 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600">
              <MarkerIcon /> Clear all
              <span className="rounded-full bg-slate-200 px-1.5 text-[11px] font-bold text-slate-600">
                {highlights.length}
              </span>
            </button>
          </div>
        </header>

        {/* Main */}
        <main className="mx-auto w-[92%] pb-24 pt-9 sm:w-[88%] lg:w-[98%]">
          {/* Chips row */}
          <div className="mb-5 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
              {data.category}
            </span>
            <span className="flex items-center gap-1.5 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700">
              <ClockIcon /> {data.time} min
            </span>
            <span className="flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-800">
              <HighlighterIcon className="h-3.5 w-3.5" /> Select text to highlight
            </span>
            {data.vocabulary && (
              <span className="flex items-center gap-1.5 rounded-full border border-green-200 bg-green-50 px-3 py-1.5 text-xs font-medium text-green-800">
                <BookIcon /> Vocabulary included
              </span>
            )}
            {highlights.length > 0 && (
              <span className="rounded-full border border-yellow-300 bg-yellow-100 px-3 py-1.5 text-xs font-semibold text-yellow-900">
                🖊 {highlights.length} highlight{highlights.length !== 1 ? "s" : ""}
              </span>
            )}
            {isComplete && (
              <span className="flex items-center gap-1.5 rounded-full border border-green-300 bg-green-100 px-3 py-1.5 text-xs font-semibold text-green-800">
                <CheckIcon className="h-3.5 w-3.5" /> Completed
              </span>
            )}
          </div>

          {/* Passage */}
          <article className="mb-7 rounded-[20px] border border-slate-200 bg-white px-7 py-9 shadow-[0_2px_8px_rgba(0,0,0,0.04)] sm:px-14">
            <h1
              className="mb-4.5 text-[27px] font-bold leading-snug text-slate-900"
              style={{ fontFamily: "var(--font-source-serif), Georgia, serif" }}>
              {data.title}
            </h1>
            <div className="mb-7 h-0.75 w-11 rounded-full bg-blue-700" />
            <Passage text={data.passage} highlights={highlights} onSelect={handleSelect} />
          </article>

          {/* Vocabulary Section */}
          {data.vocabulary && <VocabularySection vocabulary={data.vocabulary} />}

          {/* Bottom completion CTA */}
          <div className="flex justify-center">
            {isComplete ? (
              <button
                onClick={handleClearComplete}
                className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-500 shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600">
                Clear completion status
              </button>
            ) : (
              <button
                onClick={handleMarkComplete}
                className="flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 px-6 py-3 text-sm font-bold text-green-700 shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-colors hover:bg-green-100">
                <CheckIcon /> Mark this passage as complete
              </button>
            )}
          </div>
        </main>

        {/* Popup */}
        {selection && (
          <SelectionPopup
            selection={selection}
            canHighlight={canHighlight}
            canErase={canErase}
            onHighlight={handleHighlight}
            onErase={handleErase}
            onDismiss={dismiss}
          />
        )}
      </div>
    </>
  );
}