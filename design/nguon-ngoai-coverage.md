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
| 10-1 | CMU 10-601 xuân 2009, câu 5A | ranh giới GNB một thuộc tính, phương sai bằng nhau | 10 | q19 | gián tiếp | trong slide tr.43 | bổ sung q30 |
| 10-2 | CMU 10-601 xuân 2009, câu 5B–C | ranh giới GNB khi phương sai khác nhau | 10 | q19, q29 | gián tiếp | trong slide tr.43 | bổ sung q31 |
| 10-3 | CMU 10-315 xuân 2023, câu 3.2a–b | MLE, MAP cho Bernoulli với tiên nghiệm liên tục | 10 | q14 | một phần | MLE, MAP tr.35–36; tiên nghiệm liên tục ngoài slide | bổ sung q32, tl3 |
| 10-4 | CMU 10-315 xuân 2023, câu 3.2c | MAP thay đổi thế nào khi số mẫu tăng | 10 | – | không | suy ra từ tr.36 | bổ sung q32, tl3 |
| 10-5 | CMU 10-315 xuân 2023, câu 3.1 | tự lập log-likelihood cho phân bố khác Gauss (Poisson) | 10 | q16, q17 | một phần | cách làm tr.38; phân bố ngoài slide | bổ sung q35 (phân bố mũ) |
| 10-6 | CMU 10-601 xuân 2009, câu 1B; CMU 10-315 xuân 2023, câu 1 | mô hình nào cho P(x, y), tính được gì từ đó | 10 | – | không | trong slide tr.25, 39 | bổ sung q34, chỉ xét GNB |
| 10-7 | CMU 10-315 xuân 2023, câu 4 | hậu nghiệm Naïve Bayes từ bảng dữ liệu, không làm trơn | 10 | q06, q25, tl2 | một phần | NB tr.44–46; bản Bernoulli ngoài slide | bài dùng Gauss và đa thức |
| 10-8 | CMU 10-601 xuân 2009, câu 1A, 3C | so sánh hồi quy logistic với Naïve Bayes | 10 | – | không | ngoài slide | bỏ |
| 10-9 | CMU 10-601 xuân 2009, câu 2D | chọn cây theo MAP với tiên nghiệm phạt số lần chia | 4, 10 | q14 | gián tiếp | MAP tr.36; tiên nghiệm trên cây ngoài slide | chưa làm |
| 10-10 | CMU 10-601 xuân 2009, câu 6 | MLE của w khi y có nhiễu Gauss quanh sin(wx) | 10 | q16 | gián tiếp | cách làm tr.38; mô hình ngoài slide | chưa làm |
| 10-11 | CMU 10-601 xuân 2009, câu 1D, 4 | mạng Bayes: đếm tham số, độc lập có điều kiện | 10 | – | không | ngoài slide | bỏ |
| 8-1 | CMU 10-601 F12 2.a | single, complete trên ma trận khoảng cách | 8-9 | q25, q26 | trực tiếp | trong slide tr.44–47 | bổ sung tl4 |
| 8-2 | CMU 10-601 F12 2.a.3 | sửa hai giá trị để hai dendrogram trùng nhau | 8-9 | – | không | trong slide | nhiều đáp án, web không chấm được |
| 8-3 | CMU 10-601 F12 2.b | chọn phương pháp theo hình dạng cụm | 8-9 | q12 | một phần | trong slide tr.30, 49; GMM thuộc Bài 10.1 | web chưa có hình |
| 8-4 | CMU 10-601 F12 4.1 | chọn khởi tạo tốt nhất theo SSE | 8-9 | q10 | trực tiếp | trong slide tr.24 | bổ sung q33 |
| 8-5 | CMU 10-601 F12 4.2, 4.3 | SSE theo vòng lặp và theo k | 8-9 | q09, q13 | trực tiếp | trong slide tr.20, 28 | |
| 8-6 | CMU 10-601 F12 4.4 | tỉ lệ trùng nhãn đa số của cụm | 8-9 | q41 | trực tiếp | trong slide tr.9 (chỉ nêu ý) | thêm sau đối chiếu |
| 8-7 | IIT Madras A10 câu 1 | giả định của K-means (cầu, cỡ gần nhau) | 8-9 | q12 | một phần | hình dạng tr.30; cỡ cụm ngoài slide | |
| 8-8 | IIT Madras A10 câu 2, 3 | phân cấp trên ma trận độ tương tự | 8-9 | q35 | trực tiếp | trong slide tr.22, 44–47 | thêm sau đối chiếu |
| 8-9 | IIT Madras A10 câu 4 | điểm gần cụm khác hơn cụm của mình | 8-9 | q40 | một phần | trong slide tr.29 | chuyển sang K-means |
| 8-10 | IIT Madras A10 câu 5–7 | k-connected, p-cluster, CURE | 8-9 | – | không | ngoài slide | bỏ |
| 8-11 | IIT Madras A10 câu 8–10 | chi tiết DBSCAN | 8-9 | q02 | gián tiếp | slide chỉ nêu tên tr.12 | bỏ phần chi tiết |
| 8-12 | CMU 10-315 S22 rec 11 | đoán kiểu liên kết từ một bước gộp | 8-9 | q36 | trực tiếp | trong slide tr.46–48 | thêm sau đối chiếu |
| 8-13 | CMU 10-315 S22 rec 11 | K-medoids, trung vị với L1 | 8-9 | – | không | ngoài slide | bỏ |
| 8-14 | CMU 10-315 S22 rec 11 | một vòng EM cho GMM | 10.1 | – | không | Bài 10.1 | chuyển cho Bài 10.1 |
| 10.1-1 | CMU 10-315 S20 rec12 | So sánh gán cứng và gán mềm | 10.1 | q16, q17 | trực tiếp | trong slide tr.7, 13 | |
| 10.1-2 | CMU rec12; TUM ML4CV SS17 sheet 3 | Viết bước E bằng công thức Bayes | 10.1 | q07, q08 | trực tiếp | trong slide tr.9 | |
| 10.1-3 | CMU rec12; TUM sheet 3 | Suy ra cập nhật μ bằng đạo hàm | 10.1 | tl4 | trực tiếp | trong slide tr.9–10 | trước phần nâng cao: chỉ q12, một phần |
| 10.1-4 | TUM sheet 3 | Suy ra Σ (đạo hàm ma trận) | 10.1 | q11, tl2 | một phần | trong slide tr.10 (chỉ kết quả) | chỉ tính, không chứng minh; đạo hàm ma trận quá nặng |
| 10.1-5 | TUM sheet 3 | Suy ra φ bằng nhân tử Lagrange | 10.1 | q10, thẻ K5 | một phần | slide 10.1 tr.9 lập luận khác; Lagrange ở Bài 10 tr.41 | Bài 10 chỉ dùng kết quả (q18, q23), chưa có câu suy ra |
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
| 13.1-1 | CMU 10-701 2010, câu 6.1 | số vòng tối thiểu để stump phân đúng hết dữ liệu một chiều; mẫu nào tăng trọng số | 13.1 | tl3, q33 | trực tiếp | trong slide tr.42–48 | thêm khi làm nâng cao |
| 13.1-2 | CMU 10-701 2010, câu 6.2 | vì sao bộ gốc nên yếu | 13.1 | q32, q31 | trực tiếp | trong slide tr.50, 53 | |
| 13.1-3 | CMU 10-701 2010, câu 6.3 | số vòng T để lỗi huấn luyện bằng 0 theo n và khoảng cách tới 0.5 | 13.1 | q30 | một phần | tr.50 chỉ có O(log n) | nguồn dùng cận exp(−2Tγ²); web dùng tích Z_t, cho sẵn |
| 13.1-4 | CMU 10-701 2010 (đúng/sai) | chọn số vòng bằng CV; dạng biên quyết định | 13.1 | q23, q20 | một phần | trong slide tr.44–48, 52 | |
| 13.1-5 | CMU 07-380 HW7, 1.1 | bỏ phiếu đều ba stump, mẫu nào đúng | 13.1 | q26, tl2 | một phần | trong slide tr.13 | nguồn dùng hình |
| 13.1-6 | CMU 07-380 HW7, 1.2 | tính D₂ của mẫu đúng và mẫu sai | 13.1 | q18, q29 | trực tiếp | trong slide tr.43 | |
| 13.1-7 | CMU 07-380 HW7, 1.3 | đoán stump được chọn ở vòng sau | 13.1 | tl1, tl3 | trực tiếp | trong slide tr.43–47 | |
| 13.1-8 | HMC CS158 bài 7, 1(b) | so α₂ với α₁, vẽ stump kế tiếp | 13.1 | tl1, q21 | một phần | trong slide tr.43–47 | web chưa có câu vẽ |
| 13.1-9 | HMC CS158 bài 7, 1(c) | hàm mất mát mũ và lề | 13.1 | – | không | ngoài slide | bỏ |
| 13.1-10 | HMC CS158 bài 7, 1(d)i | bộ gốc là SVM lề cứng: α₁ bằng bao nhiêu | 13.1 | q32 | trực tiếp | trong slide tr.40, 43 | đổi sang cây không tỉa |
| 13.1-11 | HMC CS158 bài 7, 1(d)ii | bộ gốc là hàm cơ sở bán kính | 13.1 | – | không | ngoài slide | bỏ |
| 13.1-12 | Cornell CS3780, ghi chú Bagging | tương quan làm giảm lợi ích của trung bình | 13.1 | q27, q25 | một phần | tr.9, 23 chỉ nói định tính | công thức cho sẵn trong đề |
| 13.1-13 | Cornell CS3780, ghi chú Bagging | lỗi out-of-bag của cả tập hợp | 13.1 | q28 | một phần | tr.21 chỉ nói từng bộ | đề nêu đủ quy tắc |
| 12-1 | TSK 6.1 | ví dụ luật theo support/confidence cao thấp | 12 | q32 | một phần | tr.11, 12 | chỉ dùng trường hợp hiếm mà chắc |
| 12-2 | TSK 6.2 | support, confidence khi giỏ là giao dịch hoặc khách hàng | 12 | q28, q03 | trực tiếp | tr.7–11 |  |
| 12-3 | TSK 6.3b–c | so confidence của p→q, p→qr, pr→q | 12 | q25 | trực tiếp | tr.10, 18 |  |
| 12-4 | TSK 6.3d | confidence không bắc cầu | 12 | q26 | trực tiếp | tr.10, 12 | nguồn đòi dựng ví dụ, web cho chọn |
| 12-5 | TSK 6.5, 6.6a | tổng số luật từ d mục | 12 | q12 | một phần | tr.17 | công thức 3^d − 2^(d+1) + 1 ngoài slide |
| 12-6 | TSK 6.7; CUHK 3 | ghép và tỉa ứng viên, C và L từng vòng | 12 | q08, q09, q24, tl1 | trực tiếp | tr.26–32 | slide ghép mọi cặp khác một mục; bản trích chữ của TSK 6.7 có số liệu không khớp đề |
| 12-7 | TSK 6.8 | gán nhãn dàn, tỉ lệ tỉa | 12 | q06, q23 | một phần | tr.16, 24 | web chưa có hình dàn |
| 12-8 | TSK 6.9 | hash tree để đếm support | 12 | – | không | ngoài slide | bỏ |
| 12-9 | TSK 6.11 | tập đóng, tập cực đại | 12 | – | không | ngoài slide | bỏ |
| 12-10 | TSK 6.12 | xếp hạng luật theo nhiều độ đo | 12 | q18, tl3 | một phần | tr.21 | odds ratio, φ ngoài slide |
| 12-11 | CUHK 1, 2, 4 | support, confidence, mọi luật đạt ngưỡng | 12 | q02, q03, q13, tl1 | trực tiếp | tr.9–12, 33 | support của nguồn là số đếm |
| 12-12 | LiU bài 9 | sinh luật từ một tập phổ biến theo tầng | 12 | q14, tl2 | trực tiếp | tr.18, 34 |  |
| 12-13 | LiU bài 9 | Apriori với ràng buộc, FP-tree | 12 | – | không | ngoài slide | bỏ |
| 12-14 | Fordham 4631, 1 | mục mua nhiều lần trong một giỏ | 12 | q28 | gián tiếp | tr.7 | thẻ 1 |
| 12-15 | Fordham 4631, 6–7 | tính chất Apriori; ý nghĩa của luật confidence 100% | 12 | q05 | một phần | tr.15, 25 | phần "ngoại lệ 1%" chưa có |
| 1-1 | CMU 10-601 hè 2025 | lỗi học gần 0, lỗi kiểm tra cao: tên hiện tượng, cách xử lý | 1 | q14, q16, tl2 | trực tiếp | trong slide tr.38–41 | |
| 1-2 | CMU 10-601 hè 2025 | lỗi học, lỗi mới theo độ phức tạp | 1 | q15, q16 | trực tiếp | trong slide tr.39–40 | |
| 1-3 | CMU 10-601 hè 2025 | yếu tố nào làm dễ overfitting hơn | 1 | q13, q20 | trực tiếp | trong slide tr.36, 38 | |
| 1-4 | CMU 10-601 hè 2025 | không chọn mô hình theo lỗi huấn luyện | 1, 7 | tl2, ch07-q03 | trực tiếp | trong slide tr.37–38 | |
| 1-5 | UiO IN3050 2020 | chọn giám sát, không giám sát, tăng cường cho tình huống | 1 | q04, q21 | một phần | tr.27–32; học tăng cường chỉ nêu tên ở tr.30 | bỏ phần tăng cường |
| 1-6 | UiO IN3050 2020 | overfitting, bias và cách tránh | 1, 13 | q13, tl2 | một phần | trong slide tr.38, 41 | bias ở Bài 13 |
| 1-7 | UiO IN3050 2020 | ngoại lai, đổi thang trong K-means | 2, 8-9 | ch02-q21, ch02-q22 | một phần | trong slide 2 tr.19, 25 | web hỏi với láng giềng gần nhất |
| 2-1 | TSK 2.2 | kiểu thuộc tính (định danh, thứ tự, khoảng, tỉ lệ) | 2 | q08 | gián tiếp | ngoài slide | không làm |
| 2-2 | TSK 2.3 | số khiếu nại làm thước đo hài lòng | 2 | q26 | trực tiếp | suy từ tr.23, 31 | |
| 2-3 | TSK 2.6 | nhị phân hóa thuộc tính | 2 | q08 | một phần | trong slide tr.25 | |
| 2-4 | TSK 2.8 | ma trận tài liệu – từ rất thưa | 2 | q16 | một phần | trong slide tr.28–29 | ở lời giải |
| 2-5 | TSK 2.12 | nhiễu so với ngoại lai | 2, 11 | q18, ch11-q10, ch11-q17 | trực tiếp | trong slide 2 tr.19, 11 tr.16 | |
| 2-6 | TSK 2.14 | chuẩn hóa trước khoảng cách Euclid | 2 | q22, q21 | trực tiếp | trong slide tr.25 | |
| 2-7 | TSK 2.15 | lấy mẫu theo nhóm so với ngẫu nhiên | 2 | q23 | một phần | tr.8–9; trọng số nhóm ngoài slide | |
| 2-8 | TSK 2.16 | ảnh hưởng của idf | 2 | q15, q24, tl2 | trực tiếp | trong slide tr.25, 29–30 | |
| 2-9 | TSK 2.17–2.24 | Jaccard, cosine, tương quan, các độ đo tương tự | 2 | – | không | ngoài slide | bỏ |
| 2-10 | HIL, bài tập 3 | min-max | 2 | q09, q10 | trực tiếp | tr.25 (không có công thức) | |
| 2-11 | HIL, bài tập 3 | decimal scaling, làm trơn bằng trung bình khoảng | 2 | q12 | gián tiếp | ngoài slide | chỉ làm phần chia khoảng |
| 11-1 | TSK 1.1 | việc nào là khai phá dữ liệu | 11 | q16 | trực tiếp | trong slide tr.8, 14 | |
| 11-2 | TSK 1.2 | bốn kỹ thuật dùng cho máy tìm kiếm | 11 | q07 | một phần | trong slide tr.14–19 | tình huống khác |
| 11-3 | TSK 1.3 | quyền riêng tư | 11 | – | không | ngoài slide | bỏ |
| 11-4 | Fordham 4631, câu 6 | luật confidence 100% thường là điều đã biết | 11 | q21 | trực tiếp | trong slide tr.8, 22 | bù phần thiếu của 12-15 |

