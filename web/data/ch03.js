/* Bài 3 – Hồi quy tuyến tính. Blueprint: design/ch03.md, design/ch03-nang-cao.md (q27–q34, tl3, tl4) · Kiểm đáp án: node web/tools/check-ch03.js
   Câu hỏi do AI soạn từ slide L3; ref ghi số trang PDF. */
DATA.add({
  id: 3, title: 'Hồi quy tuyến tính',
  summary: 'Mô hình tuyến tính, hàm mất mát, OLS, Ridge, LASSO và vai trò của λ.',
  notes: [
    { title: '1. Bài toán hồi quy và mô hình tuyến tính',
      body: `Hồi quy (regression) là học một hàm cho ra **một con số**: giá nhà, nhiệt độ, điểm thi. Có một hàm y* chưa biết; ta chỉ thấy M cặp (x_{i}, y_{i}) và tìm f sao cho f(x_{i}) ≈ y_{i}.

**Mô hình tuyến tính** với n thuộc tính:
\`\`\`math
f(x, w) = w_{0} + w_{1}x_{1} + … + w_{n}x_{n}
\`\`\`
w_{0} là hệ số chặn (bias), các w_{j} còn lại là trọng số. Dạng hàm đã cố định, nên học mô hình chính là **tìm vector w**.

**Ví dụ (tr.14):** từ 8 điểm học được f*(x) = 0.81x − 0.78. Với x = 2, dự đoán 0.81 · 2 − 0.78 = 0.84.

**Đọc hệ số:** x_{1} tăng 1 đơn vị, các thuộc tính khác giữ nguyên, thì dự đoán đổi w_{1} đơn vị.

Tóm tắt: chọn dạng hàm trước, rồi dùng dữ liệu để tìm w.`,
      pitfalls: ['Tưởng “tuyến tính” là đường thẳng theo x. Điều cần là tuyến tính theo **w**: w₀ + w₁x + w₂x² vẫn học được bằng cùng công thức, coi x² là một thuộc tính mới.',
        'Slide tr.6 và tr.14 có hai bảng số gần giống nhau. Hàm 0.81x − 0.78 khớp với bảng tr.14.'] },
    { title: '2. Mất mát, RSS và lỗi thực nghiệm',
      body: `Có vô số vector w, nên cần một thước đo để nói f tốt hơn g.

**Mất mát tại một mẫu** (y là giá trị thật, f là dự đoán):
\`\`\`math
bình phương: (y − f)^{2}  tuyệt đối: |y − f|  hinge: max{0, 1 − y · f}
\`\`\`
Hinge dành cho nhãn ±1 (Bài 6).

**Lỗi kỳ vọng** E_{x}[r(x)] là mất mát trung bình trên **mọi** x có thể gặp. Đây là thứ muốn giảm, nhưng không tính được vì không biết y* và phân bố của x. Ta thay bằng số đo trên tập học:
\`\`\`math
RSS(f) = Σ_{i} (y_{i} − f(x_{i}))^{2}  L(f, D) = RSS(f) / M
\`\`\`
L là **lỗi thực nghiệm** (empirical loss).

**Ví dụ:** ba phần dư 1, −2, 1 cho RSS = 1 + 4 + 1 = 6 và L = 2. Tổng có dấu bằng 0, dù cả ba dự đoán đều sai.

Tóm tắt: muốn giảm lỗi kỳ vọng, nhưng chỉ đo được lỗi thực nghiệm.`,
      pitfalls: ['Cộng phần dư có dấu: sai số âm và dương triệt tiêu nhau.',
        'Slide tr.11 gọi |L − E[r]| là **lỗi tổng quát hóa**. Nhiều sách lại dùng tên này cho chính E[r]; khi làm bài hãy xem đề theo cách nào.',
        'Mất mát bình phương phạt rất nặng sai số lớn, nên một điểm ngoại lai có thể kéo lệch cả đường hồi quy.'] },
    { title: '3. OLS: bình phương tối thiểu',
      body: `OLS chọn w làm RSS nhỏ nhất. Xếp dữ liệu thành ma trận A cỡ M × (n + 1), dòng i là (1, x_{i1}, …, x_{in}). Cho đạo hàm của RSS bằng 0:
\`\`\`math
A^{T}A w = A^{T}y  →  w* = (A^{T}A)^{−1} A^{T}y
\`\`\`
**Một thuộc tính** thì hệ chỉ có hai ẩn:
\`\`\`math
A^{T}A = [ M, Σx ; Σx, Σx^{2} ]  A^{T}y = [ Σy ; Σxy ]
D = M · Σx^{2} − (Σx)^{2}
w_{0} = (Σx^{2} · Σy − Σx · Σxy) / D  w_{1} = (M · Σxy − Σx · Σy) / D
\`\`\`
**Ví dụ:** ba điểm (0, 1), (1, 1), (2, 4). M = 3, Σx = 3, Σx^{2} = 5, Σy = 6, Σxy = 9.
\`\`\`math
D = 3 · 5 − 3^{2} = 6
w_{0} = (5 · 6 − 3 · 9) / 6 = 0.5  w_{1} = (3 · 9 − 3 · 6) / 6 = 1.5
\`\`\`
**Tự kiểm:** khi có w_{0}, tổng phần dư luôn bằng 0. Ở đây 0.5 − 1 + 0.5 = 0.

Tóm tắt: lập A có cột 1, tính A^{T}A và A^{T}y, giải hệ.`,
      pitfalls: ['Quên cột 1: đường thẳng bị ép đi qua gốc tọa độ, w₁ ra số khác hẳn.',
        'Nghịch đảo [a b; c d] là [d −b; −c a] / (ad − bc): đổi chỗ a với d **và** đổi dấu b, c.',
        'Lẫn Σx² (tổng các bình phương) với (Σx)² (bình phương của tổng).'] },
    { title: '4. Khi nào OLS gặp khó',
      body: `**A^{T}A không khả nghịch.** Xảy ra khi các cột của A phụ thuộc tuyến tính, tức một thuộc tính suy ra được từ các thuộc tính khác. Khi đó có **vô số** w cùng cho RSS nhỏ nhất. Các trường hợp thường gặp:
• hai cột cùng thông tin khác đơn vị (cm và m);
• một thuộc tính là tổng hoặc hiệu của thuộc tính khác;
• một thuộc tính là hằng số, trùng ý với cột 1;
• ít mẫu hơn số ẩn: M < n + 1.

**Tốn tính toán.** Nghịch đảo ma trận rất nặng khi có nhiều thuộc tính.

**Dễ overfitting.** OLS chỉ nhìn lỗi trên tập học. Với M = n + 1 và A khả nghịch, RSS bằng 0 cho **mọi** y, kể cả y toàn nhiễu.

**Ví dụ:** x_{2} = 2x_{1} và y = 4x_{1}, không có w_{0}. Cả (4, 0), (0, 2) và (2, 1) đều cho RSS = 0.

Tóm tắt: cột phụ thuộc hoặc quá ít mẫu thì OLS không có nghiệm duy nhất; RSS = 0 chưa phải tin vui.`,
      pitfalls: ['Nói “OLS vô nghiệm” khi AᵀA suy biến. Chính xác là không có nghiệm **duy nhất**, nên không dùng được công thức nghịch đảo.',
        'Tưởng hai **mẫu** trùng nhau làm suy biến. Vấn đề nằm ở **cột** (thuộc tính), không ở dòng.',
        'Slide tr.15 viết “A will be singular”. A thường không vuông; nên hiểu là các cột của A phụ thuộc tuyến tính.'] },
    { title: '5. Ridge: thêm phạt L2',
      body: `Ridge vừa muốn khớp dữ liệu vừa muốn w nhỏ:
\`\`\`math
w* = arg min RSS(w) + λ · ‖w‖_{2}^{2} = (A^{T}A + λI)^{−1} A^{T}y  (λ > 0)
\`\`\`
Cộng λ vào đường chéo làm ma trận **luôn khả nghịch**, nên nghiệm luôn có và duy nhất.

**Ví dụ:** lấy lại ba điểm (0, 1), (1, 1), (2, 4), λ = 1, phạt cả w_{0}.
\`\`\`math
A^{T}A + I = [ 4, 3 ; 3, 6 ],  D = 24 − 9 = 15
w_{0} = (6 · 6 − 3 · 9) / 15 = 0.6  w_{1} = (4 · 9 − 3 · 6) / 15 = 1.2
\`\`\`
OLS cho (0.5, 1.5). ‖w‖^{2} giảm từ 2.5 xuống 1.8, dù riêng w_{0} lại tăng.

**Không phạt w_{0}** (tr.19 khuyên): với một thuộc tính, gọi x_{tb}, y_{tb} là trung bình của x và y, đặt S_{xx} = Σ(x − x_{tb})^{2}, S_{xy} = Σ(x − x_{tb})(y − y_{tb}) thì
\`\`\`math
w_{1} = S_{xy} / (S_{xx} + λ)  w_{0} = y_{tb} − w_{1} · x_{tb}
\`\`\`
Tóm tắt: Ridge = OLS cộng λ trên đường chéo.`,
      pitfalls: ['Trừ λ thay vì cộng.',
        'Không xem đề có phạt w₀ hay không: hai cách cho hai đáp án khác nhau. Công thức tr.16–18 phạt cả w₀, còn ghi chú tr.19 khuyên bỏ.',
        'Thư viện scikit-learn không phạt hệ số chặn, nên kết quả khác công thức tr.18.'] },
    { title: '6. λ điều khiển điều gì',
      body: `λ là nút vặn giữa **khớp tập học** và **giữ w gọn**.
\`\`\`
λ -> 0        nghiệm tiến về OLS (khi OLS có nghiệm duy nhất)
λ tăng        RSS tập học không giảm, ‖w‖ không tăng
λ -> vô cùng  các hệ số bị phạt tiến về 0, mô hình quá đơn giản
\`\`\`
**Hai cách viết tương đương (tr.17):** phạt λ‖w‖^{2}, hoặc giới hạn ‖w‖^{2} ≤ t. λ lớn ứng với t nhỏ.

**Chọn λ:** thử nhiều giá trị, giữ giá trị có lỗi nhỏ nhất trên dữ liệu **không dùng để học** (tập validation). RSS tập học luôn nghiêng về λ nhỏ nhất.

**Ví dụ (tr.20):** trên 30 mẫu mới, Ridge có lỗi 0.492, OLS 0.521.

**Đồ thị tr.21:** khi λ tăng, mọi đường hệ số cuối cùng về 0, nhưng ở giữa có đường đổi dấu (S2, S3), không phải đường nào cũng đi thẳng về 0.

Tóm tắt: λ không học từ RSS tập học mà chọn bằng dữ liệu khác.`,
      pitfalls: ['Tưởng **từng** hệ số đều nhỏ đi. Ở bảng tr.20, gleason đi từ −0.021 (OLS) sang 0.040 (Ridge). Thứ co lại là ‖w‖.',
        'Tưởng λ càng lớn càng chống overfitting tốt. Quá lớn thì mô hình không học được gì.',
        'Dòng “Test RSS” ở tr.20 và tr.24 có lẽ là lỗi trung bình chứ không phải tổng trên 30 mẫu (suy luận từ độ lớn). Cách so sánh các phương pháp không đổi.'] },
    { title: '7. LASSO: co và chọn thuộc tính',
      body: `LASSO thay phạt L2 bằng L1:
\`\`\`math
w* = arg min RSS(w) + λ · ‖w‖_{1},  ‖w‖_{1} = Σ |w_{j}|
\`\`\`
**Khác biệt chính:** LASSO thường cho nghiệm **thưa** (sparse), nhiều hệ số **đúng bằng 0**. Vì vậy nó vừa co hệ số vừa chọn thuộc tính.

**Vì sao thưa (tr.23):** miền |w_{1}| + |w_{2}| ≤ t là hình thoi, có đỉnh nằm trên trục tọa độ. Đường mức của RSS hay chạm đúng đỉnh, tại đó một hệ số bằng 0. Miền của Ridge là hình tròn, không có góc.

**Cái giá:** |w| không khả vi tại 0, nên nói chung không có công thức nghiệm gọn như Ridge, phải dùng thuật toán lặp.
\`\`\`
              OLS           Ridge            LASSO
Phạt          không         λ‖w‖₂²           λ‖w‖₁
Nghiệm        công thức     công thức        thuật toán lặp
Duy nhất      khi AᵀA       luôn (λ > 0)     không chắc
              khả nghịch
Hệ số = 0     hiếm          hiếm             thường có
\`\`\`
**Ví dụ (tr.24):** LASSO bỏ age, lcp, gleason, pgg45 và có lỗi 0.479, thấp nhất trong ba phương pháp trên bộ dữ liệu đó.

Tóm tắt: cần mô hình ít thuộc tính thì nghĩ tới LASSO.`,
      pitfalls: ['Tưởng Ridge cũng đưa hệ số về đúng 0. Ridge chỉ làm chúng nhỏ. Số 0.000 của lcp ở tr.20 là giá trị rất nhỏ sau khi làm tròn.',
        'Kết luận thuộc tính có hệ số 0 là vô ích: có thể thông tin của nó đã nằm trong thuộc tính khác.',
        'Lẫn ‖w‖₂ với ‖w‖₂²: Ridge phạt **bình phương** của chuẩn.'] }
  ],
  questions: [
    { id: 'ch03-q01', type: 'single', level: 1, tags: ['hoi-quy'],
      stem: 'Đã chọn mô hình tuyến tính f(x, w) = w_{0} + w_{1}x_{1} + … + w_{n}x_{n}. Khi đó “học mô hình từ tập D” nghĩa là tìm gì?',
      options: [
        { id: 'a', text: 'Vector hệ số w = (w_{0}, w_{1}, …, w_{n})', why: 'Dạng hàm đã cố định, chỉ còn w là chưa biết.' },
        { id: 'b', text: 'Công thức chính xác của hàm y* chưa biết', why: 'Ta chỉ xấp xỉ y*, không tìm được chính nó.' },
        { id: 'c', text: 'Số thuộc tính n phù hợp với tập D', why: 'n do dữ liệu quy định, có trước khi học.' },
        { id: 'd', text: 'Giá trị x_{i} của các mẫu trong tập D', why: 'Các x là dữ liệu đã cho, không phải ẩn.' }
      ], answer: ['a'],
      explanation: 'Mỗi vector w ứng với một hàm. Học mô hình tuyến tính tương đương với tìm w.', ref: 'Bài 3 tr.5' },

    { id: 'ch03-q02', type: 'multi', level: 2, partial: true, tags: ['hoi-quy'],
      stem: 'Slide lưu ý f(x, w) có thể **không** tuyến tính theo x. Những hàm nào dưới đây vẫn tuyến tính theo **w**, nên học được bằng OLS sau khi tạo thuộc tính mới?',
      options: [
        { id: 'a', text: 'w_{0} + w_{1}x + w_{2}x^{2}', why: 'Đặt thuộc tính mới x₂ = x². Theo w vẫn là tổng có trọng số.' },
        { id: 'b', text: 'w_{0} + w_{1} · ln x (với x > 0)', why: 'Đặt thuộc tính mới là ln x.' },
        { id: 'c', text: 'w_{0} + x^{w_{1}}', why: 'w₁ nằm ở số mũ, không phải hệ số nhân.' },
        { id: 'd', text: 'w_{0} + sin(w_{1}x)', why: 'w₁ nằm trong hàm sin.' },
        { id: 'e', text: 'w_{0} + w_{1}x_{1}x_{2}', why: 'Đặt thuộc tính mới là tích x₁x₂.' }
      ], answer: ['a', 'b', 'e'],
      explanation: 'Cách thử: coi x là số đã biết, hàm có dạng w_{0} + w_{1} · (số) + w_{2} · (số) hay không. Nếu có, chỉ cần thay cột của A bằng các số đó.', ref: 'Bài 3 tr.5' },

    { id: 'ch03-q03', type: 'table', level: 2, tags: ['hoi-quy'],
      stem: 'Mô hình đã học: f(z) = 3 + 2z_{1} − 0.5z_{2}. Tính dự đoán cho ba mẫu mới.',
      corner: 'Mẫu (z₁, z₂)', rows: ['(1, 4)', '(0, −2)', '(2.5, 3)'], cols: ['Dự đoán'],
      mode: 'num', tol: 0.01, answer: { '0|0': 3, '1|0': 4, '2|0': 6.5 },
      explanation: `\`\`\`math
3 + 2 · 1 − 0.5 · 4 = 3
3 + 2 · 0 − 0.5 · (−2) = 4
3 + 2 · 2.5 − 0.5 · 3 = 6.5
\`\`\`
Ra 0, 1, 3.5 là do quên w_{0} = 3.`, ref: 'Bài 3 tr.7' },

    { id: 'ch03-q04', type: 'table', level: 2, tags: ['ham-mat-mat'],
      stem: 'Tính ba loại mất mát tại từng mẫu, với y là giá trị thật và f là dự đoán. Hinge là max{0, 1 − y · f}.',
      corner: 'Mẫu', rows: ['y = 1, f = 0.5', 'y = −1, f = 0.2', 'y = 1, f = 2.5'], cols: ['Bình phương', 'Tuyệt đối', 'Hinge'],
      mode: 'num', tol: 0.01, answer: { '0|0': 0.25, '0|1': 0.5, '0|2': 0.5, '1|0': 1.44, '1|1': 1.2, '1|2': 1.2, '2|0': 2.25, '2|1': 1.5, '2|2': 0 },
      explanation: 'Dòng 3: 1 − 1 · 2.5 = −1.5 nên hinge lấy 0. Với nhãn ±1, dự đoán 2.5 cho nhãn 1 là đúng phía và chắc chắn, hinge không phạt. Mất mát bình phương lại phạt 2.25 vì chỉ quan tâm khoảng cách tới 1. Do đó hinge hợp với phân lớp, không hợp với hồi quy.', ref: 'Bài 3 tr.9' },

    { id: 'ch03-q05', type: 'single', level: 2, tags: ['ham-mat-mat'],
      stem: 'Mục tiêu của việc học là tối thiểu lỗi kỳ vọng E_{x}[r(x)] trên toàn bộ không gian. Vì sao không giải trực tiếp bài toán này?',
      options: [
        { id: 'a', text: 'Vì không biết y*(x) ở các x chưa thấy, cũng không biết phân bố của x', why: 'Kỳ vọng lấy trên mọi x, còn ta chỉ có M mẫu.' },
        { id: 'b', text: 'Vì mất mát bình phương không có đạo hàm nên không tìm được cực tiểu', why: 'Mất mát bình phương khả vi ở mọi điểm; OLS dựa đúng vào điều này.' },
        { id: 'c', text: 'Vì lỗi kỳ vọng luôn bằng lỗi thực nghiệm nên tính thêm là thừa', why: 'Hai đại lượng thường khác nhau; lỗi thực nghiệm chỉ là xấp xỉ.' },
        { id: 'd', text: 'Vì tập các hàm tuyến tính không chứa hàm nào có lỗi hữu hạn', why: 'Tập này có vô số hàm và lỗi của chúng không nhất thiết vô hạn.' }
      ], answer: ['a'],
      explanation: 'Slide tr.10 để câu “(Why?)” cho người học. Trả lời: thiếu thông tin về y* và phân bố của x. Vì vậy ta tối thiểu lỗi thực nghiệm L(f, D) = RSS/M trên các mẫu đang có.', ref: 'Bài 3 tr.10–11' },

    { id: 'ch03-q06', type: 'table', level: 3, tags: ['ham-mat-mat'],
      stem: 'So sánh hai hàm f(x) = 1 + x và g(x) = 2x trên tập D dưới đây. Tính RSS và lỗi thực nghiệm L = RSS/M.',
      lang: 'none',
      code: `x:  0  1  2  3
y:  1  2  1  5`,
      corner: 'Hàm', rows: ['f(x) = 1 + x', 'g(x) = 2x'], cols: ['RSS', 'L'],
      mode: 'num', tol: 0.01, answer: { '0|0': 5, '0|1': 1.25, '1|0': 11, '1|1': 2.75 },
      explanation: `\`\`\`
f đoán 1 2 3 4   phần dư 0 0 -2  1   RSS = 4 + 1 = 5
g đoán 0 2 4 6   phần dư 1 0 -3 -1   RSS = 1 + 9 + 1 = 11
\`\`\`
Theo RSS, f tốt hơn g **trên tập D**. Ra 3 và 5 là do cộng trị tuyệt đối; ra −1 và −3 là do cộng phần dư có dấu.`, ref: 'Bài 3 tr.8, 11' },

    { id: 'ch03-q07', type: 'single', level: 1, tags: ['ham-mat-mat'],
      stem: 'L(f, D) = RSS(f)/M. Theo cách gọi của **slide**, đại lượng |L(f, D) − E_{x}[r(x)]| là gì?',
      options: [
        { id: 'a', text: 'Lỗi tổng quát hóa của f', why: 'Độ lệch giữa lỗi đo trên D và lỗi trên toàn không gian.' },
        { id: 'b', text: 'Lỗi thực nghiệm của f', why: 'Lỗi thực nghiệm là riêng L(f, D).' },
        { id: 'c', text: 'Mất mát tuyệt đối của f', why: 'Mất mát tuyệt đối là |y − f| tại một mẫu.' },
        { id: 'd', text: 'Hằng số chính quy hóa của f', why: 'Đó là λ của Ridge và LASSO.' }
      ], answer: ['a'],
      explanation: 'Lưu ý: nhiều sách dùng “generalization error” cho chính E_{x}[r(x)]. Câu này hỏi theo slide.', ref: 'Bài 3 tr.11' },

    { id: 'ch03-q08', type: 'table', level: 2, tags: ['ols'],
      stem: 'Tập học có ba điểm (x, y): (1, 2), (2, 3), (4, 7). Mô hình f(x) = w_{0} + w_{1}x, mỗi dòng của A là (1, x_{i}). Điền A^{T}A và A^{T}y.',
      corner: '', rows: ['Dòng 1', 'Dòng 2'], cols: ['A^{T}A, cột 1', 'A^{T}A, cột 2', 'A^{T}y'],
      mode: 'num', tol: 0, answer: { '0|0': 3, '0|1': 7, '0|2': 12, '1|0': 7, '1|1': 21, '1|2': 36 },
      explanation: `\`\`\`math
A^{T}A = [ M, Σx ; Σx, Σx^{2} ] = [ 3, 7 ; 7, 21 ]
A^{T}y = [ Σy ; Σxy ] = [ 12 ; 2 + 6 + 28 ] = [ 12 ; 36 ]
\`\`\`
Σx^{2} = 1 + 4 + 16 = 21, không phải (Σx)^{2} = 49.`, ref: 'Bài 3 tr.12' },

    { id: 'ch03-q09', type: 'table', level: 3, tags: ['ols'],
      stem: 'Dùng OLS học f(x) = w_{0} + w_{1}x từ dữ liệu sau, rồi dự đoán tại x = 5. Làm tròn 2 chữ số.',
      lang: 'none',
      code: `x:  0  1  2  3  4
y:  1  3  2  5  4`,
      corner: '', rows: ['Kết quả'], cols: ['w_{0}', 'w_{1}', 'f(5)'],
      mode: 'num', tol: 0.01, answer: { '0|0': 1.4, '0|1': 0.8, '0|2': 5.4 },
      explanation: `M = 5, Σx = 10, Σx^{2} = 30, Σy = 15, Σxy = 38.
\`\`\`math
D = 5 · 30 − 10^{2} = 50
w_{0} = (30 · 15 − 10 · 38) / 50 = 1.4
w_{1} = (5 · 38 − 10 · 15) / 50 = 0.8
f(5) = 1.4 + 0.8 · 5 = 5.4
\`\`\`
Ra w_{1} = 38/30 ≈ 1.27 là do quên cột 1, tức ép đường thẳng đi qua gốc tọa độ.`, ref: 'Bài 3 tr.12–14' },

    { id: 'ch03-q10', type: 'cloze', level: 2, tags: ['ols'],
      stem: 'Điền vào đoạn Python (numpy) cài OLS. `X` có M dòng, n cột, **chưa** có cột 1; `y` là vector M phần tử; `x_new` là một mẫu mới gồm n số.',
      code: `import numpy as np

A = np.hstack([{{b1}}, X])
w = np.linalg.inv({{b2}}) @ ({{b3}})
y_new = {{b4}}`,
      blanks: [
        { id: 'b1', choices: ['np.ones((M, 1))', 'np.zeros((M, 1))', 'np.eye(M)'], answer: 'np.ones((M, 1))' },
        { id: 'b2', choices: ['A.T @ A', 'A @ A.T', 'A.T + A'], answer: 'A.T @ A' },
        { id: 'b3', choices: ['A.T @ y', 'A @ y', 'X.T @ y'], answer: 'A.T @ y' },
        { id: 'b4', choices: ['w[0] + x_new @ w[1:]', 'x_new @ w[1:]', 'x_new @ w'], answer: 'w[0] + x_new @ w[1:]' }
      ],
      explanation: 'Cột 1 [1] để có w_{0}. A^{T}A [2] cỡ (n + 1) × (n + 1), còn A · A^{T} cỡ M × M. X.T @ y ở chỗ [3] chỉ có n phần tử, thiếu Σy. Ở chỗ [4], bỏ w[0] là quên hệ số chặn, còn x_new @ w thì lệch số chiều. Slide không có code; đoạn này viết theo mã giả tr.13.', ref: 'Bài 3 tr.13' },

    { id: 'ch03-q11', type: 'order', level: 2, tags: ['ols'],
      stem: 'Sắp xếp các bước dẫn ra công thức nghiệm của OLS.',
      items: [
        { id: 'a', text: 'Lập A có cột 1 đầu tiên, và vector y' },
        { id: 'b', text: 'Viết RSS theo w: RSS(w) = ‖y − Aw‖^{2}' },
        { id: 'c', text: 'Lấy gradient theo w: −2A^{T}(y − Aw)' },
        { id: 'd', text: 'Cho gradient bằng 0, được A^{T}A w = A^{T}y' },
        { id: 'e', text: 'Nhân hai vế với (A^{T}A)^{−1}, được w*' }
      ], answerOrder: ['a', 'b', 'c', 'd', 'e'],
      explanation: 'Bước cuối cần A^{T}A khả nghịch. Khi không khả nghịch, phương trình ở bước 4 vẫn đúng nhưng có vô số nghiệm.', ref: 'Bài 3 tr.12' },

    { id: 'ch03-q12', type: 'multi', level: 3, partial: true, tags: ['ols'],
      stem: 'Mô hình có w_{0}, nên A luôn có cột 1. Trường hợp nào làm A^{T}A **không** khả nghịch?',
      options: [
        { id: 'a', text: 'Hai thuộc tính: chiều cao tính bằng cm và chính chiều cao đó tính bằng m', why: 'Cột này bằng 100 lần cột kia.' },
        { id: 'b', text: 'Hai thuộc tính x và x^{2}, với x nhận bốn giá trị 1, 2, 3, 4', why: 'x² phụ thuộc x nhưng không **tuyến tính**; ba cột 1, x, x² độc lập.' },
        { id: 'c', text: 'Có 3 mẫu và 5 thuộc tính', why: 'Sáu ẩn nhưng chỉ ba dòng, hạng của A tối đa là 3.' },
        { id: 'd', text: 'Một thuộc tính, bốn mẫu có x = 1, 2, 3, 3, trong đó hai mẫu cuối trùng hệt nhau', why: 'Trùng dòng không sao. Cột x vẫn không tỉ lệ với cột 1.' },
        { id: 'e', text: 'Một thuộc tính, mọi mẫu đều có x = 7', why: 'Cột x bằng 7 lần cột 1.' }
      ], answer: ['a', 'c', 'e'],
      explanation: 'A^{T}A khả nghịch khi và chỉ khi các **cột** của A độc lập tuyến tính. Nhìn cột, kể cả cột 1; và cần ít nhất n + 1 mẫu.', ref: 'Bài 3 tr.15' },

    { id: 'ch03-q13', type: 'single', level: 3, tags: ['ols'],
      stem: 'Một nhóm có 6 mẫu và 5 thuộc tính, mô hình có w_{0}, ma trận A khả nghịch. OLS cho RSS = 0 trên tập học. Kết luận nào đúng?',
      options: [
        { id: 'a', text: 'RSS = 0 là điều chắc chắn xảy ra ở đây với bất kỳ y nào, nên chưa nói gì về dữ liệu mới', why: 'Sáu phương trình, sáu ẩn, A khả nghịch: Aw = y luôn có nghiệm.' },
        { id: 'b', text: 'Mô hình không có lỗi trên tập học nên sẽ dự đoán rất tốt trên dữ liệu mới', why: 'Đây chính là lỗi nhìn vào lỗi tập học. Mô hình khớp được cả nhiễu.' },
        { id: 'c', text: 'Hàm y* thật sự là hàm tuyến tính, vì một hàm tuyến tính đã đi qua mọi điểm', why: 'Thay y bằng các số ngẫu nhiên thì vẫn khớp hoàn toàn.' },
        { id: 'd', text: 'Chắc chắn đã tính sai, vì OLS không bao giờ đạt RSS bằng 0 trên dữ liệu thật', why: 'OLS đạt 0 khi đủ ẩn để đi qua mọi điểm.' }
      ], answer: ['a'],
      explanation: 'M = n + 1 = 6 nên A là ma trận vuông. Đây là trường hợp cực đoan của “OLS likely tends to overfitting”: số ẩn đủ để thuộc lòng dữ liệu.', ref: 'Bài 3 tr.15' },

    { id: 'ch03-q14', type: 'single', level: 1, tags: ['ridge'],
      stem: 'Ridge tìm w làm nhỏ nhất đại lượng nào (λ > 0)?',
      options: [
        { id: 'a', text: 'RSS + λ · ‖w‖_{2}^{2}', why: 'Đúng công thức (2) của slide.' },
        { id: 'b', text: 'RSS + λ · ‖w‖_{1}', why: 'Đây là LASSO.' },
        { id: 'c', text: 'RSS − λ · ‖w‖_{2}^{2}', why: 'Dấu trừ sẽ **thưởng** cho w lớn.' },
        { id: 'd', text: 'RSS, với điều kiện ‖w‖_{2}^{2} ≥ t', why: 'Dạng ràng buộc của Ridge là ≤ t, giới hạn phía trên.' }
      ], answer: ['a'],
      explanation: 'Số hạng phạt λ‖w‖^{2} giữ cho w không lớn. Dạng tương đương: tối thiểu RSS với ‖w‖^{2} ≤ t.', ref: 'Bài 3 tr.16–17' },

    { id: 'ch03-q15', type: 'table', level: 3, tags: ['ridge'],
      stem: 'Dữ liệu: (0, 1), (1, 2), (2, 6). Học f(x) = w_{0} + w_{1}x bằng Ridge với λ = 1, **phạt cả w_{0}** theo công thức tr.18. Làm tròn 2 chữ số.',
      corner: '', rows: ['Ridge, λ = 1'], cols: ['w_{0}', 'w_{1}'],
      mode: 'num', tol: 0.01, answer: { '0|0': 0.8, '0|1': 1.93 },
      explanation: `M = 3, Σx = 3, Σx^{2} = 5, Σy = 9, Σxy = 14.
\`\`\`math
A^{T}A + λI = [ 4, 3 ; 3, 6 ],  D = 24 − 9 = 15
w_{0} = (6 · 9 − 3 · 14) / 15 = 0.8
w_{1} = (4 · 14 − 3 · 9) / 15 = 29/15 ≈ 1.93
\`\`\`
OLS cho (0.5, 2.5). ‖w‖^{2} giảm từ 6.5 xuống khoảng 4.38, nhưng riêng w_{0} tăng: Ridge co **cả vector**, không hứa co từng hệ số. Ra (1.33, 1.67) là do bỏ phạt w_{0}.`, ref: 'Bài 3 tr.18' },

    { id: 'ch03-q16', type: 'table', level: 3, tags: ['ridge'],
      stem: `Ridge **không phạt w_{0}**, một thuộc tính. Khi đó:
\`\`\`math
w_{1} = S_{xy} / (S_{xx} + λ),  w_{0} = y_{tb} − w_{1} · x_{tb}
S_{xx} = Σ(x − x_{tb})^{2},  S_{xy} = Σ(x − x_{tb})(y − y_{tb})
\`\`\`
(x_{tb}, y_{tb} là trung bình của x và y.) Tính hệ số theo λ. Dòng cuối điền giá trị giới hạn.`,
      lang: 'none',
      code: `x:  1  2  3  4  5
y:  2  4  3  7  9`,
      corner: 'λ', rows: ['λ = 7', 'λ = 24', 'λ → ∞'], cols: ['w_{1}', 'w_{0}'],
      mode: 'num', tol: 0.01, answer: { '0|0': 1, '0|1': 2, '1|0': 0.5, '1|1': 3.5, '2|0': 0, '2|1': 5 },
      explanation: `x_{tb} = 3, y_{tb} = 5, S_{xx} = 10, S_{xy} = 17.
\`\`\`math
λ = 7:  w_{1} = 17/17 = 1,  w_{0} = 5 − 3 = 2
λ = 24: w_{1} = 17/34 = 0.5,  w_{0} = 5 − 1.5 = 3.5
λ → ∞:  w_{1} → 0,  w_{0} → y_{tb} = 5
\`\`\`
Vì w_{0} không bị phạt, nó không về 0 mà về trung bình của y: mô hình đoán y_{tb} cho mọi x.`, ref: 'Bài 3 tr.19, 21' },

    { id: 'ch03-q17', type: 'single', level: 2, tags: ['ridge'],
      stem: 'Ridge viết được theo hai cách: (2) RSS + λ‖w‖^{2}, và (3) RSS với điều kiện ‖w‖^{2} ≤ t. Nếu nghiệm đang nằm trên biên của ràng buộc và ta **tăng λ**, thì t tương ứng thế nào?',
      options: [
        { id: 'a', text: 'Giảm, vì phạt nặng hơn tương ứng với vùng cho phép hẹp hơn', why: 'λ lớn làm ‖w*‖² nhỏ, và t tương ứng chính là ‖w*‖².' },
        { id: 'b', text: 'Tăng, vì λ và t cùng đo mức độ phạt đối với các hệ số', why: 't đo mức **cho phép**, ngược với mức phạt.' },
        { id: 'c', text: 'Không đổi, vì hai bài toán tương đương với mọi cặp λ và t', why: 'Mỗi λ ứng với một t riêng (“for some constant t”).' },
        { id: 'd', text: 'Luôn bằng λ, vì đó là cùng một hằng số viết theo hai cách', why: 'λ và t là hai đại lượng khác nhau, phụ thuộc dữ liệu.' }
      ], answer: ['a'],
      explanation: 'λ lớn ↔ t nhỏ ↔ không gian tìm kiếm hẹp hơn ↔ w gọn hơn.', ref: 'Bài 3 tr.17' },

    { id: 'ch03-q18', type: 'single', level: 3, tags: ['ridge'],
      stem: 'Học Ridge với nhiều λ, đo RSS trên tập học và trên tập validation riêng (cùng một cách chia). Nên chọn λ nào?',
      lang: 'none',
      code: `λ       RSS học   RSS validation
0         10.2         15.1
0.1       10.9         13.6
1         12.8         11.9
10        19.5         14.2
100       48.0         41.0`,
      options: [
        { id: 'a', text: 'λ = 1', why: 'RSS validation nhỏ nhất: 11.9.' },
        { id: 'b', text: 'λ = 0', why: 'RSS học nhỏ nhất, nhưng tập học luôn nghiêng về λ nhỏ nhất.' },
        { id: 'c', text: 'λ = 0.1', why: 'Tổng hai cột nhỏ nhất (24.5), nhưng cộng RSS học vào là đưa thiên lệch trở lại.' },
        { id: 'd', text: 'λ = 100', why: 'Phạt mạnh nhất. Cả hai RSS đều rất lớn: mô hình quá đơn giản.' }
      ], answer: ['a'],
      explanation: 'RSS học tăng dần theo λ, đúng như lý thuyết. RSS validation giảm rồi tăng: bên trái là overfitting, bên phải là phạt quá tay. Cách chia dữ liệu và kiểm tra chéo học ở Bài 7.', ref: 'Bài 3 tr.18, 21' },

    { id: 'ch03-q19', type: 'multi', level: 2, partial: true, tags: ['ridge'],
      stem: 'Khi **tăng λ** trong Ridge (λ > 0, phạt mọi hệ số), phát biểu nào đúng với mọi tập dữ liệu?',
      options: [
        { id: 'a', text: 'RSS trên tập học không giảm', why: 'Càng ưu tiên w nhỏ thì càng ít ưu tiên khớp dữ liệu.' },
        { id: 'b', text: '‖w*‖_{2} không tăng', why: 'Phạt nặng hơn không thể làm chuẩn của nghiệm lớn lên.' },
        { id: 'c', text: 'Trị tuyệt đối của từng hệ số đều không tăng', why: 'Sai: ở tr.20, gleason đi từ 0.021 lên 0.040 khi chuyển từ OLS sang Ridge.' },
        { id: 'd', text: 'Lỗi trên dữ liệu mới không tăng', why: 'λ quá lớn làm mô hình quá đơn giản, lỗi tăng lại.' },
        { id: 'e', text: 'A^{T}A + λI luôn khả nghịch', why: 'Đúng với mọi λ > 0, kể cả khi AᵀA suy biến.' }
      ], answer: ['a', 'b', 'e'],
      explanation: 'Ridge bảo đảm về **cả vector** và về tập học, không bảo đảm về từng hệ số hay về dữ liệu mới. Vì vậy slide ghi: khả năng dự đoán phụ thuộc nhiều vào việc chọn λ.', ref: 'Bài 3 tr.18, 20' },

    { id: 'ch03-q20', type: 'single', level: 2, tags: ['lasso'],
      stem: 'Bảng tr.24 so sánh hệ số học được từ dữ liệu ung thư. Ở cột LASSO, các dòng age, lcp, gleason, pgg45 để trống. Hiểu thế nào là đúng?',
      options: [
        { id: 'a', text: 'Hệ số bằng 0; mô hình LASSO này không dùng bốn thuộc tính đó khi dự đoán', why: 'Đây là nghiệm thưa; slide chú thích “Some weights are 0”.' },
        { id: 'b', text: 'Bốn thuộc tính bị thiếu dữ liệu nên LASSO không ước lượng được hệ số', why: 'OLS và Ridge học từ cùng tập và có đủ hệ số.' },
        { id: 'c', text: 'Đã chứng minh được bốn thuộc tính không liên quan gì tới bệnh', why: 'Quá mức. Slide chỉ nói “may not be important”; thông tin có thể trùng với thuộc tính khác.' },
        { id: 'd', text: 'Hệ số quá lớn nên bị cắt khỏi bảng để dễ so sánh với hai cột kia', why: 'LASSO co hệ số, không làm chúng rất lớn.' }
      ], answer: ['a'],
      explanation: 'LASSO vừa co vừa chọn thuộc tính. Kết quả chọn phụ thuộc λ và mẫu dữ liệu, nên là gợi ý để xem xét, không phải kết luận nhân quả.', ref: 'Bài 3 tr.23–24' },

    { id: 'ch03-q21', type: 'table', level: 3, tags: ['ridge', 'lasso'],
      stem: 'Hai vector w = (w_{0}, w_{1}, w_{2}) có cùng RSS = 6. Với λ = 2 và **phạt cả w_{0}**, tính giá trị hàm mục tiêu của Ridge và của LASSO.',
      corner: 'Vector', rows: ['A = (1, 3, 0)', 'B = (1, 2, 2)'], cols: ['Mục tiêu Ridge', 'Mục tiêu LASSO'],
      mode: 'num', tol: 0.01, answer: { '0|0': 26, '0|1': 14, '1|0': 24, '1|1': 16 },
      explanation: `\`\`\`math
Ridge A: 6 + 2 · (1 + 9 + 0) = 26  LASSO A: 6 + 2 · (1 + 3 + 0) = 14
Ridge B: 6 + 2 · (1 + 4 + 4) = 24  LASSO B: 6 + 2 · (1 + 2 + 2) = 16
\`\`\`
Cùng độ khớp, Ridge thích **B** (chia đều cho hai hệ số) còn LASSO thích **A** (có hệ số 0). Ra 12.32 và 12 ở Ridge là do quên bình phương chuẩn.`, ref: 'Bài 3 tr.16, 22' },

    { id: 'ch03-q22', type: 'single', level: 2, tags: ['lasso'],
      stem: 'Theo hình ở tr.23, vì sao LASSO hay cho hệ số đúng bằng 0, còn Ridge thì không?',
      options: [
        { id: 'a', text: 'Miền L1 có đỉnh nằm trên các trục, nên điểm chạm hay rơi vào đỉnh; miền L2 tròn, không có góc', why: 'Tại đỉnh nằm trên trục, một tọa độ bằng 0.' },
        { id: 'b', text: 'Miền L1 luôn nhỏ hơn miền L2, nên mọi hệ số đều bị ép về gần gốc tọa độ', why: 'Kích thước do t quyết định. Nhỏ lại thì hệ số nhỏ, chưa chắc bằng đúng 0.' },
        { id: 'c', text: 'Miền L1 không chứa gốc tọa độ, nên nghiệm buộc phải nằm trên một trục', why: 'Cả hai miền đều chứa gốc tọa độ.' },
        { id: 'd', text: 'LASSO làm tròn các hệ số nhỏ về 0 sau khi học, còn Ridge giữ nguyên', why: 'Số 0 là nghiệm của bài toán tối ưu, không phải kết quả làm tròn.' }
      ], answer: ['a'],
      explanation: 'Nghiệm là điểm đầu tiên mà đường mức của RSS chạm miền ràng buộc. Hình thoi có góc trên trục nên hay bị chạm ở góc. “Hay” không có nghĩa là luôn luôn.', ref: 'Bài 3 tr.23' },

    { id: 'ch03-q23', type: 'single', level: 2, tags: ['lasso'],
      stem: 'Vì sao huấn luyện LASSO cần thuật toán phức tạp hơn Ridge?',
      options: [
        { id: 'a', text: '|w_{j}| không có đạo hàm tại 0, nên không thể chỉ cho gradient bằng 0 rồi giải như Ridge', why: 'Mà 0 lại chính là chỗ nhiều hệ số rơi vào.' },
        { id: 'b', text: 'LASSO có nhiều hệ số hơn Ridge trên cùng dữ liệu, nên ma trận cần nghịch đảo lớn hơn', why: 'Cả hai đều có n + 1 hệ số.' },
        { id: 'c', text: 'LASSO không dùng RSS, nên không tận dụng được các ma trận A và y đã lập', why: 'LASSO vẫn tối thiểu RSS, chỉ đổi số hạng phạt.' },
        { id: 'd', text: 'Hàm mục tiêu của LASSO không có giá trị nhỏ nhất, nên chỉ tìm được nghiệm gần đúng', why: 'Hàm mục tiêu lồi và có giá trị nhỏ nhất.' }
      ], answer: ['a'],
      explanation: 'Hàm mục tiêu Ridge khả vi nên có công thức (A^{T}A + λI)^{−1}A^{T}y. LASSO nói chung phải giải bằng thuật toán lặp.', ref: 'Bài 3 tr.22' },

    { id: 'ch03-q24', type: 'single', level: 4, tags: ['ols', 'ridge', 'lasso'],
      stem: 'Có 40 bệnh nhân, mỗi người đo 5000 gen. Cần mô hình tuyến tính dự đoán nồng độ một chất, **và** một danh sách ngắn các gen được mô hình dùng để xét nghiệm tiếp. Cách làm nào hợp nhất?',
      options: [
        { id: 'a', text: 'LASSO, chọn λ theo lỗi trên dữ liệu validation, rồi lấy các gen có hệ số khác 0', why: 'Dùng được khi M nhỏ hơn n, và nghiệm thưa cho luôn danh sách gen.' },
        { id: 'b', text: 'OLS, rồi lấy các gen có trị tuyệt đối hệ số lớn nhất', why: 'M = 40 < 5001 nên AᵀA suy biến, hệ số OLS không duy nhất, xếp hạng không có nghĩa.' },
        { id: 'c', text: 'Ridge, chọn λ theo lỗi trên dữ liệu validation, rồi lấy các gen có hệ số khác 0', why: 'Ridge có nghiệm, nhưng hầu như mọi hệ số đều khác 0: danh sách dài 5000 gen.' },
        { id: 'd', text: 'LASSO với λ → 0 để mô hình khớp tập học nhất, rồi lấy các gen có hệ số khác 0', why: 'Khi đó gần như không còn phạt: mô hình thuộc lòng 40 mẫu.' }
      ], answer: ['a'],
      explanation: 'Bước 1: M < n + 1 loại OLS. Bước 2: yêu cầu danh sách ngắn loại Ridge. Bước 3: λ phải chọn bằng dữ liệu ngoài tập học. Danh sách gen thu được vẫn chỉ là gợi ý, cần kiểm chứng.', ref: 'Bài 3 tr.15, 18, 23' },

    { id: 'ch03-q25', type: 'scenario', level: 4, tags: ['ols'],
      stem: 'Một sinh viên học OLS f(x) = w_{0} + w_{1}x từ ba điểm (1, 4), (2, 5), (3, 9). Bài giải có **đúng một** bước sai; các bước sau chỉ sai theo.',
      lang: 'none',
      code: `Bước 1.  AᵀA = [ 3   6 ]      Aᵀy = [ 18 ]
               [ 6  14 ]            [ 41 ]

Bước 2.  det(AᵀA) = 3*14 - 6*6 = 6

Bước 3.  (AᵀA)⁻¹ = 1/6 * [  3  -6 ]
                         [ -6  14 ]

Bước 4.  w0 = (3*18 - 6*41)/6   = -32
         w1 = (-6*18 + 14*41)/6 = 77.67`,
      parts: [
        { type: 'single', stem: 'Bước nào sai?', options: [
          { id: 'a', text: 'Bước 1: phần tử 14 phải là 36, bằng bình phương của Σx', why: 'Phần tử này là Σx² = 1 + 4 + 9 = 14.' },
          { id: 'b', text: 'Bước 2: định thức phải là 3 · 14 + 6 · 6 = 78', why: 'Định thức là ad − bc.' },
          { id: 'c', text: 'Bước 3: chưa đổi chỗ hai phần tử trên đường chéo chính', why: 'Nghịch đảo của [a b; c d] là [d −b; −c a]/(ad − bc).' },
          { id: 'd', text: 'Bước 4: phải nhân với y chứ không phải với Aᵀy', why: 'Công thức là (AᵀA)⁻¹ nhân Aᵀy.' }
        ], answer: ['c'], explanation: 'Đúng ra phải là 1/6 · [14 −6; −6 3].' },
        { type: 'table', stem: 'Tính lại nghiệm đúng.', corner: '', rows: ['OLS'], cols: ['w_{0}', 'w_{1}'],
          mode: 'num', tol: 0.01, answer: { '0|0': 1, '0|1': 2.5 },
          explanation: 'w₀ = (14 · 18 − 6 · 41)/6 = 1; w₁ = (−6 · 18 + 3 · 41)/6 = 2.5.' }
      ],
      explanation: 'Cách phát hiện nhanh: y chỉ từ 4 đến 9 mà độ dốc 77.67 là vô lý. Kiểm chắc hơn: thay nghiệm vào, phần dư là 0.5, −1, 0.5, tổng bằng 0 như phải có khi mô hình có w_{0}.', ref: 'Bài 3 tr.12' },

    { id: 'ch03-q26', type: 'single', level: 3, tags: ['ham-mat-mat'],
      stem: 'Hai hàm f, g có phần dư trên 5 mẫu như dưới. Chọn hàm có tổng mất mát nhỏ hơn. Kết quả thế nào nếu dùng mất mát bình phương, và nếu dùng mất mát tuyệt đối?',
      lang: 'none',
      code: `Mẫu:        1  2  3  4  5
f sai số:   0  0  0  0  8
g sai số:   2  2  2  2  4`,
      options: [
        { id: 'a', text: 'Bình phương chọn g; tuyệt đối chọn f', why: 'Bình phương: 64 và 32. Tuyệt đối: 8 và 12.' },
        { id: 'b', text: 'Bình phương chọn f; tuyệt đối chọn g', why: 'Đảo ngược. Sai số 8 bình phương thành 64, lớn hơn tổng 32 của g.' },
        { id: 'c', text: 'Cả hai đều chọn f', why: 'Chỉ đúng với tuyệt đối. Bình phương phạt nặng sai số 8.' },
        { id: 'd', text: 'Cả hai đều chọn g', why: 'Chỉ đúng với bình phương. Theo tuyệt đối, f có 8 < 12.' }
      ], answer: ['a'],
      explanation: 'Mất mát bình phương chấp nhận sai nhiều chỗ một ít để tránh một chỗ sai lớn. Nếu mẫu 5 là ngoại lai, OLS sẽ bị nó kéo đi, bỏ qua bốn mẫu f đã khớp hoàn toàn.', ref: 'Bài 3 tr.9, 11' },

    { id: 'ch03-tl1', type: 'scenario', essay: true, level: 3, tags: ['ols'],
      stem: '**Tự luận.** Giải trọn bài OLS cho f(x) = w_{0} + w_{1}x trên bốn điểm dưới đây. Làm ra giấy rồi nhập các điểm kiểm tra; đáp án làm tròn 2 chữ số.',
      lang: 'none',
      code: `x:  1  2  4  5
y:  1  4  6  9`,
      parts: [
        { type: 'table', stem: 'Lập A^{T}A và A^{T}y.', corner: '', rows: ['Dòng 1', 'Dòng 2'], cols: ['A^{T}A, cột 1', 'A^{T}A, cột 2', 'A^{T}y'],
          mode: 'num', tol: 0, answer: { '0|0': 4, '0|1': 12, '0|2': 20, '1|0': 12, '1|1': 46, '1|2': 78 },
          explanation: 'M = 4, Σx = 12, Σx² = 1 + 4 + 16 + 25 = 46, Σy = 20, Σxy = 1 + 8 + 24 + 45 = 78.' },
        { type: 'table', stem: 'Tính nghiệm OLS.', corner: '', rows: ['OLS'], cols: ['w_{0}', 'w_{1}'],
          mode: 'num', tol: 0.01, answer: { '0|0': -0.4, '0|1': 1.8 },
          explanation: 'D = 4 · 46 − 12² = 40. w₀ = (46 · 20 − 12 · 78)/40 = −0.4. w₁ = (4 · 78 − 12 · 20)/40 = 1.8.' },
        { type: 'table', stem: 'Dùng f(x) = −0.4 + 1.8x. Tính RSS, lỗi thực nghiệm L và dự đoán tại x = 3.', corner: '', rows: ['Kết quả'], cols: ['RSS', 'L', 'f(3)'],
          mode: 'num', tol: 0.01, answer: { '0|0': 1.6, '0|1': 0.4, '0|2': 5 },
          explanation: 'Dự đoán 1.4, 3.2, 6.8, 8.6; phần dư −0.4, 0.8, −0.8, 0.4. RSS = 0.16 + 0.64 + 0.64 + 0.16 = 1.6; L = 1.6/4 = 0.4; f(3) = 5.' },
        { type: 'single', stem: 'Tổng bốn phần dư (có dấu) bằng 0. Điều này cho biết gì?', options: [
          { id: 'a', text: 'Phù hợp với một nghiệm OLS có w_{0}, nhưng chưa đủ để khẳng định đã tính đúng', why: 'Đây là điều kiện đạo hàm theo w₀ bằng 0; còn điều kiện theo w₁.' },
          { id: 'b', text: 'Mô hình khớp hoàn toàn tập học', why: 'RSS = 1.6, khác 0.' },
          { id: 'c', text: 'Đường thẳng đi qua gốc tọa độ', why: 'w₀ = −0.4 nên không đi qua gốc.' }
        ], answer: ['a'], explanation: 'Mọi đường thẳng đi qua điểm trung bình (x_{tb}, y_{tb}) = (3, 5) đều có tổng phần dư bằng 0. Muốn kiểm đủ, xét thêm Σ xᵢ · (phần dư) = 0.' }
      ],
      explanation: `**Lời giải:** f(x) = −0.4 + 1.8x, RSS = 1.6, L = 0.4.
\`\`\`math
Kiểm: −0.4 + 0.8 − 0.8 + 0.4 = 0
1 · (−0.4) + 2 · 0.8 + 4 · (−0.8) + 5 · 0.4 = 0
\`\`\`
**Thang điểm gợi ý (10):** A^{T}A và A^{T}y 3; nghiệm 3; RSS và L 2; dự đoán 1; nhận xét về phần dư 1. Dùng công thức w_{1} = S_{xy}/S_{xx} = 18/10 cũng được điểm tối đa.

**Sai lầm hay gặp:** quên cột 1 cho w_{1} = 78/46 ≈ 1.70.`, ref: 'Bài 3 tr.11–13' },

    { id: 'ch03-tl2', type: 'scenario', essay: true, level: 3, tags: ['ols', 'ridge'],
      stem: '**Tự luận.** Mô hình **không có w_{0}**: f(x) = w_{1}x_{1} + w_{2}x_{2}, nên A chỉ gồm hai cột x_{1}, x_{2}. Dữ liệu có x_{2} = 2x_{1}. So sánh OLS và Ridge với λ = 5.',
      lang: 'none',
      code: `x1  x2   y
 1   2   6
 2   4  12`,
      parts: [
        { type: 'table', stem: 'Lập A^{T}A, A^{T}y và tính định thức của A^{T}A.', corner: '', rows: ['Giá trị'], cols: ['Σx_{1}^{2}', 'Σx_{1}x_{2}', 'Σx_{2}^{2}', 'Σx_{1}y', 'Σx_{2}y', 'det(A^{T}A)'],
          mode: 'num', tol: 0, answer: { '0|0': 5, '0|1': 10, '0|2': 20, '0|3': 30, '0|4': 60, '0|5': 0 },
          explanation: 'det = 5 · 20 − 10 · 10 = 0, vì cột 2 bằng 2 lần cột 1.' },
        { type: 'single', stem: 'OLS trên dữ liệu này có bao nhiêu nghiệm làm RSS nhỏ nhất?', options: [
          { id: 'a', text: 'Vô số: mọi (w_{1}, w_{2}) có w_{1} + 2w_{2} = 6 đều cho RSS = 0', why: 'f = (w₁ + 2w₂)x₁ và y = 6x₁.' },
          { id: 'b', text: 'Không có, vì A^{T}A không khả nghịch', why: 'Không dùng được công thức nghịch đảo, nhưng giá trị nhỏ nhất RSS = 0 vẫn đạt được.' },
          { id: 'c', text: 'Đúng một nghiệm là (6, 0), vì x_{2} thừa', why: '(6, 0) chỉ là một trong số đó; (0, 3) và (2, 2) cũng vậy.' }
        ], answer: ['a'], explanation: 'Chỉ tổng w₁ + 2w₂ được xác định, từng hệ số thì không.' },
        { type: 'table', stem: 'Tính nghiệm Ridge với λ = 5, và RSS của nó trên tập học.', corner: '', rows: ['Ridge'], cols: ['w_{1}', 'w_{2}', 'RSS'],
          mode: 'num', tol: 0.01, answer: { '0|0': 1, '0|1': 2, '0|2': 5 },
          explanation: `\`\`\`math
A^{T}A + 5I = [ 10, 10 ; 10, 25 ],  D = 150
w_{1} = (25 · 30 − 10 · 60) / 150 = 1
w_{2} = (10 · 60 − 10 · 30) / 150 = 2
\`\`\`
Dự đoán 5 và 10, phần dư 1 và 2, RSS = 5.` },
        { type: 'single', stem: 'RSS tập học của Ridge là 5, của OLS là 0. Nhận xét nào đúng?', options: [
          { id: 'a', text: 'Bình thường: Ridge chấp nhận lỗi tập học lớn hơn để có nghiệm duy nhất với w nhỏ', why: 'Đúng đánh đổi nêu ở tr.17–18.' },
          { id: 'b', text: 'Ridge tính sai, vì RSS của nó phải bằng RSS nhỏ nhất', why: 'Ridge tối thiểu RSS **cộng** phạt, không phải riêng RSS.' },
          { id: 'c', text: 'Ridge chắc chắn dự đoán dữ liệu mới kém hơn OLS', why: 'Không suy được từ tập học. Ở đây hệ số OLS còn không xác định.' }
        ], answer: ['a'], explanation: 'Mục tiêu Ridge tại (1, 2) là 5 + 5 · (1 + 4) = 30. Tại (2, 2), một nghiệm OLS, là 0 + 5 · 8 = 40.' }
      ],
      explanation: `**Lời giải:** cột phụ thuộc → A^{T}A suy biến → OLS có vô số nghiệm. Cộng λ vào đường chéo → D = 150 ≠ 0 → Ridge có nghiệm duy nhất (1, 2). Hai hệ số chia theo tỉ lệ 1 : 2, đúng bằng tỉ lệ của hai cột.

**Thang điểm gợi ý (10):** chỉ ra suy biến và lý do 3; mô tả tập nghiệm OLS 2; nghiệm Ridge 3; so sánh RSS và giải thích 2.`, ref: 'Bài 3 tr.15–18' },

    /* ---------- nâng cao ---------- */
    { id: 'ch03-q27', type: 'single', level: 4, tags: ['ols'],
      stem: 'OLS (có w_{0}) trên x_{1}, x_{2} có A^{T}A khả nghịch nhưng dự đoán chưa tốt. Một bạn đề nghị thêm thuộc tính x_{3} = x_{1} − x_{2} để mô hình “thấy được chênh lệch”. Điều gì xảy ra?',
      options: [
        { id: 'a', text: 'Dự đoán tốt nhất trên tập học vẫn như cũ, còn hệ số thì không còn duy nhất', why: 'w₁x₁ + w₂x₂ + w₃(x₁ − x₂) = (w₁ + w₃)x₁ + (w₂ − w₃)x₂: vẫn là tập hàm cũ.' },
        { id: 'b', text: 'RSS tập học giảm, vì mô hình có thêm một hệ số để điều chỉnh', why: 'Thêm hệ số chỉ có ích khi cột mới mang thông tin tuyến tính mới.' },
        { id: 'c', text: 'Mọi thứ như cũ, vì OLS sẽ tự cho hệ số của x_{3} bằng 0', why: 'w₃ = 0 chỉ là một trong vô số nghiệm; AᵀA nay suy biến, công thức nghịch đảo không dùng được.' },
        { id: 'd', text: 'Overfitting nặng hơn, vì số hệ số tăng từ 3 lên 4', why: 'Tập hàm biểu diễn được không rộng ra, nên không khớp thêm được nhiễu.' }
      ], answer: ['a'],
      explanation: 'Hai hệ quả tách biệt: (1) tập các hàm không đổi nên RSS nhỏ nhất và dự đoán khớp không đổi; (2) cột x_{3} phụ thuộc tuyến tính nên A^{T}A suy biến. Muốn mô hình mạnh hơn cần đặc trưng **phi tuyến**, vd x_{1}x_{2} hay |x_{1} − x_{2}|.\n\nTheo dạng câu ôn giữa kỳ CMU 10-701 (2026), viết lại.', ref: 'Bài 3 tr.5, 15' },

    { id: 'ch03-q28', type: 'table', level: 4, tags: ['ols', 'ridge'],
      stem: `Đổi đơn vị thuộc tính: x′ = 10x (vd từ cm sang mm). Học lại trên x′ rồi dự đoán cho cùng một đối tượng, có x = 4, tức x′ = 40. So sánh OLS với Ridge λ = 2 **không phạt w_{0}**:
\`\`\`math
w_{1} = S_{xy} / (S_{xx} + λ),  w_{0} = y_{tb} − w_{1} · x_{tb}  (OLS: λ = 0)
\`\`\`
(x_{tb}, y_{tb} là trung bình; S_{xx} = Σ(x − x_{tb})^{2}, S_{xy} = Σ(x − x_{tb})(y − y_{tb}).) Giữ ít nhất 4 chữ số thập phân ở bước trung gian, đáp án làm tròn 2 chữ số.`,
      lang: 'none',
      code: `x:   1   2   3
x':  10  20  30
y:   1   5   9`,
      corner: 'Phương pháp', rows: ['OLS', 'Ridge, λ = 2'], cols: ['Dự đoán khi học trên x', 'Dự đoán khi học trên x′'],
      mode: 'num', tol: 0.01, answer: { '0|0': 13, '0|1': 13, '1|0': 9, '1|1': 12.92 },
      explanation: `Trên x: x_{tb} = 2, y_{tb} = 5, S_{xx} = 2, S_{xy} = 8. Trên x′: x′_{tb} = 20, S_{xx} = 200, S_{xy} = 80.
\`\`\`math
OLS:  5 + (8/2) · (4 − 2) = 13  5 + (80/200) · (40 − 20) = 13
Ridge: 5 + (8/4) · (4 − 2) = 9  5 + (80/202) · (40 − 20) = 12.92
\`\`\`
OLS bù được: x lớn gấp 10 thì w_{1} nhỏ đi 10 lần. Ridge thì không: w_{1} nhỏ sẵn nên gần như không bị phạt. Do đó Ridge và LASSO phụ thuộc đơn vị đo, và người ta thường **chuẩn hóa** thuộc tính (Bài 2) trước khi dùng.

Phát triển từ một câu đúng/sai của đề UW CSE 446 (thu 2022), thêm phần Ridge.`, ref: 'Bài 3 tr.12, 18–19' },

    { id: 'ch03-q29', type: 'scenario', level: 4, tags: ['ols'],
      stem: 'Cùng một tập dữ liệu, học OLS hai chiều: lần đầu đoán y từ x được y = m_{1}x + b_{1}; lần sau đoán x từ y được x = m_{2}y + b_{2}.',
      lang: 'none',
      code: `x:  1  2  3  4  5
y:  2  1  6  5  6`,
      parts: [
        { type: 'table', stem: 'Tính hai độ dốc, làm tròn 2 chữ số.', corner: '', rows: ['Độ dốc'], cols: ['m_{1}', 'm_{2}'],
          mode: 'num', tol: 0.01, answer: { '0|0': 1.2, '0|1': 0.55 },
          explanation: 'x_{tb} = 3, y_{tb} = 4, Sxx = 10, Syy = 22, Sxy = 12. m₁ = Sxy/Sxx = 12/10 = 1.2; m₂ = Sxy/Syy = 12/22 ≈ 0.55. Ra 0.83 là do lấy 1/m₁.' },
        { type: 'single', stem: 'Vì sao m_{2} khác 1/m_{1}?', options: [
          { id: 'a', text: 'Lần đầu tối thiểu sai số theo phương y, lần sau theo phương x: hai hàm mục tiêu khác nhau', why: 'Lần đầu cộng bình phương sai số của y, lần sau cộng bình phương sai số của x.' },
          { id: 'b', text: 'Do làm tròn: nếu giữ đủ chữ số thì m_{2} đúng bằng 1/m_{1}', why: '0.55 và 0.83 lệch nhau quá xa để là lỗi làm tròn.' },
          { id: 'c', text: 'OLS chỉ dùng được theo một chiều, nên kết quả lần sau không có nghĩa', why: 'Cả hai đều là bài toán hồi quy hợp lệ, trả lời hai câu hỏi khác nhau.' },
          { id: 'd', text: 'Do b_{1} khác 0; nếu dữ liệu có trung bình bằng 0 thì hai số bằng nhau', why: 'Dời dữ liệu không đổi Sxx, Syy, Sxy nên không đổi hai độ dốc.' }
        ], answer: ['a'], explanation: 'm₁ · m₂ = Sxy²/(Sxx · Syy) = 144/220 ≈ 0.65. Tích này bằng 1 khi và chỉ khi các điểm thẳng hàng.' }
      ],
      explanation: 'Muốn đoán x từ y thì phải học lại theo chiều đó, không lấy hàm ngược của mô hình cũ. Chỉ khi các điểm nằm đúng trên một đường thẳng (không nằm ngang) thì hai cách mới trùng nhau.\n\nTheo dạng câu luyện tập CMU 10-601 (2025), dữ liệu mới.', ref: 'Bài 3 tr.11–12' },

    { id: 'ch03-q30', type: 'table', level: 3, tags: ['ham-mat-mat', 'ridge'],
      stem: 'Mô hình đơn giản nhất: đoán cùng một hằng số c cho mọi mẫu, f(x) = c. Tập học có y = 1, 2, 3, 4, 15. Tìm c làm nhỏ nhất từng hàm mục tiêu.',
      corner: 'Hàm mục tiêu', rows: ['Σ(y − c)^{2}', 'Σ|y − c|', 'Σ(y − c)^{2} + 5c^{2}'], cols: ['c tốt nhất'],
      mode: 'num', tol: 0.01, answer: { '0|0': 5, '1|0': 3, '2|0': 2.5 },
      explanation: `\`\`\`math
Bình phương: đạo hàm −2Σ(y − c) = 0 → c = 25/5 = 5, trung bình
Tuyệt đối: c là trung vị = 3
Có phạt: −2Σ(y − c) + 10c = 0 → c = 25/(5 + 5) = 2.5
\`\`\`
Giá trị 15 kéo trung bình lên 5, lớn hơn bốn trong năm mẫu; trung vị không bị kéo. Dòng cuối là Ridge với λ = 5 phạt chính hệ số chặn: dự đoán bị kéo về 0, cho thấy vì sao thường không nên phạt w_{0}.

Phát triển từ một câu của bộ luyện tập CMU 10-601 (2025).`, ref: 'Bài 3 tr.9, 16, 19' },

    { id: 'ch03-q31', type: 'single', level: 4, tags: ['ridge'],
      stem: 'Một nhóm chọn λ cho Ridge bằng tập validation riêng. Tập kiểm tra chưa dùng tới. Bước tiếp theo nào hợp lý nhất?',
      lang: 'none',
      code: `λ              0.1    1    10   100
RSS học         20   22    27    31
RSS validation  52   47    39    33`,
      options: [
        { id: 'a', text: 'Thử thêm các λ lớn hơn 100, vì RSS validation còn đang giảm ở mép lưới', why: 'Giá trị tốt nhất nằm ở biên, nên chưa biết đáy ở đâu.' },
        { id: 'b', text: 'Chốt λ = 100, vì đó là giá trị có RSS validation nhỏ nhất trong lưới', why: 'Tốt nhất **trong lưới**, nhưng xu hướng cho thấy λ lớn hơn có thể còn tốt hơn.' },
        { id: 'c', text: 'Chốt λ = 0.1, vì RSS học nhỏ nhất và mô hình khớp dữ liệu tốt nhất', why: 'RSS học luôn nghiêng về λ nhỏ. Ở đây λ = 0.1 có validation tệ nhất.' },
        { id: 'd', text: 'Đo cả bốn λ trên tập kiểm tra, rồi giữ λ có RSS kiểm tra nhỏ nhất', why: 'Dùng tập kiểm tra để chọn thì không còn tập nào để đo khách quan.' }
      ], answer: ['a'],
      explanation: 'Quy tắc: nếu giá trị tốt nhất nằm ở mép lưới thì mở rộng lưới về phía đó, tới khi RSS validation tăng lại. λ thường thử theo cấp số nhân: 100, 1000, 10000.\n\nTheo dạng câu luyện tập CMU 10-601 (2025), đổi tình huống.', ref: 'Bài 3 tr.18, 21' },

    { id: 'ch03-q32', type: 'scenario', level: 4, tags: ['ridge', 'lasso'],
      stem: 'Dữ liệu có hai thuộc tính **trùng hệt nhau**: x_{1} = x_{2} ở mọi mẫu. Mô hình không có w_{0}: f = w_{1}x_{1} + w_{2}x_{2}. Xét ba vector w = (w_{1}, w_{2}): P = (4, 0), Q = (2, 2), R = (1, 3). Cho λ > 0.',
      parts: [
        { type: 'single', stem: 'Trong ba vector, hàm mục tiêu **Ridge** nhỏ nhất ở đâu?', options: [
          { id: 'a', text: 'Q = (2, 2)', why: 'Cùng RSS; ‖w‖² lần lượt là 16, 8, 10.' },
          { id: 'b', text: 'P = (4, 0)', why: 'Bình phương làm hệ số lớn bị phạt nặng: 16 là lớn nhất.' },
          { id: 'c', text: 'R = (1, 3)', why: '‖w‖² = 10 > 8.' },
          { id: 'd', text: 'Cả ba bằng nhau', why: 'RSS bằng nhau nhưng tổng bình phương thì khác.' }
        ], answer: ['a'], explanation: 'f = (w₁ + w₂)x₁ = 4x₁ với cả ba, nên RSS bằng nhau. Chỉ số hạng phạt quyết định.' },
        { type: 'single', stem: 'Trong ba vector, hàm mục tiêu **LASSO** nhỏ nhất ở đâu?', options: [
          { id: 'a', text: 'Cả ba bằng nhau', why: '|w₁| + |w₂| = 4 ở cả ba.' },
          { id: 'b', text: 'P = (4, 0), vì LASSO luôn ưu tiên hệ số bằng 0', why: 'Phạt của P cũng là 4. LASSO chỉ cộng trị tuyệt đối, không thưởng cho số 0.' },
          { id: 'c', text: 'Q = (2, 2), vì chia đều làm giảm phạt', why: 'Điều đó đúng với L2, không đúng với L1.' },
          { id: 'd', text: 'R = (1, 3)', why: '1 + 3 = 4, bằng hai vector kia.' }
        ], answer: ['a'], explanation: 'Với hai cột trùng hệt, mọi cách chia một tổng cho hai hệ số cùng dấu đều có cùng mục tiêu LASSO.' },
        { type: 'single', stem: 'Kết luận nào đúng khi có hai thuộc tính trùng hệt nhau?', options: [
          { id: 'a', text: 'Ridge có nghiệm duy nhất, chia đều cho hai hệ số; nghiệm LASSO có thể không duy nhất', why: 'Khớp với hai phần trên.' },
          { id: 'b', text: 'Ridge và LASSO đều có vô số nghiệm, giống như OLS', why: 'Với λ > 0, AᵀA + λI luôn khả nghịch nên Ridge có đúng một nghiệm.' },
          { id: 'c', text: 'LASSO chắc chắn bỏ một thuộc tính, và đó là thuộc tính kém quan trọng hơn', why: 'Hai thuộc tính như nhau nên không có cái nào kém hơn, và nghiệm giữ cả hai cũng tối ưu.' }
        ], answer: ['a'], explanation: 'Phần mềm LASSO có thể trả về (4, 0) hoặc (0, 4) tùy thuật toán. Vì vậy đừng giải thích quá mức việc một thuộc tính bị bỏ.' }
      ],
      explanation: 'Khi hai thuộc tính **gần** trùng nhau, LASSO thường giữ một và bỏ một, nhưng cái nào được giữ có thể đổi khi dữ liệu thay đổi chút ít. Ridge chia trọng số cho cả hai nên ổn định hơn.\n\nTheo dạng câu về thuộc tính cộng tuyến của đề UW CSE 446 (thu 2022), viết lại; phần “LASSO không duy nhất” do Claude bổ sung.', ref: 'Bài 3 tr.16, 22–23' },

    { id: 'ch03-q33', type: 'scenario', level: 4, tags: ['ridge'],
      stem: 'Slide tr.19 khuyên bỏ w_{0} khỏi số hạng phạt, để độ lớn của y không gây ảnh hưởng xấu. Kiểm chứng: cộng 100 vào mọi y rồi học lại với λ = 2. Dữ liệu và các tổng đã cho sẵn.',
      lang: 'none',
      code: `x:         1    2    3       M = 3, Σx = 6, Σx² = 14
y:         1    3    5       Σy = 9,    Σxy = 22
y + 100: 101  103  105       Σy = 309,  Σxy = 622

Không phạt w0:  w1 = Sxy / (Sxx + 2),   Sxx = 2
Phạt cả w0:     AᵀA + 2I = [ 5  6 ; 6  16 ],  định thức 44`,
      parts: [
        { type: 'table', stem: 'Tính độ dốc w_{1} trong bốn trường hợp, làm tròn 2 chữ số.', corner: '', rows: ['Không phạt w_{0}', 'Phạt cả w_{0}'], cols: ['w_{1} khi học với y', 'w_{1} khi học với y + 100'],
          mode: 'num', tol: 0.01, answer: { '0|0': 1, '0|1': 1, '1|0': 1.27, '1|1': 28.55 },
          explanation: `Cộng hằng số vào y không đổi S_{xy} = 4.
\`\`\`math
Không phạt: 4/(2 + 2) = 1 ở cả hai cột
Phạt, y:  (5 · 22 − 6 · 9) / 44 = 56/44 ≈ 1.27
Phạt, y + 100: (5 · 622 − 6 · 309) / 44 = 1256/44 ≈ 28.55
\`\`\`` },
        { type: 'single', stem: 'Vì sao khi phạt cả w_{0}, độ dốc lại vọt lên 28.55?', options: [
          { id: 'a', text: 'w_{0} cần khoảng 100 nhưng bị phạt nặng, nên mô hình dùng w_{1} để nâng dự đoán lên', why: 'Với OLS, w₀ = 99. Phạt 2 · 99² quá lớn nên một phần việc chuyển sang w₁.' },
          { id: 'b', text: 'Vì cộng 100 làm quan hệ giữa x và y dốc hơn trước', why: 'x tăng 1 thì y vẫn tăng 2; OLS vẫn cho độ dốc 2.' },
          { id: 'c', text: 'Vì λ = 2 quá nhỏ so với y mới, nên Ridge gần như trở thành OLS', why: 'OLS cho độ dốc 2, không phải 28.55.' }
        ], answer: ['a'], explanation: 'Nghiệm khi phạt cả w₀ là khoảng (27.55, 28.55): dự đoán tại x = 1, 2, 3 là 56.1, 84.6, 113.2, lệch xa 101, 103, 105.' }
      ],
      explanation: 'Độ dốc mô tả y đổi thế nào theo x, đáng lẽ không phụ thuộc gốc đo của y (vd đổi từ độ C sang độ K). Không phạt w_{0} giữ được tính chất đó. Câu này do Claude soạn.', ref: 'Bài 3 tr.18–19' },

    { id: 'ch03-q34', type: 'table', level: 3, tags: ['ridge', 'lasso'],
      stem: `Mô hình một hệ số f(x) = wx, có Σx^{2} = 4 và Σxy = 6 > 0. Khi đó nghiệm là:
\`\`\`math
Ridge: w = Σxy / (Σx^{2} + λ)
LASSO: w = max{0, Σxy − λ/2} / Σx^{2}
\`\`\`
Tính nghiệm với hai giá trị λ.`,
      corner: 'λ', rows: ['λ = 4', 'λ = 20'], cols: ['Ridge', 'LASSO'],
      mode: 'num', tol: 0.01, answer: { '0|0': 0.75, '0|1': 1, '1|0': 0.25, '1|1': 0 },
      explanation: `OLS (λ = 0) cho 6/4 = 1.5.
\`\`\`math
λ = 4:  Ridge 6/8 = 0.75  LASSO (6 − 2)/4 = 1
λ = 20: Ridge 6/24 = 0.25  LASSO max{0, 6 − 10}/4 = 0
\`\`\`
Ridge **chia** cho số lớn hơn nên nhỏ dần mà không chạm 0. LASSO **trừ** một lượng cố định nên tới một λ nào đó (ở đây là 12) thì đúng bằng 0. Ra 0.5 ở ô đầu của LASSO là do dùng λ thay cho λ/2.

**Mở rộng ngoài slide:** công thức LASSO một biến. Slide chỉ nói LASSO khó giải hơn; với nhiều thuộc tính thì nói chung không có công thức gọn như vậy.`, ref: 'Bài 3 tr.18, 22–23' },

    { id: 'ch03-tl3', type: 'scenario', essay: true, level: 4, tags: ['ols', 'ridge'],
      stem: `**Tự luận.** Chọn λ trọn quy trình. Học Ridge **không phạt w_{0}** với λ ∈ {0, 5, 15} trên tập học, đo trên tập validation, rồi chọn λ.
\`\`\`math
w_{1} = S_{xy} / (S_{xx} + λ),  w_{0} = y_{tb} − w_{1} · x_{tb}
\`\`\`
x_{tb}, y_{tb} là trung bình của x và y; S_{xx} = Σ(x − x_{tb})^{2}, S_{xy} = Σ(x − x_{tb})(y − y_{tb}).`,
      lang: 'none',
      code: `Tập học:         x:  1  2  3  4
                 y:  1  4  3  8

Tập validation:  x:  0  6
                 y:  2  8`,
      parts: [
        { type: 'table', stem: 'Tính hệ số với từng λ.', corner: 'λ', rows: ['0', '5', '15'], cols: ['w_{1}', 'w_{0}'],
          mode: 'num', tol: 0.01, answer: { '0|0': 2, '0|1': -1, '1|0': 1, '1|1': 1.5, '2|0': 0.5, '2|1': 2.75 },
          explanation: 'x_{tb} = 2.5, y_{tb} = 4, Sxx = 5, Sxy = 10. w₁ = 10/5, 10/10, 10/20; w₀ = 4 − 2.5w₁.' },
        { type: 'table', stem: 'Tính RSS trên hai tập, làm tròn 2 chữ số. Dùng f = −1 + 2x, f = 1.5 + x và f = 2.75 + 0.5x.', corner: 'λ', rows: ['0', '5', '15'], cols: ['RSS học', 'RSS validation'],
          mode: 'num', tol: 0.01, answer: { '0|0': 6, '0|1': 18, '1|0': 11, '1|1': 0.5, '2|0': 17.25, '2|1': 5.625 },
          explanation: `\`\`\`
λ    phần dư tập học             phần dư validation
0     0      1     -2     1       3     -3
5    -1.5    0.5   -1.5   2.5     0.5    0.5
15   -2.25   0.25  -1.25  3.25   -0.75   2.25
\`\`\`
Bình phương rồi cộng từng dòng. Ô cuối là 5.625, ghi 5.62 hoặc 5.63 đều được.` },
        { type: 'single', stem: 'Chọn λ nào, và vì sao?', options: [
          { id: 'a', text: 'λ = 5, vì RSS validation nhỏ nhất', why: '0.5 so với 18 và 5.625.' },
          { id: 'b', text: 'λ = 0, vì RSS học nhỏ nhất', why: 'OLS luôn thắng trên tập học, theo chính định nghĩa của nó.' },
          { id: 'c', text: 'λ = 15, vì hệ số nhỏ nhất nên ít overfitting nhất', why: 'Độ dốc bị co quá mức: RSS validation tăng lại lên 5.625.' }
        ], answer: ['a'], explanation: 'RSS học tăng dần 6, 11, 17.25; RSS validation giảm rồi tăng 18, 0.5, 5.625.' },
        { type: 'single', stem: 'Muốn báo cáo lỗi của mô hình đã chọn trên dữ liệu mới, dùng số nào?', options: [
          { id: 'a', text: 'Lỗi đo trên một tập kiểm tra khác, chưa dùng để học hay chọn λ', why: 'Tập validation đã tham gia chọn λ.' },
          { id: 'b', text: 'RSS validation của λ = 5, vì tập này không dùng để tính hệ số', why: 'Nó đã được dùng để chọn λ, nên giá trị nhỏ nhất thường lạc quan.' },
          { id: 'c', text: 'Trung bình của RSS học và RSS validation', why: 'Cả hai đều đã tham gia xây dựng mô hình.' }
        ], answer: ['a'], explanation: 'Ba vai trò: học để tìm w, validation để tìm λ, kiểm tra để báo cáo.' }
      ],
      explanation: `**Lời giải:** chọn λ = 5, mô hình f(x) = 1.5 + x.

**Vì sao OLS kém trên validation:** điểm (4, 8) kéo độ dốc lên 2, nên tại x = 6 OLS đoán 11 thay vì 8.

**Giới hạn:** hai điểm validation là quá ít để tin chắc; đây chỉ là ví dụ tính tay. Thực tế dùng nhiều mẫu hơn hoặc kiểm tra chéo (Bài 7).

**Thang điểm gợi ý (10):** hệ số 4; RSS 3; chọn λ kèm lý do 1; nêu đúng tập dùng để báo cáo và lý do 2. Giải bằng hệ 2×2 thay cho công thức rút gọn cũng được điểm tối đa. Câu này do Claude soạn.`, ref: 'Bài 3 tr.18–21' },

    { id: 'ch03-tl4', type: 'scenario', essay: true, level: 4, tags: ['ols', 'ridge'],
      stem: `**Tự luận.** Chứng tỏ Ridge chính là OLS trên một tập dữ liệu **được thêm vài dòng**. Mô hình f(x) = w_{0} + w_{1}x, λ = 4, phạt cả w_{0}.

Gợi ý: một dòng (a_{0}, a_{1}) của A với đầu ra bằng 0 đóng góp (0 − a_{0}w_{0} − a_{1}w_{1})^{2} vào RSS.`,
      lang: 'none',
      code: `A = [ 1  0 ]      y = [ -0.5 ]
    [ 1  2 ]          [  6.5 ]`,
      parts: [
        { type: 'table', stem: 'Cần thêm hai dòng để RSS mới bằng RSS cũ + 4w_{0}^{2} + 4w_{1}^{2}. Dòng thứ nhất tạo ra 4w_{0}^{2}, dòng thứ hai tạo ra 4w_{1}^{2}. Điền các số **không âm**.', corner: '', rows: ['Dòng thêm 1', 'Dòng thêm 2'], cols: ['a_{0}', 'a_{1}', 'y'],
          mode: 'num', tol: 0, answer: { '0|0': 2, '0|1': 0, '0|2': 0, '1|0': 0, '1|1': 2, '1|2': 0 },
          explanation: '(0 − 2w₀)² = 4w₀² và (0 − 2w₁)² = 4w₁². Dùng √λ = 2, không phải λ = 4.' },
        { type: 'table', stem: 'Gọi A′, y′ là dữ liệu đã thêm dòng. Tính A′^{T}A′ và A′^{T}y′.', corner: '', rows: ['Dòng 1', 'Dòng 2'], cols: ['A′^{T}A′, cột 1', 'A′^{T}A′, cột 2', 'A′^{T}y′'],
          mode: 'num', tol: 0, answer: { '0|0': 6, '0|1': 2, '0|2': 6, '1|0': 2, '1|1': 8, '1|2': 13 },
          explanation: 'AᵀA = [2 2; 2 4]; thêm hai dòng thì cộng 4 vào mỗi phần tử đường chéo, đúng bằng AᵀA + 4I. Aᵀy = [6; 13] không đổi vì y thêm vào bằng 0.' },
        { type: 'table', stem: 'Giải ra nghiệm Ridge.', corner: '', rows: ['Ridge, λ = 4'], cols: ['w_{0}', 'w_{1}'],
          mode: 'num', tol: 0.01, answer: { '0|0': 0.5, '0|1': 1.5 },
          explanation: 'D = 6 · 8 − 2 · 2 = 44. w₀ = (8 · 6 − 2 · 13)/44 = 0.5; w₁ = (6 · 13 − 2 · 6)/44 = 1.5. OLS trên dữ liệu gốc cho (−0.5, 3.5).' },
        { type: 'single', stem: 'Cách nhìn này giải thích thế nào việc Ridge luôn có nghiệm duy nhất?', options: [
          { id: 'a', text: 'Các dòng thêm vào tạo thành √λ · I, làm các cột của A′ luôn độc lập tuyến tính', why: 'Không cột nào của √λ · I là tổ hợp của các cột khác, dù A thế nào.' },
          { id: 'b', text: 'Các dòng thêm vào có y = 0, nên RSS trên dữ liệu mới luôn bằng 0', why: 'RSS mới bằng RSS cũ cộng phạt, thường dương.' },
          { id: 'c', text: 'Các dòng thêm vào làm số mẫu tăng, mà nhiều mẫu thì luôn khả nghịch', why: 'Nhiều mẫu chưa đủ: thêm bản sao của dòng cũ không chữa được cột phụ thuộc.' }
        ], answer: ['a'], explanation: 'Các cột của A′ độc lập ⇒ A′ᵀA′ = AᵀA + λI khả nghịch.' },
        { type: 'single', stem: 'Nếu **không** phạt w_{0} thì sửa dữ liệu thêm thế nào?', options: [
          { id: 'a', text: 'Bỏ dòng thêm (2, 0), giữ dòng (0, 2)', why: 'Chỉ còn số hạng 4w₁².' },
          { id: 'b', text: 'Bỏ dòng thêm (0, 2), giữ dòng (2, 0)', why: 'Như vậy lại chỉ phạt w₀.' },
          { id: 'c', text: 'Bỏ cột 1 của A, giữ cả hai dòng thêm', why: 'Bỏ cột 1 là bỏ hẳn w₀ khỏi mô hình, khác với không phạt.' }
        ], answer: ['a'], explanation: 'Tương đương thay I bằng ma trận đường chéo có phần tử đầu bằng 0: đây là phần “sửa một chút” mà slide tr.19 nhắc tới.' }
      ],
      explanation: `**Chứng minh tổng quát:** thêm n + 1 dòng √λ · I với y = 0 thì
\`\`\`math
RSS mới = Σ_{i} (y_{i} − A_{i}w)^{2} + Σ_{j} (√λ · w_{j})^{2} = RSS + λ‖w‖^{2}
\`\`\`
nên hai bài toán có cùng nghiệm. Ý nghĩa: phạt giống như thêm vài quan sát “giả” nói rằng mỗi hệ số nên gần 0; λ lớn là các quan sát đó nặng hơn.

**Thang điểm gợi ý (10):** hai dòng thêm 3; lập hệ 3; nghiệm 2; giải thích duy nhất và trường hợp không phạt w_{0} 2. Trên giấy, dòng (−2, 0) hoặc (0, −2) cũng đúng.

**Sai lầm hay gặp:** dùng λ thay √λ, khi đó A′^{T}A′ = [18 2; 2 20].

**Mở rộng ngoài slide:** slide không nêu cách nhìn này, nhưng chỉ cần công thức tr.12 và tr.16–18 để suy ra. Câu do Claude soạn.`, ref: 'Bài 3 tr.12, 16–19' }
  ]
});
