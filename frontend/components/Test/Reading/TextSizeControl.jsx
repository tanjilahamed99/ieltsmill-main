"use client";
// A− / A+ buttons for the reading practice screens.
// useTextSize() keeps the chosen size (remembered in this browser); the screen
// applies it to the passage and question area with `style={{ zoom }}`.
import { useCallback, useEffect, useState } from "react";
import { Minus, Plus } from "lucide-react";

const STEPS = [0.85, 1, 1.15, 1.3, 1.5, 1.75, 2];
const DEFAULT_INDEX = 1;
const KEY = "reading-practice-text-size";

export function useTextSize() {
  const [index, setIndex] = useState(DEFAULT_INDEX);

  // Read the saved size after mount (avoids a server/client mismatch)
  useEffect(() => {
    try {
      const saved = Number(localStorage.getItem(KEY));
      if (Number.isInteger(saved) && saved >= 0 && saved < STEPS.length) setIndex(saved);
    } catch {}
  }, []);

  const change = useCallback((delta) => {
    setIndex((i) => {
      const next = Math.min(Math.max(i + delta, 0), STEPS.length - 1);
      try {
        localStorage.setItem(KEY, String(next));
      } catch {}
      return next;
    });
  }, []);

  return {
    zoom: STEPS[index],
    percent: Math.round(STEPS[index] * 100),
    canDecrease: index > 0,
    canIncrease: index < STEPS.length - 1,
    decrease: () => change(-1),
    increase: () => change(1),
    reset: () => {
      setIndex(DEFAULT_INDEX);
      try {
        localStorage.setItem(KEY, String(DEFAULT_INDEX));
      } catch {}
    },
  };
}

export default function TextSizeControl({ size, className = "" }) {
  const btn =
    "flex h-7 w-7 items-center justify-center text-slate-600 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent";
  return (
    <div
      role="group"
      aria-label="Text size"
      className={`flex items-center overflow-hidden rounded-md border border-slate-300 bg-white ${className}`}>
      <button type="button" onClick={size.decrease} disabled={!size.canDecrease} aria-label="Decrease text size" title="Smaller text" className={btn}>
        <Minus size={13} />
      </button>
      <button
        type="button"
        onClick={size.reset}
        title="Reset text size"
        className="h-7 min-w-[46px] border-x border-slate-200 px-1.5 text-[11px] font-semibold tabular-nums text-slate-600 hover:bg-slate-100">
        {size.percent}%
      </button>
      <button type="button" onClick={size.increase} disabled={!size.canIncrease} aria-label="Increase text size" title="Larger text" className={btn}>
        <Plus size={13} />
      </button>
    </div>
  );
}
