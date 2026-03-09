const mongoose = require("mongoose");
const Quiz = require("../models/Quiz");

// GET /quizzes  ✅ populate
async function getAllQuizzes(req, res) {
  const quizzes = await Quiz.find()
    .populate("questions")              // ✅ load full question docs
    .sort({ createdAt: -1 });

  res.json(quizzes);
}

// GET /quizzes/:quizId ✅ populate
async function getQuizById(req, res) {
  const { quizId } = req.params;
  if (!mongoose.isValidObjectId(quizId)) return res.status(400).json({ message: "Invalid quizId" });

  const quiz = await Quiz.findById(quizId).populate("questions");
  if (!quiz) return res.status(404).json({ message: "Quiz not found" });

  res.json(quiz);
}

async function createQuiz(req, res) {
  const { title, description } = req.body;
  const quiz = await Quiz.create({ title, description, questions: [] });
  res.status(201).json(quiz);
}

async function updateQuiz(req, res) {
  const { quizId } = req.params;
  if (!mongoose.isValidObjectId(quizId)) return res.status(400).json({ message: "Invalid quizId" });

  const quiz = await Quiz.findByIdAndUpdate(quizId, req.body, { new: true, runValidators: true });
  if (!quiz) return res.status(404).json({ message: "Quiz not found" });

  res.json(quiz);
}

async function deleteQuiz(req, res) {
  const { quizId } = req.params;
  if (!mongoose.isValidObjectId(quizId)) return res.status(400).json({ message: "Invalid quizId" });

  const quiz = await Quiz.findByIdAndDelete(quizId);
  if (!quiz) return res.status(404).json({ message: "Quiz not found" });

  res.json({ message: "Quiz deleted" });
}

// GET /quizzes/:quizId/populate - match all questions with the word "capital"
async function getQuizByIdWithKeywordFilter(req, res) {
  const { quizId } = req.params;
  if (!mongoose.isValidObjectId(quizId)) return res.status(400).json({ message: "Invalid quizId" });

  const quiz = await Quiz.findById(quizId).populate({
    path: "questions",
    match: { keywords: "capital" } // Filter questions that have "capital" in keywords array
  });
  
  if (!quiz) return res.status(404).json({ message: "Quiz not found" });

  res.json(quiz);
}

// POST /quizzes/:quizId/question - create a new question in quizId
async function createQuestionInQuiz(req, res) {
  const { quizId } = req.params;
  const { text, options, keywords, correctAnswerIndex } = req.body;

  if (!mongoose.isValidObjectId(quizId)) {
    return res.status(400).json({ message: "Invalid quizId" });
  }

  const Question = require("../models/Question");

  // Create the question
  const created = await Question.create({ text, options, keywords, correctAnswerIndex });

  // Add question to quiz
  const quiz = await Quiz.findByIdAndUpdate(
    quizId,
    { $push: { questions: created._id } },
    { new: true }
  ).populate("questions");

  if (!quiz) {
    // If quiz not found, delete the created question
    await Question.findByIdAndDelete(created._id);
    return res.status(404).json({ message: "Quiz not found" });
  }

  res.status(201).json({ question: created, quiz });
}

// POST /quizzes/:quizId/questions - create many new questions in quizId
async function createManyQuestionsInQuiz(req, res) {
  const { quizId } = req.params;
  const { questions } = req.body; // Expecting an array of question objects

  if (!mongoose.isValidObjectId(quizId)) {
    return res.status(400).json({ message: "Invalid quizId" });
  }

  if (!Array.isArray(questions) || questions.length === 0) {
    return res.status(400).json({ message: "Please provide an array of questions" });
  }

  const Question = require("../models/Question");

  // Create all questions
  const createdQuestions = await Question.insertMany(questions);
  const questionIds = createdQuestions.map(q => q._id);

  // Add all question IDs to quiz
  const quiz = await Quiz.findByIdAndUpdate(
    quizId,
    { $push: { questions: { $each: questionIds } } },
    { new: true }
  ).populate("questions");

  if (!quiz) {
    // If quiz not found, delete all created questions
    await Question.deleteMany({ _id: { $in: questionIds } });
    return res.status(404).json({ message: "Quiz not found" });
  }

  res.status(201).json({ 
    message: `${createdQuestions.length} questions created and added to quiz`,
    questions: createdQuestions, 
    quiz 
  });
}

module.exports = { 
  getAllQuizzes, 
  getQuizById, 
  createQuiz, 
  updateQuiz, 
  deleteQuiz,
  getQuizByIdWithKeywordFilter,
  createQuestionInQuiz,
  createManyQuestionsInQuiz
};
