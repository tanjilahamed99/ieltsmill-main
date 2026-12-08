const WritingPart1 = require("../models/WritingPart1");
const WritingPart2 = require("../models/WritingPart2");

const PARTS = {
  part1: { Model: WritingPart1, searchFields: ["title", "prompt"] },
  part2: { Model: WritingPart2, searchFields: ["title", "topic", "prompt"] },
};

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Short heading for list rows. Part 2 uses its topic, Part 1 uses the chart title.
const toHeading = (part, doc) => {
  if (part === "part2") return doc.topic || doc.title;
  const c = doc.charts?.[0];
  if (c?.title) return c.title;
  if (c?.titleBefore) return c.titleBefore.split(" — ")[0];
  return doc.title;
};

exports.getWritingTests = async (req, res) => {
  try {
    const part = req.params.part;
    const cfg = PARTS[part];
    if (!cfg) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid part. Use part1 or part2." });
    }

    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(
      Math.max(parseInt(req.query.limit, 10) || 10, 1),
      50,
    );

    const filter = { status: "published" };

    if (
      typeof req.query.type === "string" &&
      req.query.type &&
      req.query.type !== "all"
    ) {
      filter.type = req.query.type;
    }

    if (typeof req.query.q === "string" && req.query.q.trim()) {
      const rx = new RegExp(escapeRegex(req.query.q.trim()), "i");
      filter.$or = cfg.searchFields.map((f) => ({ [f]: rx }));
    }

    const [docs, total] = await Promise.all([
      cfg.Model.find(filter)
        .sort({ testNumber: 1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      cfg.Model.countDocuments(filter),
    ]);

    const data = docs.map((d) => ({
      _id: d._id,
      testNumber: d.testNumber,
      title: d.title,
      heading: toHeading(part, d),
      type: d.type,
      topic: d.topic,
      prompt: d.prompt,
      priority: d.priority,
      minWords: d.minWords,
    }));

    res.json({
      success: true,
      data,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.max(Math.ceil(total / limit), 1),
      },
    });
  } catch (err) {
    console.error("getWritingTests error:", err);
    res
      .status(500)
      .json({ success: false, message: "Failed to load writing tests" });
  }
};

exports.getWritingTestById = async (req, res) => {
  try {
    const cfg = PARTS[req.params.part];
    const testNumber = parseInt(req.params.testNumber, 10);
    if (!cfg || Number.isNaN(testNumber)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid request" });
    }

    const doc = await cfg.Model.findOne({
      testNumber,
      status: "published",
    }).lean();
    if (!doc) {
      return res
        .status(404)
        .json({ success: false, message: "Test not found" });
    }

    res.json({ success: true, data: doc });
  } catch (err) {
    console.error("getWritingTestById error:", err);
    res
      .status(500)
      .json({ success: false, message: "Failed to load writing test" });
  }
};
