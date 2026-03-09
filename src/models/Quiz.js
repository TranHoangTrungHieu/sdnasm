const mongoose = require("mongoose");

const quizSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, default: "", trim: true },

    // ✅ thêm để populate ra câu hỏi khi GET /quizzes
    questions: [{ type: mongoose.Schema.Types.ObjectId, ref: "Question" }]
  },
  { timestamps: true }
);

module.exports = mongoose.model("Quiz", quizSchema);
