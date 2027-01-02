/* Bài 6 – Máy vectơ hỗ trợ (SVM). Blueprint: design/ch06.md, design/ch06-nang-cao.md · Kiểm đáp án: node web/tools/check-ch06.js
   Câu hỏi do AI soạn từ slide L6; ref ghi số trang PDF. */
DATA.add({
  id: 6, title: 'Máy vectơ hỗ trợ (SVM)',
  summary: 'Siêu phẳng và lề, KKT, support vector, bài toán đối ngẫu, lề mềm và hằng số C, kernel.',
  notes: [
    { title: '1. Siêu phẳng tách và khoảng cách',
      body: `SVM phân hai lớp, nhãn y ∈ {−1, +1}, bằng một siêu phẳng.
\`\`\`math
f(x) = ⟨w · x⟩ + b
dự đoán +1 nếu f(x) ≥ 0, ngược lại −1
khoảng cách từ x tới siêu phẳng = |f(x)| / ‖w‖,   ‖w‖ = √(w_{1}^{2} + … + w_{n}^{2})
\`\`\`
**Dấu** của f(x) cho biết phía, tức lớp. **Độ lớn** chia cho ‖w‖ cho biết xa hay gần.

**Ví dụ:** w = (3, 4), b = −10, x = (4, 2): f = 12 + 8 − 10 = 10, ‖w‖ = 5, khoảng cách 2, dự đoán +1.

Tóm tắt: f(x) chưa phải khoảng cách; phải chia cho ‖w‖.`,
      pitfalls: ['Lấy |f(x)| làm khoảng cách, quên chia ‖w‖.',
        'Slide tr.12 in ‖w‖ = √(w₁² + w₁² + … + w₁²). Đúng ra chỉ số chạy từ 1 tới n.'] },
    { title: '2. Lề và dạng chuẩn tắc',
      body: `Có vô số siêu phẳng tách được hai lớp. SVM chọn cái có **lề** (margin) lớn nhất: khoảng trống giữa hai lớp rộng nhất.

**Dạng chuẩn tắc:** nhân (w, b) với một số dương không đổi siêu phẳng, nên ta chọn tỉ lệ sao cho điểm gần nhất mỗi lớp có f = +1 và f = −1.
\`\`\`math
H_{+}: ⟨w · x⟩ + b = 1      H_{−}: ⟨w · x⟩ + b = −1
lề = d_{+} + d_{−} = 1/‖w‖ + 1/‖w‖ = 2/‖w‖
\`\`\`
**Bài toán gốc (P):** lề lớn nhất tương đương ‖w‖ nhỏ nhất.
\`\`\`math
Tối thiểu  ½ ⟨w · w⟩
với        y_{i}(⟨w · x_{i}⟩ + b) ≥ 1,  mọi i
\`\`\`
**Ví dụ:** w = (3, 4) ở dạng chuẩn tắc → lề 2/5 = 0.4.

Tóm tắt: ‖w‖ nhỏ ⇔ lề rộng.`,
      pitfalls: ['Lề là 1/‖w‖. Đó chỉ là một bên; lề là khoảng cách giữa H₊ và H₋.',
        'Dùng 2/‖w‖ khi (w, b) chưa chuẩn tắc.',
        'Slide tr.10 nói siêu phẳng lề lớn nhất có ít lỗi nhất. Nên hiểu là lý thuyết cho một **cận trên** tốt của lỗi, không đảm bảo thắng trên mọi bộ dữ liệu.'] },
    { title: '3. KKT và support vector',
      body: `Mỗi ràng buộc có một nhân tử Lagrange α_{i} ≥ 0.
\`\`\`math
L(w, b, α) = ½⟨w · w⟩ − Σ_{i} α_{i} [y_{i}(⟨w · x_{i}⟩ + b) − 1]
\`\`\`
**Điều kiện KKT** (cần và đủ, vì bài toán lồi):
\`\`\`math
w = Σ_{i} α_{i} y_{i} x_{i}
Σ_{i} α_{i} y_{i} = 0
y_{i} f(x_{i}) − 1 ≥ 0,   α_{i} ≥ 0
α_{i} (y_{i} f(x_{i}) − 1) = 0
\`\`\`
Dòng cuối nói: trong hai thừa số phải có ít nhất một số bằng 0.
• α_{i} > 0 → y_{i} f(x_{i}) = 1: điểm nằm **trên** H_{+} hoặc H_{−}, gọi là **support vector**.
• y_{i} f(x_{i}) > 1 → α_{i} = 0: điểm ở ngoài lề không góp gì vào w.

Tóm tắt: bỏ một điểm có α = 0 thì siêu phẳng không đổi.`,
      pitfalls: ['Đọc ngược: điểm nằm trên lề **có thể** có α = 0. Chỉ chiều α > 0 ⇒ trên lề là chắc chắn.',
        'Σ α_{i} y_{i} = 0 nghĩa là tổng α của hai lớp bằng nhau, không phải tổng mọi α bằng 0.'] },
    { title: '4. Bài toán đối ngẫu, từ α tới bộ phân lớp',
      body: `Thay w = Σ α_{i} y_{i} x_{i} vào L, còn lại bài toán chỉ theo α:
\`\`\`math
Tối đa  L_{D}(α) = Σ_{i} α_{i} − ½ Σ_{i,j} α_{i} α_{j} y_{i} y_{j} ⟨x_{i} · x_{j}⟩
với     Σ_{i} α_{i} y_{i} = 0,  α_{i} ≥ 0
\`\`\`
Có α rồi thì:
\`\`\`math
w* = Σ_{SV} α_{i} y_{i} x_{i}
b* = y_{k} − ⟨w* · x_{k}⟩,  với một k có α_{k} > 0
dự đoán z: dấu của Σ_{SV} α_{i} y_{i} ⟨x_{i} · z⟩ + b*
\`\`\`
**Ví dụ:** (2, 0) lớp +, (0, 0) lớp −, cả hai có α = 0.5. w = 0.5·(2, 0) = (1, 0); b = 1 − 2 = −1; biên là x_{1} = 1, lề 2.

**Kiểm nhanh:** ở nghiệm lề cứng, Σ α_{i} = ‖w‖².

Tóm tắt: đối ngẫu và dự đoán chỉ dùng dữ liệu qua **tích vô hướng**. Đây là cửa vào kernel.`,
      pitfalls: ['Quên nhãn y khi cộng: w = Σ αᵢxᵢ là sai.',
        'Nhầm dấu: b = y_k − ⟨w · x_k⟩, không phải ngược lại.',
        'Lấy cặp điểm khác lớp gần nhau nhất rồi coi là xong. Phải kiểm **mọi** ràng buộc y·f ≥ 1.'] },
    { title: '5. Lề mềm: cho phép vi phạm, có tính tiền',
      body: `Dữ liệu có nhiễu thì có thể không siêu phẳng nào thỏa mọi ràng buộc. Thêm **biến bù** ξ_{i} ≥ 0:
\`\`\`math
Tối thiểu  ½⟨w · w⟩ + C Σ_{i} ξ_{i}
với        y_{i} f(x_{i}) ≥ 1 − ξ_{i},  ξ_{i} ≥ 0
\`\`\`
Tại nghiệm, ξ_{i} = max(0, 1 − y_{i} f(x_{i})), chính là **hinge loss**.
\`\`\`
y·f ≥ 1        ξ = 0        ngoài hoặc trên lề, đúng phía
0 < y·f < 1    0 < ξ < 1    trong lề nhưng vẫn đúng phía
y·f < 0        ξ > 1        sai phía, bị phân lớp sai
\`\`\`
**Vai trò của C:**
• C lớn: vi phạm đắt, lề hẹp lại, dễ khớp cả nhiễu.
• C nhỏ: chấp nhận vi phạm để có lề rộng, quá nhỏ thì chưa khớp.

Dạng hinge với λ‖w‖² (tr.30) tương đương khi λ = 1/(2rC): **C lớn ứng với λ nhỏ**.

Tóm tắt: C là giá của vi phạm; chọn C bằng tập validation.`,
      pitfalls: ['Slide tr.28 viết “điểm nhiễu ξ > 1, còn lại ξ = 0”. Thiếu trường hợp điểm trong lề nhưng đúng phía: 0 < ξ < 1.',
        'Nghĩ C lớn thì lề rộng. Ngược lại.'] },
    { title: '6. Đọc nghiệm lề mềm từ α',
      body: `Đối ngẫu của lề mềm giống hệt lề cứng, chỉ thêm một cận trên: **0 ≤ α_{i} ≤ C**. Lý do: α_{i} + μ_{i} = C, với μ_{i} ≥ 0 là nhân tử của ràng buộc ξ_{i} ≥ 0.
\`\`\`
α = 0          y·f ≥ 1    ξ = 0    không ảnh hưởng siêu phẳng
0 < α < C      y·f = 1    ξ = 0    nằm đúng trên lề
α = C          y·f ≤ 1    ξ ≥ 0    trong lề, hoặc sai phía
\`\`\`
**Tính b:** phải chọn k có **0 < α_{k} < C**, vì chỉ khi đó chắc chắn y_{k} f(x_{k}) = 1.

**Ví dụ:** C = 1, α = 0.4 → μ = 0.6 > 0 → ξ = 0, điểm nằm trên lề.

Tóm tắt: α trong khoảng giữa → trên lề; α chạm trần C → có thể vi phạm.`,
      pitfalls: ['Lấy điểm có α lớn nhất để tính b. α = C thì y·f có thể nhỏ hơn 1, b sẽ sai.',
        'Slide tr.36 ghi α = C ⇒ ξ > 0. KKT chỉ cho ξ ≥ 0.'] },
    { title: '7. SVM phi tuyến và kernel',
      body: `Dữ liệu không tách tuyến tính được thì đưa sang không gian đặc trưng bằng φ, rồi chạy SVM tuyến tính ở đó.

**Ví dụ (tr.42):** φ(x) = (x_{1}^{2}, x_{2}^{2}, √2·x_{1}x_{2}); φ(2, 3) = (4, 9, 8.49).

**Kernel trick:** đối ngẫu và dự đoán chỉ cần ⟨φ(x) · φ(z)⟩, nên thay bằng một hàm K tính thẳng từ x và z:
\`\`\`math
K(x, z) = ⟨φ(x) · φ(z)⟩
f(z) = Σ_{SV} α_{i} y_{i} K(x_{i}, z) + b
\`\`\`
**Kernel thông dụng (viết theo slide):**
\`\`\`math
Đa thức:  K(x, z) = (⟨x · z⟩ + θ)^{d}
RBF:      K(x, z) = e^{−‖x − z‖^{2} / (2σ)}
\`\`\`
Với φ ở trên, ⟨φ(x) · φ(z)⟩ = ⟨x · z⟩². Tính vế phải chỉ cần một tích vô hướng 2 chiều.

**σ của RBF:** σ rất nhỏ thì mỗi điểm chỉ giống chính nó, dễ quá khớp; σ rất lớn thì mọi điểm giống nhau, dễ chưa khớp.

Tóm tắt: kernel cho bộ phân lớp phi tuyến mà không phải viết ra φ.`,
      pitfalls: ['Quên √2 ở thành phần tích chéo của φ.',
        'Nhiều tài liệu viết RBF với 2σ², scikit-learn dùng gamma. Theo slide thì gamma = 1/(2σ).',
        'Slide tr.47 viết tanh(…) = 1/(1 + e^…). Hai hàm này khác nhau: tanh nằm trong (−1, 1), hàm kia trong (0, 1).',
        'Không phải hàm nào của x và z cũng là kernel; điều kiện đầy đủ là định lý Mercer.'] },
    { title: '8. Dùng SVM trong thực tế',
      body: `**Thuộc tính:** SVM làm việc với số thực. Thuộc tính định danh phải đổi sang số, thường bằng one-hot; mã 1, 2, 3 tạo ra thứ tự không có thật.

**Nhiều lớp (K lớp):** ghép nhiều bài toán hai lớp.
• One-vs-the-rest: mỗi lớp so với phần còn lại, K bộ phân lớp.
• One-vs-one: mỗi cặp lớp một bộ, K(K − 1)/2 bộ.
Ví dụ 4 lớp: 4 bộ hoặc 6 bộ.

**Chọn C (và σ):** thử nhiều giá trị, lấy giá trị tốt nhất trên **validation**.

**So với KNN:** KNN giữ toàn bộ dữ liệu để dự đoán; SVM học trước một siêu phẳng, khi dự đoán chỉ cần support vector. Trường hợp xấu nhất mọi mẫu đều là support vector.

**So với Ridge:** C nhân vào phần lỗi, λ nhân vào ‖w‖², nên hai hằng số tác động ngược chiều.

Tóm tắt: hàm quyết định đơn giản, nhưng khó diễn giải khi dùng kernel.`,
      pitfalls: ['Chọn C theo accuracy huấn luyện: sẽ nghiêng về C rất lớn.',
        'Để thuộc tính lệch thang đo. SVM dựa trên khoảng cách nên cột có trị số lớn sẽ lấn át.'] }
  ],
  questions: [
    { id: 'ch06-q01', type: 'single', level: 1, tags: ['svm', 'le'],
      stem: 'Khi hai lớp tách tuyến tính được, có vô số siêu phẳng tách chúng. SVM chọn siêu phẳng nào?',
      options: [
        { id: 'a', text: 'Siêu phẳng có lề lớn nhất', why: 'Lề là khoảng cách giữa hai siêu phẳng biên H₊ và H₋.' },
        { id: 'b', text: 'Siêu phẳng đi qua trung điểm của hai trọng tâm lớp', why: 'Trọng tâm phụ thuộc mọi điểm; SVM chỉ phụ thuộc các điểm sát biên.' },
        { id: 'c', text: 'Siêu phẳng có tổng bình phương sai số nhỏ nhất', why: 'Đó là tiêu chí của hồi quy bình phương tối thiểu (Bài 3).' },
        { id: 'd', text: 'Siêu phẳng có tổng khoảng cách tới mọi điểm lớn nhất', why: 'SVM quan tâm khoảng cách tới điểm **gần nhất**, không phải tổng.' }
      ], answer: ['a'],
      explanation: 'SVM tìm siêu phẳng tách có lề lớn nhất trong mọi siêu phẳng tách được.', ref: 'Bài 6 tr.9–10, 14' },

    { id: 'ch06-q02', type: 'table', level: 2, tags: ['svm'],
      stem: 'Cho w = (3, 4), b = −5. Tính f(x) = ⟨w · x⟩ + b, khoảng cách từ điểm tới siêu phẳng f(x) = 0, và nhãn dự đoán (1 hoặc −1; quy tắc: f(x) ≥ 0 thì nhãn 1).',
      corner: 'Điểm', rows: ['A (3, 4)', 'B (1, 0)', 'C (0, 0)', 'D (−1, 2)'], cols: ['f(x)', 'Khoảng cách', 'Nhãn'],
      mode: 'num', tol: 0.01, answer: { '0|0': 20, '0|1': 4, '0|2': 1, '1|0': -2, '1|1': 0.4, '1|2': -1, '2|0': -5, '2|1': 1, '2|2': -1, '3|0': 0, '3|1': 0, '3|2': 1 },
      explanation: '‖w‖ = √(9 + 16) = 5. Khoảng cách = |f(x)| / 5, luôn không âm. D nằm đúng trên siêu phẳng: khoảng cách 0, theo quy tắc của slide thì gán nhãn 1.', ref: 'Bài 6 tr.8, 12' },

    { id: 'ch06-q03', type: 'single', level: 2, tags: ['svm', 'le'],
      stem: 'SVM lề cứng cho w = (6, 8) ở dạng chuẩn tắc (điểm gần nhất mỗi lớp có f(x) = ±1). Lề, tức khoảng cách giữa H_{+} và H_{−}, bằng bao nhiêu?',
      options: [
        { id: 'a', text: '0.2', why: '2/‖w‖ = 2/10.' },
        { id: 'b', text: '0.1', why: '1/‖w‖ chỉ là khoảng cách từ siêu phẳng tới một bên.' },
        { id: 'c', text: '0.02', why: 'Chia cho ‖w‖² = 100 thay vì ‖w‖.' },
        { id: 'd', text: '20', why: 'Nhân 2 với ‖w‖ thay vì chia.' }
      ], answer: ['a'],
      explanation: '‖w‖ = √(36 + 64) = 10, d_{+} = d_{−} = 1/10, lề = 0.2.', ref: 'Bài 6 tr.12–13' },

    { id: 'ch06-q04', type: 'multi', level: 2, partial: true, tags: ['svm', 'le'],
      stem: 'Nhân cả w và b với 5. Những thứ nào **không đổi**?',
      options: [
        { id: 'a', text: 'Tập các điểm thỏa ⟨w · x⟩ + b = 0', why: '5·0 = 0: vẫn đúng siêu phẳng cũ.' },
        { id: 'b', text: 'Nhãn dự đoán của mọi điểm', why: 'Nhân với số dương không đổi dấu của f.' },
        { id: 'c', text: 'Khoảng cách từ mỗi điểm tới siêu phẳng', why: '|5f| / (5‖w‖) = |f| / ‖w‖.' },
        { id: 'd', text: 'Giá trị f(x) của mỗi điểm', why: 'f(x) tăng gấp 5 (trừ điểm nằm trên siêu phẳng).' },
        { id: 'e', text: 'Giá trị của biểu thức 2/‖w‖', why: 'Biểu thức này giảm 5 lần dù hình không đổi. Nó chỉ bằng lề khi (w, b) chuẩn tắc.' }
      ], answer: ['a', 'b', 'c'],
      explanation: 'Một siêu phẳng có vô số cách viết (w, b). Dạng chuẩn tắc chọn cách viết có điểm gần nhất với |f| = 1, nhờ đó lề mới bằng 2/‖w‖.', ref: 'Bài 6 tr.8, 11–13' },

    { id: 'ch06-q05', type: 'table', level: 3, tags: ['svm', 'le'],
      stem: 'Siêu phẳng 2x_{1} + x_{2} − 7 = 0 tách được dữ liệu dưới đây. Viết lại nó ở **dạng chuẩn tắc**: điểm gần nhất lớp + có f = 1, điểm gần nhất lớp − có f = −1. Rồi tính khoảng cách giữa H_{+} và H_{−} của siêu phẳng này (chưa cần là lề lớn nhất). Làm tròn 2 chữ số.',
      lang: 'none',
      code: `Lớp +:  (4, 3)   (5, 5)
Lớp -:  (1, 1)   (0, 2)`,
      corner: '', rows: ['Kết quả'], cols: ['w_{1}', 'w_{2}', 'b', 'Khoảng cách H_{+} – H_{−}'],
      mode: 'num', tol: 0.01, answer: { '0|0': 0.5, '0|1': 0.25, '0|2': -1.75, '0|3': 3.58 },
      explanation: `Đặt g(x) = 2x_{1} + x_{2} − 7:
\`\`\`math
g(4, 3) = 4,  g(5, 5) = 8,  g(1, 1) = −4,  g(0, 2) = −5
\`\`\`
Điểm gần nhất hai bên có |g| = 4, nên chia cả w và b cho 4: w = (0.5, 0.25), b = −1.75. ‖w‖ = √0.3125 = 0.5590, khoảng cách 2/0.5590 = 3.58. Ra 0.89 là do dùng 2/‖w‖ với w = (2, 1) chưa chuẩn tắc.`, ref: 'Bài 6 tr.11–13' },

    { id: 'ch06-q06', type: 'single', level: 2, tags: ['svm', 'le'],
      stem: 'Vì sao bài toán “tối đa 2/‖w‖” được thay bằng “tối thiểu ½⟨w · w⟩” với cùng ràng buộc?',
      options: [
        { id: 'a', text: 'Hai bài toán có cùng nghiệm (w, b), và dạng sau là quy hoạch bậc hai lồi', why: '2/‖w‖ giảm khi ‖w‖ tăng, còn ½‖w‖² tăng theo ‖w‖, nên cực đại cái này là cực tiểu cái kia.' },
        { id: 'b', text: 'Hai bài toán có cùng giá trị tối ưu, và dạng sau không cần tính căn', why: 'Giá trị tối ưu khác nhau: với ‖w‖ = 1 là 2 và 0.5. Chỉ nghiệm trùng nhau.' },
        { id: 'c', text: 'Dạng sau bỏ được các ràng buộc yᵢ·f(xᵢ) ≥ 1 nên dễ giải hơn', why: 'Bỏ ràng buộc thì nghiệm là w = 0. Ràng buộc vẫn giữ nguyên.' },
        { id: 'd', text: 'Dạng sau dùng được khi dữ liệu không tách được, dạng trước thì không', why: 'Cùng ràng buộc nên cùng vô nghiệm khi dữ liệu không tách được; lúc đó cần lề mềm.' }
      ], answer: ['a'],
      explanation: 'Đổi hàm mục tiêu bằng một phép biến đổi đơn điệu không làm đổi nghiệm. Hệ số ½ chỉ để đạo hàm gọn: ∂/∂w (½⟨w · w⟩) = w.', ref: 'Bài 6 tr.14–15, 21' },

    { id: 'ch06-q07', type: 'order', level: 2, tags: ['svm'],
      stem: 'Sắp xếp các bước đi từ bài toán lề cứng tới bộ phân lớp, theo đường đối ngẫu của slide.',
      items: [
        { id: 'p', text: 'Viết bài toán gốc: tối thiểu ½⟨w · w⟩ với yᵢ·f(xᵢ) ≥ 1' },
        { id: 'l', text: 'Lập hàm Lagrange L(w, b, α) với αᵢ ≥ 0' },
        { id: 'g', text: 'Cho đạo hàm theo w và b bằng 0, được w = Σ αᵢyᵢxᵢ và Σ αᵢyᵢ = 0' },
        { id: 'd', text: 'Thay vào L để được hàm đối ngẫu chỉ còn α' },
        { id: 's', text: 'Tối đa hàm đối ngẫu để tìm α' },
        { id: 'w', text: 'Tính w từ các điểm có αᵢ > 0' },
        { id: 'b', text: 'Tính b từ w và một support vector' }
      ], answerOrder: ['p', 'l', 'g', 'd', 's', 'w', 'b'],
      explanation: 'w phải có trước b, vì b = y_{k} − ⟨w · x_{k}⟩. Biểu thức w = Σ αᵢyᵢxᵢ xuất hiện hai lần: lần đầu để khử w khỏi L, lần sau để tính số khi đã biết α.', ref: 'Bài 6 tr.15–24' },

    { id: 'ch06-q08', type: 'multi', level: 2, partial: true, tags: ['svm'],
      stem: 'Từ các điều kiện KKT của SVM **lề cứng**, những kết luận nào chắc chắn đúng tại nghiệm?',
      options: [
        { id: 'a', text: 'Nếu αᵢ > 0 thì xᵢ nằm trên H₊ hoặc H₋', why: 'α(y·f − 1) = 0 và α > 0 buộc y·f = 1.' },
        { id: 'b', text: 'Nếu yᵢ·f(xᵢ) > 1 thì αᵢ = 0', why: 'Thừa số y·f − 1 khác 0 nên α phải bằng 0.' },
        { id: 'c', text: 'Tổng α của lớp + bằng tổng α của lớp −', why: 'Chính là Σ αᵢyᵢ = 0.' },
        { id: 'd', text: 'Nếu xᵢ nằm trên H₊ hoặc H₋ thì αᵢ > 0', why: 'Chiều ngược không chắc: y·f − 1 = 0 thì α bằng 0 vẫn thỏa điều kiện.' },
        { id: 'e', text: 'Nếu αᵢ = 0 thì yᵢ·f(xᵢ) > 1', why: 'Chỉ suy ra được y·f ≥ 1; điểm có thể nằm đúng trên lề.' }
      ], answer: ['a', 'b', 'c'],
      explanation: 'Điều kiện bù trừ α(y·f − 1) = 0 chỉ nói ít nhất một thừa số bằng 0; cả hai cùng bằng 0 là được phép.', ref: 'Bài 6 tr.20' },

    { id: 'ch06-q09', type: 'table', level: 3, tags: ['svm', 'le'],
      stem: 'Giải bài toán đối ngẫu lề cứng được α như bảng. Tính w, b, lề, và f(z) với z = (3, 0). Làm tròn 3 chữ số nếu cần.',
      lang: 'none',
      code: `Điểm   x          y     α
A      (4, 1)     +1    0.2
B      (0, 3)     +1    0.2
D      (5, 3)     +1    0
E      (1, 0)     -1    0.4
G      (-1, -1)   -1    0`,
      corner: '', rows: ['Kết quả'], cols: ['w_{1}', 'w_{2}', 'b', 'Lề', 'f(z)'],
      mode: 'num', tol: 0.005, answer: { '0|0': 0.4, '0|1': 0.8, '0|2': -1.4, '0|3': 2.236, '0|4': -0.2 },
      explanation: `\`\`\`math
w = 0.2·(4, 1) + 0.2·(0, 3) − 0.4·(1, 0) = (0.4, 0.8)
b = y_{A} − ⟨w · A⟩ = 1 − (1.6 + 0.8) = −1.4
lề = 2/√(0.16 + 0.64) = 2.236
f(z) = 1.2 + 0 − 1.4 = −0.2 → z thuộc lớp −
\`\`\`
D và G có α = 0 nên không góp gì. Ra w = (1.2, 0.8) là do quên nhân nhãn −1 của E. Kiểm nhanh: Σα = 0.8 = ‖w‖².`, ref: 'Bài 6 tr.13, 24–25' },

    { id: 'ch06-q10', type: 'table', level: 3, tags: ['svm', 'le'],
      stem: 'Tìm siêu phẳng lề lớn nhất (dạng chuẩn tắc) cho dữ liệu sau. Gợi ý: thử cặp điểm khác lớp gần nhau nhất, rồi **kiểm lại** mọi ràng buộc y·f(x) ≥ 1.',
      lang: 'none',
      code: `Lớp +:  (4, 4)   (6, 5)   (3, 7)
Lớp -:  (1, 0)   (-2, 1)  (0, -1)`,
      corner: '', rows: ['Kết quả'], cols: ['w_{1}', 'w_{2}', 'b', 'Lề'],
      mode: 'num', tol: 0.002, answer: { '0|0': 0.24, '0|1': 0.32, '0|2': -1.24, '0|3': 5 },
      explanation: `Cặp gần nhất là (4, 4) và (1, 0), hiệu d = (3, 4), độ dài 5. Siêu phẳng vuông góc với d và đi qua trung điểm. Muốn f chênh nhau 2 giữa hai điểm thì
\`\`\`math
w = 2d / ‖d‖^{2} = 2·(3, 4)/25 = (0.24, 0.32)
b = 1 − ⟨w · (4, 4)⟩ = 1 − 2.24 = −1.24
\`\`\`
**Kiểm:** f(6, 5) = 1.80; f(3, 7) = 1.72; f(−2, 1) = −1.40; f(0, −1) = −1.56. Mọi ràng buộc đều thỏa nên đây là nghiệm, lề = 5. Nếu có ràng buộc bị vi phạm thì cặp gần nhất không phải là câu trả lời.`, ref: 'Bài 6 tr.11–15' },

    { id: 'ch06-q11', type: 'table', level: 3, tags: ['svm', 'le'],
      stem: 'Dữ liệu một chiều, SVM lề cứng. Lớp −: x = −3, 0, 1. Lớp +: x = 4, 6, 9. Ban đầu ngưỡng (điểm có f = 0) là 2.5 và lề là 3. Mỗi dòng là một thay đổi **độc lập** trên dữ liệu ban đầu; tìm ngưỡng và lề mới.',
      corner: 'Thay đổi', rows: ['Bỏ điểm 9', 'Bỏ điểm 4', 'Dời điểm 6 tới 20', 'Thêm điểm 3 lớp +'], cols: ['Ngưỡng', 'Lề'],
      mode: 'num', tol: 0, answer: { '0|0': 2.5, '0|1': 3, '1|0': 3.5, '1|1': 5, '2|0': 2.5, '2|1': 3, '3|0': 2, '3|1': 2 },
      explanation: 'Trong một chiều, support vector là điểm lớn nhất của lớp − và nhỏ nhất của lớp +. Bỏ 9 hay dời 6 không động tới support vector nên nghiệm giữ nguyên. Bỏ 4 thì cặp mới là (1, 6): ngưỡng 3.5, lề 5. Thêm 3 thì cặp mới là (1, 3): ngưỡng 2, lề 2.', ref: 'Bài 6 tr.20, 24–25' },

    { id: 'ch06-q12', type: 'scenario', level: 4, tags: ['svm', 'le'],
      stem: 'Một sinh viên tìm SVM lề cứng như sau. Kết quả **không phải** siêu phẳng lề lớn nhất.',
      lang: 'none',
      code: `Lớp +:  P(1, 2)  Q(2, 5)
Lớp -:  A(0, 0)  B(4, 0)  R(2, -2)

Bước 1.  Cặp khác lớp gần nhau nhất: P và A, khoảng cách √5
Bước 2.  w = 2(P - A)/‖P - A‖² = 2·(1, 2)/5 = (0.4, 0.8)
Bước 3.  b = 1 - ⟨w·P⟩ = 1 - 2 = -1
Bước 4.  Lề = 2/‖w‖ = 2.236, vậy đây là nghiệm`,
      parts: [
        { type: 'single', stem: 'Lỗi nằm ở đâu?', options: [
          { id: 'a', text: 'Bước 4 kết luận mà chưa kiểm ràng buộc; điểm B vi phạm', why: 'f(B) = 1.6 − 1 = 0.6 > 0: B thuộc lớp − nhưng nằm phía lớp +.' },
          { id: 'b', text: 'Bước 1 chọn sai cặp; cặp gần nhau nhất là P và B', why: 'P–B dài √13, xa hơn P–A.' },
          { id: 'c', text: 'Bước 2 thừa hệ số 2; đúng ra w = (0.2, 0.4)', why: 'Cần hệ số 2 để f(P) − f(A) = 2.' },
          { id: 'd', text: 'Bước 3 sai dấu; đúng ra b = ⟨w·P⟩ − 1 = 1', why: 'b = y − ⟨w·x⟩ là đúng công thức.' }
        ], answer: ['a'], explanation: 'Cặp gần nhất chỉ cho **ứng viên**. Ứng viên là nghiệm khi mọi điểm thỏa y·f ≥ 1.' },
        { type: 'table', stem: 'Tìm siêu phẳng lề lớn nhất đúng.', corner: '', rows: ['Kết quả'], cols: ['w_{1}', 'w_{2}', 'b', 'Lề'],
          mode: 'num', tol: 0.005, answer: { '0|0': 0, '0|1': 1, '0|2': -1, '0|3': 2 },
          explanation: 'Điểm của đoạn AB gần P nhất là (1, 0), không phải A. Khoảng cách từ P tới đó là 2, siêu phẳng là x₂ = 1.' }
      ],
      explanation: `Với w = (0, 1), b = −1: f(P) = 1, f(Q) = 4, f(A) = f(B) = −1, f(R) = −3, mọi ràng buộc đều thỏa. Support vector là P, A, B với α = 0.5, 0.375, 0.125: tổng hai lớp bằng nhau và Σ αyx = (0, 1) = w, nên KKT đủ và đây là nghiệm tối ưu.

Lề đúng (2) **nhỏ hơn** 2.236 của lời giải sai: lề lớn hơn mà vi phạm ràng buộc thì không có nghĩa.`, ref: 'Bài 6 tr.11, 14, 20–21' },

    { id: 'ch06-q13', type: 'table', level: 2, tags: ['svm', 'le-mem', 'ham-mat-mat'],
      stem: 'SVM lề mềm đã học xong. Với mỗi điểm, tính ξ = max(0, 1 − y·f(x)) và ghi mã vùng: **NG** = ngoài hoặc trên lề, đúng phía; **TR** = trong lề nhưng vẫn đúng phía; **SAI** = sai phía.',
      corner: 'Điểm (y, f(x))', rows: ['P1: y = +1, f = 1.7', 'P2: y = −1, f = −1', 'P3: y = +1, f = 0.4', 'P4: y = −1, f = 0.6', 'P5: y = +1, f = −2.5'], cols: ['ξ', 'Vùng'],
      mode: 'num', tol: 0, modes: { '0|1': 'text', '1|1': 'text', '2|1': 'text', '3|1': 'text', '4|1': 'text' },
      placeholder: { '0|1': 'NG / TR / SAI', '1|1': 'NG / TR / SAI', '2|1': 'NG / TR / SAI', '3|1': 'NG / TR / SAI', '4|1': 'NG / TR / SAI' },
      answer: { '0|0': 0, '0|1': 'NG', '1|0': 0, '1|1': 'NG', '2|0': 0.6, '2|1': 'TR', '3|0': 1.6, '3|1': 'SAI', '4|0': 3.5, '4|1': 'SAI' },
      explanation: 'P4: y·f = −0.6 nên ξ = 1.6. ξ > 1 đúng khi điểm bị phân lớp sai; 0 < ξ < 1 là điểm trong lề nhưng vẫn đúng. Slide tr.28 chỉ nêu “ξ > 1 hoặc ξ = 0”, bỏ sót trường hợp của P3.', ref: 'Bài 6 tr.28, 30' },

    { id: 'ch06-q14', type: 'table', level: 3, tags: ['svm', 'le-mem'],
      stem: 'Dữ liệu một chiều: lớp − tại 0, 1; lớp + tại 2, 5, 6. So hai bộ phân lớp bằng hàm mục tiêu lề mềm J = ½w² + C·Σξ:\n• **A:** w = 0.5, b = −1.5\n• **B:** w = 2, b = −3\nTính Σξ, tính J với C = 0.1 và C = 10. Dòng cuối ghi bộ có J nhỏ hơn (A hoặc B).',
      corner: '', rows: ['A', 'B', 'Bộ tốt hơn'], cols: ['Σξ', 'J, C = 0.1', 'J, C = 10'],
      mode: 'num', tol: 0.001, modes: { '2|1': 'text', '2|2': 'text' }, placeholder: { '2|1': 'A / B', '2|2': 'A / B' }, given: { '2|0': '–' },
      answer: { '0|0': 1.5, '0|1': 0.275, '0|2': 15.125, '1|0': 0, '1|1': 2, '1|2': 2, '2|1': 'A', '2|2': 'B' },
      explanation: `A: f(0) = −1.5, f(1) = −1, f(5) = 1, f(6) = 1.5 đều đạt; f(2) = −0.5 nên ξ = 1.5. J = 0.125 + 1.5C.
B: f(1) = −1, f(2) = 1, mọi điểm đạt. J = 2 với mọi C.

A có lề 4 và bỏ qua điểm 2; B có lề 1 và không sai điểm nào. C nhỏ nghiêng về lề rộng, C lớn nghiêng về không vi phạm. Đây chỉ là so **hai ứng viên**, chưa phải nghiệm tối ưu.`, ref: 'Bài 6 tr.29–30' },

    { id: 'ch06-q15', type: 'single', level: 2, tags: ['svm', 'le-mem'],
      stem: 'Trong SVM lề mềm, tăng hằng số C (dữ liệu giữ nguyên) có tác dụng gì?',
      options: [
        { id: 'a', text: 'Vi phạm bị phạt nặng hơn; lề không rộng thêm và thường hẹp lại', why: 'Để giảm Σξ, nghiệm chấp nhận ‖w‖ lớn hơn, tức lề hẹp hơn.' },
        { id: 'b', text: 'Vi phạm bị phạt nặng hơn; lề rộng thêm để tránh các điểm nhiễu', why: 'Vế đầu đúng, vế sau ngược: lề rộng thêm thì càng nhiều điểm lọt vào lề.' },
        { id: 'c', text: 'Vi phạm bị phạt nhẹ hơn; lề không hẹp lại và thường rộng thêm', why: 'Đây là tác dụng của việc **giảm** C.' },
        { id: 'd', text: 'Chỉ đổi độ lớn của hàm mục tiêu; siêu phẳng giữ nguyên với mọi C', why: 'C chỉ nhân vào phần lỗi, không nhân cả hàm mục tiêu, nên cân bằng giữa hai phần thay đổi.' }
      ], answer: ['a'],
      explanation: 'J = ½⟨w · w⟩ + CΣξ. C lớn → ưu tiên giảm vi phạm → dễ khớp cả nhiễu. “Thường”, vì khi nghiệm đã không còn vi phạm (dữ liệu tách được, C đủ lớn) thì tăng C nữa cũng không đổi gì.', ref: 'Bài 6 tr.29, 37' },

    { id: 'ch06-q16', type: 'table', level: 3, tags: ['svm', 'le-mem'],
      stem: 'SVM lề mềm với C = 2, nghiệm tối ưu. Từ α và y·f(x) đã cho, tính μ (nhân tử của ràng buộc ξ ≥ 0), ξ, và ô y·f(x) còn trống.',
      corner: 'Điểm', rows: ['P1: α = 0', 'P2: α = 0.7', 'P3: α = 2', 'P4: α = 2'], cols: ['y·f(x)', 'μ', 'ξ'],
      given: { '0|0': '1.9', '2|0': '0.3', '3|0': '−0.5' },
      mode: 'num', tol: 0.001, answer: { '0|1': 2, '0|2': 0, '1|0': 1, '1|1': 1.3, '1|2': 0, '2|1': 0, '2|2': 0.7, '3|1': 0, '3|2': 1.5 },
      explanation: `\`\`\`math
μ = C − α        (đạo hàm theo ξ bằng 0)
μ·ξ = 0          (μ > 0 ⇒ ξ = 0)
α·(y·f − 1 + ξ) = 0
\`\`\`
P2: μ = 1.3 > 0 nên ξ = 0; α > 0 nên y·f = 1 − 0 = 1: nằm trên lề. P3, P4: μ = 0 nên ξ được phép dương, ξ = 1 − y·f. P3 vẫn được phân lớp đúng, P4 thì sai.`, ref: 'Bài 6 tr.32–33, 36' },

    { id: 'ch06-q17', type: 'cloze', level: 2, tags: ['svm', 'le-mem'],
      stem: 'Đã có nghiệm đối ngẫu `a` của SVM **lề mềm tuyến tính**. Hoàn thành đoạn numpy dựng bộ phân lớp. `X` cỡ (r, n), `y` gồm ±1, `C` là hằng số phạt; 1e-8 là sai số số học.',
      code: `w = ({{b1}}) @ X
k = np.where({{b2}})[0][0]   # chỉ số một điểm dùng để tính b
b = {{b3}}

def predict(z):
    return 1 if {{b4}} else -1`,
      blanks: [
        { id: 'b1', choices: ['a * y', 'a', 'a + y'], answer: 'a * y' },
        { id: 'b2', choices: ['(a > 1e-8) & (a < C - 1e-8)', 'a > 1e-8', 'a >= C - 1e-8', 'a <= 1e-8'], answer: '(a > 1e-8) & (a < C - 1e-8)' },
        { id: 'b3', choices: ['y[k] - w @ X[k]', 'w @ X[k] - y[k]', '1 - w @ X[k]'], answer: 'y[k] - w @ X[k]' },
        { id: 'b4', choices: ['w @ z + b >= 0', 'w @ z + b >= 1', 'w @ z >= 0'], answer: 'w @ z + b >= 0' }
      ],
      explanation: '[1] w = Σ αᵢyᵢxᵢ. [2] Chỉ điểm có 0 < α < C chắc chắn nằm trên lề; `a > 1e-8` đủ cho lề cứng nhưng có thể lấy phải điểm vi phạm ở lề mềm. [3] `1 - w @ X[k]` chỉ đúng khi điểm k thuộc lớp +. [4] Biên quyết định là f = 0, còn f = 1 là siêu phẳng lề.', ref: 'Bài 6 tr.35, 37' },

    { id: 'ch06-q18', type: 'single', level: 2, tags: ['svm', 'le-mem'],
      stem: 'So với lề cứng, bài toán **đối ngẫu** của SVM lề mềm khác ở điểm nào?',
      options: [
        { id: 'a', text: 'Có thêm cận trên αᵢ ≤ C, còn hàm L_D và ràng buộc Σαᵢyᵢ = 0 giữ nguyên', why: 'Cận này sinh ra từ C − αᵢ − μᵢ = 0 và μᵢ ≥ 0.' },
        { id: 'b', text: 'Có thêm số hạng C·Σξᵢ trong L_D, còn các ràng buộc giữ nguyên', why: 'ξ triệt tiêu khi thay điều kiện C = α + μ; nó không có mặt trong đối ngẫu.' },
        { id: 'c', text: 'Bỏ được ràng buộc Σαᵢyᵢ = 0, vì các lớp được phép chồng lên nhau', why: 'Ràng buộc này đến từ đạo hàm theo b, lề mềm vẫn có.' },
        { id: 'd', text: 'Có thêm các biến μᵢ phải tìm cùng với αᵢ, số biến tăng gấp đôi', why: 'μᵢ = C − αᵢ nên bị khử, không còn trong bài toán.' }
      ], answer: ['a'],
      explanation: 'Slide tr.34: ξ và μ đều không xuất hiện trong đối ngẫu, khác biệt duy nhất là αᵢ ≤ C. Vì vậy một điểm nhiễu chỉ kéo được w với “lực” tối đa C.', ref: 'Bài 6 tr.23, 32, 34' },

    { id: 'ch06-q19', type: 'single', level: 3, tags: ['svm', 'le-mem'],
      stem: 'SVM lề mềm với C = 3 cho nghiệm dưới đây. Dùng công thức b = y_{k} − ⟨w · x_{k}⟩ thì chắc chắn đúng với những điểm k nào?',
      lang: 'none',
      code: `Điểm   1     2     3     4     5
y      +1    +1    +1    -1    -1
α      0     3     1.2   3     1.2`,
      options: [
        { id: 'a', text: 'Điểm 3 và 5', why: '0 < 1.2 < 3 nên ξ = 0 và y·f = 1.' },
        { id: 'b', text: 'Điểm 2 và 4', why: 'α = C: điểm có thể ở trong lề hoặc sai phía, khi đó y·f < 1.' },
        { id: 'c', text: 'Điểm 2, 3, 4 và 5', why: 'α > 0 là đủ với lề **cứng**. Lề mềm cần thêm α < C.' },
        { id: 'd', text: 'Điểm 1, 3 và 5', why: 'α = 0 chỉ cho y·f ≥ 1; điểm 1 có thể nằm xa lề.' }
      ], answer: ['a'],
      explanation: 'Công thức suy từ y_{k} f(x_{k}) = 1, chỉ được đảm bảo khi 0 < α_{k} < C. Trong tính toán thực tế người ta thường lấy trung bình b trên mọi điểm như vậy.', ref: 'Bài 6 tr.35–36' },

    { id: 'ch06-q20', type: 'table', level: 2, tags: ['svm', 'kernel'],
      stem: 'Cho φ(x) = (x_{1}^{2}, x_{2}^{2}, √2·x_{1}x_{2}), x = (1, 3), z = (2, −1). Tính, làm tròn 2 chữ số nếu cần.',
      corner: 'Đại lượng', rows: ['Thành phần thứ ba của φ(x)', 'Thành phần thứ ba của φ(z)', '⟨φ(x) · φ(z)⟩', '⟨x · z⟩²'], cols: ['Giá trị'],
      mode: 'num', tol: 0.01, tols: { '2|0': 0.02, '3|0': 0 }, answer: { '0|0': 4.243, '1|0': -2.828, '2|0': 1, '3|0': 1 },
      explanation: `\`\`\`math
φ(x) = (1, 9, 4.243),  φ(z) = (4, 1, −2.828)
⟨φ(x) · φ(z)⟩ = 4 + 9 − 12 = 1
⟨x · z⟩ = 2 − 3 = −1  →  (−1)^{2} = 1
\`\`\`
Hai cách cho cùng kết quả: K(x, z) = ⟨x · z⟩² là kernel ứng với φ này. Ra 7 là do quên √2, ra 25 là do bỏ dấu trừ.`, ref: 'Bài 6 tr.42, 46' },

    { id: 'ch06-q21', type: 'table', level: 2, tags: ['svm', 'kernel'],
      stem: 'Tính ba kernel cho x = (1, 2), z = (3, 1). RBF viết theo slide: K(x, z) = e^{−‖x − z‖^{2} / (2σ)} với σ = 5. Làm tròn 3 chữ số nếu cần.',
      corner: 'Kernel', rows: ['⟨x · z⟩²', '(⟨x · z⟩ + 1)²', 'RBF, σ = 5'], cols: ['K(x, z)'],
      mode: 'num', tol: 0.002, answer: { '0|0': 25, '1|0': 36, '2|0': 0.607 },
      explanation: '⟨x · z⟩ = 3 + 2 = 5 → 25 và 36. ‖x − z‖² = 4 + 1 = 5 → e^{−5/10} = e^{−0.5} = 0.607. Ra 0.800 là do quên bình phương khoảng cách; ra 0.905 là do dùng mẫu số 2σ² như một số tài liệu khác.', ref: 'Bài 6 tr.46–47' },

    { id: 'ch06-q22', type: 'single', level: 2, tags: ['svm', 'kernel'],
      stem: '“Kernel trick” trong SVM là gì?',
      options: [
        { id: 'a', text: 'Thay mọi ⟨φ(x) · φ(z)⟩ bằng K(x, z), nên không cần viết ra φ', why: 'Đối ngẫu và hàm dự đoán chỉ dùng φ qua tích vô hướng.' },
        { id: 'b', text: 'Tính sẵn φ(x) cho mọi mẫu rồi lưu lại, nên dự đoán nhanh hơn', why: 'Kernel trick là để **khỏi** tính φ; φ có thể có rất nhiều, thậm chí vô hạn chiều.' },
        { id: 'c', text: 'Chiếu dữ liệu xuống ít chiều hơn, nên tránh được lời nguyền số chiều', why: 'Không gian đặc trưng thường có **nhiều** chiều hơn.' },
        { id: 'd', text: 'Chọn φ sao cho hai lớp luôn tách được, nên không cần biến bù ξ', why: 'Không có đảm bảo đó; bài toán ở slide tr.43 vẫn có ξ và C.' }
      ], answer: ['a'],
      explanation: 'Tìm và tính φ tường minh thường không khả thi (tr.44). Vì L_{D} và f(z) chỉ cần ⟨φ(x) · φ(z)⟩, một hàm K tính trực tiếp từ x và z là đủ.', ref: 'Bài 6 tr.43–45' },

    { id: 'ch06-q23', type: 'table', level: 3, tags: ['svm', 'kernel', 'le'],
      stem: 'Dữ liệu một chiều: lớp − tại −1, 0, 1; lớp + tại −3, 3. Không ngưỡng nào tách được. Dùng φ(x) = (x, x^{2}) rồi chạy SVM lề cứng trong không gian đặc trưng. Tính w, b, lề (đo trong không gian đặc trưng) và f tại x = 2.',
      corner: '', rows: ['Kết quả'], cols: ['w_{1}', 'w_{2}', 'b', 'Lề', 'f(2)'],
      mode: 'num', tol: 0.005, answer: { '0|0': 0, '0|1': 0.25, '0|2': -1.25, '0|3': 8, '0|4': -0.25 },
      explanation: `Sau biến đổi: lớp − là (−1, 1), (0, 0), (1, 1); lớp + là (−3, 9), (3, 9). Hai lớp cách nhau theo trục x²: phía − cao nhất là 1, phía + thấp nhất là 9. Đường nằm ngang có H_{−}: x² = 1 và H_{+}: x² = 9.
\`\`\`math
w_{2}·9 + b = 1,  w_{2}·1 + b = −1  →  w_{2} = 0.25,  b = −1.25,  lề 8
f(2) = 0.25·4 − 1.25 = −0.25 → lớp −
\`\`\`
**Vì sao tối ưu:** đoạn nối hai điểm + và đoạn nối (−1, 1), (1, 1) cách nhau đúng 8, không siêu phẳng nào có lề lớn hơn. Quay lại một chiều, biên là x² = 5, tức |x| = 2.236: hai ngưỡng.`, ref: 'Bài 6 tr.39–43' },

    { id: 'ch06-q24', type: 'table', level: 3, tags: ['svm', 'kernel'],
      stem: 'SVM với kernel RBF có ba support vector và b = 0.1. Giá trị K(xᵢ, z) với điểm mới z đã tính sẵn. Tính f(z) và nhãn dự đoán (1 hoặc −1).',
      lang: 'none',
      code: `SV    y     α      K(xᵢ, z)
s1    +1    0.8    0.9
s2    -1    0.5    0.2
s3    -1    0.3    0.6`,
      corner: '', rows: ['z'], cols: ['f(z)', 'Nhãn'],
      mode: 'num', tol: 0.005, answer: { '0|0': 0.54, '0|1': 1 },
      explanation: 'f(z) = 0.8·0.9 − 0.5·0.2 − 0.3·0.6 + 0.1 = 0.72 − 0.10 − 0.18 + 0.1 = 0.54 → lớp +. Ra 1.10 là do quên nhãn y; ra 0.44 là do quên b. Với RBF không tính được w thành một vectơ hữu hạn chiều, nên phải dự đoán qua các support vector.', ref: 'Bài 6 tr.43, 45' },

    { id: 'ch06-q25', type: 'single', level: 3, tags: ['svm', 'le-mem'],
      stem: 'Huấn luyện SVM với năm giá trị C (số liệu giả định). Nên chọn C nào để dùng cho dữ liệu mới?',
      lang: 'none',
      code: `C        accuracy train   accuracy validation   số SV
0.01     0.78             0.77                  310
1        0.91             0.89                  142
10       0.94             0.87                  118
100      0.97             0.84                  97
1000     0.99             0.81                  85`,
      options: [
        { id: 'a', text: 'C = 1', why: 'Accuracy trên validation cao nhất.' },
        { id: 'b', text: 'C = 1000', why: 'Train cao nhất và ít SV nhất, nhưng validation chỉ 0.81: đã khớp cả nhiễu.' },
        { id: 'c', text: 'C = 0.01', why: 'Hai accuracy gần nhau nhất và lề rộng nhất, nhưng cả hai đều thấp: chưa khớp.' },
        { id: 'd', text: 'C = 10', why: 'Trung bình train và validation cao hơn C = 1, nhưng accuracy train không phải ước lượng cho dữ liệu mới.' }
      ], answer: ['a'],
      explanation: 'C được chọn theo kết quả trên tập validation. Khi C tăng, khoảng cách giữa train và validation rộng dần: dấu hiệu quá khớp.', ref: 'Bài 6 tr.29, 37' },

    { id: 'ch06-q26', type: 'multi', level: 2, partial: true, tags: ['svm'],
      stem: 'Dùng SVM để phân 5 loại hoa; có một thuộc tính định danh là Màu ∈ {Đỏ, Trắng, Vàng}. One-vs-the-rest (OVR) học một bộ cho mỗi lớp so với các lớp còn lại; one-vs-one (OVO) học một bộ cho mỗi **cặp** lớp. Phát biểu nào đúng?',
      options: [
        { id: 'a', text: 'Đổi Màu thành ba cột 0/1 là hợp lý', why: 'One-hot: ba màu cách đều nhau, không có thứ tự giả.' },
        { id: 'b', text: 'OVR cần 5 bộ phân lớp hai lớp', why: 'Mỗi lớp một bộ.' },
        { id: 'c', text: 'OVO cần 10 bộ phân lớp hai lớp', why: 'Số cặp là 5·4/2 = 10.' },
        { id: 'd', text: 'Đổi Màu thành 1, 2, 3 là đủ, vì SVM chỉ cần số thực', why: 'Cách này coi Vàng xa Đỏ gấp đôi Trắng, một thứ tự không có thật.' },
        { id: 'e', text: 'Công thức SVM ở slide nhận thẳng nhãn 1 đến 5, không cần OVR hay OVO', why: 'Ràng buộc y·f(x) ≥ 1 chỉ có nghĩa với y = ±1.' }
      ], answer: ['a', 'b', 'c'],
      explanation: 'SVM gốc nhận thuộc tính số thực và hai lớp. Nhiều lớp thì đưa về nhiều bài toán hai lớp.', ref: 'Bài 6 tr.48' },

    { id: 'ch06-q27', type: 'table', level: 3, tags: ['svm', 'le-mem', 'ridge'],
      stem: 'SVM lề mềm: tối thiểu ½‖w‖² + C·Σξᵢ. Dạng tương đương: tối thiểu (1/r)·Σξᵢ + λ‖w‖², với r là số mẫu. Suy ra quan hệ giữa λ và C rồi điền bảng với r = 50.',
      corner: '', rows: ['C = 1', 'C = 10', 'λ = 0.05'], cols: ['Giá trị tương ứng của hằng số kia'],
      mode: 'num', tol: 0.0001, tols: { '2|0': 0.001 }, answer: { '0|0': 0.01, '1|0': 0.001, '2|0': 0.2 },
      explanation: `Chia hàm thứ nhất cho rC (số dương, không đổi nghiệm):
\`\`\`math
(1/r)·Σξ_{i} + ‖w‖^{2} / (2rC)   →   λ = 1/(2rC)
\`\`\`
r = 50: C = 1 → 0.01; C = 10 → 0.001; λ = 0.05 → C = 1/(100·0.05) = 0.2.

**So với Ridge (câu hỏi tr.51):** λ của Ridge cũng nhân vào ‖w‖². C lớn giống λ **nhỏ**: ít ràng buộc độ lớn của w, dễ quá khớp. C nhỏ giống λ lớn. Slide tr.30 chỉ nói “tương đương”, không ghi công thức nối λ và C.`, ref: 'Bài 6 tr.30, 51' },

    { id: 'ch06-q28', type: 'multi', level: 3, partial: true, tags: ['svm'],
      stem: 'So sánh SVM **tuyến tính** với KNN, và xét số support vector. Phát biểu nào đúng?',
      options: [
        { id: 'a', text: 'Học xong SVM tuyến tính, chỉ cần giữ w và b để dự đoán', why: 'f(z) = ⟨w · z⟩ + b, không cần dữ liệu huấn luyện nữa.' },
        { id: 'b', text: 'KNN phải giữ tập huấn luyện để tìm láng giềng khi dự đoán', why: 'KNN không học tham số trước; việc tính dồn vào lúc dự đoán.' },
        { id: 'c', text: 'Có thể xảy ra trường hợp mọi mẫu huấn luyện đều là support vector', why: 'Đây là trường hợp xấu nhất, vd mỗi lớp một mẫu, hoặc C rất nhỏ khiến mọi điểm nằm trong lề.' },
        { id: 'd', text: 'Dữ liệu n chiều thì SVM lề mềm có nhiều nhất n + 1 support vector', why: 'Không có giới hạn này: mọi điểm vi phạm lề đều có α = C > 0.' },
        { id: 'e', text: 'KNN và SVM đều tìm một siêu phẳng, chỉ khác hàm mục tiêu', why: 'KNN không có siêu phẳng hay hàm mục tiêu; biên của nó thường gấp khúc.' }
      ], answer: ['a', 'b', 'c'],
      explanation: 'Khác biệt chính: SVM học một mô hình toàn cục trước, dự đoán nhanh; KNN hoãn mọi việc tới lúc dự đoán và chỉ dựa vào vùng lân cận. Số support vector nằm giữa 2 và r (khi có đủ hai lớp và w khác 0).', ref: 'Bài 6 tr.25, 36, 51' },

    { id: 'ch06-tl1', type: 'scenario', essay: true, level: 3, tags: ['svm', 'le'],
      stem: '**Tự luận.** Tìm SVM lề cứng cho dữ liệu dưới đây. Cho biết cả ba điểm P, A, B đều nằm trên siêu phẳng lề (f(P) = 1, f(A) = f(B) = −1). Làm trọn bài ra giấy rồi nhập các điểm kiểm tra; làm tròn 3 chữ số nếu cần.',
      lang: 'none',
      code: `Lớp +:  P(4, 2)    Q(6, 3)
Lớp -:  A(3, -1)   B(0, 2)   R(0, -1)`,
      parts: [
        { type: 'table', stem: 'Giải hệ ba phương trình để tìm w, b.', corner: '', rows: ['Kết quả'], cols: ['w_{1}', 'w_{2}', 'b'],
          mode: 'num', tol: 0.002, answer: { '0|0': 0.5, '0|1': 0.5, '0|2': -2 },
          explanation: '4w₁ + 2w₂ + b = 1; 3w₁ − w₂ + b = −1; 2w₂ + b = −1. Lấy phương trình đầu trừ phương trình cuối: 4w₁ = 2 → w₁ = 0.5. Lấy phương trình hai trừ phương trình cuối: 3w₁ = 3w₂ → w₂ = 0.5. b = −1 − 1 = −2.' },
        { type: 'table', stem: 'Dùng w = (0.5, 0.5), tìm α của ba support vector.', corner: '', rows: ['α'], cols: ['P', 'A', 'B'],
          mode: 'num', tol: 0.002, answer: { '0|0': 0.25, '0|1': 0.1667, '0|2': 0.0833 },
          explanation: `Từ w = Σ αyx và Σ αy = 0:
\`\`\`math
4α_{P} − 3α_{A} = 0.5
2α_{P} + α_{A} − 2α_{B} = 0.5
α_{P} = α_{A} + α_{B}
\`\`\`
Thế α_{P} vào phương trình hai: 3α_{A} = 0.5 → α_{A} = 1/6. Rồi α_{P} = 1/4, α_{B} = 1/12. Mọi α > 0 và hai điểm Q, R có α = 0 thỏa y·f = 2.5 > 1 → KKT đủ, đây là nghiệm.` },
        { type: 'table', stem: 'Vẫn với w = (0.5, 0.5), b = −2: tính lề và f(z) tại z = (2, 1.5).', corner: '', rows: ['Kết quả'], cols: ['Lề', 'f(z)'],
          mode: 'num', tol: 0.002, answer: { '0|0': 2.828, '0|1': -0.25 },
          explanation: 'Lề = 2/√0.5 = 2.828. f(z) = 1 + 0.75 − 2 = −0.25 → lớp −, dù z nằm trong lề.' },
        { type: 'table', stem: 'Bỏ điểm B rồi học lại. Lề mới bằng bao nhiêu?', corner: '', rows: ['Không có B'], cols: ['Lề mới'],
          mode: 'num', tol: 0.002, answer: { '0|0': 3.162 },
          explanation: 'Còn cặp gần nhất P–A: hiệu (1, 3), độ dài √10. w = 2·(1, 3)/10 = (0.2, 0.6), b = 1 − 2 = −1. Kiểm: f(Q) = 2, f(R) = −1.6, đều đạt. Lề = √10 = 3.162.' }
      ],
      explanation: `**Nhận xét:** bỏ một support vector có α > 0 làm nghiệm đổi và lề rộng ra; bỏ Q hoặc R thì không đổi gì.

**Kiểm nhanh:** Σα = 0.5 = ‖w‖².

**Thang điểm gợi ý (10):** lập và giải hệ tìm w, b 3; tìm α và nêu KKT thỏa 3; lề và dự đoán 2; bỏ B, có kiểm lại ràng buộc 2. Chấp nhận phân số, hoặc cách hình học: chiếu P lên đoạn AB được (2, 0).`, ref: 'Bài 6 tr.11–15, 20–25' },

    { id: 'ch06-tl2', type: 'scenario', essay: true, level: 3, tags: ['svm', 'le-mem'],
      stem: '**Tự luận.** Dữ liệu một chiều có hai điểm nằm lẫn sang phía lớp kia. SVM lề mềm với C = 0.5 cho α như bảng. Dựng bộ phân lớp và kiểm lại nghiệm.',
      lang: 'none',
      code: `x     0     2       5      3      6       9
y     -1    -1      -1     +1     +1      +1
α     0     0.375   0.5    0.5    0.375   0`,
      parts: [
        { type: 'table', stem: 'Tính w và b. Nhớ chọn đúng điểm để tính b.', corner: '', rows: ['Kết quả'], cols: ['w', 'b'],
          mode: 'num', tol: 0.002, answer: { '0|0': 0.5, '0|1': -2 },
          explanation: 'w = −0.375·2 − 0.5·5 + 0.5·3 + 0.375·6 = −0.75 − 2.5 + 1.5 + 2.25 = 0.5. Chọn x = 6 (0 < α < C): b = 1 − 3 = −2; x = 2 cũng cho b = −1 − 1 = −2. Lấy x = 5 (α = C) sẽ ra −3.5, sai.' },
        { type: 'table', stem: 'Dùng f(x) = 0.5x − 2. Tính ξ của hai điểm có α = C.', corner: '', rows: ['ξ'], cols: ['x = 5 (lớp −)', 'x = 3 (lớp +)'],
          mode: 'num', tol: 0.002, answer: { '0|0': 1.5, '0|1': 1.5 },
          explanation: 'f(5) = 0.5, y·f = −0.5 → ξ = 1.5. f(3) = −0.5, y·f = −0.5 → ξ = 1.5. Cả hai bị phân lớp sai.' },
        { type: 'table', stem: 'Tính giá trị hàm gốc J = ½w² + CΣξ và hàm đối ngẫu L_{D} = Σα − ½w².', corner: '', rows: ['Giá trị'], cols: ['J', 'L_{D}'],
          mode: 'num', tol: 0.002, answer: { '0|0': 1.625, '0|1': 1.625 },
          explanation: 'J = 0.125 + 0.5·3 = 1.625. Σα = 1.75, L_D = 1.75 − 0.125 = 1.625. (Dùng được ½w² vì Σᵢⱼ αᵢαⱼyᵢyⱼxᵢxⱼ = w².)' },
        { type: 'table', stem: 'Dự đoán cho z = 4.6: tính f(z) và nhãn.', corner: '', rows: ['z = 4.6'], cols: ['f(z)', 'Nhãn (1 hoặc −1)'],
          mode: 'num', tol: 0.002, answer: { '0|0': 0.3, '0|1': 1 },
          explanation: 'f(4.6) = 2.3 − 2 = 0.3 > 0 → lớp +. Ngưỡng là x = 4.' }
      ],
      explanation: `**Đọc bảng α:** 0 và 9 ngoài lề (y·f = 2 và 2.5); 2 và 6 nằm trên lề; 3 và 5 vi phạm.

J bằng L_{D}: giá trị gốc và đối ngẫu trùng nhau tại nghiệm, một cách tự kiểm rất tiện. Nếu hai số khác nhau thì có bước tính sai hoặc α chưa tối ưu.

**Thang điểm gợi ý (10):** w và b, nêu lý do chọn k 3; ξ 2; J và L_{D} 3; dự đoán 2.`, ref: 'Bài 6 tr.30, 34–37' },

    /* ---------- Nâng cao: design/ch06-nang-cao.md ---------- */
    { id: 'ch06-q29', type: 'scenario', level: 4, tags: ['svm', 'le', 'kiem-tra-cheo'],
      stem: '**Leave-one-out (LOO):** lần lượt bỏ một mẫu, học lại trên các mẫu còn lại, rồi đoán mẫu vừa bỏ; sai số LOO là tỉ lệ đoán sai.\nDữ liệu một chiều, SVM lề cứng: lớp − tại 0, 2; lớp + tại 5, 9.',
      parts: [
        { type: 'table', stem: 'Với mỗi mẫu bị bỏ, tìm ngưỡng mới và nhãn đoán cho chính mẫu đó (1 hoặc −1).', corner: 'Mẫu bị bỏ', rows: ['0 (lớp −)', '2 (lớp −)', '5 (lớp +)', '9 (lớp +)'], cols: ['Ngưỡng', 'Nhãn đoán'],
          mode: 'num', tol: 0, answer: { '0|0': 3.5, '0|1': -1, '1|0': 2.5, '1|1': -1, '2|0': 5.5, '2|1': -1, '3|0': 3.5, '3|1': 1 },
          explanation: 'Support vector là 2 và 5. Bỏ 0 hoặc 9: ngưỡng vẫn 3.5. Bỏ 2: cặp (0, 5), ngưỡng 2.5, 2 vẫn được đoán đúng. Bỏ 5: cặp (2, 9), ngưỡng 5.5, 5 bị đoán thành −.' },
        { type: 'table', stem: 'Sai số LOO của dữ liệu trên?', corner: '', rows: ['LOO'], cols: ['Sai số'], mode: 'num', tol: 0.001, answer: { '0|0': 0.25 },
          explanation: 'Sai 1 trên 4 mẫu.' },
        { type: 'single', stem: 'Một tập **khác** có 200 mẫu, SVM lề cứng dùng 14 support vector. Không học lại, kết luận được gì về sai số LOO?', options: [
          { id: 'a', text: 'Nhiều nhất 7%', why: 'Chỉ khi bỏ support vector nghiệm mới có thể đổi: tối đa 14 lần sai trên 200.' },
          { id: 'b', text: 'Đúng bằng 7%', why: 'Bỏ một support vector chưa chắc làm nó bị đoán sai, như điểm 2 ở trên.' },
          { id: 'c', text: 'Ít nhất 7%', why: 'Ngược chiều: 14/200 là cận trên.' },
          { id: 'd', text: 'Bằng 0%, vì lề cứng không sai mẫu nào', why: 'Đó là lỗi huấn luyện. LOO đoán mẫu **không** được học.' }
        ], answer: ['a'], explanation: 'Mẫu không phải support vector: bỏ đi thì nghiệm giữ nguyên, và mẫu đó vẫn ở đúng phía.' }
      ],
      explanation: 'Sai số LOO ≤ (số support vector) / (số mẫu). Ít support vector là một dấu hiệu tốt. Đây là **mở rộng ngoài slide**, suy từ ý “nghiệm chỉ phụ thuộc support vector” (tr.25). Theo dạng đề CMU 10-701 giữa kỳ 2010, dữ liệu do Claude soạn.', ref: 'Bài 6 tr.20, 25' },

    { id: 'ch06-q30', type: 'multi', level: 4, partial: true, tags: ['svm', 'kernel'],
      stem: 'Với x, z là **số thực**, hàm nào là kernel hợp lệ, tức viết được thành K(x, z) = ⟨φ(x) · φ(z)⟩ với một φ nào đó?',
      options: [
        { id: 'a', text: 'K = x·z', why: 'φ(x) = x.' },
        { id: 'b', text: 'K = (x·z + 1)²', why: 'φ(x) = (x², √2·x, 1).' },
        { id: 'c', text: 'K = 4·x²·z²', why: 'φ(x) = 2x².' },
        { id: 'd', text: 'K = x·z − 1', why: 'K(0, 0) = −1, nhưng ⟨φ(0) · φ(0)⟩ = ‖φ(0)‖² không thể âm.' },
        { id: 'e', text: 'K = −(x − z)²', why: 'K(x, x) = 0 buộc φ(x) = 0 với mọi x, khi đó K phải luôn bằng 0; nhưng K(0, 1) = −1.' }
      ], answer: ['a', 'b', 'c'],
      explanation: 'Muốn chứng minh hợp lệ: chỉ ra φ. Muốn bác bỏ: tìm mâu thuẫn với tính chất của tích vô hướng, vd K(x, x) ≥ 0 hoặc |K(x, z)|² ≤ K(x, x)·K(z, z). Hàm −(x − z)² cho thấy chỉ kiểm K(x, x) ≥ 0 là chưa đủ. Slide tr.47 ghi θ ∈ R cho kernel đa thức; hàm x·z − 1 (θ = −1, d = 1) cho thấy θ âm có thể hỏng. **Mở rộng ngoài slide:** điều kiện đầy đủ là định lý Mercer, slide chỉ nêu tên. Do Claude soạn.', ref: 'Bài 6 tr.45–47' },

    { id: 'ch06-q31', type: 'table', level: 3, tags: ['svm', 'kernel'],
      stem: 'Chỉ dùng K, không viết ra φ, hãy tính **bình phương khoảng cách** ‖φ(x) − φ(z)‖² trong không gian đặc trưng. Làm tròn 3 chữ số nếu cần.\n• **(1)** RBF K = e^{−‖x − z‖^{2} / (2σ)}, σ = 2, x = (0, 1), z = (2, 1)\n• **(2)** K = (⟨x · z⟩ + 1)², x = (1, 0), z = (0, 2)',
      corner: '', rows: ['(1) RBF', '(2) Đa thức'], cols: ['‖φ(x) − φ(z)‖²'],
      mode: 'num', tol: 0.002, tols: { '1|0': 0 }, answer: { '0|0': 1.264, '1|0': 27 },
      explanation: `Khai triển tích vô hướng:
\`\`\`math
‖φ(x) − φ(z)‖^{2} = K(x, x) + K(z, z) − 2K(x, z)
(1)  1 + 1 − 2·e^{−4/4} = 2 − 0.7358 = 1.264
(2)  (1 + 1)^{2} + (4 + 1)^{2} − 2·(0 + 1)^{2} = 4 + 25 − 2 = 27
\`\`\`
Ra 4 và 5 là tính trong không gian gốc. Với RBF, K(x, x) = 1 nên bình phương khoảng cách luôn nhỏ hơn 2, dù x và z xa đến đâu. Do Claude soạn.`, ref: 'Bài 6 tr.45, 47' },

    { id: 'ch06-q32', type: 'scenario', level: 4, tags: ['svm', 'kernel'],
      stem: 'Hai lớp nằm trong và ngoài một hình tròn, 8% nhãn bị đảo ngẫu nhiên. Học SVM lề mềm C = 1 trên 200 mẫu, đo trên 1000 mẫu validation. Kết quả chạy thật; RBF viết K = e^{−‖x − z‖^{2} / (2σ)}.',
      lang: 'none',
      code: `Mô hình   Kernel            số SV    train    validation
M1        RBF, σ = 0.001    200      1.000    0.618
M2        RBF, σ = 1        80       0.910    0.865
M3        RBF, σ = 100      133      0.675    0.614
M4        tuyến tính        134      0.675    0.614`,
      parts: [
        { type: 'table', stem: 'Chẩn đoán từng mô hình: **QK** = quá khớp, **VD** = vừa đủ, **CK** = chưa khớp.', corner: '', rows: ['M1', 'M2', 'M3', 'M4'], cols: ['Mã'],
          mode: 'text', placeholder: { '0|0': 'QK / VD / CK', '1|0': 'QK / VD / CK', '2|0': 'QK / VD / CK', '3|0': 'QK / VD / CK' }, answer: { '0|0': 'QK', '1|0': 'VD', '2|0': 'CK', '3|0': 'CK' },
          explanation: 'M1: train hoàn hảo, validation kém. M3, M4: kém ở cả hai tập. M2: 0.91 gần mức tốt nhất có thể, vì khoảng 8% nhãn là nhiễu.' },
        { type: 'single', stem: 'Phải giữ kernel RBF và C = 1. Thay đổi nào nhắm đúng nguyên nhân làm M1 kém?', options: [
          { id: 'a', text: 'Tăng σ, để các điểm lân cận ảnh hưởng lẫn nhau', why: 'σ = 0.001 khiến K gần 0 với mọi cặp khác nhau; mô hình chỉ nhớ từng điểm.' },
          { id: 'b', text: 'Giảm σ thêm, để biên bám sát dữ liệu hơn nữa', why: 'Biên đã bám sát từng điểm; giảm nữa càng quá khớp.' },
          { id: 'c', text: 'Giữ nguyên σ và thêm support vector cho mô hình', why: 'Cả 200 mẫu đã là support vector, và số này là kết quả chứ không phải thứ đặt được.' },
          { id: 'd', text: 'Giữ nguyên M1, vì accuracy huấn luyện đã đạt 100%', why: 'Mục tiêu là dữ liệu mới; validation chỉ 0.618.' }
        ], answer: ['a'], explanation: 'σ là “tầm với” của mỗi support vector. Tầm với quá ngắn → nhớ từng điểm; quá dài → gần như mọi điểm giống nhau.' }
      ],
      explanation: 'M3 cho thấy σ quá lớn cũng hỏng: K gần 1 với mọi cặp, bộ phân lớp gần như chỉ đoán lớp đông hơn. M4 hỏng vì biên thật là đường tròn. Số support vector **không** xếp thứ tự được độ tốt một mình: phải nhìn validation. Theo dạng đề CMU 10-701 giữa kỳ 2015; số liệu Claude chạy bằng scikit-learn 1.7.2 với `gamma = 1/(2σ)`.', ref: 'Bài 6 tr.37, 47' },

    { id: 'ch06-q33', type: 'scenario', level: 4, tags: ['svm', 'le', 'tien-xu-ly'],
      stem: 'SVM lề cứng học từ hai mẫu: (0, 0) lớp −, (1, 2) lớp +. Xét điểm mới z = (0, 2). Sau đó đổi đơn vị cột x_{1}: **nhân x_{1} của mọi điểm với 10**, rồi học lại.',
      parts: [
        { type: 'table', stem: 'Tính f(z) trước và sau khi đổi đơn vị (làm tròn 3 chữ số).', corner: '', rows: ['Trước', 'Sau'], cols: ['f(z)'],
          mode: 'num', tol: 0.002, answer: { '0|0': 0.6, '1|0': -0.923 },
          explanation: `Hai điểm khác lớp: w = 2d/‖d‖², b = −1 vì điểm − là gốc tọa độ.
\`\`\`math
Trước: d = (1, 2),  w = (0.4, 0.8),        f(0, 2) = 1.6 − 1 = 0.6
Sau:   d = (10, 2), w = (20, 4)/104,       f(0, 2) = 8/104 − 1 = −0.923
\`\`\`` },
        { type: 'single', stem: 'Kết luận và cách xử lý nào hợp lý?', options: [
          { id: 'a', text: 'Dự đoán phụ thuộc đơn vị đo; nên chuẩn hóa bằng thống kê của tập huấn luyện', why: 'Lề đo bằng khoảng cách Euclid, cột có trị số lớn chiếm phần lớn khoảng cách.' },
          { id: 'b', text: 'Dự đoán không phụ thuộc đơn vị đo; hai kết quả khác nhau là do làm tròn', why: 'f đổi dấu, từ 0.6 thành −0.923; không phải sai số làm tròn.' },
          { id: 'c', text: 'Dự đoán phụ thuộc đơn vị đo; nên tăng C để bù phần lệch thang', why: 'C chỉ điều khiển mức phạt vi phạm; ở đây không có vi phạm nào.' },
          { id: 'd', text: 'Dự đoán phụ thuộc đơn vị đo; nên bỏ cột có trị số lớn nhất', why: 'Trị số lớn do đơn vị, không nói cột đó vô ích.' }
        ], answer: ['a'], explanation: 'Khác với cây quyết định: phép thử theo ngưỡng của cây không đổi khi nhân một cột với số dương.' }
      ],
      explanation: 'z đổi từ lớp + sang lớp − dù dữ liệu không đổi về bản chất. Slide không nói thẳng về chuẩn hóa; đây là hệ quả của việc lề là khoảng cách Euclid. Do Claude soạn.', ref: 'Bài 6 tr.12, 14' },

    { id: 'ch06-q34', type: 'table', level: 3, tags: ['svm', 'le-mem'],
      stem: 'Slide tr.29 viết phần phạt là C·Σξᵢᵏ. Hai bộ phân lớp có cùng ‖w‖ và cùng C, với các biến bù trên 4 mẫu:\n• **A:** ξ = (2, 0, 0, 0)\n• **B:** ξ = (0.6, 0.6, 0.6, 0.6)\nTính tổng phạt với k = 1 và k = 2. Dòng cuối ghi bộ có mục tiêu nhỏ hơn (A hoặc B).',
      corner: '', rows: ['A', 'B', 'Bộ được chọn'], cols: ['Σξ (k = 1)', 'Σξ² (k = 2)'],
      mode: 'num', tol: 0.001, modes: { '2|0': 'text', '2|1': 'text' }, placeholder: { '2|0': 'A / B', '2|1': 'A / B' },
      answer: { '0|0': 2, '0|1': 4, '1|0': 2.4, '1|1': 1.44, '2|0': 'A', '2|1': 'B' },
      explanation: 'k = 1: 2 < 2.4 → A. k = 2: 1.44 < 4 → B. Bình phương phạt rất nặng vi phạm lớn và nhẹ tay với vi phạm nhỏ hơn 1, nên k = 2 nhạy với điểm ngoại lai hơn. Để ý: A phân lớp sai một mẫu (ξ > 1), B không sai mẫu nào nhưng cả bốn đều lọt vào lề. Theo dạng “L2 SVM” của CMU 10-701 giữa kỳ 2010, số liệu do Claude soạn.', ref: 'Bài 6 tr.29' },

    { id: 'ch06-q35', type: 'table', level: 3, tags: ['svm', 'le-mem'],
      stem: 'Dữ liệu một chiều: lớp − tại 0, 1; lớp + tại 3, 4. Với C rất nhỏ, cả bốn điểm đều có α = C. Tính w và lề 2/|w| cho hai giá trị C, làm tròn 3 chữ số.',
      corner: '', rows: ['C = 0.05', 'C = 0.025'], cols: ['w', 'Lề'],
      mode: 'num', tol: 0.002, answer: { '0|0': 0.3, '0|1': 6.667, '1|0': 0.15, '1|1': 13.333 },
      explanation: `\`\`\`math
w = Σ α_{i} y_{i} x_{i} = C·(3 + 4 − 0 − 1) = 6C
C = 0.05  → w = 0.30,  lề 6.667
C = 0.025 → w = 0.15,  lề 13.333
\`\`\`
Dữ liệu này tách được, lề cứng cho w = 1 và lề 2. C quá nhỏ thì nghiệm bỏ qua ràng buộc để lấy lề rất rộng: lề trùm cả bốn điểm, và C giảm một nửa thì lề gấp đôi.

**Vì sao không hỏi b?** Không có điểm nào 0 < α < C nên cách tính b ở tr.35 không dùng được, và ở đây nhiều giá trị b cùng tối ưu. Do Claude soạn.`, ref: 'Bài 6 tr.32, 35–36' },

    { id: 'ch06-q36', type: 'multi', level: 4, partial: true, tags: ['svm', 'kiem-tra-cheo', 'tien-xu-ly'],
      stem: 'Một nhóm phân loại 3 giống hoa bằng SVM kernel RBF. Những bước nào **sai về phương pháp**?',
      lang: 'none',
      code: `B1. Chuẩn hóa mọi cột số bằng trung bình và độ lệch chuẩn của toàn bộ
    1000 mẫu, rồi mới chia 800 mẫu huấn luyện và 200 mẫu kiểm tra.
B2. Mã hóa thuộc tính Màu: Đỏ = 1, Trắng = 2, Vàng = 3.
B3. Học 3 bộ SVM hai lớp, mỗi bộ cho một cặp giống hoa.
B4. Tách 200 mẫu từ 800 mẫu huấn luyện làm validation, chọn C tốt nhất
    trên đó.
B5. Giữ C, thử 10 giá trị σ trên 200 mẫu kiểm tra, báo cáo accuracy
    cao nhất.`,
      fixedOrder: true,
      options: [
        { id: 'a', text: 'B1', why: 'Thống kê có dùng mẫu kiểm tra: rò rỉ dữ liệu. Phải tính từ tập huấn luyện rồi áp dụng cho tập kiểm tra.' },
        { id: 'b', text: 'B2', why: 'Tạo thứ tự và khoảng cách giả giữa các màu; nên dùng one-hot.' },
        { id: 'c', text: 'B3', why: 'Đây là one-vs-one, 3 lớp có đúng 3 cặp. Hợp lệ.' },
        { id: 'd', text: 'B4', why: 'Chọn siêu tham số trên validation tách từ tập huấn luyện là đúng.' },
        { id: 'e', text: 'B5', why: 'Tập kiểm tra bị dùng để chọn σ, nên accuracy báo cáo bị lạc quan.' }
      ], answer: ['a', 'b', 'e'],
      explanation: 'Tập kiểm tra chỉ dùng **một lần**, sau khi đã chốt mọi thứ. Cách sửa: chia dữ liệu trước, chuẩn hóa theo phần huấn luyện, one-hot cho Màu, chọn cả C lẫn σ trên validation. Do Claude soạn.', ref: 'Bài 6 tr.37, 48' },

    { id: 'ch06-q37', type: 'multi', level: 4, partial: true, tags: ['svm', 'le'],
      stem: 'SVM lề cứng đã học xong, dạng chuẩn tắc f(x) = x_{1} − 2x_{2} + 1. Bạn **không còn** dữ liệu huấn luyện. Thêm **một** mẫu mới rồi học lại trên toàn bộ dữ liệu; trường hợp nào siêu phẳng chắc chắn phải thay đổi?',
      options: [
        { id: 'a', text: 'Thêm (2, 1.25), lớp +', why: 'f = 0.5: đúng phía nhưng lọt vào lề, vi phạm y·f ≥ 1.' },
        { id: 'b', text: 'Thêm (−1, 0), lớp −', why: 'f = 0: nằm ngay trên siêu phẳng, vi phạm y·f ≥ 1.' },
        { id: 'c', text: 'Thêm (3, 1), lớp +', why: 'f = 2: ngoài lề. Nghiệm cũ với α mới = 0 vẫn thỏa KKT.' },
        { id: 'd', text: 'Thêm (2, 1), lớp +', why: 'f = 1: đúng trên H₊, không vi phạm. Nghiệm cũ vẫn tối ưu dù điểm này chạm lề.' },
        { id: 'e', text: 'Thêm (0, 2), lớp −', why: 'f = −3, y·f = 3: xa ngoài lề, đúng phía.' }
      ], answer: ['a', 'b'],
      explanation: `Gán α = 0 cho mẫu mới. Nếu y·f ≥ 1 thì mọi điều kiện KKT vẫn thỏa, mà KKT là điều kiện **đủ** (tr.21), nên nghiệm cũ vẫn tối ưu. Nếu y·f < 1 thì nghiệm cũ vi phạm ràng buộc, buộc phải đổi.

Tiêu chí là y·f < 1, không phải “bị phân lớp sai”: điểm (2, 1.25) được phân đúng mà vẫn làm đổi siêu phẳng. Theo ý “thử xóa hoặc thêm điểm” trong tài liệu SVM của MIT; dữ liệu do Claude soạn.`, ref: 'Bài 6 tr.20–21' },

    { id: 'ch06-tl3', type: 'scenario', essay: true, level: 4, tags: ['svm', 'le-mem'],
      stem: '**Tự luận nâng cao.** Dữ liệu một chiều, 6 mẫu. Lớp −: x = 0, 2, 2 (hai mẫu cùng giá trị 2). Lớp +: x = 3, 8, 9. Điểm 3 nằm lạc lõng, có thể là nhiễu. Khảo sát nghiệm của SVM lề mềm theo C.',
      parts: [
        { type: 'table', stem: 'Trước hết giải **lề cứng**.', corner: '', rows: ['Lề cứng'], cols: ['w', 'b', 'Lề'],
          mode: 'num', tol: 0.002, answer: { '0|0': 2, '0|1': -5, '0|2': 1 },
          explanation: 'Support vector là 2 và 3: 2w + b = −1, 3w + b = 1 → w = 2, b = −5, lề 1. Chỉ một điểm 3 đã ép lề từ 6 xuống 1.' },
        { type: 'single', stem: 'Giờ dùng lề mềm. Cho biết với 1/3 ≤ C ≤ 2, tại nghiệm có f(2) = −1 và chỉ điểm 3 vi phạm. Viết hàm mục tiêu theo w rồi tìm w tối ưu.', options: [
          { id: 'a', text: 'J = ½w² + C(2 − w), nên w = C', why: 'f(3) = f(2) + w = w − 1, ξ = 1 − (w − 1) = 2 − w. J′ = w − C = 0.' },
          { id: 'b', text: 'J = ½w² + C(1 − w), nên w = C', why: 'Tình cờ ra cùng w, nhưng ξ sai: quên f(3) = w − 1, không phải w.' },
          { id: 'c', text: 'J = ½w² + C(2 − w), nên w = 2C', why: 'Đạo hàm của ½w² là w, không phải w/2.' },
          { id: 'd', text: 'J = ½w² + C·w, nên w = 0', why: 'ξ giảm khi w tăng, không phải tăng.' }
        ], answer: ['a'], explanation: 'Trong đoạn này w tăng đúng bằng C: giá vi phạm càng cao, lề 2/C càng hẹp.' },
        { type: 'table', stem: 'Dùng w = C và f(2) = −1. Tính ngưỡng (x có f = 0) và ξ của điểm 3, làm tròn 3 chữ số.', corner: '', rows: ['C = 0.5', 'C = 1.5'], cols: ['Ngưỡng', 'ξ của điểm 3'],
          mode: 'num', tol: 0.002, answer: { '0|0': 4, '0|1': 1.5, '1|0': 2.667, '1|1': 0.5 },
          explanation: 'Ngưỡng = 2 + 1/w: 4 và 2.667. ξ = 2 − w: 1.5 (điểm 3 bị phân lớp sai) và 0.5 (trong lề nhưng đúng phía).' },
        { type: 'table', stem: 'Nhãn của điểm mới x = 3.5 (1 hoặc −1) với từng C?', corner: '', rows: ['C = 0.5', 'C = 1.5'], cols: ['Nhãn'],
          mode: 'num', tol: 0, answer: { '0|0': -1, '1|0': 1 },
          explanation: '3.5 < 4 → lớp −; 3.5 > 2.667 → lớp +.' },
        { type: 'table', stem: 'Từ giá trị C nào trở lên thì nghiệm lề mềm trùng lề cứng?', corner: '', rows: ['Mốc'], cols: ['C'],
          mode: 'num', tol: 0.002, answer: { '0|0': 2 },
          explanation: 'w = C đạt w = 2 của lề cứng khi C = 2; khi đó ξ = 0, tăng C nữa không đổi gì.' }
      ],
      explanation: `**Đối chiếu bằng α:** điểm 3 có α = C, hai điểm 2 có tổng α = C, nên w = 3C − 2C = C, khớp với cách đạo hàm. Mỗi điểm 2 lấy α = C/2, nằm giữa 0 và C, nên b xác định duy nhất từ f(2) = −1.

**Ý nghĩa:** không có C “đúng” tuyệt đối. Nếu điểm 3 là nhiễu thì C nhỏ hợp lý hơn; nếu là mẫu thật thì C lớn hợp lý hơn. Validation quyết định.

**Thang điểm gợi ý (10):** lề cứng 2; lập J và tìm w = C 3; ngưỡng và ξ với hai C 3; dự đoán và mốc C = 2 2. Chấp nhận lời giải qua α. Do Claude soạn.`, ref: 'Bài 6 tr.28–30, 36–37' },

    { id: 'ch06-tl4', type: 'scenario', essay: true, level: 4, tags: ['svm', 'kernel'],
      stem: '**Tự luận nâng cao.** Bốn điểm kiểu XOR dưới đây không tách tuyến tính được. Giải SVM lề cứng với kernel K(x, z) = ⟨x · z⟩². Do đối xứng, lấy nghiệm có bốn α bằng nhau và bằng a.',
      lang: 'none',
      code: `Lớp +:  P1(2, 1)    P2(-2, -1)
Lớp -:  N1(2, -1)   N2(-2, 1)`,
      parts: [
        { type: 'table', stem: 'Tính các giá trị kernel.', corner: '', rows: ['K'], cols: ['K(P1, P1)', 'K(P1, P2)', 'K(P1, N1)'],
          mode: 'num', tol: 0, answer: { '0|0': 25, '0|1': 25, '0|2': 9 },
          explanation: '⟨P1·P1⟩ = 5, ⟨P1·P2⟩ = −5, ⟨P1·N1⟩ = 4 − 1 = 3; bình phương được 25, 25, 9. K(P1, N2) cũng bằng 9.' },
        { type: 'single', stem: 'Hàm đối ngẫu theo a là gì?', options: [
          { id: 'a', text: 'L_D = 4a − 64a²', why: 'Mỗi hàng góp 25 + 25 − 9 − 9 = 32; bốn hàng là 128; nhân ½.' },
          { id: 'b', text: 'L_D = 4a − 128a²', why: 'Quên hệ số ½.' },
          { id: 'c', text: 'L_D = 4a − 136a²', why: 'Quên dấu yᵢyⱼ: cộng 9 thay vì trừ, ra 4·68/2 = 136.' },
          { id: 'd', text: 'L_D = 4a − 14a²', why: 'Bỏ các cặp i = j: 4·(25 − 18)/2 = 14. Tổng phải gồm cả i = j.' }
        ], answer: ['a'], explanation: 'Tổng Σᵢⱼ có 16 số hạng. Ràng buộc Σαy = 2a − 2a = 0 tự thỏa.' },
        { type: 'table', stem: 'Từ L_{D} = 4a − 64a²: tìm a tối ưu, rồi tính b và f(z) tại z = (3, −2). Nhập a dạng phân số hoặc 4 chữ số thập phân.', corner: '', rows: ['Kết quả'], cols: ['a', 'b', 'f(z)'],
          mode: 'num', tol: 0.002, tols: { '0|0': 0.0001 }, answer: { '0|0': 0.03125, '0|1': 0, '0|2': -3 },
          explanation: `\`\`\`math
4 − 128a = 0 → a = 1/32
Σ αyK(·, z) = (1/32)·[2(2z_{1} + z_{2})^{2} − 2(2z_{1} − z_{2})^{2}] = z_{1}z_{2}/2
b = 1 − (2·1)/2 = 0        (dùng P1)
f(3, −2) = −3 → lớp −
\`\`\`` },
        { type: 'table', stem: 'Tính lề trong không gian đặc trưng, làm tròn 3 chữ số. Gợi ý: ở nghiệm lề cứng, ‖w‖² = Σα.', corner: '', rows: ['Lề'], cols: ['Giá trị'],
          mode: 'num', tol: 0.002, answer: { '0|0': 5.657 },
          explanation: '‖w‖² = 4/32 = 1/8 → lề = 2/√(1/8) = 4√2 = 5.657.' }
      ],
      explanation: `**Kết quả:** f(x) = x_{1}x_{2}/2, biên là hai trục tọa độ. Bộ phân lớp tuyến tính trong không gian đặc trưng thành phi tuyến ở không gian gốc.

**Đối chiếu bằng φ:** φ(x) = (x_{1}^{2}, x_{2}^{2}, √2·x_{1}x_{2}) cho w = (0, 0, √2/4), ‖w‖² = 1/8, khớp. Vì φ(x) = φ(−x), P1 và P2 trùng nhau trong không gian đặc trưng, nên α không duy nhất; w, b thì duy nhất.

**Thang điểm gợi ý (10):** giá trị kernel 2; lập L_{D} và tìm a 4; f và b 3; lề 1. Chấp nhận cách làm qua φ. Do Claude soạn, cùng ý với dạng “tìm φ và biên trong không gian đặc trưng” của CMU 10-701 giữa kỳ 2008.`, ref: 'Bài 6 tr.42–46' }
  ]
});
