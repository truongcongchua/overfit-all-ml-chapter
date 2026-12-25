# Web ôn thi IT3190 – Nhập môn học máy và khai phá dữ liệu

Đọc [CLAUDE.md](CLAUDE.md) trước: các quy tắc bắt buộc ở đó áp dụng cho mọi agent. File này ghi quy trình chi tiết.

## Quy trình ra đề (từ đầu đến cuối)
Áp dụng cho cả blueprint một bài (`design/chNN.md`) và đề nâng cao (`design/chNN-nang-cao.md`). Không bỏ giai đoạn nào; giai đoạn không áp dụng thì ghi lý do trong blueprint.

| # | Giai đoạn | Blueprint một bài | Đề nâng cao | Đầu ra | Ai |
|---|---|---|---|---|---|
| 1 | Thu thập đầu vào | Đọc **toàn bộ** slide, cả chữ và ảnh ([06](docs/06-quy-trinh-thiet-ke-bai-tap.md) mục 2); đối chiếu [08](docs/08-loi-slide.md) | Tìm nguồn, tải file dùng lâu dài vào `refs/<tên>/`, ghi mức tin cậy ([07](docs/07-quy-trinh-de-nang-cao.md) mục 7) | ghi chú slide, lỗi slide mới; `refs/…/README.md` nếu tải file | Claude |
| 2 | Viết blueprint | [06](docs/06-quy-trinh-thiet-ke-bai-tap.md) mục 3, mẫu [design/_mau-blueprint.md](design/_mau-blueprint.md) | [07](docs/07-quy-trinh-de-nang-cao.md) mục 3–4, mẫu [design/_mau-nang-cao.md](design/_mau-nang-cao.md); đọc cả nội dung câu đã có | blueprint, trạng thái **CHỜ DUYỆT** | Claude |
| 3 | Đo độ phủ | `design/chNN-coverage.md`, mẫu [design/_mau-coverage.md](design/_mau-coverage.md) | **Bắt buộc** `coverage-audit` với nguồn mới, thêm dòng vào `design/nguon-ngoai-coverage.md`; làm ngay sau giai đoạn 1, **trước** khi viết | file độ phủ | Claude |
| 4 | Kiểm đáp án bằng script nháp | mọi đáp án tính toán, mọi phương án nhiễu **và dung sai** ([06](docs/06-quy-trinh-thiet-ke-bai-tap.md) mục 6) | như cột bên | mục "Kiểm đáp án" của blueprint | Claude |
| 5 | **Rà soát** | mục "Rà soát đề…" bên dưới | như cột bên | mục "Kết quả rà soát" (nặng / vừa / nhẹ) | Claude |
| 6 | Sửa sau rà soát | theo quy tắc sửa ở bước 5 bên dưới | như cột bên | mục "Lịch sử sửa"; chạy lại giai đoạn 4 cho câu đã sửa | Claude, bạn |
| 7 | **Duyệt** | các điểm ở mục "Cần bạn quyết định" | như cột bên | trạng thái **ĐÃ DUYỆT** | **Bạn** |
| 8 | Viết nội dung | `web/data/chNN.js`, thêm `<script>` vào `web/index.html` | ghi tiếp vào cùng `web/data/chNN.js` | file dữ liệu | Claude |
| 9 | Kiểm trước khi báo xong | script nháp gộp vào `web/tools/check-chNN.js`; chạy các lệnh ở CLAUDE.md | như cột bên | script và validator pass; đã dựng thử mọi câu trên web | Claude |
| 10 | Commit, push | mục "Git" bên dưới | như cột bên | | **Bạn** quyết |

**Không làm giai đoạn 8 khi blueprint chưa ĐÃ DUYỆT. Không trình duyệt (giai đoạn 7) khi chưa có mục "Kết quả rà soát".**

