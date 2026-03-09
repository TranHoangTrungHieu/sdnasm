const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const quizRoutes = require("./routes/quizRoutes");
const questionRoutes = require("./routes/questionRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.get("/", (req, res) => res.send("SimpleQuiz API is running ✅"));

app.use("/auth", authRoutes);
app.use("/quizzes", quizRoutes);

// ✅ hỗ trợ cả 2 kiểu như đề /question và ảnh /questions
app.use("/question", questionRoutes);
app.use("/questions", questionRoutes);

module.exports = app;
