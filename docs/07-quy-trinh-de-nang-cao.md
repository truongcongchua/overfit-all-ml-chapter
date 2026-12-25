# 07. Quy trình thiết kế đề nâng cao cho một bài

Bổ sung cho [06](06-quy-trinh-thiet-ke-bai-tap.md): mọi quy tắc của 06 vẫn áp dụng, file này chỉ ghi phần **khác** hoặc **thêm**. "Đề nâng cao" là bộ câu mức 3–4 bổ sung cho bài đã có `design/chNN.md` được duyệt, thường theo dạng đề của trường khác.

## 1. Khi nào làm
- Bạn thấy quiz của bài còn dễ, hoặc có nguồn đề mới mà bảng độ phủ nguồn ngoài cho thấy bài còn thiếu dạng **nằm trong slide**.
- **Không làm** chỉ để tăng số câu, không làm cho dạng ngoài slide của cả môn.

## 2. Các bước
Khác blueprint một bài ở chỗ đo độ phủ nguồn ngoài làm **trước** khi viết. "GĐ" là giai đoạn trong [AGENTS.md](../AGENTS.md).

| # | GĐ | Bước | Đầu ra | Ai |
|---|---|---|---|---|
| 1 | 1 | Thu thập nguồn theo mục 7 | mục 0 của blueprint nâng cao, `refs/<tên>/README.md` | Claude |
| 2 | 3 | Đối chiếu nguồn với **toàn môn** bằng `coverage-audit` (bắt buộc) | dòng mới trong [nguon-ngoai-coverage.md](../design/nguon-ngoai-coverage.md) | Claude |
| 3 | 2 | Đọc `design/chNN.md` **và nội dung câu** trong `web/data/chNN.js` (cả bài giáp ranh) | mục 1 "Vì sao quiz hiện tại còn dễ" | Claude |
| 4 | 2 | Viết blueprint nâng cao | `design/chNN-nang-cao.md`, CHỜ DUYỆT | Claude |
| 5 | 4 | Kiểm đáp án, nhiễu, dung sai bằng script nháp | bảng kết quả theo câu | Claude |
| 6 | 5 | Rà soát | "Kết quả rà soát" | Claude |
| 7 | 6 | Sửa; thay câu, đổi dữ liệu, đổi đáp án thì **chờ bạn** | "Lịch sử sửa" | Claude, bạn |
| 8 | 7 | **Duyệt** | "ĐÃ DUYỆT" | **Bạn** |
| 9–11 | 8–10 | Như bước 8–10 của 06 | câu ghi tiếp vào `web/data/chNN.js`, script gộp vào `check-chNN.js` | Claude, bạn |

## 3. Blueprint `design/chNN-nang-cao.md`
Mẫu: [design/_mau-nang-cao.md](../design/_mau-nang-cao.md), 11 mục (0–10): nguồn và mức tin cậy · vì sao quiz còn dễ · mục tiêu bổ sung · phân bố · danh sách câu · ngân hàng nhiễu mới · kiểm đáp án · cách hiển thị · cần bạn quyết định · lịch sử sửa · kết quả rà soát.

ID câu và tự luận **nối tiếp** số cuối của `chNN.md`; câu ghi vào **cùng** `web/data/chNN.js`.

## 4. Quy tắc riêng cho câu nâng cao
1. **Dữ liệu mới cho mọi câu**, không có trong slide **và không có trong `chNN.md`**. Đổi tên thuộc tính hay nhân các số với một hằng không tính là dữ liệu mới.
2. **Không lộ đáp án giữa các câu.** Tự luận dùng dữ liệu riêng; một tập dữ liệu dùng cho tối đa 3 câu trắc nghiệm.
3. **Mức gán theo việc sinh viên phải làm.** Nội dung ngoài slide không xếp mức 1–2.
4. **Đề nêu đủ quy tắc để chỉ có một đáp án.** Thử tìm cách hiểu thứ hai của đề; nếu nó cho đáp án khác thì sửa đề.
5. **Giảm đoán bừa:** ô chữ dùng ít nhất 3 mã; câu multi có ít nhất một nhiễu phá được mẹo làm nhanh. Trước khi coi một cách làm nhanh là "mẹo", kiểm xem nó có phải tiêu chí đúng không.
6. **Câu cloze ghi đủ `choices` ngay trong blueprint**, không đưa vào một đáp án khác cũng đúng (vd hai công thức tương đương đại số).
7. **Tự luận có thang điểm:** điểm từng ý, lời giải mẫu, cột "Cũng chấp nhận" (công thức tương đương, làm tròn khác, cây khác khi hòa gain), và sai lầm hay gặp kèm con số sai.
8. **Nội dung vượt slide** ghi nhãn "mở rộng ngoài slide" trong `explanation` và đưa vào "Cần bạn quyết định".
9. **Ghi nguồn** trong `explanation`: "theo dạng đề X năm Y" hoặc "do Claude soạn".
10. *(thêm cho môn này)* **Đổi quy ước của nguồn về quy ước ở [06](06-quy-trinh-thiet-ke-bai-tap.md) mục 7.** Trường khác hay dùng ký hiệu khác (θ thay w, λ/2, chia n, nhãn 0/1, ma trận nhầm lẫn chuyển vị). Chép công thức mà không đổi là nguồn sai phổ biến nhất.

