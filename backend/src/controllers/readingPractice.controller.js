const mongoose = require("mongoose");
const ReadingPracticeSet = require("../models/ReadingPracticeSet.model");
const { TYPES, TYPE_IDS } = require("../config/readingPractice");

const str = (v) => (typeof v === "string" ? v.trim() : "");
const strList = (v) =>
  (Array.isArray(v) ? v : [])
    .map((x) => str(x))
    .filter(Boolean);
const cleanOptions = (v) =>
  (Array.isArray(v) ? v : [])
    .map((o) => ({ id: str(o?.id), text: str(o?.text) }))
    .filter((o) => o.id);

const sameId = (a, b) => str(a).toLowerCase() === str(b).toLowerCase();

// Turns the request body into a clean document, or returns { error }.
function buildSet(body) {
  const type = str(body.type);
  const cfg = TYPES[type];
  if (!cfg) return { error: `Invalid type. Use one of: ${TYPE_IDS.join(", ")}` };

  const title = str(body.title);
  if (!title) return { error: "Title is required (e.g. the passage name)." };

  if (!Array.isArray(body.blocks) || body.blocks.length === 0) {
    return { error: "Add at least one passage with a question." };
  }

  const blocks = [];
  for (let bi = 0; bi < body.blocks.length; bi++) {
    const b = body.blocks[bi] || {};
    const where = `Passage ${bi + 1}`;
    const passage = str(b.passage);
    if (!passage) return { error: `${where}: passage text is required.` };
    if (!Array.isArray(b.questions) || b.questions.length === 0) {
      return { error: `${where}: add at least one question.` };
    }
    const sharedOptions = cleanOptions(b.options);

    const questions = [];
    for (let qi = 0; qi < b.questions.length; qi++) {
      const q = b.questions[qi] || {};
      const qWhere = `${where}, question ${qi + 1}`;
      const text = str(q.text);
      if (!text) return { error: `${qWhere}: question text is required.` };
      const answer = str(q.answer);
      if (!answer) return { error: `${qWhere}: the correct answer is required.` };

      const format = cfg.format;
      let options = [];
      let finalAnswer = answer;

      if (format === "choice") {
        if (cfg.preset) {
          const hit = cfg.preset.find((p) => sameId(p, answer));
          if (!hit) {
            return { error: `${qWhere}: answer must be one of ${cfg.preset.join(", ")}.` };
          }
          finalAnswer = hit;
        } else {
          options = cleanOptions(q.options);
          const usable = options.length ? options : sharedOptions;
          if (usable.length < 2) {
            return { error: `${qWhere}: add at least two options.` };
          }
          const hit = usable.find((o) => sameId(o.id, answer));
          if (!hit) {
            return { error: `${qWhere}: the correct answer "${answer}" is not in the options.` };
          }
          finalAnswer = hit.id;
        }
      }

      questions.push({
        text,
        afterText: typeof q.afterText === "string" ? q.afterText : "",
        format,
        options,
        answer: finalAnswer,
        alternatives: format === "text" ? strList(q.alternatives) : [],
        keywords: strList(q.keywords),
        evidence: str(q.evidence),
        explanation: typeof q.explanation === "string" ? q.explanation.trim() : "",
      });
    }

    blocks.push({
      passage,
      instruction: str(b.instruction),
      options: cfg.preset ? [] : sharedOptions,
      questions,
    });
  }

  return {
    data: {
      type,
      book: str(body.book),
      testNo: Number.isFinite(Number(body.testNo)) ? Number(body.testNo) : 1,
      passageNo: Number.isFinite(Number(body.passageNo)) ? Number(body.passageNo) : 1,
      title,
      status: body.status === "published" ? "published" : "draft",
      blocks,
    },
  };
}

const NATURAL = { locale: "en", numericOrdering: true };
const SORT = { book: 1, testNo: 1, passageNo: 1, createdAt: 1 };

const toLite = (d) => ({
  _id: d._id,
  type: d.type,
  book: d.book,
  testNo: d.testNo,
  passageNo: d.passageNo,
  title: d.title,
  status: d.status,
  blockCount: d.blocks?.length || 0,
  questionCount: (d.blocks || []).reduce((n, b) => n + (b.questions?.length || 0), 0),
  updatedAt: d.updatedAt,
});

const validId = (id) => mongoose.Types.ObjectId.isValid(id);

// ───────────── student (published sets only) ─────────────
exports.listPublished = async (req, res) => {
  try {
    const filter = { status: "published" };
    if (typeof req.query.type === "string" && TYPES[req.query.type]) {
      filter.type = req.query.type;
    }
    const docs = await ReadingPracticeSet.find(filter)
      .collation(NATURAL)
      .sort(SORT)
      .lean();
    res.json({ success: true, data: docs.map(toLite) });
  } catch (err) {
    console.error("listPublished error:", err);
    res.status(500).json({ success: false, message: "Failed to load practice sets" });
  }
};

exports.getPublished = async (req, res) => {
  try {
    if (!validId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid id" });
    }
    const doc = await ReadingPracticeSet.findOne({
      _id: req.params.id,
      status: "published",
    }).lean();
    if (!doc) return res.status(404).json({ success: false, message: "Set not found" });
    res.json({ success: true, data: doc });
  } catch (err) {
    console.error("getPublished error:", err);
    res.status(500).json({ success: false, message: "Failed to load the set" });
  }
};

// ───────────── admin ─────────────
exports.adminList = async (req, res) => {
  try {
    const filter = {};
    if (typeof req.query.type === "string" && TYPES[req.query.type]) {
      filter.type = req.query.type;
    }
    if (req.query.status === "draft" || req.query.status === "published") {
      filter.status = req.query.status;
    }
    const docs = await ReadingPracticeSet.find(filter)
      .collation(NATURAL)
      .sort(SORT)
      .lean();
    res.json({ success: true, data: docs.map(toLite) });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.adminGet = async (req, res) => {
  try {
    if (!validId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid id" });
    }
    const doc = await ReadingPracticeSet.findById(req.params.id).lean();
    if (!doc) return res.status(404).json({ success: false, message: "Set not found" });
    res.json({ success: true, data: doc });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.adminCreate = async (req, res) => {
  try {
    const { data, error } = buildSet(req.body || {});
    if (error) return res.status(400).json({ success: false, message: error });
    const doc = await ReadingPracticeSet.create(data);
    res.status(201).json({ success: true, message: "Set created", data: doc });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.adminUpdate = async (req, res) => {
  try {
    if (!validId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid id" });
    }
    const { data, error } = buildSet(req.body || {});
    if (error) return res.status(400).json({ success: false, message: error });
    const doc = await ReadingPracticeSet.findByIdAndUpdate(req.params.id, data, {
      new: true,
      runValidators: true,
    });
    if (!doc) return res.status(404).json({ success: false, message: "Set not found" });
    res.json({ success: true, message: "Set updated", data: doc });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.adminSetStatus = async (req, res) => {
  try {
    if (!validId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid id" });
    }
    const status = req.body?.status === "published" ? "published" : "draft";
    const doc = await ReadingPracticeSet.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true },
    );
    if (!doc) return res.status(404).json({ success: false, message: "Set not found" });
    res.json({ success: true, data: toLite(doc.toObject()) });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.adminDelete = async (req, res) => {
  try {
    if (!validId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid id" });
    }
    const doc = await ReadingPracticeSet.findByIdAndDelete(req.params.id);
    if (!doc) return res.status(404).json({ success: false, message: "Set not found" });
    res.json({ success: true, message: "Set deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports._buildSet = buildSet; // exported for tests
