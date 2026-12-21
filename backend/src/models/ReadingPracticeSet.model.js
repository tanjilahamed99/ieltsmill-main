const mongoose = require("mongoose");
const { Schema } = mongoose;
const { TYPE_IDS } = require("../config/readingPractice");

const OptionSchema = new Schema(
  {
    id: { type: String, required: true, trim: true }, // "A", "iii", "TRUE"...
    text: { type: String, default: "", trim: true },
  },
  { _id: false },
);

const QuestionSchema = new Schema(
  {
    text: { type: String, required: true, trim: true }, // the statement / question
    afterText: { type: String, default: "" }, // text after the gap ("..." sentence completion)
    format: { type: String, enum: ["choice", "text"], default: "choice" },
    options: { type: [OptionSchema], default: [] }, // MCQ options (or shared block options when empty)
    answer: { type: String, required: true, trim: true },
    alternatives: { type: [String], default: [] }, // other accepted typed answers
    keywords: { type: [String], default: [] }, // shown after submit: "Keywords: ancient stepwells, all over the world"
    evidence: { type: String, default: "" }, // exact words in the passage; highlighted after submit
    explanation: { type: String, default: "" }, // shown after submit
  },
  { _id: false },
);

// One passage excerpt with the question(s) that belong to it.
const BlockSchema = new Schema(
  {
    passage: { type: String, required: true },
    instruction: { type: String, default: "" }, // e.g. "Write TRUE, FALSE or NOT GIVEN."
    options: { type: [OptionSchema], default: [] }, // shared options (headings, matching...)
    questions: {
      type: [QuestionSchema],
      validate: [(v) => v.length > 0, "A block needs at least one question"],
    },
  },
  { _id: false },
);

const ReadingPracticeSetSchema = new Schema(
  {
    type: { type: String, enum: TYPE_IDS, required: true, index: true },
    book: { type: String, default: "", trim: true }, // "Cambridge 10"
    testNo: { type: Number, default: 1 },
    passageNo: { type: Number, default: 1 },
    title: { type: String, required: true, trim: true }, // "Stepwells"
    status: { type: String, enum: ["draft", "published"], default: "draft" },
    blocks: {
      type: [BlockSchema],
      validate: [(v) => v.length > 0, "A set needs at least one passage block"],
    },
  },
  { timestamps: true },
);

module.exports =
  mongoose.models.ReadingPracticeSet ||
  mongoose.model("ReadingPracticeSet", ReadingPracticeSetSchema);
