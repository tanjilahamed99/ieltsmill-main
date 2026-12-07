const mongoose = require("mongoose");
const { ReadingArticle, WritingArticle } = require("../models");

exports.getArticles = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 20,
      level,
      category,
      difficulty,
      search,
      sortBy = "createdAt",
      sortOrder = "desc",
    } = req.query;

    const { type } = req.params;

    // Build filter
    const filter = {};
    if (level) filter.level = level;
    if (category) filter.category = category;
    if (difficulty) filter.difficulty = difficulty;
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { category: { $regex: search, $options: "i" } },
        // passage only exists on reading, but MongoDB ignores missing fields
        { passage: { $regex: search, $options: "i" } },
      ];
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const sort = { [sortBy]: sortOrder === "desc" ? -1 : 1 };

    // ✅ Fixed: was `let tess` (typo) — must be `let tests`
    let tests;
    let total;

    if (type === "reading") {
      // ✅ Fixed: destructure { ReadingArticle } from the model export
      tests = await ReadingArticle.find(filter)
        .sort(sort)
        .skip(skip)
        .limit(parseInt(limit));

      total = await ReadingArticle.countDocuments(filter);
    } else if (type === "writing") {
      tests = await WritingArticle.find(filter)
        .sort(sort)
        .skip(skip)
        .limit(parseInt(limit));

      total = await WritingArticle.countDocuments(filter);
    } else {
      return res.status(400).json({
        success: false,
        message: "Invalid type. Use 'reading' or 'writing'.",
      });
    }

    res.json({
      success: true,
      data: tests,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit)),
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getArticleById = async (req, res) => {
  try {
    const { id, type } = req.params;

    if (!type) {
      return res.status(400).json({
        success: false,
        message: "Invalid type",
      });
    }

    // Check if it's a valid ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid test ID format",
      });
    }

    let test;

    if (type === "reading") {
      test = await ReadingArticle.findById(id);

      if (!test) {
        return res.status(404).json({
          success: false,
          message: "Reading test not found",
        });
      }
    } else if (type === 'writing') {
      test = await WritingArticle.findById(id);

      if (!test) {
        return res.status(404).json({
          success: false,
          message: "Reading test not found",
        });
      }
    }

    res.json({
      success: true,
      data: test,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.createArticle = async (req, res) => {
  try {
    const { title, level, category, time, passage, difficulty } = req.body;
    const { type } = req.params;

    // Validate required fields
    if (!title || !category || !type) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields: title, category, passage, type",
      });
    }

    let data;

    if (type === "reading") {
      // Create the reading test
      data = new ReadingArticle(req.body);
      await data.save();
    } else if (type === "writing") {
      data = new WritingArticle(req.body);
      await data.save();
    }
    res.status(201).json({
      success: true,
      message: "test created successfully",
      data,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.updateArticle = async (req, res) => {
  try {
    const { id, type } = req.params;
    const updateData = req.body;

    let updatedTest;

    if (type === "reading") {
      // Check if test exists
      const existingTest = await ReadingArticle.findById(id);
      if (!existingTest) {
        return res.status(404).json({
          success: false,
          message: "Reading test not found",
        });
      }

      // Fields that shouldn't be updated directly
      const restrictedFields = ["_id", "createdAt", "updatedAt"];
      restrictedFields.forEach((field) => delete updateData[field]);

      updatedTest = await ReadingArticle.findByIdAndUpdate(
        id,
        updateData,
        { new: true, runValidators: true },
      );
    } else if (type === "writing") {
      // Check if test exists
      const existingTest = await WritingArticle.findById(id);
      if (!existingTest) {
        return res.status(404).json({
          success: false,
          message: "Reading test not found",
        });
      }

      // Fields that shouldn't be updated directly
      const restrictedFields = ["_id", "createdAt", "updatedAt"];
      restrictedFields.forEach((field) => delete updateData[field]);

      updatedTest = await WritingArticle.findByIdAndUpdate(id, updateData, {
        new: true,
        runValidators: true,
      });
    }

    res.json({
      success: true,
      message: "Reading test updated successfully",
      data: updatedTest,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.deleteArticle = async (req, res) => {
  try {
    const { id, type } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid test ID format",
      });
    }

    if (type === "reading") {
      const test = await ReadingArticle.findById(id);
      if (!test) {
        return res.status(404).json({
          success: false,
          message: "Reading test not found",
        });
      }

      await ReadingArticle.findByIdAndDelete(id);
    } else if (type === "writing") {
      const test = await WritingArticle.findById(id);
      if (!test) {
        return res.status(404).json({
          success: false,
          message: "Reading test not found",
        });
      }

      await WritingArticle.findByIdAndDelete(id);
    }

    res.json({
      success: true,
      message: "Reading test deleted successfully",
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
