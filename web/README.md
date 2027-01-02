# Web ôn thi IT3190 – Nhập môn học máy và khai phá dữ liệu

> **Trạng thái:** khung web và engine chạy được, đã có dữ liệu cả **14 bài** và **9 bộ đề cũ** (392 câu, khoảng 175 câu khác nhau). Nội dung chỉ thêm sau khi blueprint của bài được duyệt ([AGENTS.md](../AGENTS.md)).

## Chạy thử
Không cần cài đặt hay build: mở `web/index.html`, hoặc chạy server cục bộ từ thư mục gốc rồi mở <http://localhost:5173>:
```bash
python -m http.server 5173 --directory web
```
Giao diện dùng [Tabler](https://tabler.io) 1.8.5 (MIT), lưu sẵn trong `web/vendor/tabler/`. Prism.js và font Be Vietnam Pro lấy từ CDN; không có mạng thì web vẫn chạy, chỉ mất tô màu code và dùng font của máy.

## Chức năng
- Kiến thức theo bài, kèm "Lỗi hay nhầm"; quiz lọc theo bài, mức độ, loại câu, nguồn.
- 4 mức độ; luyện tập (đáp án ngay) hoặc kiểm tra (chấm cuối bài); thi thử 40 câu; ôn câu sai; đánh dấu; thống kê; giữ nhiều bài làm dở.
- **Đề cũ:** làm trọn từng đề theo thứ tự gốc. **Trộn đề:** chọn nguồn, bài, số câu từng mức, khử câu trùng; xuất PDF, Markdown, JSON.
- **Công thức:** 91 mục theo bài, tìm kiếm, lọc mục nên thuộc (★), in A4 hai cột; khi luyện tập mở được ngay cạnh câu hỏi, khi kiểm tra và thi thử thì ẩn.
- Tiến độ trong `localStorage`; sáng/tối; phím tắt `1`–`9`, `Enter`, `B`.

## Cấu trúc
```
web/
  index.html
  css/style.css        phần bổ sung cho Tabler
  css/orbit.css        bảng màu Orbit phủ lên Tabler
  vendor/              Tabler, token Orbit, icon Phosphor; bản gốc, không sửa
  js/util.js           mini-markdown, tiện ích
  js/store.js          lưu tiến độ
  js/quiz-engine.js    chấm điểm, so khớp ô bảng, phiên làm bài
  js/renderers.js      hiển thị 6 loại câu
  js/exporter.js       in và xuất đề
  js/cheatsheet.js     trang Công thức và bảng mở cạnh câu hỏi
  js/app.js            router và màn hình
  data/_registry.js    sổ đăng ký dữ liệu
  data/_figures.js     ảnh và bảng dùng chung
  data/chNN.js         dữ liệu từng bài (đủ 14 bài)
  data/cheatsheet.js   công thức 14 bài và k-NN
  data/exams/*.js      đề cũ, sinh từ quiz-json/, không sửa tay
  tools/validate.js    kiểm schema và engine
  tools/build-exams.js   sinh data/exams từ quiz-json
  tools/check-exams.js   kiểm đề cũ
  tools/ml.js          hàm tính dùng chung cho script kiểm
  tools/check-cheatsheet.js  kiểm công thức và ví dụ
  tools/check-slides.js  kiểm số liệu trên slide
  tools/check-ch01.js  kiểm đáp án Bài 1
  tools/check-ch02.js  kiểm đáp án Bài 2
  tools/check-ch03.js  kiểm đáp án Bài 3
  tools/check-ch04.js  kiểm đáp án Bài 4
  tools/check-ch05.js  kiểm đáp án Bài 5
  tools/check-ch06.js  kiểm đáp án Bài 6
  tools/check-ch07.js  kiểm đáp án Bài 7
  tools/check-ch08.js  kiểm đáp án Bài 8-9
  tools/check-ch10.js  kiểm đáp án Bài 10
  tools/check-ch10-1.js  kiểm đáp án Bài 10.1
  tools/check-ch11.js  kiểm đáp án Bài 11
  tools/check-ch12.js  kiểm đáp án Bài 12
  tools/check-ch13.js  kiểm đáp án Bài 13
  tools/check-ch13-1.js  kiểm đáp án Bài 13.1
  tools/_mau-check.js  mẫu script kiểm đáp án của một bài
```

## Thêm một bài
Tạo `data/chNN.js`, rồi thêm `<script src="data/chNN.js"></script>` vào `index.html` ở chỗ đã ghi chú.

```js
DATA.add({
  id: 8, label: '8-9', title: 'Phân cụm',          // label chỉ cần khi khác id
  notes: [{ title: '...', body: 'Văn bản', pitfalls: ['...'] }],
  questions: [ /* các câu */ ]
});
```
Trường chung của câu: `id`, `type`, `level` (1–4), `tags`, `stem`, `code` và `lang` (tùy chọn, mặc định `python`), `explanation`, `ref`.

```js
// single / multi (multi thêm partial: true để chấm từng phần)
{ id: 'ch08-q01', type: 'single', level: 1, stem: '...',
  options: [{ id: 'a', text: '...', why: '...' }, { id: 'b', text: '...', why: '...' }],
  answer: ['a'], explanation: '...', ref: 'Bài 8-9 tr.17' }

// table: khóa "hàng|cột" (từ 0). Ô không có trong answer lấy chữ ở given.
{ id: 'ch08-q02', type: 'table', level: 3, stem: '...', corner: 'Điểm',
  rows: ['P1', 'P2'], cols: ['d(P, c_{1})', 'Cụm'],
  mode: 'num', tol: 0.01,                          // cho cả bảng
  modes: { '0|1': 'text', '1|1': 'text' },         // ghi đè từng ô; tols tương tự
  answer: { '0|0': 1.41, '0|1': 'C1', '1|0': 2, '1|1': 'C2' },
  explanation: '...', ref: '...' }

// cloze: lỗ {{b1}} trong code; choices là chữ thuần
{ id: 'ch08-q03', type: 'cloze', level: 3, stem: '...', code: 'km = KMeans({{b1}}=3)',
  blanks: [{ id: 'b1', choices: ['n_clusters', 'k'], answer: 'n_clusters' }], explanation: '...', ref: '...' }

// order
{ id: 'ch08-q04', type: 'order', level: 2, stem: '...', items: [{ id: 'x', text: '...' }, { id: 'y', text: '...' }],
  answerOrder: ['y', 'x'], explanation: '...', ref: '...' }

// scenario: parts là các câu trên, không cần id, level; tự luận thêm essay: true
{ id: 'ch08-tl1', type: 'scenario', essay: true, level: 4, stem: '...', parts: [ /* ... */ ], explanation: '...', ref: '...' }
```

## Thêm hoặc sửa đề cũ
Sửa file trong `quiz-json/`, chạy `node web/tools/build-exams.js`; đề mới thì thêm `<script>` vào `index.html`. Script tự đổi LaTeX sang `x_{i}`, suy ra bài từ `tags` và gán `dedupKey` cho câu trùng. Đáp án giữ thứ tự của đề gốc (`fixedOrder`) vì lời giải gọi đáp án bằng chữ cái. Câu kNN xếp vào Bài 7 và gắn nhãn "Ngoài slide" vì không có slide riêng.

### Ô bảng
| `mode` | So khớp | Nhận |
|---|---|---|
| `set` (mặc định) | tập hợp, không kể thứ tự và hoa/thường | `{Milk, Bread}`, `bread milk`; tập rỗng `∅`, `{}` |
| `text` | chữ, không kể hoa/thường | mã ngắn |
| `num` | \|trả lời − đáp án\| ≤ `tol` (bắt buộc có `tol`) | `0.25`, `0,25`, `1/4`, `25%`, `-1e-3`; không nhận dấu ngăn hàng nghìn |

### Định dạng chữ
`` `code` ``, `**đậm**`, `x_{i}`, `w^{(t+1)}`, khối ` ```python `, khối trơn ` ``` ` (vết chạy, ma trận), bảng Markdown `| a | b |`, khối ` ```math ` (công thức riêng dòng, vẫn nhận `_{}` và `^{}`).

## Kiểm tra
```bash
node web/tools/validate.js
node web/tools/check-slides.js
node web/tools/check-exams.js
node web/tools/_mau-check.js
node web/tools/check-ch01.js
node web/tools/check-ch02.js
node web/tools/check-ch03.js
node web/tools/check-ch04.js
node web/tools/check-ch05.js
node web/tools/check-ch06.js
node web/tools/check-ch07.js
node web/tools/check-ch08.js
node web/tools/check-ch10.js
node web/tools/check-ch10-1.js
node web/tools/check-ch11.js
node web/tools/check-ch12.js
node web/tools/check-ch13.js
node web/tools/check-ch13-1.js
```
