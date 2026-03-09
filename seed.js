require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./src/models/User");
const Quiz = require("./src/models/Quiz");
const Question = require("./src/models/Question");

async function seed() {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB for seeding...");

    // Clear existing data
    await User.deleteMany({});
    await Quiz.deleteMany({});
    await Question.deleteMany({});

    // Create Users
    const admin = new User({ username: "admin", password: "password123", role: "admin" });
    const bob = new User({ username: "bob", password: "password123", role: "user" });
    await admin.save();
    await bob.save();
    console.log("Users seeded: admin/password123, bob/password123");

    // Create Questions
    const q1 = new Question({
        text: "What is the capital of France?",
        options: ["Berlin", "Madrid", "Paris", "Rome"],
        correctAnswerIndex: 2,
        keywords: ["capital", "france"]
    });
    const q2 = new Question({
        text: "Which planet is known as the Red Planet?",
        options: ["Earth", "Mars", "Jupiter", "Saturn"],
        correctAnswerIndex: 1,
        keywords: ["planet", "mars"]
    });
    await q1.save();
    await q2.save();

    // Create Quiz
    const quiz = new Quiz({
        title: "General Knowledge",
        description: "A simple quiz to test your knowledge.",
        questions: [q1._id, q2._id]
    });
    await quiz.save();
    console.log("Quiz seeded: General Knowledge");

    await mongoose.connection.close();
    console.log("Seeding complete.");
}

seed().catch(err => {
    console.error(err);
    process.exit(1);
});
