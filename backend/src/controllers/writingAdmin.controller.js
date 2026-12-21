const mongoose = require("mongoose");
const WritingPart2 = require("../models/WritingPart2");
const WritingType = require("../models/WritingType.model");
const WritingTopic = require("../models/WritingTopic.model");

const str = (v) => (typeof v === "string" ? v.trim() : "");
const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const validId = (id) => mongoose.Types.ObjectId.isValid(id);
const slugify = (s) =>
  str(s)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");

const COLORS = [
  "slate", "orange", "red", "amber", "violet", "rose", "teal",
  "emerald", "sky", "indigo", "cyan", "lime", "blue",
];

// What a brand-new database starts with (and what the old hard-coded list was).
const DEFAULT_TYPES = [
  { value: "agree_disagree", label: "Agree / Disagree", bodyLabels: ["Agree", "Disagree"], color: "orange" },
  { value: "both_view", label: "Discuss Both Views", bodyLabels: ["View 1", "View 2"], color: "red" },
  { value: "advantages_disadvantages", label: "Advantages / Disadvantages", bodyLabels: ["Positive", "Negative"], color: "violet" },
  { value: "cause_effect", label: "Cause & Effect", bodyLabels: ["Cause", "Effect"], color: "rose" },
  { value: "problem_solution", label: "Problem / Solution", bodyLabels: ["Problem", "Solution"], color: "amber" },
];

// Part 1 types are tied to the chart renderer, so they are fixed.
const PART1_TYPES = [
  { value: "pie", label: "Pie Chart", color: "teal" },
  { value: "bar", label: "Bar Chart", color: "emerald" },
  { value: "line", label: "Line Graph", color: "sky" },
  { value: "table", label: "Table", color: "indigo" },
  { value: "process", label: "Process Diagram", color: "cyan" },
  { value: "map", label: "Map", color: "lime" },
  { value: "change_table", label: "Change Table", color: "blue" },
];

const titleCase = (slug) =>
  slug.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

// Makes sure the type + topic collections exist for databases that were filled
// before the admin screens existed: starts from the defaults and adds anything
// the existing tests already use, so no test ends up with an unknown type/topic.
let seeding = null;
async function ensureSeeded() {
  if (!seeding) {
    seeding = (async () => {
      const typeCount = await WritingType.countDocuments({ part: 2 });
      if (typeCount === 0) {
        await WritingType.insertMany(
          DEFAULT_TYPES.map((t, i) => ({ ...t, part: 2, order: i })),
          { ordered: false },
        ).catch(() => {});
      }
      const [usedTypes, usedTopics] = await Promise.all([
        WritingPart2.distinct("type"),
        WritingPart2.distinct("topic"),
      ]);
      const haveTypes = new Set((await WritingType.find({ part: 2 }).distinct("value")));
      const missingTypes = usedTypes.filter((v) => v && !haveTypes.has(v));
      if (missingTypes.length) {
        await WritingType.insertMany(
          missingTypes.map((v, i) => ({
            part: 2, value: v, label: titleCase(v), order: 100 + i,
          })),
          { ordered: false },
        ).catch(() => {});
      }
      const haveTopics = new Set((await WritingTopic.find().distinct("name")).map((n) => n.toLowerCase()));
      const missingTopics = usedTopics.filter((n) => n && !haveTopics.has(n.toLowerCase()));
      if (missingTopics.length) {
        await WritingTopic.insertMany(missingTopics.map((name) => ({ name })), {
          ordered: false,
        }).catch(() => {});
      }
    })().catch((e) => {
      seeding = null; // try again next request
      throw e;
    });
  }
  return seeding;
}

// ───────────── student: type list for the filter chips ─────────────
exports.getWritingTypes = async (req, res) => {
  try {
    const part = req.query.part === "1" || req.query.part === "part1" ? 1 : 2;
    if (part === 1) return res.json({ success: true, data: PART1_TYPES });
    await ensureSeeded();
    const types = await WritingType.find({ part: 2 }).sort({ order: 1, createdAt: 1 }).lean();
    res.json({
      success: true,
      data: types.map((t) => ({ value: t.value, label: t.label, color: t.color, bodyLabels: t.bodyLabels })),
    });
  } catch (err) {
    console.error("getWritingTypes error:", err);
    res.status(500).json({ success: false, message: "Failed to load types" });
  }
};

// ───────────── admin: types ─────────────
function cleanType(body) {
  const label = str(body.label);
  if (!label) return { error: "Label is required." };
  const labels = (Array.isArray(body.bodyLabels) ? body.bodyLabels : [])
    .map(str)
    .slice(0, 2);
  while (labels.length < 2) labels.push(`Body ${labels.length + 1}`);
  return {
    data: {
      label,
      bodyLabels: labels.map((l, i) => l || `Body ${i + 1}`),
      color: COLORS.includes(body.color) ? body.color : "slate",
      order: Number.isFinite(Number(body.order)) ? Number(body.order) : 0,
    },
  };
}

