# 04. Trọng tâm và dạng bài theo từng slide

> Slide **không ghi** dạng thi hay trọng số. Xếp hạng dưới đây là **suy luận** từ số thuật toán tính tay được, ví dụ làm mẫu và độ lặp lại giữa các bài. Có đề cũ thì sửa lại theo đề.

## 1. Xếp hạng
| Nhóm | Bài | Vì sao |
|---|---|---|
| **1. Trọng tâm** (≈ 60% số câu) | 3, 4, 5, 6, 8-9, 10, 12 | Mỗi bài có ít nhất một thuật toán tính tay trọn vẹn |
| **2. Quan trọng, hẹp hơn** (≈ 30%) | 7, 13, 13.1, 10.1 | 7 ngắn nhưng hay hỏi được ở mọi bài; 13 nối nhiều bài; 13.1 có AdaBoost; 10.1 dài phép tính |
| **3. Nền tảng** (≈ 10%) | 1, 2, 11 | Chủ yếu khái niệm |

## 2. Phần nên bớt
- Bài 1 tr.4–15 (câu chuyện thành công), Bài 11 tr.24–30 (thách thức): nhiều trang, ít ý hỏi được.
- Bài 5 tr.42–60: 19 trang vẽ **một** ví dụ backprop bằng chữ; là một kỹ năng, không phải 19 ý.
- Bài 8-9 tr.53–60, Bài 12 tr.36–46: code và ảnh kết quả; dùng làm nguyên liệu đục lỗ.

## 3. Kỹ năng tính, lớp đầu vào, hiểu sai gợi ý
Điểm bắt đầu cho mục "độ phủ kiểu đầu vào" và "ngân hàng nhiễu" của blueprint; mỗi blueprint phải rà lại và bổ sung.

| Bài | Kỹ năng tính tay | Lớp đầu vào cần phủ | Hiểu sai thường gặp |
|---|---|---|---|
| 1 | nhận dạng (T, P, E), loại bài toán | nhãn rời rạc / liên tục / không nhãn; học đạt lỗi thấp trên tập học nhưng cao trên tập mới | gọi phân cụm là phân lớp; coi lỗi huấn luyện là thước đo cuối |
| 2 | điền thiếu, chuẩn hóa, one-hot, rời rạc hóa, tf-idf | giá trị thiếu, ngoại lai, max = min, thuộc tính có / không có thứ tự, từ có ở mọi văn bản | chuẩn hóa bằng thống kê của cả tập kiểm tra; mã 1-2-3 cho thuộc tính định danh |
| 3 | OLS một biến, RSS, Ridge với ma trận 2×2, dự đoán | điểm thẳng hàng, ngoại lai, AᵀA suy biến, λ = 0 / rất lớn, có / không phạt w₀ | quên cột 1 của w₀; dấu của λ; tưởng Ridge đưa hệ số về đúng 0 |
| 4 | entropy, gain, một bước ID3, ngưỡng thuộc tính thực | nút thuần, 50/50, hòa gain, giá trị không có mẫu, thuộc tính rất nhiều giá trị, thuộc tính đã dùng | quên trọng số nhánh; dùng ln; chọn entropy lớn thay vì gain lớn; ID3 có quay lui |
| 5 | Net/Out, cập nhật perceptron, một lượt backprop | trọng số 0, vùng bão hòa, phân loại đúng (không cập nhật), XOR, ReLU âm | quên f′(Net); dùng trọng số mới khi lan truyền ngược; sai dấu cập nhật |
| 6 | khoảng cách, lề, tìm w và b từ support vector, giá trị kernel | α = 0 / 0 < α < C / α = C; điểm trên lề, trong lề đúng phía, sai phía; không tách được | lề là 1/‖w‖; C lớn thì lề rộng; mọi điểm đều là support vector |
| 7 | accuracy, P, R, F1, micro/macro, số lần học của CV | lớp lệch, lớp không được đoán lần nào (mẫu số 0), nhiều lớp, tập rất nhỏ | đảo P và R; chọn siêu tham số bằng tập kiểm tra; F1 là trung bình cộng |
| 8-9 | gán cụm, cập nhật tâm, SSE, D² của K-means++, gộp cụm phân cấp, silhouette | hòa khoảng cách, cụm rỗng, khởi tạo xấu, ngoại lai, cụm không cầu, hội tụ ngay | K-means luôn tối ưu toàn cục; lẫn single và complete; SSE giảm nên K càng lớn càng tốt |
| 10 | Bayes, độc lập, MLE của Gauss, dự đoán bằng GNB/MNB | xác suất 0, tiên nghiệm lệch, phương sai rất nhỏ, đặc trưng chưa gặp | lẫn P(A\|B) với P(B\|A); mật độ phải ≤ 1; bỏ quên tiên nghiệm khi làm MAP |
| 10.1 | một bước E, một bước M trên dữ liệu 1 chiều | hai thành phần trùng nhau, một điểm thuộc hẳn một thành phần, khởi tạo khác | EM tìm cực đại toàn cục; gán cứng như K-means |
| 11 | phân loại bài toán, xếp bước KDD | dự đoán / mô tả; dữ liệu có / không cấu trúc | coi khai phá dữ liệu là cả quá trình KDD |
| 12 | support, confidence, lift, chạy Apriori, sinh luật | mục không phổ biến, ứng viên bị tỉa, đúng bằng ngưỡng, confidence cao nhưng lift < 1 | cắt tỉa ngược chiều; confidence đối xứng; tập không phổ biến có tập con không phổ biến (chưa chắc) |
| 13 | giá trị phạt L1/L2, nghiệm co lại, đọc đồ thị theo λ | λ = 0, λ → ∞, L0/L1/L2, hai cách nhìn phạt / giới hạn | λ lớn thì phương sai tăng; Lasso và Ridge cùng cho nghiệm thưa |
| 13.1 | bỏ phiếu, một vòng AdaBoost (ε, α, trọng số) | bộ học yếu ε = 0.5, ε = 0, bộ học tương quan mạnh | bagging giảm bias; boosting học song song; mẫu sai bị giảm trọng số |
