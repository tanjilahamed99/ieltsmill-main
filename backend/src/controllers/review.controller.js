// Admin review of writing: lists submissions, saves the teacher's marks and
// emails the result to the student.
const { TestAttempt } = require("../models");
const sendEmail = require("../utils/sendEmail");
const { roundBand, calcOverallBand } = require("../utils/bandScore");

const KINDS = { writing: ["writing"], full: ["full"] };
const isId = (v) => /^[a-f\d]{24}$/i.test(String(v));
const clampBand = (v) => {
  const n = Number(v);
  if (!Number.isFinite(n)) return 0;
  return Math.min(9, Math.max(0, Math.round(n * 2) / 2));
};
const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

// Rows an admin should see: finished attempts that contain writing.
function baseQuery(kind) {
  return {
    testType: { $in: KINDS[kind] },
    status: "submitted",
    "writingTaskResults.0": { $exists: true },
  };
}

const row = (a) => ({
  _id: a._id,
  testType: a.testType,
  title: a.testTitle,
  student: a.userId ? { _id: a.userId._id, name: a.userId.name, email: a.userId.email } : null,
  submittedAt: a.submittedAt,
  wordCounts: (a.writingTaskResults || []).map((t) => t.wordCount || 0),
  reviewStatus: a.reviewStatus === "marked" ? "marked" : "pending",
  writingBand: a.writingBand ?? null,
  overallBand: a.overallBand ?? null,
  listeningBand: a.listeningBand ?? null,
  readingBand: a.readingBand ?? null,
  markedAt: a.markedAt || null,
  emailedAt: a.emailedAt || null,
});

