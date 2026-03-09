# Hướng dẫn sử dụng Postman Collection

## Cài đặt và Import Collection

### Bước 1: Import vào Postman
1. Mở Postman
2. Click **Import** ở góc trên bên trái
3. Chọn file `SimpleQuiz_API.postman_collection.json`
4. Click **Import**

### Bước 2: Kiểm tra Environment Variables
Collection đã có sẵn các biến:
- `baseUrl`: `http://localhost:5000`
- `quizId`: (sẽ tự động lưu sau khi tạo quiz)
- `questionId`: (sẽ tự động lưu sau khi tạo question)

## Thứ tự test theo yêu cầu Assignment

### ✅ Task 1: Schemas đã được tạo
- `Quiz`: title, description, questions[]
- `Question`: text, options[], keywords[], correctAnswerIndex

### ✅ Task 2: Test CRUD endpoints

#### 1. Tạo Quiz mới
📁 **Quizzes** → **Create Quiz**
- Tự động lưu `quizId` vào environment variables

#### 2. Xem tất cả Quizzes (có populate)
📁 **Quizzes** → **Get All Quizzes**

#### 3. Tạo Question độc lập
📁 **Questions** → **Create Question (Standalone)**

#### 4. Tạo Question và attach vào Quiz
📁 **Questions** → **Create Question and Attach to Quiz**

#### 5. Xóa Quiz
📁 **Quizzes** → **Delete Quiz**

### ✅ Task 3: Test endpoint /quizzes/:quizId/populate

**Endpoint:** `GET /quizzes/:quizId/populate`

**Mục đích:** Lấy quiz nhưng chỉ hiển thị các câu hỏi có keyword "capital"

**Các bước test:**

1. **Tạo Quiz mới**
   📁 **Quizzes** → **Create Quiz**

2. **Thêm câu hỏi có keyword "capital"**
   📁 **Quizzes** → **Create Single Question in Quiz**
   - Câu hỏi này có keywords: `["capital", "france", "geography", "europe"]`

3. **Thêm nhiều câu hỏi (có cả "capital" và không có)**
   📁 **Quizzes** → **Create Multiple Questions in Quiz**
   - 3 câu đầu có keyword "capital"
   - Câu về "river" KHÔNG có keyword "capital"

4. **So sánh 2 endpoints:**

   **a) Get Quiz by ID** (tất cả câu hỏi)
   📁 **Quizzes** → **Get Quiz by ID**
   - Kết quả: Hiển thị TẤT CẢ câu hỏi (bao gồm cả câu về river)

   **b) Get Quiz with Capital Filter** (chỉ câu có "capital")
   📁 **Quizzes** → **Get Quiz with Capital Filter**
   - Kết quả: CHỈ hiển thị 4 câu hỏi về capital (France, Germany, Italy, Spain)
   - Câu hỏi về river KHÔNG xuất hiện vì không có keyword "capital"

### ✅ Task 4: Test endpoint /quizzes/:quizId/question

**Endpoint:** `POST /quizzes/:quizId/question`

**Mục đích:** Tạo 1 câu hỏi mới và thêm vào quiz

📁 **Quizzes** → **Create Single Question in Quiz**

**Response sẽ trả về:**
```json
{
  "question": { /* câu hỏi vừa tạo */ },
  "quiz": { /* quiz đã được cập nhật với câu hỏi mới */ }
}
```

### ✅ Task 5: Test endpoint /quizzes/:quizId/questions

**Endpoint:** `POST /quizzes/:quizId/questions`

**Mục đích:** Tạo NHIỀU câu hỏi cùng lúc và thêm vào quiz

📁 **Quizzes** → **Create Multiple Questions in Quiz**

**Body mẫu:**
```json
{
  "questions": [
    { 
      "text": "...",
      "options": [...],
      "keywords": [...],
      "correctAnswerIndex": 2
    },
    { /* câu hỏi 2 */ },
    { /* câu hỏi 3 */ }
  ]
}
```

**Response:**
```json
{
  "message": "4 questions created and added to quiz",
  "questions": [ /* mảng các câu hỏi vừa tạo */ ],
  "quiz": { /* quiz đã được cập nhật */ }
}
```

## Workflow Test Hoàn Chỉnh

### Scenario 1: Test đầy đủ theo thứ tự

1. ✅ **Create Quiz** - Tạo quiz mới
2. ✅ **Create Single Question in Quiz** - Thêm 1 câu (có "capital")
3. ✅ **Create Multiple Questions in Quiz** - Thêm 4 câu (3 câu có "capital", 1 câu không)
4. ✅ **Get Quiz by ID** - Xem tất cả 5 câu
5. ✅ **Get Quiz with Capital Filter** - Chỉ thấy 4 câu có "capital"
6. ✅ **Get All Quizzes** - Xem tất cả quiz
7. ✅ **Update Quiz** - Sửa thông tin quiz
8. ✅ **Delete Quiz** - Xóa quiz

### Scenario 2: Test CRUD Questions

1. ✅ **Create Question (Standalone)** - Tạo câu hỏi độc lập
2. ✅ **Get All Questions** - Xem tất cả câu hỏi
3. ✅ **Get Question by ID** - Xem 1 câu hỏi
4. ✅ **Update Question** - Sửa câu hỏi
5. ✅ **Delete Question** - Xóa câu hỏi

## Lưu ý

### Auto-save IDs
Collection đã được config để tự động lưu IDs:
- Khi tạo Quiz → `quizId` tự động lưu
- Khi tạo Question → `questionId` tự động lưu

### Thứ tự routes quan trọng
Trong code, các routes đặc biệt phải đứng TRƯỚC routes chung:
```javascript
router.get("/:quizId/populate", ...);  // ← Đặt trước
router.post("/:quizId/question", ...);  // ← Đặt trước
router.post("/:quizId/questions", ...); // ← Đặt trước
router.get("/:quizId", ...);            // ← Sau
```

### Test Task 3 đúng cách
Để thấy rõ sự khác biệt:
1. Tạo quiz với ít nhất 1 câu có "capital" và 1 câu KHÔNG có "capital"
2. Gọi `GET /quizzes/:quizId` → thấy tất cả
3. Gọi `GET /quizzes/:quizId/populate` → chỉ thấy câu có "capital"

## Support

Nếu gặp lỗi:
- Kiểm tra MongoDB đang chạy: `mongodb://127.0.0.1:27017/SimpleQuiz`
- Kiểm tra server đang chạy: `npm run dev`
- Port 5000 phải available
