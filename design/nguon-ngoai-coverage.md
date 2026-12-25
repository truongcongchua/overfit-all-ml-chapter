# Độ phủ so với nguồn bài tập ngoài (toàn môn)

Đã đối chiếu: đợt 1 (25/12/2026, Bài 3) gồm bốn đề CMU, UW, link ở [ch03-nang-cao.md](ch03-nang-cao.md) mục 0; mới đối chiếu phần **hồi quy và chính quy hóa**, chưa làm các phần khác của bốn đề đó. Mỗi đợt nguồn mới trong `refs/` chạy `coverage-audit` rồi thêm dòng ([docs/07](../docs/07-quy-trinh-de-nang-cao.md) mục 2, bước 2). Một dòng là một **dạng bài**, không phải một câu.

- **Mức phủ:** trực tiếp / một phần / gián tiếp / không.
- **Phạm vi:** trong slide (ghi trang) / ngoài slide. Dạng ngoài slide chỉ ghi lại, không làm.

| ID | Nguồn | Dạng bài | Bài | Đã có ở câu | Mức phủ | Phạm vi | Ghi chú |
|---|---|---|---|---|---|---|---|
| 5-1 | CMU S25 4.1 | ghép tên thành phần (kích hoạt, hàm lỗi, tối ưu) | 5 | q04 | một phần | trong slide tr.9–13, 19 | softmax, cross-entropy ngoài slide |
| 5-2 | CMU S25 4.2, 4.4 | viết chuỗi đạo hàm riêng cho một trọng số | 5 | q19, tl1 | một phần | trong slide tr.35–37 | bổ sung q36 |
| 5-3 | CMU S25 4.3; MIT 6.891 bài 1.1 | chọn trọng số mạng ngưỡng cho dữ liệu không tách được, XOR | 5 | q13 | gián tiếp | trong slide tr.9, 23, 65 | bổ sung q28, tl3 |
| 5-4 | CMU S25 4.4c | thêm phạt L2 vào hàm lỗi của mạng | 13 | – | không | Bài 13 | chuyển cho Bài 13 |
| 5-5 | CMU S25 4.5; MIT bài 1.2 | gradient giảm theo hàm mũ trong chuỗi sigmoid | 5 | q22 | gián tiếp | công thức trong slide tr.37–39, tên gọi ngoài slide | bổ sung q30 |
| 5-6 | CMU S25 4.6 | hàm bậc thang làm hàm kích hoạt khi học | 5 | q04 | một phần | trong slide tr.9, 25, 28 | bổ sung q37 |
| 5-7 | CMU hè 2025 4.1 | chạy perceptron từng mẫu, có bias | 5 | q10, q11, tl2 | trực tiếp | trong slide tr.21–22 | nguồn dùng luật yx, không có thừa số 2 |
| 5-8 | CMU hè 2025 4.2–4.5 | tính chất hội tụ, đổi tỉ lệ dữ liệu, chặn số lỗi | 5 | q13 | gián tiếp | hội tụ tr.23; chặn số lỗi ngoài slide | bổ sung q34, bỏ phần chặn |
| 5-9 | MIT bài 1.3 | BP có đảm bảo tối ưu toàn cục không | 5 | q25 | trực tiếp | trong slide tr.61–62 | |
| 5-10 | MIT bài 1.4 | trọng số gần 0 thì mạng gần tuyến tính | 5 | – | không | suy ra được từ tr.11 | ghi lại, chưa làm |
| 5-11 | GATE DA 2025 Q42 | lan truyền tiến và đạo hàm qua ReLU có nơ-ron tắt | 5 | q21 | trực tiếp | trong slide tr.13, 32–37 | bổ sung q33 (cả tập dữ liệu) |
| 5-12 | GATE DA 2024 | hai mạng ReLU tương đương | 5 | – | không | trong slide tr.13, 32–33 | bổ sung q31 |
| 5-13 | CMU 10-315 rec 6 | một lượt BP 2-2-1 sigmoid có bias | 5 | tl1 | trực tiếp | trong slide | bổ sung tl4 (batch) |
| 5-14 | CMU hè 2025 1.1 | cây perceptron | 4, 5 | – | không | ngoài slide | bỏ |
| 6-1 | CMU 10-701 2010, câu 5.1 | Phạt bình phương ξ: viết bài toán, suy ra đối ngẫu | 6 | q34 | một phần | trong slide (tr.29, ξᵏ) | không làm phần suy ra đối ngẫu mới |
| 6-2 | CMU 10-701 2010, câu 5.2 | Chặn sai số leave-one-out bằng số support vector | 6 | q29 | trực tiếp | áp dụng tr.25 | LOO là khái niệm Bài 7 |
| 6-3 | CMU 10-701 2015, câu 5 | Ghép hình biên quyết định với C, kernel, γ | 6 | q15, q32 | một phần | trong slide | web chưa có hình, thay bằng bảng số |
| 6-4 | CMU 10-701 2015 | Ngoại lai ảnh hưởng mô hình nào nhiều hơn | 6 | q11, tl3 | một phần | trong slide | |
| 6-5 | CMU 10-701 2008, câu 5 | Suy ra φ từ kernel, vẽ biên trong không gian đặc trưng | 6 | q20, q23, tl4 | một phần | trong slide (tr.45–46) | kernel chuẩn hóa thì ngoài slide |
| 6-6 | CMU 10-701 2008 | So sánh kernel bằng VC dimension | 6 | – | không | ngoài slide | bỏ |
| 6-7 | UiO IN5520 2021 | Tìm siêu phẳng và support vector từ hình | 6 | q10, tl1 | trực tiếp | trong slide | |
| 6-8 | UiO IN5520 2021 | Giải thích ξ, chọn C, bài toán nhiều lớp | 6 | q13, q25, q26 | trực tiếp | trong slide | |
| 6-9 | UiO IN5520 2021 | Thử C và σ bằng thư viện | 6 | q32 | một phần | trong slide | dùng kết quả chạy sẵn |
| 6-10 | UiO IN5520 2018 | Giải thích SVM bằng bao lồi | 6 | q12 | gián tiếp | ngoài slide | chỉ dùng trong lời giải |
| 6-11 | MIT, hướng dẫn SVM | Tìm w, b, α từ biên đã vẽ | 6 | q05, tl1 | trực tiếp | trong slide | |
| 6-12 | MIT, hướng dẫn SVM | Điểm trên lề có luôn là support vector không | 6 | q08, q37 | trực tiếp | trong slide | |
| 10.1-1 | CMU 10-315 S20 rec12 | So sánh gán cứng và gán mềm | 10.1 | q16, q17 | trực tiếp | trong slide tr.7, 13 | |
| 10.1-2 | CMU rec12; TUM ML4CV SS17 sheet 3 | Viết bước E bằng công thức Bayes | 10.1 | q07, q08 | trực tiếp | trong slide tr.9 | |
| 10.1-3 | CMU rec12; TUM sheet 3 | Suy ra cập nhật μ bằng đạo hàm | 10.1 | tl4 | trực tiếp | trong slide tr.9–10 | trước phần nâng cao: chỉ q12, một phần |
| 10.1-4 | TUM sheet 3 | Suy ra Σ (đạo hàm ma trận) | 10.1 | q11, tl2 | một phần | trong slide tr.10 (chỉ kết quả) | chỉ tính, không chứng minh; đạo hàm ma trận quá nặng |
| 10.1-5 | TUM sheet 3 | Suy ra φ bằng nhân tử Lagrange | 10.1 | q10, thẻ K5 | một phần | slide 10.1 tr.9 lập luận khác; Lagrange ở Bài 10 tr.41 | để cho Bài 10 |
| 10.1-6 | CMU rec12 | Các bước, điều kiện dừng, độ phức tạp K-means | 8-9 | q16 | một phần | trong slide 8-9 | làm ở Bài 8-9 |
| 10.1-7 | CMU rec12 | K-medoids | 8-9 | – | không | ngoài slide (bản chữ slide 8-9 không có từ này) | bỏ |
| 10.1-8 | TUM sheet 3 | Xấp xỉ Laplace | – | – | không | ngoài slide | bỏ |
| 13-1 | UW CSE446 mục 6(1), 7(3) | L1, L2 ứng với tiên nghiệm nào | 13 | q14 | trực tiếp | trong slide (tr.13, 17) | |
| 13-2 | UW 6(2), 7(5) | nhận ra số hạng phạt | 13 | q01, q06 | một phần | trong slide (tr.11–13) | bài hỏi tính giá trị, không hỏi tên |
| 13-3 | UW 7(1) | nhiễu giảm 4 lần thì λ đổi thế nào | 13 | q25 | trực tiếp | trong slide (suy từ tr.17) | thêm sau đối chiếu |
| 13-4 | UW 7(2) | Ridge khi đổi thang đo | 3 | ch03-q28 | trực tiếp | trong slide (suy từ tr.12) | đã làm ở Bài 3 |
| 13-5 | UW 7(4) | Ridge có đưa hệ số về đúng 0 không | 13 | q09, q11 | trực tiếp | trong slide (tr.12, 21) | |
| 13-6 | UW 3(1) | thêm dữ liệu có luôn giảm bias không | 13 | – | không | trong slide (tr.6), gián tiếp | slide không bàn cỡ dữ liệu |
| 13-7 | UW 4(1) | giảm lỗi không tránh được | 13 | q03, q04 | gián tiếp | trong slide (tr.6) | ở lời giải |
| 13-8 | UW 5(1), 5(2); CMU 3.3 | chọn λ trên tập nào | 13, 7 | q17, tl4 | trực tiếp | trong slide (tr.10, 22) | |
| 13-9 | CMU 3.4 | cách giảm overfitting | 13 | q05, q13 | một phần | trong slide (tr.6, 15) | |
| 13-10 | CMU 2(c) | tham số khi λ tăng | 13 | q09, q29 | trực tiếp | trong slide (tr.12) | |
| 13-11 | CS189 xuân 2019 Q4 | nghiệm Ridge một biến, bias² | 13 | q10, tl3 | trực tiếp | trong slide (tr.6, 12) | thêm sau đối chiếu |
| 13-12 | CS189 xuân 2019 1(d); hè 2019 1(h) | hàm phạt nào cho nghiệm thưa | 13 | q11, q28 | một phần | L1, L2 trong slide; L3, L∞ ngoài | |
| 13-13 | CS189 xuân 2019 1(l) | đại lượng nào giảm rồi tăng theo độ phức tạp | 13 | q02, q03, q05 | một phần | trong slide (tr.4, 7) | |
| 13-14 | CS189 hè 2019 (trung bình có phạt) | khi nào Ridge có rủi ro thấp hơn MLE | 13 | tl3 | trực tiếp | trong slide (tr.6) | bản một chiều |
| 13-15 | CS189 hè 2019 (MAP) | viết MAP với Gauss, Laplace | 13 | tl2, q25 | một phần | nhiễu chung phương sai trong slide; Σ chéo ngoài slide | |
| 13-16 | CS189 hè 2019 Q6 | variance của OLS nhiều biến zᵀ(XᵀX)⁻¹z | 3, 13 | – | không | ngoài slide | |
|E01|CMU 10-701 S26|thêm thuộc tính là hiệu của thuộc tính cũ|3|q12, q27|trực tiếp|tr.15|bổ sung q27|
|E02|CMU 10-701 S26|phương sai của nghiệm OLS|3|–|không|ngoài slide|không làm|
|E03|CMU 10-701 S26|L1 thưa hơn L2, không có nghiệm đóng|3|q22, q23|trực tiếp|tr.22–23||
|E04|CMU 10-601 2025|hồi quy y theo x và x theo y|3|q29|trực tiếp|tr.12|bổ sung q29|
|E05|CMU 10-601 2025|mất mát bậc ba, độ nhạy ngoại lai|3|q26|một phần|tr.9|chỉ làm phần ngoại lai|
|E06|CMU 10-601 2025|mô hình chỉ có hằng số|3|q30|trực tiếp|tr.9, 12|bổ sung q30|
|E07|CMU 10-601 2025|hàm mục tiêu viết sai dấu|3|q25|gián tiếp|tr.12|q25 tìm lỗi ở bước khác|
|E08|CMU 10-601 2025|chọn lưới λ, dùng sai tập kiểm tra|3, 7|q18, q31|một phần|tr.18|phần tập kiểm tra để Bài 7|
|E09|CMU 10-601 2025|đặc trưng đa thức, chi phí nghịch đảo|3|q02|gián tiếp|tr.5, 15|không hỏi O(·)|
|E10|UW 446 thu 2022|hai thuộc tính cộng tuyến, LASSO và Ridge|3|q32|trực tiếp|tr.23|bổ sung q32; nguồn nói quá|
|E11|UW 446 thu 2022|nhân đôi ma trận dữ liệu|3|q28|trực tiếp|tr.12|bổ sung q28, thêm Ridge|
|E12|UW 446 thu 2022|λ = 0 và λ rất lớn|3|q16, q34, tl3|trực tiếp|tr.18, 21||
|E13|UW 446, hai kỳ|chính quy hóa đổi bias, variance|13|–|không|Bài 13 tr.6–7|để Bài 13|
|E14|UW 446 đông 2023|số mô hình phải học khi CV chọn λ|7|–|không|Bài 7|để Bài 7|
|E15|UW 446 đông 2023|ma trận nhiều cột hơn dòng|3|q12|trực tiếp|tr.15||
|E16|UW 446, hai kỳ|tính lồi, gradient descent cho OLS|3|–|không|ngoài slide Bài 3|không làm|
| N01 | CMU 10-315 S24, câu 3.1 | Đếm số lần học khi chọn siêu tham số bằng K-fold | 7 | q13, tl2, tl4 | trực tiếp | tr.11, 15 | nguồn không tính lần học lại; web ghi rõ có tính |
| N02 | CMU 10-315 S24, câu 3.2 | Lỗi CV khi một phần có phân bố khác hẳn | 7 | q24 | trực tiếp | tr.11 | đáp án của nguồn sai: (K−1)/K, đúng là 1/K |
| N03 | Fordham 4631, câu 1 | Vai trò của tập validation so với tập kiểm tra | 7 | q01, q12 | trực tiếp | tr.14, 17 | |
| N04 | Fordham 4631, câu 6 | Accuracy huấn luyện so với kiểm tra | 7 | q03, tl3 | trực tiếp | tr.4, 8 | |
| N05 | Fordham 4631, câu 7a–e | Đặt TP, FP, FN, TN vào bảng; công thức accuracy, P, R, tỉ lệ lớp dương | 7 | q15, q16, q26 | trực tiếp | tr.19–21 | cùng chiều ma trận với slide |
| N06 | Fordham 4631, câu 7f | **Vẽ** đường cong học | 7 | q21, q22 | một phần | tr.16, 25 | web chưa có câu vẽ hình; chỉ đọc |
| N07 | Fordham 4631, câu 13 | Vì sao dùng một số F thay cho cặp P, R | 7 | q18 | một phần | tr.23 | lý do nêu ở thẻ 6 và lời giải q18 |
| N08 | Fordham 4631, câu 14 | Giá trị của AUC | – | – | không | ngoài slide | bỏ |
| N09 | Fordham 4631, câu 16 | Nhược điểm của nhân bản lớp hiếm | – | – | không | ngoài slide | bỏ |

