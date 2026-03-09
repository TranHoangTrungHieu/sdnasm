# Assignment 1 - SimpleQuiz API

## Overview
A RESTful API for managing quizzes and questions using Node.js, Express, and MongoDB.

## Features Implemented

### ✅ Task 1: Mongoose Schemas
- **Quiz Schema**: Contains `title`, `description`, and array of `questions` (references to Question model)
- **Question Schema**: Contains `text`, `options`, `keywords`, and `correctAnswerIndex`

### ✅ Task 2: Basic CRUD Endpoints

#### Quizzes Endpoints
- `GET /quizzes` - Get all quizzes with populated questions
- `GET /quizzes/:quizId` - Get specific quiz by ID with populated questions
- `POST /quizzes` - Create new quiz
- `PUT /quizzes/:quizId` - Update quiz
- `DELETE /quizzes/:quizId` - Delete quiz

#### Questions Endpoints
- `GET /questions` (or `/question`) - Get all questions
- `GET /questions/:questionId` - Get specific question by ID
- `POST /questions` - Create new question (optionally attach to quiz via `quizId` in body)
- `PUT /questions/:questionId` - Update question
- `DELETE /questions/:questionId` - Delete question

### ✅ Task 3: GET /quizzes/:quizId/populate
Match all questions with the word "capital" in keywords array
```http
GET http://localhost:5000/quizzes/:quizId/populate
```

### ✅ Task 4: POST /quizzes/:quizId/question
Create a single new question and add it to the specified quiz
```http
POST http://localhost:5000/quizzes/:quizId/question
Content-Type: application/json

{
  "text": "What is the capital of France?",
  "options": ["London", "Paris", "Berlin", "Madrid"],
  "keywords": ["capital", "france", "geography"],
  "correctAnswerIndex": 1
}
```

### ✅ Task 5: POST /quizzes/:quizId/questions
Create multiple new questions and add them to the specified quiz
```http
POST http://localhost:5000/quizzes/:quizId/questions
Content-Type: application/json

{
  "questions": [
    {
      "text": "What is the capital of Germany?",
      "options": ["Munich", "Hamburg", "Berlin", "Frankfurt"],
      "keywords": ["capital", "germany", "geography"],
      "correctAnswerIndex": 2
    },
    {
      "text": "What is the capital of Italy?",
      "options": ["Venice", "Milan", "Rome", "Naples"],
      "keywords": ["capital", "italy", "geography"],
      "correctAnswerIndex": 2
    }
  ]
}
```

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
Ensure `.env` file exists with:
```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/SimpleQuiz
```

### 3. Start MongoDB
Make sure MongoDB is running on your local machine at `mongodb://127.0.0.1:27017`

### 4. Start the Server
```bash
# Development mode (with nodemon)
npm run dev

# Production mode
npm start
```

## Testing the API

### Step 1: Create a Quiz
```bash
curl -X POST http://localhost:5000/quizzes \
  -H "Content-Type: application/json" \
  -d '{"title": "Geography Quiz", "description": "Test your geography knowledge"}'
```

### Step 2: Create a Question with "capital" keyword (for Task 3)
```bash
curl -X POST http://localhost:5000/quizzes/{quizId}/question \
  -H "Content-Type: application/json" \
  -d '{
    "text": "What is the capital of France?",
    "options": ["London", "Paris", "Berlin", "Madrid"],
    "keywords": ["capital", "france", "geography"],
    "correctAnswerIndex": 1
  }'
```

### Step 3: Create Multiple Questions (Task 5)
```bash
curl -X POST http://localhost:5000/quizzes/{quizId}/questions \
  -H "Content-Type: application/json" \
  -d '{
    "questions": [
      {
        "text": "What is the capital of Germany?",
        "options": ["Munich", "Hamburg", "Berlin", "Frankfurt"],
        "keywords": ["capital", "germany"],
        "correctAnswerIndex": 2
      },
      {
        "text": "What is the capital of Spain?",
        "options": ["Barcelona", "Madrid", "Valencia", "Seville"],
        "keywords": ["capital", "spain"],
        "correctAnswerIndex": 1
      }
    ]
  }'
```

### Step 4: Get Quiz with Questions Filtered by "capital" Keyword (Task 3)
```bash
curl http://localhost:5000/quizzes/{quizId}/populate
```

### Step 5: Get All Quizzes with Populated Questions
```bash
curl http://localhost:5000/quizzes
```

## Project Structure
```
src/
├── config/
│   └── db.js              # MongoDB connection
├── models/
│   ├── Question.js        # Question schema
│   └── Quiz.js            # Quiz schema
├── controllers/
│   ├── questionController.js  # Question business logic
│   └── quizController.js      # Quiz business logic
├── routes/
│   ├── questionRoutes.js  # Question routes
│   └── quizRoutes.js      # Quiz routes
├── app.js                 # Express app configuration
└── server.js              # Server entry point
```

## MVC Pattern Implementation
- **Models**: Mongoose schemas in `models/` directory
- **Controllers**: Business logic in `controllers/` directory
- **Routes**: Express routers in `routes/` directory
- **Views**: REST API (JSON responses)

## Database
- **Name**: SimpleQuiz
- **Collections**: 
  - `quizzes`: Stores quiz documents
  - `questions`: Stores question documents

## Notes
- All routes use Mongoose `populate()` to display full question details in quiz responses
- Questions can be created independently or attached to a quiz
- Deleting a question automatically removes it from all quizzes
- Route order matters: specific routes (with `/populate`, `/question`, `/questions`) are defined before generic `/:quizId` routes to avoid conflicts