// GET /api/admin/submissions?kind=writing|full&status=pending|marked|all&q=&page=
exports.listSubmissions = async (req, res) => {
  try {
    const kind = KINDS[req.query.kind] ? req.query.kind : "writing";
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(50, parseInt(req.query.limit) || 20);
    const query = baseQuery(kind);
    if (req.query.status === "marked") query.reviewStatus = "marked";
    else if (req.query.status === "pending") query.reviewStatus = { $ne: "marked" };

    // Search by student name / email.
    const q = String(req.query.q || "").trim();
    if (q) {
      const { User } = require("../models");
      const rx = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
      const ids = await User.find({ $or: [{ name: rx }, { email: rx }] }).select("_id").limit(200).lean();
      query.userId = { $in: ids.map((u) => u._id) };
    }

    const [items, total, pending, marked] = await Promise.all([
      TestAttempt.find(query)
        .select("testType testTitle userId submittedAt writingTaskResults.wordCount reviewStatus writingBand overallBand listeningBand readingBand markedAt emailedAt")
        .populate("userId", "name email")
        .sort({ submittedAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      TestAttempt.countDocuments(query),
      TestAttempt.countDocuments({ ...baseQuery(kind), reviewStatus: { $ne: "marked" } }),
      TestAttempt.countDocuments({ ...baseQuery(kind), reviewStatus: "marked" }),
    ]);

    res.json({
      success: true,
      data: items.map(row),
      counts: { pending, marked },
      pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/admin/submissions/:id
exports.getSubmission = async (req, res) => {
  try {
    if (!isId(req.params.id)) return res.status(404).json({ success: false, message: "Not found" });
    const a = await TestAttempt.findById(req.params.id).populate("userId", "name email").lean();
    if (!a || !KINDS.writing.concat(KINDS.full).includes(a.testType))
      return res.status(404).json({ success: false, message: "Not found" });
    res.json({
      success: true,
      data: {
        ...row(a),
        tasks: a.writingTaskResults || [],
        generalFeedback: a.generalFeedback || "",
        listeningScore: a.listeningScore ?? null,
        readingScore: a.readingScore ?? null,
        prompt: a.meta?.prompt || "",
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// IELTS weights Task 2 double. One task alone is just its own band.
function writingBandFrom(tasks) {
  const t1 = tasks.find((t) => t.taskNumber === 1);
  const t2 = tasks.find((t) => t.taskNumber === 2);
  if (t1 && t2) return roundBand((t1.bandScore + 2 * t2.bandScore) / 3);
  return (t1 || t2 || tasks[0]).bandScore;
}

function buildEmail(a, student, tasks, writingBand, generalFeedback) {
  const title = a.testTitle || "your writing test";
  const lines = [];
  lines.push(`Hi ${student.name || "there"},`, "", `Your teacher has marked ${title}.`, "");
  if (a.testType === "full") {
    lines.push(`Listening: ${a.listeningBand ?? "-"}  (${a.listeningScore ?? "-"} correct)`);
    lines.push(`Reading: ${a.readingBand ?? "-"}  (${a.readingScore ?? "-"} correct)`);
  }
  lines.push(`Writing: ${writingBand}`);
  if (a.testType === "full") lines.push(`Overall band: ${a.overallBand ?? "-"}`);
  lines.push("");
  for (const t of tasks) {
    lines.push(
      `Task ${t.taskNumber} - Band ${t.bandScore}`,
      `  Task achievement/response: ${t.taskAchievement}`,
      `  Coherence and cohesion: ${t.coherenceCohesion}`,
      `  Lexical resource: ${t.lexicalResource}`,
      `  Grammatical range and accuracy: ${t.grammaticalRange}`,
    );
    if (t.feedback) lines.push(`  Feedback: ${t.feedback}`);
    lines.push("");
  }
  if (generalFeedback) lines.push("General feedback:", generalFeedback, "");
  lines.push("Keep practising!", "IELTS-MILL");
  const text = lines.join("\n");

  const crit = (label, v) =>
    `<tr><td style="padding:4px 12px 4px 0;color:#64748b">${label}</td><td style="padding:4px 0;font-weight:600">${v}</td></tr>`;
  const html = `
<div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;color:#0f172a">
  <h2 style="margin:0 0 4px">Your writing result</h2>
  <p style="margin:0 0 16px;color:#64748b">${esc(title)}</p>
  <p>Hi ${esc(student.name || "there")}, your teacher has marked your test.</p>
  <div style="background:#f8fafc;border-radius:12px;padding:16px;margin:16px 0">
    ${a.testType === "full" ? `<p style="margin:0 0 6px">Listening <b>${esc(a.listeningBand ?? "-")}</b> &nbsp;·&nbsp; Reading <b>${esc(a.readingBand ?? "-")}</b></p>` : ""}
    <p style="margin:0;font-size:20px">Writing band <b style="color:#ef4444">${esc(writingBand)}</b>${a.testType === "full" ? ` &nbsp;·&nbsp; Overall <b style="color:#ef4444">${esc(a.overallBand ?? "-")}</b>` : ""}</p>
  </div>
  ${tasks
    .map(
      (t) => `<div style="border:1px solid #e2e8f0;border-radius:12px;padding:14px;margin:12px 0">
    <p style="margin:0 0 8px;font-weight:700">Task ${t.taskNumber} — Band ${t.bandScore}</p>
    <table style="font-size:14px;border-collapse:collapse">
      ${crit("Task achievement / response", t.taskAchievement)}${crit("Coherence and cohesion", t.coherenceCohesion)}${crit("Lexical resource", t.lexicalResource)}${crit("Grammatical range and accuracy", t.grammaticalRange)}
    </table>
    ${t.feedback ? `<p style="margin:10px 0 0;white-space:pre-line">${esc(t.feedback)}</p>` : ""}
  </div>`,
    )
    .join("")}
  ${generalFeedback ? `<p style="white-space:pre-line"><b>General feedback</b><br>${esc(generalFeedback)}</p>` : ""}
  <p style="color:#64748b">Keep practising! — IELTS-MILL</p>
</div>`;
  return { subject: `Your IELTS writing result — ${title}`, text, html };
}

async function emailResult(a, student, tasks, writingBand, generalFeedback) {
  if (!student?.email) throw new Error("Student has no email address");
  const { subject, text, html } = buildEmail(a, student, tasks, writingBand, generalFeedback);
  await sendEmail(student.email, subject, text, { html, fromName: "IELTS-MILL" });
  a.emailedAt = new Date();
  await a.save();
}

// PUT /api/admin/submissions/:id/mark
// body: { tasks:[{taskNumber, taskAchievement, coherenceCohesion, lexicalResource, grammaticalRange, feedback}],
//         generalFeedback, sendEmail }
exports.markSubmission = async (req, res) => {
  try {
    if (!isId(req.params.id)) return res.status(404).json({ success: false, message: "Not found" });
    const a = await TestAttempt.findById(req.params.id).populate("userId", "name email");
    if (!a || !["writing", "full"].includes(a.testType) || !a.writingTaskResults?.length)
      return res.status(404).json({ success: false, message: "Submission not found" });

    const input = Array.isArray(req.body.tasks) ? req.body.tasks : [];
    const tasks = a.writingTaskResults.map((t) => {
      const m = input.find((x) => Number(x.taskNumber) === t.taskNumber) || {};
      const ta = clampBand(m.taskAchievement);
      const cc = clampBand(m.coherenceCohesion);
      const lr = clampBand(m.lexicalResource);
      const gr = clampBand(m.grammaticalRange);
      return {
        ...(t.toObject ? t.toObject() : t),
        taskAchievement: ta,
        coherenceCohesion: cc,
        lexicalResource: lr,
        grammaticalRange: gr,
        bandScore: roundBand((ta + cc + lr + gr) / 4),
        feedback: String(m.feedback || "").slice(0, 5000),
        scoredBy: "manual",
        scoredAt: new Date(),
      };
    });
    if (tasks.some((t) => !t.bandScore))
      return res.status(400).json({ success: false, message: "Give every task a score before saving" });

    const writingBand = writingBandFrom(tasks);
    const generalFeedback = String(req.body.generalFeedback || "").slice(0, 5000);

    a.writingTaskResults = tasks;
    a.writingBand = writingBand;
    a.generalFeedback = generalFeedback;
    a.reviewStatus = "marked";
    a.writingPending = false;
    a.markedAt = new Date();
    a.markedBy = req.user._id;
    if (a.testType === "full") {
      a.overallBand = calcOverallBand([a.listeningBand, a.readingBand, writingBand]);
    } else {
      a.overallBand = writingBand;
    }
    a.band = a.overallBand;
    await a.save();

    let emailSent = false;
    let emailError = null;
    if (req.body.sendEmail) {
      try {
        await emailResult(a, a.userId, tasks, writingBand, generalFeedback);
        emailSent = true;
      } catch (err) {
        emailError = err.message;
      }
    }
    // Marking is saved even if the email fails; the admin can press "Resend".
    res.json({ success: true, emailSent, emailError, data: { writingBand, overallBand: a.overallBand } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/admin/submissions/:id/email  — send (or resend) the result of a marked submission
exports.emailSubmission = async (req, res) => {
  try {
    if (!isId(req.params.id)) return res.status(404).json({ success: false, message: "Not found" });
    const a = await TestAttempt.findById(req.params.id).populate("userId", "name email");
    if (!a || a.reviewStatus !== "marked")
      return res.status(400).json({ success: false, message: "Mark the submission before emailing it" });
    await emailResult(a, a.userId, a.writingTaskResults, a.writingBand, a.generalFeedback);
    res.json({ success: true, emailedAt: a.emailedAt });
  } catch (err) {
    res.status(500).json({ success: false, message: `Could not send email: ${err.message}` });
  }
};