## Tóm tắt khoảng trống
Đợt 1: 16 dạng; sau bổ sung có 8 trực tiếp, 2 một phần, 2 gián tiếp, 4 không. Bốn dạng "không": hai ngoài slide (E02, E16), hai thuộc bài khác (E13 → Bài 13, E14 → Bài 7). "Trực tiếp" chỉ nói cùng dạng bài, không bảo đảm cùng độ khó.

Đợt Bài 7 (N01–N09, 25/12/2026; chỉ đối chiếu phần đánh giá mô hình của hai đề, link ở [ch07-nang-cao.md](ch07-nang-cao.md) mục 0): 9 dạng: 5 trực tiếp, 2 một phần, 0 gián tiếp, 2 không. Hai dạng "không" đều ngoài slide. Dạng trong slide còn thiếu duy nhất là tự vẽ đường cong học, web chưa hỗ trợ. Phân loại này do Claude làm từ hai đề, chưa phản ánh đề IT3190. Hai dạng Bài 3 để lại cho Bài 7 đã có câu: E14 ở q13, phần tập kiểm tra của E08 ở q12, q30.

Đợt Bài 6 (6-1 đến 6-12, 25/12/2026; chỉ đối chiếu phần SVM, link ở [ch06-nang-cao.md](ch06-nang-cao.md) mục 0, không lưu file): 12 dạng: 5 trực tiếp, 5 một phần, 1 gián tiếp, 1 không (6-6, ngoài slide). Khoảng trống đáng kể nhất là câu dựa trên **hình** (6-3, 6-5): web chưa có chỗ gắn hình.