exports.adminListTypes = async (req, res) => {
  try {
    await ensureSeeded();
    const [types, counts] = await Promise.all([
      WritingType.find({ part: 2 }).sort({ order: 1, createdAt: 1 }).lean(),
      WritingPart2.aggregate([{ $group: { _id: "$type", n: { $sum: 1 } } }]),
    ]);
    const used = Object.fromEntries(counts.map((c) => [c._id, c.n]));
    res.json({ success: true, data: types.map((t) => ({ ...t, testCount: used[t.value] || 0 })), colors: COLORS });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.adminCreateType = async (req, res) => {
  try {
    const { data, error } = cleanType(req.body || {});
    if (error) return res.status(400).json({ success: false, message: error });
    const value = slugify(req.body.value || data.label);
    if (!value) return res.status(400).json({ success: false, message: "Could not make an id from that label." });
    if (await WritingType.exists({ part: 2, value })) {
      return res.status(409).json({ success: false, message: "A type with this name already exists." });
    }
    const last = await WritingType.findOne({ part: 2 }).sort({ order: -1 }).lean();
    const doc = await WritingType.create({
      ...data, part: 2, value,
      order: req.body.order != null ? data.order : (last?.order ?? -1) + 1,
    });
    res.status(201).json({ success: true, data: doc });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.adminUpdateType = async (req, res) => {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ success: false, message: "Invalid id" });
    const { data, error } = cleanType(req.body || {});
    if (error) return res.status(400).json({ success: false, message: error });
    // `value` never changes: tests store it.
    const doc = await WritingType.findByIdAndUpdate(req.params.id, data, { new: true });
    if (!doc) return res.status(404).json({ success: false, message: "Type not found" });
    res.json({ success: true, data: doc });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.adminDeleteType = async (req, res) => {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ success: false, message: "Invalid id" });
    const doc = await WritingType.findById(req.params.id);
    if (!doc) return res.status(404).json({ success: false, message: "Type not found" });
    const inUse = await WritingPart2.countDocuments({ type: doc.value });
    if (inUse) {
      return res.status(409).json({
        success: false,
        message: `${inUse} writing test(s) use this type. Change or delete them first.`,
      });
    }
    await doc.deleteOne();
    res.json({ success: true, message: "Type deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ───────────── admin: topics ─────────────
exports.adminListTopics = async (req, res) => {
  try {
    await ensureSeeded();
    const [topics, counts] = await Promise.all([
      WritingTopic.find().collation({ locale: "en" }).sort({ name: 1 }).lean(),
      WritingPart2.aggregate([{ $group: { _id: "$topic", n: { $sum: 1 } } }]),
    ]);
    const used = Object.fromEntries(counts.map((c) => [c._id, c.n]));
    res.json({ success: true, data: topics.map((t) => ({ ...t, testCount: used[t.name] || 0 })) });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const topicExists = (name, exceptId) =>
  WritingTopic.exists({
    name: new RegExp(`^${escapeRegex(name)}$`, "i"),
    ...(exceptId ? { _id: { $ne: exceptId } } : {}),
  });

exports.adminCreateTopic = async (req, res) => {
  try {
    const name = str(req.body?.name);
    if (!name) return res.status(400).json({ success: false, message: "Topic name is required." });
    if (await topicExists(name)) {
      return res.status(409).json({ success: false, message: "This topic already exists." });
    }
    const doc = await WritingTopic.create({ name });
    res.status(201).json({ success: true, data: doc });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.adminUpdateTopic = async (req, res) => {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ success: false, message: "Invalid id" });
    const name = str(req.body?.name);
    if (!name) return res.status(400).json({ success: false, message: "Topic name is required." });
    const doc = await WritingTopic.findById(req.params.id);
    if (!doc) return res.status(404).json({ success: false, message: "Topic not found" });
    if (await topicExists(name, doc._id)) {
      return res.status(409).json({ success: false, message: "Another topic already has this name." });
    }
    const oldName = doc.name;
    doc.name = name;
    await doc.save();
    // Tests keep the topic as text, so follow the rename.
    if (oldName !== name) await WritingPart2.updateMany({ topic: oldName }, { topic: name });
    res.json({ success: true, data: doc });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.adminDeleteTopic = async (req, res) => {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ success: false, message: "Invalid id" });
    const doc = await WritingTopic.findById(req.params.id);
    if (!doc) return res.status(404).json({ success: false, message: "Topic not found" });
    const inUse = await WritingPart2.countDocuments({ topic: doc.name });
    if (inUse) {
      return res.status(409).json({
        success: false,
        message: `${inUse} writing test(s) use this topic. Change or delete them first.`,
      });
    }
    await doc.deleteOne();
    res.json({ success: true, message: "Topic deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ───────────── admin: Part 2 tests ─────────────
const IDEA_KEYS = ["ts", "ex", "dev", "example", "con"];

function cleanBody(b) {
  if (!b || typeof b !== "object") return null;
  const out = { label: str(b.label) };
  let any = false;
  for (const k of IDEA_KEYS) {
    out[k] = typeof b[k] === "string" ? b[k].trim() : "";
    if (out[k]) any = true;
  }
  return any ? out : null;
}

async function buildPart2(body) {
  const prompt = str(body.prompt);
  if (!prompt) return { error: "The question (prompt) is required." };

  const type = slugify(body.type);
  if (!type || !(await WritingType.exists({ part: 2, value: type }))) {
    return { error: "Choose a valid essay type." };
  }

  const topic = str(body.topic);
  if (!topic) return { error: "Choose a topic." };
  // A topic typed in the form is created on the fly, so it shows up in the topic list.
  if (!(await topicExists(topic))) await WritingTopic.create({ name: topic });
  const canonical = await WritingTopic.findOne({
    name: new RegExp(`^${escapeRegex(topic)}$`, "i"),
  }).lean();

  const minWords = Number(body.minWords);
  const title = str(body.title) || `${canonical.name} — Task 2`;

  return {
    data: {
      title,
      type,
      topic: canonical.name,
      prompt,
      priority: body.priority === "extra" ? "extra" : "main",
      status: body.status === "published" ? "published" : "draft",
      isDemo: !!body.isDemo,
      minWords: Number.isFinite(minWords) && minWords > 0 ? minWords : 250,
      subtitle: str(body.subtitle) || undefined,
      subtitleFull: str(body.subtitleFull) || undefined,
      ideas: {
        body1: cleanBody(body.ideas?.body1),
        body2: cleanBody(body.ideas?.body2),
      },
    },
  };
}

exports.adminListPart2 = async (req, res) => {
  try {
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 20, 1), 100);
    const filter = {};
    if (req.query.type && req.query.type !== "all") filter.type = str(req.query.type);
    if (req.query.topic && req.query.topic !== "all") filter.topic = str(req.query.topic);
    if (req.query.status === "draft" || req.query.status === "published") filter.status = req.query.status;
    if (str(req.query.q)) {
      const rx = new RegExp(escapeRegex(str(req.query.q)), "i");
      filter.$or = [{ title: rx }, { topic: rx }, { prompt: rx }];
    }
    const [docs, total] = await Promise.all([
      WritingPart2.find(filter)
        .select("testNumber title type topic prompt status priority isDemo ideas updatedAt")
        .sort({ testNumber: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      WritingPart2.countDocuments(filter),
    ]);
    res.json({
      success: true,
      data: docs.map((d) => ({ ...d, hasIdeas: !!(d.ideas?.body1 || d.ideas?.body2) })),
      pagination: { page, limit, total, totalPages: Math.max(Math.ceil(total / limit), 1) },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.adminGetPart2 = async (req, res) => {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ success: false, message: "Invalid id" });
    const doc = await WritingPart2.findById(req.params.id).lean();
    if (!doc) return res.status(404).json({ success: false, message: "Test not found" });
    res.json({ success: true, data: doc });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.adminCreatePart2 = async (req, res) => {
  try {
    const { data, error } = await buildPart2(req.body || {});
    if (error) return res.status(400).json({ success: false, message: error });
    // testNumber is unique: take the next free one (retry if two admins save at once).
    for (let attempt = 0; attempt < 3; attempt++) {
      const last = await WritingPart2.findOne().sort({ testNumber: -1 }).select("testNumber").lean();
      try {
        const doc = await WritingPart2.create({ ...data, testNumber: (last?.testNumber || 0) + 1 });
        return res.status(201).json({ success: true, data: doc });
      } catch (e) {
        if (e?.code !== 11000 || attempt === 2) throw e;
      }
    }
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.adminUpdatePart2 = async (req, res) => {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ success: false, message: "Invalid id" });
    const { data, error } = await buildPart2(req.body || {});
    if (error) return res.status(400).json({ success: false, message: error });
    const doc = await WritingPart2.findByIdAndUpdate(req.params.id, data, { new: true, runValidators: true });
    if (!doc) return res.status(404).json({ success: false, message: "Test not found" });
    res.json({ success: true, data: doc });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.adminSetPart2Status = async (req, res) => {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ success: false, message: "Invalid id" });
    const status = req.body?.status === "published" ? "published" : "draft";
    const doc = await WritingPart2.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!doc) return res.status(404).json({ success: false, message: "Test not found" });
    res.json({ success: true, data: { _id: doc._id, status: doc.status } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.adminDeletePart2 = async (req, res) => {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ success: false, message: "Invalid id" });
    const doc = await WritingPart2.findByIdAndDelete(req.params.id);
    if (!doc) return res.status(404).json({ success: false, message: "Test not found" });
    res.json({ success: true, message: "Test deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
