"use client";
import { useMemo } from "react";
import { getPassageView, checkAnswer } from "@/lib/readingPassage";

/**
 * Renders ONLY the part of the passage that the questions in this set refer to
 * (first answer-quote -> last answer-quote).
 *
 * After "Check answers" (isReviewMode) the exact source text of every answer is
 * marked. Badges and paragraph letters are drawn with CSS pseudo-elements, so
 * the text content never changes and the user's own highlights keep their offsets.
 *
 * Put this inside <HighlightRoot> and render <style>{PASSAGE_CSS}</style> once,
 * outside the root.
 */
export const PASSAGE_CSS = `
.practice-para{white-space:pre-line;margin:0 0 14px;line-height:1.75}
.practice-para[data-label]::before{content:attr(data-label);display:block;font-weight:700;margin-bottom:2px}
.answer-src{background:#e0f2fe;border-bottom:2px solid #38bdf8;border-radius:2px}
.answer-src::after{content:" [" attr(data-badge) "]";font-size:11px;font-weight:700;user-select:none;margin-left:2px}
.answer-src[data-state="ok"]::after{color:#16a34a}
.answer-src[data-state="bad"]::after{color:#ef4444}
.answer-src[data-state="mixed"]::after{color:#f59e0b}
`;

export default function PracticePassage({
  passage,
  answers,
  vals,
  mode = "sentence",
  isReviewMode = false,
}) {
  const view = useMemo(
    () => getPassageView(passage, answers, mode),
    [passage, answers, mode],
  );

  return (
    <div className="p-4 sm:p-6 text-[16px] text-black">
      {view.map((p) => {
        const parts = [];
        let cur = 0;
        p.ranges.forEach((r, i) => {
          if (r.start > cur) parts.push(p.text.slice(cur, r.start));
          const results = r.ns.map((n) => checkAnswer(vals?.[n], answers?.[n]));
          const state = results.every(Boolean)
            ? "ok"
            : results.some(Boolean)
              ? "mixed"
              : "bad";
          const badge = r.ns
            .map((n, k) => `Q${n} ${results[k] ? "✓" : "✕"}`)
            .join("  ");
          const text = p.text.slice(r.start, r.end);
          parts.push(
            isReviewMode ? (
              <span
                key={i}
                className="answer-src"
                data-state={state}
                data-badge={badge}>
                {text}
              </span>
            ) : (
              text
            ),
          );
          cur = r.end;
        });
        if (cur < p.text.length) parts.push(p.text.slice(cur));
        return (
          <p key={p.pi} className="practice-para" data-label={p.label || undefined}>
            {parts}
          </p>
        );
      })}
    </div>
  );
}