Đợt Bài 10.1 (10.1-1 đến 10.1-8, 25/12/2026; hai nguồn đọc trực tuyến, chưa lưu vào `refs/`, link ở [ch10-1-nang-cao.md](ch10-1-nang-cao.md) mục 0): 8 dạng: 3 trực tiếp, 3 một phần, 2 ngoài slide. Phần chứng minh Σ và φ chỉ được phủ một phần. Chưa đối chiếu đề thi thật nào.

Đợt Bài 13 (13-1 đến 13-16, 25/12/2026; chỉ đọc phần chính quy hóa và bias–variance của bốn đề, link ở [ch13-nang-cao.md](ch13-nang-cao.md) mục 0): trực tiếp 8, một phần 5, gián tiếp 1, không 2. Hai dạng không phủ: 13-6 (slide không bàn cỡ dữ liệu) và 13-16 (ngoài slide). "Trực tiếp" là có câu cùng dạng, không đảm bảo cùng độ khó.

Đợt Bài 10 (10-1 đến 10-11, 25/12/2026; chỉ đọc phần xác suất, MLE/MAP, Naïve Bayes của hai đề, link ở [ch10-nang-cao.md](ch10-nang-cao.md) mục 0, không lưu file; cột "Đã có ở câu" chỉ tính câu cơ bản): 11 dạng: 0 trực tiếp, 3 một phần, 4 gián tiếp, 4 không. Bản nâng cao bù 6 dạng (10-1 đến 10-6). Còn trống: 10-9, 10-10 (chưa làm), 10-8, 10-11 (ngoài slide). Phân loại do Claude làm, chưa đối chiếu đề IT3190 thật.

