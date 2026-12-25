# Bài 10.1 – độ phủ

Cách đo và ngưỡng: [docs/06](../docs/06-quy-trinh-thiet-ke-bai-tap.md) mục 4. Gồm cả phần nâng cao (q22–q28, tl3, tl4).

## 1. Đơn vị kiến thức
● lõi · ○ phụ

| # | Ý | Trang | Loại | Câu |
|---|---|---|---|---|
| 1 | Nhiều mô hình không có nghiệm đóng | 4, 6 | ● | q04 |
| 2 | Không có biểu thức tường minh; suy diễn NP-khó | 4 | ○ | bỏ trống |
| 3 | GMM: mật độ, φ, μ, Σ | 6 | ● | q01, q02, q03 |
| 4 | Log-likelihood của GMM là log của tổng | 6, 8 | ● | q04, tl4 |
| 5 | Biến ẩn z; gán mềm và gán cứng | 7 | ● | q01, q16, q19 |
| 6 | Hai bước của K-means | 7 | ● | q16, q17, tl1 |
| 7 | Cận dưới, lý do bất đẳng thức | 8 | ● | q05, q06 |
| 8 | T qua công thức Bayes | 9 | ● | q07, q08, q09 |
| 9 | φₖ là trung bình của T | 9, 10 | ● | q10, q21, tl1 |
| 10 | Ràng buộc của φ⁽⁰⁾ | 10 | ● | q02, q12 |
| 11 | Cập nhật μ, Σ | 10 | ● | q10, q11, tl1, tl2 |
| 12 | Ví dụ chiều cao, ví dụ hai chiều | 11, 12 | ○ | thẻ K1 |
| 13 | Hình dạng cụm: K-means và GMM | 13 | ● | q16, q17, q27 |
| 14 | Mô hình tổng quát có biến ẩn | 14 | ● | q14, tl3 |
| 15 | EM tổng quát: Q và argmax | 15 | ● | q13, q14, tl3, tl4 |
| 16 | Điều kiện dừng | 16 | ● | q15 |
| 17 | Điểm dừng, cực đại địa phương | 17 | ● | q18, q20 |
| 18 | Baum-Welch | 17 | ○ | bỏ trống |
| 19 | Mô hình hỗn hợp nói chung, chia vùng, phân cụm | 18 | ● | q19, q27, tl3 |
| 20 | Hạn chế: E hoặc M khó tính | 19 | ● | q20 |
| 21 | Nhạy khởi tạo; ý tưởng K-means++; hội tụ chậm | 19 | ● | q18, q20, q22 |
| 22 | Hướng mở rộng | 20 | ○ | bỏ trống |

Ý phụ bỏ trống vì slide chỉ nêu tên, không có nội dung để đo.

## 2. Mục tiêu × mức
| MT | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| MT1 | q01 | q02, q03 | q28 | |
| MT2 | | q04, q05 | q06 | |
| MT3 | | q07 | q08, q09 | q21 |
| MT4 | | | q10, q11, tl2 | q26, tl4 |
| MT5 | q15 | q12, q13, q14 | tl1 | q24, q25, tl3 |
| MT6 | | q16, q19 | q17, q23 | q27 |
| MT7 | | q20 | q18 | q22 |

## 3. Kiểu đầu vào
| Thuật toán | Lớp đầu vào | Câu |
|---|---|---|
| Bước E | φ đều; φ lệch; điểm cách đều hai tâm | q08; q07, tl1; q09 |
| Bước E | hai thành phần trùng nhau | q22 |
| Bước E | cùng tâm, khác phương sai | q27 |
| Bước M | T gần 0 hoặc bằng 0, bằng 1 | q10, tl2 |
| Bước M | một điểm thuộc hẳn một thành phần, phương sai 0 | q26 |
| Bước M | nhiều chiều | tl2 |
| EM | K = 1; K = 3 | q25; q19 |
| EM | mô hình không phải Gauss | tl3 |
| EM | khởi tạo khác nhau | q18, q28 |

## 4. Hiểu sai
18/18 mã (E1–E12, N1–N6) có câu bắt được; mã nào ra số thì `check-ch10-1.js` kiểm kết quả sai bị chấm sai.

## 5. Bốn góc hỏi
| Thuật toán | Tối ưu gì | Một bước làm gì | Khi nào dừng/hỏng | Siêu tham số, khởi tạo |
|---|---|---|---|---|
| EM | q05, q06, q14 | q07–q12, tl1 | q15, q24, q26 | q18, q22, q23 |

## 6. Anderson–Krathwohl
| | Nhớ | Hiểu | Vận dụng | Phân tích | Đánh giá | Sáng tạo |
|---|---|---|---|---|---|---|
| Khái niệm | q01, q15 | q02, q04, q14, q16, q20 | q09, q18, q28 | q22, q26, q27 | | |
| Quy trình | | q03, q05, q07, q12, q13, q19 | q06, q08, q10, q11, q17, q23, tl1, tl2 | q21, q25, tl4 | q24 | tl3 |

## 7. Chỉ số
| Chỉ số | Đạt | Ngưỡng |
|---|---|---|
| Ý lõi | 18/18 | 100% |
| Mục tiêu có câu | 7/7 | 100% |
| Lớp đầu vào | 9/9 | 100% |
| Hiểu sai | 18/18 | 100% |
| Thuật toán có ≥ 3/4 góc | 1/1 | 100% |

## 8. Ba câu hỏi cuối
1. **Bỏ câu nào mà độ phủ không giảm?** q13 (q12 đã có trình tự); giữ vì q13 là dạng tổng quát tr.15, q12 chỉ là GMM.
2. **Ý lõi chỉ phủ bởi mức 1?** Chỉ ý 16 (điều kiện dừng), vì slide chỉ liệt kê.
3. **Đúng hết mà vẫn chưa làm được gì?** Tự viết trọn chứng minh và chạy EM trên dữ liệu lớn bằng thư viện.

## 9. Giới hạn
Phần trăm phụ thuộc cách tách ý ở mục 1; cần bạn soát danh sách đó.
