# Bài 12 – đề nâng cao

**Trạng thái: ĐÃ DUYỆT** (Claude tự duyệt theo yêu cầu của bạn ngày 25/12/2026; bạn **chưa đọc**, xem mục 8) · bản 2 · 25/12/2026 · Bổ sung cho [ch12.md](ch12.md)

## 0. Nguồn và mức độ tin cậy
Chỉ ghi link, **không tải file vào `refs/`** (chưa hỏi bạn quyền tải). Đọc ngày 25/12/2026. Chỉ mượn dạng bài; dữ liệu và lời văn viết mới.

| Mã | Nguồn | Đọc được đến đâu | Có lời giải | Quy ước khác slide | Dùng cho câu |
|---|---|---|---|---|---|
| TSK | [Tan–Steinbach–Kumar, sách giải, chương 6](https://www-users.cse.umn.edu/~kumar001/dmbook/sol.pdf) | chữ các bài 1–3, 5–8, 11, 14; hình không trích được | có | ghép F_{k−1}×F_{k−1} theo tiền tố chung; slide ghép mọi cặp khác một mục | q24, q25, q26, q28, q32 |
| CUHK | [CMSC5724, bài tập luật kết hợp](https://www.cse.cuhk.edu.hk/~taoyf/course/cmsc5724/21-fall/ex/ex11-sol.pdf) | bài 1–3 và đề bài 4 | có | support là **số đếm** | dạng đã có ở q08, tl1 |
| LiU | [732A75, bài giảng 9](https://www.ida.liu.se/~732A75/material/2021-Lecture9sol.pdf) | phần lời giải | có | support là số đếm; có ràng buộc và FP-tree (ngoài slide) | tl2 |
| FU | [CISC4631, đề cuối kỳ mẫu](https://storm.cis.fordham.edu/~gweiss/classes/cisc4631/data-mining-practice-final-sol.pdf) | phần luật kết hợp | có | – | thẻ K1 (mua 3 hộp vẫn tính một) |

Không đọc được: WPI CS4445 (máy chủ từ chối). Uni Mannheim bài 8: chỉ là hướng dẫn RapidMiner, không có bài tính. **Không có đề cũ IT3190.**
Lưu ý: ở TSK bài 7, đề nói có 5 mục nhưng lời giải (bản trích chữ) lại liệt kê ứng viên có mục 6, nên không dùng số liệu của bài đó.

## 1. Vì sao quiz hiện tại còn dễ
| Dạng đề ngoài | Bài hiện có câu nào | Còn thiếu gì |
|---|---|---|
| ghép và tỉa ở k ≥ 3 | q09 (k = 2) | tập 3 mục, một ứng viên có 4 tập con phải kiểm |
| so sánh confidence các luật họ hàng | q14 | thêm mục vào vế trái, vế phải |
| confidence không bắc cầu | – | phản ví dụ |
| đổi định nghĩa "giỏ" | – | theo hóa đơn / theo khách |
| luật hiếm nhưng chắc | – | chọn ngưỡng |
| tìm lỗi bài giải | – | bỏ bước đếm |

## 2. Mục tiêu bổ sung
| MT | Mục tiêu | Bloom | Vượt slide? |
|---|---|---|---|
| NC1 | tìm lỗi trong một lần chạy Apriori và nêu hậu quả | Phân tích | không |
| NC2 | lập luận về giới hạn và quan hệ giữa các support, confidence | Phân tích | một phần (chặn dưới, q27) |
| NC3 | đánh giá luật bằng nhiều độ đo và ra quyết định | Đánh giá | không |
| NC4 | đoán ảnh hưởng khi đổi dữ liệu, đổi cách định nghĩa giỏ, đổi ngưỡng | Phân tích | không |

## 3. Phân bố
| Mức | Câu mới | Tổng của bài sau bổ sung |
|---|---|---|
| 1 | 0 | 1 |
| 2 | 0 | 11 |
| 3 | 3 (q24, q28, tl2) | 14 |
| 4 | 9 | 9 |

## 4. Danh sách câu
| ID | MT | Mức | Loại | Đề, dữ liệu mới | Đáp án (`tol`) | Đủ phương án nhiễu và lý do | Trang |
|---|---|---|---|---|---|---|---|
| q23 | NC1 | 4 | scenario | D2: ABCE, ABD, ABCD, BCD, ABC, CDE; đếm ≥ 3. Bài giải 5 bước, bước 4 kết luận L3 = {ABC, BCD} vì mọi cặp con đều phổ biến | bước 4 sai; σ(ABC) = 3, σ(BCD) = 2, L3 = {ABC} | bước 1 (E chưa bị loại sai); bước 2 (CD đủ 3); bước 3 (ABD, ACD bị tỉa đúng) | 25–28 |
| q24 | NC1 | 3 | table, set | L3 = ABC, ABD, ABE, ACD, ADE, BCD, BDE, CDF; ghép theo tr.28 rồi tỉa | ghép 7 tập: ABCD, ABCE, ABDE, ACDE, ACDF, BCDE, BCDF; còn ABCD, ABDE | quên tỉa; chỉ kiểm hai tập dùng để ghép | 28 |
| q25 | NC2 | 4 | multi, partial | quan hệ confidence của p→q, p→qr, pr→q | p→q ≥ p→qr; pr→q ≥ p→qr; nếu σ(pq) = σ(pqr) thì pr→q ≥ p→q | pr→q luôn ≥ p→q; cùng support nên p→q và q→p cùng confidence | 10, 18 |
| q26 | NC2 | 4 | single | bốn CSDL nhỏ; CSDL nào chứng tỏ A→B, B→C đạt 60% mà A→C không | {A,B}, {B,C}, {B,C}, {B,C} | A→C cũng đạt; A→B hỏng (50%); B→C hỏng (33%) | 10, 12 |
| q27 | NC2 | 4 | scenario | supp(A) = 0.7, supp(B) = 0.6, minSupp = 0.25, chưa quét lần 2 | supp(AB) từ 0.3 đến 0.6; conf(A→B) từ 0.429 đến 0.857 (0.005); AB chắc chắn phổ biến | 0.42 (giả định độc lập); chặn dưới 0; "vì A và B phổ biến" (kết luận đúng, lý do sai) | 10, 15 |
| q28 | NC4 | 3 | table | 8 hóa đơn, 4 khách: K1 AB, AC; K2 A, B; K3 B, C; K4 AC, A | theo hóa đơn 0.125, 0.2; theo khách 0.5, 0.667 (0.005) | trộn hai mẫu số | 7–10 |
| q29 | NC3 | 4 | scenario | n = 1000, X 200, Y 800, cả hai 140 | interest 0.875; conf(X→¬Y) 0.3; interest(X→¬Y) 1.5; conviction 0.667 (0.005) | conf 70% nên quảng cáo; ¬Y conf thấp nên bỏ | 20, 21 |
| q30 | MT7 | 4 | single | bảng kiểu tr.39: From = Đường, To = Trà, supp 0.05, conf 0.5; P(Trà) 0.10, P(Đường) 0.40 | 0.5 là confidence của Trà→Đường; đọc vế từ `items_base`, `items_add` | bảng đúng; sai cả interest; do minConf thấp | 38, 39 |
| q31 | NC4 | 4 | table, text | thêm 5 giỏ không chứa X, Y; T/G/K cho supp, conf, interest, reliability, conviction | G, K, T, T, T | mọi thứ giảm; mọi thứ không đổi | 10, 21 |
| q32 | NC4 | 4 | single | 5000 hóa đơn, A 15, cả A và B 12; minSupp 1%, minConf 50% | hạ minSupp xuống 0.2% | hạ minConf; hạ minSupp còn 0.5% (vẫn 25 hóa đơn); xếp kết quả hiện có theo interest | 12, 23, 24 |

### Tự luận
**tl2 (MT5, mức 3).** Tập phổ biến ABCD, cho sẵn mọi số đếm: A 30, B 32, C 30, D 36, AB 20, AC 18, AD 24, BC 27, BD 28, CD 26, ABC 15, ABD 16, ACD 14, BCD 24, ABCD 12; n = 50; minConf 60%. Sinh luật theo tầng, chỉ tính confidence của luật chưa bị tỉa.
- Lời giải: tầng 1: 0.8, 0.75, 0.857, 0.5 (BCD→A hỏng); tầng 2 chỉ còn AB, AC, AD: 0.6, 0.667, 0.5; tầng 3: mọi luật bị tỉa (A→BCD do AD→BC hỏng). Tính 7 luật, bỏ được 7; 5 luật đạt.
- Thang điểm (10): tầng 1 3 · chọn đúng luật còn phải xét ở tầng 2 3 · confidence tầng 2 và xử lý đúng ngưỡng 2 · tầng 3 và tổng kết 2.
- Cũng chấp nhận: tính đủ 14 luật nếu chỉ ra được luật nào tỉa được.
- Sai hay gặp: loại AB→CD vì "bằng ngưỡng"; vẫn tính A→BCD vì chỉ xét BCD→A.

**tl3 (NC3, mức 4).** 500 khách; R1 Trà→Bánh (100, 300, 66), R2 Nến→Hoa (40, 50, 24), R3 Sữa→Kẹo (200, 350, 130); minSupp 4%, minConf 60%.
- Lời giải: conf 0.66, 0.6, 0.65; interest 1.1, 6, 0.929; R2: kỳ vọng 4 khách nếu độc lập, thực tế 24, conviction 2.25; chọn R2, không dùng R3.
- Thang điểm (10): kiểm hai ngưỡng 2 · confidence và interest 3 · so với độc lập, conviction 2 · quyết định kèm lý do và giới hạn 3.
- Cũng chấp nhận: xếp bằng reliability hoặc CF của R1, R2 (cùng thứ tự).
- Sai hay gặp: chọn R1 vì confidence cao nhất; R3 vì support lớn nhất.

## 5. Ngân hàng nhiễu mới
| Mã | Hiểu sai | Con số nó tính ra | Câu bắt được |
|---|---|---|---|
| M8 | tỉa xong không cần đếm | L3 = ABC, BCD | q23 |
| M16 | coi hai mục là độc lập | 0.42 | q27 |
| M17 | confidence bắc cầu | | q26 |
| M18 | tin nhãn From/To của tr.39 | 0.5 thay vì 0.125 | q30 |
| M19 | thêm điều kiện vào vế trái luôn làm confidence tăng | | q25 |
| M20 | bằng ngưỡng là không đạt | loại AB→CD | tl2 |
| M21 | giỏ lấy theo hóa đơn hay theo khách đều như nhau | 0.125 ↔ 0.5 | q28 |

## 6. Kiểm đáp án
Cùng script `web/tools/check-ch12.js`.

| Câu | Cách kiểm |
|---|---|
| q23, q24, q26, q28 | đếm trên CSDL đọc từ đề; Apriori và vét cạn |
| q25, q31 | thử hàng nghìn CSDL ngẫu nhiên: câu đúng không có phản ví dụ, câu sai có |
| q27 | duyệt mọi cách xếp với n = 10 |
| q29, q32, tl3 | dựng CSDL có đúng số đếm rồi dùng `ml.rule` |
| q30 | tính hai chiều từ số trong đề; kiểm chính bảng tr.39 bằng số tr.42 |
| tl2 | sinh luật theo tầng và vét cạn 14 luật; kiểm số đếm không mâu thuẫn |

## 7. Cách hiển thị, thẻ `tags` mới
Mục viết một chữ cái, tập viết liền. Thẻ mới: `do-do-luat`.

## 8. Cần bạn quyết định
1. q27 cần chặn dưới supp(A) + supp(B) − 1, **không có trong slide**; lời giải ghi "mở rộng ngoài slide". Bỏ được nếu bạn chỉ muốn nội dung slide.
2. Có tải các file nguồn về `refs/ch12-nang-cao/` không; hiện chỉ có link.
3. FP-growth, tập đóng, tập cực đại, hash tree, ràng buộc: ngoài slide, không làm.

## 9. Lịch sử sửa
| Bản | Lỗi | Sửa thế nào | Ai đồng ý |
|---|---|---|---|
| 1 | – | bản nháp | – |
| 2 | các dòng "đã sửa" ở mục 10 | như trên | Claude, trong phạm vi bạn giao tự duyệt |

## 10. Kết quả rà soát
| Mức | Câu | Lỗi | Cách sửa | Trạng thái |
|---|---|---|---|---|
| Nặng | q24 | hai cách ghép cho tập ứng viên khác nhau | đề ghi rõ cách ghép của slide | đã sửa |
| Nặng | q28 | nháp: mọi khách đều mua A nên supp = conf | thêm khách K3 không mua A | đã sửa |
| Nặng | q31 | nếu conf = 1 thì conviction vô hạn | đề ghi 0 < conf < 1 | đã sửa |
| Vừa | q27 | hai phương án cùng kết luận "phổ biến" | khác nhau ở lý do; đề hỏi "kết luận kèm lý do" | đã sửa |
| Vừa | q29 → q16 | cùng ý lift < 1 | q29 thêm luật phủ định và quyết định | chấp nhận |
| Vừa | tl2 → q14 | cùng ý tỉa luật | q14 một luật hỏng; tl2 chạy theo tầng, có số | chấp nhận |
| Nhẹ | q32 | "tốt nhất" quá mức | hỏi thay đổi nào làm luật xuất hiện | đã sửa |
