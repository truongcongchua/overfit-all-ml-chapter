/* Bài 10.1 – Thuật toán EM. Blueprint: design/ch10-1.md, design/ch10-1-nang-cao.md · Kiểm đáp án: node web/tools/check-ch10-1.js
   Câu hỏi do AI soạn từ slide L10.1; ref ghi số trang PDF. */
DATA.add({
  id: 10.1, title: 'Thuật toán EM',
  summary: 'Mô hình hỗn hợp Gauss, biến ẩn, cận dưới, bước E và bước M, so sánh với K-means, hội tụ và hạn chế.',
  notes: [
    { title: '1. Mô hình hỗn hợp: mỗi điểm có một nguồn gốc bị giấu',
      body: `Đo chiều cao của 10 người Hà Nội và 10 người Sydney rồi trộn lẫn. Ta thấy các số đo nhưng không biết số nào của nhóm nào. Mô hình hỗn hợp (mixture model) mô tả đúng tình huống đó.

**Cách sinh một điểm x:**
• Chọn thành phần z = k với xác suất φ_{k}. Biến z là **biến ẩn** (latent variable): không quan sát được.
• Sinh x từ phân bố của thành phần k. Với GMM, đó là phân bố Gauss N(x | μ_{k}, Σ_{k}).

**Mật độ:** cộng qua mọi khả năng của z.
\`\`\`math
p(x) = Σ_{k} φ_{k} · N(x | μ_{k}, Σ_{k}),   φ_{k} ≥ 0,   Σ_{k} φ_{k} = 1
\`\`\`
Trong một chiều, với phương sai σ²:
\`\`\`math
N(x | μ, σ²) = 1/√(2πσ²) · e^{−(x − μ)² / (2σ²)}
\`\`\`
**Ví dụ:** φ = (0.4, 0.6), mật độ của x theo hai thành phần là 0.10 và 0.25 thì p(x) = 0.4 · 0.10 + 0.6 · 0.25 = 0.19.

Tóm tắt: φ_{k} là xác suất chọn thành phần k khi **chưa** thấy x.`,
      pitfalls: ['φ_{k} là tiên nghiệm P(z = k), không phải P(z = k | x). Xác suất sau khi thấy x là T_{ki} ở thẻ 4.',
        'Tổng bằng 1 chưa đủ: từng φ_{k} còn phải không âm.',
        'Mật độ có thể lớn hơn 1 khi σ nhỏ; chỉ xác suất mới bị chặn bởi 1.',
        'Đồ thị ở slide tr.11 có trục tung tới 80–160, không phải mật độ đã chuẩn hóa. Chỉ nên xem hình dạng.'] },
    { title: '2. Vì sao không giải thẳng được',
      body: `Với một phân bố Gauss, MLE có công thức ngay: trung bình và phương sai. Với hỗn hợp, log-likelihood là
\`\`\`math
L(θ) = Σ_{i} log ( Σ_{k} φ_{k} · N(x_{i} | μ_{k}, Σ_{k}) ),   θ = (μ, Σ, φ)
\`\`\`
**Vướng ở đâu:** log đứng **ngoài** tổng theo k, nên không tách được từng thành phần và không triệt tiêu được hàm mũ. Đạo hàm bằng 0 cho hệ phương trình mà μ_{k} phụ thuộc chính các tham số chưa biết: không có nghiệm dạng đóng.

**Vòng luẩn quẩn:**
• Biết điểm nào thuộc thành phần nào → ước lượng tham số rất dễ.
• Biết tham số → tính được điểm nào có khả năng thuộc thành phần nào.

EM phá vòng đó bằng cách đoán tham số ban đầu rồi làm luân phiên hai việc.`,
      pitfalls: ['“Không có nghiệm dạng đóng” khác với “không có đạo hàm”. L(θ) vẫn khả vi, chỉ là giải trực tiếp thì khó.'] },
    { title: '3. Cận dưới: thứ EM thực sự làm tăng',
      body: `Từ P(x, z | θ) = P(z | x, θ) · P(x | θ), lấy log rồi lấy kỳ vọng theo z ~ P(z | x, θ):
\`\`\`math
log P(x | θ) = E_{z|x,θ} log P(x, z | θ) − E_{z|x,θ} log P(z | x, θ)
\`\`\`
z rời rạc nên P(z | x, θ) ≤ 1, log của nó ≤ 0, số hạng cuối (kể cả dấu trừ) **không âm**. Bỏ nó đi được cận dưới:
\`\`\`math
L(θ) ≥ LB(θ) = Σ_{i} E_{z|x_{i},θ} log P(x_{i}, z | θ)
\`\`\`
Trong LB, log nằm **trong** tổng theo z, áp thẳng lên từng thành phần nên tối ưu được.

**Ví dụ:** P(x, z = 1) = P(x, z = 2) = 0.1. Khi đó log P(x) = ln 0.2 = −1.609, còn LB = ln 0.1 = −2.303. Hiệu 0.693 = ln 2 chính là entropy (theo ln) của (0.5, 0.5).

**Mở rộng ngoài slide – vì sao L không giảm:** giữ T tính từ θ^{(t)} thì L(θ) ≥ Q(θ | θ^{(t)}) + entropy(T), và dấu bằng xảy ra tại θ = θ^{(t)}. Bước M làm Q không giảm, nên L cũng không giảm.`,
      pitfalls: ['LB nhỏ hơn hoặc bằng L; chỉ bằng nhau khi z đã chắc chắn (T toàn 0 và 1).',
        'Slide tr.17 nói EM hội tụ về điểm dừng của LB(θ). Với LB như trên, chính xác hơn là điểm dừng của **log-likelihood L**. L không bao giờ giảm qua các vòng, còn LB(θ) thì có thể.'] },
    { title: '4. Bước E: gán mềm bằng công thức Bayes',
      body: `Cố định tham số hiện tại, hỏi: điểm x_{i} có bao nhiêu phần khả năng do thành phần k sinh ra?
\`\`\`math
T_{ki} = P(z = k | x_{i}, θ) = φ_{k} · N(x_{i} | μ_{k}, Σ_{k}) / C
C = Σ_{k} φ_{k} · N(x_{i} | μ_{k}, Σ_{k})
\`\`\`
**Làm tay, với từng điểm:** (1) nhân trọng số với mật độ cho mỗi thành phần; (2) cộng lại ra C; (3) chia cho C.

**Ví dụ:** φ = (0.4, 0.6), mật độ 0.10 và 0.25. Hai tích là 0.04 và 0.15, C = 0.19 → T = (0.211, 0.789).

**Mẹo khi hai thành phần cùng σ²:** hệ số 1/√(2πσ²) triệt tiêu, chỉ cần so φ_{k} · e^{−(x − μ_{k})² / (2σ²)}.

Tóm tắt: với mỗi điểm, các T cộng lại bằng 1.`,
      pitfalls: ['Quên nhân φ_{k}: chỉ đúng khi các φ bằng nhau.',
        'Chuẩn hóa sai chiều: tổng bằng 1 theo **thành phần** (k) của một điểm, không phải theo các điểm của một thành phần.',
        'Quên ½ trong số mũ, hoặc dùng σ thay cho σ².',
        'Khi các σ² khác nhau, không được bỏ hệ số 1/√(2πσ²).'] },
    { title: '5. Bước M: thống kê có trọng số',
      body: `Coi T_{ki} là “số phần” của điểm i thuộc thành phần k. Tổng số phần là N_{k} = Σ_{i} T_{ki} = M · φ_{k}.
\`\`\`math
φ_{k} = N_{k} / M
μ_{k} = (1 / N_{k}) · Σ_{i} T_{ki} · x_{i}
Σ_{k} = (1 / N_{k}) · Σ_{i} T_{ki} · (x_{i} − μ_{k}) (x_{i} − μ_{k})^{T}
\`\`\`
Đây là tỉ lệ, trung bình, phương sai quen thuộc, chỉ thêm trọng số.

**Ví dụ:** x = 0, 4, 10 với T_{1} = 1, 0.5, 0. N_{1} = 1.5; φ_{1} = 0.5; μ_{1} = (0 + 2) / 1.5 = 1.333; σ²_{1} = (1 · 1.778 + 0.5 · 7.111) / 1.5 = 3.556.

**Kiểm nhanh:** các φ mới cộng lại bằng 1; μ_{k} mới nằm trong khoảng giá trị của dữ liệu.`,
      pitfalls: ['Mẫu số của μ và Σ là N_{k} = M·φ_{k} **mới**, không phải M. Slide tr.10 viết φ_{k} mà không ghi (t+1).',
        'Σ_{k} tính với μ_{k} **vừa cập nhật**, không phải μ_{k} cũ.',
        'Mọi điểm đều góp vào mọi thành phần, trừ khi T bằng đúng 0.'] },
    { title: '6. EM cho GMM và K-means',
      body: `Hai thuật toán cùng nhịp: gán điểm → cập nhật tham số → lặp.
\`\`\`
              K-means                 EM cho GMM
Bước 1        gán cứng, 1 cụm         gán mềm, T cộng lại bằng 1
Bước 2        tâm = trung bình        φ, μ, Σ có trọng số
Dựa vào       khoảng cách tới tâm     φ · mật độ (có tính độ rộng Σ)
Dạng cụm      thiên về cỡ tương tự    elip, cỡ và hướng khác nhau
\`\`\`
**Phân cụm bằng GMM:** học xong, gán x vào thành phần có T lớn nhất. Mỗi thành phần ứng với một vùng của không gian dữ liệu.

**Dữ liệu “chuột” (slide tr.13):** một cụm to nằm cạnh hai cụm nhỏ. K-means cắt bớt rìa cụm to cho hai cụm nhỏ vì rìa đó gần tâm nhỏ hơn; GMM biết cụm to có phương sai lớn nên giữ lại được.`,
      pitfalls: ['T là xác suất, không phải nhãn. Chỉ khi cần nhãn mới lấy thành phần có T lớn nhất.',
        'Gần tâm nào hơn chưa chắc thuộc thành phần đó: còn tùy σ² và φ.'] },
    { title: '7. EM tổng quát, hội tụ và hạn chế',
      body: `**Mô hình bất kỳ có biến ẩn z:**
• Khởi tạo θ^{(0)}, t = 0.
• **E:** lập Q(θ | θ^{(t)}) = Σ_{i} E_{z|x_{i},θ^{(t)}} log P(x_{i}, z | θ).
• **M:** θ^{(t+1)} = argmax_{θ} Q(θ | θ^{(t)}).
• Chưa hội tụ thì t ← t + 1 và lặp lại.

**Dừng khi:** LB(θ) ít đổi, hoặc θ ít đổi giữa hai vòng; thực tế đặt thêm số vòng tối đa.

**Hạn chế:**
• Chỉ tới một điểm dừng, thường là cực đại **địa phương**.
• Nhạy với khởi tạo: nên chạy nhiều lần, giữ lần có log-likelihood lớn nhất. Slide gợi ý dùng ý tưởng K-means++ để chọn tâm ban đầu.
• Có thể hội tụ chậm.
• Không dùng trực tiếp được khi bước E hoặc M khó tính.`,
      pitfalls: ['Trong Q(θ | θ^{(t)}), θ^{(t)} là số đã biết, dùng để tính P(z | x); θ là biến cần tìm. Slide tr.15 viết LB(θ^{(t−1)}) dễ làm lẫn hai vai trò này.',
        'Đồ thị nhiều đỉnh ở slide tr.17 là mật độ theo **x**. Chuyện EM kẹt là do log-likelihood theo **θ** có nhiều cực đại.'] }
  ],
  questions: [
    { id: 'ch10-1-q01', type: 'single', level: 1, tags: ['gmm', 'em'],
      stem: 'Trong mô hình hỗn hợp Gauss p(x) = Σ_{k} φ_{k} · N(x | μ_{k}, Σ_{k}), đại lượng φ_{k} là gì?',
      options: [
        { id: 'a', text: 'P(z = k): xác suất một điểm được sinh từ thành phần k, khi chưa biết x', why: 'Đây là trọng số của thành phần, đóng vai trò tiên nghiệm.' },
        { id: 'b', text: 'P(z = k | x): xác suất điểm x thuộc thành phần k, khi đã biết x', why: 'Đó là T, tính ở bước E. T thay đổi theo từng điểm, φ thì không.' },
        { id: 'c', text: 'Mật độ của điểm x theo phân bố Gauss của thành phần k', why: 'Đó là N(x | μ_{k}, Σ_{k}).' },
        { id: 'd', text: 'Tỉ lệ số điểm nằm gần tâm μ_{k} hơn các tâm khác', why: 'Đó là tỉ lệ theo kiểu gán cứng của K-means.' }
      ], answer: ['a'],
      explanation: 'P(z = k | φ) = φ_{k}. Trong bước M, φ_{k} được cập nhật bằng trung bình của T_{ki} trên mọi điểm.', ref: 'Bài 10.1 tr.6' },

    { id: 'ch10-1-q02', type: 'multi', level: 2, partial: true, tags: ['gmm'],
      stem: 'Bộ tham số nào **hợp lệ** cho một GMM một chiều?',
      options: [
        { id: 'a', text: 'φ = (0.2, 0.5, 0.3); μ = (−4, 0, 0); σ² = (1, 1, 9)', why: 'φ không âm, tổng bằng 1. Hai thành phần được phép trùng tâm.' },
        { id: 'b', text: 'φ = (0.6, 0.6); μ = (1, 5); σ² = (1, 1)', why: 'Tổng φ là 1.2, nên p(x) không tích phân bằng 1.' },
        { id: 'c', text: 'φ = (1.2, −0.2); μ = (1, 5); σ² = (1, 1)', why: 'Tổng bằng 1 nhưng có trọng số âm; φ là xác suất nên phải không âm.' },
        { id: 'd', text: 'φ = (0.5, 0.5); μ = (0, 3); σ² = (0.01, 9)', why: 'Hợp lệ. Mật độ của thành phần 1 vượt 1 ở gần tâm, điều đó được phép.' },
        { id: 'e', text: 'φ = (0.5, 0.5); μ = (0, 3); σ² = (1, −1)', why: 'Phương sai phải dương.' }
      ], answer: ['a', 'd'],
      explanation: 'Điều kiện: φ_{k} ≥ 0, Σ φ_{k} = 1, và mỗi phương sai dương. Tâm μ_{k} tùy ý.', ref: 'Bài 10.1 tr.6, 10' },

    { id: 'ch10-1-q03', type: 'table', level: 2, tags: ['gmm'],
      stem: 'GMM có φ = (0.3, 0.7). Tại một điểm x, mật độ theo từng thành phần là N(x | thành phần 1) = 0.20 và N(x | thành phần 2) = 0.05. Tính mật độ p(x) của hỗn hợp, 3 chữ số.',
      corner: '', rows: ['Điểm x'], cols: ['p(x)'], mode: 'num', tol: 0.002, answer: { '0|0': 0.095 },
      explanation: 'p(x) = 0.3 · 0.20 + 0.7 · 0.05 = 0.06 + 0.035 = 0.095. Ra 0.25 là cộng mà quên trọng số; ra 0.125 là coi hai trọng số bằng nhau.', ref: 'Bài 10.1 tr.6' },

    { id: 'ch10-1-q04', type: 'single', level: 2, tags: ['gmm', 'mle'],
      stem: 'Biểu thức nào là **log-likelihood** L(θ) mà MLE của GMM cần cực đại, và cũng chính là biểu thức khiến ta không giải thẳng được?',
      options: [
        { id: 'a', text: 'Σ_{i} log [ Σ_{k} φ_{k} · N(x_{i} | μ_{k}, Σ_{k}) ]', why: 'Mật độ của một điểm là tổng theo k; các điểm độc lập nên log của tích thành tổng theo i.' },
        { id: 'b', text: 'Σ_{i} Σ_{k} log [ φ_{k} · N(x_{i} | μ_{k}, Σ_{k}) ]', why: 'Đưa log vào trong tổng theo k là sai: log(a + b) ≠ log a + log b.' },
        { id: 'c', text: 'Σ_{i} Σ_{k} T_{ki} · log [ φ_{k} · N(x_{i} | μ_{k}, Σ_{k}) ]', why: 'Đây là cận dưới mà EM dùng thay cho L(θ); log đã nằm trong tổng nên dễ tối ưu.' },
        { id: 'd', text: 'log [ Σ_{i} Σ_{k} φ_{k} · N(x_{i} | μ_{k}, Σ_{k}) ]', why: 'Đây là cộng mật độ của các điểm. Các điểm độc lập thì phải **nhân** mật độ.' }
      ], answer: ['a'],
      explanation: 'Log đứng ngoài tổng theo k nên không triệt tiêu được hàm mũ, và không tách riêng được từng thành phần. EM vượt qua bằng cách chuyển sang cận dưới, nơi log nằm trong tổng.', ref: 'Bài 10.1 tr.6, 8, 9' },

    { id: 'ch10-1-q05', type: 'cloze', level: 2, tags: ['can-duoi', 'em'],
      stem: 'Điền vào lập luận tìm cận dưới của log-likelihood. `E` là kỳ vọng theo z ~ P(z|x,θ), z rời rạc.',
      code: `log P(x|θ) = E[ log {{b1}} ] − E[ log {{b2}} ]
Vì {{b3}} nên số hạng thứ hai, kể cả dấu trừ, không âm.
Do đó: log P(x|θ) {{b4}} E[ log P(x,z|θ) ]`,
      blanks: [
        { id: 'b1', choices: ['P(x,z|θ)', 'P(z|θ)', 'P(x|z,θ)'], answer: 'P(x,z|θ)' },
        { id: 'b2', choices: ['P(z|x,θ)', 'P(x|z,θ)', 'P(z|θ)'], answer: 'P(z|x,θ)' },
        { id: 'b3', choices: ['P(z|x,θ) ≤ 1 nên log của nó ≤ 0', 'P(z|x,θ) ≥ 1 nên log của nó ≥ 0', 'các P(z|x,θ) có tổng bằng 0'], answer: 'P(z|x,θ) ≤ 1 nên log của nó ≤ 0' },
        { id: 'b4', choices: ['≥', '≤', '='], answer: '≥' }
      ],
      explanation: 'Đẳng thức đầu là quy tắc nhân P(x, z) = P(z | x) · P(x) sau khi lấy log. Bỏ đi một lượng không âm thì được cận **dưới**. Lượng bị bỏ là entropy của P(z | x, θ).', ref: 'Bài 10.1 tr.8' },

    { id: 'ch10-1-q06', type: 'table', level: 3, tags: ['can-duoi'],
      stem: 'Dữ liệu chỉ có một điểm x và K = 2. Với θ hiện tại: P(x, z = 1 | θ) = 0.06 và P(x, z = 2 | θ) = 0.02. Tính log P(x | θ), cận dưới LB(θ) = E_{z|x,θ} log P(x, z | θ), và hiệu của chúng. Log tự nhiên, 3 chữ số.\nCho sẵn: ln 0.06 = −2.8134; ln 0.02 = −3.9120; ln 0.08 = −2.5257.',
      corner: '', rows: ['Giá trị'], cols: ['log P(x | θ)', 'LB(θ)', 'Hiệu'],
      mode: 'num', tol: 0.002, answer: { '0|0': -2.526, '0|1': -3.088, '0|2': 0.562 },
      explanation: `\`\`\`math
P(x | θ) = 0.06 + 0.02 = 0.08 → log = −2.526
T = (0.06 / 0.08, 0.02 / 0.08) = (0.75, 0.25)
LB = 0.75 · (−2.8134) + 0.25 · (−3.9120) = −3.088
Hiệu = 0.562
\`\`\`
Hiệu đúng bằng entropy (theo ln) của (0.75, 0.25). Càng chắc chắn x thuộc thành phần nào thì cận càng sát. Ra −3.363 ở LB là lấy trung bình cộng, quên trọng số T.`, ref: 'Bài 10.1 tr.8' },

    { id: 'ch10-1-q07', type: 'table', level: 2, tags: ['em', 'gmm', 'bayes'],
      stem: 'Bước E cho một điểm x: φ = (0.4, 0.6), mật độ theo hai thành phần là 0.30 và 0.05. Tính hằng số chuẩn hóa C và hai giá trị T_{1}, T_{2}, 3 chữ số.',
      corner: '', rows: ['Điểm x'], cols: ['C', 'T_{1}', 'T_{2}'],
      mode: 'num', tol: 0.002, answer: { '0|0': 0.15, '0|1': 0.8, '0|2': 0.2 },
      explanation: 'Hai tích: 0.4 · 0.30 = 0.12 và 0.6 · 0.05 = 0.03. C = 0.15; T_{1} = 0.12 / 0.15 = 0.8; T_{2} = 0.2. Ra 0.857 là quên nhân φ; ra 0.12 là quên chia cho C.', ref: 'Bài 10.1 tr.9–10' },

    { id: 'ch10-1-q08', type: 'table', level: 3, tags: ['em', 'gmm'],
      stem: 'GMM một chiều: μ_{1} = 0, μ_{2} = 4, hai thành phần cùng **phương sai** σ² = 4, φ = (0.5, 0.5). Tính T_{1} cho ba điểm, 3 chữ số.\nCho sẵn: e^{−1} = 0.3679; e^{−2} = 0.1353; e^{−0.5} = 0.6065; e^{−1.125} = 0.3247; e^{−0.125} = 0.8825.',
      corner: 'Điểm', rows: ['x = 0', 'x = 2', 'x = 3'], cols: ['T_{1}'],
      mode: 'num', tol: 0.002, answer: { '0|0': 0.881, '1|0': 0.5, '2|0': 0.269 },
      explanation: `Cùng σ² và φ nên chỉ cần so e^{−(x − μ)² / 8}.
\`\`\`math
x = 0: 1 và e^{−2} → T_{1} = 1 / 1.1353 = 0.881
x = 2: hai số bằng nhau → T_{1} = 0.5
x = 3: e^{−9/8} = 0.3247 và e^{−1/8} = 0.8825 → T_{1} = 0.3247 / 1.2072 = 0.269
\`\`\`
Ra 0.982 ở x = 0 là quên ½ trong số mũ. K-means sẽ gán x = 0 hẳn cho tâm 1; EM vẫn để lại 0.119 cho thành phần 2.`, ref: 'Bài 10.1 tr.6, 10' },

    { id: 'ch10-1-q09', type: 'single', level: 3, tags: ['em', 'gmm', 'bayes'],
      stem: 'GMM hai thành phần có cùng σ² và φ = (0.8, 0.2). Điểm x nằm **chính giữa** μ_{1} và μ_{2}. T_{1} của x bằng bao nhiêu?',
      options: [
        { id: 'a', text: '0.8', why: 'Hai mật độ bằng nhau nên triệt tiêu, còn lại 0.8 / (0.8 + 0.2).' },
        { id: 'b', text: '0.5', why: 'Chỉ đúng khi φ_{1} = φ_{2}. Đây là quên nhân trọng số.' },
        { id: 'c', text: '0.2', why: 'Đó là T_{2}.' },
        { id: 'd', text: 'Không tính được khi chưa biết μ và σ²', why: 'Không cần: hai khoảng cách bằng nhau và cùng σ² nên hai mật độ bằng nhau, dù giá trị là bao nhiêu.' }
      ], answer: ['a'],
      explanation: 'Khi dữ liệu không phân biệt được hai thành phần, hậu nghiệm T trở về đúng tiên nghiệm φ.', ref: 'Bài 10.1 tr.9' },

    { id: 'ch10-1-q10', type: 'table', level: 3, tags: ['em', 'gmm'],
      stem: 'Sau bước E có bảng dưới đây (M = 5, K = 2, T_{2} = 1 − T_{1}). Thực hiện bước M: tính φ và μ mới, 3 chữ số.',
      lang: 'none',
      code: `x    0    2    3    5    15
T₁   1.0  0.6  0.6  0.6  0.2`,
      corner: 'Thành phần', rows: ['1', '2'], cols: ['φ_{k}', 'μ_{k}'],
      mode: 'num', tol: 0.002, answer: { '0|0': 0.6, '0|1': 3, '1|0': 0.4, '1|1': 8 },
      explanation: `\`\`\`math
N_{1} = 1 + 0.6 + 0.6 + 0.6 + 0.2 = 3,   N_{2} = 2
φ = (3/5, 2/5) = (0.6, 0.4)
μ_{1} = (0 + 0.6 · (2 + 3 + 5) + 0.2 · 15) / 3 = 9/3 = 3
μ_{2} = (0.4 · (2 + 3 + 5) + 0.8 · 15) / 2 = 16/2 = 8
\`\`\`
Ra 1.8 và 3.2 là chia cho M thay vì N_{k}. Ra 2.5 và 15 là gán cứng rồi lấy trung bình như K-means.`, ref: 'Bài 10.1 tr.10' },

    { id: 'ch10-1-q11', type: 'table', level: 3, tags: ['em', 'gmm'],
      stem: 'Ba điểm x = 1, 3, 5 có T_{1} lần lượt là 1; 0.5; 0.5. Trước vòng này μ_{1} = 1. Tính μ_{1} mới và **phương sai** σ²_{1} mới theo bước M của slide (phương sai dùng μ vừa cập nhật), 2 chữ số.',
      corner: '', rows: ['Thành phần 1'], cols: ['μ_{1} mới', 'σ²_{1} mới'],
      mode: 'num', tol: 0.01, answer: { '0|0': 2.5, '0|1': 2.75 },
      explanation: `\`\`\`math
N_{1} = 2;   μ_{1} = (1 + 1.5 + 2.5) / 2 = 2.5
σ²_{1} = (1 · 1.5² + 0.5 · 0.5² + 0.5 · 2.5²) / 2 = (2.25 + 0.125 + 3.125) / 2 = 2.75
\`\`\`
Ra 5 là dùng μ cũ; ra 1.83 là chia cho M = 3; ra 2.67 là bỏ trọng số; ra 1.66 là độ lệch chuẩn chứ không phải phương sai.`, ref: 'Bài 10.1 tr.10' },

    { id: 'ch10-1-q12', type: 'cloze', level: 2, tags: ['em', 'gmm'],
      stem: 'Điền vào mã giả EM cho GMM. `T[k,i]` là gán mềm, `S[k]` là ma trận hiệp phương sai, `tổng_i` là tổng trên M điểm.',
      code: `khởi tạo phi, mu, S;  phi phải thỏa: {{b1}}
lặp tới khi hội tụ:
  Bước E, với mọi k và i:
    T[k,i] = {{b2}} / C[i]        # C[i]: hằng số chuẩn hóa
  Bước M, với mọi k:
    phi[k] = {{b3}}
    mu[k]  = tổng_i( T[k,i]·x[i] ) / {{b4}}
    d[i]   = x[i] − {{b5}}
    S[k]   = tổng_i( T[k,i]·d[i]·d[i]ᵀ ) / (M·phi[k])`,
      blanks: [
        { id: 'b1', choices: ['không âm, tổng bằng 1', 'tổng bằng 1, dấu tùy ý', 'mỗi phần tử bằng 1'], answer: 'không âm, tổng bằng 1' },
        { id: 'b2', choices: ['phi[k]·N(x[i] | mu[k], S[k])', 'N(x[i] | mu[k], S[k])', 'phi[k]·|x[i] − mu[k]|'], answer: 'phi[k]·N(x[i] | mu[k], S[k])' },
        { id: 'b3', choices: ['tổng_i( T[k,i] ) / M', 'tổng_i( T[k,i] )', '1 / K'], answer: 'tổng_i( T[k,i] ) / M' },
        { id: 'b4', choices: ['(M·phi[k])', 'M', 'K'], answer: '(M·phi[k])' },
        { id: 'b5', choices: ['mu[k] vừa cập nhật', 'mu[k] của vòng trước', 'trung bình của mọi x'], answer: 'mu[k] vừa cập nhật' }
      ],
      explanation: 'M·phi[k] chính là tổng các T[k,i], tức “số điểm” của thành phần k. Vì vậy phi[k] phải được cập nhật trước khi dùng làm mẫu số.', ref: 'Bài 10.1 tr.10' },

    { id: 'ch10-1-q13', type: 'order', level: 2, tags: ['em'],
      stem: 'Sắp xếp các bước của thuật toán EM **tổng quát**.',
      items: [
        { id: 'e', text: 'Dùng θ^{(t)} để tính P(z | x, θ^{(t)}) và lập hàm Q(θ | θ^{(t)})' },
        { id: 'r', text: 'Trả về tham số cuối cùng' },
        { id: 'i', text: 'Chọn θ^{(0)}, đặt t = 0' },
        { id: 'c', text: 'Kiểm tra hội tụ; chưa đạt thì tăng t và quay lại bước E' },
        { id: 'm', text: 'Tìm θ^{(t+1)} làm Q(θ | θ^{(t)}) lớn nhất' }
      ], answerOrder: ['i', 'e', 'm', 'c', 'r'],
      explanation: 'Không thể làm M trước E: hàm Q chỉ có sau khi biết P(z | x, θ^{(t)}).', ref: 'Bài 10.1 tr.15' },

    { id: 'ch10-1-q14', type: 'single', level: 2, tags: ['em', 'can-duoi'],
      stem: 'Trong bước M ta tìm θ làm lớn nhất Q(θ | θ^{(t)}) = Σ_{i} E log P(x_{i}, z | θ). Hai ký hiệu θ và θ^{(t)} đóng vai trò gì?',
      options: [
        { id: 'a', text: 'θ^{(t)} đã biết, dùng để tính P(z | x) cho kỳ vọng; θ là biến cần tìm', why: 'Vì P(z | x) đã cố định nên bài toán còn lại dễ tối ưu.' },
        { id: 'b', text: 'θ đã biết, dùng để tính P(z | x) cho kỳ vọng; θ^{(t)} là biến cần tìm', why: 'Đảo vai trò: θ^{(t)} là kết quả của vòng trước.' },
        { id: 'c', text: 'Cả hai là biến và được tối ưu đồng thời trong bước M', why: 'Khi đó P(z | x) cũng đổi theo và bài toán khó như ban đầu.' },
        { id: 'd', text: 'Cả hai là một, đều bằng nghiệm tối ưu của log-likelihood', why: 'Chỉ khi đã hội tụ thì θ^{(t+1)} mới bằng θ^{(t)}, và đó chưa chắc là nghiệm tối ưu toàn cục.' }
      ], answer: ['a'],
      explanation: 'Slide tr.15 viết Q(θ | θ^{(t)}) = LB(θ^{(t−1)}), dễ gây lẫn; phần chú thích tiếng Việt cùng trang nói đúng: “cố định giá trị θ^{(t)} đã biết ở bước trước”.', ref: 'Bài 10.1 tr.15' },

    { id: 'ch10-1-q15', type: 'multi', level: 1, partial: true, tags: ['em', 'hoi-tu'],
      stem: 'Theo slide, có thể dừng EM khi nào?',
      options: [
        { id: 'a', text: 'LB(θ) thay đổi rất ít giữa hai vòng liên tiếp', why: 'Điều kiện thứ nhất ở tr.16.' },
        { id: 'b', text: 'θ thay đổi rất ít giữa hai vòng liên tiếp', why: 'Điều kiện thứ hai ở tr.16.' },
        { id: 'c', text: 'Đã chạy đủ số vòng tối đa cho phép', why: 'Slide nêu là việc cần làm trong thực tế.' },
        { id: 'd', text: 'Mọi giá trị T_{ki} đều bằng 0 hoặc 1', why: 'EM gán mềm; T thường không bao giờ bằng đúng 0 hoặc 1, kể cả khi đã hội tụ.' },
        { id: 'e', text: 'Accuracy trên tập huấn luyện đạt 100%', why: 'Dữ liệu không có nhãn nên không có accuracy để tính.' }
      ], answer: ['a', 'b', 'c'],
      explanation: 'Trong thực hành thường theo dõi log-likelihood L, vì L không giảm qua các vòng, còn LB(θ) định nghĩa ở tr.8 thì có thể giảm.', ref: 'Bài 10.1 tr.16' },

    { id: 'ch10-1-q16', type: 'multi', level: 2, partial: true, tags: ['em', 'kmeans', 'gmm'],
      stem: 'So sánh K-means và EM cho GMM. Những phát biểu nào **đúng**?',
      options: [
        { id: 'a', text: 'K-means gán mỗi điểm vào đúng một cụm; EM cho mỗi điểm một phân bố trên các thành phần', why: 'Gán cứng và gán mềm.' },
        { id: 'b', text: 'GMM mô tả được các cụm có hình dạng và độ rộng khác nhau', why: 'Mỗi thành phần có Σ_{k} riêng.' },
        { id: 'c', text: 'Cả hai lặp luân phiên: xác định điểm thuộc đâu, rồi cập nhật tham số', why: 'Đó là lý do slide dùng K-means để dẫn vào EM.' },
        { id: 'd', text: 'EM luôn tìm được nghiệm tối ưu toàn cục, còn K-means thì không', why: 'Cả hai chỉ chắc tới nghiệm địa phương và đều nhạy với khởi tạo.' },
        { id: 'e', text: 'Bước 2 của K-means cập nhật cả tâm và ma trận hiệp phương sai của cụm', why: 'K-means chỉ tính lại tâm (trung bình).' }
      ], answer: ['a', 'b', 'c'],
      explanation: 'EM cho GMM có thêm φ và Σ, đổi lại có nhiều tham số hơn và mỗi vòng tính nặng hơn.', ref: 'Bài 10.1 tr.7, 13, 17' },

    { id: 'ch10-1-q17', type: 'single', level: 3, tags: ['kmeans', 'gmm'],
      stem: 'Hai cụm một chiều: cụm C1 hẹp có μ_{1} = 0, σ²_{1} = 1; cụm C2 rộng có μ_{2} = 10, σ²_{2} = 25; φ = (0.5, 0.5). Điểm x = 4 được gán vào đâu nếu (i) dùng K-means với hai tâm trên, (ii) lấy thành phần có T lớn nhất của GMM?\nCho sẵn: N(4 | 0, 1) = 0.00013; N(4 | 10, 25) = 0.0388.',
      options: [
        { id: 'a', text: 'K-means: C1; GMM: C2', why: 'Khoảng cách 4 < 6 nên K-means chọn C1; mật độ theo C2 lớn hơn khoảng 290 lần nên GMM chọn C2.' },
        { id: 'b', text: 'K-means: C1; GMM: C1', why: 'GMM không chỉ xét khoảng cách: 4 là 4 độ lệch chuẩn của C1, nhưng chỉ 1.2 độ lệch chuẩn của C2.' },
        { id: 'c', text: 'K-means: C2; GMM: C2', why: 'K-means chỉ xét khoảng cách tới tâm, |4 − 0| = 4 < |4 − 10| = 6.' },
        { id: 'd', text: 'K-means: C2; GMM: C1', why: 'Đảo ngược cả hai.' }
      ], answer: ['a'],
      explanation: 'Đây chính là hiện tượng ở bộ dữ liệu “chuột”: K-means cắt rìa cụm rộng cho cụm hẹp nằm gần đó, còn GMM thì không.', ref: 'Bài 10.1 tr.13' },

    { id: 'ch10-1-q18', type: 'single', level: 3, tags: ['em', 'hoi-tu'],
      stem: 'Chạy EM (cài đặt đúng) hai lần trên cùng dữ liệu, cùng K, khác khởi tạo. Cả hai lần đều hội tụ, log-likelihood cuối là −412.6 và −398.1. Nhận định nào hợp lý nhất?',
      options: [
        { id: 'a', text: 'Hai lần dừng ở hai điểm khác nhau; nên giữ lần có −398.1', why: 'EM nhạy với khởi tạo; log-likelihood lớn hơn nghĩa là mô hình khớp dữ liệu hơn.' },
        { id: 'b', text: 'Hai lần dừng ở hai điểm khác nhau; nên giữ lần có −412.6', why: 'Ta **cực đại** log-likelihood. −398.1 > −412.6.' },
        { id: 'c', text: 'Chắc chắn một lần chưa hội tụ, vì EM chỉ có một điểm dừng', why: 'Log-likelihood của GMM không lõm và có thể có nhiều cực đại.' },
        { id: 'd', text: 'Nên lấy trung bình tham số của hai lần để được mô hình tốt hơn', why: 'Trung bình hai nghiệm địa phương nói chung không phải một nghiệm tốt; thứ tự thành phần cũng có thể khác nhau.' }
      ], answer: ['a'],
      explanation: 'Cách làm thường dùng: chạy nhiều khởi tạo, giữ lần có log-likelihood lớn nhất. Ngay cả lần đó cũng chưa chắc là cực đại toàn cục.', ref: 'Bài 10.1 tr.17, 19' },

    { id: 'ch10-1-q19', type: 'table', level: 2, tags: ['gmm', 'em'],
      stem: 'Bảng T của GMM ba thành phần bị mất mỗi hàng một ô. Điền ô bị mất, rồi gán mỗi điểm vào cụm C1, C2 hoặc C3 theo T lớn nhất.',
      corner: 'Điểm', rows: ['x_{1}: T = (0.7, 0.2, ?)', 'x_{2}: T = (0.15, 0.45, ?)', 'x_{3}: T = (?, 0.35, 0.2)'], cols: ['Ô bị mất', 'Cụm'],
      mode: 'num', tol: 0.002, modes: { '0|1': 'text', '1|1': 'text', '2|1': 'text' },
      placeholder: { '0|1': 'C1/C2/C3', '1|1': 'C1/C2/C3', '2|1': 'C1/C2/C3' },
      answer: { '0|0': 0.1, '0|1': 'C1', '1|0': 0.4, '1|1': 'C2', '2|0': 0.45, '2|1': 'C1' },
      explanation: 'Với mỗi điểm, các T cộng lại bằng 1. x_{1}: thiếu 0.1, lớn nhất 0.7 → C1. x_{2}: thiếu 0.4, lớn nhất 0.45 → C2. x_{3}: thiếu 0.45, đó cũng là giá trị lớn nhất → C1. Gán cứng làm mất thông tin: x_{2} gần như phân vân giữa C2 và C3.', ref: 'Bài 10.1 tr.7, 18' },

    { id: 'ch10-1-q20', type: 'multi', level: 2, partial: true, tags: ['em', 'hoi-tu'],
      stem: 'Những phát biểu nào là hạn chế **thật sự** của EM theo slide?',
      options: [
        { id: 'a', text: 'Kết quả phụ thuộc vào cách khởi tạo', why: 'Slide tr.19: nhạy với khởi tạo.' },
        { id: 'b', text: 'Đôi khi hội tụ chậm', why: 'Slide tr.19.' },
        { id: 'c', text: 'Khó áp dụng khi kỳ vọng hoặc bài toán cực đại không dễ tính', why: 'Slide tr.19 nêu ví dụ các mô hình phân cấp, mô hình hỗn hợp Bayes.' },
        { id: 'd', text: 'Cần biết trước nhãn z của từng điểm huấn luyện', why: 'Ngược lại: EM được dùng chính vì z không quan sát được.' },
        { id: 'e', text: 'Chỉ áp dụng được cho phân bố Gauss', why: 'EM dùng cho mọi mô hình có biến ẩn mà bước E, M tính được, vd hỗn hợp Bernoulli.' }
      ], answer: ['a', 'b', 'c'],
      explanation: 'Slide cũng gợi ý dùng ý tưởng K-means++ (chọn tâm ban đầu cách xa nhau) để giảm bớt vấn đề khởi tạo; điều này không bảo đảm đạt cực đại toàn cục.', ref: 'Bài 10.1 tr.14, 18, 19' },

    { id: 'ch10-1-q21', type: 'scenario', level: 4, tags: ['em', 'gmm'],
      stem: 'Một bạn làm bước E rồi tính φ cho 3 điểm, K = 2. Các tích φ_{k} · N(x_{i} | …) ở bước 1 đã được kiểm là **đúng**. Bài làm có một bước sai.',
      lang: 'none',
      code: `Bước 1. Tích φ[k]·N(x[i] | ...)
          x1     x2     x3
  k = 1   0.12   0.03   0.05
  k = 2   0.04   0.09   0.01

Bước 2. T: chia mỗi hàng cho tổng của hàng đó (0.20 và 0.14)
  k = 1   0.600  0.150  0.250
  k = 2   0.286  0.643  0.071

Bước 3. φ[k] mới = trung bình của hàng k trong T
  φ = (0.333, 0.333)`,
      parts: [
        { type: 'single', stem: 'Bước nào sai?', options: [
          { id: 'a', text: 'Bước 2: phải chia mỗi cột cho tổng của cột', why: 'T_{ki} = P(z = k | x_{i}): với một điểm, tổng theo k phải bằng 1.' },
          { id: 'b', text: 'Bước 3: phải lấy tổng của hàng, không chia cho 3', why: 'φ_{k} = (1/M) Σ_{i} T_{ki} là đúng công thức.' },
          { id: 'c', text: 'Bước 3: phải chuẩn hóa lại φ thành (0.5, 0.5)', why: 'Cách này chỉ che dấu hiệu sai. Với T đúng, tổng φ tự bằng 1.' }
        ], answer: ['a'], explanation: 'Dấu hiệu nhận ra: φ mới có tổng 0.667 thay vì 1; cột x1 của T có tổng 0.886.' },
        { type: 'table', stem: 'Tính lại T_{1} của từng điểm và φ_{1} mới, 3 chữ số.', corner: '', rows: ['Thành phần 1'], cols: ['T_{1}, điểm x_{1}', 'T_{1}, điểm x_{2}', 'T_{1}, điểm x_{3}', 'φ_{1} mới'],
          mode: 'num', tol: 0.002, answer: { '0|0': 0.75, '0|1': 0.25, '0|2': 0.833, '0|3': 0.611 },
          explanation: '0.12/0.16 = 0.75; 0.03/0.12 = 0.25; 0.05/0.06 = 0.833. φ_{1} = (0.75 + 0.25 + 0.833)/3 = 0.611, φ_{2} = 0.389.' }
      ],
      explanation: 'Chuẩn hóa theo hàng luôn cho φ_{k} = 1/M với mọi k, bất kể dữ liệu. Kiểm hai tổng, Σ_{k} T_{ki} = 1 và Σ_{k} φ_{k} = 1, là phát hiện được ngay.', ref: 'Bài 10.1 tr.9–10' },

    { id: 'ch10-1-tl1', type: 'scenario', essay: true, level: 3, tags: ['em', 'gmm', 'kmeans'],
      stem: '**Tự luận.** Chạy trọn **một vòng EM** cho GMM một chiều, K = 2, trên bốn điểm x = 3, 4, 6, 10.\nKhởi tạo: μ = (2, 8); phương sai σ² = 6 cho cả hai; φ = (0.75, 0.25). Số trung gian giữ ít nhất 4 chữ số.\nGợi ý: vì cùng σ², T_{1} / T_{2} = (φ_{1} / φ_{2}) · e^{5 − x}. Cho sẵn e^{2} = 7.3891; e^{1} = 2.7183; e^{−1} = 0.3679; e^{−5} = 0.0067.',
      parts: [
        { type: 'table', stem: '**Bước E.** T_{1} của từng điểm, 3 chữ số.', corner: 'Điểm', rows: ['x = 3', 'x = 4', 'x = 6', 'x = 10'], cols: ['T_{1}'],
          mode: 'num', tol: 0.002, answer: { '0|0': 0.957, '1|0': 0.891, '2|0': 0.525, '3|0': 0.020 },
          explanation: `Tỉ số r = 3 · e^{5 − x}, và T_{1} = r / (1 + r).
\`\`\`math
x = 3: r = 22.167 → 0.9568
x = 4: r = 8.155 → 0.8908
x = 6: r = 1.104 → 0.5246
x = 10: r = 0.0202 → 0.0198
\`\`\`
Ra 0.269 ở x = 6 là quên φ.` },
        { type: 'table', stem: '**Bước M.** Dùng T_{1} = 0.9568; 0.8908; 0.5246; 0.0198. Tính φ_{1} (3 chữ số) và hai tâm mới (2 chữ số).', corner: '', rows: ['Giá trị mới'], cols: ['φ_{1}', 'μ_{1}', 'μ_{2}'],
          mode: 'num', tol: 0.01, tols: { '0|0': 0.002 }, answer: { '0|0': 0.598, '0|1': 4.09, '0|2': 8.22 },
          explanation: `\`\`\`math
N_{1} = 2.3920;   N_{2} = 4 − 2.3920 = 1.6080;   φ_{1} = 2.3920 / 4 = 0.598
μ_{1} = (3 · 0.9568 + 4 · 0.8908 + 6 · 0.5246 + 10 · 0.0198) / 2.3920 = 9.7792 / 2.3920 = 4.09
μ_{2} = (23 − 9.7792) / 1.6080 = 8.22
\`\`\`` },
        { type: 'table', stem: 'Tính hai **phương sai** mới, dùng μ_{1} = 4.088 và μ_{2} = 8.222, 2 chữ số.', corner: '', rows: ['Giá trị mới'], cols: ['σ²_{1}', 'σ²_{2}'],
          mode: 'num', tol: 0.01, answer: { '0|0': 1.57, '0|1': 5.33 },
          explanation: `\`\`\`math
σ²_{1} = (0.9568 · 1.1837 + 0.8908 · 0.0077 + 0.5246 · 3.6557 + 0.0198 · 34.952) / 2.3920 = 1.57
σ²_{2} = (0.0432 · 27.269 + 0.1092 · 17.825 + 0.4754 · 4.9373 + 0.9802 · 3.1613) / 1.6080 = 5.33
\`\`\`
Dùng μ cũ sẽ ra 5.93 ở σ²_{1}.` },
        { type: 'single', stem: 'Với tham số **ban đầu**, điểm x = 6 thuộc cụm nào theo T lớn nhất, và K-means với hai tâm 2 và 8 gán nó vào cụm nào?', options: [
          { id: 'a', text: 'EM: cụm 1; K-means: cụm 2', why: 'T_{1} = 0.525 > 0.5 nhờ φ_{1} lớn; khoảng cách tới tâm là 4 và 2 nên K-means chọn cụm 2.' },
          { id: 'b', text: 'EM: cụm 2; K-means: cụm 2', why: 'Đây là kết quả khi quên φ: T_{1} = 0.269.' },
          { id: 'c', text: 'EM: cụm 1; K-means: cụm 1', why: 'K-means không dùng φ; |6 − 8| = 2 < |6 − 2| = 4.' }
        ], answer: ['a'], explanation: 'Thành phần có φ lớn “kéo” ranh giới về phía thành phần kia.' }
      ],
      explanation: `**Sau một vòng:** φ = (0.598, 0.402), μ = (4.09, 8.22), σ² = (1.57, 5.33). Log-likelihood tăng từ −10.77 lên −8.82.

**Thang điểm gợi ý (10):** bước E 4; φ và μ 3; σ² 2; so sánh K-means 1. Làm tiếp từ T đã làm tròn 3 chữ số vẫn được chấp nhận.`, ref: 'Bài 10.1 tr.7, 10' },

    { id: 'ch10-1-tl2', type: 'scenario', essay: true, level: 3, tags: ['em', 'gmm'],
      stem: '**Tự luận.** Bước M trong **hai chiều**. Bốn điểm và T_{1} như bảng. Tính tham số mới của thành phần 1; hiệp phương sai dùng μ_{1} vừa cập nhật.',
      lang: 'none',
      code: `Điểm    x1      x2      x3      x4
Tọa độ  (0,0)   (2,0)   (2,4)   (5,1)
T₁      0.5     0.5     1       0`,
      parts: [
        { type: 'table', stem: 'φ_{1} và hai tọa độ của μ_{1}, 2 chữ số.', corner: '', rows: ['Thành phần 1'], cols: ['φ_{1}', 'μ_{1}, tọa độ 1', 'μ_{1}, tọa độ 2'],
          mode: 'num', tol: 0.01, answer: { '0|0': 0.5, '0|1': 1.5, '0|2': 2 },
          explanation: 'N_{1} = 0.5 + 0.5 + 1 + 0 = 2 → φ_{1} = 2/4 = 0.5. μ_{1} = (0.5 · (0, 0) + 0.5 · (2, 0) + 1 · (2, 4)) / 2 = (3, 4) / 2 = (1.5, 2). Điểm x_{4} có T = 0 nên không góp gì.' },
        { type: 'table', stem: 'Dùng μ_{1} = (1.5, 2). Tính ba phần tử của Σ_{1} (ma trận đối xứng), 2 chữ số.', corner: '', rows: ['Σ_{1}'], cols: ['hàng 1 cột 1', 'hàng 1 cột 2', 'hàng 2 cột 2'],
          mode: 'num', tol: 0.01, answer: { '0|0': 0.75, '0|1': 1, '0|2': 4 },
          explanation: `Độ lệch: d_{1} = (−1.5, −2), d_{2} = (0.5, −2), d_{3} = (0.5, 2).
\`\`\`math
hàng 1 cột 1: (0.5 · 2.25 + 0.5 · 0.25 + 1 · 0.25) / 2 = 1.5 / 2 = 0.75
hàng 1 cột 2: (0.5 · 3 + 0.5 · (−1) + 1 · 1) / 2 = 2 / 2 = 1
hàng 2 cột 2: (0.5 · 4 + 0.5 · 4 + 1 · 4) / 2 = 8 / 2 = 4
\`\`\`` },
        { type: 'single', stem: 'Σ_{1} vừa tính cho biết gì về hình dạng cụm 1?', options: [
          { id: 'a', text: 'Elip nghiêng: tọa độ 1 tăng thì tọa độ 2 có xu hướng tăng', why: 'Phần tử ngoài đường chéo dương, và hai phương sai khác nhau.' },
          { id: 'b', text: 'Elip có trục song song với hai trục tọa độ', why: 'Chỉ khi phần tử ngoài đường chéo bằng 0.' },
          { id: 'c', text: 'Hình tròn, giống cụm của K-means', why: 'Cần hai phương sai bằng nhau và hiệp phương sai bằng 0.' }
        ], answer: ['a'], explanation: 'K-means chỉ giữ tâm (1.5, 2) và bỏ hết thông tin về hình dạng này.' }
      ],
      explanation: `**Kết quả:** φ_{1} = 0.5; μ_{1} = (1.5, 2); Σ_{1} có đường chéo 0.75 và 4, ngoài đường chéo là 1. Định thức 0.75 · 4 − 1 = 2 > 0 nên ma trận hợp lệ.

**Thang điểm gợi ý (10):** φ 1; μ 3; Σ 5; nhận xét 1. Sai hay gặp: chia cho M = 4 (ra 0.375; 0.5; 2) hoặc bỏ T, tính cả x_{4}.`, ref: 'Bài 10.1 tr.10, 13' },

    /* ---------- Nâng cao: design/ch10-1-nang-cao.md ---------- */
    { id: 'ch10-1-q22', type: 'scenario', level: 4, tags: ['nang-cao', 'em', 'hoi-tu'],
      stem: 'Một bạn khởi tạo hai thành phần của GMM **giống hệt nhau**: μ_{1} = μ_{2} = 2, σ²_{1} = σ²_{2} = 4, nhưng φ = (0.3, 0.7). Dữ liệu: x = 1, 3, 8.',
      parts: [
        { type: 'table', stem: 'Tính T_{1} của điểm x = 8 ở vòng đầu, rồi các tâm và phương sai sau bước M (phương sai dùng μ mới), 2 chữ số.', corner: '', rows: ['Kết quả'], cols: ['T_{1} của x = 8', 'μ_{1} mới', 'μ_{2} mới', 'σ²_{1} mới'],
          mode: 'num', tol: 0.01, answer: { '0|0': 0.3, '0|1': 4, '0|2': 4, '0|3': 8.67 },
          explanation: 'Hai mật độ bằng nhau tại mọi x nên T_{1} = 0.3, T_{2} = 0.7 với **mọi** điểm. Trọng số đều nhau thì bước M cho trung bình và phương sai thường: μ = 12/3 = 4; σ² = (9 + 1 + 16)/3 = 8.67.' },
        { type: 'single', stem: 'Chạy thêm nhiều vòng (tính chính xác, không sai số) thì sao?', options: [
          { id: 'a', text: 'Hai thành phần mãi trùng nhau; mô hình chỉ như một phân bố Gauss', why: 'Sau vòng 1 hai thành phần vẫn giống hệt, nên lập luận trên lặp lại y nguyên.' },
          { id: 'b', text: 'Hai thành phần dần tách ra, vì φ_{1} khác φ_{2}', why: 'φ khác nhau không làm T khác nhau giữa các điểm, nên không có gì kéo hai tâm về hai phía.' },
          { id: 'c', text: 'φ dần về (0.5, 0.5), sau đó hai tâm mới tách ra', why: 'φ_{1} mới là trung bình của các T_{1} = 0.3, nên giữ nguyên 0.3.' },
          { id: 'd', text: 'Thành phần 1 biến mất vì có trọng số nhỏ hơn', why: 'φ_{1} giữ nguyên 0.3, không giảm.' }
        ], answer: ['a'], explanation: 'Đây là một điểm dừng của EM nhưng không phải lời giải mong muốn.' }
      ],
      explanation: '**Nâng cao (Claude soạn).** Điểm khởi tạo đối xứng là điểm dừng mà EM không tự thoát. Vì vậy phải khởi tạo các thành phần **khác nhau**, vd chọn tâm là các điểm dữ liệu cách xa nhau như ý tưởng K-means++.', ref: 'Bài 10.1 tr.10, 17, 19' },

    { id: 'ch10-1-q23', type: 'scenario', level: 3, tags: ['nang-cao', 'em', 'kmeans'],
      stem: 'GMM có μ_{1} = 1, μ_{2} = 6, φ = (0.5, 0.5) và **cùng** phương sai σ². Xét điểm x = 3 khi σ² giảm dần.\nCho sẵn e^{−0.5} = 0.6065; e^{−1} = 0.3679; e^{−5} = 0.0067.',
      parts: [
        { type: 'table', stem: 'Tính T_{1} của x = 3, 3 chữ số.', corner: 'Phương sai', rows: ['σ² = 5', 'σ² = 2.5', 'σ² = 0.5'], cols: ['T_{1}'],
          mode: 'num', tol: 0.002, answer: { '0|0': 0.622, '1|0': 0.731, '2|0': 0.993 },
          explanation: 'T_{2} / T_{1} = e^{−(9 − 4) / (2σ²)} = e^{−5 / (2σ²)}. Lần lượt là e^{−0.5}, e^{−1}, e^{−5} → T_{1} = 1/1.6065, 1/1.3679, 1/1.0067.' },
        { type: 'single', stem: 'Nếu cố định σ² chung ở một giá trị rất gần 0, bước E tiến tới điều gì?', options: [
          { id: 'a', text: 'Gán cứng vào tâm gần nhất, như bước 1 của K-means', why: 'T của tâm gần hơn tiến tới 1, của tâm kia tiến tới 0.' },
          { id: 'b', text: 'Mọi T tiến tới 0.5, tức là không phân biệt được', why: 'Đó là khi σ² rất **lớn**.' },
          { id: 'c', text: 'Mọi T tiến tới φ_{k}, không phụ thuộc x', why: 'Cũng là trường hợp σ² rất lớn, hoặc hai thành phần trùng nhau.' }
        ], answer: ['a'], explanation: 'Trừ các điểm cách đều hai tâm. Khi đó ảnh hưởng của φ cũng mất dần.' }
      ],
      explanation: '**Nâng cao (Claude soạn), mở rộng ngoài slide.** K-means có thể xem là trường hợp giới hạn của EM khi mọi thành phần có cùng Σ = σ²·I, σ² cố định và tiến về 0. Slide chỉ so sánh hai thuật toán ở mức gán cứng và gán mềm.', ref: 'Bài 10.1 tr.7, 13' },

    { id: 'ch10-1-q24', type: 'single', level: 4, tags: ['nang-cao', 'em', 'hoi-tu'],
      stem: 'Bạn tự cài EM cho GMM, bước E và bước M đều tính theo công thức chính xác trên **toàn bộ** dữ liệu. Log-likelihood L(θ) in ra sau từng vòng là:\n−210.4 → −188.2 → −190.7 → −186.0\nKết luận nào đúng?',
      options: [
        { id: 'a', text: 'Cài đặt có lỗi: L(θ) không được giảm giữa hai vòng', why: 'Từ −188.2 xuống −190.7 là giảm 2.5, quá lớn để là sai số làm tròn.' },
        { id: 'b', text: 'Bình thường: EM có yếu tố ngẫu nhiên nên L(θ) dao động', why: 'Chỉ khởi tạo là ngẫu nhiên. Sau đó mỗi vòng là phép tính tất định.' },
        { id: 'c', text: 'Bình thường: EM đang thoát khỏi một cực đại địa phương', why: 'EM không có cơ chế thoát; nó chỉ đi lên hoặc đứng yên.' },
        { id: 'd', text: 'Bước học quá lớn: cần giảm learning rate rồi chạy lại', why: 'EM không có learning rate; bước M nhảy thẳng tới điểm cực đại của Q.' }
      ], answer: ['a'],
      explanation: `**Nâng cao (Claude soạn), mở rộng ngoài slide.** Gọi H là entropy của P(z | x, θ^{(t)}), không phụ thuộc θ:
\`\`\`math
L(θ^{(t+1)}) ≥ Q(θ^{(t+1)} | θ^{(t)}) + H ≥ Q(θ^{(t)} | θ^{(t)}) + H = L(θ^{(t)})
\`\`\`
Dấu ≥ đầu là cận dưới, dấu ≥ sau là do bước M cực đại Q. Vì vậy theo dõi L là phép thử rẻ nhất khi cài EM. Lưu ý: tính chất này là của L, không phải của LB(θ) định nghĩa ở slide tr.8.`, ref: 'Bài 10.1 tr.8, 15' },

    { id: 'ch10-1-q25', type: 'scenario', level: 4, tags: ['nang-cao', 'em', 'gmm'],
      stem: 'Đoạn NumPy dưới đây cài một vòng EM cho GMM một chiều. `x` có dạng (M,), các tham số có dạng (K,), `var` là phương sai. Code chạy không báo lỗi nhưng kết quả sai so với công thức của slide.',
      code: `import numpy as np

def em_step(x, phi, mu, var):
    d2 = (x[:, None] - mu) ** 2                                  # (M, K)
    joint = phi * np.exp(-d2 / (2 * var)) / np.sqrt(2 * np.pi * var)
    T = joint / joint.sum(axis=1, keepdims=True)                 # dòng A
    Nk = T.sum(axis=0)
    phi = Nk / len(x)                                            # dòng B
    var = (T * (x[:, None] - mu) ** 2).sum(axis=0) / Nk          # dòng C
    mu = (T * x[:, None]).sum(axis=0) / Nk                       # dòng D
    return phi, mu, var`,
      parts: [
        { type: 'single', stem: 'Dòng nào gây sai?', options: [
          { id: 'a', text: 'Dòng C: phương sai được tính khi `mu` chưa cập nhật', why: 'Công thức Σ_{k}^{(t+1)} dùng μ_{k}^{(t+1)}. Phải đặt dòng D lên trước dòng C.' },
          { id: 'b', text: 'Dòng A: phải chuẩn hóa theo `axis=0`, tức là theo các điểm', why: 'Mỗi hàng là một điểm, mỗi cột là một thành phần; tổng theo thành phần là `axis=1`, đúng.' },
          { id: 'c', text: 'Dòng B: phải chia cho K, vì φ là tỉ lệ giữa các thành phần', why: 'φ_{k} = N_{k} / M, đúng như code.' },
          { id: 'd', text: 'Dòng D: phải chia cho `len(x)`, vì μ là trung bình của M điểm', why: 'Mẫu số đúng là N_{k} = M·φ_{k}.' }
        ], answer: ['a'], explanation: 'Lỗi thứ tự cập nhật: giá trị in ra vẫn dương và “trông hợp lý” nên rất dễ bỏ qua.' },
        { type: 'table', stem: 'Thử với K = 1 (mọi T bằng 1): x = 1, 5; mu = 0; var = 1. Hàm trên trả về `var` bằng bao nhiêu, và giá trị đúng là bao nhiêu?', corner: '', rows: ['var'], cols: ['Code trả về', 'Giá trị đúng'],
          mode: 'num', tol: 0.01, answer: { '0|0': 13, '0|1': 4 },
          explanation: 'Code: (1² + 5²)/2 = 13. Đúng: μ = 3, ((−2)² + 2²)/2 = 4.' }
      ],
      explanation: '**Nâng cao (Claude soạn).** Với K = 1, một vòng EM phải cho đúng trung bình và phương sai MLE của dữ liệu. Đây là phép thử nhanh cho mọi cài đặt EM.', ref: 'Bài 10.1 tr.10' },

    { id: 'ch10-1-q26', type: 'single', level: 4, tags: ['nang-cao', 'em', 'hoi-tu'],
      stem: 'Dữ liệu một chiều x = 1, 2, 4, 9. Sau một bước E, T_{2} = 0, 0, 0, 1 (đã làm tròn do các giá trị quá nhỏ). Làm bước M theo công thức rồi chạy tiếp. Mô tả nào đúng?',
      options: [
        { id: 'a', text: 'μ_{2} = 9 và σ²_{2} = 0, nên bước E sau không tính được; cần đặt sàn cho phương sai hoặc khởi tạo lại', why: 'Thành phần 2 chỉ còn một điểm nên phương sai bằng 0, mật độ phải chia cho 0.' },
        { id: 'b', text: 'μ_{2} = 9 và σ²_{2} = 0, tức là cụm 2 đã khớp hoàn hảo; có thể dừng và dùng mô hình này', why: 'Mật độ Gauss không xác định khi σ² = 0. “Khớp hoàn hảo” một điểm là overfitting.' },
        { id: 'c', text: 'φ_{2} = 0, nên thành phần 2 tự biến mất và mô hình còn một phân bố Gauss', why: 'φ_{2} = 1/4, không phải 0.' },
        { id: 'd', text: 'μ_{2} = 4 và σ²_{2} = 9.5, bằng trung bình và phương sai của cả bốn điểm', why: 'Đó là kết quả khi mọi T_{2} bằng nhau. Ở đây ba điểm đầu có trọng số 0.' }
      ], answer: ['a'],
      explanation: '**Nâng cao (Claude soạn), mở rộng ngoài slide.** Khi σ²_{2} → 0 tại đúng một điểm dữ liệu, mật độ ở đó tăng vô hạn, kéo log-likelihood lên vô hạn dù mô hình vô dụng. Vì vậy thư viện thường cộng một hằng số nhỏ vào phương sai (`reg_covar` trong scikit-learn).', ref: 'Bài 10.1 tr.6, 10' },

    { id: 'ch10-1-q27', type: 'single', level: 4, tags: ['nang-cao', 'gmm', 'kmeans'],
      stem: 'GMM có hai thành phần **cùng tâm**: μ_{1} = μ_{2} = 0, σ²_{1} = 1, σ²_{2} = 100, φ = (0.5, 0.5). Gán bốn điểm −6, −1, 1, 6 vào thành phần có T lớn nhất.\nCho sẵn mật độ: tại ±1 là 0.2420 (thành phần 1) và 0.0397 (thành phần 2); tại ±6 là 6·10^{−9} và 0.0333.',
      options: [
        { id: 'a', text: 'C2, C1, C1, C2', why: 'Gần 0 thì thành phần hẹp có mật độ cao hơn; ra xa thì chỉ thành phần rộng còn đáng kể.' },
        { id: 'b', text: 'C1, C1, C2, C2', why: 'Chia trái/phải như K-means với hai tâm khác nhau. Ở đây mật độ đối xứng qua 0 nên −6 và 6 phải cùng cụm.' },
        { id: 'c', text: 'C1, C1, C1, C1', why: 'Ở ±6, mật độ theo thành phần 1 gần bằng 0.' },
        { id: 'd', text: 'Không gán được, vì bốn điểm đều có T = (0.5, 0.5)', why: 'Chỉ đúng nếu hai thành phần giống hệt nhau. Cùng tâm nhưng khác σ² thì mật độ vẫn khác.' }
      ], answer: ['a'],
      explanation: '**Nâng cao (Claude soạn).** Vùng của C2 gồm **hai mảnh rời nhau** ở hai phía của C1. K-means không thể tạo ra cách chia này, vì nó chỉ dựa vào khoảng cách tới tâm. Ứng dụng: tách phép đo bình thường khỏi phép đo nhiễu có cùng giá trị trung bình.', ref: 'Bài 10.1 tr.13, 18' },

    { id: 'ch10-1-q28', type: 'single', level: 3, tags: ['nang-cao', 'gmm', 'hoi-tu'],
      stem: 'Hai lần chạy EM trên cùng dữ liệu hội tụ tới:\n• Lần 1: φ = (0.3, 0.7), μ = (2, 9), σ² = (1, 4)\n• Lần 2: φ = (0.7, 0.3), μ = (9, 2), σ² = (4, 1)\nSo sánh hai kết quả thế nào?',
      options: [
        { id: 'a', text: 'Là cùng một mô hình, log-likelihood bằng nhau; chỉ khác cách đánh số thành phần', why: 'p(x) là một tổng, đổi thứ tự số hạng không đổi giá trị.' },
        { id: 'b', text: 'Là hai cực đại địa phương khác nhau; cần so log-likelihood để chọn lần tốt hơn', why: 'Log-likelihood bằng nhau với mọi dữ liệu nên không có lần nào tốt hơn.' },
        { id: 'c', text: 'Lần 2 sai, vì thành phần 1 phải là thành phần có tâm nhỏ hơn', why: 'Không có quy ước nào như vậy; số thứ tự do khởi tạo quyết định.' },
        { id: 'd', text: 'Nên lấy trung bình hai lần: φ = (0.5, 0.5), μ = (5.5, 5.5)', why: 'Trung bình như vậy phá hỏng mô hình: hai thành phần trở nên trùng nhau.' }
      ], answer: ['a'],
      explanation: '**Nâng cao (Claude soạn).** Muốn so sánh hai lần chạy, phải ghép các thành phần tương ứng trước (vd sắp theo μ), hoặc so log-likelihood. Đánh số cụm trong phân cụm cũng tùy ý như vậy.', ref: 'Bài 10.1 tr.6, 18' },

    { id: 'ch10-1-tl3', type: 'scenario', essay: true, level: 4, tags: ['nang-cao', 'em', 'bien-an'],
      stem: '**Tự luận nâng cao.** EM cho **hỗn hợp Bernoulli**. Có hai đồng xu; đồng k ra ngửa với xác suất θ_{k}. Mỗi lượt, chọn bí mật một đồng (đồng 1 với xác suất φ_{1}) rồi tung nó n = 3 lần. Bốn lượt cho số lần ngửa h = 3, 3, 2, 0.\nKhởi tạo θ = (2/3, 1/3), φ = (0.5, 0.5). Likelihood của một lượt theo đồng k là θ_{k}^{h} · (1 − θ_{k})^{3 − h} (bỏ hệ số tổ hợp vì giống nhau ở hai đồng).',
      parts: [
        { type: 'table', stem: '**Bước E.** T_{1} (đồng 1) của từng lượt, 3 chữ số.', corner: 'Lượt', rows: ['h = 3 (lượt 1 và 2)', 'h = 2 (lượt 3)', 'h = 0 (lượt 4)'], cols: ['T_{1}'],
          mode: 'num', tol: 0.002, answer: { '0|0': 0.889, '1|0': 0.667, '2|0': 0.111 },
          explanation: `Tỉ số T_{1} / T_{2} = 2^{h} · (1/2)^{3 − h} = 2^{2h − 3}.
\`\`\`math
h = 3: 8 → 8/9;   h = 2: 2 → 2/3;   h = 0: 1/8 → 1/9
\`\`\`` },
        { type: 'single', stem: '**Bước M.** Cực đại Q theo θ_{k}, với Q chứa Σ_{i} T_{ki} · [h_{i} · log θ_{k} + (3 − h_{i}) · log(1 − θ_{k})]. Cho đạo hàm bằng 0 được công thức nào?', options: [
          { id: 'a', text: 'θ_{k} = Σ_{i} T_{ki} · h_{i} / (3 · Σ_{i} T_{ki})', why: 'Số lần ngửa có trọng số chia cho số lần tung có trọng số.' },
          { id: 'b', text: 'θ_{k} = Σ_{i} T_{ki} · h_{i} / Σ_{i} T_{ki}', why: 'Thiếu 3 lần tung mỗi lượt; kết quả có thể lớn hơn 1.' },
          { id: 'c', text: 'θ_{k} = Σ_{i} T_{ki} · h_{i} / (3 · 4)', why: 'Chia cho tổng số lần tung của cả bốn lượt, tức là dùng M thay cho N_{k}.' },
          { id: 'd', text: 'θ_{k} = Σ_{i} h_{i} / (3 · 4)', why: 'Bỏ trọng số T; hai đồng sẽ có θ bằng nhau.' }
        ], answer: ['a'], explanation: 'Đặt A = Σ_{i} T_{ki} h_{i}, B = Σ_{i} T_{ki} (3 − h_{i}). Đạo hàm A/θ − B/(1 − θ) = 0 → θ = A / (A + B), và A + B = 3 · Σ_{i} T_{ki}.' },
        { type: 'table', stem: 'Tính φ_{1}, θ_{1}, θ_{2} mới, 3 chữ số.', corner: '', rows: ['Giá trị mới'], cols: ['φ_{1}', 'θ_{1}', 'θ_{2}'],
          mode: 'num', tol: 0.002, answer: { '0|0': 0.639, '0|1': 0.870, '0|2': 0.308 },
          explanation: `\`\`\`math
N_{1} = 8/9 + 8/9 + 6/9 + 1/9 = 23/9;   N_{2} = 13/9
φ_{1} = (23/9) / 4 = 23/36 = 0.639
θ_{1} = (3 · 8/9 + 3 · 8/9 + 2 · 6/9) / (3 · 23/9) = 60/69 = 0.870
θ_{2} = (3 · 1/9 + 3 · 1/9 + 2 · 3/9) / (3 · 13/9) = 12/39 = 0.308
\`\`\`` }
      ],
      explanation: `**Nâng cao.** Dạng hai đồng xu là ví dụ quen thuộc khi dạy EM; dữ liệu và lời giải do Claude soạn. So với GMM chỉ đổi mật độ thành phần: bước E vẫn là Bayes, bước M vẫn là thống kê có trọng số.

**Thang điểm gợi ý (10):** bước E 4; suy ra công thức θ_{k} 3; tính số 3. Viết phân số 23/36, 20/23, 4/13 cũng được. Sai hay gặp: gán cứng, ra θ = (0.889, 0).`, ref: 'Bài 10.1 tr.14, 15, 18' },

    { id: 'ch10-1-tl4', type: 'scenario', essay: true, level: 4, tags: ['nang-cao', 'em', 'can-duoi', 'mle'],
      stem: '**Tự luận nâng cao.** GMM một chiều đã biết σ² = 1 cho cả hai thành phần và φ = (0.5, 0.5); chỉ học μ_{1}, μ_{2}. Dữ liệu x = 0 và 4, khởi tạo μ = (1, 3).\nSuy ra công thức cập nhật μ_{k}, chạy một vòng, rồi so log-likelihood trước và sau.\nCho sẵn 1/√(2π) = 0.3989; e^{−0.5} = 0.6065; e^{−4.5} = 0.0111; e^{4} = 54.598.',
      parts: [
        { type: 'single', stem: 'Phần của Q phụ thuộc μ_{k} là −½ · Σ_{i} T_{ki} · (x_{i} − μ_{k})². Đạo hàm theo μ_{k} bằng gì?', options: [
          { id: 'a', text: 'Σ_{i} T_{ki} · (x_{i} − μ_{k})', why: 'Cho bằng 0 được μ_{k} = Σ_{i} T_{ki} x_{i} / Σ_{i} T_{ki}.' },
          { id: 'b', text: '−Σ_{i} T_{ki} · (x_{i} − μ_{k})', why: 'Quên đạo hàm của (x − μ) theo μ là −1. Nghiệm vẫn thế, nhưng dấu này cho thấy điểm cực tiểu thay vì cực đại.' },
          { id: 'c', text: 'Σ_{i} (x_{i} − μ_{k}) / T_{ki}', why: 'T là hệ số nhân, không chuyển xuống mẫu.' },
          { id: 'd', text: 'Σ_{i} T_{ki} · x_{i}', why: 'Thiếu số hạng chứa μ_{k}, nên không giải ra μ_{k} được.' }
        ], answer: ['a'], explanation: 'T_{ki} tính từ θ^{(t)} nên là hằng số khi lấy đạo hàm. Đó chính là lợi ích của việc tách bước E khỏi bước M.' },
        { type: 'table', stem: 'Chạy một vòng: T_{1} của x = 0, rồi hai tâm mới, 3 chữ số.', corner: '', rows: ['Kết quả'], cols: ['T_{1} của x = 0', 'μ_{1} mới', 'μ_{2} mới'],
          mode: 'num', tol: 0.002, answer: { '0|0': 0.982, '0|1': 0.072, '0|2': 3.928 },
          explanation: 'Tại x = 0: T_{1} / T_{2} = e^{(9 − 1)/2} = e^{4} → T_{1} = 54.598/55.598 = 0.9820. Tại x = 4, do đối xứng, T_{1} = 0.0180. μ_{1} = (0 · 0.9820 + 4 · 0.0180)/1 = 0.072; μ_{2} = 4 · 0.9820 = 3.928.' },
        { type: 'table', stem: 'Log-likelihood L của cả hai điểm, trước và sau vòng này (log tự nhiên, dùng mật độ đầy đủ), 2 chữ số. Dùng μ mới = (0.0719, 3.9281).', corner: '', rows: ['L'], cols: ['Trước', 'Sau'],
          mode: 'num', tol: 0.01, answer: { '0|0': -4.19, '0|1': -3.23 },
          explanation: `Hai điểm đối xứng nên L = 2 · ln p(0).
\`\`\`math
Trước: p(0) = 0.5 · 0.3989 · (0.6065 + 0.0111) = 0.1232 → L = −4.19
Sau: p(0) = 0.5 · 0.3989 · (e^{−0.0026} + e^{−7.715}) = 0.1990 → L = −3.23
\`\`\`
L tăng 0.96. Ra −2.80 ở ô đầu là quên hệ số φ = 0.5.` },
        { type: 'single', stem: 'K-means trên dữ liệu này cho hai tâm đúng bằng 0 và 4. Nếu chạy EM tiếp, μ_{1} có lúc nào bằng **đúng** 0 không?', options: [
          { id: 'a', text: 'Không, vì điểm x = 4 luôn góp vào μ_{1} một phần dương', why: 'Mật độ Gauss dương ở mọi nơi nên T_{1} của x = 4 luôn > 0, và μ_{1} > 0.' },
          { id: 'b', text: 'Có, sau đủ nhiều vòng T sẽ thành đúng 0 và 1', why: 'Với σ² = 1 cố định, T chỉ gần 0 hoặc 1 chứ không bằng (nếu tính chính xác).' },
          { id: 'c', text: 'Không, vì sau vòng này hai tâm sẽ quay lại (1, 3)', why: 'L đã tăng nhờ rời khỏi (1, 3); các vòng sau tiếp tục đưa hai tâm ra gần 0 và 4 hơn.' }
        ], answer: ['a'], explanation: 'Gán mềm luôn để lại ảnh hưởng của điểm ở xa, kéo hai tâm hơi lại gần nhau.' }
      ],
      explanation: `**Nâng cao.** Dạng suy ra bước M theo bài tập CMU 10-315 (S20, Recitation 12) và TUM ML4CV (SS17, Sheet 3); dữ liệu và phần so L do Claude soạn.

**Thang điểm gợi ý (10):** đạo hàm và công thức 3; T và μ 3; L trước và sau 3; nhận xét 1.`, ref: 'Bài 10.1 tr.9, 10, 15' }
  ]
});