## Rà soát đề của một bài bằng Claude Education Skills Library
Giai đoạn 5–6: làm sau khi blueprint đã đủ câu và đã chạy script kiểm, **trước khi** trình duyệt. Trong Claude Code, gọi skill qua công cụ Skill với tên `education-agent-skills:<tên>`; `args` ghi file cần soát, môn IT3190, đối tượng sinh viên đại học, trả lời tiếng Việt. Agent khác không có skill thì làm theo cùng các tiêu chí dưới đây.

| Việc | Skill | Dùng khi |
|---|---|---|
| Soát độ hiệu lực của bộ câu | `assessment-validity-checker` | Luôn làm cho mọi blueprint |
| Đối chiếu nguồn bài tập ngoài hoặc slide với blueprint | `coverage-audit` | **Bắt buộc** khi có nguồn mới trong `refs/` hoặc làm đề nâng cao; tùy chọn khi chỉ muốn biết dạng bài nào còn thiếu |
| Phương án nhiễu cho câu chọn | `hinge-question-designer`, `erroneous-example-designer` | Phương án nhiễu yếu, đoán bừa dễ đúng |
| Thang điểm tự luận | `criterion-referenced-rubric-generator` | Tự luận mới chỉ có lời giải mẫu |
| Lời giải từng bước | `worked-example-fading-designer` | Tự luận dài, nhiều bước (vd backprop, EM, AdaBoost) |
| Câu scenario dài | `cognitive-load-analyser` | Đề dài, nhiều ký hiệu, bảng số lớn |

**Quy trình**
1. Đọc blueprint, `design/chNN-coverage.md` và `web/data/chNN.js` (nếu đã có câu). Với đề nâng cao, đọc thêm `design/chNN.md`. Nếu dạng bài giáp bài khác (Bài 3 và 13, Bài 4 và 13.1, Bài 8-9 và 10.1) thì đọc cả blueprint bài đó. Kiểm "trùng câu cũ" phải so với câu đã viết thật, không chỉ với blueprint.
2. Chạy `assessment-validity-checker`. Với từng câu, kiểm các lỗi sau, mỗi lỗi kèm ID câu và cách sửa:
   - **Đáp án mơ hồ:** có hai đáp án đều bảo vệ được. Ở môn này thường do đề thiếu quy ước: cơ số log, chia n hay n−1, khoảng cách nào, hòa thì chọn gì, thứ tự duyệt mẫu, có phạt w₀ không, "một vòng lặp" gồm những bước nào.
   - **Sai số nuốt lỗi:** `tol` rộng đến mức kết quả của một hiểu sai cũng được chấm đúng, hoặc hẹp đến mức người làm tròn hợp lý bị chấm sai.
   - **Trùng câu cũ:** cùng định nghĩa, cùng tập dữ liệu, cùng phương án nhiễu với câu đã có.
   - **Lộ đáp án:** đáp án câu này nằm sẵn trong đề hoặc phương án của câu khác, nhất là giữa trắc nghiệm và tự luận.
   - **Sai mức Bloom:** câu dạy nội dung ngoài slide mà xếp mức 1–2; câu tính nhiều bước nhưng chỉ bấm máy mà xếp mức 4.
   - **Đoán bừa dễ đúng:** ô `table` chỉ có hai mã (vd cụm C1/C2); câu multi mà một mẹo đơn giản cũng làm đúng; đáp án số nhìn là loại được (xác suất > 1).
   - **Tính tay quá tải:** nhiều phép tính lặp lại mà không đo thêm kỹ năng nào.
   - **Thiếu chi tiết:** cloze chưa có `choices`; scenario mới ghi "2 đúng, 2 sai" mà chưa có phương án.
   - **Tự luận thiếu thang điểm** và thiếu danh sách các đáp án khác cũng được chấp nhận.
   - **Khẳng định quá mức:** "luôn", "tối ưu", "tốt hơn" không kèm điều kiện (vd K-means hội tụ về cực tiểu **địa phương**; boosting không phải lúc nào cũng giảm overfitting).
   - **Chấm điểm:** câu multi có cần `partial` không (xem `web/js/quiz-engine.js`).
