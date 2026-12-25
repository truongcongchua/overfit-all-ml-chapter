# Bài 13.1 – đề nâng cao

**Trạng thái: ĐÃ DUYỆT** (Claude tự duyệt theo yêu cầu của bạn ngày 25/12/2026: "thiết kế xong tự duyệt rồi thực hiện luôn"; bạn **chưa đọc** bản này) · bản 2 · 25/12/2026 · Bổ sung cho [ch13-1.md](ch13-1.md)

## 0. Nguồn và mức độ tin cậy
Không có đề cũ IT3190. Chỉ ghi link, không lưu file vào `refs/`.

| Nguồn | Đọc được đến đâu | Có lời giải | Quy ước khác slide | Dùng cho câu |
|---|---|---|---|---|
| N1 [CMU 10-701 giữa kỳ 2010](https://www.cs.cmu.edu/%7Eaarti/Class/10701/exams/midterm2010f_sol.pdf), câu 6 | chữ đầy đủ, mất hình | có | cho phép stump hằng | q31, q33, tl3 |
| N2 [CMU 07-380 HW7](https://www.cs.cmu.edu/~07380/assignments/hw7_blank.pdf), câu 1 | chữ đầy đủ, mất hình | không | giống slide | tl3, q29 |
| N3 [HMC CS158 bài 7](https://www.cs.hmc.edu/~yjw/teaching/cs158/psets/ps7_exercises.pdf) | chữ đầy đủ, mất hình | không | giống slide | q32, q33 |
| N4 [Cornell CS3780, Bagging](https://www.cs.cornell.edu/courses/cs3780/2026sp/notes/Bagging.pdf) | mục 1–2, 7–9 | ghi chú bài giảng | bag thay cho bootstrap | q25, q27, q28 |
| N5 [Stanford CS229, Boosting](https://cs229.stanford.edu/notes2021fall/lecture11-boosting.pdf) | lướt phần công thức | bài giảng | trọng số mẫu ký hiệu α, trọng số bộ ký hiệu w | không dùng |

## 1. Vì sao quiz hiện tại còn dễ
| Dạng đề ngoài | Bài hiện có câu nào | Còn thiếu gì |
|---|---|---|
| AdaBoost bằng tay có chọn stump | tl1 (chọn trong 3 quy tắc) | stump trên trục số, giải thích số vòng tối thiểu |
| Số vòng để lỗi huấn luyện bằng 0 | không | cận theo ε và n |
| Bộ gốc quá mạnh | q21 (chỉ ε = 0.5, 0.7) | ε = 0 |
| Suy ngược từ trọng số | không | hiểu tính chất tổng trọng số mẫu sai bằng ½ |
| Lỗi out-of-bag của cả tập hợp | q09, tl2 (từng bộ) | gộp theo từng mẫu |
| Phiếu độc lập / tương quan | q07 (định tính) | con số, phản ví dụ |
| Cài đặt | q17 (mã giả) | code chạy thật |

## 2. Mục tiêu bổ sung
| MT | Mục tiêu | Bloom | Vượt slide? |
|---|---|---|---|
| MT9 | lượng hóa lợi ích của bỏ phiếu và lấy trung bình theo mức độc lập | Vận dụng, Phân tích | một phần: slide chỉ nói "diverse" |
| MT10 | tính lỗi ngoài bootstrap của cả tập hợp | Phân tích | một phần (tr.21 chỉ nói từng h_i) |
| MT11 | dùng tính chất của AdaBoost để suy ngược, phát hiện bế tắc, ước lượng số vòng | Phân tích | cận lỗi: mở rộng của tr.50 |
| MT12 | chọn giữa bagging và boosting từ số liệu thí nghiệm | Đánh giá | không |

## 3. Phân bố
| Mức | Câu mới | Tổng của bài sau bổ sung |
|---|---|---|
| 1 / 2 | 0 / 0 | 2 / 9 |
| 3 | 4 (q25, q27, q30, q31) | 16 |
| 4 | 7 (q26, q28, q29, q32, q33, q34, tl3) | 10 |
| Tổng | 11 | 37 |

## 4. Danh sách câu
| ID | MT | Mức | Loại | Đề, dữ liệu mới | Đáp án (`tol`) | Đủ phương án nhiễu và lý do | Trang |
|---|---|---|---|---|---|---|---|
| q25 | 9 | 3 | table | Các bộ độc lập, cùng xác suất đúng p; P(đa số đúng): (p .7, L 3), (.7, 5), (.4, 3), và ba bản sao p = .7 | 0.784, 0.837, 0.352, 0.7 (0.002) | chỉ tính "đúng cả L": .343; "ít nhất một đúng": .973; bản sao coi như độc lập: .784 | 12, 13 |
| q26 | 9 | 4 | table | 10 mẫu, ba bộ cùng accuracy 70%; tập sai: (I) {1,2,3},{4,5,6},{7,8,9}; (II) cùng {1,2,3}; (III) {1,2,3},{1,2,4},{3,4,5} | 100, 70, 60 (%) (tol 0) | trung bình: 70 cả ba; hợp các tập sai: I 10, III 50 | 12, 13 |
| q27 | 9 | 3 | table | Var = ρσ² + (1 − ρ)σ²/L (cho sẵn), σ² = 8: (0, 8), (.5, 8), (.5, ∞), (1, 8) | 1, 4.5, 4, 8 (0.01) | luôn chia L: 1; L → ∞ thì 0 | 9, 23 |
| q28 | 10 | 4 | scenario | 5 bộ, 6 mẫu, dấu `*` là mẫu ngoài bootstrap | lỗi ngoài bootstrap 0.5; lỗi khi mọi bộ cùng bỏ phiếu 0.167 (0.005); báo số thứ nhất | trung bình lỗi từng bộ 0.467 | 21 |
| q29 | 11 | 4 | table | D₂: 3 mẫu 1/6, 12 mẫu 1/24, D₁ đều | số mẫu h₁ sai 3; ε₁ 0.2; α₁ 0.693; lỗi của h₁ tính theo D₂ 0.5 | tưởng mẫu nhẹ là mẫu sai: 12, 0.8, −0.693; lỗi theo D₂ vẫn 0.2 | 43 |
| q30 | 11 | 3 | table | Cận lỗi huấn luyện Π Z_t, Z = 2√(ε(1 − ε)) (cho sẵn): (ε .2, n 100), (.2, 10000), (.3, 100) | Z 0.8, 0.8, 0.917; T 21, 42, 53 (tol 0) | làm tròn xuống 20, 41, 52; n gấp 100 thì T gấp 100 | 50 |
| q31 | 11 | 3 | cloze | AdaBoost bằng numpy và scikit-learn, 5 lỗ | mục 7 | `max_depth=None`; `(p != y).mean()`; sai dấu mũ; quên α | 43, 49, 50 |
| q32 | 11 | 4 | single | Bộ gốc là cây không tỉa, không có hai mẫu mâu thuẫn | ε₁ = 0, α₁ vô hạn, dừng ở vòng 1; đổi sang stump | lỗi val về 0 nhanh hơn; α₁ = 0; D₂ dồn vào mẫu khó | 40, 50, 53 |
| q33 | 11 | 4 | single | ε = .05, .2, .25, rồi thêm h₄ có .35 | H trùng h₁; sau khi thêm, chỉ khác h₁ khi cả ba bộ kia cùng trái h₁ | đa số thắng; không bao giờ khác; tổng ε | 43 |
| q34 | 12 | 4 | scenario | Bảng lỗi train/val: stump 30/31; bagging 200 stump 29/30; AdaBoost 200 stump 4/9; cây đủ sâu 0/18; bagging 200 cây 0/10 | bagging stump không giúp vì bias; cặp cây → bagging cây cho thấy giảm variance; nhãn nhiễu 20% thì thử bagging cây trước, kiểm bằng validation | ba nhiễu mỗi ý | 9, 33, 40, 53 |

**tl3 (MT11, mức 4).** x = 2, 5, 7, 10, 12, 15; y = + − − − + −. Năm stump: A: + khi x < 3.5; B: + khi x < 6; C: + khi x > 8.5; D: + khi x > 11; E: + khi x < 13.5. Chạy 3 vòng, mỗi vòng chọn stump có ε nhỏ nhất.
- Điểm kiểm tra: ε 0.167, 0.2, 0.188; α 0.805, 0.693, 0.733; số mẫu H đoán sai sau 1, 2, 3 vòng: 1, 1, 0; vì sao hai vòng không đủ: α₁ > α₂ nên H luôn theo h₁.
- Thang điểm (10): vòng 1 2 · vòng 2 2.5 · vòng 3 2.5 · lỗi của H 1.5 · lập luận hai vòng 1.5.
- Cũng chấp nhận: phân số (1/6, 1/5, 3/16); lập luận "hai stump cho tối đa ba khoảng, nhãn đổi dấu ba lần nên cần ba ngưỡng".
- Sai lầm: đếm mẫu ở vòng 2 → vẫn chọn A; dùng phiếu đều ở vòng 2 → hòa.

## 5. Ngân hàng nhiễu mới
| Mã | Hiểu sai | Con số | Câu |
|---|---|---|---|
| S19 | nhiều bộ thì luôn tốt hơn | .784 cho p = .4 hoặc bản sao | q25, q26 |
| S20 | variance luôn giảm L lần | 1 | q27 |
| S21 | lỗi ngoài bootstrap là trung bình lỗi từng bộ | 0.467 | q28 |
| S22 | mẫu nhẹ là mẫu sai | 0.8 | q29 |
| S23 | bộ gốc càng mạnh càng tốt cho boosting | – | q31, q32 |
| S24 | mỗi bộ một phiếu ngang nhau trong AdaBoost | – | q33 |
| S25 | bagging sửa được bias | – | q34 |
| S26 | số vòng tỉ lệ với n | 2100 | q30 |

## 6. Kiểm đáp án
Nháp Python: nhị thức; ma trận hiệp phương sai 8×8 cho q27; cộng dồn từng vòng cho q30; vét cạn mọi stump cho tl3; code q31 chạy trên scikit-learn 1.7.2, numpy 1.26.4 ra đúng kết quả của tl3. Script chính thức gộp vào [check-ch13-1.js](../web/tools/check-ch13-1.js): 651 phép kiểm cho cả bài đều qua; phá thử 10 chỗ trong đề và đáp án thì script bắt đủ 10.

## 7. Cách hiển thị, thẻ `tags` mới
`ensemble`, `adaboost`, `bootstrap`, `stacking`, `random-subspace`, `nang-cao`. Mọi câu nâng cao mang thẻ `nang-cao`. q31: `max_depth=1`; `sample_weight=D`; `D[p != y].sum()`; `-a * y * p`; `a * p`.

## 8. Cần bạn quyết định
Claude tự duyệt theo yêu cầu của bạn. Phần **mở rộng ngoài slide**, có ghi nhãn trong lời giải: q25 (nhị thức), q27 (công thức variance), q28 (gộp theo mẫu), q30 (cận lỗi), q31 (code). Công thức cần dùng ở q27, q30 đều cho sẵn trong đề.

## 9. Lịch sử sửa
| Bản | Lỗi | Sửa thế nào | Ai đồng ý |
|---|---|---|---|
| 1 | – | bản nháp | – |
| 2 | các dòng "đã sửa" ở mục 10 | như mục 10 | Claude, theo ủy quyền tự duyệt |

## 10. Kết quả rà soát
| Mức | Câu | Lỗi | Cách sửa | Trạng thái |
|---|---|---|---|---|
| Nặng | – | không thấy | – | – |
| Vừa | tl3 | chạy ba vòng chỉ là tính dài, chưa đủ mức 4 | thêm ý lập luận vì sao hai vòng không đủ (theo dạng N1) | đã sửa |
| Vừa | q30 | làm tròn Z còn 0.92 cho T = 56 | đề yêu cầu giữ 4 chữ số; script thử Z = 0.9165 vẫn ra 53 | đã sửa |
| Vừa | q34 | "nhiễu thì dùng bagging" là quá mức | hỏi "nên thử trước" và kiểm bằng validation | đã sửa |
| Vừa | q27, q30 | cần công thức ngoài slide | cho sẵn trong đề, ghi "mở rộng" | đã sửa |
| Nhẹ | q31 ↔ q32 | phương án `max_depth=None` gợi ý q32 | không nói hậu quả trong phương án | chấp nhận |
