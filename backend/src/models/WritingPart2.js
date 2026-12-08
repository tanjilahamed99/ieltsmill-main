const mongoose = require("mongoose");

const WritingPart2Schema = new mongoose.Schema(
  {
    testNumber: { type: Number, required: true, unique: true, index: true },
    title: { type: String, required: true },
    priority: { type: String, enum: ["main", "extra"], default: "main" },
    status: { type: String, enum: ["draft", "published"], default: "draft" },
    isDemo: { type: Boolean, default: false },
    type: {
      type: String,
      required: true,
      enum: [
        "advantages_disadvantages",
        "problem_solution",
        "cause_effect",
        "both_view",
        "agree_disagree",
      ],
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
  },
  { timestamps: true },
);

module.exports =
  mongoose.models.WritingPart2 ||
  mongoose.model("WritingPart2", WritingPart2Schema);
