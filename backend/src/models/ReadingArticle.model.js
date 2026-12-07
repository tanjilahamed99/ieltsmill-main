const mongoose = require("mongoose");
const { Schema } = mongoose;

const ReadingArticleSchema = new Schema(
  {
    // Basic Info
    title: { type: String, required: true }, // "Climate Change & Global Impact"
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
    category: { type: String, required: true }, // "Environment", "Science", "History", etc.
    time: { type: Number }, // Time in minutes (e.g., 20)

    // Content
    passage: { type: String, required: true }, // The reading text
    vocabulary: { type: String }, // The reading text

    difficulty: {
      type: String,
      enum: ["Easy", "Medium", "Hard"],
      default: "Medium",
    },
  },
  { timestamps: true },
);

// The model name stays "ReadingSelfPractice" so existing data in MongoDB is
// still found (the collection name comes from the model name).
module.exports = mongoose.models.ReadingSelfPractice ||
  mongoose.model("ReadingSelfPractice", ReadingArticleSchema);
