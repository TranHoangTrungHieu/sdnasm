# SimpleQuiz API Test Examples

## Base URL
```
http://localhost:5000
```

## Testing Workflow

### 1. Create a Quiz
```bash
curl -X POST http://localhost:5000/quizzes \
  -H "Content-Type: application/json" \
  -d '{
    "title": "World Geography Quiz",
    "description": "Test your knowledge of world capitals and geography"
  }'
```

**Response Example:**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "title": "World Geography Quiz",
  "description": "Test your knowledge of world capitals and geography",
  "questions": [],
  "createdAt": "2026-01-26T10:00:00.000Z",
  "updatedAt": "2026-01-26T10:00:00.000Z"
}   
```

---

### 2. Create a Single Question in Quiz (Task 4)
**Endpoint:** `POST /quizzes/:quizId/question`

Replace `{quizId}` with the actual quiz ID from step 1.

```bash
curl -X POST http://localhost:5000/quizzes/{quizId}/question \
  -H "Content-Type: application/json" \
  -d '{
    "text": "What is the capital of France?",
    "options": ["London", "Paris", "Berlin", "Madrid"],
    "keywords": ["capital", "france", "geography", "europe"],
    "correctAnswerIndex": 1
  }'
```

**Response Example:**
```json
{
  "question": {
    "_id": "507f1f77bcf86cd799439012",
    "text": "What is the capital of France?",
    "options": ["London", "Paris", "Berlin", "Madrid"],
    "keywords": ["capital", "france", "geography", "europe"],
    "correctAnswerIndex": 1,
    "createdAt": "2026-01-26T10:01:00.000Z",
    "updatedAt": "2026-01-26T10:01:00.000Z"
  },
  "quiz": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "World Geography Quiz",
    "description": "Test your knowledge of world capitals and geography",
    "questions": [
      {
        "_id": "507f1f77bcf86cd799439012",
        "text": "What is the capital of France?",
        "options": ["London", "Paris", "Berlin", "Madrid"],
        "keywords": ["capital", "france", "geography", "europe"],
        "correctAnswerIndex": 1
      }
    ]
  }
}
```

---

### 3. Create Multiple Questions in Quiz (Task 5)
**Endpoint:** `POST /quizzes/:quizId/questions`

```bash
curl -X POST http://localhost:5000/quizzes/{quizId}/questions \
  -H "Content-Type: application/json" \
  -d '{
    "questions": [
      {
        "text": "What is the capital of Germany?",
        "options": ["Munich", "Hamburg", "Berlin", "Frankfurt"],
        "keywords": ["capital", "germany", "geography", "europe"],
        "correctAnswerIndex": 2
      },
      {
        "text": "What is the capital of Italy?",
        "options": ["Venice", "Milan", "Rome", "Naples"],
        "keywords": ["capital", "italy", "geography", "europe"],
        "correctAnswerIndex": 2
      },
      {
        "text": "What is the capital of Spain?",
        "options": ["Barcelona", "Madrid", "Valencia", "Seville"],
        "keywords": ["capital", "spain", "geography", "europe"],
        "correctAnswerIndex": 1
      },
      {
        "text": "Which river is the longest in the world?",
        "options": ["Amazon", "Nile", "Yangtze", "Mississippi"],
        "keywords": ["river", "geography", "nature"],
        "correctAnswerIndex": 1
      }
    ]
  }'
```

**Response Example:**
```json
{
  "message": "4 questions created and added to quiz",
  "questions": [ /* array of created question objects */ ],
  "quiz": { /* updated quiz with all questions */ }
}
```

---

### 4. Get Quiz with Questions Filtered by "capital" Keyword (Task 3)
**Endpoint:** `GET /quizzes/:quizId/populate`

This endpoint returns the quiz but only includes questions that have "capital" in their keywords array.

```bash
curl http://localhost:5000/quizzes/{quizId}/populate
```

**Response Example:**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "title": "World Geography Quiz",
  "description": "Test your knowledge of world capitals and geography",
  "questions": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "text": "What is the capital of France?",
      "keywords": ["capital", "france", "geography", "europe"]
    },
    {
      "_id": "507f1f77bcf86cd799439013",
      "text": "What is the capital of Germany?",
      "keywords": ["capital", "germany", "geography", "europe"]
    },
    {
      "_id": "507f1f77bcf86cd799439014",
      "text": "What is the capital of Italy?",
      "keywords": ["capital", "italy", "geography", "europe"]
    },
    {
      "_id": "507f1f77bcf86cd799439015",
      "text": "What is the capital of Spain?",
      "keywords": ["capital", "spain", "geography", "europe"]
    }
    // Note: Question about "river" is NOT included because it doesn't have "capital" keyword
  ]
}
```

