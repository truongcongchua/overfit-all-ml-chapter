# Bài 10.1 – đề nâng cao

**Trạng thái: ĐÃ DUYỆT** (Claude tự duyệt theo ủy quyền ngày 25/12/2026; bạn **chưa đọc** bản này) · bản 2 · 25/12/2026 · Bổ sung cho [ch10-1.md](ch10-1.md)

## 0. Nguồn và mức độ tin cậy
Không tải file nào vào `refs/` vì chưa hỏi quyền tải; chỉ đọc trực tuyến và ghi link.

| Nguồn | Đọc được đến đâu | Có lời giải | Quy ước khác slide | Dùng cho câu |
|---|---|---|---|---|
| [CMU 10-315, S20, Recitation 12](https://www.cs.cmu.edu/~10315-s20/recitation/rec12_sol.pdf) | 2 trang, bản chữ | có | π thay φ; Σ viết ở mẫu số như phương sai | tl4 (dạng suy ra μ) |
| [TUM ML4CV, SS17, Sheet 3](https://cvg.cit.tum.de/_media/teaching/ss2017/ml4cv/ex3_sol_em_kmeans.pdf) | phần Laplace và EM cho GMM; chưa đọc phần cuối file | có | γ thay T; cực tiểu −L | tl4 |
| [Northeastern, ghi chú EM](https://khoury.northeastern.edu/home/vip/teach/MLcourse/3_generative_models/materials/EM.pdf) | **chưa đọc**, chỉ thấy tóm tắt tìm kiếm: ví dụ hai đồng xu | không rõ | – | gợi ý dạng tl3 |
| [Texas A&M, GMM example](https://chaspari.engr.tamu.edu/wp-content/uploads/sites/147/2022/02/26_GMMExample_Answers.pdf) | **không mở được** (tên miền không phân giải) | – | – | không |

Các câu còn lại do Claude soạn. Chưa tìm được đề thi giữa/cuối kỳ có lời giải. Không có đề cũ IT3190.

## 1. Vì sao quiz hiện tại còn dễ
| Dạng đề ngoài | Bài hiện có câu nào | Còn thiếu gì |
|---|---|---|
| Suy ra công thức bước M | q12 chỉ nhận ra công thức | tự lấy đạo hàm (tl4) |
| EM cho mô hình không phải Gauss | không | hỗn hợp Bernoulli, slide tr.18 (tl3) |
| So sánh cứng và mềm | q16, q17 | giới hạn khi σ² nhỏ (q23), cụm đồng tâm (q27) |
| *(Claude)* Khi nào EM hỏng | q18 | khởi tạo trùng (q22), phương sai về 0 (q26), đổi nhãn (q28) |
| *(Claude)* Gỡ lỗi cài đặt | q21 | L giảm (q24), code (q25) |

## 2. Mục tiêu bổ sung
| MT | Mục tiêu | Bloom | Vượt slide? |
|---|---|---|---|
| NC1 | dự đoán hành vi EM ở trường hợp suy biến | Phân tích | q26 vượt một phần |
| NC2 | gỡ lỗi cài đặt EM bằng tính chất của thuật toán | Đánh giá | tính đơn điệu của L (q24) |
| NC3 | nối EM với K-means bằng tham số σ² | Phân tích | giới hạn σ² → 0 (q23) |
| NC4 | suy ra và áp dụng EM cho mô hình khác, kiểm L tăng | Phân tích, Sáng tạo | không |

## 3. Phân bố
| Mức | Câu mới | Tổng của bài |
|---|---|---|
| 1 | 0 | 2 |
| 2 | 0 | 11 |
| 3 | 2 | 11 |
| 4 | 7 | 8 |
| **Tổng** | **9** (7 câu + 2 tự luận) | **32** |

## 4. Danh sách câu
| ID | MT | Mức | Loại | Đề, dữ liệu mới | Đáp án | Nhiễu và lý do | Trang |
|---|---|---|---|---|---|---|---|
| q22 | NC1 | 4 | scenario | x = 1, 3, 8; hai thành phần cùng μ = 2, σ² = 4; φ = (.3, .7) | T₁ = .3 mọi điểm; μ = 4, 4; σ² 8.67. Chạy mãi vẫn trùng | T = .5; "sẽ tự tách"; "φ → 0.5"; "một thành phần biến mất" | 10, 19 |
| q23 | NC3 | 3 | scenario | μ = 1, 6; x = 3; φ đều; σ² = 5, 2.5, 0.5 | T₁ .622, .731, .993; σ² → 0 thì thành gán cứng | quên ½; T → 0.5; T → φ | 7, 13 |
| q24 | NC2 | 4 | single | L qua 4 vòng: −210.4, −188.2, −190.7, −186.0; E, M tính chính xác | cài đặt có lỗi, vì L không được giảm | dao động ngẫu nhiên; cực đại địa phương; bước học lớn | 8, 15 |
| q25 | NC2 | 4 | scenario | code NumPy tính `var` trước khi cập nhật `mu`; thử K = 1, x = 1, 5, mu = 0 | dòng `var`; code ra 13, đúng là 4 | ba dòng đúng bị nghi oan | 10 |
| q26 | NC1 | 4 | single | x = 1, 2, 4, 9; T₂ = 0, 0, 0, 1 | μ₂ = 9, σ₂² = 0, vòng sau không tính được; đặt sàn phương sai hoặc khởi tạo lại | cụm hợp lệ; φ₂ = 0; μ₂ về trung bình chung | 10 |
| q27 | NC3 | 4 | single | μ₁ = μ₂ = 0; σ² = 1, 100; φ đều; x = −6, −1, 1, 6 | C2, C1, C1, C2 | đều hòa 0.5; chia trái/phải; tất cả C1 | 13, 18 |
| q28 | NC1 | 3 | single | hai lần chạy ra cùng bộ thành phần, đổi thứ tự | cùng một mô hình, cùng L | hai cực đại khác nhau; lần 2 sai; lấy trung bình | 6, 18 |

### Tự luận
| ID | Đề | Lời giải mẫu (điểm kiểm tra) | Thang điểm (10) | Cũng chấp nhận | Sai lầm hay gặp |
|---|---|---|---|---|---|
| tl3 (NC4) | Hai đồng xu: mỗi lượt chọn một đồng rồi tung 3 lần; số ngửa 3, 3, 2, 0; θ = 2/3, 1/3; φ = .5 | T₁ = 8/9, 8/9, 2/3, 1/9; công thức θₖ; φ₁ .639; θ .870, .308 | E 4 · suy ra θₖ 3 · tính 3 | phân số 23/36, 20/23, 4/13 | gán cứng .889, 0; quên số lần tung |
| tl4 (NC4) | Biết σ² = 1, φ = ½; x = 0, 4; μ = 1, 3. Suy ra μₖ, cập nhật, so L trước và sau | đạo hàm Q; μ .072, 3.928; L −4.19 → −3.23; μ₁ không bao giờ bằng đúng 0 | đạo hàm 3 · μ 3 · L 3 · nhận xét 1 | L tính bằng log-sum-exp | gán cứng 0, 4; quên φ trong L: −2.80 |

## 5. Ngân hàng nhiễu mới
| Mã | Hiểu sai | Câu bắt được |
|---|---|---|
| N1 | thành phần trùng nhau sẽ tự tách | q22 |
| N2 | EM có tính ngẫu nhiên hoặc có bước học | q24 |
| N3 | cụm một điểm là vô hại | q26 |
| N4 | chỉ khoảng cách tới tâm quyết định thành phần | q27 |
| N5 | số thứ tự thành phần có ý nghĩa | q28 |
| N6 | gán cứng ở mô hình Bernoulli | tl3 |

## 6. Kiểm đáp án
Cùng `check-ch10-1.js`: q22, q23, q27 tính từ định nghĩa; q24 mô phỏng EM trên nhiều bộ ngẫu nhiên, L không giảm lần nào; q25 chạy thật bằng Python và cài lại bằng JS; tl3, tl4 kiểm nghiệm bước M bằng nhiễu tham số.

## 7. Cách hiển thị, thẻ `tags` mới
Lời giải các câu này bắt đầu bằng "Nâng cao". Thẻ mới: `gmm`, `can-duoi`, `hoi-tu`, `nang-cao`.

## 8. Cần bạn quyết định
1. q23, q24, q26 có ý ngoài slide, đã ghi nhãn "mở rộng ngoài slide". Không muốn thì xóa ba câu này, các câu khác không phụ thuộc.
2. Có muốn tải hai file CMU, TUM vào `refs/ch10-1-nang-cao/` để lưu lâu dài không.

## 9. Lịch sử sửa
| Bản | Lỗi | Sửa thế nào | Ai đồng ý |
|---|---|---|---|
| 1 | – | bản nháp | – |
| 2 | bảng mục 10 | như ghi ở đó | Claude, theo ủy quyền tự duyệt |

## 10. Kết quả rà soát
| Mức | Câu | Lỗi | Cách sửa | Trạng thái |
|---|---|---|---|---|
| Nặng | q24 | nói "LB không giảm" là sai: LB của slide có thể giảm | đề và lời giải chỉ nói về L | đã sửa |
| Nặng | tl4 → q24 | câu cuối tl4 từng hỏi "L có thể giảm không", trùng đáp án q24 | thay bằng câu hỏi về μ₁ | đã sửa |
| Nặng | tl3 | bản đầu cho θ₂ mới bằng đúng θ₂ cũ, quên cập nhật vẫn được điểm | đổi số ngửa thành 3, 3, 2, 0 | đã sửa |
| Vừa | q26 | "L tiến tới vô cùng" ngoài slide | chỉ hỏi hậu quả tính được; phần mở rộng để ở lời giải | đã sửa |
| Vừa | tl3 | công thức cập nhật không có trong slide | có câu con để suy ra công thức trước khi tính | đã sửa |
| Nhẹ | q27 | cần so e mũ | đề cho sẵn mật độ | đã sửa |
