const mongoose = require("mongoose");

const WritingPart2Schema = new mongoose.Schema(
  {
    testNumber: { type: Number, required: true, unique: true, index: true },
    title: { type: String, required: true },
    priority: { type: String, enum: ["main", "extra"], default: "main" },
    status: { type: String, enum: ["draft", "published"], default: "draft" },
    isDemo: { type: Boolean, default: false },
    // Slug of a WritingType (managed by the admin), e.g. "both_view".
    type: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      index: true,
      default: "advantages_disadvantages",
    },
    topic: {
      type: String,
      required: true,
    },

    label: { type: String, default: "Part 2" },
    subtitle: String,
    subtitleFull: String,
    minWords: { type: Number, default: 250 },
    prompt: { type: String, required: true },

    // Idea bank shown to the student: one entry per body paragraph.
    ideas: {
      body1: { type: mongoose.Schema.Types.Mixed, default: null },
      body2: { type: mongoose.Schema.Types.Mixed, default: null },
    },
  },
  { timestamps: true },
);

module.exports =
  mongoose.models.WritingPart2 ||
  mongoose.model("WritingPart2", WritingPart2Schema);