---

### 5. Get All Quizzes with All Questions (Task 2)
**Endpoint:** `GET /quizzes`

```bash
curl http://localhost:5000/quizzes
```

This returns all quizzes with ALL their questions populated (no filtering).

---

### 6. Get Specific Quiz by ID (Task 2)
**Endpoint:** `GET /quizzes/:quizId`

```bash
curl http://localhost:5000/quizzes/{quizId}
```

This returns a specific quiz with ALL its questions populated.

---

### 7. Update Quiz (Task 2)
**Endpoint:** `PUT /quizzes/:quizId`

```bash
curl -X PUT http://localhost:5000/quizzes/{quizId} \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated Geography Quiz",
    "description": "Updated description"
  }'
```

---

### 8. Delete Quiz (Task 2)
**Endpoint:** `DELETE /quizzes/:quizId`

```bash
curl -X DELETE http://localhost:5000/quizzes/{quizId}
```

---

## Question Endpoints (Task 2)

### Get All Questions
```bash
curl http://localhost:5000/questions
```

### Create Question (optionally attach to quiz)
```bash
curl -X POST http://localhost:5000/questions \
  -H "Content-Type: application/json" \
  -d '{
    "quizId": "{quizId}",
    "text": "What is the largest ocean?",
    "options": ["Atlantic", "Pacific", "Indian", "Arctic"],
    "keywords": ["ocean", "geography"],
    "correctAnswerIndex": 1
  }'
```

### Get Question by ID
```bash
curl http://localhost:5000/questions/{questionId}
```

### Update Question
```bash
curl -X PUT http://localhost:5000/questions/{questionId} \
  -H "Content-Type: application/json" \
  -d '{
    "text": "Updated question text"
  }'
```

### Delete Question
```bash
curl -X DELETE http://localhost:5000/questions/{questionId}
```

---

## Testing with Postman or Thunder Client

### Create Collection with these requests:

1. **POST Create Quiz**
   - URL: `http://localhost:5000/quizzes`
   - Method: POST
   - Body (JSON): 
     ```json
     {
       "title": "Geography Quiz",
       "description": "Test your geography knowledge"
     }
     ```

2. **POST Create Single Question in Quiz**
   - URL: `http://localhost:5000/quizzes/{{quizId}}/question`
   - Method: POST
   - Body (JSON):
     ```json
     {
       "text": "What is the capital of France?",
       "options": ["London", "Paris", "Berlin", "Madrid"],
       "keywords": ["capital", "france"],
       "correctAnswerIndex": 1
     }
     ```

3. **POST Create Multiple Questions in Quiz**
   - URL: `http://localhost:5000/quizzes/{{quizId}}/questions`
   - Method: POST
   - Body (JSON):
     ```json
     {
       "questions": [
         {
           "text": "What is the capital of Germany?",
           "options": ["Munich", "Hamburg", "Berlin", "Frankfurt"],
           "keywords": ["capital", "germany"],
           "correctAnswerIndex": 2
         }
       ]
     }
     ```

4. **GET Quiz with "capital" Filter**
   - URL: `http://localhost:5000/quizzes/{{quizId}}/populate`
   - Method: GET

5. **GET All Quizzes**
   - URL: `http://localhost:5000/quizzes`
   - Method: GET

---

## Expected Results Comparison

### GET /quizzes/:quizId (all questions)
Returns quiz with **ALL** questions regardless of keywords.

### GET /quizzes/:quizId/populate (filtered)
Returns quiz with **ONLY** questions that have "capital" in keywords array.

This demonstrates the difference between the two endpoints as required in Task 3.