## Tóm tắt khoảng trống
Đợt 1: 16 dạng; sau bổ sung có 8 trực tiếp, 2 một phần, 2 gián tiếp, 4 không. Bốn dạng "không": hai ngoài slide (E02, E16), hai thuộc bài khác (E13 → Bài 13, E14 → Bài 7). "Trực tiếp" chỉ nói cùng dạng bài, không bảo đảm cùng độ khó.

Đợt Bài 7 (N01–N09, 25/12/2026; chỉ đối chiếu phần đánh giá mô hình của hai đề, link ở [ch07-nang-cao.md](ch07-nang-cao.md) mục 0): 9 dạng: 5 trực tiếp, 2 một phần, 0 gián tiếp, 2 không. Hai dạng "không" đều ngoài slide. Dạng trong slide còn thiếu duy nhất là tự vẽ đường cong học, web chưa hỗ trợ. Phân loại này do Claude làm từ hai đề, chưa phản ánh đề IT3190. Hai dạng Bài 3 để lại cho Bài 7 đã có câu: E14 ở q13, phần tập kiểm tra của E08 ở q12, q30.

Đợt Bài 6 (6-1 đến 6-12, 25/12/2026; chỉ đối chiếu phần SVM, link ở [ch06-nang-cao.md](ch06-nang-cao.md) mục 0, không lưu file): 12 dạng: 5 trực tiếp, 5 một phần, 1 gián tiếp, 1 không (6-6, ngoài slide). Khoảng trống đáng kể nhất là câu dựa trên **hình** (6-3, 6-5): web chưa có chỗ gắn hình.

