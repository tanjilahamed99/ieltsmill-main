const mongoose = require("mongoose");

// Topics ("Advertising", "Online shopping"...) the admin picks from when creating a Part 2 test.
const WritingTopicSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, unique: true },
  },
  { timestamps: true },
);

module.exports =
  mongoose.models.WritingTopic ||
  mongoose.model("WritingTopic", WritingTopicSchema);
