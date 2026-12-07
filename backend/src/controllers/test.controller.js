const { FullTest } = require("../models");
const { TEST_MODELS, stripAnswers } = require("../utils/testHelpers");

exports.getTestsByType = async (req, res) => {
  try {
    const { type } = req.params;
    const Model = TEST_MODELS[type];
    if (!Model)
      return res.status(400).json({ success: false, message: "Invalid type" });

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const seriesId = req.query.seriesId?.trim();
    const search = req.query.search?.trim();

    const query = { isPublished: true }; // ← students see published only
    if (seriesId) query.seriesId = seriesId;
    if (search) query.title = { $regex: search, $options: "i" };

    const [tests, total] = await Promise.all([
      Model.find(query)
        .select(
          "seriesId testNumber title difficulty totalDuration totalAttempts isFreeScoring sectionsAvailable",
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
    const Model = TEST_MODELS[type];
    if (!Model)
      return res.status(400).json({ success: false, message: "Invalid type" });

    const doc =
      type === "full"
        ? await FullTest.findOne({ _id: id, isPublished: true })
            .populate("listeningTest")
            .populate("readingTest")
            .populate("writingTest")
        : await Model.findOne({ _id: id, isPublished: true });

    if (!doc)
      return res
        .status(404)
        .json({ success: false, message: "Test not found" });

    res.json({ success: true, data: stripAnswers(doc) });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
