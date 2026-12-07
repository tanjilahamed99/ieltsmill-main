const { FullTest } = require("../models");
const { ADMIN_TEST_MODELS, sanitizeTestData } = require("../utils/testHelpers");
const { updateSeriesCounts } = require("../services/series.service");

exports.getTestsByType = async (req, res) => {
  try {
    const { type } = req.params;
    const Model = ADMIN_TEST_MODELS[type];
    if (!Model)
      return res.status(400).json({ success: false, message: "Invalid type" });

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const seriesId = req.query.seriesId?.trim(); // ← just add .trim()
    const search = req.query.search;

    const query = {};
    if (seriesId) query.seriesId = seriesId;
    if (search) query.title = { $regex: search, $options: "i" };

    const [tests, total] = await Promise.all([
      Model.find(query)
        .select(
          "-sections.questions.answer -passages.questionGroups.questions.answer -tasks.modelAnswer",
        )
        .sort({ seriesId: 1, testNumber: 1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Model.countDocuments(query),
    ]);

    res.json({
      success: true,
      data: tests,
      pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getTestById = async (req, res) => {
  try {
    const { type, id } = req.params;
    const Model = ADMIN_TEST_MODELS[type];
    if (!Model)
      return res.status(400).json({ success: false, message: "Invalid type" });

    let doc;
    if (type === "full") {
      doc = await FullTest.findById(id)
        .populate("listeningTest", "title seriesId testNumber difficulty")
        .populate("readingTest", "title seriesId testNumber difficulty")
        .populate("writingTest", "title seriesId testNumber difficulty");
    } else {
      doc = await Model.findById(id); // includes answers — admin only
    }

    if (!doc)
      return res
        .status(404)
        .json({ success: false, message: "Test not found" });

    res.json({ success: true, data: doc });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.createTest = async (req, res) => {
  try {
    const { type } = req.params;
    const Model = ADMIN_TEST_MODELS[type];
    if (!Model)
      return res.status(400).json({ success: false, message: "Invalid type" });

    const cleanData = sanitizeTestData(req.body, type);
    const doc = await Model.create(cleanData);

    updateSeriesCounts(req.body.seriesId, type).catch(console.error);

    res.status(201).json({ success: true, data: doc });
  } catch (err) {
    if (err.code === 11000)
      return res.status(409).json({
        success: false,
        message: "Test with this series + number already exists",
      });
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.updateTest = async (req, res) => {
  try {
    const { type, id } = req.params;
    const Model = ADMIN_TEST_MODELS[type];
    if (!Model)
      return res.status(400).json({ success: false, message: "Invalid type" });

    const cleanData = sanitizeTestData(req.body, type);
    const doc = await Model.findByIdAndUpdate(
      id,
      { $set: cleanData },
      { new: true, runValidators: true },
    );
    if (!doc)
      return res.status(404).json({ success: false, message: "Not found" });

    res.json({ success: true, data: doc });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.updateTestPublishStatus = async (req, res) => {
  try {
    const { type, id } = req.params;
    const { isPublished } = req.body;
    const Model = ADMIN_TEST_MODELS[type];
    if (!Model)
      return res.status(400).json({ success: false, message: "Invalid type" });

    const doc = await Model.findByIdAndUpdate(
      id,
      { isPublished },
      { new: true },
    );
    if (!doc)
      return res.status(404).json({ success: false, message: "Not found" });

    res.json({ success: true, data: { isPublished: doc.isPublished } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.deleteTest = async (req, res) => {
  try {
    const { type, id } = req.params;
    const Model = ADMIN_TEST_MODELS[type];
    if (!Model)
      return res.status(400).json({ success: false, message: "Invalid type" });

    const doc = await Model.findByIdAndDelete(id);
    if (!doc)
      return res.status(404).json({ success: false, message: "Not found" });

    updateSeriesCounts(doc.seriesId, type).catch(console.error);

    res.json({ success: true, message: "Deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
