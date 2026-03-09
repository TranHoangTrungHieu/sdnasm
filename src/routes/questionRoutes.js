const express = require("express");
const router = express.Router();
const questionController = require("../controllers/questionController");
const { authenticate, authorizeAdmin } = require("../middleware/authMiddleware");

router.get("/", authenticate, questionController.getAllQuestions);
router.post("/", authenticate, authorizeAdmin, questionController.createQuestion);
router.get("/:questionId", authenticate, questionController.getQuestionById);
router.put("/:questionId", authenticate, authorizeAdmin, questionController.updateQuestion);
router.delete("/:questionId", authenticate, authorizeAdmin, questionController.deleteQuestion);

module.exports = router;
