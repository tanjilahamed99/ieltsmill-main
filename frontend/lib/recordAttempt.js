// lib/recordAttempt.js
// One place that saves a finished activity to the backend
// (POST /test/attempts/record). Used by reading practice sets, article
// completion, writing tasks and the local reading / listening tests.
//
// If the request fails (offline, token expired, server down) the payload is
// kept in localStorage and re-sent by flushPendingAttempts(), which the
// dashboard calls on load. The backend de-duplicates on `clientId`, so
// retrying is always safe.
import { recordAttempt as postAttempt, deleteRecordedAttempt } from "@/action/student";

const OUTBOX = "ieltsmill_attempt_outbox";

function readBox() {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(OUTBOX) || "[]");
  } catch {
    return [];
  }
}
function writeBox(list) {
  try {
    localStorage.setItem(OUTBOX, JSON.stringify(list.slice(-50)));
  } catch {}
}
function enqueue(payload) {
  const box = readBox().filter((p) => p.clientId !== payload.clientId);
  box.push(payload);
  writeBox(box);
}
function dequeue(clientId) {
  writeBox(readBox().filter((p) => p.clientId !== clientId));
}

export function newClientId(prefix = "a") {
  const r =
    typeof crypto !== "undefined" && crypto.randomUUID
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  return `${prefix}:${r}`;
}

/**
 * @param {object} p
 * kind: reading_type | reading_test | listening_test | writing_task | article_reading | article_writing
 * title, refKey, score, totalQuestions, timeSpent(sec), wordCount, taskNumber,
 * responseText, answers, meta, clientId (optional — pass a fixed one to make it idempotent)
 * @returns {Promise<object|null>} the saved attempt, or null if queued for later
 */
export async function recordAttempt(p) {
  const payload = { ...p, clientId: p.clientId || newClientId(p.kind || "a") };
  if (typeof window !== "undefined" && !localStorage.getItem("token")) return null; // not signed in
  try {
    const res = await postAttempt(payload);
    dequeue(payload.clientId);
    return res?.data?.data ?? null;
  } catch (err) {
    const s = err?.response?.status;
    // 4xx (except auth/timeouts) will never succeed — don't keep retrying them.
    if (!(s && s >= 400 && s < 500 && s !== 401 && s !== 408 && s !== 429)) enqueue(payload);
    return null;
  }
}

export async function unrecordAttempt(clientId) {
  dequeue(clientId);
  try {
    await deleteRecordedAttempt(clientId);
  } catch {}
}

export async function flushPendingAttempts() {
  const box = readBox();
  for (const p of box) {
    try {
      await postAttempt(p);
      dequeue(p.clientId);
    } catch (err) {
      const s = err?.response?.status;
      if (s && s >= 400 && s < 500 && s !== 401 && s !== 408 && s !== 429) dequeue(p.clientId);
      else break; // offline / unauthorised: stop and try next time
    }
  }
}
