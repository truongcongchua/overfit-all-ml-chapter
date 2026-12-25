/* Bài 5 – Mạng nơ-ron. Blueprint: design/ch05.md, design/ch05-nang-cao.md · Kiểm đáp án: node web/tools/check-ch05.js
   Câu hỏi do AI soạn từ slide L5; ref ghi số trang PDF. q28–q37, tl3, tl4 là phần nâng cao. */
DATA.add({
  id: 5, title: 'Mạng nơ-ron',
  summary: 'Nơ-ron và hàm kích hoạt, kiến trúc mạng, perceptron, gradient descent, backpropagation, tốc độ học và momentum.',
  notes: [
    { title: '1. Một nơ-ron tính gì',
      body: `Một nơ-ron cộng các đầu vào theo trọng số, thêm bias, rồi đưa kết quả qua một hàm kích hoạt f.
\`\`\`math
Net = w_{0} + w_{1}x_{1} + … + w_{m}x_{m}
Out = f(Net)
\`\`\`
Bias w_{0} được coi là trọng số của một đầu vào luôn bằng 1 (x_{0} = 1).

**Ví dụ:** w = (w_{0}, w_{1}, w_{2}) = (0.5, 0.75, −1), x = (2, 1) → Net = 0.5 + 1.5 − 1 = 1.

**Vai trò của bias:** ranh giới Net = 0 không bị buộc phải đi qua gốc tọa độ. Với một đầu vào, w_{1}x_{1} = 0 chỉ xảy ra tại x_{1} = 0; còn w_{1}x_{1} + w_{0} = 0 đặt được ngưỡng ở bất kỳ đâu.

Tóm tắt: nơ-ron = tổng có trọng số + bias, rồi qua f.`,
      pitfalls: ['Quên cộng w₀ khi tính Net, hoặc quên cập nhật w₀ khi học.', 'Nhầm Net với Out. Net là số thực bất kỳ; Out đã đi qua f.'] },
    { title: '2. Các hàm kích hoạt',
      body: `\`\`\`math
Hard-limiter:     HL(Net, θ) = 1 nếu Net ≥ θ, ngược lại 0
Threshold logic:  tl(Net, α, θ) = max(0, min(1, α(Net + θ)))
Sigmoid:          sf(Net, α, θ) = 1 / (1 + e^{−α(Net + θ)})
Tanh (slide):     2 / (1 + e^{−α(Net + θ)}) − 1
ReLU:             max(0, Net)
\`\`\`
α chỉnh độ dốc, θ dời đồ thị theo chiều ngang.

**So sánh:**
\`\`\`
Hàm              Khoảng giá trị   Liên tục   Khả vi mọi nơi
Hard-limiter     {0, 1}           không      không
Threshold logic  [0, 1]           có         không (hai điểm gãy)
Sigmoid          (0, 1)           có         có
Tanh             (−1, 1)          có         có
ReLU             [0, ∞)           có         không (tại 0)
\`\`\`
**Đạo hàm viết theo chính Out** (α = 1, θ = 0):
\`\`\`math
sigmoid: f′ = Out · (1 − Out)
tanh của slide: f′ = (1 − Out^{2}) / 2
ReLU: f′ = 1 khi Net > 0, bằng 0 khi Net < 0
\`\`\`
Tại Net = 0 sigmoid dốc nhất, f′ = 0.25. Khi |Net| lớn thì f′ gần 0: vùng **bão hòa**.

Tóm tắt: học bằng gradient cần f′ khác 0, nên hard-limiter không dùng được.`,
      pitfalls: ['Hard-limiter đặt ngưỡng tại **θ**, còn ba hàm sau dời về **−θ**: sf = 0.5 khi Net = −θ.',
        'Công thức “tanh” ở slide tr.12 (α = 1, θ = 0) bằng tanh(Net/2) của máy tính, không phải tanh(Net).',
        'Slide tr.13 ghi “không có đạo hàm tại 0” trong mục ưu điểm của ReLU. Đó là một hạn chế nhỏ; thực tế người ta quy ước một giá trị tại 0.'] },
    { title: '3. Kiến trúc mạng',
      body: `Mạng gồm tầng vào, có thể có một hay nhiều **tầng ẩn**, và tầng ra. Mạng **kết nối đầy đủ** khi mỗi đầu ra của một tầng nối tới mọi nơ-ron của tầng sau.

**Đếm trọng số** giữa hai tầng liền nhau, có bias:
\`\`\`math
(số tín hiệu vào + 1) · số nơ-ron của tầng sau
\`\`\`
**Ví dụ (tr.14):** 3 đầu vào, 4 nơ-ron ẩn, 2 nơ-ron ra: có 6 nơ-ron và (3 + 1)·4 + (4 + 1)·2 = 26 trọng số.

**Theo hướng nối:**
• **Lan truyền tiến:** không đầu ra nào quay về cùng tầng hoặc tầng trước.
• **Phản hồi:** có đầu ra quay về cùng tầng hoặc tầng trước. Quay về cùng tầng gọi là phản hồi bên (lateral).
• **Hồi quy:** mạng phản hồi có vòng kín.

**Hai kiểu học:** học **tham số** (cấu trúc cố định, chỉnh trọng số) và học **cấu trúc** (số nơ-ron, kiểu nối, cả trọng số). Bài này chỉ xét học tham số.`,
      pitfalls: ['Đếm nút đầu vào và nút bias là nơ-ron. Slide đếm 6 nơ-ron cho mạng 3-4-2: chúng không tính toán gì.',
        'Quên trọng số bias của tầng ra.',
        'Slide tr.31 gọi mạng một tầng ẩn là “3 tầng”, tức có tính tầng vào; tài liệu khác có thể gọi là 2 tầng.'] },
    { title: '4. Perceptron',
      body: `Perceptron là mạng chỉ có một nơ-ron với f = sign: Out = 1 nếu Net > 0, ngược lại −1. Ranh giới w_{0} + w_{1}x_{1} + w_{2}x_{2} = 0 là một đường thẳng.

**Học:** mẫu đúng thì không đổi w; mẫu sai thì cộng
\`\`\`math
Δw = η · (d − Out) · x      (x có x_{0} = 1)
\`\`\`
Khi sai, d − Out bằng +2 hoặc −2. Nếu d = 1, w dịch theo hướng làm Net tăng; nếu d = −1, làm Net giảm.

**Bản batch (tr.22):** cộng dồn Δw của mọi mẫu sai, hết một vòng mới cập nhật w. Dừng khi mọi mẫu đúng.

**Ví dụ:** w = (0, 1, 1), x = (1, 1), d = −1, η = 0.5: Net = 2 → Out = 1, sai. Δw = 0.5·(−2)·(1, 1, 1) = (−1, −1, −1) → w = (−1, 0, 0).

**Giới hạn:** chỉ đúng hết được khi dữ liệu **tách được tuyến tính**. XOR không tách được nên thuật toán không bao giờ dừng.`,
      pitfalls: ['Quên thừa số 2 trong d − Out. Luật Δw = η·d·x của sách khác tương ứng với η lớn gấp đôi ở đây.',
        'Net = 0: theo tr.20 thì Out = −1 (cần Net > 0). Tr.9 dùng Net ≥ θ. Làm bài phải xem đề chọn cách nào.',
        'Slide tr.23 yêu cầu η đủ nhỏ. Với dữ liệu tách được, perceptron hội tụ với mọi η > 0; η nhỏ quan trọng cho gradient descent hơn.'] },
    { title: '5. Hàm lỗi và gradient descent',
      body: `\`\`\`math
Một mẫu:  E_{x}(w) = ½ · Σ_{i} (d_{i} − Out_{i})^{2}
Cả tập:   E_{D}(w) = (1/|D|) · Σ_{x} E_{x}(w)
\`\`\`
Gradient ∇E chỉ hướng E **tăng** nhanh nhất, nên ta đi ngược lại:
\`\`\`math
Δw_{i} = −η · ∂E/∂w_{i}
\`\`\`
**Ví dụ:** E(w) = (w − 1)^{2}, w = 0, η = 0.25: đạo hàm = −2 → w = 0 + 0.5 = 0.5, tiến về cực tiểu w = 1.

**Khi nào cập nhật:**
• **Incremental:** sau mỗi mẫu.
• **Mini-batch:** sau mỗi nhóm nhỏ lấy ngẫu nhiên.
• **Batch:** sau khi duyệt hết D.

Một **epoch** là một lượt duyệt hết D. Tiêu chí dừng: đủ số epoch, lỗi dưới ngưỡng…`,
      pitfalls: ['Cộng gradient thay vì trừ: lỗi sẽ tăng.', 'Quên ½ hoặc quên chia |D|. Slide tr.24 lấy trung bình; mã giả tr.41 lại cộng dồn E mà không chia.'] },
    { title: '6. Backpropagation',
      body: `Backpropagation (BP) là cách tính gradient cho mạng nhiều tầng: tính lỗi ở đầu ra rồi chia ngược về các tầng trước theo trọng số.

**Tín hiệu lỗi** δ = −∂E/∂Net:
\`\`\`math
Tầng ra:  δ_{i} = (d_{i} − Out_{i}) · f′(Net_{i})
Tầng ẩn:  δ_{q} = f′(Net_{q}) · Σ_{i} w_{iq} · δ_{i}
Cập nhật: w_{ab} ← w_{ab} + η · δ_{a} · x_{b}      (nối từ b tới a)
\`\`\`
**Bốn bước cho một mẫu:** (1) lan truyền tiến; (2) δ tầng ra; (3) δ các tầng ẩn, từ sau ra trước; (4) cập nhật mọi trọng số.

**Ví dụ, mạng 1-1-1, tầng ẩn ReLU, tầng ra tuyến tính, không bias:** x = 1, w_{1} = 2, w_{2} = 3, d = 8, η = 0.1.
\`\`\`
Tiến:      h = max(0, 2·1) = 2,  Out = 3·2 = 6
Tầng ra:   δ2 = (8 − 6)·1 = 2
Tầng ẩn:   δ1 = 1·(3·2) = 6
Cập nhật:  w2 = 3 + 0.1·2·2 = 3.4,  w1 = 2 + 0.1·6·1 = 2.6
\`\`\`
Tóm tắt: mọi trọng số dùng chung một luật, η × δ của nơ-ron nhận × đầu vào trên cạnh đó.`,
      pitfalls: ['Tính δ tầng ẩn bằng trọng số **đã cập nhật**. Slide tr.41 viết dòng cập nhật w trước dòng tính δ tầng trước, dễ gây hiểu nhầm; ví dụ tr.49–60 tính hết δ rồi mới cập nhật. Nên làm theo ví dụ.',
        'Quên nhân f′(Net).', 'Nơ-ron ẩn nối tới nhiều nơ-ron ra thì phải **cộng** hết các w·δ.',
        'Dấu: δ đã chứa dấu trừ của gradient, nên bước cập nhật là dấu **cộng**.'] },
    { title: '7. Khởi tạo, tốc độ học, momentum',
      body: `**Khởi tạo:** số ngẫu nhiên nhỏ. Trọng số lớn làm |Net| lớn, sigmoid bão hòa, f′ gần 0 và mạng gần như đứng yên.

**Tốc độ học η:** nhỏ quá thì chậm; lớn quá thì nhảy qua cực tiểu, dao động hoặc phân kỳ. Thường chọn bằng thực nghiệm, và giá trị tốt lúc đầu chưa chắc tốt về sau.

**Momentum:** cộng thêm một phần bước đi trước.
\`\`\`math
Δw^{(t)} = −η · ∇E^{(t)} + α · Δw^{(t−1)}      (α thường là 0.9)
\`\`\`
Gradient cùng hướng nhiều bước thì bước đi dài ra; gradient đổi dấu liên tục thì các bước triệt tiêu bớt, giảm dao động.

**Ví dụ:** η = 0.1, α = 0.5, gradient 4 rồi 4: Δ = −0.4, rồi −0.4 − 0.2 = −0.6.

**Số nơ-ron ẩn:** không có công thức chung, chọn bằng thử nghiệm.`,
      pitfalls: ['α ở đây là hệ số momentum, khác α chỉ độ dốc của sigmoid (tr.10–12).', 'Gợi ý “η + α ≳ 1” ở tr.63 là kinh nghiệm, không phải điều kiện hội tụ.'] },
    { title: '8. Khả năng, giới hạn, khi nào dùng',
      body: `**Biểu diễn:** perceptron chỉ có ranh giới tuyến tính. Mạng một tầng ẩn (phi tuyến, đủ nơ-ron) biểu diễn được mọi hàm Boolean và xấp xỉ được hàm liên tục bị chặn.

**Ví dụ XOR** với step(z) = 1 khi z > 0:
\`\`\`math
h_{1} = step(x_{1} + x_{2} − 0.5)      (OR)
h_{2} = step(x_{1} + x_{2} − 1.5)      (AND)
Out = step(h_{1} − h_{2} − 0.5)       (OR nhưng không AND)
\`\`\`
**Ưu:** tính song song tốt, chính xác cao với ảnh, tiếng nói, văn bản, kiến trúc linh hoạt.
**Nhược:** không có quy tắc chung chọn kiến trúc và tham số; là “hộp đen”, khó giải thích.

**Nên dùng khi:** chưa biết dạng hàm, không cần giải thích kết quả, chấp nhận học lâu.`,
      pitfalls: ['“Biểu diễn được” khác “học được”: định lý nói có bộ trọng số tốt, không nói BP sẽ tìm ra nó.',
        'Slide tr.65 không ghi điều kiện: phải đủ nơ-ron ẩn và xét trên miền bị chặn.'] }
  ],
  questions: [
    { id: 'ch05-q01', type: 'single', level: 1, tags: ['mang-no-ron'],
      stem: 'Một nơ-ron nhân tạo tính đầu ra Out theo thứ tự nào?',
      options: [
        { id: 'a', text: 'Cộng các đầu vào theo trọng số cùng với bias được Net, rồi Out = f(Net)', why: 'Đúng cấu trúc ở tr.7: khối Σ đứng trước khối f.' },
        { id: 'b', text: 'Áp f lên từng đầu vào, rồi cộng các kết quả theo trọng số cùng với bias', why: 'Đảo thứ tự. f chỉ áp một lần, lên tổng Net.' },
        { id: 'c', text: 'Cộng các đầu vào theo trọng số, áp f lên tổng đó, rồi cộng bias để được Out', why: 'Bias nằm trong Net, tức được cộng **trước** khi qua f.' },
        { id: 'd', text: 'Cộng các đầu vào theo trọng số cùng với bias; tổng Net này chính là Out', why: 'Thiếu hàm kích hoạt. Chỉ đúng khi f là hàm đồng nhất.' }
      ], answer: ['a'], explanation: 'Net = w_{0} + Σ w_{i}x_{i}, Out = f(Net).', ref: 'Bài 5 tr.7–8' },

    { id: 'ch05-q02', type: 'table', level: 2, tags: ['ham-kich-hoat'],
      stem: 'Nơ-ron có w = (w_{0}, w_{1}, w_{2}) = (0.5, 0.75, −1), đầu vào x = (x_{1}, x_{2}) = (2, 1). Tính Net và đầu ra với từng hàm kích hoạt dưới đây, làm tròn **3 chữ số**. Cho e^{−1} = 0.3679.',
      lang: 'none',
      code: `HL(Net, θ)        = 1 nếu Net ≥ θ, ngược lại 0        với θ = 2
tl(Net, α, θ)     = max(0, min(1, α·(Net + θ)))       với α = 0.5, θ = 0
sf(Net)           = 1 / (1 + exp(−Net))
tanh_slide(Net)   = 2 / (1 + exp(−Net)) − 1
ReLU(Net)         = max(0, Net)`,
      corner: '', rows: ['Net', 'HL', 'tl', 'sf', 'tanh_slide', 'ReLU'], cols: ['Giá trị'],
      mode: 'num', tol: 0.002, answer: { '0|0': 1, '1|0': 0, '2|0': 0.5, '3|0': 0.731, '4|0': 0.462, '5|0': 1 },
      explanation: `Net = 0.5 + 0.75·2 + (−1)·1 = 1.
\`\`\`math
HL: 1 < θ = 2 → 0
tl: 0.5 · (1 + 0) = 0.5
sf: 1 / 1.3679 = 0.731
tanh_slide: 2 · 0.7311 − 1 = 0.462
ReLU: max(0, 1) = 1
\`\`\`
Bấm phím tanh(1) trên máy ra 0.762: hàm của slide là tanh(Net/2). Ra Net = 0.5 là do quên bias.`, ref: 'Bài 5 tr.8–13' },

    { id: 'ch05-q03', type: 'single', level: 2, tags: ['mang-no-ron'],
      stem: 'Một nơ-ron hai đầu vào phân lớp theo dấu của Net. Nếu bỏ bias (cố định w_{0} = 0) thì điều gì xảy ra?',
      options: [
        { id: 'a', text: 'Đường ranh giới luôn đi qua gốc tọa độ, dù w₁, w₂ là bao nhiêu', why: 'Tại x = (0, 0), Net = w₁·0 + w₂·0 = 0.' },
        { id: 'b', text: 'Đường ranh giới luôn song song với một trong hai trục tọa độ', why: 'Hướng của đường do w₁, w₂ quyết định, không phải do bias.' },
        { id: 'c', text: 'Nơ-ron luôn cho cùng một đầu ra với mọi điểm dữ liệu', why: 'Net vẫn thay đổi theo x qua w₁x₁ + w₂x₂.' },
        { id: 'd', text: 'Không đổi gì, vì w₁ và w₂ tự bù được phần bias', why: 'Không bù được: w₁, w₂ chỉ xoay đường thẳng, không tịnh tiến được nó khỏi gốc.' }
      ], answer: ['a'], explanation: 'w_{1}, w_{2} quyết định hướng của đường w_{0} + w_{1}x_{1} + w_{2}x_{2} = 0, còn w_{0} cho phép dời nó khỏi gốc tọa độ. Slide tr.8 minh họa điều này với một đầu vào.', ref: 'Bài 5 tr.8, 20' },

    { id: 'ch05-q04', type: 'multi', level: 2, partial: true, tags: ['ham-kich-hoat'],
      stem: 'Những phát biểu nào **đúng** về các hàm kích hoạt trong bài?',
      options: [
        { id: 'a', text: 'Đạo hàm của sigmoid (α = 1, θ = 0) viết được theo chính đầu ra: Out·(1 − Out)', why: 'Nhờ vậy khi lan truyền ngược không phải tính lại hàm mũ.' },
        { id: 'b', text: 'ReLU liên tục nhưng không có đạo hàm tại Net = 0', why: 'Đạo hàm trái là 0, đạo hàm phải là 1.' },
        { id: 'c', text: 'Threshold logic liên tục nhưng không trơn', why: 'Có hai điểm gãy, tại Net = −θ và Net = 1/α − θ.' },
        { id: 'd', text: 'Hard-limiter phù hợp để học bằng gradient descent vì đầu ra dứt khoát 0 hoặc 1', why: 'Đạo hàm bằng 0 ở mọi nơi trừ điểm nhảy, nên gradient không chỉ được hướng nào.' },
        { id: 'e', text: 'Tanh cho đầu ra trong khoảng (0, 1), giống sigmoid', why: 'Tanh cho đầu ra trong (−1, 1).' }
      ], answer: ['a', 'b', 'c'], explanation: 'Học bằng gradient cần f khả vi và f′ không phải lúc nào cũng bằng 0. ReLU chỉ hỏng tại một điểm nên vẫn dùng được nếu quy ước một giá trị đạo hàm tại đó.', ref: 'Bài 5 tr.9–13, 25' },

    { id: 'ch05-q05', type: 'table', level: 2, tags: ['ham-kich-hoat', 'gradient'],
      stem: 'Tính đầu ra và đạo hàm của sigmoid (α = 1, θ = 0), và đạo hàm của ReLU, tại ba giá trị Net. Làm tròn **3 chữ số**. Cho e^{−4} = 0.0183.',
      corner: 'Net', rows: ['0', '4', '−4'], cols: ['Out sigmoid', 'f′ sigmoid', 'f′ ReLU'],
      mode: 'num', tol: 0.002, answer: { '0|0': 0.5, '0|1': 0.25, '1|0': 0.982, '1|1': 0.018, '1|2': 1, '2|0': 0.018, '2|1': 0.018, '2|2': 0 }, given: { '0|2': '–' },
      explanation: `\`\`\`math
Net = 0:  Out = 0.5, f′ = 0.5 · 0.5 = 0.25
Net = 4:  Out = 1/(1 + 0.0183) = 0.982, f′ = 0.982 · 0.018 = 0.018
Net = −4: Out = 1 − 0.982 = 0.018, f′ = 0.018 · 0.982 = 0.018
\`\`\`
f′ của sigmoid lớn nhất tại 0 và rất nhỏ ở hai phía: đó là vùng bão hòa. ReLU không bão hòa ở phía dương nhưng có f′ = 0 ở phía âm. Tại 0 ReLU không khả vi nên ô đó bỏ trống.`, ref: 'Bài 5 tr.11, 13' },

    { id: 'ch05-q06', type: 'single', level: 2, tags: ['ham-kich-hoat'],
      stem: 'Cho sf(Net, α, θ) = 1 / (1 + e^{−α(Net + θ)}) với α = 3, θ = 2. Đầu ra bằng 0.5 khi Net bằng bao nhiêu?',
      options: [
        { id: 'a', text: '−2', why: 'Cần số mũ bằng 0: Net + θ = 0 → Net = −θ.' },
        { id: 'b', text: '2', why: 'Đây là ngưỡng θ kiểu hard-limiter ở tr.9. Sigmoid dùng Net + θ nên tâm nằm ở −θ.' },
        { id: 'c', text: '0', why: 'Chỉ đúng khi θ = 0.' },
        { id: 'd', text: '−6', why: 'Nhân α với θ. α chỉ đổi độ dốc, không dời tâm.' }
      ], answer: ['a'], explanation: 'Tâm của đồ thị ở Net = −θ. α lớn hơn làm đồ thị dốc hơn quanh tâm đó nhưng không dời nó.', ref: 'Bài 5 tr.11' },

    { id: 'ch05-q07', type: 'table', level: 3, tags: ['kien-truc'],
      stem: 'Hai mạng lan truyền tiến kết nối đầy đủ, mọi nơ-ron ẩn và nơ-ron ra đều có bias. Đếm số **nơ-ron** (không tính nút đầu vào và nút bias) và số **trọng số** (tính cả trọng số bias).\nMạng A: 3 đầu vào, một tầng ẩn 4 nơ-ron, 2 nơ-ron ra.\nMạng B: 5 đầu vào, hai tầng ẩn 3 và 4 nơ-ron, 2 nơ-ron ra.',
      corner: 'Mạng', rows: ['A', 'B'], cols: ['Số nơ-ron', 'Số trọng số'],
      mode: 'num', tol: 0, answer: { '0|0': 6, '0|1': 26, '1|0': 9, '1|1': 44 },
      explanation: `Mỗi nơ-ron có (số đầu vào của nó + 1) trọng số.
\`\`\`math
A: 4 · (3 + 1) + 2 · (4 + 1) = 16 + 10 = 26
B: 3 · (5 + 1) + 4 · (3 + 1) + 2 · (4 + 1) = 18 + 16 + 10 = 44
\`\`\`
Ra 20 và 35 là do quên bias.`, ref: 'Bài 5 tr.14–15' },

    { id: 'ch05-q08', type: 'table', level: 3, tags: ['kien-truc'],
      stem: 'Phân loại bốn mạng, dùng mã:\n**T**: lan truyền tiến\n**N**: có phản hồi bên, nhưng không có vòng kín\n**Q**: hồi quy, tức có phản hồi tạo thành vòng kín',
      corner: 'Mạng', rows: ['M1: mỗi tầng chỉ nối tới tầng ngay sau', 'M2: như M1, thêm một cạnh từ nơ-ron ẩn 1 tới nơ-ron ẩn 2 cùng tầng', 'M3: như M1, thêm cạnh từ mỗi nơ-ron ra về mọi nơ-ron ẩn', 'M4: như M1, nhưng bỏ đi một số cạnh giữa tầng ẩn và tầng ra'], cols: ['Mã'],
      mode: 'text', answer: { '0|0': 'T', '1|0': 'N', '2|0': 'Q', '3|0': 'T' },
      explanation: 'M2: đầu ra đi vào một nơ-ron cùng tầng nên không còn là lan truyền tiến; chỉ một chiều 1 → 2 nên không có vòng kín. M3: tầng ẩn → tầng ra → tầng ẩn là vòng kín. M4 vẫn lan truyền tiến, chỉ không còn kết nối đầy đủ.', ref: 'Bài 5 tr.15–17' },

    { id: 'ch05-q09', type: 'single', level: 1, tags: ['kien-truc'],
      stem: 'Trong bài, **học tham số** (parameter learning) của mạng nơ-ron là gì?',
      options: [
        { id: 'a', text: 'Chỉnh các trọng số khi cấu trúc mạng đã cố định', why: 'Đây là kiểu học duy nhất được xét trong bài.' },
        { id: 'b', text: 'Tìm số nơ-ron và kiểu kết nối giữa chúng', why: 'Đó là học cấu trúc (structure learning).' },
        { id: 'c', text: 'Chọn tốc độ học và hệ số momentum', why: 'Đó là chọn siêu tham số, thường làm bằng thực nghiệm.' },
        { id: 'd', text: 'Chọn hàm kích hoạt cho từng tầng', why: 'Hàm kích hoạt là một phần của thiết kế mạng, cố định trước khi học trọng số.' }
      ], answer: ['a'], explanation: 'Học tham số giữ nguyên cấu trúc; học cấu trúc tìm cả cấu trúc lẫn trọng số.', ref: 'Bài 5 tr.18' },

    { id: 'ch05-q10', type: 'table', level: 3, tags: ['perceptron'],
      stem: 'Perceptron có Out = 1 khi Net > 0, ngược lại −1. Trọng số hiện tại w = (w_{0}, w_{1}, w_{2}) = (−1, 2, 1). Mẫu x = (1, 2) có nhãn d = −1. Dùng luật Δw = η(d − Out)x với η = 0.5, x_{0} = 1. Tính Net, Out và trọng số **sau** khi học mẫu này.',
      corner: '', rows: ['Net', 'Out', 'w_{0} mới', 'w_{1} mới', 'w_{2} mới'], cols: ['Giá trị'],
      mode: 'num', tol: 0.001, answer: { '0|0': 3, '1|0': 1, '2|0': -2, '3|0': 1, '4|0': -1 },
      explanation: `Net = −1 + 2·1 + 1·2 = 3 > 0 → Out = 1 ≠ d.
\`\`\`math
Δw = 0.5 · (−1 − 1) · (1, 1, 2) = (−1, −1, −2)
w = (−1, 2, 1) + (−1, −1, −2) = (−2, 1, −1)
\`\`\`
Kiểm lại: Net mới = −2 + 1 − 2 = −3, đã giảm đúng hướng. Ra (−1.5, 1.5, 0) là do dùng η·d·x, bỏ mất thừa số 2; ra (0, 3, 3) là sai dấu.`, ref: 'Bài 5 tr.20–22' },

    { id: 'ch05-q11', type: 'table', level: 3, tags: ['perceptron'],
      stem: 'Chạy **đúng một vòng** Perceptron_batch: tính Out của cả bốn mẫu bằng w ban đầu, cộng dồn Δw của các mẫu sai, cuối vòng mới cập nhật. Out = 1 khi Net > 0, ngược lại −1 (kể cả Net = 0). w ban đầu = (w_{0}, w_{1}, w_{2}) = (−1, 1, 0), η = 0.25. Tìm w sau vòng này.',
      lang: 'none',
      code: `Mẫu  x1  x2   d
1     1   1   1
2     2  -1  -1
3    -1   2   1
4     0  -1  -1`,
      corner: '', rows: ['w_{0}', 'w_{1}', 'w_{2}'], cols: ['Sau vòng 1'],
      mode: 'num', tol: 0.001, answer: { '0|0': -0.5, '1|0': 0, '2|0': 2 },
      explanation: `Net = −1 + x_{1}:
\`\`\`
Mẫu 1: Net =  0 -> Out -1, sai -> +0.5·(1,  1,  1)
Mẫu 2: Net =  1 -> Out  1, sai -> -0.5·(1,  2, -1)
Mẫu 3: Net = -2 -> Out -1, sai -> +0.5·(1, -1,  2)
Mẫu 4: Net = -1 -> Out -1, đúng -> không đổi
\`\`\`
Tổng Δw = (0.5, −1, 2) → w = (−0.5, 0, 2). Cập nhật ngay sau từng mẫu sẽ ra (−1, 0.5, 1); coi Net = 0 là +1 sẽ ra (−1, −0.5, 1.5).`, ref: 'Bài 5 tr.20, 22' },

    { id: 'ch05-q12', type: 'cloze', level: 2, tags: ['perceptron'],
      stem: 'Điền vào mã giả Perceptron_batch.',
      code: `Khởi tạo w bằng các số ngẫu nhiên nhỏ
do
    {{b1}}
    với mỗi mẫu (x, d) trong D:
        tính Out
        nếu {{b2}}:
            ∆w ← {{b3}}
    w ← {{b4}}
until {{b5}}
return w`,
      blanks: [
        { id: 'b1', choices: ['∆w ← 0', 'w ← 0', '∆w ← w'], answer: '∆w ← 0' },
        { id: 'b2', choices: ['Out ≠ d', 'Out = d', 'Net > 0'], answer: 'Out ≠ d' },
        { id: 'b3', choices: ['∆w + η(d − Out)x', '∆w + η(Out − d)x', 'η(d − Out)x'], answer: '∆w + η(d − Out)x' },
        { id: 'b4', choices: ['w + ∆w', 'w − ∆w', '∆w'], answer: 'w + ∆w' },
        { id: 'b5', choices: ['mọi mẫu trong D được phân loại đúng', 'đã duyệt hết D một lần', 'có một mẫu được phân loại đúng'], answer: 'mọi mẫu trong D được phân loại đúng' }
      ],
      explanation: 'Slide định nghĩa ∆w là lượng **cộng thêm** vào w, nên chỗ [3] dùng d − Out và chỗ [4] là dấu cộng. Chỗ [1] đặt lại ∆w ở đầu mỗi vòng; chỗ [3] phải cộng dồn, nếu không chỉ còn mẫu sai cuối cùng. Với dữ liệu không tách được tuyến tính, điều kiện [5] không bao giờ đạt.', ref: 'Bài 5 tr.22' },

    { id: 'ch05-q13', type: 'multi', level: 3, partial: true, tags: ['perceptron'],
      stem: 'Hai đầu vào x_{1}, x_{2} nhận giá trị 0 hoặc 1. Một perceptron (có bias) có thể biểu diễn đúng cả bốn dòng của bảng chân trị cho những hàm nào?',
      options: [
        { id: 'a', text: 'x₁ AND x₂', why: 'Vd Net = x₁ + x₂ − 1.5.' },
        { id: 'b', text: 'NOT (x₁ AND x₂)', why: 'Đảo dấu mọi trọng số của AND: Net = −x₁ − x₂ + 1.5.' },
        { id: 'c', text: 'x₁ AND (NOT x₂)', why: 'Vd Net = x₁ − x₂ − 0.5: chỉ dương tại (1, 0).' },
        { id: 'd', text: 'x₁ XOR x₂', why: 'Hai điểm (0, 1), (1, 0) nằm chéo với (0, 0), (1, 1): không đường thẳng nào tách được.' },
        { id: 'e', text: 'x₁ = x₂ (hai đầu vào bằng nhau)', why: 'Đây là phủ định của XOR nên cũng không tách được tuyến tính.' }
      ], answer: ['a', 'b', 'c'], explanation: 'Perceptron có ranh giới là đường thẳng. Phủ định một hàm chỉ đổi dấu w nên không đổi tính tách được. Với XOR, tăng số vòng lặp hay đổi η đều vô ích: phải có tầng ẩn.', ref: 'Bài 5 tr.20, 23, 28' },

    { id: 'ch05-q14', type: 'table', level: 2, tags: ['ham-mat-mat'],
      stem: 'Mạng có hai nơ-ron ra. Tập D gồm hai mẫu:\nMẫu 1: d = (1, 0), Out = (0.6, 0.2)\nMẫu 2: d = (0, 1), Out = (0.4, 0.4)\nTính lỗi từng mẫu E_{x} = ½ Σ (d_{i} − Out_{i})^{2} và lỗi trên tập E_{D} = (1/|D|) Σ E_{x}. Làm tròn 2 chữ số.',
      corner: '', rows: ['E của mẫu 1', 'E của mẫu 2', 'E_{D}'], cols: ['Giá trị'],
      mode: 'num', tol: 0.005, answer: { '0|0': 0.1, '1|0': 0.26, '2|0': 0.18 },
      explanation: `\`\`\`math
Mẫu 1: ½ · (0.4^{2} + 0.2^{2}) = ½ · 0.20 = 0.10
Mẫu 2: ½ · (0.4^{2} + 0.6^{2}) = ½ · 0.52 = 0.26
E_{D} = (0.10 + 0.26) / 2 = 0.18
\`\`\`
Ra 0.20 và 0.52 là quên ½; ra 0.36 ở E_{D} là quên chia |D|.`, ref: 'Bài 5 tr.24' },

    { id: 'ch05-q15', type: 'table', level: 3, tags: ['gradient'],
      stem: 'Cực tiểu hóa E(w) = (w − 3)^{2} bằng gradient descent, bắt đầu từ w = 0. Tính w sau bước 1 và bước 2 với hai tốc độ học.',
      corner: 'η', rows: ['0.1', '1.1'], cols: ['w sau bước 1', 'w sau bước 2'],
      mode: 'num', tol: 0.005, answer: { '0|0': 0.6, '0|1': 1.08, '1|0': 6.6, '1|1': -1.32 },
      explanation: `Đạo hàm là 2(w − 3).
\`\`\`math
η = 0.1: w = 0 − 0.1 · (−6) = 0.6;  w = 0.6 − 0.1 · (−4.8) = 1.08
η = 1.1: w = 0 − 1.1 · (−6) = 6.6;  w = 6.6 − 1.1 · 7.2 = −1.32
\`\`\`
Khoảng cách tới cực tiểu w = 3: với η = 0.1 là 3 → 2.4 → 1.92, giảm dần; với η = 1.1 là 3 → 3.6 → 4.32, càng lúc càng xa. Hướng đi đúng mà bước quá dài thì vẫn phân kỳ.`, ref: 'Bài 5 tr.25–26, 62' },

    { id: 'ch05-q16', type: 'table', level: 2, tags: ['gradient'],
      stem: 'Tập huấn luyện có 1000 mẫu, học trong **3 epoch**. Trọng số được cập nhật tổng cộng bao nhiêu lần với mỗi kiểu?',
      corner: 'Kiểu cập nhật', rows: ['Incremental: sau mỗi mẫu', 'Mini-batch: sau mỗi nhóm 50 mẫu', 'Batch: sau khi duyệt hết tập'], cols: ['Số lần cập nhật'],
      mode: 'num', tol: 0, answer: { '0|0': 3000, '1|0': 60, '2|0': 3 },
      explanation: 'Mỗi epoch duyệt hết 1000 mẫu: incremental 1000 lần, mini-batch 1000/50 = 20 lần, batch 1 lần. Nhân 3 epoch.', ref: 'Bài 5 tr.22, 27' },

    { id: 'ch05-q17', type: 'order', level: 2, tags: ['backprop'],
      stem: 'Sắp xếp các bước backpropagation cho **một mẫu**, mạng một tầng ẩn.',
      items: [
        { id: 'w', text: 'Cập nhật mọi trọng số bằng η · δ · đầu vào' },
        { id: 'dh', text: 'Tính δ của các nơ-ron ẩn từ δ tầng ra và trọng số nối' },
        { id: 'o', text: 'Tính Net và Out của tầng ra' },
        { id: 'h', text: 'Tính Net và Out của tầng ẩn' },
        { id: 'do', text: 'Tính lỗi và δ của các nơ-ron ra' }
      ], answerOrder: ['h', 'o', 'do', 'dh', 'w'],
      explanation: 'Pha tiến đi từ tầng ẩn tới tầng ra; pha ngược đi từ tầng ra về tầng ẩn. Cập nhật để cuối cùng, vì δ tầng ẩn phải dùng trọng số cũ. Ví dụ tr.49–60 của slide theo đúng thứ tự này.', ref: 'Bài 5 tr.29, 42–60' },

    { id: 'ch05-q18', type: 'table', level: 2, tags: ['backprop'],
      stem: 'Tính tín hiệu lỗi δ = (d − Out) · f′(Net) của ba nơ-ron **tầng ra**. Làm tròn 3 chữ số.\nR1: sigmoid (α = 1), Out = 0.8, d = 1\nR2: sigmoid (α = 1), Out = 0.5, d = 0\nR3: tuyến tính f(Net) = Net, Out = 1.5, d = 2',
      corner: 'Nơ-ron', rows: ['R1', 'R2', 'R3'], cols: ['δ'],
      mode: 'num', tol: 0.001, answer: { '0|0': 0.032, '1|0': -0.125, '2|0': 0.5 },
      explanation: `\`\`\`math
R1: (1 − 0.8) · 0.8 · 0.2 = 0.032
R2: (0 − 0.5) · 0.5 · 0.5 = −0.125
R3: (2 − 1.5) · 1 = 0.5
\`\`\`
δ dương nghĩa là cần tăng Net, δ âm là cần giảm. Quên f′ thì R1 ra 0.2 và R2 ra −0.5.`, ref: 'Bài 5 tr.35, 49' },

    { id: 'ch05-q19', type: 'table', level: 3, tags: ['backprop'],
      stem: 'Nơ-ron ẩn z (sigmoid, α = 1) có Out = 0.6 và nối tới **hai** nơ-ron ra:\ny_{1}: trọng số z → y_{1} là 3, δ_{1} = 0.1\ny_{2}: trọng số z → y_{2} là 0.5, δ_{2} = −0.2\nMột đầu vào của z là x = 5, tốc độ học η = 0.5. Các trọng số trên là giá trị trước khi cập nhật. Tính ba đại lượng, làm tròn 3 chữ số.',
      corner: '', rows: ['Tổng Σ w·δ gửi về z', 'δ của z', 'Δw của cạnh x → z'], cols: ['Giá trị'],
      mode: 'num', tol: 0.001, answer: { '0|0': 0.2, '1|0': 0.048, '2|0': 0.12 },
      explanation: `\`\`\`math
Σ = 3 · 0.1 + 0.5 · (−0.2) = 0.2
f′ = 0.6 · (1 − 0.6) = 0.24 → δ = 0.24 · 0.2 = 0.048
Δw = 0.5 · 0.048 · 5 = 0.12
\`\`\`
Chỉ lấy y_{1} thì δ ra 0.072. Quên f′ thì δ ra 0.2.`, ref: 'Bài 5 tr.36–39' },

    { id: 'ch05-q20', type: 'cloze', level: 2, tags: ['backprop'],
      stem: 'Điền vào mã giả backpropagation cho mạng một tầng ẩn, cập nhật sau mỗi mẫu. Chỉ số: j đầu vào, q nơ-ron ẩn, i nơ-ron ra; w[a, b] là trọng số nối **từ b tới a**. Dùng quy ước của slide: δ = −∂E/∂Net.',
      code: `lặp:
    E ← 0
    với mỗi mẫu (x, d) trong D:
        với mỗi q: Out[q] ← f(Σⱼ w[q, j]·x[j])
        với mỗi i: Out[i] ← f({{b1}})
        E ← E + ½ Σᵢ (d[i] − Out[i])²
        với mỗi i: δ[i] ← {{b2}}
        với mỗi q: δ[q] ← {{b3}}
        với mỗi cạnh b → a: w[a, b] ← {{b4}}     (x[b] là tín hiệu trên cạnh)
tới khi {{b5}}`,
      blanks: [
        { id: 'b1', choices: ['Σq w[i, q]·Out[q]', 'Σⱼ w[i, j]·x[j]', 'Σq w[i, q]·δ[q]'], answer: 'Σq w[i, q]·Out[q]' },
        { id: 'b2', choices: ['(d[i] − Out[i])·f′(Net[i])', '(Out[i] − d[i])·f′(Net[i])', 'd[i] − Out[i]'], answer: '(d[i] − Out[i])·f′(Net[i])' },
        { id: 'b3', choices: ['f′(Net[q])·Σᵢ w[i, q]·δ[i]', 'Σᵢ w[i, q]·δ[i]', '(d[q] − Out[q])·f′(Net[q])'], answer: 'f′(Net[q])·Σᵢ w[i, q]·δ[i]' },
        { id: 'b4', choices: ['w[a, b] + η·δ[a]·x[b]', 'w[a, b] − η·δ[a]·x[b]', 'w[a, b] + η·δ[b]·x[a]'], answer: 'w[a, b] + η·δ[a]·x[b]' },
        { id: 'b5', choices: ['E < ngưỡng cho trước', 'E > ngưỡng cho trước', 'mọi δ[q] > 0'], answer: 'E < ngưỡng cho trước' }
      ],
      explanation: 'Nơ-ron ẩn không có giá trị mong muốn d[q], nên lỗi của nó phải suy từ các nơ-ron ra mà nó nối tới (chỗ [3]). Vì δ = −∂E/∂Net đã chứa dấu trừ, chỗ [4] là dấu cộng. δ[q] được tính trước khi w[i, q] thay đổi.', ref: 'Bài 5 tr.40–41' },

    { id: 'ch05-q21', type: 'table', level: 3, tags: ['backprop', 'ham-kich-hoat'],
      stem: 'Mạng 2-2-1: hai nơ-ron ẩn dùng ReLU, nơ-ron ra tuyến tính (f(Net) = Net, f′ = 1). Đạo hàm ReLU là 1 khi Net > 0 và 0 khi Net < 0. Chạy **một** bước backpropagation với E = ½(d − Out)^{2}, η = 0.1; mọi δ tính bằng trọng số trước khi cập nhật.',
      lang: 'none',
      code: `x = (1, 2), d = 3
Nơ-ron ẩn 1:  bias -1, trọng số từ x1 là 1, từ x2 là  1
Nơ-ron ẩn 2:  bias  0, trọng số từ x1 là 1, từ x2 là -1
Nơ-ron ra:    bias  1, trọng số từ ẩn 1 là 2, từ ẩn 2 là 3`,
      corner: '', rows: ['Out của ẩn 1', 'Out của ẩn 2', 'Out của mạng', 'δ nơ-ron ra', 'δ ẩn 1', 'δ ẩn 2', 'Trọng số x_{2} → ẩn 1 mới', 'Trọng số ẩn 2 → ra mới'], cols: ['Giá trị'],
      mode: 'num', tol: 0.001, answer: { '0|0': 2, '1|0': 0, '2|0': 5, '3|0': -2, '4|0': -4, '5|0': 0, '6|0': 0.2, '7|0': 3 },
      explanation: `\`\`\`
Ẩn 1: Net = -1 + 1 + 2 = 2  -> Out 2
Ẩn 2: Net =  0 + 1 - 2 = -1 -> Out 0
Ra:   1 + 2·2 + 3·0 = 5     -> δ = (3 - 5)·1 = -2
δ ẩn 1 = 1·(2·(-2)) = -4
δ ẩn 2 = 0·(3·(-2)) = 0
x2 -> ẩn 1:  1 + 0.1·(-4)·2 = 0.2
ẩn 2 -> ra:  3 + 0.1·(-2)·0 = 3
\`\`\`
Ẩn 2 đang tắt nên với mẫu này cả trọng số đi vào lẫn đi ra của nó đều không đổi. Quên f′ = 0 sẽ ra δ = −6.`, ref: 'Bài 5 tr.13, 32–39' },

    { id: 'ch05-q22', type: 'single', level: 3, tags: ['khoi-tao', 'backprop'],
      stem: 'Một nơ-ron ra sigmoid (α = 1) được khởi tạo trọng số lớn nên Net = 12 với hầu hết mẫu, kể cả các mẫu có d = 0. Lúc bắt đầu học, điều gì xảy ra với các mẫu d = 0 này?',
      options: [
        { id: 'a', text: 'Sai số gần 1 nhưng δ gần 0, nên trọng số hầu như không đổi', why: 'Out ≈ 1 nên f′ = Out(1 − Out) ≈ 0.000006, kéo δ về gần 0.' },
        { id: 'b', text: 'Sai số gần 1 nên δ cũng gần −1, trọng số được sửa rất nhanh', why: 'Quên nhân f′(Net). Sai số lớn không bù được f′ gần 0.' },
        { id: 'c', text: 'Sai số gần 0 vì sigmoid bão hòa, nên nơ-ron coi như đã học xong', why: 'Bão hòa ở Out ≈ 1 trong khi d = 0: sai số gần như lớn nhất.' },
        { id: 'd', text: 'Net giảm về 0 sau một bước, vì gradient tỉ lệ thuận với Net', why: 'δ tỉ lệ với (d − Out)·f′(Net), không tỉ lệ với Net.' }
      ], answer: ['a'], explanation: 'Đó là lý do slide khuyên khởi tạo bằng số ngẫu nhiên **nhỏ**: Net gần 0, f′ của sigmoid gần giá trị lớn nhất 0.25.', ref: 'Bài 5 tr.11, 35, 61' },

    { id: 'ch05-q23', type: 'table', level: 3, tags: ['momentum', 'gradient'],
      stem: 'Dùng momentum Δw^{(t)} = −η∇E^{(t)} + αΔw^{(t−1)} với η = 0.1, α = 0.9, Δw^{(0)} = 0. Gradient của một trọng số ở ba bước lần lượt là 2, 2, −1. Tính Δw từng bước, làm tròn 3 chữ số.',
      corner: 'Bước t', rows: ['1', '2', '3'], cols: ['Δw'],
      mode: 'num', tol: 0.002, answer: { '0|0': -0.2, '1|0': -0.38, '2|0': -0.242 },
      explanation: `\`\`\`math
t = 1: −0.1 · 2 + 0 = −0.2
t = 2: −0.1 · 2 + 0.9 · (−0.2) = −0.38
t = 3: −0.1 · (−1) + 0.9 · (−0.38) = 0.1 − 0.342 = −0.242
\`\`\`
Bước 2 dài hơn vì gradient cùng hướng. Ở bước 3 gradient đã đổi dấu nhưng w vẫn đi tiếp theo đà cũ.`, ref: 'Bài 5 tr.63' },

    { id: 'ch05-q24', type: 'single', level: 3, tags: ['gradient'],
      stem: 'Huấn luyện cùng một mạng, cùng khởi tạo và dữ liệu, **chỉ khác η** ∈ {0.0001, 0.05, 5}. Lỗi huấn luyện E theo epoch ở ba lần chạy như dưới. Ghép đúng là gì?',
      lang: 'none',
      code: `Epoch     1     5     10    20    40
Chạy P   2.10  1.02  0.55  0.31  0.27
Chạy Q   2.31  2.30  2.29  2.27  2.23
Chạy R   2.90  7.41  3.86  9.02  6.75`,
      options: [
        { id: 'a', text: 'P: 0.05; Q: 0.0001; R: 5', why: 'Q giảm rất chậm (η nhỏ), R dao động và không giảm (η lớn), P giảm đều.' },
        { id: 'b', text: 'P: 5; Q: 0.05; R: 0.0001', why: 'Cho rằng η càng lớn càng giảm nhanh. η quá nhỏ không gây dao động mạnh như R.' },
        { id: 'c', text: 'P: 0.0001; Q: 0.05; R: 5', why: 'η nhỏ nhất phải cho đường giảm chậm nhất, tức là Q chứ không phải P.' },
        { id: 'd', text: 'P: 0.05; Q: 5; R: 0.0001', why: 'Đảo Q và R: bước đi rất nhỏ thì E thay đổi rất ít, không thể nhảy từ 2.9 lên 7.4.' }
      ], answer: ['a'], explanation: 'η nhỏ thì học lâu; η lớn thì nhảy qua cực tiểu và dao động. Slide khuyên chọn η bằng thực nghiệm, có thể đổi dần trong quá trình học.', ref: 'Bài 5 tr.62–63' },

    { id: 'ch05-q25', type: 'multi', level: 2, partial: true, tags: ['mang-no-ron'],
      stem: 'Những phát biểu nào **đúng** về khả năng của mạng nơ-ron?',
      options: [
        { id: 'a', text: 'Mạng một tầng ẩn phi tuyến có thể biểu diễn hàm XOR', why: 'Slide tr.65: hàm Boolean học được với một tầng ẩn.' },
        { id: 'b', text: 'Mạng một tầng ẩn, đủ nơ-ron, xấp xỉ được một hàm liên tục trên miền bị chặn', why: 'Kết quả của Cybenko (1989) và Hornik (1991).' },
        { id: 'c', text: 'Backpropagation chắc chắn tìm được bộ trọng số tối ưu toàn cục', why: 'BP là gradient descent, có thể kẹt ở cực tiểu địa phương hoặc điểm yên ngựa.' },
        { id: 'd', text: 'Có công thức chung cho số nơ-ron ẩn cần dùng', why: 'Slide tr.64: thường xác định bằng thử nghiệm.' },
        { id: 'e', text: 'Perceptron đơn cũng xấp xỉ được mọi hàm nếu học đủ lâu', why: 'Perceptron chỉ có ranh giới tuyến tính, học lâu không thay đổi điều đó.' }
      ], answer: ['a', 'b'], explanation: 'Các định lý nói **tồn tại** một mạng đủ tốt. Chúng không nói cần bao nhiêu nơ-ron, cũng không đảm bảo thuật toán học tìm ra bộ trọng số đó.', ref: 'Bài 5 tr.28, 61–65' },

    { id: 'ch05-q26', type: 'single', level: 3, tags: ['mang-no-ron'],
      stem: 'Theo các tiêu chí ở cuối bài, dự án nào phù hợp nhất với mạng nơ-ron?',
      options: [
        { id: 'a', text: 'Chuyển tiếng nói thành chữ, có 2 triệu đoạn ghi âm, được phép huấn luyện nhiều ngày', why: 'Đúng miền (tiếng nói), chưa biết dạng hàm, chấp nhận học lâu, không cần giải thích từng kết quả.' },
        { id: 'b', text: 'Duyệt khoản vay, luật yêu cầu nêu rõ lý do từ chối cho từng khách', why: 'Mạng nơ-ron là “hộp đen”; cây quyết định (Bài 4) hợp hơn.' },
        { id: 'c', text: 'Ước lượng điện trở từ 10 cặp đo điện áp và dòng điện theo định luật Ohm', why: 'Đã biết dạng hàm tuyến tính: hồi quy tuyến tính là đủ.' },
        { id: 'd', text: 'Mô hình phải huấn luyện lại xong trong 1 giây trên thiết bị nhỏ, mỗi khi có mẫu mới', why: 'Trái với tiêu chí chấp nhận thời gian huấn luyện dài.' }
      ], answer: ['a'], explanation: 'Bốn tiêu chí ở tr.67: chưa biết dạng hàm, không cần giải thích, chấp nhận học lâu, dữ liệu ảnh/video/tiếng nói/văn bản.', ref: 'Bài 5 tr.66–67' },

    { id: 'ch05-q27', type: 'scenario', level: 4, tags: ['backprop'],
      stem: 'Một sinh viên chạy một bước backpropagation cho mạng 1-1-1 không có bias: nơ-ron ẩn sigmoid (α = 1), nơ-ron ra tuyến tính (f′ = 1), E = ½(d − Out)^{2}. Cho x = 2, d = 3, η = 0.5, w_{1} = 0.5 (x → ẩn), w_{2} = 2 (ẩn → ra). Yêu cầu của đề: mọi Δw là −η∂E/∂w, tính tại bộ trọng số **ban đầu**.',
      lang: 'none',
      code: `Dòng 1:  Net1 = 0.5·2 = 1,  Out1 = 0.7311
Dòng 2:  Out2 = 2·0.7311 = 1.4621
Dòng 3:  δ2 = (3 − 1.4621)·1 = 1.5379
Dòng 4:  w2 = 2 + 0.5·1.5379·0.7311 = 2.5621
Dòng 5:  δ1 = 0.7311·0.2689·2.5621·1.5379 = 0.7747
Dòng 6:  w1 = 0.5 + 0.5·0.7747·2 = 1.2747
Dòng 7:  trả về w1 = 1.2747, w2 = 2.5621`,
      parts: [
        { type: 'single', stem: 'Dòng nào là chỗ sai **đầu tiên**?', options: [
          { id: 'a', text: 'Dòng 3: thiếu nhân Out(1 − Out)', why: 'Nơ-ron ra tuyến tính nên f′ = 1, dòng này đúng.' },
          { id: 'b', text: 'Dòng 4: phải trừ, không phải cộng', why: 'δ đã chứa dấu trừ của gradient, nên cộng là đúng.' },
          { id: 'c', text: 'Dòng 5: nhân với w₂ đã cập nhật', why: 'δ₁ phải dùng w₂ = 2, là trọng số tạo ra Out2 ở pha tiến.' },
          { id: 'd', text: 'Dòng 6: phải nhân Out1 thay cho x', why: 'Cạnh x → ẩn có tín hiệu vào là x = 2, dòng này dùng đúng công thức.' }
        ], answer: ['c'], explanation: 'Các dòng 1–4 đều đúng. Dòng 6 dùng đúng công thức nhưng nhận giá trị sai từ dòng 5.' },
        { type: 'table', stem: 'Tính lại cho đúng, làm tròn 3 chữ số.', corner: '', rows: ['δ_{1}', 'w_{1} mới'], cols: ['Giá trị'],
          mode: 'num', tol: 0.002, answer: { '0|0': 0.605, '1|0': 1.105 },
          explanation: 'δ_{1} = 0.7311 · 0.2689 · 2 · 1.5379 = 0.6047; w_{1} = 0.5 + 0.5 · 0.6047 · 2 = 1.1047.' }
      ],
      explanation: 'Gradient theo w_{1} được lấy tại bộ trọng số hiện tại, nên phải dùng w_{2} cũ. Slide tr.41 viết dòng cập nhật w trước dòng tính δ của tầng trước, nên rất dễ mắc lỗi này; ví dụ tr.49–60 tính hết δ rồi mới cập nhật.', ref: 'Bài 5 tr.35–41, 49–60' },

    { id: 'ch05-tl1', type: 'scenario', essay: true, level: 3, tags: ['backprop'],
      stem: '**Tự luận.** Chạy **một** bước backpropagation cho mạng 2-2-1, mọi nơ-ron dùng sigmoid (α = 1), không có bias, E = ½(d − Out)^{2}. Mọi δ tính bằng trọng số trước khi cập nhật. Số trung gian giữ ít nhất 4 chữ số, đáp án làm tròn 3 chữ số. Cho e^{−1} = 0.3679.',
      lang: 'none',
      code: `x = (1, 2), d = 1, η = 2
Nơ-ron 1 (ẩn):  từ x1 là 0.4,   từ x2 là -0.2
Nơ-ron 2 (ẩn):  từ x1 là 0.5,   từ x2 là  0.25
Nơ-ron 3 (ra):  từ nơ-ron 1 là 1, từ nơ-ron 2 là -1`,
      parts: [
        { type: 'table', stem: 'Lan truyền tiến.', corner: '', rows: ['Out_{1}', 'Out_{2}', 'Out_{3}'], cols: ['Giá trị'],
          mode: 'num', tol: 0.002, answer: { '0|0': 0.5, '1|0': 0.731, '2|0': 0.443 },
          explanation: 'Net_{1} = 0.4 − 0.4 = 0 → 0.5. Net_{2} = 0.5 + 0.5 = 1 → 0.7311. Net_{3} = 0.5 − 0.7311 = −0.2311 → 0.4425.' },
        { type: 'table', stem: 'Tín hiệu lỗi của ba nơ-ron.', corner: '', rows: ['δ_{3}', 'δ_{1}', 'δ_{2}'], cols: ['Giá trị'],
          mode: 'num', tol: 0.002, answer: { '0|0': 0.138, '1|0': 0.034, '2|0': -0.027 },
          explanation: `\`\`\`math
δ_{3} = (1 − 0.4425) · 0.4425 · 0.5575 = 0.1375
δ_{1} = 0.5 · 0.5 · (1 · 0.1375) = 0.0344
δ_{2} = 0.7311 · 0.2689 · (−1 · 0.1375) = −0.0270
\`\`\`
Dùng trọng số 1 → 3 đã cập nhật sẽ ra δ_{1} = 0.039.` },
        { type: 'table', stem: 'Trọng số sau khi cập nhật.', corner: 'Tới nơ-ron', rows: ['1', '2', '3'], cols: ['Trọng số thứ nhất', 'Trọng số thứ hai'],
          mode: 'num', tol: 0.002, answer: { '0|0': 0.469, '0|1': -0.062, '1|0': 0.446, '1|1': 0.142, '2|0': 1.138, '2|1': -0.799 },
          explanation: `\`\`\`math
Nơ-ron 1: 0.4 + 2 · 0.0344 · 1 = 0.469;  −0.2 + 2 · 0.0344 · 2 = −0.062
Nơ-ron 2: 0.5 − 2 · 0.0270 · 1 = 0.446;  0.25 − 2 · 0.0270 · 2 = 0.142
Nơ-ron 3: 1 + 2 · 0.1375 · 0.5 = 1.138;  −1 + 2 · 0.1375 · 0.7311 = −0.799
\`\`\`` },
        { type: 'single', stem: 'Vì sao trọng số của nơ-ron 2 **giảm** trong khi của nơ-ron 1 **tăng**?', options: [
          { id: 'a', text: 'Vì trọng số 2 → 3 âm: muốn Out₃ tăng thì phải giảm Out₂', why: 'δ₃ > 0 nhân với −1 cho δ₂ < 0.' },
          { id: 'b', text: 'Vì Out₂ > Out₁, nên nơ-ron 2 phải giảm để hai nơ-ron cân bằng', why: 'BP không cân bằng các nơ-ron; nó đi theo dấu của ∂E/∂w.' },
          { id: 'c', text: 'Vì nơ-ron 2 được cập nhật sau nên bị bù trừ bởi nơ-ron 1', why: 'Mọi trọng số được cập nhật từ cùng một bộ giá trị cũ, thứ tự không ảnh hưởng.' }
        ], answer: ['a'], explanation: 'd = 1 > Out_{3} nên cần tăng Net_{3}. Nơ-ron 1 đóng góp dương nên tăng, nơ-ron 2 đóng góp âm nên giảm.' }
      ],
      explanation: `**Trình tự:** tiến 1, 2 → 3; ngược δ_{3} → δ_{1}, δ_{2}; cập nhật sáu trọng số.

**Thang điểm gợi ý (10):** lan truyền tiến 3; δ_{3} 2; δ_{1}, δ_{2} 2; cập nhật 3. Viết theo ∂E/∂w rồi trừ cũng được, miễn kết quả giống nhau.`, ref: 'Bài 5 tr.31–39, 42–60' },

    { id: 'ch05-tl2', type: 'scenario', essay: true, level: 3, tags: ['perceptron'],
      stem: '**Tự luận.** Chạy Perceptron_batch tới khi hội tụ. Out = 1 khi Net > 0, ngược lại −1 (kể cả Net = 0). Bắt đầu từ w = (w_{0}, w_{1}, w_{2}) = (0, 0, 0), η = 0.5, Δw = η(d − Out)x với x_{0} = 1. Mỗi vòng dùng cùng một w cho cả bốn mẫu, cuối vòng mới cập nhật.',
      lang: 'none',
      code: `Mẫu  x1  x2   d
A     1   1   1
B     0   2   1
C     1   0  -1
D     3   2  -1`,
      parts: [
        { type: 'table', stem: 'Trọng số sau từng vòng.', corner: 'Sau vòng', rows: ['1', '2', '3'], cols: ['w_{0}', 'w_{1}', 'w_{2}'],
          mode: 'num', tol: 0.001, answer: { '0|0': 2, '0|1': 1, '0|2': 3, '1|0': 0, '1|1': -3, '1|2': 1, '2|0': 1, '2|1': -2, '2|2': 2 },
          explanation: `Vì η = 0.5, mỗi mẫu sai đóng góp đúng +x (d = 1) hoặc −x (d = −1).
\`\`\`
Vòng 1: mọi Net = 0 -> Out -1. Sai A, B:  +(1,1,1) + (1,0,2) -> w = (2, 1, 3)
Vòng 2: Net A 6, B 8, C 3, D 11.  Sai C, D: -(1,1,0) - (1,3,2) -> w = (0, -3, 1)
Vòng 3: Net A -2, B 2, C -3, D -7. Sai A:   +(1,1,1)           -> w = (1, -2, 2)
Vòng 4: Net A 1, B 5, C -1, D -1. Mọi mẫu đúng -> dừng
\`\`\`` },
        { type: 'single', stem: 'Vì sao thuật toán dừng ở vòng 4, không dừng ngay cuối vòng 3?', options: [
          { id: 'a', text: 'Vòng 3 vẫn có mẫu A sai khi tính bằng w của đầu vòng; phải kiểm w mới trên cả bốn mẫu', why: 'Điều kiện dừng là mọi mẫu được phân loại đúng bằng w hiện tại.' },
          { id: 'b', text: 'Số vòng lặp phải bằng số mẫu huấn luyện, ở đây là bốn', why: 'Trùng hợp. Số vòng không liên quan tới số mẫu.' },
          { id: 'c', text: 'Ở vòng 3 trọng số còn thay đổi ít, phải chờ tới khi w bằng 0', why: 'Δw phải bằng 0, không phải w.' }
        ], answer: ['a'], explanation: 'Vòng 4 không có mẫu sai nào nên Δw = 0 và thuật toán kết thúc.' },
        { type: 'single', stem: 'Đường ranh giới cuối cùng là đường nào?', options: [
          { id: 'a', text: 'x₂ = x₁ − 0.5', why: '1 − 2x₁ + 2x₂ = 0 ⇒ x₂ = x₁ − 0.5.' },
          { id: 'b', text: 'x₂ = x₁ + 0.5', why: 'Sai dấu khi chuyển w₀ sang vế phải.' },
          { id: 'c', text: 'x₂ = x₁', why: 'Bỏ quên bias w₀ = 1.' },
          { id: 'd', text: 'x₂ = −x₁ − 0.5', why: 'Sai dấu của w₁ = −2.' }
        ], answer: ['a'], explanation: 'Ranh giới là Net = 0. Phía Net > 0 là x_{2} > x_{1} − 0.5.' },
        { type: 'single', stem: 'Perceptron đã học đoán gì cho P = (2, 2) và Q = (2, 1)?', options: [
          { id: 'a', text: 'P: 1; Q: −1', why: 'Net(P) = 1 − 4 + 4 = 1 > 0; Net(Q) = 1 − 4 + 2 = −1.' },
          { id: 'b', text: 'P: −1; Q: 1', why: 'Đảo dấu của Net.' },
          { id: 'c', text: 'P: 1; Q: 1', why: 'Net(Q) = 1 − 4 + 2 = −1, không dương.' },
          { id: 'd', text: 'P: −1; Q: −1', why: 'Bỏ bias thì Net(P) = 0 → −1. Có bias thì Net(P) = 1.' }
        ], answer: ['a'], explanation: 'Thay tọa độ vào Net = 1 − 2x_{1} + 2x_{2}.' }
      ],
      explanation: `**Kết quả:** w = (1, −2, 2), ranh giới 1 − 2x_{1} + 2x_{2} = 0.

**Thang điểm gợi ý (10):** mỗi vòng đúng 2 (tổng 6); nêu đúng điều kiện dừng 1; phương trình ranh giới 1.5; hai dự đoán 1.5. Ranh giới nhân với một hằng số dương cũng được chấp nhận.`, ref: 'Bài 5 tr.20–22' },

    /* ---------- nâng cao: design/ch05-nang-cao.md ---------- */
    { id: 'ch05-q28', type: 'single', level: 3, tags: ['mang-no-ron', 'ham-kich-hoat'],
      stem: '**Nâng cao.** Dữ liệu nằm trên một trục: x = 1, 2 thuộc lớp 0; x = 4, 5 thuộc lớp 1; x = 7, 8 thuộc lớp 0. Dùng step(z) = 1 khi z > 0, ngược lại 0. Tầng ẩn đã có h_{1} = step(x − 3) và h_{2} = step(x − 6). Nơ-ron ra nào phân loại đúng cả sáu điểm?',
      options: [
        { id: 'a', text: 'step(h₁ − h₂ − 0.5)', why: 'Chỉ dương khi h₁ = 1 và h₂ = 0, tức 3 < x ≤ 6.' },
        { id: 'b', text: 'step(h₁ + h₂ − 0.5)', why: 'Là phép OR: x = 7, 8 cho h = (1, 1) nên bị đoán nhầm là lớp 1.' },
        { id: 'c', text: 'step(h₁ + h₂ − 1.5)', why: 'Là phép AND: chỉ nhận x > 6, ngược với yêu cầu.' },
        { id: 'd', text: 'step(h₂ − h₁ − 0.5)', why: 'Không bao giờ dương: h₂ = 1 kéo theo h₁ = 1.' }
      ], answer: ['a'],
      explanation: `\`\`\`
x       h1  h2   h1 − h2 − 0.5   Out
1, 2    0   0        −0.5         0
4, 5    1   0         0.5         1
7, 8    1   1        −0.5         0
\`\`\`
Tầng ẩn đổi dữ liệu không tách được bằng một ngưỡng thành ba điểm (0, 0), (1, 0), (1, 1) tách được bằng một đường thẳng. Dạng đề: CMU 10-601 S25 câu 4.3, MIT 6.891 năm 2000 bài 1; dữ liệu do Claude soạn.`, ref: 'Bài 5 tr.9, 23, 65' },

    { id: 'ch05-q29', type: 'scenario', level: 4, tags: ['mang-no-ron', 'ham-kich-hoat'],
      stem: '**Nâng cao.** Mạng 2-2-1 có hai nơ-ron ẩn **tuyến tính** (f(Net) = Net). Nơ-ron ra cho 1 khi Net > 0, ngược lại −1.',
      lang: 'none',
      code: `h1 = 1 + x1 + 2·x2
h2 = 3·x1 − x2
Net = 1 + 2·h1 − h2`,
      parts: [
        { type: 'table', stem: 'Viết lại Net = w_{0} + w_{1}x_{1} + w_{2}x_{2}.', corner: '', rows: ['w_{0}', 'w_{1}', 'w_{2}'], cols: ['Giá trị'],
          mode: 'num', tol: 0, answer: { '0|0': 3, '1|0': -1, '2|0': 5 },
          explanation: 'Net = 1 + 2(1 + x_{1} + 2x_{2}) − (3x_{1} − x_{2}) = 3 − x_{1} + 5x_{2}. Quên nhân 2 với bias của h_{1} sẽ ra w_{0} = 2.' },
        { type: 'single', stem: 'Tăng tầng ẩn lên 100 nơ-ron, vẫn tuyến tính. Mạng có học được XOR không?', options: [
          { id: 'a', text: 'Không, vì với mọi trọng số mạng vẫn tương đương một perceptron', why: 'Tổng của các hàm tuyến tính là hàm tuyến tính, dù có bao nhiêu nơ-ron ẩn.' },
          { id: 'b', text: 'Có, vì định lý xấp xỉ phổ quát chỉ cần đủ nơ-ron ẩn', why: 'Định lý cần hàm kích hoạt phi tuyến ở tầng ẩn.' },
          { id: 'c', text: 'Có, nhưng phải thêm một tầng ẩn tuyến tính thứ hai', why: 'Thêm bao nhiêu tầng tuyến tính thì hợp của chúng vẫn tuyến tính.' },
          { id: 'd', text: 'Không, vì backpropagation không chạy được qua hàm tuyến tính', why: 'Kết luận đúng, lý do sai: f′ = 1, BP chạy bình thường. Vấn đề là khả năng biểu diễn.' }
        ], answer: ['a'], explanation: 'Ranh giới luôn là một đường thẳng, mà XOR không tách được bằng đường thẳng.' }
      ],
      explanation: 'Chiều sâu chỉ có ích khi giữa các tầng có hàm **phi tuyến**. Dữ liệu và câu hỏi do Claude soạn.', ref: 'Bài 5 tr.8, 23, 28, 65' },

    { id: 'ch05-q30', type: 'scenario', level: 4, tags: ['backprop', 'gradient'],
      stem: '**Nâng cao.** Mạng là một chuỗi 4 nơ-ron sigmoid (α = 1): 1 → 2 → 3 → 4, nơ-ron 4 là đầu ra. Ba trọng số nối 1 → 2, 2 → 3, 3 → 4 đều bằng w. Bias được chọn sao cho Net = 0 ở **cả bốn** nơ-ron, với mọi giá trị w đang xét. Biết δ_{4} = 0.128.',
      parts: [
        { type: 'table', stem: 'Tính δ_{3} và δ_{1}, làm tròn 3 chữ số.', corner: 'w', rows: ['1', '4', '8'], cols: ['δ_{3}', 'δ_{1}'],
          mode: 'num', tol: 0.0005, answer: { '0|0': 0.032, '0|1': 0.002, '1|0': 0.128, '1|1': 0.128, '2|0': 0.256, '2|1': 1.024 },
          explanation: `Tại Net = 0, f′ = 0.25, nên δ_{i} = 0.25 · w · δ_{i+1}. Từ δ_{4} về δ_{1} nhân ba lần.
\`\`\`math
w = 1: hệ số 0.25 → 0.032, 0.008, 0.002
w = 4: hệ số 1 → 0.128, 0.128, 0.128
w = 8: hệ số 2 → 0.256, 0.512, 1.024
\`\`\`` },
        { type: 'single', stem: 'Mạng sâu hơn, chuỗi 10 nơ-ron, w = 1. Nhận xét nào đúng khi học bằng backpropagation với cùng một η?', options: [
          { id: 'a', text: 'Trọng số ở các tầng đầu đổi chậm hơn các tầng cuối rất nhiều', why: 'Mỗi tầng δ nhân thêm tối đa 0.25; qua 9 tầng còn khoảng 0.000004 lần.' },
          { id: 'b', text: 'Trọng số ở các tầng cuối đổi chậm nhất, vì ở xa đầu vào nhất', why: 'Ngược lại: tầng cuối ở gần nguồn lỗi, δ còn lớn.' },
          { id: 'c', text: 'Mọi tầng đổi với tốc độ xấp xỉ nhau, vì cùng η và cùng w', why: 'Δw = η·δ·đầu vào, mà δ khác nhau rất nhiều giữa các tầng.' },
          { id: 'd', text: 'Các tầng đầu đổi nhanh nhất, vì δ cộng dồn qua từng tầng', why: 'δ được **nhân** qua từng tầng, và hệ số ở đây nhỏ hơn 1.' }
        ], answer: ['a'], explanation: 'f′ của sigmoid không bao giờ vượt 0.25, nên với |w| ≤ 1 thì δ giảm ít nhất 4 lần qua mỗi tầng của chuỗi.' }
      ],
      explanation: 'Hai hiện tượng này gọi là **vanishing gradient** (w = 1) và **exploding gradient** (w = 8). Tên gọi là phần mở rộng ngoài slide; phép tính chỉ dùng công thức δ ở tr.37–39. Dạng đề: MIT 6.891 năm 2000 bài 1 câu 2, CMU 10-601 S25 câu 4.5; số liệu do Claude soạn.', ref: 'Bài 5 tr.11, 37–39' },

    { id: 'ch05-q31', type: 'single', level: 4, tags: ['ham-kich-hoat', 'mang-no-ron'],
      stem: '**Nâng cao.** Mạng một tầng ẩn, nơ-ron ra tuyến tính. Với **mọi** nơ-ron ẩn, ta đổi các trọng số như mô tả dưới đây. Phép đổi nào chắc chắn giữ nguyên đầu ra của mạng với mọi x và mọi bộ trọng số ban đầu?',
      options: [
        { id: 'a', text: 'Tầng ẩn ReLU: trọng số vào và bias của nơ-ron ẩn × 4, trọng số ra của nó ÷ 4', why: 'max(0, 4·Net) = 4·max(0, Net), nên nhân 4 rồi chia 4 triệt tiêu.' },
        { id: 'b', text: 'Tầng ẩn ReLU: trọng số vào của nơ-ron ẩn × 4, giữ nguyên bias, trọng số ra ÷ 4', why: 'Net mới không còn là 4·Net, vì bias không được nhân.' },
        { id: 'c', text: 'Tầng ẩn ReLU: trọng số vào, bias và trọng số ra của nơ-ron ẩn đều × (−1)', why: 'max(0, −Net) khác −max(0, Net): phần âm và phần dương bị đổi chỗ.' },
        { id: 'd', text: 'Tầng ẩn sigmoid: trọng số vào và bias của nơ-ron ẩn × 4, trọng số ra ÷ 4', why: 'Sigmoid(4·Net) khác 4·sigmoid(Net): vế trái không bao giờ vượt 1.' }
      ], answer: ['a'],
      explanation: 'ReLU có tính chất ReLU(c·z) = c·ReLU(z) với c **> 0**. Hệ quả: hai mạng có trọng số rất khác nhau vẫn có thể là cùng một hàm, nên không so sánh mạng bằng cách nhìn từng trọng số. Dạng đề: GATE DA 2024 (hai mạng ReLU tương đương); câu này do Claude soạn.', ref: 'Bài 5 tr.11, 13, 32–33' },

    { id: 'ch05-q32', type: 'single', level: 4, tags: ['khoi-tao', 'backprop'],
      stem: '**Nâng cao.** Mạng 2-2-1 sigmoid. Hai nơ-ron ẩn được khởi tạo **giống hệt nhau**: cùng trọng số vào, cùng bias, cùng trọng số ra (đều khác 0). Huấn luyện bằng backpropagation nhiều epoch trên dữ liệu bất kỳ. Điều gì xảy ra?',
      options: [
        { id: 'a', text: 'Hai nơ-ron ẩn luôn giống nhau, mạng chỉ mạnh bằng mạng có một nơ-ron ẩn', why: 'Cùng Out, cùng δ, cùng đầu vào → cùng Δw ở mọi bước.' },
        { id: 'b', text: 'Hai nơ-ron ẩn dần khác nhau, vì các mẫu huấn luyện khác nhau', why: 'Mỗi mẫu tác động lên hai nơ-ron y như nhau, nên không tạo ra khác biệt.' },
        { id: 'c', text: 'Mọi trọng số đứng yên, vì δ của hai nơ-ron ẩn triệt tiêu nhau', why: 'δ của mỗi nơ-ron dùng để sửa trọng số của riêng nó, không cộng với nhau. Các trọng số vẫn thay đổi.' },
        { id: 'd', text: 'Hai nơ-ron ẩn khác nhau ngay sau bước đầu, vì x₁ và x₂ khác nhau', why: 'x₁, x₂ làm hai trọng số **của cùng một** nơ-ron khác nhau, không làm hai nơ-ron khác nhau.' }
      ], answer: ['a'],
      explanation: 'δ_{q} = f′(Net_{q}) · Σ w_{iq}δ_{i} giống nhau cho hai nơ-ron ở mọi bước, nên chúng bằng nhau mãi. Khởi tạo **ngẫu nhiên** phá sự đối xứng này. Slide tr.61 khuyên dùng số ngẫu nhiên nhỏ nhưng chỉ giải thích chữ “nhỏ”; phần giải thích chữ “ngẫu nhiên” ở đây là mở rộng ngoài slide. Câu do Claude soạn.', ref: 'Bài 5 tr.37, 39, 61' },

    { id: 'ch05-q33', type: 'multi', level: 4, partial: true, tags: ['ham-kich-hoat', 'backprop'],
      stem: '**Nâng cao.** Mạng có 5 nơ-ron ẩn ReLU, một nơ-ron ra tuyến tính. Tập huấn luyện có ba mẫu x = (1, 0), (0, 2), (2, 1); cả ba đều có d − Out > 0. Thực hiện **đúng một** lần cập nhật kiểu batch (gradient trung bình của ba mẫu). Những nơ-ron ẩn nào có **trọng số vào và bias không đổi** sau lần cập nhật này?',
      lang: 'none',
      code: `Nơ-ron   bias   từ x1   từ x2   trọng số ra
A        -1      -2      -1         3
B        -2.5     1       1         2
C         1       1       1         0
D         0.5     1       1        -1
E         0.5    -1       0         1`,
      options: [
        { id: 'a', text: 'A', why: 'Net = −3, −3, −6: tắt ở mọi mẫu nên δ luôn bằng 0.' },
        { id: 'b', text: 'B', why: 'Net = −1.5, −0.5, 0.5: vẫn bật ở mẫu thứ ba nên nhận gradient từ mẫu đó.' },
        { id: 'c', text: 'C', why: 'Bật ở cả ba mẫu, nhưng trọng số ra bằng 0 nên δ = f′ · 0 · δ_ra = 0.' },
        { id: 'd', text: 'D', why: 'Bật ở cả ba mẫu, trọng số ra âm: δ âm chứ không bằng 0.' },
        { id: 'e', text: 'E', why: 'Net = −0.5, 0.5, −1.5: bật ở mẫu thứ hai.' }
      ], answer: ['a', 'c'],
      explanation: `δ của nơ-ron ẩn = f′(Net) · (trọng số ra) · δ_ra. Nó bằng 0 khi nơ-ron tắt **hoặc** trọng số ra bằng 0.

Hai trường hợp khác nhau về sau. C sẽ học được: đầu ra của nó khác 0 nên trọng số ra được sửa ngay, và từ lần cập nhật kế tiếp δ khác 0. A tắt với mọi mẫu nên cả trọng số ra cũng không đổi; nếu dữ liệu không đổi, nó đứng yên mãi (“dying ReLU”, tên gọi mở rộng ngoài slide). Dạng gần: GATE DA 2025 câu 42; dữ liệu do Claude soạn.`, ref: 'Bài 5 tr.13, 37, 39' },

    { id: 'ch05-q34', type: 'single', level: 4, tags: ['perceptron'],
      stem: '**Nâng cao.** Perceptron_batch chạy từ w = 0 với η = 0.5 thì hội tụ sau 3 lần cập nhật, tại w = (1, −2, 2). Chạy lại trên cùng dữ liệu, vẫn từ w = 0, nhưng với η = 2. Kết quả?',
      options: [
        { id: 'a', text: 'Vẫn 3 lần cập nhật, dừng tại w = (4, −8, 8), cùng ranh giới', why: 'Mọi w đều gấp 4 lần, dấu của Net không đổi nên các mẫu sai ở mỗi vòng y hệt.' },
        { id: 'b', text: 'Hội tụ sau ít lần cập nhật hơn, vì mỗi bước sửa mạnh hơn', why: 'Bước dài gấp 4 nhưng w cũng dài gấp 4, nên tỉ lệ giữa chúng không đổi.' },
        { id: 'c', text: 'Có thể không hội tụ, vì η quá lớn làm w nhảy qua nghiệm', why: 'Đó là hiện tượng của gradient descent trên E trơn. Perceptron chỉ quan tâm dấu của Net.' },
        { id: 'd', text: 'Vẫn 3 lần cập nhật và dừng đúng tại w = (1, −2, 2)', why: 'Δw tỉ lệ với η nên w không thể giữ nguyên độ lớn.' }
      ], answer: ['a'],
      explanation: `Từ w = 0, sau mỗi vòng w = η · (tổng các (d − Out)x). Nhân η với 4 thì w nhân 4, Out không đổi, nên mọi vòng diễn ra giống hệt.

Slide tr.23 ghi điều kiện “η đủ nhỏ”. Với perceptron và dữ liệu tách được tuyến tính, thuật toán hội tụ với mọi η > 0; nếu w ban đầu khác 0 thì η có thể làm đổi số vòng. Điều này **không** đúng cho gradient descent trên hàm lỗi E. Dạng gần: CMU 10-601 hè 2025 câu 4.2; câu do Claude soạn.`, ref: 'Bài 5 tr.20, 22–23' },

    { id: 'ch05-q35', type: 'table', level: 4, tags: ['momentum', 'gradient'],
      stem: '**Nâng cao.** Momentum: Δw^{(t)} = −η∇E^{(t)} + αΔw^{(t−1)}, η = 0.1, α = 0.9. Sau rất nhiều bước, **độ lớn** |Δw| tiến tới giá trị nào trong hai tình huống?\nT1: gradient luôn bằng 1.9\nT2: gradient đổi dấu mỗi bước: 1.9, −1.9, 1.9, −1.9, …',
      corner: 'Tình huống', rows: ['T1', 'T2'], cols: ['|Δw| giới hạn'],
      mode: 'num', tol: 0.005, answer: { '0|0': 1.9, '1|0': 0.1 },
      explanation: `Gọi A là độ lớn khi đã ổn định. Không có momentum thì |Δw| = 0.1 · 1.9 = 0.19 ở cả hai tình huống.
\`\`\`math
T1: hai số hạng cùng dấu: A = 0.19 + 0.9A → A = 0.19 / (1 − 0.9) = 1.9
T2: Δw^{(t−1)} ngược dấu với −η∇E^{(t)}: A = 0.19 − 0.9A → A = 0.19 / (1 + 0.9) = 0.1
\`\`\`
Cùng một α, bước đi dài gấp 10 theo hướng ổn định và ngắn gần một nửa theo hướng dao động. Đó là lý do quỹ đạo ở tr.63 mượt hơn. Câu do Claude soạn.`, ref: 'Bài 5 tr.63' },

    { id: 'ch05-q36', type: 'single', level: 3, tags: ['backprop'],
      stem: '**Nâng cao.** Mạng 2-3-2-1 như slide tr.42: nơ-ron 1, 2, 3 ở tầng ẩn đầu, 4 và 5 ở tầng ẩn sau, 6 là đầu ra; w_{ab} nối từ b tới a. Ký hiệu f′_{k} = f′(Net_{k}). Biểu thức nào cho δ_{1} theo δ_{6}?',
      options: [
        { id: 'a', text: 'f′₁ · (w₄₁ · f′₄ · w₆₄ + w₅₁ · f′₅ · w₆₅) · δ₆', why: 'Lỗi về nơ-ron 1 theo hai đường, qua 4 và qua 5; mỗi đường nhân dọc, rồi cộng hai đường.' },
        { id: 'b', text: 'f′₁ · (w₄₁ · f′₄ · w₆₄) · (w₅₁ · f′₅ · w₆₅) · δ₆', why: 'Hai đường song song phải **cộng**, không nhân.' },
        { id: 'c', text: 'f′₁ · (w₄₁ · w₆₄ + w₅₁ · w₆₅) · δ₆', why: 'Thiếu f′₄ và f′₅ của tầng ở giữa.' },
        { id: 'd', text: 'f′₁ · w₄₁ · f′₄ · w₆₄ · δ₆', why: 'Chỉ tính đường qua nơ-ron 4, bỏ đường qua nơ-ron 5.' }
      ], answer: ['a'],
      explanation: `Thay δ của tầng sau vào δ của tầng trước:
\`\`\`math
δ_{4} = f′_{4} · w_{64} · δ_{6},   δ_{5} = f′_{5} · w_{65} · δ_{6}
δ_{1} = f′_{1} · (w_{41} · δ_{4} + w_{51} · δ_{5})
\`\`\`
Quy tắc: nhân dọc theo một đường, cộng qua các đường. BP tính δ_{4}, δ_{5} một lần rồi dùng lại cho cả nơ-ron 1, 2, 3. Dạng đề: CMU 10-601 S25 câu 4.2, 4.4; câu do Claude soạn.`, ref: 'Bài 5 tr.42, 49–52' },

    { id: 'ch05-q37', type: 'single', level: 4, tags: ['ham-kich-hoat', 'backprop'],
      stem: '**Nâng cao.** Một mạng một tầng ẩn sigmoid, nơ-ron ra tuyến tính, đang học tốt bằng backpropagation. Ta thay hàm kích hoạt **tầng ẩn** bằng hard-limiter (0 hoặc 1), dùng đúng đạo hàm của nó trong công thức δ, giữ nguyên tầng ra. Giả sử không có Net nào rơi đúng vào điểm nhảy. Điều gì xảy ra khi học tiếp?',
      options: [
        { id: 'a', text: 'Trọng số vào tầng ẩn đứng yên, chỉ trọng số của nơ-ron ra còn học được', why: 'f′ = 0 làm δ ẩn = 0; còn nơ-ron ra có f′ = 1 nên vẫn cập nhật bình thường.' },
        { id: 'b', text: 'Mọi trọng số đứng yên, vì đạo hàm bằng 0 chặn toàn bộ gradient', why: 'δ của nơ-ron ra tính trước và không đi qua hard-limiter, nên không bị chặn.' },
        { id: 'c', text: 'Mọi trọng số vẫn học, nhưng chậm hơn vì đầu ra tầng ẩn chỉ có hai mức', why: 'Trọng số vào tầng ẩn có gradient đúng bằng 0, không phải nhỏ.' },
        { id: 'd', text: 'Trọng số vào tầng ẩn tăng vô hạn, vì đạo hàm tại điểm nhảy là vô cùng', why: 'Đề đã loại trường hợp Net nằm đúng điểm nhảy; ở mọi chỗ khác đạo hàm bằng 0.' }
      ], answer: ['a'],
      explanation: 'Tầng ẩn trở thành một bộ đặc trưng cố định, chỉ còn nơ-ron ra học trên đó. Đây là lý do tr.25 và tr.28 yêu cầu hàm kích hoạt trơn, khả vi. So với câu về khởi tạo giống hệt nhau: ở đó trọng số vẫn đổi, chỉ là đổi giống nhau. Dạng gần: CMU 10-601 S25 câu 4.6; câu do Claude soạn.', ref: 'Bài 5 tr.9, 25, 28, 37' },

    { id: 'ch05-tl3', type: 'scenario', essay: true, level: 4, tags: ['mang-no-ron', 'ham-kich-hoat'],
      stem: '**Tự luận nâng cao.** Thiết kế mạng 2-3-1 dùng step(z) = 1 khi z > 0, ngược lại 0, cho đầu ra 1 khi và chỉ khi điểm nằm **bên trong** tam giác x_{1} > 1, x_{2} > 1, x_{1} + x_{2} < 6. Tầng ẩn đã chọn như dưới. Vẽ hình ra giấy trước khi làm.',
      lang: 'none',
      code: `h1 = step(x1 − 1)
h2 = step(x2 − 1)
h3 = step(6 − x1 − x2)`,
      parts: [
        { type: 'table', stem: 'Đầu ra tầng ẩn tại bốn điểm.', corner: 'Điểm', rows: ['P (2, 3)', 'Q (0, 2)', 'R (4, 4)', 'S (0, 7)'], cols: ['h_{1}', 'h_{2}', 'h_{3}'],
          mode: 'num', tol: 0, answer: { '0|0': 1, '0|1': 1, '0|2': 1, '1|0': 0, '1|1': 1, '1|2': 1, '2|0': 1, '2|1': 1, '2|2': 0, '3|0': 0, '3|1': 1, '3|2': 0 },
          explanation: 'P thỏa cả ba điều kiện. Q sai điều kiện thứ nhất. R có tổng 8 > 6. S sai điều kiện thứ nhất và thứ ba.' },
        { type: 'multi', partial: true, stem: 'Nơ-ron ra là step(w_{0} + h_{1} + h_{2} + h_{3}). Những giá trị w_{0} nào cho mạng đúng?', options: [
          { id: 'a', text: '−2.5', why: 'Ba nơ-ron bật cho 0.5 > 0; hai nơ-ron bật cho −0.5.' },
          { id: 'b', text: '−2', why: 'Hai nơ-ron bật cho đúng 0 → step(0) = 0; ba nơ-ron bật cho 1. Vẫn đúng.' },
          { id: 'c', text: '−3', why: 'Ba nơ-ron bật cho đúng 0 → step(0) = 0: không điểm nào được nhận.' },
          { id: 'd', text: '−1.5', why: 'Chỉ cần hai nơ-ron bật là đầu ra 1, nên Q bị nhận nhầm.' }
        ], answer: ['a', 'b'], explanation: 'Cần 3 + w_{0} > 0 và 2 + w_{0} ≤ 0, tức −3 < w_{0} ≤ −2.' },
        { type: 'single', stem: 'Giữ nguyên tầng ẩn. Nơ-ron ra nào cho mạng nhận đúng phần **không** nằm trong tam giác?', options: [
          { id: 'a', text: 'step(2.5 − h₁ − h₂ − h₃)', why: 'Bằng 1 khi có nhiều nhất hai nơ-ron bật, tức ngoài tam giác.' },
          { id: 'b', text: 'step(2.5 + h₁ + h₂ + h₃)', why: 'Luôn dương: nhận mọi điểm.' },
          { id: 'c', text: 'step(−2.5 − h₁ − h₂ − h₃)', why: 'Luôn âm: không nhận điểm nào. Phải đổi dấu cả bias.' },
          { id: 'd', text: 'step(0.5 − h₁ − h₂ − h₃)', why: 'Chỉ nhận khi cả ba tắt, bỏ sót các điểm như Q, R, S.' }
        ], answer: ['a'], explanation: 'Phủ định đầu ra bằng cách đổi dấu **mọi** trọng số kể cả bias, với w_{0} = −2.5 để Net không bao giờ bằng 0.' },
        { type: 'single', stem: 'Bộ (h_{1}, h_{2}, h_{3}) nào **không** xảy ra với bất kỳ điểm nào của mặt phẳng?', options: [
          { id: 'a', text: '(0, 0, 0)', why: 'h₁ = h₂ = 0 nghĩa là x₁ ≤ 1, x₂ ≤ 1, nên x₁ + x₂ ≤ 2 < 6 và h₃ phải bằng 1.' },
          { id: 'b', text: '(0, 0, 1)', why: 'Xảy ra tại gốc tọa độ (0, 0).' },
          { id: 'c', text: '(1, 0, 0)', why: 'Xảy ra tại (7, 0).' },
          { id: 'd', text: '(0, 1, 0)', why: 'Chính là điểm S.' }
        ], answer: ['a'], explanation: 'Ba đường thẳng chia mặt phẳng thành 7 miền, ứng với 7 trong 8 bộ giá trị.' }
      ],
      explanation: `**Ý chính:** mỗi nơ-ron ẩn là một nửa mặt phẳng, nơ-ron ra lấy AND để được miền lồi.
\`\`\`math
Out = step(h_{1} + h_{2} + h_{3} − 2.5)
\`\`\`
**Thang điểm gợi ý (10):** bảng h 3; w_{0} kèm lý do 3; mạng cho phần bù 2; tổ hợp không xảy ra 2. Mọi bộ trọng số cho cùng kết quả ở 7 miền đều được chấp nhận. Dạng đề: CMU 10-601 S25 câu 4.3, MIT 6.891 năm 2000 bài 1; dữ liệu do Claude soạn.`, ref: 'Bài 5 tr.9, 20, 65' },

    { id: 'ch05-tl4', type: 'scenario', essay: true, level: 4, tags: ['backprop', 'gradient', 'ham-kich-hoat'],
      stem: '**Tự luận nâng cao.** Mạng 1-2-1: hai nơ-ron ẩn a, b dùng ReLU, nơ-ron ra tuyến tính (f′ = 1). Thực hiện **một** lần cập nhật kiểu **batch** trên hai mẫu, η = 0.1, hàm lỗi E_{D} là **trung bình** của ½(d − Out)^{2} trên hai mẫu. Như vậy Δw = η · trung bình của (δ · đầu vào). Mọi δ tính bằng trọng số ban đầu.',
      lang: 'none',
      code: `Mẫu 1: x = 1, d = 4        Mẫu 2: x = 3, d = 2
Nơ-ron a:   bias -2, trọng số từ x là 1
Nơ-ron b:   bias  2, trọng số từ x là 0.5
Nơ-ron ra:  bias  1, trọng số từ a là 2, từ b là -1`,
      parts: [
        { type: 'table', stem: 'Lan truyền tiến và δ của từng mẫu.', corner: 'Mẫu', rows: ['1', '2'], cols: ['Out mạng', 'δ ra', 'δ của a', 'δ của b'],
          mode: 'num', tol: 0.001, answer: { '0|0': -1.5, '0|1': 5.5, '0|2': 0, '0|3': -5.5, '1|0': -0.5, '1|1': 2.5, '1|2': 5, '1|3': -2.5 },
          explanation: `\`\`\`
Mẫu 1: Net a = -1 -> 0;  Net b = 2.5 -> 2.5;  Out = 1 + 0 - 2.5 = -1.5
       δ ra = 4 + 1.5 = 5.5;  δa = 0 (tắt);  δb = -1·5.5 = -5.5
Mẫu 2: Net a = 1 -> 1;   Net b = 3.5 -> 3.5;  Out = 1 + 2 - 3.5 = -0.5
       δ ra = 2 + 0.5 = 2.5;  δa = 2·2.5 = 5;  δb = -1·2.5 = -2.5
\`\`\`` },
        { type: 'table', stem: 'Trọng số sau khi cập nhật, làm tròn 3 chữ số.', corner: 'Nơ-ron', rows: ['a', 'b', 'ra'], cols: ['Bias', 'Từ x (hoặc từ a)', 'Từ b'],
          mode: 'num', tol: 0.001, answer: { '0|0': -1.75, '0|1': 1.75, '1|0': 1.6, '1|1': -0.15, '2|0': 1.4, '2|1': 2.125, '2|2': 0.125 }, given: { '0|2': '–', '1|2': '–' },
          explanation: `\`\`\`
a:   bias  -2  + 0.1·(0 + 5)/2          = -1.75
     từ x   1  + 0.1·(0·1 + 5·3)/2      =  1.75
b:   bias   2  + 0.1·(-5.5 - 2.5)/2     =  1.6
     từ x  0.5 + 0.1·(-5.5·1 - 2.5·3)/2 = -0.15
ra:  bias   1  + 0.1·(5.5 + 2.5)/2      =  1.4
     từ a   2  + 0.1·(5.5·0 + 2.5·1)/2  =  2.125
     từ b  -1  + 0.1·(5.5·2.5 + 2.5·3.5)/2 = 0.125
\`\`\`
Quên chia 2 thì bias của a ra −1.5.` },
        { type: 'single', stem: 'Tính lại thì E_{D} tăng từ 9.125 lên 13.647 sau lần cập nhật này. Với η = 0.01, E_{D} giảm còn 6.916. Kết luận nào hợp lý nhất?', options: [
          { id: 'a', text: 'Gradient đúng hướng nhưng η = 0.1 đi quá xa trên hàm lỗi này', why: 'Cùng gradient đó, bước ngắn hơn làm E giảm.' },
          { id: 'b', text: 'Gradient đã tính sai dấu, phải trừ thay vì cộng η·δ·đầu vào', why: 'Nếu sai dấu thì bước nhỏ η = 0.01 cũng làm E tăng.' },
          { id: 'c', text: 'Nơ-ron a bị tắt ở mẫu 1 nên mạng này không thể học được', why: 'a vẫn học từ mẫu 2, và với η = 0.01 thì E đã giảm.' },
          { id: 'd', text: 'Phải đổi từ batch sang incremental thì E mới giảm được', why: 'Vẫn là batch, chỉ giảm η là E đã giảm.' }
        ], answer: ['a'], explanation: 'Gradient chỉ cho hướng giảm nhanh nhất **tại chỗ**. Đi đủ ngắn theo hướng đó thì E giảm, đi quá dài thì không có gì đảm bảo.' },
        { type: 'single', stem: 'Cùng η = 0.1, nếu cập nhật incremental (mẫu 1 rồi mẫu 2) trong một epoch thì kết quả so với batch thế nào?', options: [
          { id: 'a', text: 'Khác, vì mẫu 2 được tính bằng trọng số đã đổi sau mẫu 1', why: 'Out và mọi δ của mẫu 2 đều thay đổi, và mỗi mẫu dùng trọn η thay vì một nửa.' },
          { id: 'b', text: 'Giống hệt, vì tổng gradient của hai mẫu không phụ thuộc thứ tự', why: 'Chỉ đúng nếu cả hai gradient được tính tại **cùng** một bộ trọng số.' },
          { id: 'c', text: 'Gấp đúng hai lần bước của batch, vì batch chia cho 2 mẫu', why: 'Chỉ đúng nếu mẫu 2 không bị ảnh hưởng bởi cập nhật của mẫu 1.' }
        ], answer: ['a'], explanation: 'Incremental cho bias của a là −2.408, batch cho −1.75.' }
      ],
      explanation: `**Thang điểm gợi ý (10):** lan truyền tiến 2; δ từng mẫu 3; gradient trung bình và cập nhật 3; chẩn đoán và so sánh 2.

**Cách tự kiểm khi làm BP bằng tay hoặc bằng code:** thử lại với η rất nhỏ. E vẫn tăng thì gradient sai; E giảm thì chỉ là η lớn. Dạng gần: CMU 10-315 S20 recitation 6 (một lượt BP bằng tay); số liệu và phần chẩn đoán do Claude soạn.`, ref: 'Bài 5 tr.13, 24–27, 35–39, 62' }
  ]
});
