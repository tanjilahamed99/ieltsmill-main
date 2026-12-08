const mongoose = require("mongoose");

const WritingPart1Schema = new mongoose.Schema(
  {
    testNumber: { type: Number, required: true, unique: true, index: true },
    title: { type: String, required: true },
    priority: { type: String, enum: ["main", "extra"], default: "main" },
    status: { type: String, enum: ["draft", "published"], default: "draft" },
    isDemo: { type: Boolean, default: false },
    label: { type: String, default: "Part 1" },
    subtitle: String,
    subtitleFull: String,
    minWords: { type: Number, default: 150 },
    prompt: { type: String, required: true },

    hasCharts: { type: Boolean, default: true },
    type: {
      type: String,
      enum: ["pie", "bar", "line", "table", "process", "map", "change_table"],
      required: true,
      index: true,
    },
    charts: { type: [mongoose.Schema.Types.Mixed], default: [] },
  },
  { timestamps: true },
);

module.exports =
  mongoose.models.WritingPart1 ||
  mongoose.model("WritingPart1", WritingPart1Schema);
