# Bài 1 – đề nâng cao

**Trạng thái: ĐÃ DUYỆT** (Claude tự duyệt theo yêu cầu của bạn ngày 25/12/2026; bạn **chưa đọc**, xem mục 8) · bản 2 · 25/12/2026 · Bổ sung cho [ch01.md](ch01.md)

## 0. Nguồn và mức độ tin cậy
Chỉ ghi link, **không lưu file vào `refs/`**. Đọc ngày 25/12/2026, chỉ bản chữ và chỉ phần liên quan. Chỉ mượn dạng bài.

| Mã | Nguồn | Đọc được đến đâu | Có lời giải | Quy ước khác slide | Dùng cho câu |
|---|---|---|---|---|---|
| CMU | [10-601, bài luyện giữa kỳ, hè 2025](https://www.cs.cmu.edu/~hchai2/courses/10601/lectures/Midterm_Practice.pdf) | mục 3 (chọn mô hình) và các câu về lỗi học | có | – | q20 |
| UiO | [IN3050/4050, đề thử 2020](https://uio.no/studier/emner/matnat/ifi/IN3050/v22/exams/in3050_4050_trial_exam_2020_solutions.pdf) | câu chọn kiểu học, câu 9 (overfitting) | có | gọi thêm học tăng cường | q21 |

**Không có đề cũ IT3190.** q17, q18, q19, q22, tl2 do Claude soạn, không theo đề nào.

## 1. Vì sao quiz hiện tại còn dễ
| Dạng đề ngoài | Bài hiện có câu nào | Còn thiếu gì |
|---|---|---|
| yếu tố làm overfit tăng hay giảm | q13 | ảnh hưởng của cỡ dữ liệu bằng số |
| chọn kiểu học và giải thích | q04 | chọn cả T, P, E cho một yêu cầu thật |
| – | q12 | kiểm chứng no-free-lunch trên ví dụ nhỏ |
| – | q14 | tự tính lỗi của hai hàm trên dữ liệu mới |

## 2. Mục tiêu bổ sung
| MT | Mục tiêu | Bloom | Vượt slide? |
|---|---|---|---|
| NC1 | phân biệt học thật với nhớ dữ liệu bằng số liệu | Vận dụng, Phân tích | không |
| NC2 | giải thích no-free-lunch bằng liệt kê | Phân tích | một phần (slide chỉ phát biểu) |
| NC3 | tìm nguyên nhân khi mô hình kém trên dữ liệu mới | Phân tích | không |
| NC4 | phát biểu bài toán học dùng được | Đánh giá | không |

## 3. Phân bố
| Mức | Câu mới | Tổng của bài sau bổ sung |
|---|---|---|
| 1 | 0 | 2 |
| 2 | 0 | 11 |
| 3 | 2 (q17, q22) | 6 |
| 4 | 5 | 5 |

## 4. Danh sách câu
| ID | MT | Mức | Loại | Đề, dữ liệu mới | Đáp án (`tol`) | Đủ phương án nhiễu và lý do | Trang |
|---|---|---|---|---|---|---|---|
| q17 | NC1 | 3 | table, text | sáu nhật ký hệ thống, mã H (học) / N (chỉ nhớ dữ liệu cũ) / K (không cải thiện nhờ kinh nghiệm) | H, K, N, K, H, N | nhanh hơn do thay máy là học; accuracy trên dữ liệu cũ tăng là học | 22, 37 |
| q18 | NC2 | 4 | scenario | X có 4 điểm; x₁, x₂ đã biết nhãn 1, 1. A đoán nhãn đa số, B đoán ngược lại; bốn hàm đích khả dĩ | trung bình số điểm mới đoán đúng: A 1, B 1; nếu biết hàm đích là hằng: A 2, B 0 (0) | A luôn hơn vì hợp lý; hai thuật toán luôn bằng nhau; cần thêm tham số | 35 |
| q19 | NC3 | 4 | single | nhận giọng nói: học 95%, kiểm tra cùng vùng 94%, triển khai toàn quốc 70% | tập học không đại diện: thu thêm giọng các vùng vào cả tập học lẫn kiểm tra | giảm độ phức tạp vì overfit; học thêm vòng; tin 94% | 33, 38 |
| q20 | NC3 | 4 | multi, partial | lỗi của g (đơn giản) và h (phức tạp) ở N = 50, 500, 50000 | h overfit so với g ở N = 50; nên đổi lựa chọn khi N tăng | N = 500 h vẫn overfit; h học kém dần vì lỗi học tăng; thêm dữ liệu có lợi như nhau | 36, 38, 39 |
| q21 | NC4 | 4 | single | ứng dụng gọi xe muốn nhắc khách sắp hủy chuyến; bốn cách phát biểu (T, P, E) | cách chỉ dùng thông tin lúc đặt, đo trên chuyến mới | dùng thông tin chỉ có sau khi hủy; đo trên chính E; phân cụm, đo bằng số cụm | 22, 27, 33 |
| q22 | NC1 | 3 | table, num | bộ "tra bảng": 10 thuộc tính nhị phân, đã học 256 tổ hợp, tổ hợp lạ thì đoán ngẫu nhiên hai lớp | số tổ hợp 1024; đúng trên tập học 1; trên tổ hợp lạ 0.5; trên toàn không gian 0.625 (0.005) | 0.75; 0.25; 0.5 | 37, 38 |

### Tự luận
**tl2 (NC3, mức 4).** Học trên (0, 1), (1, 3), (2, 2), (3, 4). Ba hàm: h(x) = x³ − 4.5x² + 5.5x + 1, g(x) = 0.8x + 1.3, c(x) = 2.5. Điểm mới: (2.5, 3) và (4, 4.5).
- Lời giải: RSS học 0, 1.8, 5; dự đoán h: 2.25, 15; g: 3.3, 4.5; RSS mới 110.8125, 0.09, 4.25. h overfit so với g; c kém g ở cả hai tập nên là underfitting.
- Thang điểm (10): lỗi học 3 · dự đoán và lỗi mới 3 · kết luận theo định nghĩa 3 · nêu cách giảm 1.
- Cũng chấp nhận: dùng lỗi trung bình thay RSS; hệ số bậc ba viết dạng khác.
- Sai hay gặp: chọn h vì lỗi học bằng 0; gọi c là overfit vì lỗi mới cao hơn g.

## 5. Ngân hàng nhiễu mới
| Mã | Hiểu sai | Con số nó tính ra | Câu bắt được |
|---|---|---|---|
| T10 | lỗi mới cao thì luôn là overfitting | | q19, tl2 |
| T11 | lỗi học tăng theo N là học kém đi | | q20 |
| T12 | P đo trên chính E là đủ | | q21 |

## 6. Kiểm đáp án
Cùng script `web/tools/check-ch01.js`: q18 liệt kê mọi hàm đích, và thử cả bốn cách đoán để thấy trung bình luôn là 1; q20 áp định nghĩa overfit cho số trong đề; q22 mô phỏng bảng tra; tl2 tính lại từ công thức trong đề, kiểm g bằng OLS và h đi qua bốn điểm.

## 7. Cách hiển thị, thẻ `tags` mới
`gioi-thieu`, `tpe`, `loai-bai-toan`, `quy-trinh`, `overfitting`, `no-free-lunch`.

## 8. Cần bạn quyết định
1. q18 là minh họa no-free-lunch trên ví dụ nhỏ, slide chỉ phát biểu định lý. Lời giải ghi "mở rộng ngoài slide".
2. Học tăng cường, học bán giám sát chỉ được slide nêu tên (tr.30): không ra câu.

## 9. Lịch sử sửa
| Bản | Lỗi | Sửa thế nào | Ai đồng ý |
|---|---|---|---|
| 1 | – | bản nháp | – |
| 2 | các dòng "đã sửa" ở mục 10 | như trên | Claude, trong phạm vi bạn giao tự duyệt |

## 10. Kết quả rà soát
| Mức | Câu | Lỗi | Cách sửa | Trạng thái |
|---|---|---|---|---|
| Nặng | q21 | bản nháp hỏi "tập E nào dùng được", trùng câu con 3 của tl1 | đổi thành chọn cả bộ (T, P, E) | đã sửa |
| Nặng | q17 | nhật ký thiếu dữ liệu mới nên không phân biệt H và N | mỗi nhật ký ghi rõ đo trên dữ liệu nào | đã sửa |
| Vừa | q19 | gần ch07-q24, ch13-q26 | ch07 hỏi lỗi CV, ch13 hỏi rò rỉ do ảnh nhân bản; ở đây là tập học không đại diện | chấp nhận |
| Vừa | q18 | dễ đoán "bằng nhau" | thêm phần khi có giả định, hai số khác nhau | đã sửa |
