const mongoose = require("mongoose");
const { Schema } = mongoose;

const WritingArticleSchema = new Schema(
  {
    title: { type: String, required: true },
    level: {
      type: String,
      enum: [
        "Academic",
        "General Training",
        "Beginner",
        "Intermediate",
        "Advanced",
      ],
      default: "Academic",
    },
    category: { type: String, required: true },
    time: { type: Number, required: true },

    // Content
    prompt: { type: String, required: true },
    minWords: { type: Number, default: 250 },
    vocabulary: { type: String }, // The writing text

    difficulty: {
      type: String,
      enum: ["Easy", "Medium", "Hard"],
      default: "Medium",
    },
  },
  { timestamps: true },
);

// The model name stays "WritingPractice" so existing data in MongoDB is
// still found (the collection name comes from the model name).
module.exports = mongoose.models.WritingPractice ||
  mongoose.model("WritingPractice", WritingArticleSchema);