## 5. Dạng câu mức 4 hợp với môn này
- **Tìm lỗi thí nghiệm:** quy trình rò rỉ dữ liệu (chuẩn hóa hoặc chọn thuộc tính trước khi chia CV), chọn siêu tham số trên tập kiểm tra, báo accuracy khi lớp lệch.
- **Sửa bài giải:** cho lời giải nhiều bước có một bước sai, hỏi bước nào và hậu quả.
- **Đổi một thứ, đoán kết quả:** thêm một điểm ngoại lai, bỏ một điểm không phải support vector, nhân một thuộc tính với 10, tăng λ, tăng K.
- **Phản ví dụ:** dựng tập nhỏ mà K-means dừng ở nghiệm xấu, gain chọn thuộc tính vô ích, luật confidence cao mà lift < 1.
- **Cùng dữ liệu, hai phương pháp:** single và complete, OLS và Ridge, K-means và EM.

## 6. Lỗi đã gặp ở môn trước (để tránh lặp lại)
| Lỗi | Cách tránh |
|---|---|
| Hai đáp án đều bảo vệ được vì đề không nêu quy tắc tính | Quy tắc 4 |
| Trùng định nghĩa, ví dụ và nhiễu với câu cũ | Quy tắc 1; đọc câu thật trước khi viết |
| Một ví dụ dùng ở 4 câu, đáp án trắc nghiệm chép thẳng sang tự luận | Quy tắc 2 |
| Câu ngoài slide xếp mức 2 | Quy tắc 3 |
| Bảng chỉ có hai mã | Quy tắc 5 |
| Blueprint ghi "2 đúng, 2 sai" mà chưa viết phương án | Quy tắc 6 |
| Tự luận chỉ có một lời giải mẫu | Quy tắc 7 |
| Tưởng một cách làm nhanh là mẹo, hóa ra là tiêu chí đúng | Quy tắc 5 |

Gặp lỗi mới ở môn này thì thêm dòng, kèm ID câu.

## 7. Tìm và lưu nguồn bài tập
### 7.1 Tìm ở đâu
Ưu tiên nguồn **có lời giải**, theo thứ tự (gợi ý, **chưa kiểm** còn truy cập được hay không):
1. Đề cũ IT3190 và bài tập trên lớp, do bạn cung cấp. Ghi rõ nếu không có.
2. Đề thi có lời giải của khóa học máy ở trường khác: Stanford CS229, CMU 10-601/10-701, MIT 6.036/6.867, Berkeley CS189, Cornell CS4780. Khai phá dữ liệu: Stanford CS246, UIUC CS412.
3. Đề tuyển sinh có đáp án: GATE DA (Data Science and AI), GATE CS phần liên quan.
4. Bài tập trong sách mà slide trích dẫn: Mitchell 1997 (cây), Tan–Steinbach–Kumar (luật kết hợp, phân cụm). Chỉ ghi số bài; lời giải cộng đồng phải kiểm lại.

### 7.2 Tải hay chỉ ghi link
- **Tải về** đề và lời giải có dạng bài trong slide, và trang dễ bị gỡ. **Chỉ ghi link** cho bài giảng, sách, trang có bản quyền chặt hoặc phải đăng nhập.
- **Quyền tải:** mỗi đợt tìm nguồn, hỏi bạn một lần kèm danh sách file, rồi tải trong đợt đó.

### 7.3 Lưu và kiểm file
- Mỗi đợt một thư mục `refs/<tên-đợt>/` (vd `refs/ch04-nang-cao/`). Không đặt script trong đó; không chạy bất cứ file nào tải về.
- Tên file: `<trường>-<mã môn>-<năm>-<loại>.pdf` (vd `cmu-10601-2018-midterm-sol.pdf`).
- Kiểm từng file: đúng loại, có nội dung thật (xóa trang đăng nhập, trang lỗi tải nhầm), trích được chữ không, công thức có phải xem ảnh không.
- `README.md` của thư mục có bảng: file · link gốc · có lời giải · trích được chữ · nội dung liên quan · **quy ước khác slide** · đã dùng cho câu nào. Thêm mục "Không tải được" kèm lý do. Ghi lưu ý bản quyền: chỉ tham khảo dạng đề, câu trong web viết lại với dữ liệu mới.

### 7.4 Lưu ý
- Nguồn chưa đọc được thì ghi là chưa đọc, không đoán nội dung.
- Dạng bài thuộc bài khác thì chuyển cho bài đó (vd AdaBoost thuộc Bài 13.1, không nhét vào Bài 4).
