# Bài 8-9 – độ phủ

Cách đo và ngưỡng: [docs/06](../docs/06-quy-trinh-thiet-ke-bai-tap.md) mục 4. Blueprint: [ch08.md](ch08.md), [ch08-nang-cao.md](ch08-nang-cao.md) (q31–q42, tl3, tl4).

## 1. Đơn vị kiến thức
● lõi · ○ phụ

| # | Ý | Trang | Loại | Câu |
|---|---|---|---|---|
| 1 | Có giám sát / không giám sát | 6 | ● | q01 |
| 2 | Bài toán phân cụm, cụm là gì | 7 | ● | q01 |
| 3 | Trong cụm gần, giữa cụm xa | 8 | ● | q14, q15 |
| 4 | SSE | 9, 20 | ● | q04, q06, q07 |
| 5 | Silhouette | 9, 29 | ● | q14, q15, q40, tl1, tl4 |
| 6 | Đánh giá bằng nhãn ngoài | 9 | ● | q41 |
| 7 | Ba họ phương pháp | 10–12 | ● | q02 |
| 8 | Yêu cầu với phương pháp | 13 | ○ | q12, q21 (hình dạng, cỡ dữ liệu) |
| 9 | Ứng dụng | 14 | ○ | q01 |
| 10 | K-means: phân hoạch, k cho trước | 16 | ● | q09 |
| 11 | Thuật toán K-means | 17, 18 | ● | q05, q06, q07, q32, tl1 |
| 12 | Điều kiện dừng | 17, 20 | ● | q05, q07, q39 |
| 13 | L1, L2, Hamming | 21 | ● | q03 |
| 14 | Cách đo ảnh hưởng kết quả; độ tương tự | 22 | ● | q31, q35 |
| 15 | Phụ thuộc khởi tạo | 23 | ● | q09, q10, q33 |
| 16 | Chạy nhiều lần | 24 | ● | q10, q33 |
| 17 | Ngoại lai | 25 | ● | q11, q34 |
| 18 | Loại ngoại lai, lấy mẫu ngẫu nhiên | 26 | ● | q11 (lời giải và phương án) |
| 19 | Phải chọn k, có tính chủ quan | 27 | ● | q16 |
| 20 | Elbow | 28, 55 | ● | q13, q16, q29 |
| 21 | Silhouette trung bình để chọn k | 29, 56 | ● | q16, q29 |
| 22 | Cụm không cầu | 30 | ● | q12 |
| 23 | Ý tưởng K-means++ | 31, 33 | ● | q17, q34 |
| 24 | Xác suất D² | 32 | ● | q18, q34, tl3 |
| 25 | Kết quả thực nghiệm K-means++ | 34, 35 | ○ | bỏ trống |
| 26 | Hạn chế với dữ liệu lớn, dòng | 36, 41 | ● | q21 |
| 27 | SSE là hàm mất mát, gradient | 37, 38 | ● | q19, q20 |
| 28 | Cập nhật online | 39 | ● | q19, q42 |
| 29 | Tốc độ học | 40 | ● | q20, q22 |
| 30 | Gộp dần, tách dần | 43 | ● | q23, q02 |
| 31 | Thuật toán gộp dần, dendrogram | 44, 45 | ● | q23, q25–q27 |
| 32 | Single-link, hiệu ứng chuỗi | 46 | ● | q24, q25, q28, tl4 |
| 33 | Complete-link | 47 | ● | q24, q26, q35, tl4 |
| 34 | Average, centroid, Ward | 48 | ● | q24, q38, tl2 |
| 35 | Ưu, nhược | 49, 50 | ● | q12, q28 |
| 36 | Code K-means | 53–56 | ● | q29 |
| 37 | Code phân cấp | 57, 58 | ● | q30 |
| 38 | Ảnh kết quả | 54, 59, 60 | ○ | bỏ trống |

Ý phụ bỏ trống: #25 thuộc số liệu, không đo năng lực; #38 web chưa gắn hình.

## 2. Mục tiêu × mức
| MT | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| MT1 | q01, q02 | | | |
| MT2 | | q03, q04, q05 | q06, q07, tl1 | q32 |
| MT3 | | q09 | q08, q11, q12 | q10, q31, q33, q39, tl3 |
| MT4 | | q15 | q13, q14, tl1 | q16, q40, q41, tl4 |
| MT5 | | q17 | q18 | q34, tl3 |
| MT6 | | q21, q22 | q19, q20, q42 | |
| MT7 | | q23, q24, q28 | q25, q26, q27, q35, tl2 | q36, q37, q38, tl4 |
| MT8 | | q29, q30 | | |

