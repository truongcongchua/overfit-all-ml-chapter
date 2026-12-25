# 05. Thứ tự thiết kế

## Nguyên tắc
1. Bài nền trước bài dùng nó. 2. Nhóm trọng tâm trước. 3. Bài đầu tiên phải nhỏ và dễ kiểm, để chốt cách làm. 4. Xong bài nào dùng ngay bài đó.

| # | Bài | Nhóm | Vì sao đặt ở đây | Dạng nổi bật |
|---|---|---|---|---|
| 1 | **4** Cây quyết định, rừng | 1 | **Bài thử quy trình:** tự đứng được, có ví dụ số đầy đủ trong slide để đối chiếu, dùng ngay ô số và dung sai | bảng gain, tự luận dựng cây, phát hiện lỗi |
| 2 | **7** Đánh giá | 2 | Ngắn; độ đo dùng lại ở mọi bài sau | bảng P/R/F1, tình huống chọn mô hình |
| 3 | **3** Hồi quy | 1 | Nền của 5, 6, 13; chốt ký hiệu w, λ | tính OLS/Ridge, đọc ảnh hưởng của λ |
| 4 | **13** Chính quy hóa | 2 | Đi liền Bài 3 và 7 | so sánh, tình huống liên bài |
| 5 | **8-9** Phân cụm | 1 | Nhiều vết chạy tính tay | bảng gán cụm, dendrogram, đục lỗ Python |
| 6 | **12** Luật kết hợp | 1 | Độc lập, đáp án ít phụ thuộc làm tròn | Apriori từng vòng, sinh luật, lift |
| 7 | **10** Xác suất | 1 | Nền của EM | Bayes, MLE, Naïve Bayes |
| 8 | **10.1** EM | 2 | Cần Bài 10 và 8-9 | một bước E/M, so với K-means |
| 9 | **5** Mạng nơ-ron | 1 | Phép tính dài nhất; làm khi đã quen dung sai | backprop từng bước, đục lỗ mã giả |
| 10 | **6** SVM | 1 | Nhiều suy luận hình học, KKT | tìm lề, vai trò của α và C |
| 11 | **13.1** Học kết hợp | 2 | Cần Bài 4 | một vòng AdaBoost |
| 12 | **2, 1, 11** | 3 | Chủ yếu khái niệm | phân loại tình huống, sắp xếp bước |

Đề cuối kỳ gần tới thì ưu tiên hết nhóm 1 trước, để 13, 10.1, 13.1 sau. Sau khi xong các bài của một module thì viết `design/moduleN.md`. Quy trình mỗi bài: [06](06-quy-trinh-thiet-ke-bai-tap.md).

## Việc kế tiếp
Bài 4 đã xong nội dung (`design/ch04.md`, `web/data/ch04.js`). Bài 3 đã xong, gồm cả nâng cao (`design/ch03.md`, `design/ch03-nang-cao.md`, `web/data/ch03.js`). Bài 7 đã xong, gồm cả nâng cao (`design/ch07.md`, `design/ch07-nang-cao.md`, `web/data/ch07.js`). Bài 5 đã xong, gồm cả nâng cao (`design/ch05.md`, `design/ch05-nang-cao.md`, `web/data/ch05.js`). Bài 8-9 đã xong, gồm cả nâng cao (`design/ch08.md`, `design/ch08-nang-cao.md`, `web/data/ch08.js`). Bài 12 đã xong, gồm cả nâng cao (`design/ch12.md`, `design/ch12-nang-cao.md`, `web/data/ch12.js`). Các bài khác: xem checklist ở [PLAN.md](../PLAN.md).
