# Bài 2 – đề nâng cao

**Trạng thái: ĐÃ DUYỆT** (Claude tự duyệt theo yêu cầu của bạn ngày 25/12/2026; bạn **chưa đọc**, xem mục 8) · bản 2 · 25/12/2026 · Bổ sung cho [ch02.md](ch02.md)

## 0. Nguồn và mức độ tin cậy
Chỉ ghi link, **không lưu file vào `refs/`**. Đọc ngày 25/12/2026, chỉ bản chữ. Chỉ mượn dạng bài; dữ liệu và lời văn viết mới.

| Mã | Nguồn | Đọc được đến đâu | Có lời giải | Quy ước khác slide | Dùng cho câu |
|---|---|---|---|---|---|
| TSK | [Tan–Steinbach–Kumar, sách giải, chương 2](https://www-users.cse.umn.edu/~kumar001/dmbook/sol.pdf) | bài 1–24 | có | idf = log(m/df), không ghi cơ số | q22, q23, q24, q26 |
| HIL | [Hildesheim, Business Analytics, bài tập 3](https://www.ismll.uni-hildesheim.de/lehre/ba-11s/exercises/Exercise_sheet_3.pdf) | hai bài | không | có thêm decimal scaling, làm trơn bằng trung bình khoảng (ngoài slide) | dạng đã có ở q09, q12 |

**Không có đề cũ IT3190.**

## 1. Vì sao quiz hiện tại còn dễ
| Dạng đề ngoài | Bài hiện có câu nào | Còn thiếu gì |
|---|---|---|
| tính chuẩn hóa một giá trị | q09, q10 | hậu quả: ngoại lai ép dữ liệu, láng giềng đổi |
| ảnh hưởng của idf | q15 | thêm tài liệu thì trọng số đổi thế nào |
| lấy mẫu theo nhóm | q03 | con số cho thấy mẫu to vẫn lệch |
| số đếm thô làm thước đo | – | cần chia theo quy mô |
| điền thiếu | q06 | rò rỉ nhãn; thiếu không ngẫu nhiên |

## 2. Mục tiêu bổ sung
| MT | Mục tiêu | Bloom | Vượt slide? |
|---|---|---|---|
| NC1 | đoán hậu quả của một cách điền thiếu | Phân tích | một phần (q25) |
| NC2 | đoán ảnh hưởng của chuẩn hóa lên khoảng cách | Phân tích | không |
| NC3 | tính và sửa độ lệch do lấy mẫu | Phân tích | một phần (trọng số nhóm) |
| NC4 | phân tích tf-idf khi tập văn bản đổi | Phân tích | không |

## 3. Phân bố
| Mức | Câu mới | Tổng của bài sau bổ sung |
|---|---|---|
| 1 | 0 | 1 |
| 2 | 0 | 11 |
| 3 | 2 (q22, q26) | 10 |
| 4 | 7 | 7 |

## 4. Danh sách câu
| ID | MT | Mức | Loại | Đề, dữ liệu mới | Đáp án (`tol`) | Đủ phương án nhiễu và lý do | Trang |
|---|---|---|---|---|---|---|---|
| q20 | NC1 | 4 | scenario | thuộc tính A là nhiễu thuần, thiếu 60%, điền bằng trung bình **của lớp**; hai lớp cân bằng | accuracy trên dữ liệu đã điền 0.8; khi dùng thật 0.5 (0.005); nguyên nhân: giá trị điền mang nhãn | 0.6 (quên phần không thiếu đoán đúng một nửa); 1; nguyên nhân: thiếu nhiều nên A quan trọng; chưa chuẩn hóa; mẫu quá ít | 20 |
| q21 | NC2 | 4 | scenario | thu nhập 10, 20, 30, 40, 1010: min-max của 20 và 40 khi có và khi bỏ 1010 | 0.01, 0.03; 0.333, 1 (0.004) | kết luận: thuộc tính gần như mất tác dụng trong khoảng cách; nhiễu: thứ tự bị đảo; min-max tự loại ngoại lai; bỏ 1010 trong mọi trường hợp | 19, 25 |
| q22 | NC2 | 3 | table | Q(30, 5000), P1(60, 5050), P2(32, 5400); tuổi 20–70, thu nhập 4000–9000 | 58.31, 400.00 (0.05); 0.600, 0.089 (0.002); P1 rồi P2 | chưa chuẩn hóa một trong hai cột | 25 |
| q23 | NC3 | 4 | scenario | trường 40% nội trú (tb 2 giờ), 60% ngoại trú (5 giờ); mẫu 400 + 100 | mẫu 2.6; thật 3.8; mẫu gấp 10 vẫn 2.6 (0.01); sửa: lấy theo tỉ lệ hoặc tính lại trọng số | trung bình hai nhóm 3.5; sửa: tăng cỡ mẫu; bỏ nhóm ít; chuẩn hóa | 8, 9 |
| q24 | NC4 | 4 | table, text | thêm 8 bài thể thao vào 8 bài kinh tế; idf của năm từ T/G/K | T, K, G, K, T | mọi idf tăng vì N tăng; idf không đổi | 29 |
| q25 | NC1 | 4 | scenario | 10 người, 6 người khai (tb 10), 4 người thu nhập cao không khai (tb thật 25) | sau khi điền 10; thật 16 (0.01); chọn: thêm cột đánh dấu thiếu và tìm nguồn khác | xóa người thiếu; điền trung bình; điền 0 | 19, 20 |
| q26 | 6 | 3 | table | khiếu nại 120, 30, 45; bán 60000, 3000, 9000 | 2, 10, 5 trên 1000; tệ nhất B | theo số đếm: A | 23, 31 |

### Tự luận
**tl2 (NC4, mức 4).** Hai bài báo như bài tập tr.30. d1: "giá vàng tăng và giá xăng tăng"; d2: "hôm nay giá vé giảm và xăng giảm"; từ dừng: hôm, nay, và. N = 2, log₂.
- Lời giải: từ điển 6 từ; idf: giá 0, xăng 0, vàng 1, tăng 1, vé 1, giảm 1; d1 = (0, 1, 2, 0, 0, 0), d2 = (0, 0, 0, 0, 1, 2) theo thứ tự giá, vàng, tăng, xăng, vé, giảm; tích vô hướng 0. Với idf′ = idf + 1: tích vô hướng 3.
- Vì sao: N = 2 thì từ chung có df = 2 nên idf = 0; hai vectơ **luôn** vuông góc dù hai bài gần giống nhau.
- Thang điểm (10): tách từ, lọc từ dừng, từ điển 2 · hai vectơ 4 · tích vô hướng và giải thích 3 · bản sửa 1.
- Cũng chấp nhận: cơ số log khác (tích ban đầu vẫn 0); tf là tần suất.
- Sai hay gặp: quên lọc từ dừng; đếm df theo số lần.

**tl3 (MT3, NC2, mức 4).** Gộp dữ liệu hội viên hai chi nhánh: cao (cm / inch), hạng (1–3 / A–C, 1 = A tốt nhất), ngày sinh / tuổi tính tại 31/12/2024.
- Lời giải: 70 inch = 177.8 cm; hạng B → 2; sinh 03/07/1990 → 34 tuổi. Ô nghi ngờ: cao 1.72 ở chi nhánh ghi cm → đổi đơn vị; sinh 01/01/1900 → coi là thiếu; cao 201 cm, đã xác nhận là vận động viên bóng rổ → giữ. Đồng nhất đơn vị **trước** khi tìm ngoại lai.
- Thang điểm (10): quy đổi 3 · xử lý ba ô 4 · thứ tự bước và lý do 3.
- Cũng chấp nhận: quy mọi thứ về inch, về hạng chữ, về năm sinh.
- Sai hay gặp: tìm ngoại lai trước, khi đó mọi chiều cao inch bị coi là bất thường.

## 5. Ngân hàng nhiễu mới
| Mã | Hiểu sai | Con số nó tính ra | Câu bắt được |
|---|---|---|---|
| S12 | điền theo trung bình lớp là vô hại | | q20 |
| S13 | min-max tự xử lý được ngoại lai | | q21 |
| S14 | thêm văn bản thì mọi idf tăng | T cả cột | q24 |
| S15 | tăng cỡ mẫu sửa được lệch | 3.8 | q23 |
| S16 | số đếm thô là thước đo chất lượng | A | q26 |

## 6. Kiểm đáp án
Cùng script `web/tools/check-ch02.js`. q20 được mô phỏng 200 000 mẫu, khớp 0.8 và 0.5 trong sai số 0.005. tl2: script thử 2000 cặp văn bản ngẫu nhiên với N = 2, tích vô hướng luôn bằng 0.

## 7. Cách hiển thị, thẻ `tags` mới
`thu-thap`, `gia-tri-thieu`, `chuan-hoa`, `one-hot`, `tf-idf`, `giam-chieu`.

## 8. Cần bạn quyết định
1. q25 (cột đánh dấu thiếu) và phần tính lại trọng số nhóm ở q23 **không có trong slide**; lời giải ghi "mở rộng ngoài slide".
2. Không làm decimal scaling, làm trơn khoảng, Jaccard, cosine: ngoài slide.

## 9. Lịch sử sửa
| Bản | Lỗi | Sửa thế nào | Ai đồng ý |
|---|---|---|---|
| 1 | – | bản nháp | – |
| 2 | các dòng "đã sửa" ở mục 10 | như trên | Claude, trong phạm vi bạn giao tự duyệt |

## 10. Kết quả rà soát
| Mức | Câu | Lỗi | Cách sửa | Trạng thái |
|---|---|---|---|---|
| Nặng | q20 | trùng ch07-q25, q30 nếu chỉ hỏi "rò rỉ" | hỏi cơ chế riêng của điền theo lớp, có tính số | đã sửa |
| Nặng | q24 | "thêm văn bản" chưa nói từ có ở bao nhiêu bài mới | bảng cho đủ df cũ và mới | đã sửa |
| Nặng | tl3 | ngày sinh 1/1/1900 có thể bị coi là đổi định dạng | đề nói phần mềm tự điền ngày này khi bỏ trống | đã sửa |
| Vừa | q22 | gần ch06-q33 (nhân thuộc tính với 10) | ch06 hỏi siêu phẳng, đây là láng giềng | chấp nhận |
| Vừa | q25 | "tốt nhất" tùy mục đích | đề hỏi cách nào giữ được thông tin rằng việc thiếu có quy luật | đã sửa |