Đợt Bài 10.1 (10.1-1 đến 10.1-8, 25/12/2026; hai nguồn đọc trực tuyến, chưa lưu vào `refs/`, link ở [ch10-1-nang-cao.md](ch10-1-nang-cao.md) mục 0): 8 dạng: 3 trực tiếp, 3 một phần, 2 ngoài slide. Phần chứng minh Σ và φ chỉ được phủ một phần. Chưa đối chiếu đề thi thật nào.

Đợt Bài 13 (13-1 đến 13-16, 25/12/2026; chỉ đọc phần chính quy hóa và bias–variance của bốn đề, link ở [ch13-nang-cao.md](ch13-nang-cao.md) mục 0): trực tiếp 8, một phần 5, gián tiếp 1, không 2. Hai dạng không phủ: 13-6 (slide không bàn cỡ dữ liệu) và 13-16 (ngoài slide). "Trực tiếp" là có câu cùng dạng, không đảm bảo cùng độ khó.

Đợt Bài 5 (5-1 đến 5-14, 25/12/2026; chỉ đối chiếu phần mạng nơ-ron và perceptron, link ở [ch05-nang-cao.md](ch05-nang-cao.md) mục 0, không lưu file; cột "Đã có ở câu" chỉ tính câu cơ bản): 14 dạng: 4 trực tiếp, 3 một phần, 3 gián tiếp, 4 không. Bản nâng cao bù 7 dạng (5-2, 5-3, 5-5, 5-6, 5-8, 5-11, 5-12) và mở rộng 5-13. Còn trống: 5-4 (Bài 13), 5-10 (chưa làm), 5-14 (ngoài slide).
