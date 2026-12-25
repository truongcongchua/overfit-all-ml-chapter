/* Bài 2 – Thu thập và tiền xử lý dữ liệu. Blueprint: design/ch02.md, design/ch02-nang-cao.md · Kiểm đáp án: node web/tools/check-ch02.js
   Câu hỏi do AI soạn từ slide L2; ref ghi số trang PDF. q20–q26, tl2, tl3 là phần nâng cao. */
DATA.add({
  id: 2, title: 'Thu thập và tiền xử lý dữ liệu',
  summary: 'Lấy mẫu, thu thập, bốn tính chất của dữ liệu, giá trị thiếu, one-hot, chuẩn hóa, giảm dữ liệu, tf-idf.',
  notes: [
    { title: '1. Từ bài toán tới dữ liệu số',
      body: `Hầu hết mô hình học máy chỉ nhận **số**: vectơ, ma trận. Dữ liệu ngoài đời là văn bản, ảnh, bảng thiếu ô. Tiền xử lý là đoạn đường nối hai đầu đó.

\`\`\`
bài toán ─ thu thập ─▶ mẫu thô ─ tiền xử lý ─▶ dữ liệu số ─▶ mô hình
\`\`\`
**Hai giai đoạn (tr.7, 16):**
• **Thu thập:** vào là bài toán cần giải, ra là các mẫu dữ liệu.
• **Tiền xử lý:** vào là mẫu thô, ra là dữ liệu số cho mô hình. Gồm ba nhóm việc: làm sạch, tích hợp, biến đổi.

**Công sức (tr.4):** thu thập 19%, làm sạch và tổ chức 60% thời gian của người làm dữ liệu.

Tóm tắt: mô hình tốt đến đâu cũng bị giới hạn bởi dữ liệu đưa vào.`,
      pitfalls: ['Coi tiền xử lý là việc phụ làm cho nhanh. Đây là phần tốn công nhất.'] },
    { title: '2. Lấy mẫu và cách thu thập',
      body: `Nếm một thìa là biết nồi súp, với điều kiện đã **khuấy đều**. Lấy mẫu cũng vậy: mẫu nhỏ vẫn đủ nếu nó đại diện cho cả miền.

**Hai yêu cầu (tr.9):**
• **Đa dạng (variety):** phủ mọi bối cảnh của miền.
• **Không lệch (bias):** không nghiêng về một phần nhỏ của miền.

**Ba cách thu thập (tr.11):**
• **Khảo sát cộng đồng** (crowd-sourcing): hỏi người dùng.
• **Ghi nhật ký** (logging): hệ thống của mình lưu lại hành vi người dùng.
• **Cào dữ liệu** (scraping): tải trang web, trích và lọc nội dung.

**Ví dụ (tr.13–14):** cào báo để phân loại văn bản: RSS → từng bài (item) → nội dung kèm nhãn chuyên mục.

Tóm tắt: hỏi “mẫu lấy từ đâu” trước khi hỏi “mẫu to bao nhiêu”.`,
      pitfalls: ['Mẫu to thì hết lệch. Lấy thêm từ cùng một nguồn lệch thì vẫn lệch y như cũ.',
        'Slide tr.11, 12 viết “Scrapping”; từ đúng là **scraping**.'] },
    { title: '3. Bốn tính chất của dữ liệu tốt',
      body: `Bốn câu hỏi để soi một bộ dữ liệu thô (tr.17):

• **Đầy đủ** (completeness): mẫu có đủ giá trị ở các thuộc tính cần thiết không?
• **Trung thực** (integrity): giá trị có đúng với thực tế không?
• **Đồng nhất** (homogeneity): cùng một thứ có được ghi cùng một cách, cùng đơn vị không?
• **Cấu trúc** (structures): dữ liệu có theo một lược đồ rõ ràng không?

**Ví dụ (tr.17):** ai cũng sinh ngày 1/1 → không trung thực. Chỗ ghi hạng 1, 2, 3, chỗ ghi A, B, C → không đồng nhất.

Lỗi ở ví dụ sinh nhật là nhiễu **có hệ thống**: mọi giá trị đều hợp lệ khi nhìn riêng, chỉ lộ ra khi nhìn cả cột.

Tóm tắt: thiếu, sai, lệch cách ghi, thiếu lược đồ là bốn bệnh khác nhau, chữa khác nhau.`,
      pitfalls: ['Tưởng dữ liệu sai thì luôn trông lạ. 1/1 là ngày hoàn toàn hợp lệ.',
        'Ngoại lai không phải lúc nào cũng là lỗi. Slide tr.19 nói loại mẫu khác biệt, nhưng Bài 11 tr.16 nhắc ngoại lai khác nhiễu và có khi rất đáng quan tâm.'] },
    { title: '4. Giá trị thiếu',
      body: `Có hai hướng: **bỏ** mẫu thiếu, hoặc **điền** giá trị. Năm cách điền (tr.20):

1) Điền tay.
2) Dùng một hằng số chung.
3) Dùng trung bình của thuộc tính.
4) Dùng trung bình của các mẫu **cùng lớp**.
5) Dùng giá trị có khả năng nhất (hồi quy, suy luận Bayes).

**Ví dụ:** cột có 4, 6, ? (lớp X) và 10, 14 (lớp Y).
\`\`\`math
Trung bình chung: (4 + 6 + 10 + 14) / 4 = 8.5
Trung bình lớp X: (4 + 6) / 2 = 5
\`\`\`
Điền trung bình giữ nguyên trung bình cột nhưng làm phương sai **nhỏ đi**, vì mọi ô điền đều nằm đúng giữa.

Tóm tắt: chia cho số ô **biết được**, không chia cho tổng số ô.`,
      pitfalls: ['Bỏ mọi mẫu thiếu có thể xóa sạch dữ liệu: ở bảng tr.20 cả 5 mẫu đều có ô thiếu.',
        'Điền theo trung bình lớp cần biết nhãn. Mẫu mới chưa có nhãn nên không dùng được cách này.'] },
    { title: '5. One-hot và rời rạc hóa',
      body: `**One-hot:** thuộc tính định danh có k giá trị thì thành k cột 0/1, đúng một cột bằng 1.
\`\`\`
Đỏ   -> 1 0 0
Xanh -> 0 1 0
Vàng -> 0 0 1
\`\`\`
Vì sao không mã 1, 2, 3? Vì khi đó mô hình tưởng Vàng “lớn hơn” Đỏ và cách Đỏ xa hơn Xanh. Với one-hot, hai giá trị khác nhau bất kỳ luôn cách nhau √2.

**Rời rạc hóa** (discretization): gộp giá trị số thành khoảng. Hai cách hay dùng:
• **Đều độ rộng:** các khoảng dài bằng nhau.
• **Đều số lượng:** các khoảng chứa số mẫu bằng nhau.

Tóm tắt: con số chỉ có nghĩa khi hiệu và thứ tự của nó có nghĩa.`,
      pitfalls: ['Gặp giá trị lạ ở dữ liệu mới thì thêm cột: mô hình đã học với số cột cố định. Thường để cả nhóm cột bằng 0.'] },
    { title: '6. Chuẩn hóa',
      body: `Thu nhập tính bằng nghìn, tuổi tính bằng chục. Tính khoảng cách thẳng thì thu nhập át hết tuổi. **Chuẩn hóa** đưa các thuộc tính về cùng thang.
\`\`\`math
min-max:  x' = (x − min) / (max − min)
z-score:  x' = (x − x̄) / s
\`\`\`
**Ví dụ:** cột 2, 4, 9 có min 2, max 9. Giá trị 4 thành (4 − 2)/7 = 0.286.

**Với dữ liệu mới:** dùng lại min, max, x̄, s của **tập học**. Kết quả có thể ra ngoài [0, 1]; điều đó bình thường.

Slide tr.25 cho công thức z-score nhưng không nói s tính thế nào; tính lại bảng số ở đó thì khớp với s chia **n − 1**. Công thức min-max là quy ước của web, slide không ghi.

Tóm tắt: thống kê học từ tập học, áp dụng cho mọi nơi khác.`,
      pitfalls: ['Tính lại min, max trên dữ liệu mới: cùng một giá trị gốc sẽ thành hai số khác nhau.',
        'Thuộc tính có mọi giá trị bằng nhau thì mẫu số bằng 0. Bỏ thuộc tính đó, nó không mang thông tin.',
        'Một ngoại lai rất lớn ép mọi giá trị khác về sát 0 khi dùng min-max.'] },
    { title: '7. Giảm dữ liệu và mức ngữ nghĩa',
      body: `**Ba chiến lược (tr.26):**
• **Chọn thuộc tính** (feature selection): bỏ cột thừa, các cột còn lại giữ nguyên ý nghĩa.
• **Giảm chiều** (dimensionality reduction): PCA, ICA biến dữ liệu sang không gian ít chiều hơn; cột mới là **tổ hợp** của cột cũ.
• **Trừu tượng hóa** (abstraction): thay giá trị thô bằng khái niệm, ví dụ 8.7 điểm thành “Giỏi”.

**Mức ngữ nghĩa (tr.24):** với ảnh, thấp nhất là điểm ảnh, cao hơn là đối tượng (mèo, xe), cao nữa là quan hệ (“mèo không ở trên xe”).

Chọn mức vừa đủ cho bài toán: chatbot cần mức cao hơn phân loại văn bản.

Tóm tắt: giảm kích thước nhưng phải giữ phần cốt lõi.`,
      pitfalls: ['PCA là chọn bớt cột. PCA tạo ra cột **mới**, thường không cột gốc nào còn nguyên.'] },
    { title: '8. Biến văn bản thành vectơ tf-idf',
      body: `**Các bước (tr.29–30):** tách từ → lập từ điển (lọc từ dừng) → mỗi văn bản thành một vectơ, mỗi từ trong từ điển là một chiều.
\`\`\`math
tf(t, d) = số lần từ t xuất hiện trong văn bản d
df(t) = số văn bản có chứa t
idf(t) = log₂(N / df(t))
tf-idf(t, d) = tf(t, d) · idf(t)
\`\`\`
**Trực giác:** từ có ở mọi văn bản không giúp phân biệt văn bản nào, nên idf = log₂ 1 = 0. Từ hiếm thì idf lớn.

**Ví dụ:** N = 8, từ “lãi” có ở 2 văn bản, xuất hiện 3 lần trong d.
\`\`\`math
tf-idf = 3 · log₂(8/2) = 3 · 2 = 6
\`\`\`
Slide dùng tf-idf nhưng không cho công thức; công thức trên là quy ước của web, thư viện có thể dùng bản khác.

Tóm tắt: tf đếm trong **một** văn bản, df đếm **số văn bản**.`,
      pitfalls: ['df là tổng số lần xuất hiện. Từ có 5 lần trong một văn bản thì df vẫn là 1.',
        'Thêm văn bản thì N và df cùng đổi, phải tính lại idf của mọi từ.'] }
  ],
  questions: [
    { id: 'ch02-q01', type: 'single', level: 1, tags: ['thu-thap'],
      stem: 'Theo sơ đồ vào – ra của slide, **đầu ra** của giai đoạn tiền xử lý là gì?',
      options: [
        { id: 'a', text: 'Dữ liệu số để đưa vào mô hình', why: 'Tr.16: vào là mẫu thô, ra là dữ liệu số cho mô hình AI/ML.' },
        { id: 'b', text: 'Các mẫu dữ liệu thô: văn bản, ảnh, âm thanh', why: 'Đây là đầu **vào** của tiền xử lý, và là đầu ra của thu thập.' },
        { id: 'c', text: 'Mô hình đã học xong các tham số', why: 'Đó là kết quả của bước học, đứng sau tiền xử lý.' },
        { id: 'd', text: 'Phát biểu của bài toán cần giải', why: 'Đó là đầu vào của giai đoạn thu thập (tr.7).' }
      ], answer: ['a'],
      explanation: 'Thu thập: bài toán → mẫu thô. Tiền xử lý: mẫu thô → dữ liệu số (vectơ, ma trận).', ref: 'Bài 2 tr.7, 16' },

    { id: 'ch02-q02', type: 'table', level: 2, tags: ['thu-thap', 'gia-tri-thieu'],
      stem: 'Mỗi tình huống vi phạm rõ nhất tính chất nào của dữ liệu? Một mã có thể dùng nhiều lần.\n**D** = đầy đủ · **T** = trung thực (đúng với thực tế) · **N** = đồng nhất (cùng cách ghi, cùng đơn vị) · **C** = có cấu trúc',
      corner: '', rows: ['30% phiếu bỏ trống ô thu nhập', 'Phần mềm điền sẵn 01/01, nên 40% khách có ngày sinh 1/1', 'Cột chiều cao: nơi ghi cm, nơi ghi inch', '5000 file ghi âm, chưa có bảng thuộc tính nào', 'Nhân viên tự bịa số đo cho đủ chỉ tiêu', 'Cột mức hài lòng: nơi ghi 1–3, nơi ghi A–C'], cols: ['Mã'],
      mode: 'text', answer: { '0|0': 'D', '1|0': 'T', '2|0': 'N', '3|0': 'C', '4|0': 'T', '5|0': 'N' },
      explanation: 'Bỏ trống là thiếu giá trị (D). Ngày sinh mặc định và số bịa đều **có** giá trị nhưng sai thực tế (T). Hai đơn vị hoặc hai thang cho cùng một thứ là không đồng nhất (N). File ghi âm chưa có lược đồ thuộc tính là không cấu trúc (C).', ref: 'Bài 2 tr.17, 21' },

    { id: 'ch02-q03', type: 'single', level: 2, tags: ['thu-thap'],
      stem: 'Slide ví lấy mẫu như nếm súp: “nhớ **khuấy đều** trước khi nếm”. Việc khuấy đều tương ứng với yêu cầu nào?',
      options: [
        { id: 'a', text: 'Mẫu phải lấy từ mọi phần của miền', why: 'Khuấy để thìa súp nào cũng giống cả nồi: tránh lệch (bias).' },
        { id: 'b', text: 'Mẫu phải càng lớn càng tốt', why: 'Đó là nếm nhiều thìa. Nếm nhiều thìa ở cùng một góc chưa khuấy vẫn lệch.' },
        { id: 'c', text: 'Mẫu phải được bỏ hết ngoại lai', why: 'Bỏ ngoại lai là làm sạch sau khi đã có mẫu.' },
        { id: 'd', text: 'Mẫu phải được chuẩn hóa về cùng thang đo', why: 'Chuẩn hóa thuộc bước biến đổi, không liên quan tới việc chọn mẫu nào.' }
      ], answer: ['a'],
      explanation: 'Một thìa nhỏ là đủ **nếu** nồi đã khuấy. Tính đại diện quan trọng hơn kích thước.', ref: 'Bài 2 tr.8–9' },

    { id: 'ch02-q04', type: 'table', level: 2, tags: ['thu-thap'],
      stem: 'Ghép mỗi việc với cách thu thập dữ liệu.\n**S** = khảo sát cộng đồng · **L** = ghi nhật ký hệ thống (logging) · **W** = cào dữ liệu web (scraping)',
      corner: '', rows: ['Gửi bảng hỏi cho 2000 sinh viên', 'Ứng dụng của công ty lưu lại các trang khách đã bấm', 'Tải các trang tin tức rồi tách tiêu đề, nội dung', 'Máy chủ của trường lưu thời điểm mỗi lần đăng nhập', 'Thu giá sản phẩm hiển thị trên trang bán hàng của hãng khác'], cols: ['Mã'],
      mode: 'text', answer: { '0|0': 'S', '1|0': 'L', '2|0': 'W', '3|0': 'L', '4|0': 'W' },
      explanation: 'Logging ghi lại điều xảy ra **trong hệ thống của mình**. Scraping lấy nội dung **đã đăng trên web** rồi trích, lọc. Khảo sát thì hỏi trực tiếp con người.', ref: 'Bài 2 tr.11' },

    { id: 'ch02-q05', type: 'order', level: 2, tags: ['thu-thap', 'tf-idf'],
      stem: 'Sắp xếp các bước để đi từ trang báo tới dữ liệu số cho bài toán phân loại văn bản.',
      items: [
        { id: 'rss', text: 'Đọc RSS của trang báo' }, { id: 'item', text: 'Lấy từng mục tin (item) trong RSS' },
        { id: 'content', text: 'Tải nội dung của từng bài' }, { id: 'tok', text: 'Tách nội dung thành các từ' },
        { id: 'dict', text: 'Lập từ điển từ các từ đã tách' }, { id: 'vec', text: 'Tính vectơ tf-idf của từng bài' }
      ], answerOrder: ['rss', 'item', 'content', 'tok', 'dict', 'vec'],
      explanation: 'Ba bước đầu là thu thập (tr.14), ba bước sau là tiền xử lý (tr.29). Phải có từ điển trước vì mỗi từ trong từ điển là một chiều của vectơ.', ref: 'Bài 2 tr.14, 29' },

    { id: 'ch02-q06', type: 'table', level: 3, tags: ['gia-tri-thieu'],
      stem: 'Thuộc tính A có 7 mẫu, hai mẫu bị thiếu. Trung bình chỉ tính trên các giá trị **biết được**. Mỗi cách điền cho ra giá trị nào?',
      lang: 'none',
      code: `Mẫu    1   2   3   4   5   6   7
A      4   6   ?   10  12  14  ?
Lớp    X   X   X   Y   Y   Y   Y`,
      corner: '', rows: ['Mẫu 3, trung bình chung của thuộc tính', 'Mẫu 3, trung bình của lớp', 'Mẫu 7, trung bình của lớp'], cols: ['Giá trị điền'],
      mode: 'num', tol: 0.01, answer: { '0|0': 9.2, '1|0': 5, '2|0': 12 },
      explanation: `\`\`\`math
Trung bình chung: (4 + 6 + 10 + 12 + 14) / 5 = 46/5 = 9.2
Lớp X: (4 + 6) / 2 = 5
Lớp Y: (10 + 12 + 14) / 3 = 12
\`\`\`
Ra 6.57, 3.33 hoặc 9 là do chia cho cả ô thiếu, tức coi ô thiếu bằng 0.`, ref: 'Bài 2 tr.20' },

    { id: 'ch02-q07', type: 'table', level: 2, tags: ['gia-tri-thieu'],
      stem: 'Bảng dưới lấy từ slide, `?` là giá trị thiếu. Nếu chọn cách **bỏ mọi mẫu (dòng) có ít nhất một ô thiếu** thì còn lại bao nhiêu mẫu?',
      lang: 'none',
      code: `A1     A2     A3   A4      A5   A6     A7   A8    y
?      3.683  ?    -0.634  1    0.409  7    30    5
?      ?      60   1.573   0    0.639  7    30    5
?      3.096  67   0.249   0    0.089  ?    80    3
2.887  3.870  68   -1.347  ?    1.276  ?    60    5
2.731  3.945  79   1.967   1    2.487  ?    100   4`,
      corner: '', rows: ['Áp dụng ngay cho bảng trên', 'Bỏ cột A1 và A7 trước, rồi mới áp dụng'], cols: ['Số mẫu còn lại'],
      mode: 'num', tol: 0, answer: { '0|0': 0, '1|0': 2 },
      explanation: 'Dòng nào cũng có ô thiếu nên bỏ dòng thì mất **hết** dữ liệu. A1 và A7 mỗi cột thiếu 3/5; bỏ hai cột này thì mẫu 3 và mẫu 5 đủ giá trị, còn mẫu 1 thiếu A3, mẫu 2 thiếu A2, mẫu 4 thiếu A5. Vì vậy cần cân nhắc giữa bỏ dòng, bỏ cột và điền giá trị.', ref: 'Bài 2 tr.19–20' },

    { id: 'ch02-q08', type: 'table', level: 3, tags: ['one-hot'],
      stem: 'Thuộc tính Màu có ba giá trị Đỏ, Xanh, Vàng, không có thứ tự. So sánh hai cách mã hóa: **mã số** (Đỏ = 1, Xanh = 2, Vàng = 3) và **one-hot** (3 cột 0/1). Tính khoảng cách Euclid giữa hai màu, làm tròn 2 chữ số.',
      corner: 'Khoảng cách', rows: ['Đỏ – Xanh', 'Đỏ – Vàng'], cols: ['Mã số', 'One-hot'],
      mode: 'num', tol: 0.01, answer: { '0|0': 1, '1|0': 2, '0|1': 1.41, '1|1': 1.41 },
      explanation: `\`\`\`math
Mã số: |1 − 2| = 1;  |1 − 3| = 2
One-hot: √((1 − 0)^{2} + (0 − 1)^{2} + 0^{2}) = √2 ≈ 1.41, cho mọi cặp
\`\`\`
Mã số bịa ra điều không có thật: Vàng “xa” Đỏ gấp đôi Xanh. One-hot giữ mọi màu cách đều nhau.`, ref: 'Bài 2 tr.25' },

    { id: 'ch02-q09', type: 'table', level: 3, tags: ['chuan-hoa'],
      stem: 'Thuộc tính có 5 giá trị trong tập học: **8, 9, 9, 11, 13**. Chuẩn hóa theo hai cách:\n• z-score: (x − x̄)/s, với s chia cho **n − 1**\n• min-max: (x − min)/(max − min)\nLàm tròn 2 chữ số.',
      corner: 'x', rows: ['8', '11', '13'], cols: ['z-score', 'min-max'],
      mode: 'num', tol: 0.02, answer: { '0|0': -1, '1|0': 0.5, '2|0': 1.5, '0|1': 0, '1|1': 0.6, '2|1': 1 },
      explanation: `\`\`\`math
x̄ = 50/5 = 10
s^{2} = (4 + 1 + 1 + 1 + 9) / 4 = 4, s = 2
z: (8 − 10)/2 = −1;  (11 − 10)/2 = 0.5;  (13 − 10)/2 = 1.5
min-max: (8 − 8)/5 = 0;  (11 − 8)/5 = 0.6;  (13 − 8)/5 = 1
\`\`\`
Nếu chia n thì s = 1.79 và 13 cho 1.68. Bảng ở tr.25 của slide khớp với cách chia n − 1.`, ref: 'Bài 2 tr.25' },

    { id: 'ch02-q10', type: 'table', level: 3, tags: ['chuan-hoa'],
      stem: 'Trên **tập học**, một thuộc tính có min = 20, max = 60, x̄ = 40, s = 10. Mô hình đã học trên dữ liệu chuẩn hóa. Nay có hai mẫu mới với giá trị 70 và 10. Phải đưa vào mô hình giá trị nào? Không cắt về [0, 1].',
      corner: 'Giá trị mới', rows: ['70', '10'], cols: ['min-max', 'z-score'],
      mode: 'num', tol: 0.01, answer: { '0|0': 1.25, '1|0': -0.25, '0|1': 3, '1|1': -3 },
      explanation: `\`\`\`math
min-max: (70 − 20)/40 = 1.25;  (10 − 20)/40 = −0.25
z-score: (70 − 40)/10 = 3;  (10 − 40)/10 = −3
\`\`\`
Phải dùng thống kê của **tập học**. Nếu tính lại min, max trên hai mẫu mới thì 70 thành 1 và 10 thành 0: mô hình sẽ hiểu 70 như giá trị 60 lúc học. Ra ngoài [0, 1] là đúng, vì giá trị mới thật sự nằm ngoài miền đã thấy.`, ref: 'Bài 2 tr.25' },

    { id: 'ch02-q11', type: 'single', level: 2, tags: ['chuan-hoa', 'giam-chieu'],
      stem: 'Trong tập học, thuộc tính “Quốc tịch” đã mã hóa có mọi giá trị bằng 1. Chuẩn hóa min-max (x − min)/(max − min) cho thuộc tính này thì sao?',
      options: [
        { id: 'a', text: 'Mẫu số bằng 0; nên bỏ thuộc tính này', why: 'max = min nên không tính được. Thuộc tính hằng cũng không phân biệt được mẫu nào.' },
        { id: 'b', text: 'Mọi giá trị thành 0.5, nằm giữa miền [0, 1]', why: 'Công thức cho 0/0, không phải 0.5.' },
        { id: 'c', text: 'Mọi giá trị thành 1 vì đều bằng max', why: 'Chúng cũng đều bằng min. Công thức cho 0/0.' },
        { id: 'd', text: 'Phải dùng z-score thay cho min-max thì tính được', why: 'Khi mọi giá trị bằng nhau thì s = 0, z-score cũng chia cho 0.' }
      ], answer: ['a'],
      explanation: 'Thuộc tính không đổi là trường hợp dễ nhất của chọn thuộc tính: bỏ đi không mất gì. Code chuẩn hóa thật phải xử lý riêng trường hợp này.', ref: 'Bài 2 tr.25–26' },

    { id: 'ch02-q12', type: 'table', level: 3, tags: ['one-hot'],
      stem: 'Tuổi (năm) của 9 thiết bị: **1, 2, 3, 4, 5, 6, 10, 19, 31**. Rời rạc hóa thành 3 khoảng, đánh số 1, 2, 3 từ nhỏ đến lớn:\n• **Đều độ rộng:** chia đoạn [1, 31] thành ba khoảng dài bằng nhau.\n• **Đều số lượng:** mỗi khoảng chứa ba thiết bị.\nMỗi giá trị rơi vào khoảng số mấy?',
      corner: 'Tuổi', rows: ['2', '5', '10', '19'], cols: ['Đều độ rộng', 'Đều số lượng'],
      mode: 'num', tol: 0, answer: { '0|0': 1, '1|0': 1, '2|0': 1, '3|0': 2, '0|1': 1, '1|1': 2, '2|1': 3, '3|1': 3 },
      explanation: `\`\`\`
Đều độ rộng (mỗi khoảng dài 10):  1–11 | 11–21 | 21–31
   khoảng 1: 1 2 3 4 5 6 10    khoảng 2: 19    khoảng 3: 31
Đều số lượng:  1 2 3 | 4 5 6 | 10 19 31
\`\`\`
Dữ liệu lệch thì chia đều độ rộng dồn gần hết mẫu vào một khoảng; chia đều số lượng tránh được điều này.`, ref: 'Bài 2 tr.25' },

    { id: 'ch02-q13', type: 'table', level: 2, tags: ['giam-chieu'],
      stem: 'Mỗi việc thuộc chiến lược giảm dữ liệu nào?\n**CT** = chọn thuộc tính · **GC** = giảm chiều bằng phép biến đổi · **TT** = trừu tượng hóa',
      corner: '', rows: ['Bỏ cột “tuổi theo tháng” vì đã có cột “tuổi theo năm”', 'Dùng PCA biến 500 cột thành 20 cột', 'Thay địa chỉ đầy đủ bằng tên thành phố', 'Thay điểm 8.7 bằng “Giỏi”', 'Xóa cột mã bưu chính vì trùng thông tin với cột quận'], cols: ['Mã'],
      mode: 'text', answer: { '0|0': 'CT', '1|0': 'GC', '2|0': 'TT', '3|0': 'TT', '4|0': 'CT' },
      explanation: 'Chọn thuộc tính: các cột giữ lại **còn nguyên**. Giảm chiều: 20 cột mới là tổ hợp của 500 cột cũ. Trừu tượng hóa: số cột có thể không đổi, nhưng giá trị thô được thay bằng khái niệm.', ref: 'Bài 2 tr.26' },

    { id: 'ch02-q14', type: 'single', level: 2, tags: ['giam-chieu'],
      stem: 'Cùng một bức ảnh có thể biểu diễn theo nhiều cách. Cách nào có mức ngữ nghĩa **cao nhất**?',
      options: [
        { id: 'a', text: '“mèo không ở trên xe; người ở sau tòa nhà”', why: 'Mô tả được **quan hệ** giữa các đối tượng, gần cách con người hiểu ảnh nhất.' },
        { id: 'b', text: 'Ma trận cường độ của từng điểm ảnh', why: 'Mức thấp nhất: dữ liệu thô.' },
        { id: 'c', text: 'Vị trí các cạnh và góc trong ảnh', why: 'Cao hơn điểm ảnh nhưng chưa biết đó là vật gì.' },
        { id: 'd', text: 'Danh sách đối tượng: mèo 0.28, xe 0.17, người 0.08', why: 'Biết có vật gì nhưng chưa biết chúng liên quan với nhau thế nào.' }
      ], answer: ['a'],
      explanation: 'Thứ tự từ thấp tới cao: điểm ảnh → cạnh, góc → đối tượng → quan hệ. Bài toán khác nhau cần mức khác nhau, không phải lúc nào cũng cần mức cao nhất.', ref: 'Bài 2 tr.24' },

    { id: 'ch02-q15', type: 'table', level: 3, tags: ['tf-idf'],
      stem: 'Có N = 4 văn bản đã tách từ (mỗi tiếng là một từ). Quy ước: tf = số lần từ xuất hiện trong văn bản; idf = **log₂(N/df)**, df = số văn bản chứa từ; tf-idf = tf · idf. Tính tf-idf của ba từ trong **d1**.',
      lang: 'none',
      code: `d1: giá vàng tăng vàng
d2: giá xăng giảm
d3: giá vé tăng tăng
d4: giá nhà giảm`,
      corner: 'Từ', rows: ['giá', 'vàng', 'tăng'], cols: ['tf-idf trong d1'],
      mode: 'num', tol: 0.01, answer: { '0|0': 0, '1|0': 4, '2|0': 1 },
      explanation: `\`\`\`math
giá: tf = 1, df = 4 → 1 · log₂(4/4) = 0
vàng: tf = 2, df = 1 → 2 · log₂(4/1) = 4
tăng: tf = 1, df = 2 → 1 · log₂(4/2) = 1
\`\`\`
“tăng” xuất hiện 3 lần nhưng chỉ trong **2 văn bản**, nên df = 2. Từ “giá” có mặt khắp nơi nên không giúp phân biệt.`, ref: 'Bài 2 tr.25, 29–30' },

    { id: 'ch02-q16', type: 'single', level: 2, tags: ['tf-idf'],
      stem: 'Chương trình ở slide in ra ma trận tf-idf dạng thưa, có dòng `(0, 24003) 0.0888`. Dòng này nói gì?',
      options: [
        { id: 'a', text: 'Trong văn bản số 0, từ thứ 24003 của từ điển có trọng số 0.0888', why: 'Dạng thưa ghi (dòng, cột) giá trị; dòng là văn bản, cột là từ.' },
        { id: 'b', text: 'Từ thứ 24003 xuất hiện 0.0888 lần trong văn bản số 0', why: 'Số lần là số nguyên; 0.0888 là trọng số tf-idf.' },
        { id: 'c', text: 'Từ ở vị trí 24003 của văn bản số 0 có trọng số 0.0888', why: '24003 là chỉ số trong **từ điển**, không phải vị trí trong câu. tf-idf không lưu thứ tự từ.' },
        { id: 'd', text: 'Văn bản số 0 thuộc lớp 24003 với xác suất 0.0888', why: 'Đây mới là dữ liệu đầu vào, chưa có mô hình nào phân lớp.' }
      ], answer: ['a'],
      explanation: 'Từ điển có hàng chục nghìn từ nhưng một bài báo chỉ dùng vài trăm, nên hầu hết các ô bằng 0. Dạng thưa chỉ lưu các ô khác 0.', ref: 'Bài 2 tr.28–29' },

    { id: 'ch02-q17', type: 'single', level: 2, tags: ['thu-thap'],
      stem: 'Khảo sát thực hiện năm 2020. Một người có Tuổi = 42 nhưng Ngày sinh = 03/07/2010. Cách xử lý nào hợp lý nhất?',
      options: [
        { id: 'a', text: 'Tra lại nguồn, rồi thống nhất một cách lưu', why: 'Hai ô mâu thuẫn nên ít nhất một ô sai; chỉ nguồn mới cho biết ô nào.' },
        { id: 'b', text: 'Lấy trung bình của 42 và 10, được 26', why: 'Trung bình của một số đúng và một số sai thường là một số sai.' },
        { id: 'c', text: 'Chuẩn hóa cả hai cột về [0, 1] để hai giá trị khớp nhau', why: 'Chuẩn hóa đổi thang đo, không sửa được mâu thuẫn.' },
        { id: 'd', text: 'Xóa cả hai cột khỏi dữ liệu', why: 'Bỏ luôn thông tin tuổi của mọi người khác chỉ vì một mẫu mâu thuẫn.' }
      ], answer: ['a'],
      explanation: 'Sinh năm 2010 thì năm 2020 khoảng 10 tuổi, không thể 42. Lưu cùng một thông tin ở hai nơi dễ sinh mâu thuẫn; nên giữ ngày sinh và tính tuổi khi cần.', ref: 'Bài 2 tr.17, 21' },

    { id: 'ch02-q18', type: 'multi', level: 2, partial: true, tags: ['gia-tri-thieu', 'thu-thap'],
      stem: 'Những phát biểu nào **đúng**?',
      options: [
        { id: 'a', text: 'Ngày sinh 1/1 bị điền sẵn cho nhiều người có thể không lộ ra khi tìm ngoại lai', why: '1/1 là ngày hợp lệ và lại xuất hiện nhiều; phải nhìn phân bố cả cột mới thấy bất thường.' },
        { id: 'b', text: 'Ngoại lai luôn là lỗi đo nên luôn phải xóa', why: 'Có ngoại lai là thật và đáng chú ý, ví dụ giao dịch gian lận. Phải tìm hiểu trước khi xóa.' },
        { id: 'c', text: 'Mẫu bị lệch có hệ thống thì lấy thêm mẫu từ cùng nguồn không làm hết lệch', why: 'Mẫu mới mang cùng độ lệch.' },
        { id: 'd', text: 'Điền ô thiếu bằng trung bình các giá trị đã biết thì trung bình của cột không đổi', why: 'Thêm các giá trị đúng bằng trung bình không làm trung bình dịch đi.' },
        { id: 'e', text: 'Điền ô thiếu bằng trung bình các giá trị đã biết thì phương sai của cột không đổi', why: 'Phương sai **giảm**: tổng bình phương lệch giữ nguyên mà số mẫu tăng.' }
      ], answer: ['a', 'c', 'd'],
      explanation: 'Nhiễu có hệ thống khó thấy hơn nhiễu ngẫu nhiên. Điền trung bình giữ được tâm nhưng làm dữ liệu trông tập trung hơn thực tế.', ref: 'Bài 2 tr.17, 19–20' },

    { id: 'ch02-q19', type: 'cloze', level: 3, tags: ['tf-idf'],
      stem: 'Hoàn thành đoạn Python tính ma trận tf-idf. `docs` là danh sách văn bản đã tách từ, mỗi văn bản là một `list` các từ. Quy ước như thẻ 8: tf là số lần xuất hiện, idf = log₂(N/df).',
      code: `import math

vocab = {{b1}}
N = len(docs)
df = {t: sum({{b2}} for d in docs) for t in vocab}
idf = {t: {{b3}} for t in vocab}
X = [[{{b4}} * idf[t] for t in vocab] for d in docs]`,
      blanks: [
        { id: 'b1', choices: ['sorted({t for d in docs for t in d})', '[t for d in docs for t in d]', 'sorted(set(docs[0]))'], answer: 'sorted({t for d in docs for t in d})' },
        { id: 'b2', choices: ['t in d', 'd.count(t)', 'len(d)'], answer: 't in d' },
        { id: 'b3', choices: ['math.log2(N / df[t])', 'math.log2(df[t] / N)', 'N / df[t]'], answer: 'math.log2(N / df[t])' },
        { id: 'b4', choices: ['d.count(t)', 'df[t]', 'docs.count(t)'], answer: 'd.count(t)' }
      ],
      explanation: '[1] Từ điển là tập các từ **khác nhau** của **mọi** văn bản. [2] `t in d` là True/False, cộng lại ra số văn bản chứa từ; `d.count(t)` sẽ đếm số lần xuất hiện. [3] Đảo phân số thì idf thành số âm. [4] tf đếm trong đúng văn bản `d`. Slide chỉ có sơ đồ các bước; đoạn code do Claude soạn.', ref: 'Bài 2 tr.29–30' },

    /* ---------- nâng cao ---------- */
    { id: 'ch02-q20', type: 'scenario', level: 4, tags: ['gia-tri-thieu'],
      stem: '**Nâng cao.** Hai lớp có số mẫu bằng nhau. Thuộc tính A là **nhiễu thuần**: không liên quan gì tới lớp. A bị thiếu ngẫu nhiên ở 60% số mẫu.\nMột bạn điền mỗi ô thiếu bằng **trung bình của lớp** chứa mẫu đó, rồi học một mô hình chỉ dùng A. Trung bình của hai lớp khác nhau chút ít do ngẫu nhiên, và không giá trị thật nào trùng với chúng. Mô hình đủ linh hoạt để nhận ra hai giá trị đặc biệt này; với các mẫu còn lại nó đúng một nửa.',
      parts: [
        { type: 'table', stem: 'Accuracy kỳ vọng là bao nhiêu? (nhập số trong khoảng 0–1). Khi dùng thật, mẫu mới chưa có nhãn nên ô thiếu phải điền bằng trung bình chung.', corner: '', rows: ['Đo trên dữ liệu đã điền theo lớp', 'Khi dùng thật'], cols: ['Accuracy'],
          mode: 'num', tol: 0.005, answer: { '0|0': 0.8, '1|0': 0.5 },
          explanation: `\`\`\`math
Đã điền theo lớp: 0.6 · 1 + 0.4 · 0.5 = 0.8
Khi dùng thật: 0.6 · 0.5 + 0.4 · 0.5 = 0.5
\`\`\`` },
        { type: 'single', stem: 'Vì sao con số thứ nhất cao như vậy?', options: [
          { id: 'a', text: 'Giá trị điền được tính từ nhãn, nên chính nó cho biết nhãn', why: 'Mỗi lớp có một giá trị điền riêng: nhìn giá trị là biết lớp. Đây là rò rỉ nhãn.' },
          { id: 'b', text: 'A bị thiếu nhiều nên A là thuộc tính quan trọng', why: 'A là nhiễu thuần, và thiếu ngẫu nhiên thì việc thiếu cũng không nói gì về lớp.' },
          { id: 'c', text: 'A chưa được chuẩn hóa nên mô hình bị nhiễu', why: 'Chuẩn hóa vẫn giữ hai giá trị điền khác nhau, kết quả không đổi.' },
          { id: 'd', text: 'Tập dữ liệu quá nhỏ nên đo không ổn định', why: 'Dù có hàng triệu mẫu, con số vẫn là 0.8.' }
        ], answer: ['a'], explanation: 'Cách điền số 4 ở tr.20 dùng tới nhãn. Dùng được khi phân tích dữ liệu đã có nhãn, nhưng nguy hiểm khi dữ liệu đó dùng để đánh giá mô hình dự đoán chính nhãn ấy.' }
      ],
      explanation: 'Một thuộc tính vô dụng trông như rất tốt chỉ vì cách điền. Cách an toàn: tính giá trị điền **không dùng nhãn**, chỉ từ tập học, rồi áp dụng y hệt cho dữ liệu mới. Bài do Claude soạn; phần rò rỉ là mở rộng ngoài slide, xem thêm Bài 7.', ref: 'Bài 2 tr.20' },

    { id: 'ch02-q21', type: 'scenario', level: 4, tags: ['chuan-hoa'],
      stem: '**Nâng cao.** Thu nhập của 5 người (triệu đồng): **10, 20, 30, 40, 1010**. Dùng min-max (x − min)/(max − min) để chuẩn bị cho k-NN.',
      parts: [
        { type: 'table', stem: 'Tính giá trị sau chuẩn hóa, làm tròn 3 chữ số.', corner: 'Thu nhập', rows: ['20', '40'], cols: ['Giữ cả 5 người', 'Bỏ người 1010'],
          mode: 'num', tol: 0.004, answer: { '0|0': 0.01, '1|0': 0.03, '0|1': 0.333, '1|1': 1 },
          explanation: `\`\`\`math
Giữ: (20 − 10)/1000 = 0.01;  (40 − 10)/1000 = 0.03
Bỏ: (20 − 10)/30 = 0.333;  (40 − 10)/30 = 1
\`\`\`` },
        { type: 'single', stem: 'Khi giữ cả 5 người, k-NN dùng thu nhập cùng các thuộc tính khác (cũng đã về [0, 1]) bị ảnh hưởng thế nào?', options: [
          { id: 'a', text: 'Giữa bốn người đầu, thu nhập gần như mất tác dụng', why: 'Bốn người chênh nhau nhiều nhất 0.03, còn các thuộc tính khác chênh được tới 1 nên quyết định khoảng cách.' },
          { id: 'b', text: 'Thứ tự thu nhập giữa bốn người đầu bị đảo lộn so với ban đầu', why: 'Min-max là phép biến đổi tăng, thứ tự không đổi.' },
          { id: 'c', text: 'Không ảnh hưởng, vì min-max đã xử lý ngoại lai', why: 'Min-max **dùng** ngoại lai làm max, nên chịu ảnh hưởng mạnh nhất.' },
          { id: 'd', text: 'Luôn phải xóa người 1010 thì k-NN mới đúng', why: 'Người đó có thể là thật. Còn cách khác: lấy log, cắt ngưỡng, hoặc dùng thống kê ít bị ngoại lai kéo.' }
        ], answer: ['a'], explanation: 'Một giá trị cực lớn chiếm gần hết thang, dồn các giá trị còn lại vào một góc.' }
      ],
      explanation: 'Trước khi chuẩn hóa nên nhìn phân bố của cột. Z-score cũng bị ảnh hưởng vì x̄ và s đều bị kéo. Bài do Claude soạn.', ref: 'Bài 2 tr.19, 25' },

    { id: 'ch02-q22', type: 'table', level: 3, tags: ['chuan-hoa'],
      stem: '**Nâng cao.** Mỗi người có (Tuổi, Thu nhập): **Q** = (30, 5000), **P1** = (60, 5050), **P2** = (32, 5400). Trên tập học, tuổi từ 20 đến 70, thu nhập từ 4000 đến 9000. Tính khoảng cách Euclid tới Q trước và sau khi chuẩn hóa min-max cả hai thuộc tính. Cột đầu làm tròn 2 chữ số, cột sau 3 chữ số. Hàng cuối ghi `P1` hoặc `P2`.',
      corner: '', rows: ['Khoảng cách Q – P1', 'Khoảng cách Q – P2', 'Láng giềng gần Q nhất'], cols: ['Dữ liệu gốc', 'Sau min-max'],
      mode: 'num', tol: 0.05, tols: { '0|1': 0.002, '1|1': 0.002 }, modes: { '2|0': 'text', '2|1': 'text' },
      answer: { '0|0': 58.31, '1|0': 400, '0|1': 0.6, '1|1': 0.089, '2|0': 'P1', '2|1': 'P2' },
      explanation: `\`\`\`math
Gốc: Q–P1 = √(30^{2} + 50^{2}) = 58.31;  Q–P2 = √(2^{2} + 400^{2}) = 400.00
Sau chuẩn hóa: Q = (0.2, 0.2), P1 = (0.8, 0.21), P2 = (0.24, 0.28)
Q–P1 = √(0.6^{2} + 0.01^{2}) = 0.600
Q–P2 = √(0.04^{2} + 0.08^{2}) = 0.089
\`\`\`
Trên dữ liệu gốc, thu nhập có số lớn nên quyết định gần hết khoảng cách. Chuẩn hóa xong, chênh 30 tuổi mới được tính là xa. Theo dạng bài chuẩn hóa trước Euclid trong sách Tan–Steinbach–Kumar chương 2; dữ liệu do Claude soạn.`, ref: 'Bài 2 tr.25' },

    { id: 'ch02-q23', type: 'scenario', level: 4, tags: ['thu-thap'],
      stem: '**Nâng cao.** Một trường có 40% sinh viên nội trú và 60% ngoại trú. Trung bình mỗi tuần, sinh viên nội trú đi lại **2 giờ**, ngoại trú **5 giờ**. Nhóm khảo sát đứng ở cổng ký túc xá nên hỏi được **400** nội trú và **100** ngoại trú. Giả sử trung bình trong mỗi nhóm của mẫu đúng bằng con số thật.',
      parts: [
        { type: 'table', stem: 'Tính số giờ đi lại trung bình.', corner: '', rows: ['Trung bình của mẫu 500 người', 'Trung bình thật của cả trường', 'Trung bình của mẫu nếu đứng cùng chỗ, hỏi gấp 10 lần (4000 và 1000)'], cols: ['Giờ/tuần'],
          mode: 'num', tol: 0.01, answer: { '0|0': 2.6, '1|0': 3.8, '2|0': 2.6 },
          explanation: `\`\`\`math
Mẫu: (400 · 2 + 100 · 5)/500 = 2.6
Thật: 0.4 · 2 + 0.6 · 5 = 3.8
Mẫu gấp 10: (4000 · 2 + 1000 · 5)/5000 = 2.6
\`\`\`` },
        { type: 'single', stem: 'Cách nào sửa được độ lệch này?', options: [
          { id: 'a', text: 'Lấy mẫu theo tỉ lệ 40 : 60, hoặc tính trung bình có trọng số', why: 'Trọng số là 0.4 và 0.6. Cả hai cách trả mỗi nhóm về đúng phần của nó trong trường.' },
          { id: 'b', text: 'Tiếp tục hỏi ở cổng ký túc xá cho tới khi có hàng chục nghìn người', why: 'Hàng cuối của bảng: gấp 10 lần vẫn là 2.6.' },
          { id: 'c', text: 'Bỏ nhóm ngoại trú vì có ít người trả lời', why: 'Khi đó kết quả là 2 giờ, còn lệch hơn.' },
          { id: 'd', text: 'Chuẩn hóa số giờ về [0, 1] trước khi tính', why: 'Đổi thang đo không đổi tỉ lệ hai nhóm trong mẫu.' }
        ], answer: ['a'], explanation: 'Theo trọng số: 0.4 · 2 + 0.6 · 5 = 3.8, đúng bằng giá trị thật.' }
      ],
      explanation: 'Cỡ mẫu làm giảm sai số **ngẫu nhiên**, không làm giảm độ **lệch** do cách lấy mẫu. Lấy trung bình của hai nhóm (3.5) cũng sai vì hai nhóm không bằng nhau. Bài lấy mẫu theo nhóm có trong sách Tan–Steinbach–Kumar chương 2; dữ liệu do Claude soạn. Tính lại trọng số là mở rộng ngoài slide.', ref: 'Bài 2 tr.8–9' },

    { id: 'ch02-q24', type: 'table', level: 4, tags: ['tf-idf'],
      stem: '**Nâng cao.** Tập ban đầu có **8 bài kinh tế**. Ta thêm vào **8 bài thể thao** và tính lại idf = log₂(N/df). Bảng cho số bài chứa mỗi từ. So với trước, idf của từng từ thay đổi thế nào?\nMã: **T** = tăng · **G** = giảm · **K** = không đổi',
      lang: 'none',
      code: `Từ          Trong 8 bài kinh tế   Trong 8 bài thể thao
lạm phát             2                     0
của                  8                     8
vô địch              2                     8
tháng                4                     4
giá                  8                     0`,
      corner: 'Từ', rows: ['lạm phát', 'của', 'vô địch', 'tháng', 'giá'], cols: ['idf'],
      mode: 'text', answer: { '0|0': 'T', '1|0': 'K', '2|0': 'G', '3|0': 'K', '4|0': 'T' },
      explanation: `\`\`\`math
lạm phát: log₂(8/2) = 2 → log₂(16/2) = 3
của: log₂(8/8) = 0 → log₂(16/16) = 0
vô địch: log₂(8/2) = 2 → log₂(16/10) = 0.68
tháng: log₂(8/4) = 1 → log₂(16/8) = 1
giá: log₂(8/8) = 0 → log₂(16/8) = 1
\`\`\`
Điều quyết định là **tỉ lệ** df/N. “giá” vô dụng khi chỉ có bài kinh tế, nhưng có ích khi cần tách kinh tế với thể thao. Theo dạng bài phân tích idf trong sách Tan–Steinbach–Kumar chương 2; dữ liệu do Claude soạn.`, ref: 'Bài 2 tr.29' },

    { id: 'ch02-q25', type: 'scenario', level: 4, tags: ['gia-tri-thieu'],
      stem: '**Nâng cao.** Khảo sát thu nhập 10 người. **6 người** khai, trung bình 10 triệu. **4 người** không khai; thật ra họ là những người thu nhập cao, trung bình 25 triệu, nhưng nhóm khảo sát không biết con số này.',
      parts: [
        { type: 'table', stem: 'Tính thu nhập trung bình của 10 người.', corner: '', rows: ['Sau khi điền 4 ô thiếu bằng trung bình các giá trị đã biết', 'Theo thực tế'], cols: ['Triệu đồng'],
          mode: 'num', tol: 0.01, answer: { '0|0': 10, '1|0': 16 },
          explanation: '(6 · 10 + 4 · 10)/10 = 10. Thực tế: (6 · 10 + 4 · 25)/10 = 16.' },
        { type: 'single', stem: 'Cách nào **giữ được thông tin** rằng việc thiếu ở đây có quy luật?', options: [
          { id: 'a', text: 'Thêm cột “có khai hay không”, tìm thêm nguồn khác', why: 'Mô hình thấy được nhóm không khai là một nhóm riêng; nguồn khác giúp ước lượng thu nhập của họ.' },
          { id: 'b', text: 'Bỏ 4 người không khai khỏi dữ liệu', why: 'Mất hẳn nhóm thu nhập cao; trung bình vẫn là 10.' },
          { id: 'c', text: 'Điền trung bình rồi coi cả 10 người như có dữ liệu đầy đủ', why: 'Bốn người này trông y như người thu nhập trung bình, dấu vết bị xóa.' },
          { id: 'd', text: 'Điền 0 cho cả bốn người', why: 'Biến người thu nhập cao thành người không có thu nhập.' }
        ], answer: ['a'], explanation: 'Khi lý do thiếu liên quan tới chính giá trị bị thiếu, không phép điền nào chỉ dựa trên các giá trị đã biết sửa được độ lệch.' }
      ],
      explanation: 'Trước khi chọn cách điền, hãy hỏi **vì sao** ô đó thiếu. Bài do Claude soạn; cột đánh dấu thiếu là mở rộng ngoài slide.', ref: 'Bài 2 tr.19–20' },

    { id: 'ch02-q26', type: 'table', level: 3, tags: ['thu-thap', 'chuan-hoa'],
      stem: '**Nâng cao.** Cửa hàng muốn biết sản phẩm nào làm khách **dễ phàn nàn nhất**. Hãy tạo đặc trưng “số khiếu nại trên **1000** sản phẩm bán ra”, rồi chọn sản phẩm tệ nhất (ghi A, B hoặc C).',
      lang: 'none',
      code: `Sản phẩm   Số khiếu nại   Số đã bán
A              120          60000
B               30           3000
C               45           9000`,
      corner: '', rows: ['A', 'B', 'C', 'Sản phẩm tệ nhất'], cols: ['Khiếu nại / 1000'],
      mode: 'num', tol: 0.01, modes: { '3|0': 'text' }, answer: { '0|0': 2, '1|0': 10, '2|0': 5, '3|0': 'B' },
      explanation: `\`\`\`math
A: 120/60 = 2;  B: 30/3 = 10;  C: 45/9 = 5
\`\`\`
Nhìn số đếm thô thì A tệ nhất, nhưng A chỉ bị phàn nàn nhiều vì bán nhiều. Đặc trưng phải mang đúng ý nghĩa cần đo. Theo dạng bài đo mức hài lòng trong sách Tan–Steinbach–Kumar chương 2; dữ liệu do Claude soạn.`, ref: 'Bài 2 tr.23, 31' },

    /* ---------- tự luận ---------- */
    { id: 'ch02-tl1', type: 'scenario', essay: true, level: 3, tags: ['gia-tri-thieu', 'one-hot', 'chuan-hoa'],
      stem: '**Tự luận.** Chuẩn bị tập học dưới đây theo đúng thứ tự:\n1) Điền ô thiếu bằng trung bình các giá trị biết được **của lớp**.\n2) Min-max từng cột số, (x − min)/(max − min), trên cột **đã điền**.\n3) One-hot Nghề theo thứ tự (SV, NV, GV).\nMỗi mẫu thành vectơ (Tuổi, Thu nhập, SV, NV, GV).',
      lang: 'none',
      code: `Mẫu   Tuổi   Thu nhập   Nghề   Lớp
x1     20       5        SV     A
x2     ?        7        SV     A
x3     24       9        NV     A
x4     40       ?        NV     B
x5     50       25       GV     B
x6     60       15       NV     B`,
      parts: [
        { type: 'table', stem: 'Bước 1: giá trị điền vào hai ô thiếu.', corner: '', rows: ['Tuổi của x2', 'Thu nhập của x4'], cols: ['Giá trị'],
          mode: 'num', tol: 0.01, answer: { '0|0': 22, '1|0': 20 },
          explanation: 'Lớp A: (20 + 24)/2 = 22. Lớp B: (25 + 15)/2 = 20.' },
        { type: 'table', stem: 'Bước 2 và 3: vectơ của x2 và x4.', corner: 'Mẫu', rows: ['x2', 'x4'], cols: ['Tuổi', 'Thu nhập', 'SV', 'NV', 'GV'],
          mode: 'num', tol: 0.005, answer: { '0|0': 0.05, '0|1': 0.1, '0|2': 1, '0|3': 0, '0|4': 0, '1|0': 0.5, '1|1': 0.75, '1|2': 0, '1|3': 1, '1|4': 0 },
          explanation: `Tuổi từ 20 đến 60, thu nhập từ 5 đến 25.
\`\`\`math
x2: (22 − 20)/40 = 0.05;  (7 − 5)/20 = 0.1
x4: (40 − 20)/40 = 0.5;  (20 − 5)/20 = 0.75
\`\`\`` },
        { type: 'table', stem: 'Mẫu mới **chưa có nhãn**: Tuổi = 30, Thu nhập thiếu, Nghề = Kỹ sư (chưa gặp lúc học). Điền thu nhập bằng trung bình chung của **5 giá trị biết được ban đầu** trong tập học; nghề lạ để cả ba cột bằng 0. Tính vectơ.', corner: '', rows: ['Mẫu mới'], cols: ['Tuổi', 'Thu nhập', 'SV', 'NV', 'GV'],
          mode: 'num', tol: 0.005, answer: { '0|0': 0.25, '0|1': 0.36, '0|2': 0, '0|3': 0, '0|4': 0 },
          explanation: `\`\`\`math
Thu nhập điền: (5 + 7 + 9 + 25 + 15)/5 = 12.2
Tuổi: (30 − 20)/40 = 0.25;  Thu nhập: (12.2 − 5)/20 = 0.36
\`\`\`` },
        { type: 'single', stem: 'Vì sao mẫu mới không được điền theo trung bình lớp như tập học?', options: [
          { id: 'a', text: 'Vì chưa biết lớp của nó; lớp chính là thứ cần dự đoán', why: 'Cách điền phải dùng được vào lúc dự đoán.' },
          { id: 'b', text: 'Vì chỉ có một mẫu nên không tính được trung bình', why: 'Trung bình lấy từ tập học, không lấy từ mẫu mới.' },
          { id: 'c', text: 'Vì nghề của nó không có trong tập học', why: 'Nghề không liên quan tới việc điền thu nhập ở đây.' },
          { id: 'd', text: 'Vì trung bình lớp luôn kém trung bình chung', why: 'Trung bình lớp thường sát hơn, nhưng cần nhãn.' }
        ], answer: ['a'], explanation: 'Vì vậy nhiều người điền theo trung bình chung ngay từ tập học để hai bên giống nhau.' }
      ],
      explanation: `**Bài làm mẫu.** x2 = (0.05, 0.1, 1, 0, 0), x4 = (0.5, 0.75, 0, 1, 0), mẫu mới = (0.25, 0.36, 0, 0, 0).

**Thang điểm gợi ý (10):** điền thiếu 2; min-max 3; one-hot 2; mẫu mới và lý do 3. Điền mẫu mới bằng giá trị khác vẫn được điểm nếu nêu lý do và không dùng nhãn.

**Hay sai:** tính lại min, max có cả mẫu mới; thêm cột thứ tư cho “Kỹ sư”; chia trung bình cho cả ô thiếu. Bài do Claude soạn.`, ref: 'Bài 2 tr.20, 25' },

    { id: 'ch02-tl2', type: 'scenario', essay: true, level: 4, tags: ['tf-idf'],
      stem: '**Tự luận (nâng cao).** Làm bài tập ở slide tr.30 với hai văn bản ngắn (mỗi tiếng là một từ). Từ dừng: **hôm, nay, và**. Quy ước: tf = số lần xuất hiện, idf = log₂(N/df), N = 2. Thứ tự từ điển: **giá, vàng, tăng, xăng, vé, giảm**.',
      lang: 'none',
      code: `d1: giá vàng tăng và giá xăng tăng
d2: hôm nay giá vé giảm và xăng giảm`,
      parts: [
        { type: 'table', stem: 'Tính vectơ tf-idf của hai văn bản.', corner: '', rows: ['d1', 'd2'], cols: ['giá', 'vàng', 'tăng', 'xăng', 'vé', 'giảm'],
          mode: 'num', tol: 0.01, answer: { '0|0': 0, '0|1': 1, '0|2': 2, '0|3': 0, '0|4': 0, '0|5': 0, '1|0': 0, '1|1': 0, '1|2': 0, '1|3': 0, '1|4': 1, '1|5': 2 },
          explanation: 'giá và xăng có ở cả hai văn bản nên idf = log₂(2/2) = 0. Bốn từ còn lại chỉ ở một văn bản nên idf = log₂(2/1) = 1. tf của “tăng” trong d1 và “giảm” trong d2 đều là 2.' },
        { type: 'table', stem: 'Tính tích vô hướng d1 · d2 với hai cách định nghĩa idf.', corner: '', rows: ['idf = log₂(N/df)', 'idf′ = log₂(N/df) + 1'], cols: ['d1 · d2'],
          mode: 'num', tol: 0.01, answer: { '0|0': 0, '1|0': 3 },
          explanation: 'Với idf′: giá và xăng có idf′ = 1. d1 có giá = 2, xăng = 1; d2 có giá = 1, xăng = 1. Tích = 2·1 + 1·1 = 3; các từ khác chỉ có ở một bên.' },
        { type: 'single', stem: 'Với chỉ **hai** văn bản và idf = log₂(N/df), kết luận nào đúng?', options: [
          { id: 'a', text: 'Tích vô hướng luôn bằng 0, dù hai văn bản giống nhau đến đâu', why: 'Từ chung có df = 2 = N nên idf = 0; từ riêng thì một bên có tf = 0.' },
          { id: 'b', text: 'Tích vô hướng bằng 0 vì hai văn bản này nói về chủ đề khác nhau', why: 'Cả hai đều nói về giá cả. Số 0 đến từ công thức, không từ nội dung.' },
          { id: 'c', text: 'Tích vô hướng bằng 0 vì đã lọc từ dừng', why: 'Giữ từ dừng lại: “và” có ở cả hai nên idf vẫn bằng 0.' },
          { id: 'd', text: 'Dùng log cơ số khác thì tích sẽ khác 0', why: 'log 1 = 0 với mọi cơ số.' }
        ], answer: ['a'], explanation: 'idf cần một tập văn bản đủ lớn thì mới phản ánh được từ nào hiếm, từ nào phổ biến.' }
      ],
      explanation: `**Bài làm mẫu.** d1 = (0, 1, 2, 0, 0, 0), d2 = (0, 0, 0, 0, 1, 2), tích vô hướng 0. Bản có cộng 1 cho tích 3, phản ánh được hai từ chung.

**Thang điểm gợi ý (10):** tách từ, lọc từ dừng, từ điển 2; hai vectơ 4; tích vô hướng và giải thích 3; bản sửa 1. Dùng log cơ số khác hoặc tf dạng tần suất vẫn được điểm nếu nhất quán.

**Hay sai:** quên lọc từ dừng; đếm df theo số lần xuất hiện. Đề theo bài tập tr.30 của slide, hai văn bản do Claude soạn; idf′ là mở rộng ngoài slide.`, ref: 'Bài 2 tr.29–30' },

    { id: 'ch02-tl3', type: 'scenario', essay: true, level: 4, tags: ['thu-thap', 'gia-tri-thieu'],
      stem: '**Tự luận (nâng cao).** Phòng tập có hai chi nhánh, cần gộp dữ liệu hội viên thành một bảng theo chuẩn: chiều cao **cm**; hạng **1, 2, 3** (1 = A là tốt nhất); **tuổi** tính tại ngày 31/12/2024. Phần mềm của chi nhánh 2 tự ghi 01/01/1900 khi nhân viên bỏ trống ngày sinh.',
      lang: 'none',
      code: `                 Chi nhánh 1      Chi nhánh 2
Chiều cao        cm               inch (1 inch = 2.54 cm)
Hạng             1, 2, 3          A, B, C
Tuổi             tuổi             ngày sinh (ngày/tháng/năm)`,
      parts: [
        { type: 'table', stem: 'Quy đổi hội viên của chi nhánh 2: cao 70 inch, hạng B, sinh 03/07/1990.', corner: '', rows: ['Chiều cao (cm)', 'Hạng', 'Tuổi'], cols: ['Giá trị'],
          mode: 'num', tol: 0.05, tols: { '1|0': 0, '2|0': 0 }, answer: { '0|0': 177.8, '1|0': 2, '2|0': 34 },
          explanation: '70 · 2.54 = 177.8. B là hạng 2. Tại 31/12/2024 đã qua sinh nhật 03/07 nên 2024 − 1990 = 34.' },
        { type: 'table', stem: 'Xử lý ba ô đáng ngờ. Mã: **DV** = sửa đơn vị rồi dùng · **TH** = coi là giá trị thiếu · **GI** = giữ nguyên', corner: '', rows: ['Chi nhánh 1 (ghi cm): chiều cao 1.72', 'Chi nhánh 2: ngày sinh 01/01/1900', 'Chi nhánh 1: chiều cao 201, đã xác nhận là vận động viên bóng rổ'], cols: ['Mã'],
          mode: 'text', answer: { '0|0': 'DV', '1|0': 'TH', '2|0': 'GI' },
          explanation: '1.72 gần như chắc chắn là mét, đổi thành 172 cm. 01/01/1900 là dấu hiệu bỏ trống, không phải người 124 tuổi. 201 cm lạ nhưng thật, là ngoại lai chứ không phải lỗi.' },
        { type: 'single', stem: 'Nên đồng nhất đơn vị trước hay tìm ngoại lai trước?', options: [
          { id: 'a', text: 'Đồng nhất trước, nếu không chiều cao inch bị coi là lạ', why: '70 đứng cạnh 170, 180 trông như ngoại lai dù hoàn toàn đúng.' },
          { id: 'b', text: 'Tìm ngoại lai trước để số ô phải quy đổi ít đi', why: 'Khi đó có thể xóa nhầm phần lớn dữ liệu của chi nhánh 2.' },
          { id: 'c', text: 'Thứ tự nào cũng cho cùng kết quả', why: 'Ngưỡng “bất thường” phụ thuộc vào dữ liệu đã cùng đơn vị hay chưa.' },
          { id: 'd', text: 'Chuẩn hóa min-max trên cột gộp trước rồi làm hai việc kia', why: 'Trộn hai đơn vị trong một min-max thì thông tin đơn vị bị che mất.' }
        ], answer: ['a'], explanation: 'So sánh chỉ có nghĩa khi các giá trị cùng đơn vị, cùng cách ghi.' }
      ],
      explanation: `**Bài làm mẫu.** Quy đổi chi nhánh 2 sang chuẩn chung → thay 01/01/1900 bằng “thiếu” → đổi 1.72 thành 172 → tìm ngoại lai, giữ 201 vì đã xác nhận → mới điền ô thiếu và chuẩn hóa.

**Thang điểm gợi ý (10):** quy đổi 3; xử lý ba ô có lý do 4; thứ tự bước và lý do 3. Chọn chuẩn khác (inch, hạng chữ, năm sinh) vẫn được điểm nếu dùng nhất quán.

**Hay sai:** xóa mọi giá trị lạ; để người 124 tuổi kéo trung bình tuổi. Bài do Claude soạn.`, ref: 'Bài 2 tr.17, 19, 21' }
  ]
});
