require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./src/models/User");
const Quiz = require("./src/models/Quiz");
const Question = require("./src/models/Question");

async function check() {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to:", process.env.MONGO_URI);

    const userCount = await User.countDocuments();
    const quizCount = await Quiz.countDocuments();
    const questionCount = await Question.countDocuments();

    console.log("Users:", userCount);
    console.log("Quizzes:", quizCount);
    console.log("Questions:", questionCount);

    if (userCount > 0) {
        const users = await User.find({}, "username role");
        console.log("User list:", users);
    }

    if (quizCount > 0) {
        const quizzes = await Quiz.find({}, "title");
        console.log("Quiz list:", quizzes);
    }

    await mongoose.connection.close();
}

check().catch(console.error);