## 3. Kiểu đầu vào
| Thuật toán | Lớp đầu vào | Câu |
|---|---|---|
| K-means | hội tụ sau nhiều vòng; hội tụ ngay | q07, tl1; q10, tl3 |
| K-means | khởi tạo xấu | q10, q33 |
| K-means | cụm rỗng | q08 |
| K-means | ngoại lai | q11 |
| K-means | cụm không cầu | q12 |
| K-means | thuộc tính khác thang đo | q31 |
| K-means | điểm cách đều hai tâm | thẻ 3 (quy ước); không ra câu riêng |
| Chọn k | hai tiêu chí mâu thuẫn; k = 1; k = n | q16; q29; q41 |
| Silhouette | dương, âm, cụm một điểm | q14, q40, tl4 |
| K-means++ | có ngoại lai; tâm đã chọn (D = 0) | q34; tl3 |
| Online | thứ tự khác nhau; tâm đã dời | q42; q19 |
| Phân cấp | ma trận khoảng cách; độ tương tự; toạ độ | q25; q35; q24, tl4 |
| Phân cấp | cụm lệch cỡ | q38 |

## 4. Hiểu sai
27/27 mã S1–S27 có câu bắt được. Với hiểu sai ra số, `check-ch08.js` kiểm rằng kết quả sai bị chấm sai.

## 5. Bốn góc hỏi của mỗi thuật toán
| Thuật toán | Tối ưu gì | Một bước làm gì | Khi nào dừng/hỏng | Siêu tham số tăng thì sao |
|---|---|---|---|---|
| K-means | q04, q09 | q06 | q08, q10–q12, q39 | q13, q33 |
| K-means++ | – | q18 | q34 | – (không thêm siêu tham số) |
| Online K-means | q21 | q19 | q42 | q20, q22 |
| Phân cấp | – (không tối ưu một hàm chung) | q25, q26, q35 | q28, tl4 | q27 (mức cắt) |

K-means++ chỉ có 2/4 góc: nó là bước khởi tạo, hai góc còn lại là của K-means.

## 6. Anderson–Krathwohl
| | Nhớ | Hiểu | Vận dụng | Phân tích | Đánh giá | Sáng tạo |
|---|---|---|---|---|---|---|
| Sự kiện | q02 | | | | | |
| Khái niệm | q01 | q09, q15, q17, q21, q22, q28 | q08, q11, q12, q13, q20 | q31, q34, q37, q40 | q16, q33, q41, tl4 | |
| Quy trình | | q03, q04, q05, q23, q24, q29, q30 | q06, q07, q14, q18, q19, q25–q27, q35, q42, tl1, tl2 | q10, q32, q36, q38, q39, tl3 | | |

## 7. Chỉ số
| Chỉ số | Đạt | Ngưỡng |
|---|---|---|
| Ý lõi | 34/34 | 100% |
| Mục tiêu có câu | 8/8 | 100% |
| Lớp đầu vào | 12/13 dòng có câu; dòng "cách đều hai tâm" chỉ có ở thẻ | 100% |
| Hiểu sai | 27/27 | 100% |
| Thuật toán có ≥ 3/4 góc | 3/4 (K-means++ giải thích ở mục 5) | 100% |

## 8. Ba câu hỏi cuối
1. **Bỏ câu nào mà độ phủ không giảm?** q22 và q42. Giữ q22 vì slide đặt tên κ dễ hiểu ngược; giữ q42 vì là lỗi thực tế khi dữ liệu đến theo dòng.
2. **Ý lõi chỉ được phủ bởi câu mức 1?** #1, #2, #7: slide chỉ nêu định nghĩa.
3. **Đúng hết mà vẫn chưa làm được gì?** Vẽ dendrogram và đọc đồ thị elbow thật; web chỉ kiểm bằng số.

## 9. Giới hạn
Phần trăm phụ thuộc cách tách ý ở mục 1; cần bạn soát danh sách đó. Hòa khoảng cách cố ý tránh trong mọi đề để đáp án duy nhất.