3. Chạy `coverage-audit` khi bảng trên ghi "bắt buộc". Mỗi dạng bài của nguồn ngoài là một dòng, phân loại trực tiếp / một phần / gián tiếp / không, kèm cột "Phạm vi". Lưu ở [design/nguon-ngoai-coverage.md](design/nguon-ngoai-coverage.md). Chỉ đề xuất bổ sung dạng **trong slide**; dạng ngoài slide (vd VC dimension, PCA chi tiết, HMM, CNN, FP-growth) thì ghi lại rồi bỏ.
4. Ghi mục **"Kết quả rà soát"** vào blueprint, mỗi lỗi kèm ID câu, lý do và cách sửa đề xuất:
   - **Nặng:** đáp án sai hoặc mơ hồ, sai số nuốt lỗi, lộ đáp án, trùng câu cũ.
   - **Vừa:** sai mức Bloom, đoán bừa dễ đúng, nhiễu yếu, tính tay quá tải, tự luận thiếu thang điểm.
   - **Nhẹ:** lời văn, ký hiệu, trình bày, thiếu `ref`.
   Báo bảng này cho bạn kể cả khi không có lỗi.
5. Quy tắc sửa:
   - **Claude tự sửa** khi chỉ đổi lời văn, phương án nhiễu, mức Bloom, thang điểm, `tol`, hoặc thêm quy ước còn thiếu mà đáp án đúng giữ nguyên.
   - **Chờ bạn đồng ý** nếu phải thay câu, đổi tập dữ liệu của đề, đổi dạng câu, đổi đáp án đúng, hay bỏ câu. Trong lúc chờ, có thể ghi cách sửa đề xuất (đã chạy script) vào "Kết quả rà soát", nhưng chưa thay trong danh sách câu.
   - Mọi câu sửa phải chạy lại script kiểm trước khi ghi vào blueprint, rồi soát lại riêng các câu đó theo bước 2.
   - Ghi mục "Lịch sử sửa": bản mấy, lỗi gì, sửa thế nào, ai đồng ý. Giữ trạng thái **CHỜ DUYỆT**; không đụng `web/data/chNN.js`.

**Lưu ý**
- Skill là khung kiểm, không phải trọng tài. Mỗi nhận xét phải tự kiểm lại trên đề cụ thể.
- Lời giải của nguồn ngoài có thể sai hoặc dùng quy ước khác slide. Đáp án lấy từ đó vẫn phải chạy script kiểm và ghi nguồn trong `explanation`.

## Git
- **Chỉ commit và push khi bạn đồng ý**, push thẳng lên nhánh chính (`main`).
- **Conventional Commits (tiếng Anh):** `<type>(<scope>): <mô tả>` (`feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`; scope `web`, `data`, `design`, `docs`, `tools`, `refs`).
- **Chia commit nhỏ theo từng việc** (blueprint, độ phủ, nội dung, script kiểm, tài liệu…); chỉ stage đúng file liên quan.
- Chạy `node web/tools/validate.js` và script kiểm của bài trước khi commit file dữ liệu.

## Quy ước
- **Số bài và tên file:** `id` là số của file slide; file dùng `chNN`, slide phụ thêm hậu tố `-1`: Bài 4 → id `4`, `ch04`; Bài 8-9 → id `8`, `ch08`, `label: '8-9'`; Bài 10.1 → id `10.1`, `ch10-1`; Bài 13.1 → id `13.1`, `ch13-1`. ID câu: `ch04-q01`, tự luận `ch04-tl1`, `ch10-1-q01`.
- **Ký hiệu và quy ước tính:** [docs/06](docs/06-quy-trinh-thiet-ke-bai-tap.md) mục 7.
- Dữ liệu là script thường gọi `DATA.add({...})` (để chạy được bằng `file://`); file mới phải thêm `<script>` vào `web/index.html`.
- Câu hỏi và nội dung do AI soạn: ghi rõ chỗ nào là suy luận, không phải thông tin chính thức của môn học.
