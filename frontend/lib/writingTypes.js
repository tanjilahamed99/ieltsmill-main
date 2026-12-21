// lib/writingTypes.js
// Colours for the essay / chart type chips, plus the list used while the
// backend list has not loaded (or the request fails). The real list is managed
// by the admin (Admin → Writing tasks → Types) and loaded with writingTypes().

// Class names are written out in full so Tailwind can see them.
export const TYPE_COLORS = {
  slate: { bg: "bg-slate-50", text: "text-slate-700", border: "border-slate-200", accent: "#64748b", dot: "bg-slate-400" },
  orange: { bg: "bg-orange-50", text: "text-orange-700", border: "border-orange-200", accent: "#f97316", dot: "bg-orange-500" },
  red: { bg: "bg-red-50", text: "text-red-700", border: "border-red-200", accent: "#ef4444", dot: "bg-red-500" },
  amber: { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200", accent: "#d97706", dot: "bg-amber-500" },
  violet: { bg: "bg-violet-50", text: "text-violet-700", border: "border-violet-200", accent: "#8b5cf6", dot: "bg-violet-500" },
  rose: { bg: "bg-rose-50", text: "text-rose-700", border: "border-rose-200", accent: "#f43f5e", dot: "bg-rose-500" },
  teal: { bg: "bg-teal-50", text: "text-teal-700", border: "border-teal-200", accent: "#14b8a6", dot: "bg-teal-500" },
  emerald: { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200", accent: "#10b981", dot: "bg-emerald-500" },
  sky: { bg: "bg-sky-50", text: "text-sky-700", border: "border-sky-200", accent: "#0ea5e9", dot: "bg-sky-500" },
  indigo: { bg: "bg-indigo-50", text: "text-indigo-700", border: "border-indigo-200", accent: "#6366f1", dot: "bg-indigo-500" },
  cyan: { bg: "bg-cyan-50", text: "text-cyan-700", border: "border-cyan-200", accent: "#06b6d4", dot: "bg-cyan-500" },
  lime: { bg: "bg-lime-50", text: "text-lime-700", border: "border-lime-200", accent: "#84cc16", dot: "bg-lime-500" },
  blue: { bg: "bg-blue-50", text: "text-blue-700", border: "border-blue-200", accent: "#3b82f6", dot: "bg-blue-500" },
};
export const COLOR_KEYS = Object.keys(TYPE_COLORS);
export const colorFor = (key) => TYPE_COLORS[key] || TYPE_COLORS.slate;

export const FALLBACK_TYPES = {
  1: [
    { value: "pie", label: "Pie Chart", color: "teal" },
    { value: "bar", label: "Bar Chart", color: "emerald" },
    { value: "line", label: "Line Graph", color: "sky" },
    { value: "table", label: "Table", color: "indigo" },
    { value: "process", label: "Process Diagram", color: "cyan" },
    { value: "map", label: "Map", color: "lime" },
    { value: "change_table", label: "Change Table", color: "blue" },
  ],
  2: [
    { value: "agree_disagree", label: "Agree / Disagree", color: "orange", bodyLabels: ["Agree", "Disagree"] },
    { value: "both_view", label: "Discuss Both Views", color: "red", bodyLabels: ["View 1", "View 2"] },
    { value: "advantages_disadvantages", label: "Advantages / Disadvantages", color: "violet", bodyLabels: ["Positive", "Negative"] },
    { value: "cause_effect", label: "Cause & Effect", color: "rose", bodyLabels: ["Cause", "Effect"] },
    { value: "problem_solution", label: "Problem / Solution", color: "amber", bodyLabels: ["Problem", "Solution"] },
  ],
};

// Turns the stored idea bank into the list the student screens draw.
// Accepts the new shape ({ body1, body2 }) and the old static one ({ pos, neg }).
export function ideaColumns(ideas, bodyLabels = []) {
  if (!ideas) return null;
  const pick = (b, fallbackLabel) =>
    b && (b.ts || b.ex || b.dev || b.example || b.con)
      ? { label: b.label || fallbackLabel, ts: b.ts, ex: b.ex, dev: b.dev, example: b.example, con: b.con }
      : null;
  const cols = ideas.body1 !== undefined || ideas.body2 !== undefined
    ? [pick(ideas.body1, bodyLabels[0] || "Body 1"), pick(ideas.body2, bodyLabels[1] || "Body 2")]
    : [pick(ideas.pos, "Positive"), pick(ideas.neg, "Negative")];
  const out = cols.filter(Boolean);
  return out.length ? out : null;
}
