const express = require("express");
const router = express.Router();
const quizController = require("../controllers/quizController");
const { authenticate, authorizeAdmin } = require("../middleware/authMiddleware");

router.get("/", authenticate, quizController.getAllQuizzes);
router.post("/", authenticate, authorizeAdmin, quizController.createQuiz);

// ✅ Task 3: GET /quizzes/:quizId/populate - match questions with "capital" keyword
router.get("/:quizId/populate", authenticate, quizController.getQuizByIdWithKeywordFilter);

// ✅ Task 4: POST /quizzes/:quizId/question - create single question in quiz
router.post("/:quizId/question", authenticate, authorizeAdmin, quizController.createQuestionInQuiz);

// ✅ Task 5: POST /quizzes/:quizId/questions - create many questions in quiz
router.post("/:quizId/questions", authenticate, authorizeAdmin, quizController.createManyQuestionsInQuiz);

router.get("/:quizId", authenticate, quizController.getQuizById);
router.put("/:quizId", authenticate, authorizeAdmin, quizController.updateQuiz);
router.delete("/:quizId", authenticate, authorizeAdmin, quizController.deleteQuiz);

module.exports = router;
