# Bài 7 – đề nâng cao

**Trạng thái: ĐÃ DUYỆT** (Claude tự duyệt ngày 25/12/2026 theo yêu cầu của bạn; bạn chưa đọc) · bản 2 · Bổ sung cho [ch07.md](ch07.md)

## 0. Nguồn và mức độ tin cậy
Chỉ ghi link, **không lưu file** vào `refs/`: chưa hỏi bạn quyền tải.

| Nguồn | Đọc được đến đâu | Có lời giải | Quy ước khác slide | Dùng cho câu |
|---|---|---|---|---|
| [CMU 10-315 S24, Midterm 1 Practice](https://www.cs.cmu.edu/~10315-s24/10315_S24_Midterm_1_Practice_Problems_sol.pdf) mục 3 | đọc hết mục 3 | có, nhưng đáp án câu 3.2 **sai**: ghi (K−1)/K, lỗi trung bình đúng là 1/K | hỏi **lỗi**, không hỏi accuracy; đếm số lần học không tính lần học lại | q24; dạng đếm đã có ở q13 |
| [Fordham CISC 4631, Sample Midterm](https://storm.cis.fordham.edu/~gweiss/classes/cisc4631/Sample-midterm-solutions.pdf) câu 1, 6, 7, 13, 14 | đọc các câu này | có | hai lớp P/N; hàng = nhãn thật, giống slide | q26 (dạng công thức từ TP, FP, FN, TN) |
| Wisconsin STAT 451 (hai đề) | **không mở được** (404) | – | – | – |
| Đề cũ IT3190 | chưa có | – | – | – |

Các câu còn lại do Claude soạn theo dạng ở docs/07 mục 5.

## 1. Vì sao quiz hiện tại còn dễ
| Dạng đề ngoài | Bài hiện có câu nào | Còn thiếu gì |
|---|---|---|
| Đếm số lần học của K-fold | q13 | đủ |
| Một phần kiểm tra khác hẳn các phần còn lại | – | đọc kết quả từng phần, không chỉ trung bình (q24) |
| Công thức P, R từ TP, FP, FN | q15, q16 | bài toán ngược (q26), đổi điều kiện (q27, q28) |
| Vai trò của validation | q11, q12 | tìm lỗi trong thí nghiệm (q25, q30), viết đúng bằng code (q29) |
| Accuracy huấn luyện và kiểm tra | q03 | tự tính để thấy thứ hạng đảo (tl3) |

## 2. Mục tiêu bổ sung
| MT | Mục tiêu | Bloom | Vượt slide? |
|---|---|---|---|
| MT9 | phát hiện rò rỉ dữ liệu trong thí nghiệm và trong code | Phân tích | khái niệm rò rỉ là hệ quả của tr.8; code là mở rộng |
| MT10 | dự đoán P, R thay đổi thế nào khi đổi ngưỡng hoặc tỉ lệ lớp | Phân tích | mở rộng, đề nêu đủ quy tắc |
| MT11 | đọc và thiết kế thí nghiệm so sánh hai phương pháp | Đánh giá, Sáng tạo | trong slide (tr.17, 24) |

## 3. Phân bố
| Mức | Câu mới | Tổng của bài sau bổ sung |
|---|---|---|
| 1 | 0 | 1 |
| 2 | 0 | 11 |
| 3 | 2 | 14 |
| 4 | 8 | 9 |

Tổng 35 câu: single 8 · multi 4 · table 14 · cloze 1 · order 1 · scenario 7 (4 tự luận).

## 4. Danh sách câu
| ID | MT | Mức | Loại | Đề, dữ liệu mới | Đáp án (`tol`) | Phương án nhiễu và lý do | Trang |
|---|---|---|---|---|---|---|---|
| q24 | 11 | 4 | scenario | 5 phần, lỗi 0.60, 0.05, 0.04, 0.06, 0.05; phần 1 toàn mẫu của một phòng khám khác; sẽ triển khai ở phòng khám **mới** | 0.16 (0.002); trung bình che mất rủi ro ở nơi mới | trộn lại rồi chia (đưa phòng khám lạ vào tập học); bỏ phần 1; lấy trung vị | 11 |
| q25 | 9 | 4 | single | 60 mẫu, 5000 thuộc tính nhiễu, nhãn gán ngẫu nhiên; chọn 20 thuộc tính liên quan nhãn nhất trên cả 60 mẫu rồi 5-fold ra 90% | chọn thuộc tính đã thấy nhãn của phần kiểm tra; phải chọn lại trong từng lượt | K quá nhỏ; phải chuẩn hóa; có thuộc tính tốt thật | 8, 11 |
| q26 | 6 | 3 | table | 200 mẫu, 50 dương, R = 0.8, P = 0.5 | TP 40, FP 40, FN 10, TN 110; accuracy 0.75; F1 0.615 | F1 trung bình cộng 0.65; đảo FP, FN | 20–23 |
| q27 | 10 | 4 | scenario | 10 điểm số có nhãn, ngưỡng 0.65, 0.5, 0.3 | .75 .6 .667; .6 .6 .6; .625 1 .769; recall không giảm, precision tăng hoặc giảm | precision luôn giảm; cả hai tăng; F1 lớn nhất ở 0.5 | 21, 23 |
| q28 | 10 | 4 | scenario | đoán đúng 90% ở mỗi lớp; 1000 mẫu với 500, 100, 20 mẫu dương | P .9, .5, .155; accuracy .9 cả ba; FP tăng theo số mẫu âm | recall giảm; phải học lại; precision không phụ thuộc tỉ lệ lớp | 19, 21 |
| q29 | 9 | 3 | cloze | scikit-learn: chia phân tầng, Pipeline, GridSearchCV; 4 lỗ | `stratify=y`; `pipe`; `X_dev, y_dev`; `X_test, y_test` | `X, y`: học cả tập kiểm tra | 9, 17 |
| q30 | 9 | 4 | multi | Báo cáo 6 bước lọc thư rác, tìm bước tự nó sai | bước 2 (chuẩn hóa bằng cả 500 thư), bước 5 (thêm C rồi chọn theo tập kiểm tra) | bước 1, 3, 4 đúng | 8, 17 |
| q31 | 2 | 4 | table | LOO với bộ đoán lớp đa số: 10+/10−; 11+/9− | 0; 0.55 (0.002) | 0.5 ở tập thứ nhất | 12 |

q30 không chấm từng phần: phải tìm đủ cả hai lỗi.

### Tự luận
| ID | Đề | Lời giải mẫu | Thang điểm (10) | Cũng chấp nhận | Sai lầm → con số sai |
|---|---|---|---|---|---|
| tl3 (MT5, 11; mức 4) | 4 điểm x = 1, 2, 4, 8; y = 9, 0, 6, 3. Mô hình A đoán trung bình y của tập học; B đoán y của điểm có x gần nhất. So bằng MAE huấn luyện và MAE leave-one-out | huấn luyện A 3, B 0; LOO A 6, 6, 2, 2 → 4; B 9, 9, 6, 3 → 6.75; chọn A | huấn luyện 2 · bảng LOO 5 · kết luận 3 | dạng phân số | giữ nguyên trung bình 4.5 khi bỏ mẫu → 3 |
| tl4 (MT11; mức 4) | 1000 giao dịch, 50 gian lận; so SVM (5 giá trị C) với rừng (3 giá trị số cây), 10-fold trên 80%, F1 của lớp gian lận | 10; 4; 81; chọn F1; P .667, R .6, F1 .632, accuracy .965; đoán "bình thường" hết đạt .95; báo .632 | thiết kế và đếm 3 · chọn độ đo 2 · tính 3 · kết luận 2 | (5 + 3) × 10 + 1 viết rời; dùng recall kèm precision thay F1 | 15 × 10 + 1 = 151; 80 (quên học lại) |

Script kiểm thêm ràng buộc: tl3 phải có thứ hạng đảo giữa hai cách đo và không hòa khoảng cách.

## 5. Ngân hàng nhiễu mới
| Mã | Hiểu sai | Con số | Câu |
|---|---|---|---|
| N1 | tiền xử lý trên cả D trước khi chia không sao, vì "chưa học" | 90% | q25, q29, q30 |
| N2 | hạ ngưỡng thì precision luôn giảm | 0.6 → 0.625 | q27 |
| N3 | precision là thuộc tính riêng của mô hình | 0.9 | q28 |
| N4 | trung bình qua các phần là đủ | 0.16 | q24 |
| N5 | hai lưới siêu tham số của hai phương pháp thì nhân với nhau | 151 | tl4 |
| N6 | LOO luôn cho ước lượng tốt vì dùng nhiều dữ liệu nhất | 0.5 | q31 |

## 6. Kiểm đáp án
Cùng script `check-ch07.js`. Riêng q25 mô phỏng bằng scikit-learn 1.7.2 với đúng dữ liệu đề mô tả, 20 lần: chọn thuộc tính trước khi chia đạt trung bình **91%**, chọn trong từng lượt đạt **51%**. q29 đã chạy thật. q31 đối chiếu `DummyClassifier` với `LeaveOneOut`: 0 và 0.55.

## 7. Cách hiển thị, thẻ `tags` mới
`chon-mo-hinh`, `lop-lech`, `bootstrap`, `duong-cong-hoc`, `ro-ri` (đã thêm vào docs/06).

## 8. Cần bạn quyết định
Claude đã tự chọn, bạn đổi được:
1. q27, q28 (ngưỡng, tỉ lệ lớp) và q29 (scikit-learn) là **mở rộng ngoài slide**, đã ghi nhãn trong lời giải.
2. Mô hình "điểm gần nhất" ở tl3 không có trong slide; đề mô tả đủ quy tắc.
3. Có cho phép tải hai đề ở mục 0 về `refs/` không.

## 9. Lịch sử sửa
| Bản | Lỗi | Sửa thế nào | Ai đồng ý |
|---|---|---|---|
| 1 | – | bản nháp | – |
| 2 | các dòng "đã sửa" ở mục 10 | như ghi ở đó | Claude, theo ủy quyền |

## 10. Kết quả rà soát
`coverage-audit`: xem [nguon-ngoai-coverage.md](nguon-ngoai-coverage.md).

| Mức | Câu | Lỗi | Cách sửa | Trạng thái |
|---|---|---|---|---|
| Nặng | q24 | không nói sẽ dùng mô hình ở đâu thì "trộn lại rồi chia" cũng bảo vệ được | đề ghi triển khai ở phòng khám chưa có trong dữ liệu | đã sửa |
| Nặng | q30 | bước 6 (báo số của bước 5) cũng có thể coi là sai | hỏi bước **tự nó** sai, bước 6 không nằm trong phương án | đã sửa |
| Nặng | q29 | lỗ `cv=`: `5` và `StratifiedKFold(5)` tương đương với bài phân lớp | bỏ lỗ này | đã sửa |
| Nặng | tl3 | dữ liệu nháp đầu: B thắng ở cả hai cách đo nên không dạy được gì | đổi y để thứ hạng đảo | đã sửa |
| Vừa | q28 | "90%" dễ hiểu là accuracy chung | ghi rõ 90% ở **mỗi lớp** | đã sửa |
| Vừa | q27 | ngưỡng: ≥ hay > | ghi ≥; không điểm nào trùng ngưỡng | đã sửa |
| Vừa | q20 và q28 | cùng chủ đề lớp lệch | q20 chọn mô hình, q28 đổi tỉ lệ lớp với mô hình cố định | chấp nhận |
| Vừa | tl2 và tl4 | cùng quy trình | tl4 thêm thiết kế, lớp hiếm, hai phương pháp; số liệu khác | chấp nhận |
