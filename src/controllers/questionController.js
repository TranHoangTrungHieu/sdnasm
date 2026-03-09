const mongoose = require("mongoose");
const Question = require("../models/Question");
const Quiz = require("../models/Quiz");

// GET /question OR /questions
async function getAllQuestions(req, res) {
  const questions = await Question.find().sort({ createdAt: -1 });
  res.json(questions);
}

async function getQuestionById(req, res) {
  const { questionId } = req.params;
  if (!mongoose.isValidObjectId(questionId)) return res.status(400).json({ message: "Invalid questionId" });

  const q = await Question.findById(questionId);
  if (!q) return res.status(404).json({ message: "Question not found" });

  res.json(q);
}

/**
 * ✅ POST /questions (hoặc /question)
 * Body có thể gồm quizId để add vào quiz:
 * {
 *   "quizId": "...",
 *   "text": "...",
 *   "options": [...],
 *   "keywords": [...],
 *   "correctAnswerIndex": 1
 * }
 */
async function createQuestion(req, res) {
  const { quizId, text, options, keywords, correctAnswerIndex } = req.body;

  const created = await Question.create({ text, options, keywords, correctAnswerIndex });

  // Nếu có quizId => push question vào quiz
  if (quizId) {
    if (!mongoose.isValidObjectId(quizId)) {
      return res.status(400).json({ message: "Invalid quizId" });
    }
    const quiz = await Quiz.findByIdAndUpdate(
      quizId,
      { $push: { questions: created._id } },
      { new: true }
    );
    if (!quiz) return res.status(404).json({ message: "Quiz not found to attach question" });
  }

  res.status(201).json(created);
}

async function updateQuestion(req, res) {
  const { questionId } = req.params;
  if (!mongoose.isValidObjectId(questionId)) return res.status(400).json({ message: "Invalid questionId" });

  const updated = await Question.findByIdAndUpdate(questionId, req.body, {
    new: true,
    runValidators: true
  });
  if (!updated) return res.status(404).json({ message: "Question not found" });

  res.json(updated);
}

async function deleteQuestion(req, res) {
  const { questionId } = req.params;
  if (!mongoose.isValidObjectId(questionId)) return res.status(400).json({ message: "Invalid questionId" });

  const deleted = await Question.findByIdAndDelete(questionId);
  if (!deleted) return res.status(404).json({ message: "Question not found" });

  // ✅ optional: remove questionId khỏi tất cả quizzes
  await Quiz.updateMany({}, { $pull: { questions: deleted._id } });

  res.json({ message: "Question deleted" });
}

module.exports = { getAllQuestions, getQuestionById, createQuestion, updateQuestion, deleteQuestion };
