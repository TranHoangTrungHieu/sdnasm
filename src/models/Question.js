const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema(
  {
    text: { type: String, required: true, trim: true },
    options: { type: [String], required: true },
    keywords: { type: [String], default: [] },
    correctAnswerIndex: { type: Number, required: true, min: 0 }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Question", questionSchema);
