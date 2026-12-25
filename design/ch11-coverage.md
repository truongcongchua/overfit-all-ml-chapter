# Bài 11 – độ phủ

Cách đo và ngưỡng: [docs/06](../docs/06-quy-trinh-thiet-ke-bai-tap.md) mục 4. Blueprint: [ch11.md](ch11.md), [ch11-nang-cao.md](ch11-nang-cao.md). Bảng này tính cả hai bản.

## 1. Đơn vị kiến thức
● lõi · ○ phụ

| # | Ý | Trang | Loại | Câu |
|---|---|---|---|---|
| 1 | Nguồn dữ liệu, ví dụ mở đầu | 4, 6 | ○ | bỏ trống |
| 2 | Khai phá để dự báo | 5, 7 | ● | q18, tl2 |
| 3 | Định nghĩa khai phá dữ liệu | 8 | ● | q01, q16, q21 |
| 4 | Dữ liệu, thông tin, tri thức, siêu tri thức | 9–13 | ● | q02 |
| 5 | Tháp: lượng và giá trị | 12, 13 | ● | q03 |
| 6 | Dự đoán và mô tả | 14 | ● | q08, q16 |
| 7 | Phân lớp, hồi quy | 14, 15 | ● | q07 |
| 8 | Ngoại lai, khác nhiễu | 16 | ● | q07, q10, q17 |
| 9 | Phân cụm | 17 | ● | q07, q08 |
| 10 | Tóm tắt | 18 | ● | q07, tl1 |
| 11 | Mô hình phụ thuộc, hai mức | 19 | ● | q08, q09 |
| 12 | Có giám sát, không giám sát, siêu dữ liệu | 20 | ● | q14 |
| 13 | Có và không cấu trúc | 21 | ○ | q15, Bài 2 q02 |
| 14 | Năm bước KDD | 22 | ● | q04, q05, q06, tl1 |
| 15 | Quay lui trong KDD | 22 | ● | q21 |
| 16 | 4V | 23–27 | ● | q11, tl2 |
| 17 | Dữ liệu phi cấu trúc tăng nhanh | 28 | ● | q15 |
| 18 | Tương tác ẩn | 29 | ● | q19 |
| 19 | Số chiều cao | 30 | ● | q12, q13, q20 |

Ý phụ bỏ trống: #1 là ví dụ minh họa.

## 2. Mục tiêu × mức
| MT | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| MT1 | | q02, q03 | | |
| MT2 | q01 | q04, q06 | q05, tl1 | |
| MT3 | q08 | q09 | q07 | |
| MT4 | | q10 | | |
| MT5 | | q14 | | |
| MT6 | | q11, q12 | q13 | |
| MT7 | | | q15 | |
| NC1 | | | q16 | |
| NC2 | | | | q17 |
| NC3 | | | | q18, q19, q21, tl2 |
| NC4 | | | | q20 |

## 3. Kiểu đầu vào
| Kỹ năng | Lớp đầu vào | Câu |
|---|---|---|
| Xếp nhiệm vụ | sáu nhiệm vụ của slide | q07 |
| Xếp nhiệm vụ | không phải khai phá | q16 |
| Ngoại lai | đáng điều tra; nhiễu; bình thường | q10 |
| Ngoại lai | một điểm lạ trong mẫu nhỏ | q17 |
| KDD | trùng, thiếu, sai đơn vị cùng lúc | tl1 |
| KDD | mẫu đúng nhưng vô ích | q21, tl1 |
| Số chiều | ảnh xám, ảnh màu | q12 |

## 4. Hiểu sai
14/14 mã D1–D14 có câu bắt được: D1–D9 ở mục 7 của ch11.md, D10–D14 ở mục 5 của ch11-nang-cao.md.

## 5. Bốn góc hỏi của mỗi thuật toán
Bài này không dạy thuật toán nào. Bỏ qua.

## 6. Anderson–Krathwohl
| | Nhớ | Hiểu | Vận dụng | Phân tích | Đánh giá | Sáng tạo |
|---|---|---|---|---|---|---|
| Khái niệm | q01, q08 | q02, q03, q06, q09, q10, q11, q14 | q07, q15, q16 | q17, q20 | q18, q21 | |
| Quy trình | | q04, q12 | q05, q13, tl1 | q19 | tl2 | |

## 7. Chỉ số
| Chỉ số | Đạt | Ngưỡng |
|---|---|---|
| Ý lõi | 17/17 | 100% |
| Mục tiêu có câu | 11/11 | 100% |
| Lớp đầu vào | 7/7 | 100% |
| Hiểu sai | 14/14 | 100% |

## 8. Ba câu hỏi cuối
1. **Bỏ câu nào mà độ phủ không giảm?** q06 (ý 14 đã có q04, q05). Giữ vì là câu duy nhất bắt hiểu sai D1.
2. **Ý lõi chỉ được phủ bởi câu mức 1?** Không có.
3. **Đúng hết mà vẫn chưa làm được gì?** Tự chạy một dự án KDD trên dữ liệu thật.

## 9. Giới hạn
Phần trăm phụ thuộc cách tách ý ở mục 1; cần bạn soát danh sách đó.
