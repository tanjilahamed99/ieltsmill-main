const mongoose = require("mongoose");

// Essay / task types the admin can manage (Both views, Problem solution...).
// `value` is the stable slug stored on every test; `label` can be renamed freely.
const WritingTypeSchema = new mongoose.Schema(
  {
    part: { type: Number, enum: [1, 2], default: 2, index: true },
    value: { type: String, required: true, trim: true, lowercase: true },
    label: { type: String, required: true, trim: true },
    // Names of the two body paragraphs of this essay type (idea bank columns).
    bodyLabels: { type: [String], default: ["Body 1", "Body 2"] },
    color: { type: String, default: "slate" },
    order: { type: Number, default: 0 },
  },
  { timestamps: true },
);

WritingTypeSchema.index({ part: 1, value: 1 }, { unique: true });

module.exports =
  mongoose.models.WritingType ||
  mongoose.model("WritingType", WritingTypeSchema);
