// Remembers which reading practice sets the student has completed
// (kept in this browser, same approach as the article pages).
// Shape: { [setId]: { score, total, at } }
const KEY = "reading_practice_completed";

export function getProgress() {
  if (typeof window === "undefined") return {};
  try {
    const data = JSON.parse(localStorage.getItem(KEY) || "{}");
    return data && typeof data === "object" && !Array.isArray(data) ? data : {};
  } catch {
    return {};
  }
}

export function markCompleted(setId, { score = 0, total = 0 } = {}) {
  const all = getProgress();
  // keep the best score if the student completes the same set again
  const prev = all[setId];
  const better = !prev || score >= (prev.score ?? 0);
  all[setId] = better ? { score, total, at: Date.now() } : { ...prev, at: Date.now() };
  try {
    localStorage.setItem(KEY, JSON.stringify(all));
  } catch {}
  return all;
}
