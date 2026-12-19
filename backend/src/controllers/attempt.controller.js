const { User, ListeningTest, ReadingTest, TestAttempt } = require("../models");
const { TEST_MODELS } = require("../utils/testHelpers");
const { getListeningBand, getReadingBand, calcOverallBand, isCorrect } = require("../utils/bandScore");


// ── helpers ──────────────────────────────────────────────────────────────────
const isId = (v) => /^[a-f\d]{24}$/i.test(String(v));

// Only ever returns an attempt that belongs to the signed-in user.
async function findOwnAttempt(req, extend) {
  const id = req.params.attemptId;
  if (!isId(id)) return null;
  const q = TestAttempt.findOne({ _id: id, userId: req.user._id });
  return extend ? extend(q) : q;
}


const LIST_FIELDS =
  "reviewStatus markedAt writingBand " +
  "testType kind refKey testTitle seriesId testNumber status startedAt submittedAt timeSpent " +
  "listeningBand readingBand writingBand overallBand band score totalQuestions wordCount writingPending " +
  "listeningScore readingScore listeningSectionScores readingSectionScores clientId source meta";

// Flat shape the dashboard expects: one band, one score/total, an attemptId.
function shape(a) {
  const total =
    a.totalQuestions ??
    (a.testType === "listening" || a.testType === "reading" ? 40 : null);
  const score = a.score ?? a.readingScore ?? a.listeningScore ?? null;
  const band =
    a.overallBand ?? a.band ?? a.readingBand ?? a.listeningBand ?? a.writingBand ?? null;
  return {
    ...a,
    attemptId: String(a._id),
    band,
    score,
    totalQuestions: score != null ? total : a.totalQuestions ?? null,
    sectionScores: a.readingSectionScores || a.listeningSectionScores || undefined,
    writingPending: a.reviewStatus
      ? a.reviewStatus !== "marked"
      : a.writingPending ??
        (a.testType === "writing" && band == null && a.status === "submitted"),
  };
}
exports.startTestAttempt = async (req, res) => {
  try {
    const { testType, testId } = req.body;
    const userId = req.user._id;
    if (!testType || !testId)
      return res.status(400).json({
        success: false,
        message: "Missing testType or testId",
      });

    const Model = TEST_MODELS[testType];
    if (!Model)
      return res
        .status(400)
        .json({ success: false, message: "Invalid test type" });

    const testDoc = await Model.findById(testId).lean();
    if (!testDoc)
      return res
        .status(404)
        .json({ success: false, message: "Test not found" });

    // Resume in_progress attempt if exists
    const existing = await TestAttempt.findOne({
      userId,
      [`${testType}TestId`]: testId,
      status: "in_progress",
    });
    if (existing)
      return res.json({
        success: true,
        attemptId: existing._id,
        resumed: true,
      });

    const attempt = await TestAttempt.create({
      userId,
      testType,
      [`${testType}TestId`]: testId,
      seriesId: testDoc.seriesId,
      testNumber: testDoc.testNumber,
      testTitle: testDoc.title,
      startedAt: new Date(),
      status: "in_progress",
    });

    res
      .status(201)
      .json({ success: true, attemptId: attempt._id, resumed: false });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.saveTestAttempt = async (req, res) => {
  try {
    const attempt = await findOwnAttempt(req);
    if (!attempt)
      return res
        .status(404)
        .json({ success: false, message: "Attempt not found" });
    if (attempt.status !== "in_progress")
      return res
        .status(400)
        .json({ success: false, message: "Already submitted" });

    // Merge answers
    const existing = Object.fromEntries(attempt.answers || new Map());
    attempt.answers = new Map(
      Object.entries({ ...existing, ...(req.body.answers || {}) }),
    );

    if (req.body.writingResponses?.length) {
      attempt.writingTaskResults = req.body.writingResponses.map((r) => ({
        taskNumber: r.taskNumber,
        responseText: r.responseText,
        wordCount:
          r.responseText?.trim().split(/\s+/).filter(Boolean).length || 0,
      }));
    }

    await attempt.save();
    res.json({ success: true, message: "Saved" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getTestAttemptResult = async (req, res) => {
  try {
    const attempt = await findOwnAttempt(req, (q) => q
      .populate("listeningTestId")
      .populate("readingTestId")
      .populate("writingTestId"));
    if (!attempt)
      return res.status(404).json({ success: false, message: "Not found" });
    if (attempt.status === "in_progress")
      return res
        .status(400)
        .json({ success: false, message: "Not submitted yet" });

    const correctAnswers = {};
    attempt.listeningTestId?.sections?.forEach((s) =>
      s.questions?.forEach((q) => {
        correctAnswers[q.questionNumber] = q.answer;
      }),
    );
    attempt.readingTestId?.passages?.forEach((p) =>
      p.questionGroups?.forEach((g) =>
        g.questions?.forEach((q) => {
          correctAnswers[q.questionNumber] = q.answer;
        }),
      ),
    );

    res.json({
      success: true,
      data: {
        attempt,
        userAnswers: Object.fromEntries(attempt.answers || new Map()),
        correctAnswers,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.submitTestAttempt = async (req, res) => {
  try {
    const attempt = await findOwnAttempt(req);
    if (!attempt)
      return res
        .status(404)
        .json({ success: false, message: "Attempt not found" });
    if (attempt.status !== "in_progress")
      return res
        .status(400)
        .json({ success: false, message: "Already submitted" });

    const { answers = {}, writingResponses = [], timeSpent = 0 } = req.body;

    // Merge saved + final answers
    const merged = {
      ...Object.fromEntries(attempt.answers || new Map()),
      ...answers,
    };
    attempt.answers = new Map(Object.entries(merged));
    attempt.timeSpent = timeSpent;
    attempt.submittedAt = new Date();

    const bands = [];
    const correctAnswers = {}; // { "1": "James", "15": "B" }
    const questionResults = []; // per-question breakdown for frontend

    // ── Score Listening ────────────────────────────────────────────────────
    if (attempt.testType === "listening" && attempt.listeningTestId) {
      const testDoc = await ListeningTest.findById(attempt.listeningTestId);
      if (testDoc) {
        let totalCorrect = 0;
        const sectionScores = [];

        testDoc.sections.forEach((section) => {
          let sectionCorrect = 0;
          section.questions.forEach((q) => {
            const qNum = String(q.questionNumber);
            const userAns = String(merged[qNum] || "").trim();
            const correct = isCorrect(userAns, q.answer);
            const isSkipped = userAns === "";

            correctAnswers[q.questionNumber] = Array.isArray(q.answer)
              ? q.answer.join(" / ")
              : q.answer;

            questionResults.push({
              questionNumber: q.questionNumber,
              userAnswer: userAns,
              correctAnswer: correctAnswers[q.questionNumber],
              isCorrect: correct,
              isSkipped,
            });

            if (correct) {
              totalCorrect++;
              sectionCorrect++;
            }
          });

          sectionScores.push({
            sectionNumber: section.partNumber,
            correct: sectionCorrect,
            total: section.questions.length,
          });
        });

        attempt.listeningScore = totalCorrect;
        attempt.listeningBand = getListeningBand(totalCorrect);
        attempt.listeningSectionScores = sectionScores;
        bands.push(attempt.listeningBand);
      }
    }

    // ── Score Reading ──────────────────────────────────────────────────────
    if (attempt.testType === "reading" && attempt.readingTestId) {
      const testDoc = await ReadingTest.findById(attempt.readingTestId);
      if (testDoc) {
        let totalCorrect = 0;
        const sectionScores = [];

        testDoc.passages.forEach((passage) => {
          let passageCorrect = 0;
          passage.questionGroups?.forEach((group) => {
            group.questions?.forEach((q) => {
              const qNum = String(q.questionNumber);
              const userAns = String(merged[qNum] || "").trim();
              const correct = isCorrect(userAns, q.answer);
              const isSkipped = userAns === "";

              correctAnswers[q.questionNumber] = Array.isArray(q.answer)
                ? q.answer.join(" / ")
                : q.answer;

              questionResults.push({
                questionNumber: q.questionNumber,
                userAnswer: userAns,
                correctAnswer: correctAnswers[q.questionNumber],
                isCorrect: correct,
                isSkipped,
              });

              if (correct) {
                totalCorrect++;
                passageCorrect++;
              }
            });
          });

          sectionScores.push({
            sectionNumber: passage.passageNumber,
            correct: passageCorrect,
            total: passage.questionRange.to - passage.questionRange.from + 1,
          });
        });

        attempt.readingScore = totalCorrect;
        attempt.readingBand = getReadingBand(totalCorrect, testDoc.testType);
        attempt.readingSectionScores = sectionScores;
        bands.push(attempt.readingBand);
      }
    }

    // ── Store Writing (no auto-score) ──────────────────────────────────────
    if (writingResponses.length > 0) {
      attempt.writingTaskResults = writingResponses.map((r) => ({
        taskNumber: r.taskNumber,
        responseText: r.responseText,
        wordCount:
          r.responseText?.trim().split(/\s+/).filter(Boolean).length || 0,
        scoredBy: "none",
      }));
    }

    if (bands.length > 0) attempt.overallBand = calcOverallBand(bands);

    attempt.status = "submitted";
    await attempt.save();

    // ── Return everything the frontend needs for the result modal ──────────
    res.json({
      success: true,
      result: {
        attemptId: attempt._id,
        // Scores
        listeningBand: attempt.listeningBand || null,
        readingBand: attempt.readingBand || null,
        writingBand: null,
        overallBand: attempt.overallBand || null,
        listeningScore: attempt.listeningScore || null,
        readingScore: attempt.readingScore || null,
        totalQuestions: questionResults.length || 40,
        // Section breakdowns
        listeningSectionScores: attempt.listeningSectionScores || [],
        readingSectionScores: attempt.readingSectionScores || [],
        // Per-question detail for the modal
        questionResults, // [{ questionNumber, userAnswer, correctAnswer, isCorrect, isSkipped }]
        correctAnswers, // { "1": "James", ... }
        // Writing
        writingPending: writingResponses.length > 0,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getTestAttempts = async (req, res) => {
  try {
    const { testType, status } = req.query;
    const page = parseInt(req.query.page) || 1;
    const limit = Math.min(parseInt(req.query.limit) || 20, 100);
    const skip = (page - 1) * limit;

    const query = { userId: req.user._id };
    if (testType) query.testType = testType;
    if (status) query.status = status;

    const [attempts, total] = await Promise.all([
      TestAttempt.find(query)
        // ?detail=1 also returns the written answers and teacher feedback
        .select(req.query.detail ? LIST_FIELDS + " writingTaskResults generalFeedback" : LIST_FIELDS)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      TestAttempt.countDocuments(query),
    ]);

    res.json({
      success: true,
      data: attempts.map(shape),
      pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getTotalAttempt = async (req, res) => {
  try {
    // Always the signed-in user. The :userId param is kept for URL
    // compatibility but is never trusted.
    const raw = await TestAttempt.find({ userId: req.user._id })
      .select(LIST_FIELDS)
      .sort({ submittedAt: -1, createdAt: -1 })
      .lean();
    const attempts = raw.map(shape);

    const done = attempts.filter((t) => t.status === "submitted");
    const bands = done.map((t) => t.overallBand || t.band).filter((b) => b != null);
    const count = (t) => done.filter((a) => a.testType === t).length;

    res.json({
      success: true,
      data: {
        attempts,
        stats: {
          total: done.length,
          inProgress: attempts.filter((t) => t.status === "in_progress").length,
          avgBand: bands.length
            ? parseFloat((bands.reduce((a, b) => a + b, 0) / bands.length).toFixed(1))
            : null,
          bestBand: bands.length ? Math.max(...bands) : null,
          totalTimeSpent: done.reduce((n, t) => n + (t.timeSpent || 0), 0),
          listening: count("listening"),
          reading: count("reading"),
          writing: count("writing"),
          full: count("full"),
          practice: count("practice"),
          article: count("article"),
        },
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── Record a finished activity ──────────────────────────────────────────────
// Used by pages that run in the browser: reading practice sets, article
// completion, writing tasks, local reading/listening tests.
// Idempotent: the same (user, clientId) updates instead of duplicating.
const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
const num = (v) => (Number.isFinite(Number(v)) ? Number(v) : null);

const KINDS = {
  reading_type: "practice",
  reading_test: "reading",
  listening_test: "listening",
  writing_task: "writing",
  full_test: "full",
  article_reading: "article",
  article_writing: "article",
};

exports.recordAttempt = async (req, res) => {
  try {
    const b = req.body || {};
    const testType = KINDS[b.kind];
    if (!testType)
      return res.status(400).json({ success: false, message: "Unknown kind" });

    const clientId = b.clientId ? String(b.clientId).slice(0, 120) : undefined;
    const total = num(b.totalQuestions);
    const totalQuestions = total != null ? clamp(Math.round(total), 0, 200) : null;
    const sc = num(b.score);
    const score =
      sc != null ? clamp(Math.round(sc), 0, totalQuestions ?? 200) : null;

    // Band only for question-based work with enough questions to mean something.
    let band = null;
    if (score != null && totalQuestions >= 10 && ["reading", "listening"].includes(testType)) {
      const as40 = Math.round((score / totalQuestions) * 40);
      band = b.kind === "listening_test" ? getListeningBand(as40) : getReadingBand(as40);
    }

    // Full mock test: listening + reading are scored in the browser against the
    // answer keys; the server converts each raw score (out of 40) to a band.
    let fullExtra = null;
    if (b.kind === "full_test") {
      const sec = b.sections || {};
      const raw = (k) => {
        const r = clamp(Math.round(num(sec[k]?.score) || 0), 0, 40);
        const t = clamp(Math.round(num(sec[k]?.total) || 40), 1, 40);
        return { r, t, as40: Math.round((r / t) * 40) };
      };
      const L = raw("listening");
      const R = raw("reading");
      const lb = getListeningBand(L.as40);
      const rb = getReadingBand(R.as40);
      fullExtra = {
        listeningScore: L.r,
        listeningBand: lb,
        readingScore: R.r,
        readingBand: rb,
        // Writing is marked by a teacher, so the overall band uses L + R only for now.
        overallBand: calcOverallBand([lb, rb]),
        score: L.r + R.r,
        totalQuestions: L.t + R.t,
      };
      const w = Array.isArray(b.writing) ? b.writing.slice(0, 2) : [];
      if (w.length)
        fullExtra.writingTaskResults = w.map((t, i) => ({
          taskNumber: i + 1,
          responseText: String(t || "").slice(0, 20000),
          wordCount: String(t || "").trim().split(/\s+/).filter(Boolean).length,
          scoredBy: "none",
        }));
    }

    const wordCount = clamp(Math.round(num(b.wordCount) || 0), 0, 5000);
    const isWriting = testType === "writing" || testType === "full";
    const now = new Date();

    const doc = {
      userId: req.user._id,
      testType,
      kind: b.kind,
      refKey: String(b.refKey || "").slice(0, 120),
      testTitle: String(b.title || "").slice(0, 200),
      seriesId: String(b.seriesId || "").slice(0, 60),
      testNumber: clamp(Math.round(num(b.testNumber) || 0), 0, 100000),
      status: "submitted",
      submittedAt: now,
      timeSpent: clamp(Math.round(num(b.timeSpent) || 0), 0, 6 * 3600),
      score,
      totalQuestions,
      band,
      wordCount,
      writingPending: isWriting,
      ...(isWriting ? { reviewStatus: "pending" } : {}),
      source: "client",
      meta: b.meta && typeof b.meta === "object" ? b.meta : undefined,
    };
    if (band != null) {
      if (testType === "reading") doc.readingBand = band;
      if (testType === "listening") doc.listeningBand = band;
      doc.overallBand = band;
    }
    if (fullExtra) {
      Object.assign(doc, fullExtra);
      doc.band = fullExtra.overallBand;
    } else if (isWriting && typeof b.responseText === "string") {
      doc.writingTaskResults = [
        {
          taskNumber: clamp(Math.round(num(b.taskNumber) || 1), 1, 2),
          responseText: b.responseText.slice(0, 20000),
          wordCount,
          scoredBy: "none",
        },
      ];
    }
    if (b.answers && typeof b.answers === "object") {
      doc.answers = new Map(
        Object.entries(b.answers)
          .slice(0, 200)
          .map(([k, v]) => [String(k).replace(/[.$]/g, "_"), v]),
      );
    }

    let attempt;
    if (clientId) {
      // A re-send must never reset a teacher's marking, so reviewStatus is insert-only.
      const { reviewStatus, ...rest } = doc;
      attempt = await TestAttempt.findOneAndUpdate(
        { userId: req.user._id, clientId },
        {
          $set: rest,
          $setOnInsert: { startedAt: now, clientId, ...(reviewStatus ? { reviewStatus } : {}) },
        },
        { new: true, upsert: true, setDefaultsOnInsert: true },
      );
    } else {
      attempt = await TestAttempt.create({ ...doc, startedAt: now });
    }
    res.status(201).json({ success: true, data: shape(attempt.toObject()) });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Un-mark something (e.g. "mark as not complete" on an article).
exports.deleteRecordedAttempt = async (req, res) => {
  try {
    const clientId = String(req.params.clientId || "");
    const r = await TestAttempt.deleteOne({
      userId: req.user._id,
      clientId,
      source: "client",
    });
    res.json({ success: true, deleted: r.deletedCount });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
