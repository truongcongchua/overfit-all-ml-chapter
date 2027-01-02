/* Bài 10 – Mô hình xác suất. Blueprint: design/ch10.md, design/ch10-nang-cao.md · Kiểm đáp án: node web/tools/check-ch10.js
   Câu hỏi do AI soạn từ slide L10; ref ghi số trang PDF. */
DATA.add({
  id: 10, title: 'Mô hình xác suất',
  summary: 'Xác suất có điều kiện, Bayes, mô hình xác suất, Gauss và GMM, MLE, MAP, Gaussian và Multinomial Naïve Bayes.',
  notes: [
    { title: '1. Đồng thời, biên, có điều kiện',
      body: `Ba loại xác suất khác nhau ở chỗ **chia cho cái gì**.

**Ví dụ:** 200 email, trong đó 50 thư rác; 40 thư rác và 30 thư thường có từ “miễn phí”.
\`\`\`
              có "miễn phí"   không có   tổng
Rác                40            10       50
Thường             30           120      150
tổng               70           130      200
\`\`\`
• **Đồng thời:** P(rác, có từ) = 40/200 = 0.2. Chia cho toàn bộ.
• **Biên:** P(rác) = 50/200 = 0.25. Cộng cả hàng, bỏ qua biến kia.
• **Có điều kiện:** P(rác | có từ) = 40/70 ≈ 0.571. Chỉ nhìn cột “có từ”.

\`\`\`math
Quy tắc tích:   P(A, B) = P(A | B) · P(B) = P(B | A) · P(A)
Quy tắc tổng:   P(A) = Σ_{b} P(A, B = b)
Hợp:            P(A hoặc B) = P(A) + P(B) − P(A, B)
Ba biến:        P(A, B | C) = P(A | B, C) · P(B | C)
\`\`\`
Biến y liên tục thì tổng đổi thành tích phân. Ở đây ¬A là phủ định của A (slide viết ~A).

Tóm tắt: thấy dấu “|” thì mẫu số là phần đứng **sau** dấu đó.`,
      pitfalls: ['Lẫn P(A | B) với P(B | A): ở bảng trên P(rác | có từ) = 0.571 còn P(có từ | rác) = 0.8.',
        'P(A hoặc B) mà quên trừ P(A, B): phần giao bị đếm hai lần.'] },
    { title: '2. Độc lập và độc lập có điều kiện',
      body: `**Độc lập:** biết B xảy ra không làm đổi xác suất của A.
\`\`\`math
P(A | B) = P(A)   ⇔   P(A, B) = P(A) · P(B)
\`\`\`
Khi đó ¬A với B, A với ¬B, ¬A với ¬B cũng độc lập.

**Độc lập có điều kiện:** khi đã biết C, biết thêm B không cho thêm thông tin về A.
\`\`\`math
P(A | B, C) = P(A | C)   ⇔   P(A, B | C) = P(A | C) · P(B | C)
\`\`\`
**Hai khái niệm không kéo theo nhau.** Ví dụ: một túi có hai loại xu, loại ngửa 90% và loại ngửa 10%, rút một xu rồi tung hai lần. Biết loại xu thì hai lần tung độc lập. Không biết loại xu thì lần đầu ngửa làm ta tin hơn rằng đây là xu 90%, nên lần sau cũng dễ ngửa hơn.

Tóm tắt: nguyên nhân chung chưa biết làm hai biến cố liên quan nhau; biết nguyên nhân thì mối liên quan đó mất. Đây là giả định đứng sau Naïve Bayes.`,
      pitfalls: ['Từ “độc lập khi biết C” suy ra “độc lập”: sai.',
        'Lẫn độc lập với xung khắc. Hai biến cố xung khắc có P(A, B) = 0; nếu cả hai đều có xác suất dương thì chúng **phụ thuộc** nhau.'] },
    { title: '3. Định lý Bayes',
      body: `Bayes đổi chiều điều kiện: từ “nguyên nhân sinh ra dữ liệu” sang “thấy dữ liệu, đoán nguyên nhân”.
\`\`\`math
P(θ | D) = P(D | θ) · P(θ) / P(D)
\`\`\`
• P(θ): **tiên nghiệm** (prior), niềm tin trước khi thấy dữ liệu.
• P(D | θ): **likelihood**, dữ liệu dễ xuất hiện đến đâu nếu θ đúng.
• P(θ | D): **hậu nghiệm** (posterior), niềm tin sau khi thấy dữ liệu.
• P(D): hằng số chuẩn hóa, bằng Σ_{θ} P(D | θ) · P(θ).

**Ví dụ** (bảng ở thẻ 1): P(rác) = 0.25, P(có từ | rác) = 0.8, P(có từ | thường) = 0.2.
\`\`\`math
P(có từ) = 0.8 · 0.25 + 0.2 · 0.75 = 0.35
P(rác | có từ) = 0.2 / 0.35 ≈ 0.571
\`\`\`
Tóm tắt: hậu nghiệm ∝ likelihood × tiên nghiệm.`,
      pitfalls: ['Bỏ tiên nghiệm. Khi biến cố rất hiếm, một phép thử tốt vẫn cho hậu nghiệm thấp.',
        'Tính tử số rồi dừng, quên chia cho P(D).'] },
    { title: '4. Mô hình xác suất, suy diễn và học',
      body: `**Mô hình xác suất** là giả định về cách dữ liệu được **sinh ra**. Ví dụ: để viết một câu, chọn chủ đề trước, rồi sinh từng từ theo chủ đề đó.

**Bất định có ở ba chỗ:** dữ liệu D (đo sai), tham số θ, và bản thân mô hình H.

**Phân loại biến:**
• Quan sát được (vòng tròn **xám**) hoặc ẩn (vòng tròn **trắng**).
• Cục bộ: mỗi mẫu có một biến riêng, nằm trong khung lặp N. Toàn cục: dùng chung cho mọi mẫu, nằm ngoài khung.

**Hai bài toán:**
• **Suy diễn** (inference): cho một mẫu x_{n}, tìm biến cục bộ z_{n} hoặc phân bố của nó.
• **Học** (learning): từ cả tập dữ liệu, ước lượng phân bố đồng thời hoặc các tham số. Khi học thường phải suy diễn biến cục bộ.

Tóm tắt: học là tìm cái chung cho cả tập; suy diễn là tìm cái riêng của từng mẫu.`,
      pitfalls: ['Đọc ngược màu: vòng tròn xám là **đã biết**.',
        'Coi “ẩn” và “toàn cục” là một. z ẩn nhưng cục bộ; φ ẩn và toàn cục.'] },
    { title: '5. Phân bố Gauss và hỗn hợp Gauss (GMM)',
      body: `\`\`\`math
N(x | μ, σ^{2}) = 1 / √(2πσ^{2}) · exp( −(x − μ)^{2} / (2σ^{2}) )
\`\`\`
Đây là **mật độ**, không phải xác suất: giá trị có thể lớn hơn 1, chỉ cần diện tích dưới đường cong bằng 1.

**GMM** dùng khi dữ liệu có nhiều nhóm. Quá trình sinh một mẫu:
1) Chọn thành phần z, thành phần k có xác suất φ_{k}.
2) Sinh x từ N(μ_{z}, σ_{z}^{2}).
\`\`\`math
p(x) = Σ_{k} φ_{k} · N(x | μ_{k}, σ_{k}^{2}),    Σ_{k} φ_{k} = 1
\`\`\`
**Ví dụ:** φ = (0.5, 0.5), N(0, 1) và N(3, 1). Tại x = 0 hai mật độ là 0.399 và 0.004, nên p(0) ≈ 0.202.

Nhiều chiều: thay σ^{2} bằng ma trận hiệp phương sai Σ.

Tóm tắt: một Gauss chỉ có một đỉnh; GMM cộng nhiều Gauss **có trọng số**.`,
      pitfalls: ['Tham số thứ hai trong N(x | μ, σ²) là **phương sai**. N(4, 9) có độ lệch chuẩn 3.',
        'Quên trọng số φ khi cộng các thành phần.',
        'Slide tr.30 vẽ đường GMM cao gần 90; diện tích khi đó lớn hơn 1 nhiều lần nên trục tung không phải mật độ đúng. Chỉ nên đọc hình dạng hai đỉnh.'] },
    { title: '6. MLE, MAP và Bayes đầy đủ',
      body: `Cho dữ liệu D và giả thuyết h (tham số, hoặc biến ẩn):
\`\`\`math
MLE:   h* = argmax_{h} P(D | h)
MAP:   h* = argmax_{h} P(h | D) = argmax_{h} P(D | h) · P(h)
\`\`\`
• MLE chỉ nghe dữ liệu. MAP thêm niềm tin có trước.
• MAP bỏ được P(D) vì nó không phụ thuộc h.
• Tiên nghiệm **đều** thì MAP trùng MLE.
• **Bayes đầy đủ** giữ cả phân bố P(h | D); MLE và MAP chỉ trả về một điểm.

**Ví dụ:** hai đồng xu, h_{1} ngửa 0.5 và h_{2} ngửa 0.9, tiên nghiệm 0.8 và 0.2. Tung hai lần đều ngửa.
\`\`\`
      likelihood   tiên nghiệm   tích
h1       0.25          0.8       0.200   <- MAP
h2       0.81          0.2       0.162
          ^ MLE chọn h2
\`\`\`
Tóm tắt: càng nhiều dữ liệu, likelihood càng lấn át tiên nghiệm và MAP càng gần MLE.`,
      pitfalls: ['Cho rằng MAP trả về một phân bố. Nó trả về **đỉnh** của hậu nghiệm.',
        'Cho rằng muốn làm MAP phải tính P(D).'] },
    { title: '7. MLE cho phân bố Gauss',
      body: `**Giả định i.i.d.:** các mẫu độc lập, cùng phân bố, nên likelihood của cả tập là **tích** các mật độ. Lấy ln để tích thành tổng; điểm cực đại không đổi vì ln tăng.
\`\`\`math
ln L(μ, σ) = Σ_{i} [ −(x_{i} − μ)^{2} / (2σ^{2}) − ln √(2πσ^{2}) ]
\`\`\`
Cho đạo hàm bằng 0:
\`\`\`math
μ* = (1/n) Σ_{i} x_{i},    σ^{2}* = (1/n) Σ_{i} (x_{i} − μ*)^{2}
\`\`\`
**Ví dụ:** {1, 2, 6} → μ* = 3, σ^{2}* = (4 + 1 + 9)/3 ≈ 4.67.

Tóm tắt: MLE của Gauss là trung bình mẫu và phương sai **chia n**.`,
      pitfalls: ['Chia n − 1: đó là ước lượng không chệch của phương sai, không phải MLE.',
        'Slide tr.38 ghi σ² ≈ 0.0015 cho 10 chiều cao. Tính lại ra **0.0029** (μ = 1.683 thì đúng). Đường cong ở tr.28, 29, 37 cũng vẽ theo phương sai nhỏ hơn này.'] },
    { title: '8. Gaussian Naïve Bayes',
      body: `**Giả định sinh dữ liệu:** chọn lớp c theo φ, rồi sinh x từ Gauss của lớp đó. “Naïve”: khi **đã biết lớp**, các thuộc tính độc lập, nên mỗi thuộc tính chỉ cần một trung bình và một phương sai cho mỗi lớp.

**Học:**
\`\`\`math
φ_{c} = |D_{c}| / M,   μ_{cj} = trung bình,   σ^{2}_{cj} = phương sai chia |D_{c}|   (chỉ trên mẫu lớp c)
\`\`\`
**Dự đoán** cho z: chọn lớp có điểm lớn nhất
\`\`\`math
g_{c}(z) = ln φ_{c} + Σ_{j} [ −(z_{j} − μ_{cj})^{2} / (2σ^{2}_{cj}) − ½ ln(2πσ^{2}_{cj}) ]
\`\`\`
**Ví dụ:** φ = (0.5, 0.5); lớp A: N(0, 1), lớp B: N(4, 4); z = 1.
\`\`\`math
g_{A} = −0.693 − 0.5 − 0.919 = −2.112
g_{B} = −0.693 − 1.125 − 1.612 = −3.430   → chọn A
\`\`\`
Muốn có hậu nghiệm: lấy exp của g rồi chia cho tổng.

Tóm tắt: học là đếm, tính trung bình và phương sai theo lớp; dự đoán là so điểm log.`,
      pitfalls: ['Bỏ −½ ln(2πσ²) vì tưởng là hằng số. Phần −½ ln σ² **khác nhau giữa các lớp**; chỉ −½ ln 2π mới bỏ được.',
        'Slide tr.39–42 viết ma trận Σ_c đầy đủ. Đúng nghĩa “naïve” thì Σ_c là ma trận **chéo**; dùng Σ_c đầy đủ là mô hình khác, nhiều tham số hơn.',
        'Slide tr.40 đặt tên MAP cho phần học, nhưng không có tiên nghiệm nào trên μ, Σ, φ: các ước lượng này là MLE của phân bố đồng thời. MAP nằm ở bước **chọn lớp**.',
        'Tr.43 “If using MLE, we do not need P(c)”: nghĩa là chọn lớp chỉ theo likelihood, bỏ ln φ.'] },
    { title: '9. Multinomial Naïve Bayes và các tình huống khó',
      body: `Dùng cho dữ liệu **đếm**, điển hình là số lần xuất hiện của từ trong văn bản. Mỗi lớp có một phân bố từ θ_{c}, tổng bằng 1.

**Học** (slide để làm bài về nhà; đây là kết quả MLE):
\`\`\`math
θ_{cj} = số lần từ j xuất hiện trong lớp c / tổng số từ của lớp c
φ_{c} = số văn bản lớp c / tổng số văn bản
\`\`\`
**Dự đoán** cho văn bản z = (z_{1}, …, z_{V}):
\`\`\`math
c* = argmax_{c} [ ln φ_{c} + Σ_{j} z_{j} · ln θ_{cj} ]
\`\`\`
**Ví dụ:** φ đều; θ_{A} = (0.8, 0.2), θ_{B} = (0.5, 0.5); z = (2, 1). A: 0.8² · 0.2 = 0.128; B: 0.5³ = 0.125 → chọn A.

**Làm trơn** (mở rộng ngoài slide): cộng α vào mỗi số đếm, mẫu số cộng α · V, để không có xác suất nào bằng 0.

**Tình huống khó (tr.47):** không có nghiệm dạng đóng (vd GMM, dẫn tới EM ở Bài 10.1); không viết được mật độ; suy diễn quá tốn kém (NP-khó).

Tóm tắt: MNB đếm **từ** để ước lượng θ, đếm **văn bản** để ước lượng φ.`,
      pitfalls: ['Bỏ số mũ z_{j}: từ xuất hiện 3 lần phải được nhân 3 lần.',
        'Một từ có θ = 0 làm cả tích bằng 0, dù mọi từ khác đều ủng hộ lớp đó.',
        'Slide tr.46 bản tiếng Việt ghi “các thuộc tính độc lập với nhau”; đúng ra là độc lập **khi biết lớp**, như bản tiếng Anh.'] }
  ],
  questions: [
    { id: 'ch10-q01', type: 'single', level: 1, tags: ['bayes'],
      stem: 'Trong P(θ | D) = P(D | θ) · P(θ) / P(D), đại lượng **P(D | θ)** được gọi là gì?',
      options: [
        { id: 'a', text: 'Likelihood', why: 'Cho biết dữ liệu D dễ xuất hiện đến đâu khi tham số là θ.' },
        { id: 'b', text: 'Xác suất tiên nghiệm', why: 'Tiên nghiệm là P(θ), niềm tin về θ trước khi thấy dữ liệu.' },
        { id: 'c', text: 'Xác suất hậu nghiệm', why: 'Hậu nghiệm là P(θ | D), niềm tin về θ sau khi thấy dữ liệu.' },
        { id: 'd', text: 'Hằng số chuẩn hóa', why: 'Đó là P(D) ở mẫu số, không phụ thuộc θ.' }
      ], answer: ['a'],
      explanation: 'Hậu nghiệm ∝ likelihood × tiên nghiệm. Nhìn phần đứng trước dấu “|”: là D thì đó là likelihood, là θ thì đó là hậu nghiệm.', ref: 'Bài 10 tr.23' },

    { id: 'ch10-q02', type: 'table', level: 2, tags: ['xac-suat'],
      stem: 'Khảo sát 100 sinh viên. A là “có ôn bài”, B là “thi đỗ”. Tính các xác suất, làm tròn **2 chữ số**.',
      lang: 'none',
      code: `                B: đỗ   ¬B: trượt
A: có ôn          30         10
¬A: không ôn      30         30`,
      corner: 'Đại lượng', rows: ['P(A, B)', 'P(A | B)', 'P(B | A)', 'P(A hoặc B)'], cols: ['Giá trị'],
      mode: 'num', tol: 0.01, answer: { '0|0': 0.3, '1|0': 0.5, '2|0': 0.75, '3|0': 0.7 },
      explanation: `\`\`\`math
P(A) = 40/100 = 0.4,   P(B) = 60/100 = 0.6
P(A, B) = 30/100 = 0.3
P(A | B) = 30/60 = 0.5     (chỉ xét 60 người đỗ)
P(B | A) = 30/40 = 0.75    (chỉ xét 40 người có ôn)
P(A hoặc B) = 0.4 + 0.6 − 0.3 = 0.7
\`\`\`
Ra 1.0 ở dòng cuối là do quên trừ phần giao.`, ref: 'Bài 10 tr.11–16' },

    { id: 'ch10-q03', type: 'multi', level: 2, partial: true, tags: ['xac-suat'],
      stem: 'A và B **độc lập**, P(A) = 0.5 và P(B) = 0.4. Những khẳng định nào đúng?',
      options: [
        { id: 'a', text: 'P(A, B) = 0.2', why: 'Độc lập nên nhân hai xác suất: 0.5 · 0.4.' },
        { id: 'b', text: 'P(¬A, ¬B) = 0.3', why: 'Các phần bù cũng độc lập: 0.5 · 0.6.' },
        { id: 'c', text: 'P(A | ¬B) = 0.5', why: 'Biết B không xảy ra cũng không đổi xác suất của A.' },
        { id: 'd', text: 'P(A hoặc B) = 0.9', why: 'Quên trừ P(A, B). Đúng là 0.5 + 0.4 − 0.2 = 0.7.' },
        { id: 'e', text: 'A và B không thể cùng xảy ra', why: 'Đó là xung khắc. Ở đây P(A, B) = 0.2 > 0.' }
      ], answer: ['a', 'b', 'c'],
      explanation: 'P(A | B) = P(A) kéo theo sự độc lập của mọi cặp có phủ định: (¬A, B), (A, ¬B), (¬A, ¬B).', ref: 'Bài 10 tr.11, 18–19' },

    { id: 'ch10-q04', type: 'table', level: 2, tags: ['xac-suat'],
      stem: 'Cho P(C) = 0.5, P(B | C) = 0.4 và P(A | B, C) = 0.3. Tính hai xác suất sau, làm tròn 2 chữ số.',
      corner: 'Đại lượng', rows: ['P(A, B | C)', 'P(A, B, C)'], cols: ['Giá trị'],
      mode: 'num', tol: 0.001, answer: { '0|0': 0.12, '1|0': 0.06 },
      explanation: `\`\`\`math
P(A, B | C) = P(A | B, C) · P(B | C) = 0.3 · 0.4 = 0.12
P(A, B, C) = P(A, B | C) · P(C) = 0.12 · 0.5 = 0.06
\`\`\`
Không cần giả định độc lập nào: quy tắc chuỗi luôn đúng.`, ref: 'Bài 10 tr.21' },

    { id: 'ch10-q05', type: 'single', level: 3, tags: ['xac-suat'],
      stem: 'C nhận giá trị 1 hoặc 0, mỗi giá trị xác suất 0.5. A và B **độc lập có điều kiện khi biết C**, với:\nP(A | C=1) = P(B | C=1) = 0.8 và P(A | C=0) = P(B | C=0) = 0.2.\nKết luận nào đúng?',
      options: [
        { id: 'a', text: 'P(A, B) = 0.34, nên A và B không độc lập', why: '0.5 · 0.64 + 0.5 · 0.04 = 0.34, khác P(A) · P(B) = 0.25.' },
        { id: 'b', text: 'P(A, B) = 0.25, nên A và B độc lập', why: 'Lấy P(A) · P(B) là đã giả định sẵn điều cần kiểm tra. Đề chỉ cho độc lập **khi biết C**.' },
        { id: 'c', text: 'P(A, B) = 0.64, nên A và B không độc lập', why: '0.64 là P(A, B | C=1), mới xét một trường hợp của C.' },
        { id: 'd', text: 'P(A, B) = 0.34, nhưng A và B vẫn độc lập vì đã độc lập khi biết C', why: 'Số đúng nhưng kết luận sai: độc lập đòi P(A, B) = P(A) · P(B) = 0.25.' }
      ], answer: ['a'],
      explanation: `\`\`\`math
P(A, B) = Σ_{c} P(A | c) · P(B | c) · P(c) = 0.8 · 0.8 · 0.5 + 0.2 · 0.2 · 0.5 = 0.34
P(A) = P(B) = 0.8 · 0.5 + 0.2 · 0.5 = 0.5
\`\`\`
C là nguyên nhân chung: thấy B xảy ra làm ta tin C = 1 hơn, nên A cũng dễ xảy ra hơn (P(A | B) = 0.68).`, ref: 'Bài 10 tr.19–22' },

    { id: 'ch10-q06', type: 'table', level: 3, tags: ['bayes'],
      stem: 'Trên dây chuyền có 2% sản phẩm bị lỗi. Camera báo động với 95% sản phẩm lỗi, và báo nhầm với 10% sản phẩm tốt. Tính hai xác suất sau, làm tròn **3 chữ số**.',
      corner: 'Đại lượng', rows: ['P(báo động)', 'P(lỗi | báo động)'], cols: ['Giá trị'],
      mode: 'num', tol: 0.002, answer: { '0|0': 0.117, '1|0': 0.162 },
      explanation: `\`\`\`math
P(báo động) = 0.95 · 0.02 + 0.10 · 0.98 = 0.019 + 0.098 = 0.117
P(lỗi | báo động) = 0.019 / 0.117 = 0.162
\`\`\`
Dù camera phát hiện 95% hàng lỗi, một lần báo động chỉ có khoảng 16% là lỗi thật, vì hàng tốt đông hơn nhiều. Ra 0.905 là do bỏ tiên nghiệm: 0.95/(0.95 + 0.10).`, ref: 'Bài 10 tr.22–23' },

    { id: 'ch10-q07', type: 'single', level: 2, tags: ['mo-hinh-xac-suat'],
      stem: 'Với cùng một tập số liệu chiều cao, nhóm nghiên cứu phân vân: “nên giả định một phân bố Gauss, hay hỗn hợp hai Gauss?”. Theo slide, đây là bất định về điều gì?',
      options: [
        { id: 'a', text: 'Mô hình H', why: 'Họ chưa chắc bộ giả định nào đúng.' },
        { id: 'b', text: 'Tham số θ', why: 'Bất định về θ là khi mô hình đã chọn xong nhưng chưa rõ μ, σ² bằng bao nhiêu.' },
        { id: 'c', text: 'Phép đo D', why: 'Bất định về D là khi số liệu ghi được bị sai lệch so với giá trị thật.' },
        { id: 'd', text: 'Nhãn y của mẫu mới', why: 'Slide liệt kê ba nguồn: D, θ và H. Ở đây chưa dự đoán mẫu nào.' }
      ], answer: ['a'],
      explanation: 'Mô hình H gói các giả định; tham số θ là các con số bên trong một mô hình đã chọn; D là dữ liệu đo được. Cả ba đều có thể không chắc chắn, và xác suất là công cụ để biểu diễn điều đó.', ref: 'Bài 10 tr.5–6' },

    { id: 'ch10-q08', type: 'table', level: 2, tags: ['mo-hinh-xac-suat'],
      stem: 'Đồ thị của một mô hình có các cạnh α → φ, φ → z, φ → x, z → x. Vòng tròn α và x tô **xám**, φ và z để **trắng**. Khung lặp N chứa z và x. Phân loại từng biến.\nMã trả lời: `QC` = quan sát được, cục bộ; `QT` = quan sát được, toàn cục; `AC` = ẩn, cục bộ; `AT` = ẩn, toàn cục.',
      corner: 'Biến', rows: ['α', 'φ', 'z', 'x'], cols: ['Loại'],
      mode: 'text', answer: { '0|0': 'QT', '1|0': 'AT', '2|0': 'AC', '3|0': 'QC' },
      explanation: 'Xám là quan sát được (đã biết), trắng là ẩn. Trong khung lặp là cục bộ (mỗi mẫu một biến), ngoài khung là toàn cục (dùng chung cho mọi mẫu).', ref: 'Bài 10 tr.26–27' },

    { id: 'ch10-q09', type: 'single', level: 2, tags: ['mo-hinh-xac-suat', 'gmm'],
      stem: 'Với một GMM, việc nào là bài toán **suy diễn** (inference) cho một mẫu, theo cách phân chia của slide?',
      options: [
        { id: 'a', text: 'Biết x_{n}, tìm xem Gauss nào đã sinh ra nó', why: 'Khôi phục biến cục bộ z_{n} của một mẫu cụ thể.' },
        { id: 'b', text: 'Từ cả tập dữ liệu, ước lượng μ_{k} và Σ_{k} của các Gauss', why: 'Đây là học: ước lượng tham số dùng chung cho mọi mẫu.' },
        { id: 'c', text: 'Từ cả tập dữ liệu, ước lượng trọng số φ của các Gauss', why: 'φ là biến toàn cục, ước lượng nó cũng là học.' },
        { id: 'd', text: 'Chọn dùng hai hay ba Gauss cho tập dữ liệu', why: 'Đây là chọn mô hình H, xảy ra trước khi học hay suy diễn.' }
      ], answer: ['a'],
      explanation: 'Suy diễn hướng tới biến **cục bộ** của một mẫu; học hướng tới phân bố đồng thời hoặc tham số chung. Khi học GMM vẫn phải suy diễn z_{n}, đó là lý do hai bài toán hay đi cùng nhau.', ref: 'Bài 10 tr.33' },

    { id: 'ch10-q10', type: 'single', level: 2, tags: ['gauss'],
      stem: 'Một sinh viên tính N(0 | μ = 0, σ² = 0.01) ≈ 3.99 và lo rằng mình sai vì kết quả lớn hơn 1. Nhận xét nào đúng?',
      options: [
        { id: 'a', text: 'Kết quả hợp lệ: mật độ được lớn hơn 1, chỉ cần diện tích bằng 1', why: '1/√(2π · 0.01) = 3.99. Đường cong hẹp thì phải cao.' },
        { id: 'b', text: 'Kết quả sai: hàm mật độ là xác suất nên luôn nằm trong đoạn từ 0 đến 1', why: 'Với biến liên tục, xác suất là diện tích trên một khoảng, không phải chiều cao tại một điểm.' },
        { id: 'c', text: 'Kết quả đúng nhưng phải chia cho 3.99 để đưa về xác suất trước khi dùng', why: 'Mật độ Gauss đã chuẩn hóa sẵn nhờ hệ số 1/√(2πσ²). Chia thêm sẽ làm diện tích khác 1.' },
        { id: 'd', text: 'Đề bài sai: phương sai của phân bố Gauss không được nhỏ hơn 1', why: 'Phương sai chỉ cần dương. Chiều cao tính bằng mét có phương sai cỡ 0.003.' }
      ], answer: ['a'],
      explanation: 'Ngay trên slide tr.28, đường cong chiều cao cũng cao hơn 1 nhiều vì phương sai rất nhỏ. Do đó likelihood tính từ mật độ có thể lớn hơn 1 và log-likelihood có thể dương.', ref: 'Bài 10 tr.28' },

    { id: 'ch10-q11', type: 'single', level: 2, tags: ['gauss', 'gmm'],
      stem: 'Tuổi khách của một trung tâm gồm hai nhóm đông ngang nhau: quanh 20 và quanh 60, hầu như không ai khoảng 40. Khớp **một** phân bố Gauss bằng MLE thì gặp vấn đề gì?',
      options: [
        { id: 'a', text: 'Đỉnh của đường cong rơi vào khoảng 40, nơi gần như không có dữ liệu', why: 'μ* là trung bình chung, nằm giữa hai nhóm. Một Gauss chỉ có một đỉnh.' },
        { id: 'b', text: 'Đỉnh của đường cong rơi vào nhóm 20 hoặc nhóm 60, tùy nhóm nào được nhập trước', why: 'μ* là trung bình cộng nên không phụ thuộc thứ tự dữ liệu.' },
        { id: 'c', text: 'Đường cong có hai đỉnh nhưng độ cao của hai đỉnh không bằng nhau', why: 'Một Gauss không thể có hai đỉnh; muốn vậy phải dùng GMM.' },
        { id: 'd', text: 'Không tính được μ* và σ²*, vì dữ liệu không có dạng Gauss', why: 'Công thức vẫn cho ra số. Vấn đề là mô hình mô tả sai dữ liệu.' }
      ], answer: ['a'],
      explanation: 'Đây là lý do slide chuyển từ một Gauss sang GMM khi gộp chiều cao của Hà Nội và Sydney: mỗi nhóm một Gauss, cộng lại theo trọng số.', ref: 'Bài 10 tr.29–30' },

    { id: 'ch10-q12', type: 'table', level: 3, tags: ['gmm', 'bayes'],
      stem: 'Một GMM có P(z = 1) = φ = 0.3; thành phần 1 là N(0, 1), thành phần 2 là N(4, 4) (tham số thứ hai là **phương sai**). Tính mật độ của GMM tại x = 2 và xác suất điểm này do thành phần 1 sinh ra. Làm tròn **3 chữ số**.\nCho sẵn: 1/√(2π) ≈ 0.3989, e^{−2} ≈ 0.1353, e^{−0.5} ≈ 0.6065.',
      corner: 'Đại lượng', rows: ['p(x = 2)', 'P(z = 1 | x = 2)'], cols: ['Giá trị'],
      mode: 'num', tol: 0.002, answer: { '0|0': 0.101, '1|0': 0.161 },
      explanation: `\`\`\`math
N(2 | 0, 1) = 0.3989 · e^{−2} = 0.0540
N(2 | 4, 4) = (0.3989 / 2) · e^{−4/8} = 0.1210
p(2) = 0.3 · 0.0540 + 0.7 · 0.1210 = 0.0162 + 0.0847 = 0.101
P(z = 1 | x = 2) = 0.0162 / 0.1009 = 0.161
\`\`\`
Dòng thứ hai chính là Bayes: φ là tiên nghiệm, mật độ là likelihood. Ra 0.087 là do cộng hai thành phần với trọng số đều; ra 0.078 là do hiểu 4 là độ lệch chuẩn.`, ref: 'Bài 10 tr.23, 30' },

    { id: 'ch10-q13', type: 'single', level: 1, tags: ['map', 'mle'],
      stem: 'Ước lượng **MAP** chọn giả thuyết h làm cực đại đại lượng nào?',
      options: [
        { id: 'a', text: 'P(D | h) · P(h)', why: 'Tỉ lệ với hậu nghiệm P(h | D); mẫu số P(D) không phụ thuộc h nên bỏ được.' },
        { id: 'b', text: 'P(D | h)', why: 'Đây là MLE: chỉ dùng likelihood.' },
        { id: 'c', text: 'P(h)', why: 'Chỉ dùng niềm tin có trước, bỏ qua dữ liệu.' },
        { id: 'd', text: 'P(D)', why: 'P(D) giống nhau với mọi h nên không dùng để chọn h được.' }
      ], answer: ['a'],
      explanation: 'argmax P(h | D) = argmax P(D | h) · P(h) / P(D) = argmax P(D | h) · P(h).', ref: 'Bài 10 tr.35–36' },

    { id: 'ch10-q14', type: 'table', level: 3, tags: ['map', 'mle', 'bayes'],
      stem: 'Một đồng xu thuộc một trong ba loại, xác suất ngửa lần lượt là: h_{1}: 0.2, h_{2}: 0.5, h_{3}: 0.8. Tiên nghiệm: 0.3, 0.6, 0.1. Tung 4 lần độc lập, được **đúng dãy** ngửa, ngửa, sấp, ngửa.\nTính likelihood của dãy (4 chữ số) và hậu nghiệm (3 chữ số). Dòng cuối ghi mã `h1`, `h2` hoặc `h3`: cột likelihood là lựa chọn của **MLE**, cột hậu nghiệm là lựa chọn của **MAP**.',
      corner: 'Giả thuyết', rows: ['h_{1}', 'h_{2}', 'h_{3}', 'Được chọn'], cols: ['Likelihood P(D | h)', 'Hậu nghiệm P(h | D)'],
      mode: 'num', tol: 0.002, modes: { '3|0': 'text', '3|1': 'text' }, tols: { '0|0': 0.0002, '1|0': 0.0002, '2|0': 0.0002 },
      answer: { '0|0': 0.0064, '1|0': 0.0625, '2|0': 0.1024, '0|1': 0.039, '1|1': 0.755, '2|1': 0.206, '3|0': 'h3', '3|1': 'h2' },
      placeholder: { '3|0': 'MLE', '3|1': 'MAP' },
      explanation: `\`\`\`math
Likelihood = p^{3} · (1 − p): 0.0064; 0.0625; 0.1024
Nhân tiên nghiệm: 0.00192; 0.03750; 0.01024 → tổng P(D) = 0.04966
Hậu nghiệm: 0.039; 0.755; 0.206
\`\`\`
MLE chọn h_{3}, MAP chọn h_{2}: mới có 4 lần tung nên tiên nghiệm còn ảnh hưởng mạnh. Đề cho đúng một dãy nên không nhân số tổ hợp C(4, 3); nếu nhân thì mọi likelihood gấp 4 lần và hai lựa chọn vẫn như cũ.`, ref: 'Bài 10 tr.35–36' },

    { id: 'ch10-q15', type: 'multi', level: 2, partial: true, tags: ['map', 'mle', 'bayes'],
      stem: 'Những phát biểu nào **đúng** về MLE, MAP và suy diễn Bayes đầy đủ?',
      options: [
        { id: 'a', text: 'Khi tiên nghiệm đều trên mọi h, MAP và MLE chọn cùng một h', why: 'P(h) là hằng số nên không đổi vị trí cực đại.' },
        { id: 'b', text: 'MAP trả về một điểm: đỉnh của phân bố hậu nghiệm', why: 'Slide gọi đây là point estimation.' },
        { id: 'c', text: 'Bayes đầy đủ ước lượng cả phân bố P(h | D)', why: 'Nhờ đó còn biết mức không chắc chắn quanh h.' },
        { id: 'd', text: 'Muốn tìm nghiệm MAP thì phải tính được P(D)', why: 'P(D) không phụ thuộc h nên bị bỏ khỏi argmax.' },
        { id: 'e', text: 'MAP chỉ dùng cho suy diễn, không dùng để học tham số', why: 'Slide: cả ba cách đều dùng được cho học và suy diễn.' }
      ], answer: ['a', 'b', 'c'],
      explanation: 'MLE: chỉ likelihood. MAP: likelihood × tiên nghiệm, lấy đỉnh. Bayes đầy đủ: giữ cả đường cong hậu nghiệm, thường khó tính hơn vì cần P(D).', ref: 'Bài 10 tr.35–36' },

    { id: 'ch10-q16', type: 'order', level: 2, tags: ['mle', 'gauss'],
      stem: 'Sắp xếp các bước tìm MLE cho μ và σ của phân bố Gauss.',
      items: [
        { id: 's1', text: 'Giả định các mẫu i.i.d. theo N(μ, σ²)' },
        { id: 's2', text: 'Viết likelihood của D thành **tích** các mật độ' },
        { id: 's3', text: 'Lấy ln, biến tích thành tổng' },
        { id: 's4', text: 'Cho đạo hàm theo μ bằng 0, được μ* là trung bình mẫu' },
        { id: 's5', text: 'Thay μ* vào điều kiện đạo hàm theo σ bằng 0, được σ²*' }
      ], answerOrder: ['s1', 's2', 's3', 's4', 's5'],
      explanation: 'Phải có giả định i.i.d. mới viết được thành tích; phải lấy ln thì đạo hàm mới gọn. Tìm μ* trước vì μ* không phụ thuộc σ, còn công thức của σ²* cần μ*.', ref: 'Bài 10 tr.38' },

    { id: 'ch10-q17', type: 'table', level: 3, tags: ['mle', 'gauss'],
      stem: 'Giả sử D = {2, 4, 4, 6, 9} được lấy i.i.d. từ một phân bố Gauss. Tính ước lượng **MLE** của trung bình và phương sai, làm tròn 2 chữ số.',
      corner: 'Tham số', rows: ['μ*', 'σ²*'], cols: ['Giá trị'],
      mode: 'num', tol: 0.01, answer: { '0|0': 5, '1|0': 5.6 },
      explanation: `\`\`\`math
μ* = 25/5 = 5
σ^{2}* = (9 + 1 + 1 + 1 + 16)/5 = 28/5 = 5.6
\`\`\`
Ra 7 là do chia n − 1 = 4: đó là phương sai mẫu không chệch, không phải MLE. Ra 2.37 là đã lấy căn, tức σ*.`, ref: 'Bài 10 tr.38' },

    { id: 'ch10-q18', type: 'cloze', level: 3, tags: ['naive-bayes', 'gauss'],
      stem: 'Hoàn thành Gaussian Naïve Bayes theo đúng công thức của slide (ước lượng MLE). `X` có mỗi hàng là một mẫu, mỗi cột là một thuộc tính; `y` là mảng nhãn.',
      code: `import numpy as np

def fit(X, y):
    model = {}
    for c in np.unique(y):
        Xc = X[y == c]
        phi = {{b1}}
        mu  = {{b2}}
        var = {{b3}}
        model[c] = (phi, mu, var)
    return model

def predict(model, z):
    score = {}
    for c, (phi, mu, var) in model.items():
        ll = -(z - mu)**2 / (2*var) - {{b4}}
        score[c] = ll.sum() + {{b5}}
    return max(score, key=score.get)`,
      blanks: [
        { id: 'b1', choices: ['len(Xc) / len(X)', '1 / len(np.unique(y))', 'len(Xc) / X.shape[1]'], answer: 'len(Xc) / len(X)' },
        { id: 'b2', choices: ['Xc.mean(axis=0)', 'Xc.mean(axis=1)', 'X.mean(axis=0)'], answer: 'Xc.mean(axis=0)' },
        { id: 'b3', choices: ['Xc.var(axis=0)', 'Xc.std(axis=0)', 'Xc.var(axis=0, ddof=1)', 'X.var(axis=0)'], answer: 'Xc.var(axis=0)' },
        { id: 'b4', choices: ['0.5*np.log(2*np.pi*var)', '0.5*np.log(2*np.pi)', 'np.log(2*np.pi*var)'], answer: '0.5*np.log(2*np.pi*var)' },
        { id: 'b5', choices: ['np.log(phi)', 'phi', '-np.log(phi)'], answer: 'np.log(phi)' }
      ],
      explanation: '[1] tỉ lệ lớp. [2] trung bình theo **cột** (axis=0), chỉ trên mẫu của lớp c. [3] `var` mặc định chia n, đúng với MLE; `ddof=1` chia n − 1. [4] phải giữ var vì nó khác nhau giữa các lớp. [5] điểm đang ở thang log nên cộng ln φ. Slide không có code; đoạn này soạn từ công thức tr.41–43 và đã chạy khớp với `GaussianNB` của scikit-learn.', ref: 'Bài 10 tr.41–43' },

    { id: 'ch10-q19', type: 'scenario', level: 3, tags: ['naive-bayes', 'gauss', 'map'],
      stem: 'Dữ liệu một thuộc tính: lớp **A** có 4 mẫu {1, 3, 1, 3}, lớp **B** có 2 mẫu {5, 9}. Dùng Gaussian Naïve Bayes (phương sai chia n, log tự nhiên) để phân lớp z = 4.\nĐiểm của lớp c: g_{c}(z) = ln φ_{c} − (z − μ_{c})²/(2σ²_{c}) − ½ ln(2πσ²_{c}).',
      parts: [
        { type: 'table', stem: 'Tính tham số và điểm của từng lớp, làm tròn 2 chữ số.', corner: 'Lớp', rows: ['A', 'B'], cols: ['φ', 'μ', 'σ²', 'g(4)'],
          mode: 'num', tol: 0.01, answer: { '0|0': 0.67, '0|1': 2, '0|2': 1, '0|3': -3.32, '1|0': 0.33, '1|1': 7, '1|2': 4, '1|3': -3.84 },
          explanation: `\`\`\`math
g_{A} = ln(4/6) − 4/2 − ½ ln(2π) = −0.405 − 2 − 0.919 = −3.32
g_{B} = ln(2/6) − 9/8 − ½ ln(8π) = −1.099 − 1.125 − 1.612 = −3.84
\`\`\`` },
        { type: 'single', stem: 'Theo hậu nghiệm (MAP) và theo riêng likelihood (bỏ ln φ), z được xếp vào lớp nào?', options: [
          { id: 'a', text: 'MAP: A; likelihood: B', why: 'Bỏ ln φ thì A là −2.92, B là −2.74.' },
          { id: 'b', text: 'MAP: A; likelihood: A', why: 'Bỏ ln φ thì B vượt lên: −2.74 > −2.92.' },
          { id: 'c', text: 'MAP: B; likelihood: B', why: 'Có ln φ thì A cao hơn: −3.32 > −3.84.' },
          { id: 'd', text: 'MAP: B; likelihood: A', why: 'Đảo ngược cả hai kết quả.' }
        ], answer: ['a'], explanation: 'Lớp A đông gấp đôi B, đủ để đổi quyết định tại điểm nằm gần ranh giới.' }
      ],
      explanation: 'Câu “If using MLE, we do not need P(c)” ở tr.43 nghĩa là chọn lớp chỉ theo likelihood. Hai quy tắc cho cùng kết quả khi các lớp có φ bằng nhau, và có thể khác nhau khi φ lệch.', ref: 'Bài 10 tr.41–43' },

    { id: 'ch10-q20', type: 'single', level: 1, tags: ['naive-bayes'],
      stem: 'Chữ “naïve” (ngây thơ) trong Naïve Bayes chỉ giả định nào?',
      options: [
        { id: 'a', text: 'Khi đã biết lớp, các thuộc tính độc lập với nhau', why: 'Nhờ đó P(x | c) tách thành tích của P(xⱼ | c).' },
        { id: 'b', text: 'Các thuộc tính độc lập với nhau, không cần biết lớp', why: 'Mạnh hơn và khác hẳn. Khi trộn các lớp, thuộc tính thường vẫn liên quan với nhau qua lớp.' },
        { id: 'c', text: 'Các thuộc tính độc lập với nhãn lớp', why: 'Nếu vậy thuộc tính không giúp gì cho việc phân lớp.' },
        { id: 'd', text: 'Các lớp có xác suất tiên nghiệm bằng nhau', why: 'φ được ước lượng từ dữ liệu, không giả định bằng nhau.' }
      ], answer: ['a'],
      explanation: 'P(x₁, …, xₙ | c) = P(x₁ | c) · … · P(xₙ | c). Bản tiếng Việt ở tr.46 viết gọn là “độc lập với nhau”; bản tiếng Anh ghi rõ “conditionally independent”.', ref: 'Bài 10 tr.21, 46' },

    { id: 'ch10-q21', type: 'single', level: 3, tags: ['naive-bayes', 'gauss'],
      stem: 'Dữ liệu có 4 thuộc tính số thực và 3 lớp. Dùng Gaussian Naïve Bayes với giả định độc lập có điều kiện: mỗi thuộc tính trong mỗi lớp có trung bình và phương sai riêng. Mô hình có bao nhiêu tham số **tự do**?',
      options: [
        { id: 'a', text: '26', why: '3 · 4 trung bình + 3 · 4 phương sai + 2 giá trị φ tự do.' },
        { id: 'b', text: '27', why: 'Đếm cả ba φ. Vì tổng các φ bằng 1 nên chỉ có hai giá trị tự do.' },
        { id: 'c', text: '44', why: 'Dùng ma trận hiệp phương sai đầy đủ: mỗi lớp 10 số thay vì 4, tức 12 + 30 + 2. Đó không còn là “naïve”.' },
        { id: 'd', text: '18', why: 'Dùng chung một bộ phương sai cho cả ba lớp: 12 + 4 + 2.' }
      ], answer: ['a'],
      explanation: 'Mỗi lớp cần n trung bình và n phương sai. Ma trận đầy đủ n × n đối xứng có n(n + 1)/2 số tự do, tăng theo bình phương của n. Giả định naïve giữ số tham số tăng tuyến tính, nên cần ít dữ liệu hơn. Slide tr.39–42 viết Σ_{c} tổng quát; Naïve Bayes là trường hợp Σ_{c} chéo.', ref: 'Bài 10 tr.39, 42, 46' },

    { id: 'ch10-q22', type: 'single', level: 3, tags: ['naive-bayes', 'gauss'],
      stem: 'Khi huấn luyện GNB, thuộc tính “số lỗi” của **mọi** mẫu lớp A đều bằng 3; ở lớp B giá trị này thay đổi. Mẫu mới có số lỗi bằng 4. Áp dụng nguyên công thức MLE thì điều gì xảy ra?',
      options: [
        { id: 'a', text: 'σ² ở lớp A bằng 0, nên mật độ không tính được vì chia cho 0', why: 'Mọi độ lệch đều bằng 0. Công thức Gauss cần σ² > 0.' },
        { id: 'b', text: 'Lớp A được điểm cao, vì phương sai càng nhỏ thì mô hình càng chắc chắn', why: 'Mật độ chỉ cao ngay tại μ. Mẫu mới lệch khỏi μ nên phương sai nhỏ lại là bất lợi.' },
        { id: 'c', text: 'Thuộc tính tự động bị bỏ qua, vì nó không thay đổi trong lớp A', why: 'Công thức không có bước bỏ thuộc tính. Nó còn có ích, vì ở lớp B giá trị thay đổi.' },
        { id: 'd', text: 'σ² lấy theo toàn bộ dữ liệu, vì riêng lớp A không đủ thông tin', why: 'Theo tr.42, phương sai của lớp A chỉ tính trên các mẫu lớp A.' }
      ], answer: ['a'],
      explanation: 'Đây là tình huống biên của MLE: tập quá nhỏ hoặc thuộc tính là hằng số. Cách thường dùng (mở rộng ngoài slide) là cộng một số dương nhỏ vào mọi phương sai; `GaussianNB` làm việc này qua tham số `var_smoothing`.', ref: 'Bài 10 tr.42–43' },

    { id: 'ch10-q23', type: 'table', level: 2, tags: ['naive-bayes', 'mle'],
      stem: 'Lớp Thể thao có 3 văn bản, mỗi ô là số lần từ xuất hiện. Ước lượng θ của lớp này cho Multinomial Naïve Bayes bằng MLE, **không** làm trơn. Làm tròn 2 chữ số.',
      lang: 'none',
      code: `Văn_bản   bóng   đội   giá
d1          3     1     0
d2          2     0     1
d3          1     2     0`,
      corner: 'Từ', rows: ['bóng', 'đội', 'giá'], cols: ['θ'],
      mode: 'num', tol: 0.01, answer: { '0|0': 0.6, '1|0': 0.3, '2|0': 0.1 },
      explanation: 'Gộp cả lớp: bóng 6, đội 3, giá 1, tổng 10 từ → 0.6, 0.3, 0.1 (tổng bằng 1). Ra 0.5, 0.33, 0.17 là do đếm số **văn bản** chứa từ (3, 2, 1) thay cho số lần xuất hiện. Slide để phần học MNB làm bài về nhà; đây là kết quả tìm bằng nhân tử Lagrange như φ ở tr.41.', ref: 'Bài 10 tr.44–45' },

    { id: 'ch10-q24', type: 'single', level: 3, tags: ['naive-bayes'],
      stem: 'Multinomial Naïve Bayes học bằng MLE, không làm trơn. Văn bản mới có 30 từ rất đặc trưng cho lớp Thể thao và đúng **một** từ “vaccine”, từ này chưa từng có trong văn bản Thể thao nào nhưng có trong lớp Y tế. Mọi từ của văn bản đều đã xuất hiện trong lớp Y tế. Kết quả là gì?',
      options: [
        { id: 'a', text: 'Chọn Y tế, vì tích xác suất của lớp Thể thao bằng 0', why: 'θ của “vaccine” trong lớp Thể thao bằng 0, nhân vào thì mất hết 30 bằng chứng kia.' },
        { id: 'b', text: 'Chọn Thể thao, vì 30 từ đặc trưng lấn át một từ lạ', why: 'Điểm là tích, không phải biểu quyết. Một thừa số 0 không thể bù lại.' },
        { id: 'c', text: 'Chọn Thể thao, vì từ chưa gặp được bỏ qua khi tính tích', why: 'Từ này có trong từ điển (nhờ lớp Y tế) nên z = 1 và θ = 0 vẫn được nhân vào.' },
        { id: 'd', text: 'Không phân lớp được, vì cả hai lớp đều có tích bằng 0', why: 'Mọi từ đều đã có trong Y tế nên tích của Y tế dương, dù có thể rất nhỏ.' }
      ], answer: ['a'],
      explanation: 'MLE gán xác suất đúng bằng 0 cho điều chưa thấy, trong khi chưa thấy không có nghĩa là không thể. Cách chữa quen thuộc (mở rộng ngoài slide) là làm trơn: cộng một số dương vào mọi số đếm.', ref: 'Bài 10 tr.45–46' },

    { id: 'ch10-q25', type: 'table', level: 3, tags: ['naive-bayes', 'map'],
      stem: 'Multinomial Naïve Bayes có từ điển 3 từ và hai lớp: θ_{A} = (0.5, 0.3, 0.2), θ_{B} = (0.2, 0.3, 0.5), φ_{A} = 0.4, φ_{B} = 0.6. Văn bản mới có vectơ đếm z = (2, 1, 1). Tính tích φ_{c} · Π θ_{cj}^{z_{j}} rồi **nhân với 1000** (1 chữ số), và hậu nghiệm P(c | z) (3 chữ số).',
      corner: 'Lớp', rows: ['A', 'B'], cols: ['1000 · φ · Π θ^{z}', 'P(c | z)'],
      mode: 'num', tol: 0.002, tols: { '0|0': 0.05, '1|0': 0.05 }, answer: { '0|0': 6, '1|0': 3.6, '0|1': 0.625, '1|1': 0.375 },
      explanation: `\`\`\`math
A: 0.4 · 0.5^{2} · 0.3 · 0.2 = 0.0060
B: 0.6 · 0.2^{2} · 0.3 · 0.5 = 0.0036
P(A | z) = 6 / 9.6 = 0.625 → chọn A
\`\`\`
Bỏ số mũ 2 thì ra 12 và 18, chọn nhầm B. Hệ số có hàm Γ giống nhau ở hai lớp nên không ảnh hưởng tới hậu nghiệm.`, ref: 'Bài 10 tr.46' },

    { id: 'ch10-q26', type: 'single', level: 2, tags: ['naive-bayes'],
      stem: 'Công thức phân bố đa thức có hệ số Γ(Σ zⱼ + 1) / Π Γ(zⱼ + 1). Vì sao bỏ được hệ số này khi chọn lớp cho văn bản z?',
      options: [
        { id: 'a', text: 'Nó chỉ phụ thuộc z, giống nhau với mọi lớp', why: 'Nhân mọi điểm với cùng một số dương thì thứ tự không đổi.' },
        { id: 'b', text: 'Nó luôn bằng 1 khi z là các số nguyên', why: 'Với z = (2, 1, 1) hệ số là 4!/(2! · 1! · 1!) = 12.' },
        { id: 'c', text: 'Nó rất nhỏ so với tích các θ', why: 'Hệ số này luôn ≥ 1, còn tích các θ thường rất nhỏ. Lý do bỏ không liên quan tới độ lớn.' },
        { id: 'd', text: 'Nó đã được tính vào tiên nghiệm φ', why: 'φ là tỉ lệ lớp, ước lượng độc lập với z.' }
      ], answer: ['a'],
      explanation: 'Trong argmax theo c, mọi thừa số không chứa c đều bỏ được. Cùng lý do đó, MAP bỏ được P(D). Ngược lại, −½ ln σ²_{c} của GNB không bỏ được vì nó phụ thuộc c.', ref: 'Bài 10 tr.45–46' },

    { id: 'ch10-q27', type: 'single', level: 2, tags: ['gmm', 'mle'],
      stem: 'GNB có công thức nghiệm cho μ, Σ, φ, còn GMM thì không, dù cả hai đều dùng Gauss. Khác biệt cốt lõi là gì?',
      options: [
        { id: 'a', text: 'Trong GMM không biết Gauss nào sinh ra mẫu, nên phải lấy ln của một tổng', why: 'ln Σ φₖ N(…) không tách thành từng phần riêng cho mỗi Gauss như khi đã biết nhãn.' },
        { id: 'b', text: 'Trong GMM các Gauss có phương sai khác nhau, nên không lấy được đạo hàm', why: 'GNB cũng có phương sai khác nhau giữa các lớp mà vẫn giải được. Đạo hàm của GMM vẫn tồn tại.' },
        { id: 'c', text: 'Trong GMM các mẫu không độc lập, nên không viết được likelihood thành tích', why: 'GMM vẫn giả định i.i.d.; likelihood vẫn là tích trên các mẫu.' },
        { id: 'd', text: 'Trong GMM tiên nghiệm luôn đều, nên MAP và MLE trùng nhau', why: 'Trọng số φ của GMM không nhất thiết đều, và điều này không quyết định có nghiệm đóng hay không.' }
      ], answer: ['a'],
      explanation: 'Slide tr.47 nêu GMM không có nghiệm dạng đóng; phần lý do là bổ sung. Nếu biết z của mọi mẫu thì GMM trở thành đúng bài toán của GNB. Bài 10.1 dùng ý này: EM lần lượt đoán z rồi ước lượng tham số.', ref: 'Bài 10 tr.30, 41–42, 47' },

    { id: 'ch10-q28', type: 'single', level: 2, tags: ['naive-bayes'],
      stem: 'Có hai bài toán phân lớp:\n(1) đoán loại hoa từ chiều dài và chiều rộng cánh, đo bằng cm;\n(2) đoán chủ đề bài báo từ số lần xuất hiện của từng từ.\nCách chọn mô hình nào hợp với giả định của Gaussian NB (GNB) và Multinomial NB (MNB)?',
      options: [
        { id: 'a', text: '(1) GNB, (2) MNB', why: 'Số đo liên tục hợp với Gauss; vectơ đếm hợp với phân bố đa thức.' },
        { id: 'b', text: '(1) MNB, (2) GNB', why: 'Đảo ngược: chiều dài tính bằng cm không phải số đếm từ một bộ các mục.' },
        { id: 'c', text: '(1) GNB, (2) GNB', why: 'Số đếm từ phần lớn bằng 0 và không âm, rất khác dạng chuông của Gauss.' },
        { id: 'd', text: '(1) MNB, (2) MNB', why: 'Với (1), phân bố đa thức không mô tả được số đo thực.' }
      ], answer: ['a'],
      explanation: 'Phần Bayes và cách chọn lớp giống hệt nhau; chỉ khác phân bố giả định cho P(x | c). Chọn phân bố theo **kiểu dữ liệu**.', ref: 'Bài 10 tr.39, 44' },

    { id: 'ch10-q29', type: 'scenario', level: 4, tags: ['naive-bayes', 'gauss'],
      stem: 'Lớp A có mẫu {4, 6}, lớp B có mẫu {2, 10}. Một sinh viên phân lớp z = 6.5 bằng GNB như dưới đây. Bài giải có **đúng một** bước sai; các bước sau chỉ sai theo.',
      lang: 'none',
      code: `Bước 1.  phi:  A = 1/2          B = 1/2
Bước 2.  mu, var (chia n):  A: 5, 1      B: 6, 16
Bước 3.  ln(phi) và -0.5*ln(2*pi*var) không phụ thuộc z
         nên giống nhau ở hai lớp, bỏ cả hai.
Bước 4.  Điểm còn lại  -(z - mu)^2 / (2*var):
         A = -1.125       B = -0.008
Bước 5.  Điểm của B lớn hơn, chọn B.`,
      parts: [
        { type: 'single', stem: 'Bước nào sai, và vì sao?', options: [
          { id: 'a', text: 'Bước 3: −½ ln(2πσ²) không phụ thuộc z nhưng khác nhau giữa hai lớp', why: 'Muốn bỏ một số hạng thì nó phải giống nhau với mọi **lớp**. Bỏ ln φ ở đây thì được vì φ bằng nhau.' },
          { id: 'b', text: 'Bước 2: phương sai phải chia n − 1, thành 2 và 32', why: 'Ước lượng MLE của slide chia n.' },
          { id: 'c', text: 'Bước 3: không được bỏ ln φ, dù hai lớp có φ bằng nhau', why: 'φ bằng nhau thì bỏ không ảnh hưởng tới so sánh.' },
          { id: 'd', text: 'Bước 5: điểm âm nên phải chọn lớp có trị tuyệt đối lớn hơn', why: 'Vẫn chọn điểm lớn nhất, kể cả khi mọi điểm đều âm.' }
        ], answer: ['a'], explanation: 'Phương sai lớn làm đường cong dẹt và thấp. Số hạng −½ ln(2πσ²) thể hiện độ thấp đó.' },
        { type: 'table', stem: 'Tính lại điểm đầy đủ g(z) = ln φ − (z − μ)²/(2σ²) − ½ ln(2πσ²), làm tròn 2 chữ số.', corner: 'Lớp', rows: ['A', 'B'], cols: ['g(6.5)'],
          mode: 'num', tol: 0.01, answer: { '0|0': -2.74, '1|0': -3.01 },
          explanation: 'A: −0.693 − 1.125 − 0.919 = −2.74. B: −0.693 − 0.008 − 2.305 = −3.01.' }
      ],
      explanation: 'Kết luận đảo lại: phải chọn **A**. Nếu bỏ −½ ln σ², lớp có phương sai lớn luôn được lợi vì độ lệch nào cũng bị chia nhỏ. Chỉ phần −½ ln 2π là hằng số chung thật sự.', ref: 'Bài 10 tr.43' },

    { id: 'ch10-tl1', type: 'scenario', essay: true, level: 3, tags: ['naive-bayes', 'gauss', 'map'],
      stem: '**Tự luận.** Dự đoán kết quả môn học bằng Gaussian Naïve Bayes từ hai thuộc tính. Giả định naïve: trong mỗi lớp, hai thuộc tính độc lập, mỗi thuộc tính có trung bình và phương sai riêng (chia n). Log tự nhiên. Sinh viên mới có z = (Giờ học 8, Bài tập 3).',
      lang: 'none',
      code: `#   Giờ_học  Bài_tập  Lớp
1      6        3      A
2      8        3      A
3      6        7      A
4      8        7      A
5      3        2      B
6      7        4      B`,
      parts: [
        { type: 'table', stem: 'Ước lượng tham số. φ làm tròn 2 chữ số.', corner: 'Lớp', rows: ['A', 'B'], cols: ['φ', 'μ giờ học', 'σ² giờ học', 'μ bài tập', 'σ² bài tập'],
          mode: 'num', tol: 0.01, answer: { '0|0': 0.67, '0|1': 7, '0|2': 1, '0|3': 5, '0|4': 4, '1|0': 0.33, '1|1': 5, '1|2': 4, '1|3': 3, '1|4': 1 },
          explanation: 'A: giờ học 6, 8, 6, 8 → μ = 7, σ² = 1; bài tập 3, 3, 7, 7 → μ = 5, σ² = 4. B: giờ học 3, 7 → μ = 5, σ² = 4; bài tập 2, 4 → μ = 3, σ² = 1.' },
        { type: 'table', stem: 'Tính điểm đầy đủ g(z) = ln φ + Σ ln N(z_{j} | μ_{j}, σ²_{j}), làm tròn 2 chữ số.', corner: 'Lớp', rows: ['A', 'B'], cols: ['g(z)'],
          mode: 'num', tol: 0.01, answer: { '0|0': -3.94, '1|0': -4.75 },
          explanation: `Phần −½ ln(2πσ²) của hai thuộc tính cộng lại bằng −ln 2π − ½ ln 4 = −2.531, tình cờ giống nhau ở hai lớp.
\`\`\`math
g_{A} = −0.405 − 1/2 − 4/8 − 2.531 = −3.94
g_{B} = −1.099 − 9/8 − 0 − 2.531 = −4.75
\`\`\`` },
        { type: 'table', stem: 'Tính hậu nghiệm của lớp A, làm tròn 3 chữ số.', corner: '', rows: ['z'], cols: ['P(A | z)'],
          mode: 'num', tol: 0.003, answer: { '0|0': 0.694 },
          explanation: 'P(A | z) = 1 / (1 + exp(g_{B} − g_{A})) = 1 / (1 + e^{−0.818}) = 0.694 → chọn A. Ra 0.531 là do bỏ tiên nghiệm.' },
        { type: 'single', stem: 'Bước nào trong bài dùng tới giả định naïve?', options: [
          { id: 'a', text: 'Cộng log mật độ của hai thuộc tính', why: 'Cộng log tức là nhân mật độ, chỉ đúng khi hai thuộc tính độc lập khi biết lớp.' },
          { id: 'b', text: 'Cộng ln φ vào điểm của từng lớp', why: 'Đây là quy tắc Bayes, không cần giả định gì về các thuộc tính.' },
          { id: 'c', text: 'Ước lượng φ bằng tỉ lệ mẫu của từng lớp', why: 'Ước lượng này chỉ dùng nhãn, không dùng thuộc tính.' }
        ], answer: ['a'], explanation: 'Không có giả định naïve thì phải dùng Gauss hai chiều với cả hiệp phương sai giữa hai thuộc tính.' }
      ],
      explanation: `**Kết luận:** chọn A với xác suất khoảng 69%.

**Thang điểm gợi ý (10):** tham số 4; hai điểm số 4; hậu nghiệm và kết luận 2.
**Cũng chấp nhận:** bỏ hằng số chung −ln 2π; tính bằng tích mật độ thay vì tổng log; hậu nghiệm lệch ở chữ số thứ ba do làm tròn.
**Sai lầm hay gặp:** chia n − 1 khi tính phương sai; bỏ φ (ra 0.531).`, ref: 'Bài 10 tr.39–43, 46' },

    { id: 'ch10-tl2', ext: 'part', type: 'scenario', essay: true, level: 3, tags: ['naive-bayes', 'map'],
      stem: '**Tự luận.** Phân lớp văn bản bằng Multinomial Naïve Bayes, lớp **T** (Thể thao) và **K** (Kinh tế). Dùng **làm trơn cộng 1**:\nθ_{cj} = (số lần từ j trong lớp c + 1) / (tổng số từ của lớp c + V), với V = 4 là cỡ từ điển. φ là tỉ lệ **văn bản**. Văn bản mới có vectơ đếm z = (bóng 1, đội 0, giá 1, vốn 1).',
      lang: 'none',
      code: `Văn_bản  bóng  đội  giá  vốn  Lớp
d1         2    1    0    0    T
d2         1    2    0    0    T
d3         1    0    1    0    T
d4         0    0    2    2    K
d5         0    1    1    2    K`,
      parts: [
        { type: 'table', stem: 'Ước lượng θ **có làm trơn**, làm tròn 3 chữ số.', corner: 'Lớp', rows: ['T', 'K'], cols: ['bóng', 'đội', 'giá', 'vốn'],
          mode: 'num', tol: 0.002, answer: { '0|0': 0.417, '0|1': 0.333, '0|2': 0.167, '0|3': 0.083, '1|0': 0.083, '1|1': 0.167, '1|2': 0.333, '1|3': 0.417 },
          explanation: 'T đếm được (4, 3, 1, 0), tổng 8 → (5, 4, 2, 1)/12. K đếm được (0, 1, 3, 4), tổng 8 → (1, 2, 4, 5)/12.' },
        { type: 'table', stem: 'Tính hậu nghiệm cho z, làm tròn 3 chữ số.', corner: 'Lớp', rows: ['T', 'K'], cols: ['P(c | z)'],
          mode: 'num', tol: 0.002, answer: { '0|0': 0.429, '1|0': 0.571 },
          explanation: `\`\`\`math
T: (3/5) · (5/12) · (2/12) · (1/12) = 6/1728
K: (2/5) · (1/12) · (4/12) · (5/12) = 8/1728
P(K | z) = 8/14 = 0.571 → chọn K
\`\`\`
Từ “đội” có z = 0 nên θ^{0} = 1, không ảnh hưởng. Ra 0.667 cho K là do lấy φ theo số từ (8/16) hoặc bỏ φ.` },
        { type: 'single', stem: 'Nếu **không** làm trơn, điều gì xảy ra với z này?', options: [
          { id: 'a', text: 'Không chọn được, cả hai tích bằng 0', why: '“vốn” chưa có trong T, “bóng” chưa có trong K.' },
          { id: 'b', text: 'Vẫn chọn K, chỉ khác giá trị xác suất', why: 'θ của “bóng” trong K bằng 0 nên tích của K cũng bằng 0.' },
          { id: 'c', text: 'Chọn T, vì chỉ K có từ chưa gặp', why: 'T cũng có từ chưa gặp là “vốn”.' }
        ], answer: ['a'], explanation: 'Văn bản trộn từ của hai chủ đề rất thường gặp, nên không làm trơn thì mô hình hỏng thường xuyên.' }
      ],
      explanation: `**Kết luận:** chọn K, dù lớp T có nhiều văn bản hơn.

**Thang điểm gợi ý (10):** gộp số đếm theo lớp 2; θ làm trơn 3; tích, hậu nghiệm và kết luận 3; nhận xét khi không làm trơn 2.
**Cũng chấp nhận:** cộng log thay vì nhân; giữ phân số /1728.
**Sai lầm hay gặp:** cộng 1 ở tử nhưng quên cộng V ở mẫu (tổng θ khi đó khác 1); lấy φ theo số từ.`, ref: 'Bài 10 tr.44–46' },

    /* ---------- nâng cao: design/ch10-nang-cao.md ---------- */
    { id: 'ch10-q30', type: 'table', level: 4, tags: ['naive-bayes', 'gauss', 'nang-cao'],
      stem: 'GNB một thuộc tính: lớp A là N(1, 1), lớp B là N(5, 1) (cùng phương sai). Quy tắc chọn lớp theo hậu nghiệm có dạng “chọn A khi x < t”. Tìm ngưỡng t cho hai trường hợp tiên nghiệm, làm tròn 2 chữ số. Cho ln 4 ≈ 1.386.',
      corner: 'Tiên nghiệm', rows: ['φ_{A} = 0.5, φ_{B} = 0.5', 'φ_{A} = 0.8, φ_{B} = 0.2'], cols: ['Ngưỡng t'],
      mode: 'num', tol: 0.01, answer: { '0|0': 3, '1|0': 3.35 },
      explanation: `Tại ngưỡng, hai điểm bằng nhau; phần −½ ln(2πσ²) triệt tiêu vì cùng phương sai.
\`\`\`math
ln φ_{A} − (t − 1)^{2}/2 = ln φ_{B} − (t − 5)^{2}/2
ln(φ_{A}/φ_{B}) = [(t − 1)^{2} − (t − 5)^{2}]/2 = 4t − 12
t = 3 + ln(φ_{A}/φ_{B})/4
\`\`\`
φ đều: t = 3, đúng trung điểm. φ_{A} = 0.8: t = 3 + 1.386/4 = 3.35. Lớp A phổ biến hơn nên vùng của A **rộng ra**; ra 2.65 là dời sai chiều. Cùng phương sai thì x² triệt tiêu, ranh giới chỉ là một ngưỡng.

Theo dạng đề giữa kỳ CMU 10-601 xuân 2009, dữ liệu viết mới.`, ref: 'Bài 10 tr.43' },

    { id: 'ch10-q31', type: 'single', level: 4, tags: ['naive-bayes', 'gauss', 'nang-cao'],
      stem: 'GNB một thuộc tính: lớp A là N(2, 1), lớp B là N(2, 9) (phương sai 9), tiên nghiệm bằng nhau. Bộ phân lớp chọn **A** ở vùng nào? Cho ln 3 ≈ 1.099.',
      options: [
        { id: 'a', text: '0.43 < x < 3.57', why: '|x − 2| < 1.57: gần tâm thì A cao hơn, ra xa thì đuôi của B dày hơn.' },
        { id: 'b', text: 'x < 0.43 hoặc x > 3.57', why: 'Đây là vùng của B. B có phương sai lớn nên thắng ở hai đuôi.' },
        { id: 'c', text: 'x < 2, vì ranh giới nằm tại trung điểm hai trung bình', why: 'Quy tắc trung điểm chỉ đúng khi hai phương sai bằng nhau.' },
        { id: 'd', text: 'Không có vùng nào, vì hai trung bình trùng nhau nên hai lớp luôn hòa', why: 'Hai lớp vẫn khác nhau ở phương sai. Tại x = 2, mật độ của A gấp 3 lần của B.' }
      ], answer: ['a'],
      explanation: `Đặt d = x − 2. Chọn A khi:
\`\`\`math
−d^{2}/2 > −d^{2}/18 − ln 3
d^{2} · (1/2 − 1/18) < 1.099   →   d^{2} < 2.47   →   |d| < 1.57
\`\`\`
Phương sai khác nhau thì số hạng x² không triệt tiêu, nên ranh giới bậc hai và có hai ngưỡng.

Theo dạng đề giữa kỳ CMU 10-601 xuân 2009, dữ liệu viết mới.`, ref: 'Bài 10 tr.43' },

    { id: 'ch10-q32', type: 'table', level: 3, tags: ['map', 'mle', 'nang-cao'],
      stem: 'Đồng xu có xác suất ngửa θ chưa biết, các lần tung độc lập. Tiên nghiệm trên θ là mật độ p(θ) = 6θ(1 − θ) với 0 ≤ θ ≤ 1. Tính ước lượng MLE và MAP của θ cho hai tập dữ liệu, làm tròn **3 chữ số**.',
      corner: 'Dữ liệu', rows: ['4 ngửa, 1 sấp', '40 ngửa, 10 sấp'], cols: ['MLE', 'MAP'],
      mode: 'num', tol: 0.002, answer: { '0|0': 0.8, '0|1': 0.714, '1|0': 0.8, '1|1': 0.788 },
      explanation: `Với h lần ngửa và t lần sấp:
\`\`\`math
MLE: cực đại θ^{h}(1 − θ)^{t}  →  h/(h + t)
MAP: cực đại θ^{h+1}(1 − θ)^{t+1}  →  (h + 1)/(h + t + 2)
\`\`\`
5 lần tung: 5/7 = 0.714. 50 lần tung: 41/52 = 0.788. Tiên nghiệm này có đỉnh ở 0.5 nên kéo MAP về phía 0.5; dữ liệu tăng 10 lần thì MAP gần MLE hơn. Ra 0.667 và 0.778 là **trung bình** của hậu nghiệm, không phải đỉnh.

Tiên nghiệm liên tục là mở rộng ngoài slide; cách làm vẫn là MLE/MAP ở tr.35–36. Theo dạng đề CMU 10-315 xuân 2023, dữ liệu và tiên nghiệm viết mới.`, ref: 'Bài 10 tr.35–36' },

    { id: 'ch10-q33', type: 'scenario', level: 4, tags: ['naive-bayes', 'nang-cao'],
      stem: 'Phân lớp Rủi ro / An toàn cho hồ sơ vay, P(Rủi ro) = 0.2. Thuộc tính “trễ hạn” có P(trễ | Rủi ro) = 0.6 và P(trễ | An toàn) = 0.2. Do lỗi gộp dữ liệu, cột này bị **chép thành hai cột giống hệt nhau**, và Naïve Bayes coi chúng là hai thuộc tính. Xét một hồ sơ có trễ hạn (cả hai cột đều ghi “trễ”).',
      parts: [
        { type: 'table', stem: 'Tính P(Rủi ro | dữ liệu) mà Naïve Bayes đưa ra, làm tròn 3 chữ số.', corner: 'Dữ liệu', rows: ['Một cột', 'Hai cột trùng nhau'], cols: ['P(Rủi ro | …)'],
          mode: 'num', tol: 0.002, answer: { '0|0': 0.429, '1|0': 0.692 },
          explanation: `\`\`\`math
Một cột:  0.2 · 0.6 / (0.2 · 0.6 + 0.8 · 0.2) = 0.12/0.28 = 0.429
Hai cột:  0.2 · 0.6^{2} / (0.2 · 0.6^{2} + 0.8 · 0.2^{2}) = 0.072/0.104 = 0.692
\`\`\`` },
        { type: 'single', stem: 'Nhận xét nào đúng?', options: [
          { id: 'a', text: 'Hậu nghiệm đúng vẫn là 0.429; bằng chứng bị tính hai lần nên quyết định bị đổi sai', why: 'Khi đã biết lớp, cột thứ hai vẫn suy ra được từ cột thứ nhất, nên chúng không độc lập có điều kiện.' },
          { id: 'b', text: 'Hậu nghiệm đúng là 0.692; có thêm một thuộc tính thì có thêm thông tin nên mô hình chắc chắn hơn', why: 'Cột chép lại không chứa thông tin mới.' },
          { id: 'c', text: 'Hậu nghiệm đúng vẫn là 0.429; nhưng quyết định không đổi vì cả hai lớp cùng bị nhân thêm một lần', why: 'Hai lớp bị nhân với hai số khác nhau (0.6 và 0.2). 0.429 < 0.5 < 0.692 nên quyết định đổi.' },
          { id: 'd', text: 'Hậu nghiệm đúng là 0.692; giả định naïve vẫn thỏa vì hai cột có cùng phân bố', why: 'Cùng phân bố không có nghĩa là độc lập.' }
        ], answer: ['a'], explanation: 'P(trễ₁, trễ₂ | c) thật ra bằng P(trễ | c), không phải bình phương của nó.' }
      ],
      explanation: 'Các thuộc tính tương quan mạnh làm Naïve Bayes **tự tin quá mức**. Nếu lớp đúng vẫn có điểm cao nhất thì nhãn đoán vẫn đúng; nhưng gần ranh giới, như ở đây, quyết định có thể bị lật. Cách sửa: bỏ thuộc tính trùng lặp trước khi học. Câu do Claude soạn.', ref: 'Bài 10 tr.21, 46' },

    { id: 'ch10-q34', type: 'multi', level: 4, partial: true, tags: ['naive-bayes', 'mo-hinh-xac-suat', 'nang-cao'],
      stem: 'Đã học xong một GNB với hai thuộc tính x_{1}, x_{2}. Dữ liệu huấn luyện đã bị xóa, chỉ còn φ, các trung bình và các phương sai của từng lớp. Chỉ từ những con số này, làm được những việc nào?',
      options: [
        { id: 'a', text: 'Sinh ra các mẫu mới (x_{1}, x_{2}, lớp) theo mô hình', why: 'Chọn lớp theo φ rồi sinh từng thuộc tính từ Gauss của lớp: đúng quá trình sinh ở tr.39.' },
        { id: 'b', text: 'Tính mật độ p(x_{1}, x_{2}) của một điểm chưa có nhãn', why: 'Dùng quy tắc tổng: Σ_{c} φ_{c} · p(x_{1} | c) · p(x_{2} | c).' },
        { id: 'c', text: 'Tính P(lớp | x_{1}) cho mẫu bị thiếu x_{2}', why: 'Tích phân theo x_{2} của p(x_{2} | c) bằng 1, nên chỉ cần bỏ thừa số của x_{2}.' },
        { id: 'd', text: 'Tìm lại hiệp phương sai của x_{1} và x_{2} trong từng lớp của dữ liệu huấn luyện', why: 'Mô hình không lưu đại lượng này; nó giả định hiệp phương sai trong lớp bằng 0.' },
        { id: 'e', text: 'Kiểm tra x_{1} và x_{2} có thật sự độc lập khi biết lớp hay không', why: 'Độc lập có điều kiện là điều mô hình **giả định**. Muốn kiểm tra phải có dữ liệu.' }
      ], answer: ['a', 'b', 'c'],
      explanation: 'GNB mô tả cả phân bố đồng thời P(x, c), nên từ đó suy ra được phân bố biên và có điều kiện bằng quy tắc tổng và tích. Mô hình chỉ học P(lớp | x) thì không sinh được mẫu mới và không tính được mật độ p(x_{1}, x_{2}). Nhưng mô hình không cho biết điều nó đã giả định là đúng hay sai.\n\nTheo dạng câu “mô hình sinh” của CMU 10-601 xuân 2009 và 10-315 xuân 2023, nội dung viết mới.', ref: 'Bài 10 tr.22, 25, 39, 43' },

    { id: 'ch10-q35', type: 'table', level: 3, tags: ['mle', 'nang-cao'],
      stem: 'Thời gian chờ x ≥ 0 (phút) được giả định có mật độ f(x | λ) = λ · e^{−λx} với λ > 0. Quan sát i.i.d.: 1, 2, 3, 6. Tìm ước lượng MLE của λ (3 chữ số) và giá trị log-likelihood tại đó (log tự nhiên, 2 chữ số). Cho ln 3 ≈ 1.0986.',
      corner: 'Đại lượng', rows: ['λ*', 'ln L(λ*)'], cols: ['Giá trị'],
      mode: 'num', tol: 0.002, tols: { '1|0': 0.01 }, answer: { '0|0': 0.333, '1|0': -8.39 },
      explanation: `\`\`\`math
ln L(λ) = Σ_{i} (ln λ − λx_{i}) = n ln λ − λ Σ_{i} x_{i} = 4 ln λ − 12λ
Đạo hàm: 4/λ − 12 = 0   →   λ* = 4/12 = 0.333
ln L(λ*) = 4 · (−1.0986) − 4 = −8.39
\`\`\`
λ* là **nghịch đảo** của trung bình mẫu; ra 3 là do chép kết quả “MLE bằng trung bình” của Gauss. Đạo hàm bậc hai −4/λ² < 0 nên đây là cực đại.

Phân bố này là mở rộng ngoài slide, nhưng các bước giống hệt tr.38. Theo dạng câu tìm MLE của CMU 10-315 xuân 2023, phân bố và dữ liệu khác.`, ref: 'Bài 10 tr.35, 38' },

    { id: 'ch10-q36', type: 'scenario', level: 4, tags: ['naive-bayes', 'gauss', 'nang-cao'],
      stem: 'Hai lớp, mỗi lớp 4 điểm. So sánh GNB (Σ chéo: mỗi thuộc tính một phương sai) với mô hình dùng ma trận hiệp phương sai **đầy đủ** cho từng lớp. Mọi ước lượng chia n.',
      lang: 'none',
      code: `Lớp A: ( 2,  1)  ( 1,  2)  (-2, -1)  (-1, -2)
Lớp B: ( 2, -1)  ( 1, -2)  (-2,  1)  (-1,  2)`,
      parts: [
        { type: 'table', stem: 'Tính cho từng lớp. Phương sai của x_{2} bằng của x_{1} nên không hỏi lại. Hiệp phương sai là trung bình của (x_{1} − μ_{1})(x_{2} − μ_{2}).', corner: 'Lớp', rows: ['A', 'B'], cols: ['μ_{1}', 'μ_{2}', 'σ² của x_{1}', 'Hiệp phương sai'],
          mode: 'num', tol: 0.01, answer: { '0|0': 0, '0|1': 0, '0|2': 2.5, '0|3': 2, '1|0': 0, '1|1': 0, '1|2': 2.5, '1|3': -2 },
          explanation: 'σ² = (4 + 1 + 4 + 1)/4 = 2.5. Hiệp phương sai: A có bốn tích đều bằng 2, B có bốn tích đều bằng −2.' },
        { type: 'single', stem: 'Kết quả của hai mô hình trên 8 điểm huấn luyện này là gì?', options: [
          { id: 'a', text: 'GNB cho hậu nghiệm 0.5 ở mọi điểm; mô hình Σ đầy đủ phân đúng cả 8 điểm', why: 'Mọi tham số của GNB giống hệt nhau ở hai lớp; Σ đầy đủ thấy được dấu của hiệp phương sai.' },
          { id: 'b', text: 'Cả hai mô hình cho hậu nghiệm 0.5 ở mọi điểm, vì hai lớp có cùng trung bình', why: 'Cùng trung bình nhưng Σ đầy đủ vẫn khác nhau ở hiệp phương sai.' },
          { id: 'c', text: 'GNB phân đúng cả 8 điểm, vì mỗi lớp có bốn điểm khác nhau', why: 'GNB chỉ giữ φ, μ, σ² và ba nhóm số này trùng nhau ở hai lớp.' },
          { id: 'd', text: 'GNB phân đúng một nửa; Σ đầy đủ cũng vậy vì có nhiều tham số hơn mức dữ liệu cho phép', why: 'Σ đầy đủ ở đây khả nghịch và tách đúng cả 8 điểm. Lo ngại thiếu dữ liệu là về tổng quát hóa, không phải về 8 điểm này.' }
        ], answer: ['a'], explanation: 'Σ đầy đủ quyết định theo dấu của x₁ · x₂: dương thì chọn A, âm thì chọn B.' }
      ],
      explanation: 'Thông tin phân biệt hai lớp nằm hoàn toàn ở **tương quan trong lớp**, đúng thứ mà giả định naïve bỏ đi. Slide tr.39–42 viết Σ_{c} tổng quát, còn tr.46 nêu giả định độc lập có điều kiện: hai cách này là hai mô hình khác nhau. Đánh đổi: Σ đầy đủ cần nhiều dữ liệu hơn (xem câu đếm tham số). Câu do Claude soạn.', ref: 'Bài 10 tr.39, 42, 46' },

    { id: 'ch10-q37', ext: 'part', type: 'single', level: 4, tags: ['naive-bayes', 'nang-cao'],
      stem: 'MNB làm trơn bằng cách cộng α vào mọi số đếm: θ_{cj} = (N_{cj} + α)/(N_{c} + αV). Lớp A có số đếm từ (8, 2, 0), lớp B có (1, 3, 6); φ_{A} = 1/3, φ_{B} = 2/3. Văn bản z = (2, 0, 0). Với α = 1 mô hình chọn A. Tăng α tới **rất lớn** thì sao?',
      options: [
        { id: 'a', text: 'Chuyển sang chọn B, vì mọi θ tiến tới 1/3 và quyết định chỉ còn theo φ', why: 'Số đếm bị α lấn át, hai lớp có cùng θ, chỉ còn φ_{B} > φ_{A}.' },
        { id: 'b', text: 'Vẫn chọn A, vì cộng cùng một số vào mọi ô không đổi tỉ lệ giữa các lớp', why: 'Cộng cùng một số có đổi tỉ lệ: 8 so với 1 thành (8 + α) so với (1 + α), tiến tới 1.' },
        { id: 'c', text: 'Vẫn chọn A, vì α càng lớn thì ước lượng càng gần MLE', why: 'Ngược lại: gần MLE khi α tiến tới 0.' },
        { id: 'd', text: 'Không chọn được lớp nào, vì mọi θ tiến tới 0 khi mẫu số tăng', why: 'Tử số cũng tăng theo α. Giới hạn là α/(αV) = 1/V.' }
      ], answer: ['a'],
      explanation: `\`\`\`math
α = 1:    A: (1/3) · (9/13)^{2} = 0.160;   B: (2/3) · (2/13)^{2} = 0.016   → A
α → ∞:    A: (1/3) · (1/3)^{2} = 0.037;    B: (2/3) · (1/3)^{2} = 0.074   → B
\`\`\`
α quá nhỏ thì gặp lại vấn đề xác suất 0; quá lớn thì mô hình quên dữ liệu. α là siêu tham số, nên chọn bằng tập validation (Bài 7). Câu do Claude soạn.`, ref: 'Bài 10 tr.45–46' },

    { id: 'ch10-q38', type: 'single', level: 3, tags: ['naive-bayes', 'nang-cao'],
      stem: 'Đoạn Python dưới đây so hai lớp cho một văn bản 200 từ. Nó in ra `0.0 0.0`, và người viết kết luận hai lớp hòa nhau. Nhận xét nào đúng?',
      code: `pA, pB = 0.5, 0.5
for _ in range(200):     # mỗi từ có theta 0.02 ở lớp A, 0.01 ở lớp B
    pA *= 0.02
    pB *= 0.01
print(pA, pB)`,
      options: [
        { id: 'a', text: 'Hai tích quá nhỏ nên máy làm tròn về 0; so tổng log thì A cao hơn hẳn', why: 'Tổng log của A là khoảng −783, của B khoảng −922.' },
        { id: 'b', text: 'Có từ mang θ = 0 nên tích bằng 0; cần làm trơn rồi chạy lại', why: 'Mọi θ ở đây đều dương. Làm trơn không ngăn được tích của 200 số nhỏ bị về 0.' },
        { id: 'c', text: 'Tiên nghiệm 0.5 kéo tích về 0; cần bỏ tiên nghiệm khi văn bản dài', why: 'Tiên nghiệm chỉ góp một thừa số 0.5; 200 thừa số còn lại mới là nguyên nhân.' },
        { id: 'd', text: 'Kết luận đúng: văn bản đủ dài thì hậu nghiệm của mọi lớp bằng nhau', why: 'Ngược lại: tỉ số hai tích là 2²⁰⁰, nghiêng hẳn về A.' }
      ], answer: ['a'],
      explanation: '0.02²⁰⁰ ≈ 10⁻³⁴⁰, nhỏ hơn số dương nhỏ nhất mà kiểu float 64 bit biểu diễn được (khoảng 5 · 10⁻³²⁴). Lấy log (“log trick” ở tr.38, và công thức điểm ở tr.46) vừa giữ nguyên thứ tự vừa tránh lỗi này. Câu do Claude soạn, đoạn code đã chạy thật.', ref: 'Bài 10 tr.38, 46' },

    { id: 'ch10-tl3', type: 'scenario', essay: true, level: 4, tags: ['map', 'mle', 'gauss', 'nang-cao'],
      stem: '**Tự luận.** Điểm một môn được giả định x_{i} ~ N(μ, σ²), i.i.d., với σ² = 4 **đã biết**. Theo kinh nghiệm các năm trước, tiên nghiệm của μ là N(μ_{0} = 2, τ² = 1) (thang điểm riêng của môn). Quan sát 4 bài: 4, 6, 8, 6. Hãy lập log hậu nghiệm của μ, tìm công thức MAP, rồi trả lời các câu dưới.',
      parts: [
        { type: 'single', stem: 'Tìm μ theo MAP tương đương với cực tiểu hóa biểu thức nào?', options: [
          { id: 'a', text: 'Σ_{i} (x_{i} − μ)²/(2σ²) + (μ − μ_{0})²/(2τ²)', why: 'Đúng bằng trừ log của likelihood × tiên nghiệm, đã bỏ các hằng số.' },
          { id: 'b', text: 'Σ_{i} (x_{i} − μ)²/(2σ²)', why: 'Thiếu tiên nghiệm: đây là MLE.' },
          { id: 'c', text: 'Σ_{i} (x_{i} − μ)²/(2σ²) − (μ − μ_{0})²/(2τ²)', why: 'Sai dấu: biểu thức này **thưởng** cho μ ở xa μ₀.' },
          { id: 'd', text: 'Σ_{i} (x_{i} − μ)²/(2σ²) · (μ − μ_{0})²/(2τ²)', why: 'Log của tích là tổng, không phải tích.' }
        ], answer: ['a'], explanation: 'ln P(μ | D) = ln P(D | μ) + ln P(μ) + hằng số. Đổi dấu thì cực đại thành cực tiểu.' },
        { type: 'table', stem: 'Tính ước lượng, làm tròn 2 chữ số. Dòng thứ hai: giả sử có **16** bài, trung bình mẫu vẫn bằng 6.', corner: 'Dữ liệu', rows: ['4 bài', '16 bài, cùng trung bình'], cols: ['MLE', 'MAP'],
          mode: 'num', tol: 0.01, answer: { '0|0': 6, '0|1': 4, '1|0': 6, '1|1': 5.2 },
          explanation: `Cho đạo hàm bằng 0: Σ(x_{i} − μ)/σ² = (μ − μ_{0})/τ².
\`\`\`math
μ_{MAP} = (n·x̄/σ² + μ_{0}/τ²) / (n/σ² + 1/τ²)
n = 4:   (4 · 6/4 + 2)/(4/4 + 1) = 8/2 = 4
n = 16:  (16 · 6/4 + 2)/(16/4 + 1) = 26/5 = 5.2
\`\`\`
Với n = 4, MAP tình cờ đúng bằng trung bình cộng của 6 và 2; với n = 16 thì không.` },
        { type: 'single', stem: 'Giữ nguyên 4 bài đầu, cho τ² → ∞ thì μ theo MAP tiến tới đâu?', options: [
          { id: 'a', text: '6, trùng với MLE', why: 'Tiên nghiệm trải rất rộng gần như đều, số hạng 1/τ² biến mất.' },
          { id: 'b', text: '2, trùng với μ₀', why: 'Đó là khi τ² → 0, tức rất tin vào tiên nghiệm.' },
          { id: 'c', text: '4, không đổi', why: 'MAP phụ thuộc τ² qua trọng số 1/τ².' }
        ], answer: ['a'], explanation: 'MLE là trường hợp riêng của MAP khi tiên nghiệm đều (tr.36).' }
      ],
      explanation: `**Lời giải:** ln P(μ | D) = −Σ_{i}(x_{i} − μ)²/8 − (μ − 2)²/2 + hằng số. Đạo hàm bằng 0 cho MAP là trung bình **có trọng số** của trung bình mẫu (trọng số n/σ²) và μ_{0} (trọng số 1/τ²).

**Thang điểm gợi ý (10):** lập log hậu nghiệm 3; đạo hàm và công thức 3; hai kết quả số 2; nhận xét về n và τ² 2.
**Cũng chấp nhận:** trình bày như tổng bình phương có thêm số hạng phạt; viết công thức với σ²/n.
**Sai lầm hay gặp:** lấy trung bình cộng của MLE và μ_{0} (ra 4 cho cả hai dòng); dùng độ lệch chuẩn thay cho phương sai.

**Liên hệ:** số hạng (μ − μ_{0})²/(2τ²) đóng vai trò như số hạng phạt của Ridge (Bài 13). Tiên nghiệm Gauss trên μ là mở rộng ngoài slide này. Câu do Claude soạn.`, ref: 'Bài 10 tr.35–38' }
  ]
});
