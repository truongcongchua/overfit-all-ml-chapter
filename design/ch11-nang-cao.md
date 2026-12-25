# Bài 11 – đề nâng cao

**Trạng thái: ĐÃ DUYỆT** (Claude tự duyệt theo yêu cầu của bạn ngày 25/12/2026; bạn **chưa đọc**, xem mục 8) · bản 2 · 25/12/2026 · Bổ sung cho [ch11.md](ch11.md)

## 0. Nguồn và mức độ tin cậy
Chỉ ghi link, **không lưu file vào `refs/`**. Đọc ngày 25/12/2026, chỉ bản chữ. Chỉ mượn dạng bài.

| Mã | Nguồn | Đọc được đến đâu | Có lời giải | Quy ước khác slide | Dùng cho câu |
|---|---|---|---|---|---|
| TSK | [Tan–Steinbach–Kumar, sách giải, chương 1 và 2](https://www-users.cse.umn.edu/~kumar001/dmbook/sol.pdf) | chương 1 bài 1–3; chương 2 bài 1–24 | có | ngoại lai có thể do nhiễu gây ra | q16, q17 |
| FU | [CISC4631, đề cuối kỳ mẫu](https://storm.cis.fordham.edu/~gweiss/classes/cisc4631/data-mining-practice-final-sol.pdf) | câu 6 | có | – | q21 |

**Không có đề cũ IT3190.** q18, q19, q20, tl2 do Claude soạn. Hai sự việc ở q18 và tl2 (dự báo Facebook, Google Flu Trends về sau sai) là kiến thức ngoài slide, Claude ghi theo hiểu biết chung, **chưa mở lại bài báo gốc**.

## 1. Vì sao quiz hiện tại còn dễ
| Dạng đề ngoài | Bài hiện có câu nào | Còn thiếu gì |
|---|---|---|
| việc này có phải khai phá dữ liệu không | q07 | tách truy vấn, kế toán khỏi khai phá |
| nhiễu và ngoại lai | q10 | ngoại lai tự che mình khi dùng trung bình, độ lệch chuẩn |
| luật chắc chắn 100% có đáng quan tâm không | – | quay lui trong KDD |
| – | q13 | hậu quả của số chiều lên láng giềng |

## 2. Mục tiêu bổ sung
| MT | Mục tiêu | Bloom | Vượt slide? |
|---|---|---|---|
| NC1 | nói được khi nào một việc **không** phải khai phá | Vận dụng | không |
| NC2 | phân tích điểm yếu của một cách tìm ngoại lai | Phân tích | một phần |
| NC3 | đánh giá độ tin của mẫu tìm được và của dự báo | Đánh giá | một phần |
| NC4 | giải thích số chiều cao làm hỏng láng giềng | Phân tích | không |

## 3. Phân bố
| Mức | Câu mới | Tổng của bài sau bổ sung |
|---|---|---|
| 1 | 0 | 2 |
| 2 | 0 | 9 |
| 3 | 1 (q16) | 6 |
| 4 | 6 | 6 |

## 4. Danh sách câu
| ID | MT | Mức | Loại | Đề, dữ liệu mới | Đáp án (`tol`) | Đủ phương án nhiễu và lý do | Trang |
|---|---|---|---|---|---|---|---|
| q16 | NC1 | 3 | table, text | sáu yêu cầu của ngân hàng, mã TV (truy vấn, tính toán thường) / DD / MT | TV, TV, DD, MT, DD, TV | tính lợi nhuận rồi so ngưỡng là khai phá | 8, 14, 16 |
| q17 | NC2 | 4 | scenario | 10 ngày: chín ngày 10 đơn, một ngày 100 đơn; luật báo khi \|z\| > 3, s chia n − 1 | x̄ 19; s 28.46; z 2.85 (0.02); không báo vì điểm lạ tự kéo x̄ và s lên | s chia n: 27, z = 3; ngày đó bình thường; ngưỡng 3 quá thấp; dữ liệu có nhiều chiều | 16 |
| q18 | NC3 | 4 | single | mô hình khớp rất sát 8 năm số liệu tìm kiếm, ngoại suy thêm 8 năm | khớp quá khứ chưa kiểm chứng ngoại suy: giữ lại các năm cuối để kiểm | khớp sát là đủ; thêm tham số; mọi dự báo vô dụng | 5, 7 |
| q19 | NC3 | 4 | scenario | 1000 thuộc tính độc lập, xét mọi cặp, phép kiểm báo nhầm 1% | 499500 cặp; 4995 cặp báo nhầm (0); tìm thấy 5200: phần lớn có thể do ngẫu nhiên, kiểm lại trên dữ liệu mới | 10⁶ hoặc 999000 cặp; tin vì chỉ nhầm 1%; bỏ hết | 8, 29 |
| q20 | NC4 | 4 | scenario | một thuộc tính có ích và 20 thuộc tính nhiễu: d² nhiễu 1.0 và 0.4; lệch có ích 0.1 và 0.6 | 0.1, 0.6; 1.005, 0.872 (0.003); láng giềng đổi từ P1 sang P2; xử lý: chọn thuộc tính, giảm chiều | thêm thuộc tính luôn tốt; nhân mọi cột với 10; bỏ P2 | 30 |
| q21 | NC3 | 4 | single | luật "bảo hiểm thai sản → nữ" confidence 100% | mẫu đúng nhưng hiển nhiên: quay lại chọn dữ liệu, thuộc tính rồi khai phá lại | nhận làm tri thức; tăng minConf; kết luận thuật toán sai | 8, 22 |

### Tự luận
**tl2 (NC3, mức 4).** Hệ thống đoán số ca cúm từ lượt tìm kiếm. Tuần 1–4: đoán 10, 12, 15, 11; thực tế 10, 13, 14, 11. Tuần 5–7: đoán 20, 24, 30; thực tế 10, 12, 15. So với cách đơn giản: lấy số thực tế tuần trước.
- Lời giải: MAE của hệ thống 0.5 ở tuần 1–4 và 12.33 ở tuần 5–7; cách đơn giản ở tuần 5–7: \|11−10\|, \|10−12\|, \|12−15\| → 2. Nguyên nhân hợp lý: tin tức làm người khỏe cũng tìm kiếm, quan hệ giữa lượt tìm và số ca đã đổi (dữ liệu nhiều nhưng không còn phản ánh đúng). Việc cần làm: tiếp tục đo trên số thật, học lại, kết hợp số liệu y tế.
- Thang điểm (10): ba MAE 4 · so với cách đơn giản 2 · nguyên nhân 2 · đề xuất 2.
- Cũng chấp nhận: nêu tỉ lệ đoán gấp đôi thực tế; RMSE thay MAE nếu dùng nhất quán.
- Sai hay gặp: chỉ báo MAE gộp cả bảy tuần (5.57), làm mờ thời điểm hỏng.

## 5. Ngân hàng nhiễu mới
| Mã | Hiểu sai | Con số nó tính ra | Câu bắt được |
|---|---|---|---|
| D10 | mọi thao tác trên dữ liệu đều là khai phá | | q16 |
| D11 | z < 3 thì bình thường | | q17 |
| D12 | khớp quá khứ là dự báo tốt | | q18, tl2 |
| D13 | báo nhầm 1% nên 99% phát hiện là thật | | q19 |
| D14 | càng nhiều thuộc tính càng tốt | | q20 |

## 6. Kiểm đáp án
Cùng script `web/tools/check-ch11.js`. q17: script còn thử mọi độ lớn của điểm lạ, z không bao giờ vượt 9/√10 = 2.846. q19: đếm cặp bằng vòng lặp và bằng công thức. tl2: tính lại từ bảng trong đề.

## 7. Cách hiển thị, thẻ `tags` mới
`kdd`, `tri-thuc`, `nhiem-vu-khai-pha`, `ngoai-lai`, `du-lieu-lon`, `so-chieu`.

## 8. Cần bạn quyết định
1. q17 (giới hạn của z), q19 (kiểm nhiều giả thuyết) và phần "về sau" ở q18, tl2 **không có trong slide**; lời giải ghi "mở rộng ngoài slide".
2. Bỏ câu về quyền riêng tư (TSK chương 1 bài 3): ngoài slide.

## 9. Lịch sử sửa
| Bản | Lỗi | Sửa thế nào | Ai đồng ý |
|---|---|---|---|
| 1 | – | bản nháp | – |
| 2 | các dòng "đã sửa" ở mục 10 | như trên | Claude, trong phạm vi bạn giao tự duyệt |

## 10. Kết quả rà soát
| Mức | Câu | Lỗi | Cách sửa | Trạng thái |
|---|---|---|---|---|
| Nặng | q17 | chia n thì z = 3 đúng bằng ngưỡng | đề ghi chia n − 1 và "lớn hơn 3" | đã sửa |
| Nặng | q19 | cặp có tính thứ tự không | đề ghi cặp không kể thứ tự | đã sửa |
| Vừa | q18 → tl2 | cùng ý dự báo hỏng | q18 hỏi cách kiểm ngoại suy, tl2 tính lỗi và so mốc | chấp nhận |
| Vừa | q20 | gần ch02-q22 | ch02 do thang đo, đây do thuộc tính nhiễu | chấp nhận |
