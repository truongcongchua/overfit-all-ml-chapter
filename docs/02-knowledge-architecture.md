# 02. Kiến trúc tri thức

Cơ sở: đã đọc toàn bộ 14 slide. Đây là phân tích của Claude, không phải thông tin chính thức của môn học. Theo ba kiểu tri thức mà quy trình gốc dùng:

- **Phân cấp** (tầng trên cần tầng dưới): hàm mất mát → tối ưu → chính quy hóa; entropy → gain → ID3 → rừng; xác suất → Bayes → MLE/MAP → EM; support → Apriori → luật.
- **Ngang** (học theo thứ tự nào cũng được): danh mục kỹ thuật tiền xử lý, loại bài toán KDD, thách thức dữ liệu lớn, ưu nhược điểm từng phương pháp.
- **Năng lực** (chỉ thể hiện khi làm): tính tay từng bước, chọn phương pháp theo dữ liệu, đọc kết quả đánh giá, phát hiện kết luận sai.

So với môn chương trình dịch, môn này **rộng hơn và ít xâu chuỗi hơn**: có nhiều nhánh song song nối với nhau qua vài ý chung (mất mát, overfitting, đánh giá). Vì vậy câu liên bài nên xoay quanh các ý chung đó.

## Bản đồ tiên quyết
```
B1 Giới thiệu ─┬─▶ B2 Tiền xử lý
               │
               ├─▶ B3 Hồi quy ═╦═▶ B5 Mạng nơ-ron
               │               ╠─▶ B6 SVM
               │               ╚═▶ B13 Chính quy hóa ◀─ B7 Đánh giá (chọn λ)
               │                         ▲
               ├─▶ B10 Xác suất ─(MAP)───┘
               │        ╚═▶ B10.1 EM ◀── B8-9 Phân cụm (K-means)
               │
               ├─▶ B4 Cây, rừng ══▶ B13.1 Học kết hợp
               │
               └─▶ B11 Khai phá dữ liệu ─▶ B12 Luật kết hợp
```
`══▶` tiên quyết cứng · `─▶` mềm. Kiến thức ngoài môn: đạo hàm riêng, ma trận nghịch đảo 2×2, xác suất có điều kiện, log.

## Hệ quả thiết kế
1. Thứ tự học chỉ là gợi ý "nên học trước", không khóa cứng.
2. **Mỗi bài theo "sóng ngữ nghĩa":** trực giác → công thức → tính trên dữ liệu nhỏ → mã giả hoặc Python → khái quát lại (khi nào dùng, khi nào hỏng).
3. Mỗi thuật toán có đủ bốn góc hỏi: **nó tối ưu cái gì**, **một bước làm gì**, **khi nào dừng hoặc hỏng**, **siêu tham số tăng thì sao**.
4. Phần ngang chỉ hỏi ở dạng áp vào tình huống, tránh hỏi thuộc danh sách.
5. Lập luận không chấm tự động được: câu mức 4 có lời giải từng bước để tự đối chiếu.
