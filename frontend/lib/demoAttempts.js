// lib/demoAttempts.js
// Sample attempts so an empty dashboard looks like a real student's history.
// Used only while the student has no real attempts (see dashboard page).
// Dates are relative to "now" and values are seeded, so the data looks the same on every visit.

function seeded(seed) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

// 40-question raw score -> IELTS band (Academic Reading / Listening style table)
export function scoreToBand(score) {
  const table = [
    [39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5],
    [23, 6], [18, 5.5], [16, 5], [13, 4.5], [10, 4],
  ];
  for (const [min, band] of table) if (score >= min) return band;
  return 3.5;
}

const WORD_ANSWERS = ["pillars", "1612", "monopoly", "Kandy", "camels", "update", "abroad", "interactive"];
const CHOICE = ["A", "B", "C", "D"];
const TFNG = ["TRUE", "FALSE", "NOT GIVEN"];

function makeQuestionResults(total, correctCount, rand, kind) {
  const correctIdx = new Set();
  while (correctIdx.size < correctCount) correctIdx.add(Math.floor(rand() * total));
  return Array.from({ length: total }, (_, i) => {
    const pool = kind === "reading" && i % 3 === 0 ? TFNG : i % 2 ? CHOICE : WORD_ANSWERS;
    const correctAnswer = pool[Math.floor(rand() * pool.length)];
    const isCorrect = correctIdx.has(i);
    const skipped = !isCorrect && rand() < 0.15;
    const wrong = pool.find((p) => p !== correctAnswer) ?? "";
    return {
      questionNumber: i + 1,
      isCorrect,
      isSkipped: skipped,
      userAnswer: isCorrect ? correctAnswer : skipped ? "" : wrong,
      correctAnswer,
    };
  });
}

function sections(kind, score, total, rand) {
  const n = kind === "listening" ? 4 : 3;
  const base = Math.floor(total / n);
  let left = score;
  return Array.from({ length: n }, (_, i) => {
    const t = i === n - 1 ? total - base * (n - 1) : base;
    const c = i === n - 1 ? Math.min(left, t) : Math.min(t, Math.max(0, Math.round((score / total) * t + (rand() - 0.5) * 3)));
    left -= c;
    return { sectionNumber: i + 1, correct: c, total: t };
  });
}

export function makeDemoAttempts() {
  const rand = seeded(2026);
  const now = Date.now();
  const day = 86400000;

  // [daysAgo, type, title, rawScore(out of 40) | writing band, minutes]
  const plan = [
    [54, "listening", "Cambridge IELTS 13 Listening Test 1", 24, 33],
    [50, "reading", "Cambridge IELTS 13 Reading Test 1", 23, 61],
    [44, "writing", "Writing Task 2: Technology and Education", 5.5, 42],
    [39, "reading", "Cambridge IELTS 13 Reading Test 2", 26, 59],
    [34, "listening", "Cambridge IELTS 13 Listening Test 2", 28, 31],
    [29, "full", "Full Mock Test 1", 6.0, 168],
    [24, "reading", "Cambridge IELTS 12 Reading Test 3", 29, 58],
    [19, "writing", "Writing Task 1: Line Graph Analysis", 6.0, 24],
    [15, "listening", "Cambridge IELTS 13 Listening Test 3", 31, 30],
    [11, "reading", "Cambridge IELTS 13 Reading Test 3", 31, 57],
    [7, "full", "Full Mock Test 2", 6.5, 165],
    [4, "reading", "Cambridge IELTS 13 Reading Test 4", 33, 56],
    [2, "writing", "Writing Task 2: Urban Planning", null, 41],
  ];

  const list = plan.map(([ago, type, title, val, mins], i) => {
    const when = new Date(now - ago * day - Math.floor(rand() * 6) * 3600000).toISOString();
    const base = {
      _id: `demo-${i + 1}`,
      attemptId: `demo-${i + 1}`,
      testType: type,
      testTitle: title,
      status: "submitted",
      startedAt: when,
      submittedAt: when,
      timeSpent: mins * 60,
    };
    if (type === "listening" || type === "reading") {
      return {
        ...base,
        score: val,
        totalQuestions: 40,
        band: scoreToBand(val),
        overallBand: scoreToBand(val),
        sectionScores: sections(type, val, 40, rand),
        questionResults: makeQuestionResults(40, val, rand, type),
      };
    }
    if (type === "writing") {
      return val == null
        ? { ...base, writingPending: true }
        : { ...base, band: val, overallBand: val };
    }
    return { ...base, band: val, overallBand: val, score: Math.round(val * 4.6), totalQuestions: 40 };
  });

  // one unfinished test, so the "in progress" card shows
  list.push({
    _id: "demo-ip",
    attemptId: "demo-ip",
    testType: "listening",
    testTitle: "Cambridge IELTS 13 Listening Test 4",
    status: "in_progress",
    startedAt: new Date(now - 3 * 3600000).toISOString(),
    timeSpent: 12 * 60,
  });
  return list;
}

// Same shape the dashboard reads from the store's selectStats
export function buildStats(attempts) {
  const done = attempts.filter((a) => a.status === "submitted");
  const bands = done.map((a) => a.overallBand || a.band).filter((b) => b != null);
  const count = (t) => done.filter((a) => a.testType === t).length;
  return {
    total: done.length,
    listening: count("listening"),
    reading: count("reading"),
    writing: count("writing"),
    full: count("full"),
    bestBand: bands.length ? Math.max(...bands) : null,
    avgBand: bands.length ? +(bands.reduce((a, b) => a + b, 0) / bands.length).toFixed(1) : null,
    totalTimeSpent: done.reduce((s, a) => s + (a.timeSpent || 0), 0),
  };
}