Đợt Bài 5 (5-1 đến 5-14, 25/12/2026; chỉ đối chiếu phần mạng nơ-ron và perceptron, link ở [ch05-nang-cao.md](ch05-nang-cao.md) mục 0, không lưu file; cột "Đã có ở câu" chỉ tính câu cơ bản): 14 dạng: 4 trực tiếp, 3 một phần, 3 gián tiếp, 4 không. Bản nâng cao bù 7 dạng (5-2, 5-3, 5-5, 5-6, 5-8, 5-11, 5-12) và mở rộng 5-13. Còn trống: 5-4 (Bài 13), 5-10 (chưa làm), 5-14 (ngoài slide).

Đợt Bài 13.1 (13.1-1 đến 13.1-13, 25/12/2026; chỉ đọc phần boosting và bagging của bốn nguồn, link ở [ch13-1-nang-cao.md](ch13-1-nang-cao.md) mục 0, không lưu file, các hình không xem được): 13 dạng: 5 trực tiếp, 6 một phần, 0 gián tiếp, 2 không (đều ngoài slide). Khoảng trống còn lại là câu phải **vẽ** stump trên hình.

Đợt Bài 8-9 (8-1 đến 8-14, 25/12/2026; chỉ đối chiếu phần phân cụm, đọc bản chữ, không xem hình, link ở [ch08-nang-cao.md](ch08-nang-cao.md) mục 0, không lưu file; cột "Đã có ở câu" tính cả câu nâng cao): 14 dạng: 6 trực tiếp, 3 một phần, 1 gián tiếp, 4 không. Trong bốn dạng "không": hai ngoài slide, một chuyển Bài 10.1, một không chấm tự động được (8-2).

Đợt Bài 12 (12-1 đến 12-15, 25/12/2026; chỉ đọc bản chữ phần luật kết hợp của bốn nguồn, link ở [ch12-nang-cao.md](ch12-nang-cao.md) mục 0, không lưu file; cột "Đã có ở câu" tính cả câu nâng cao): 15 dạng: 6 trực tiếp, 5 một phần, 1 gián tiếp, 3 không (đều ngoài slide). Khoảng trống trong slide còn lại là gán nhãn trên **hình** dàn itemset.

Đợt Bài 1, 2, 11 (1-1 đến 1-7, 2-1 đến 2-11, 11-1 đến 11-4, 25/12/2026; chỉ đọc bản chữ phần liên quan của năm nguồn, link ở mục 0 của [ch01-nang-cao.md](ch01-nang-cao.md), [ch02-nang-cao.md](ch02-nang-cao.md), [ch11-nang-cao.md](ch11-nang-cao.md), không lưu file; cột "Đã có ở câu" tính cả câu nâng cao): 22 dạng: 11 trực tiếp, 7 một phần, 2 gián tiếp, 2 không (đều ngoài slide). Chưa đối chiếu đề IT3190 thật.
