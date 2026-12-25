/* Bài 13 – Chính quy hóa. Blueprint: design/ch13.md (q01–q21, tl1, tl2) và design/ch13-nang-cao.md (q22–q31, tl3, tl4)
   Kiểm đáp án: node web/tools/check-ch13.js. Câu hỏi do AI soạn từ slide L13; ref ghi số trang PDF. */
DATA.add({
  id: 13, title: 'Chính quy hóa (Regularization)',
  summary: 'Overfitting, phân rã bias–variance, phạt L1/L2, Ridge, Lasso, góc nhìn MAP, dạng ràng buộc và cách chọn λ.',
  notes: [
    { title: '1. Độ phức tạp và overfitting',
      body: `Với cùng tập huấn luyện D, hàm càng phức tạp càng dễ khớp D. Thậm chí có **nhiều** hàm khớp D hoàn toàn, nhưng chúng có thể đoán rất tệ trên dữ liệu mới.

**Đọc hai đường lỗi (tr.4, 7):**
• Lỗi huấn luyện và lỗi trên dữ liệu mới **cùng cao**: mô hình quá đơn giản (underfitting).
• Lỗi huấn luyện rất thấp, lỗi trên dữ liệu mới **cao hơn hẳn**: mô hình quá phức tạp (overfitting).

**Ví dụ (tr.4):** khi độ phức tạp là 9, lỗi huấn luyện bằng 0 còn lỗi kiểm tra vọt lên khoảng 0.9.

Tóm tắt: nhìn **khoảng cách** giữa hai đường, đừng chỉ nhìn lỗi huấn luyện.`,
      pitfalls: ['Lấy lỗi huấn luyện bằng 0 làm bằng chứng mô hình tốt.'] },
    { title: '2. Phân rã bias–variance',
      body: `Đổi tập huấn luyện D thì phương pháp học cho hàm f̂ khác. Vì vậy lỗi tại x được lấy kỳ vọng theo D và theo nhiễu ε, với y = y*(x) + ε, ε ~ N(0, σ^{2}).
\`\`\`math
err(x) = σ^{2} + Bias^{2} + Variance
Bias = y*(x) − E_{D}[f̂(x; D)]
Variance = E_{D}[(f̂(x; D) − E_{D}[f̂(x; D)])^{2}]
\`\`\`
• **Bias:** dự đoán **trung bình** lệch sự thật bao xa.
• **Variance:** từng dự đoán dao động quanh trung bình đó bao nhiêu.
• **σ^{2}:** nhiễu, không phương pháp nào giảm được.

**Ví dụ:** y*(x) = 5, σ^{2} = 1, bốn tập D cho dự đoán 3, 4, 4, 5. Trung bình 4 → Bias^{2} = 1; Variance = (1 + 0 + 0 + 1)/4 = 0.5; err = 2.5.

**Đánh đổi:** tăng độ phức tạp thì bias có xu hướng giảm, variance có xu hướng tăng.`,
      pitfalls: ['Cộng bias mà quên bình phương.', 'Quên σ²: đó là phần lỗi còn lại ngay cả khi bias và variance đều bằng 0.',
        'Hình k-NN ở slide tr.7 ghi “Bias”, nhưng đường đó khớp với bias **bình phương**.'] },
    { title: '3. Nguyên lý: phạt độ phức tạp',
      body: `Trong số các hàm khớp tốt dữ liệu, ta ưu tiên hàm **đơn giản hơn**. Cách làm là cộng thêm một khoản phạt vào hàm mục tiêu.
\`\`\`math
w* = arg min_{w} L(f(x, w), D) + λ · g(w),   λ > 0
\`\`\`
• **L:** lỗi thực nghiệm, đo mức khớp với D.
• **g(w) ≥ 0:** đo độ phức tạp của w.
• **λ:** hằng số phạt, quyết định bên nào nặng hơn.

λ gần 0 thì gần như không phạt, dễ overfitting. λ rất lớn thì chỉ lo làm g(w) nhỏ, dễ underfitting.

**Ví dụ:** w_{A} có L = 10, g = 8; w_{B} có L = 14, g = 2. Với λ = 0.5: 14 so với 15, chọn A. Với λ = 1: 18 so với 16, chọn B.`,
      pitfalls: ['Nghĩ λ càng lớn càng an toàn. Slide tr.10: λ không nên quá lớn hoặc quá bé.'] },
    { title: '4. Các chuẩn hay dùng làm g(w)',
      body: `\`\`\`math
‖w‖_{0} = số phần tử khác 0
‖w‖_{1} = Σ |w_{i}|
‖w‖_{2}^{2} = Σ w_{i}^{2}
‖w‖_{p} = (|w_{1}|^{p} + … + |w_{n}|^{p})^{1/p}
\`\`\`
**Ví dụ:** w = (1, −2, 0, 2): ‖w‖_{0} = 3, ‖w‖_{1} = 5, ‖w‖_{2}^{2} = 9, ‖w‖_{2} = 3.

**Hình dạng trong 2 chiều:** ‖w‖_{1} ≤ 1 là hình **thoi** có góc nằm trên trục; ‖w‖_{2} ≤ 1 là hình **tròn**. Hình thoi nằm gọn trong hình tròn.`,
      pitfalls: ['Cộng wᵢ có dấu khi tính L1.', 'Slide tr.11 để tên “L2-norm” cạnh công thức của **bình phương** chuẩn L2. Ridge phạt bình phương.',
        'L0 gọi là chuẩn theo thói quen; nó không thỏa định nghĩa chuẩn trong toán.'] },
    { title: '5. Ridge, Lasso và SVM',
      body: `\`\`\`math
Ridge: min RSS(w) + λ‖w‖_{2}^{2}
Lasso: min RSS(w) + λ‖w‖_{1}
SVM lề mềm: min ½⟨w·w⟩ + C · Σ ξ_{i}
\`\`\`
**Ridge** làm hệ số **co lại** về gần 0 nhưng thường không đúng bằng 0. Với một biến, không có w_{0}, cho đạo hàm bằng 0:
\`\`\`math
−2Σ x(y − wx) + 2λw = 0  →  w = Sxy / (Sxx + λ),   Sxx = Σx^{2}, Sxy = Σxy
\`\`\`
Ví dụ Sxx = 4, Sxy = 8: λ = 0 cho w = 2; λ = 4 cho w = 1.

**Lasso** thường đưa một số hệ số về **đúng 0** (nghiệm thưa), nên vừa co vừa chọn thuộc tính.

**SVM:** ½⟨w·w⟩ là số hạng phạt, Σξ_{i} là lỗi huấn luyện. C đứng cạnh **lỗi**, nên C lớn nghĩa là phạt độ phức tạp **ít** hơn.

**Khi λ tăng trong Ridge (tr.21):** cả vector w tiến về 0, nhưng từng hệ số riêng có thể tăng tạm thời hoặc đổi dấu.`,
      pitfalls: ['Nói Ridge chọn được thuộc tính. Muốn hệ số đúng bằng 0 thì cần L1.', 'Coi C của SVM giống λ. Hai tham số ngược chiều.',
        'Phạt cả w₀ khi đầu ra có trung bình lớn: mọi dự đoán bị kéo về 0 (Bài 3 tr.19 khuyên bỏ w₀ khỏi số hạng phạt).'] },
    { title: '6. Chính quy hóa không cần số hạng phạt',
      body: `• **Dropout:** mỗi vòng huấn luyện, bỏ ngẫu nhiên một phần mô hình và chỉ cập nhật phần còn lại.
• **Batch normalization:** chuẩn hóa đầu vào của mỗi nơ-ron; huấn luyện dễ và hội tụ nhanh hơn.
• **Tăng cường dữ liệu (data augmentation):** thêm vào tập huấn luyện các bản biến đổi của mẫu cũ (thêm nhiễu, dịch, xoay, cắt).
• **Dừng sớm (early stopping):** ngừng huấn luyện trước khi mô hình học quá mức.

Tóm tắt: dropout đụng vào **mô hình**, tăng cường đụng vào **dữ liệu**, dừng sớm đụng vào **thời gian** huấn luyện.`,
      pitfalls: ['Dropout bỏ một phần của **mô hình** trong từng vòng, không xóa mẫu hay thuộc tính khỏi dữ liệu mãi mãi.'] },
    { title: '7. Góc nhìn MAP: phạt là tiên nghiệm',
      body: `Nếu L là **âm** log-likelihood và tiên nghiệm p(w) ∝ exp(−λ·g(w)) thì
\`\`\`math
arg min L + λg(w) = arg max log Pr(D|w) + log Pr(w) = arg max log Pr(w|D)
\`\`\`
Nghĩa là nghiệm chính quy hóa chính là nghiệm **MAP**.

• Tiên nghiệm **Gauss** N(0, σ^{2}) → phạt **L2** (Ridge), λ = σ^{−2}.
• Tiên nghiệm **Laplace** với tham số b → phạt **L1** (Lasso), λ = b^{−1}.

**Ví dụ:** σ = 0.5 → λ = 1/0.25 = 4. Tiên nghiệm càng hẹp quanh 0 thì phạt càng nặng.

**Điều kiện (tr.17):** nhiễu của y có phương sai 1 và hàm mục tiêu là
\`\`\`math
½ Σ (y − w^{T}x)^{2} + (1 / 2σ^{2}) w^{T}w
\`\`\``,
      pitfalls: ['Viết λ = σ²: tiên nghiệm rộng (σ lớn) nghĩa là ít ràng buộc, tức λ **nhỏ**.',
        'λ = b⁻¹ đúng với mục tiêu ½RSS + λ‖w‖₁. Nếu viết RSS + λ‖w‖₁ như tr.13 thì λ = 2/b, vì phải nhân cả hai vế với 2.',
        'Slide tr.16 ghi “Likelihood” dưới L; đúng ra L là âm log-likelihood.',
        'Slide tr.17 viết y = wᵀx; cần thêm nhiễu N(0, 1) thì hàm mục tiêu mới đúng.'] },
    { title: '8. Dạng ràng buộc và cách chọn λ',
      body: `Bài toán có phạt tương đương với bài toán giới hạn vùng tìm kiếm (tr.20):
\`\`\`math
min L(f(x, w), D)  sao cho  g(w) ≤ s
\`\`\`
λ tăng thì s tương ứng **không tăng**: vùng tìm kiếm hẹp lại. Giá trị s phụ thuộc cả λ và dữ liệu.

**Chọn λ:** thử nhiều giá trị (thường cách nhau theo lũy thừa của 10), chọn giá trị có lỗi **validation** nhỏ nhất, rồi mới đo một lần trên tập kiểm tra.

**Ví dụ (tr.22):** RMSE là 0.74 với λ = 0.1, 1, 10, rồi tăng 0.84, 1.08, 1.16 với λ = 100, 1000, 10000.

**Lợi ích (tr.24):** tránh overfitting, giới hạn vùng tìm kiếm, giảm ảnh hưởng của nhiễu, L1 hợp với dữ liệu vốn thưa. **Hạn chế:** tốn thời gian chọn λ, có thể khó thiết kế thuật toán hiệu quả.

**Hiện tượng hiện đại (tr.23):** mô hình rất giàu tham số khớp hoàn toàn dữ liệu mà vẫn đoán tốt; qua ngưỡng nội suy, lỗi kiểm tra có thể giảm trở lại.`,
      pitfalls: ['Chọn λ bằng lỗi huấn luyện: luôn ra λ nhỏ nhất.', 'Chọn λ bằng tập kiểm tra rồi báo lỗi trên chính tập đó: kết quả lạc quan.',
        'Bảng tr.22 không cho thấy λ quá nhỏ làm kết quả xấu đi; nó chỉ cho thấy phía λ lớn.'] },
    { title: '9. Nâng cao: Ridge và Lasso khác nhau ở đâu',
      body: `Phần này suy ra từ các công thức của slide; công thức ngưỡng là **mở rộng ngoài slide**.

**Khi A^{T}A = I**, đặt z = A^{T}y (chính là nghiệm OLS). Mỗi hệ số tính riêng:
\`\`\`math
Ridge: w_{i} = z_{i} / (1 + λ)
Lasso: w_{i} = dấu(z_{i}) · max(|z_{i}| − λ/2, 0)
\`\`\`
Ridge **chia** cho cùng một số nên không ra 0. Lasso **trừ** cùng một lượng nên hệ số nhỏ bị cắt hẳn.

**Ví dụ:** z = (3, −0.2), λ = 1: Ridge (1.5, −0.1); Lasso (2.5, 0).

**Bias và variance của Ridge một biến** với y = ωx + N(0, 1):
\`\`\`math
E[w] = ω · Sxx / (Sxx + λ),   Var(w) = Sxx / (Sxx + λ)^{2}
\`\`\`
λ tăng: bias tăng, variance giảm. Có lợi hay không tùy bên nào thay đổi nhiều hơn.

**Đổi đơn vị:** Ridge và Lasso không bất biến khi nhân một thuộc tính với hằng số, nên thường chuẩn hóa thuộc tính trước.`,
      pitfalls: ['Lấy ngưỡng của Lasso là λ. Với mục tiêu RSS + λ‖w‖₁, đạo hàm của RSS có hệ số 2 nên ngưỡng là λ/2.',
        'Khẳng định Ridge luôn tốt hơn OLS: khi hệ số thật lớn và λ quá mạnh, bias có thể lấn át.'] }
  ],
  questions: [
    { id: 'ch13-q01', type: 'single', level: 1, tags: ['chinh-quy-hoa', 'ham-mat-mat'],
      stem: 'Trong bài toán min L(f(x, w), D) + λ·g(w), ba thành phần L, g(w) và λ lần lượt có vai trò gì?',
      options: [
        { id: 'a', text: 'Mức khớp với D; độ phức tạp của w; mức đánh đổi giữa hai bên', why: 'Đúng như slide tr.10: L đo mức khớp, g đo độ phức tạp, λ là hằng số phạt.' },
        { id: 'b', text: 'Độ phức tạp của w; mức khớp với D; mức đánh đổi giữa hai bên', why: 'Đảo L và g: g chỉ phụ thuộc w, không nhìn dữ liệu D.' },
        { id: 'c', text: 'Mức khớp với D; độ phức tạp của w; tốc độ học của thuật toán', why: 'λ nằm trong hàm mục tiêu nên làm đổi nghiệm tối ưu; tốc độ học chỉ là cách đi tới nghiệm.' },
        { id: 'd', text: 'Mức khớp với D; lỗi trên tập kiểm tra; mức đánh đổi giữa hai bên', why: 'g(w) tính từ w, không cần tập kiểm tra.' }
      ], answer: ['a'],
      explanation: 'Số hạng λ·g(w) cho phép đánh đổi lỗi trên tập học với khả năng tổng quát hóa. λ càng lớn thì g(w) của nghiệm càng nhỏ hoặc giữ nguyên.', ref: 'Bài 13 tr.9–10' },

    { id: 'ch13-q02', type: 'multi', level: 2, partial: true, tags: ['overfitting'],
      stem: 'Cho một tập huấn luyện D cố định. Những phát biểu nào **đúng**?',
      options: [
        { id: 'a', text: 'Có thể có nhiều hàm khác nhau cùng đạt lỗi 0 trên D', why: 'Slide tr.4: có nhiều hàm khớp D hoàn toàn.' },
        { id: 'b', text: 'Hàm càng phức tạp thì càng có khả năng khớp D tốt hơn', why: 'Đây là ý đầu tiên của tr.4.' },
        { id: 'c', text: 'Hàm có lỗi 0 trên D vẫn có thể đoán kém trên dữ liệu mới', why: 'Đó chính là overfitting.' },
        { id: 'd', text: 'Trong hai hàm, hàm có lỗi trên D nhỏ hơn thì tổng quát tốt hơn', why: 'Đồ thị tr.4: độ phức tạp 9 có lỗi huấn luyện 0 nhưng lỗi kiểm tra cao nhất.' },
        { id: 'e', text: 'Tăng độ phức tạp thì lỗi kiểm tra luôn tăng', why: 'Trên đồ thị tr.4, lỗi kiểm tra giảm từ mức 0 tới 3 rồi mới tăng vọt ở cuối.' }
      ], answer: ['a', 'b', 'c'],
      explanation: 'Lỗi huấn luyện chỉ cho biết mức khớp với D. Muốn biết khả năng tổng quát phải nhìn lỗi trên dữ liệu không dùng để học.', ref: 'Bài 13 tr.4' },

    { id: 'ch13-q03', type: 'cloze', level: 2, tags: ['bias-variance'],
      stem: 'Hoàn thành công thức phân rã lỗi của phương pháp học tại điểm x. Ký hiệu `E_D[·]` là trung bình trên các tập huấn luyện D.',
      code: `err(x)   = {{b1}} + Bias² + Variance
Bias     = y*(x) − {{b2}}
Variance = E_D[ ( f̂(x; D) − {{b3}} )² ]

Tăng độ phức tạp của mô hình (quan điểm cổ điển):
  Bias có xu hướng     {{b4}}
  Variance có xu hướng {{b5}}`,
      blanks: [
        { id: 'b1', choices: ['σ²', 'λ', 'RSS'], answer: 'σ²' },
        { id: 'b2', choices: ['E_D[f̂(x; D)]', 'f̂(x; D)', 'y(x)'], answer: 'E_D[f̂(x; D)]' },
        { id: 'b3', choices: ['E_D[f̂(x; D)]', 'y*(x)', 'y(x)'], answer: 'E_D[f̂(x; D)]' },
        { id: 'b4', choices: ['giảm', 'tăng', 'giữ nguyên'], answer: 'giảm' },
        { id: 'b5', choices: ['tăng', 'giảm', 'giữ nguyên'], answer: 'tăng' }
      ],
      explanation: 'Bias so **trung bình** dự đoán với sự thật; variance so từng dự đoán với chính trung bình đó, không dính tới sự thật. σ² là phương sai của nhiễu, không phương pháp nào giảm được.', ref: 'Bài 13 tr.6–7' },

    { id: 'ch13-q04', type: 'table', level: 3, tags: ['bias-variance'],
      stem: 'Tại điểm x, giá trị thật là y*(x) = 10 và nhiễu có phương sai σ^{2} = 1. Có đúng **bốn** tập huấn luyện có thể xảy ra, xác suất **bằng nhau**. Ba phương pháp A, B, C cho dự đoán tại x như bên dưới. Tính Bias^{2}, Variance và err(x), viết chính xác tới 2 chữ số thập phân.',
      lang: 'none',
      code: `        D1   D2   D3   D4
A        7    8    8    9
B        6   14    8   12
C        9   10   11   12`,
      corner: 'Phương pháp', rows: ['A', 'B', 'C'], cols: ['Bias^{2}', 'Variance', 'err(x)'],
      mode: 'num', tol: 0.01, answer: { '0|0': 4, '0|1': 0.5, '0|2': 5.5, '1|0': 0, '1|1': 10, '1|2': 11, '2|0': 0.25, '2|1': 1.25, '2|2': 2.5 },
      explanation: `\`\`\`math
A: trung bình 8 → Bias^{2} = (10 − 8)^{2} = 4; Variance = (1 + 0 + 0 + 1)/4 = 0.5; err = 1 + 4 + 0.5 = 5.5
B: trung bình 10 → Bias^{2} = 0; Variance = (16 + 16 + 4 + 4)/4 = 10; err = 11
C: trung bình 10.5 → Bias^{2} = 0.25; Variance = (2.25 + 0.25 + 0.25 + 2.25)/4 = 1.25; err = 2.5
\`\`\`
B không lệch nhưng có lỗi lớn nhất vì dao động mạnh; A ổn định nhưng lệch. C chấp nhận một chút bias để variance thấp. Vì kỳ vọng lấy trên đủ bốn khả năng nên chia 4, không chia 3.`, ref: 'Bài 13 tr.5–6' },

    { id: 'ch13-q05', type: 'single', level: 3, tags: ['overfitting', 'bias-variance'],
      stem: 'Hồi quy đa thức với ba bậc khác nhau trên cùng dữ liệu, không chính quy hóa. Lỗi nhiễu không tránh được ước chừng 0.12. Chẩn đoán và cách xử lý nào hợp lý?',
      lang: 'none',
      code: `Bậc   Lỗi huấn luyện   Lỗi validation
1     0.41             0.43
4     0.14             0.17
12    0.02             0.39`,
      options: [
        { id: 'a', text: 'Bậc 1 có bias cao, nên tăng độ phức tạp; bậc 12 có variance cao, nên thêm phạt với λ > 0', why: 'Bậc 1: hai lỗi cùng cao. Bậc 12: lỗi huấn luyện thấp hơn cả mức nhiễu, khoảng cách với validation lớn.' },
        { id: 'b', text: 'Bậc 1 có variance cao, nên thêm phạt với λ > 0; bậc 12 có bias cao, nên tăng độ phức tạp', why: 'Đảo hai khái niệm. Mô hình khớp dữ liệu quá sát là dấu hiệu variance cao.' },
        { id: 'c', text: 'Cả bậc 1 và bậc 12 đều có variance cao vì validation cao như nhau, nên thêm phạt cho cả hai', why: 'Phải nhìn cả lỗi huấn luyện. Bậc 1 vốn đã không khớp nổi D; phạt thêm chỉ làm nó tệ hơn.' },
        { id: 'd', text: 'Bậc 12 tốt nhất vì khớp dữ liệu sát nhất; hai bậc còn lại đều có bias cao cần xử lý', why: 'Lỗi huấn luyện 0.02 đạt được nhờ học cả nhiễu.' }
      ], answer: ['a'],
      explanation: 'Hai lỗi cùng cao là underfitting (bias cao). Lỗi huấn luyện thấp mà validation cao là overfitting (variance cao). Phạt độ phức tạp chỉ nhắm vào trường hợp thứ hai.', ref: 'Bài 13 tr.6–8, 10' },

    { id: 'ch13-q06', type: 'table', level: 2, tags: ['chinh-quy-hoa'],
      stem: 'Cho w = (2, −4, 0, 4). Tính các đại lượng sau.',
      corner: 'Đại lượng', rows: ['‖w‖_{0}', '‖w‖_{1}', '‖w‖_{2}^{2}', '‖w‖_{2}'], cols: ['Giá trị'],
      mode: 'num', tol: 0.01, answer: { '0|0': 3, '1|0': 10, '2|0': 36, '3|0': 6 },
      explanation: 'L0 đếm phần tử **khác** 0: 3. L1 cộng trị tuyệt đối: 2 + 4 + 0 + 4 = 10 (cộng có dấu ra 2 là sai). Bình phương L2: 4 + 16 + 0 + 16 = 36, lấy căn được ‖w‖₂ = 6.', ref: 'Bài 13 tr.11' },

    { id: 'ch13-q07', type: 'multi', level: 2, partial: true, tags: ['chinh-quy-hoa', 'lasso', 'ridge'],
      stem: 'Điểm (w_{1}, w_{2}) nào nằm trong hình tròn ‖w‖_{2} ≤ 1 nhưng **ngoài** hình thoi ‖w‖_{1} ≤ 1?',
      options: [
        { id: 'a', text: '(0.6, 0.6)', why: 'L1 = 1.2 > 1; bình phương L2 = 0.72 ≤ 1.' },
        { id: 'b', text: '(−0.8, 0.5)', why: 'L1 = 1.3 > 1; bình phương L2 = 0.89 ≤ 1.' },
        { id: 'c', text: '(0.5, 0.5)', why: 'L1 = 1 nên nằm trên cạnh hình thoi, vẫn thuộc cả hai vùng.' },
        { id: 'd', text: '(1, 0)', why: 'Đây là góc của hình thoi, cũng nằm trên đường tròn: thuộc cả hai vùng.' },
        { id: 'e', text: '(0.8, 0.7)', why: 'Bình phương L2 = 1.13 > 1 nên nằm ngoài cả hình tròn.' }
      ], answer: ['a', 'b'],
      explanation: 'Hình thoi L1 nằm gọn trong hình tròn L2 cùng bán kính và chạm nó tại bốn góc trên trục. Phần chênh lệch là các điểm có nhiều tọa độ cùng khác 0.', ref: 'Bài 13 tr.11' },

    { id: 'ch13-q08', type: 'table', level: 3, tags: ['chinh-quy-hoa', 'ridge'],
      stem: 'Chỉ xét ba ứng viên dưới đây. Hàm mục tiêu là J(w) = RSS(w) + λ·‖w‖_{2}^{2}, mọi thành phần của w đều bị phạt. Điền J khi λ = 1 và λ = 10, rồi ghi ứng viên được chọn (A, B hoặc C) cho từng λ.',
      lang: 'none',
      code: `Ứng viên   w          RSS
A          (4, -3)    10
B          (2, -1)    18
C          (0, 0)     60`,
      corner: '', rows: ['J của A', 'J của B', 'J của C', 'Chọn'], cols: ['λ = 0', 'λ = 1', 'λ = 10'],
      mode: 'num', tol: 0.01, given: { '0|0': '10', '1|0': '18', '2|0': '60' },
      modes: { '3|0': 'text', '3|1': 'text', '3|2': 'text' },
      answer: { '0|1': 35, '1|1': 23, '2|1': 60, '0|2': 260, '1|2': 68, '2|2': 60, '3|0': 'A', '3|1': 'B', '3|2': 'C' },
      explanation: `Bình phương L2 của A, B, C là 25, 5, 0.
\`\`\`math
λ = 1: 10 + 25 = 35;  18 + 5 = 23;  60 → chọn B
λ = 10: 10 + 250 = 260;  18 + 50 = 68;  60 → chọn C
\`\`\`
λ = 0 chỉ nhìn mức khớp nên chọn A. λ quá lớn thì chọn luôn w = 0 dù khớp rất kém. Đây là hình ảnh thu nhỏ của việc đi từ overfitting tới underfitting.`, ref: 'Bài 13 tr.8, 10, 12' },

    { id: 'ch13-q09', type: 'multi', level: 2, partial: true, tags: ['ridge', 'chon-lambda'],
      stem: 'Slide vẽ đường đi của từng hệ số Ridge khi λ tăng từ 0 tới hơn 10. Ở đó S1 bắt đầu dưới −500, S2 bắt đầu gần 500 rồi xuống dưới 0, và cuối cùng mọi đường tụ về 0. Những phát biểu nào **đúng** khi λ tăng?',
      options: [
        { id: 'a', text: 'RSS trên tập huấn luyện không giảm', why: 'Càng phạt nặng thì nghiệm càng xa điểm tối ưu của riêng RSS.' },
        { id: 'b', text: 'Độ dài ‖w‖₂ của cả vector không tăng', why: 'λ lớn hơn khiến nghiệm có g(w) nhỏ hơn hoặc bằng.' },
        { id: 'c', text: 'Một hệ số riêng lẻ có thể đổi dấu', why: 'S2 đi từ dương sang âm trước khi về 0.' },
        { id: 'd', text: 'Trị tuyệt đối của mọi hệ số đều giảm liên tục', why: 'S2 đi qua 0 rồi lớn dần ở phía âm: trị tuyệt đối của nó giảm rồi lại tăng.' },
        { id: 'e', text: 'Khi λ đủ lớn (hữu hạn), mọi hệ số đúng bằng 0', why: 'Ridge chỉ tiến dần về 0. Đưa về đúng 0 ở λ hữu hạn là tính chất của Lasso.' }
      ], answer: ['a', 'b', 'c'],
      explanation: 'Tính đơn điệu áp dụng cho **cả vector** (độ dài) và cho RSS, không áp dụng cho từng hệ số. Khi các thuộc tính tương quan với nhau, hệ số này nhỏ đi có thể khiến hệ số khác phải bù.', ref: 'Bài 13 tr.12, 21' },

    { id: 'ch13-q10', type: 'table', level: 3, tags: ['ridge'],
      stem: 'Hồi quy Ridge một biến, **không có w_{0}**: ŷ = w·x, cực tiểu RSS(w) + λ·w^{2}. Dữ liệu gồm ba điểm (x, y): (1, 3), (1, 1), (2, 4). Tính nghiệm w và RSS trên tập huấn luyện (không kể phần phạt) cho từng λ, viết tới 2 chữ số thập phân.',
      corner: 'λ', rows: ['0', '6', '18'], cols: ['w', 'RSS'],
      mode: 'num', tol: 0.01, answer: { '0|0': 2, '0|1': 2, '1|0': 1, '1|1': 8, '2|0': 0.5, '2|1': 15.5 },
      explanation: `Đạo hàm bằng 0: −2Σx(y − wx) + 2λw = 0, suy ra w = Sxy/(Sxx + λ).
\`\`\`math
Sxx = 1 + 1 + 4 = 6;  Sxy = 3 + 1 + 8 = 12
λ = 0: w = 12/6 = 2;    RSS = 1 + 1 + 0 = 2
λ = 6: w = 12/12 = 1;   RSS = 4 + 0 + 4 = 8
λ = 18: w = 12/24 = 0.5; RSS = 6.25 + 0.25 + 9 = 15.5
\`\`\`
λ tăng thì w co lại và lỗi huấn luyện tăng. Ra 1.33 ở λ = 6 là do quên hệ số 2 khi lấy đạo hàm của λw².`, ref: 'Bài 13 tr.12' },

    { id: 'ch13-q11', type: 'single', level: 3, tags: ['ridge', 'lasso', 'ols'],
      stem: 'OLS, Ridge và Lasso (mỗi phương pháp phạt dùng một λ > 0 riêng) được học trên **cùng một** tập dữ liệu 4 thuộc tính, không có w_{0}. Hệ số làm tròn 2 chữ số; `0` nghĩa là đúng bằng 0. P, Q, R lần lượt là phương pháp nào?',
      lang: 'none',
      code: `      w1      w2      w3      w4     RSS huấn luyện
P    1.78   -0.58   -0.10    0.16    24.41
Q    3.05   -1.19   -0.02    0.37     3.28
R    2.28   -0.37    0       0       16.79`,
      options: [
        { id: 'a', text: 'P là Ridge, Q là OLS, R là Lasso', why: 'Q có RSS nhỏ nhất, R có hệ số đúng 0, P co lại nhưng không có hệ số nào bằng 0.' },
        { id: 'b', text: 'P là Lasso, Q là OLS, R là Ridge', why: 'R có hai hệ số đúng bằng 0: đó là dấu hiệu của L1, không phải L2.' },
        { id: 'c', text: 'P là OLS, Q là Ridge, R là Lasso', why: 'OLS cực tiểu RSS huấn luyện nên không mô hình tuyến tính nào có RSS nhỏ hơn nó; P có 24.41.' },
        { id: 'd', text: 'P là Ridge, Q là Lasso, R là OLS', why: 'R có RSS lớn hơn Q nên không thể là OLS.' }
      ], answer: ['a'],
      explanation: 'Hai dấu hiệu đủ để phân biệt: OLS có RSS huấn luyện nhỏ nhất; Lasso thường có hệ số đúng 0. Để ý w3 của Ridge (−0.10) còn lớn hơn của OLS (−0.02) về trị tuyệt đối: co cả vector không có nghĩa là co từng hệ số.', ref: 'Bài 13 tr.12–13, 24' },

    { id: 'ch13-q12', type: 'single', level: 2, tags: ['chinh-quy-hoa', 'le'],
      stem: 'SVM lề mềm cực tiểu ½⟨w·w⟩ + C·Σξ_{i}. Nhìn theo khung L + λ·g(w), phát biểu nào đúng?',
      options: [
        { id: 'a', text: '½⟨w·w⟩ là số hạng phạt; tăng C tương ứng với giảm λ', why: 'Chia cả hàm mục tiêu cho C: Σξ + (1/2C)·⟨w·w⟩, nên λ tỉ lệ nghịch với C.' },
        { id: 'b', text: '½⟨w·w⟩ là số hạng phạt; tăng C tương ứng với tăng λ', why: 'C nhân vào lỗi huấn luyện chứ không nhân vào số hạng phạt, nên chiều bị ngược.' },
        { id: 'c', text: 'C·Σξ là số hạng phạt; tăng C tương ứng với tăng λ', why: 'Slide tr.14: Σξ đo **lỗi huấn luyện**, còn ½⟨w·w⟩ mới là số hạng chính quy hóa.' },
        { id: 'd', text: 'Không có số hạng phạt; SVM chỉ cực tiểu lỗi huấn luyện', why: 'Làm nhỏ ½⟨w·w⟩ chính là phạt độ lớn của w bằng L2.' }
      ], answer: ['a'],
      explanation: 'C lớn: ép ít lỗi huấn luyện, chấp nhận w lớn, tức chính quy hóa yếu. C nhỏ: chấp nhận lỗi để w nhỏ, tức chính quy hóa mạnh.', ref: 'Bài 13 tr.14' },

    { id: 'ch13-q13', type: 'table', level: 2, tags: ['chinh-quy-hoa', 'overfitting'],
      stem: 'Ghép mỗi mô tả với một mã. Một mã có thể dùng nhiều lần hoặc không dùng.\n**DO** = dropout · **BN** = batch normalization · **DA** = tăng cường dữ liệu · **ES** = dừng sớm · **L1** = phạt L1 · **L2** = phạt L2',
      corner: '', rows: ['Ngừng huấn luyện ở vòng 30 thay vì 200 vì lỗi validation bắt đầu tăng', 'Mỗi vòng, tắt ngẫu nhiên một phần nơ-ron rồi chỉ cập nhật phần còn lại', 'Lật ngang và cắt ảnh cũ, thêm các ảnh mới này vào tập huấn luyện', 'Cộng thêm tổng trị tuyệt đối của các trọng số vào hàm mục tiêu', 'Chuẩn hóa đầu vào của từng nơ-ron để hội tụ nhanh hơn', 'Thêm nhiễu nhỏ vào mỗi mẫu để tạo thêm phiên bản của mẫu đó'], cols: ['Mã'],
      mode: 'text', answer: { '0|0': 'ES', '1|0': 'DO', '2|0': 'DA', '3|0': 'L1', '4|0': 'BN', '5|0': 'DA' },
      explanation: 'Dừng sớm tác động vào thời gian huấn luyện, dropout vào mô hình, tăng cường dữ liệu (kể cả thêm nhiễu) vào tập huấn luyện, batch normalization vào đầu vào của nơ-ron. Tổng trị tuyệt đối là L1; L2 dùng tổng bình phương.', ref: 'Bài 13 tr.11, 13, 15' },

    { id: 'ch13-q14', type: 'cloze', level: 2, tags: ['map', 'chinh-quy-hoa'],
      stem: 'Hoàn thành phép nối giữa chính quy hóa và ước lượng MAP (bỏ qua các hằng số không phụ thuộc w).',
      code: `MAP:  w* = arg max [ log Pr(D|w) + log Pr(w) ]
        = arg min [ −log Pr(D|w) − log Pr(w) ]

So với  arg min [ L + λ·g(w) ]:
  L      ứng với  {{b1}}
  λ·g(w) ứng với  {{b2}}
  nên mật độ tiên nghiệm  p(w) ∝ {{b3}}

Tiên nghiệm Gauss, trung bình 0    → phạt {{b4}}
Tiên nghiệm Laplace, trung bình 0  → phạt {{b5}}`,
      blanks: [
        { id: 'b1', choices: ['−log Pr(D|w)', 'log Pr(D|w)', '−log Pr(D)'], answer: '−log Pr(D|w)' },
        { id: 'b2', choices: ['−log Pr(w)', 'log Pr(w)', '−log Pr(w|D)'], answer: '−log Pr(w)' },
        { id: 'b3', choices: ['exp(−λ·g(w))', 'exp(λ·g(w))', '1 / (λ·g(w))'], answer: 'exp(−λ·g(w))' },
        { id: 'b4', choices: ['L2', 'L1', 'L0'], answer: 'L2' },
        { id: 'b5', choices: ['L1', 'L2', 'L0'], answer: 'L1' }
      ],
      explanation: 'Mật độ Gauss có −log p(w) tỉ lệ với w² nên sinh ra L2; mật độ Laplace có −log p(w) tỉ lệ với |w| nên sinh ra L1. Slide tr.16 ghi “Likelihood” dưới L; chính xác thì L là **âm** log-likelihood.', ref: 'Bài 13 tr.13, 16–18' },

    { id: 'ch13-q15', type: 'table', level: 2, tags: ['map', 'ridge', 'lasso'],
      stem: `Nhiễu của y có phương sai 1. Hai hàm mục tiêu MAP được viết ở dạng:
\`\`\`math
Tiên nghiệm Gauss N(0, σ^{2}): ½·RSS + (λ/2)·‖w‖_{2}^{2}
Tiên nghiệm Laplace, mật độ (1/2b)·exp(−|w_{i}|/b): ½·RSS + λ·‖w‖_{1}
\`\`\`
Tính λ, viết tới 2 chữ số thập phân.`,
      corner: 'Tiên nghiệm', rows: ['Gauss, σ = 0.2', 'Gauss, σ = 2', 'Laplace, b = 0.5', 'Laplace, b = 4'], cols: ['λ'],
      mode: 'num', tol: 0.001, answer: { '0|0': 25, '1|0': 0.25, '2|0': 2, '3|0': 0.25 },
      explanation: '−log của mật độ Gauss là w²/(2σ²) nên λ = 1/σ²: 1/0.04 = 25 và 1/4 = 0.25. −log của mật độ Laplace là |w|/b nên λ = 1/b: 2 và 0.25. Tiên nghiệm hẹp thì phạt nặng. Nếu viết Lasso là **RSS** + λ‖w‖₁ như slide tr.13, phải nhân đôi cả hai số hạng và λ thành 2/b; với Ridge thì hệ số ½ có ở cả hai số hạng nên λ không đổi.', ref: 'Bài 13 tr.17–18' },

    { id: 'ch13-q16', type: 'single', level: 2, tags: ['chinh-quy-hoa'],
      stem: 'Dạng có phạt min L + λ·g(w) tương đương với dạng ràng buộc min L sao cho g(w) ≤ s. Trên cùng dữ liệu, tăng λ thì ứng với điều gì?',
      options: [
        { id: 'a', text: 's nhỏ đi hoặc giữ nguyên: vùng tìm kiếm của w không rộng ra', why: 'Phạt nặng hơn cho nghiệm có g(w) không lớn hơn, nên giới hạn s tương ứng cũng không lớn hơn.' },
        { id: 'b', text: 's lớn lên: vùng tìm kiếm của w rộng ra', why: 'Ngược chiều. Vùng rộng cho phép w lớn, tức là phạt nhẹ.' },
        { id: 'c', text: 's luôn bằng đúng λ, vì hai bài toán tương đương', why: 'Tương đương nghĩa là với mỗi λ **có** một s cho cùng nghiệm, không phải hai số bằng nhau.' },
        { id: 'd', text: 's không đổi, vì s chỉ phụ thuộc vào dữ liệu', why: 's phụ thuộc cả λ và dữ liệu: nó bằng g(w) tại nghiệm của bài toán có phạt.' }
      ], answer: ['a'],
      explanation: 'Slide tr.20: ràng buộc g(w) ≤ s đóng vai trò giới hạn vùng tìm kiếm của w. Có thể lấy s = g(w*) với w* là nghiệm ứng với λ.', ref: 'Bài 13 tr.20' },

    { id: 'ch13-q17', type: 'single', level: 3, tags: ['chon-lambda', 'ridge'],
      stem: 'Chọn λ cho Ridge theo đúng quy trình. Bảng ghi lỗi sau khi huấn luyện với từng λ; cột kiểm tra được đưa ra để tham khảo. Nên chọn λ nào?',
      lang: 'none',
      code: `λ       Huấn luyện   Validation   Kiểm tra
0.01    0.20         0.36         0.35
0.1     0.22         0.31         0.32
1       0.25         0.27         0.29
10      0.33         0.30         0.28
100     0.58         0.61         0.60`,
      options: [
        { id: 'a', text: 'λ = 1', why: 'Lỗi validation nhỏ nhất (0.27).' },
        { id: 'b', text: 'λ = 10', why: 'Lỗi **kiểm tra** nhỏ nhất. Dùng nó để chọn thì con số 0.28 không còn là đánh giá khách quan.' },
        { id: 'c', text: 'λ = 0.01', why: 'Lỗi huấn luyện nhỏ nhất. Lỗi này không giảm khi λ tăng nên luôn thiên về λ nhỏ nhất.' },
        { id: 'd', text: 'λ = 100', why: 'Phạt nặng nhất làm mọi lỗi đều cao: underfitting.' }
      ], answer: ['a'],
      explanation: 'Validation dùng để chọn siêu tham số, tập kiểm tra chỉ dùng một lần để báo kết quả. Ở đây lỗi sẽ được báo là 0.29, dù λ = 10 tình cờ thấp hơn trên tập kiểm tra.', ref: 'Bài 13 tr.10, 22' },

    { id: 'ch13-q18', type: 'single', level: 1, tags: ['chinh-quy-hoa', 'chon-lambda'],
      stem: 'Theo phần tổng kết của slide, điều nào là **hạn chế** của chính quy hóa?',
      options: [
        { id: 'a', text: 'Tốn thời gian để chọn được hằng số phạt tốt', why: 'Đúng một trong hai hạn chế ở tr.24; hạn chế còn lại là có thể khó thiết kế thuật toán hiệu quả.' },
        { id: 'b', text: 'Làm vùng tìm kiếm của hàm cần học rộng ra', why: 'Ngược lại: nó **giới hạn** vùng tìm kiếm, và đó là lợi ích.' },
        { id: 'c', text: 'Làm mô hình nhạy hơn với nhiễu trong quan sát', why: 'Slide xếp việc giảm ảnh hưởng của nhiễu vào lợi ích.' },
        { id: 'd', text: 'Không dùng được cho dữ liệu hay mô hình thưa', why: 'L1 thường hợp với dữ liệu, mô hình vốn thưa.' }
      ], answer: ['a'],
      explanation: 'Lợi ích: tránh overfitting, giới hạn vùng tìm kiếm, giảm ảnh hưởng xấu của nhiễu, có thể mô hình hóa dữ liệu tốt hơn. Cái giá phải trả là chọn λ và thuật toán có thể phức tạp hơn.', ref: 'Bài 13 tr.24' },

    { id: 'ch13-q19', type: 'single', level: 2, tags: ['ridge', 'chon-lambda'],
      stem: 'Kết quả Ridge trên dữ liệu prostate trong slide như dưới đây. Kết luận nào **có căn cứ từ bảng**?',
      lang: 'none',
      code: `λ              0.1    1      10     100    1000   10000
RMSE           0.74   0.74   0.74   0.84   1.08   1.16
Tương quan     0.77   0.77   0.78   0.76   0.74   0.73`,
      options: [
        { id: 'a', text: 'Từ λ = 100 trở lên, λ càng lớn thì dự đoán càng kém', why: 'RMSE tăng 0.84 → 1.08 → 1.16 và tương quan giảm dần.' },
        { id: 'b', text: 'Giảm λ từ 10 xuống 0.1 làm RMSE tăng rõ rệt do overfitting', why: 'RMSE không đổi (0.74) ở cả ba giá trị. Bảng chưa cho thấy tác hại của λ nhỏ.' },
        { id: 'c', text: 'λ = 0.1 cho kết quả tốt nhất ở cả hai độ đo', why: 'RMSE hòa nhau, còn tương quan cao nhất là 0.78 ở λ = 10.' },
        { id: 'd', text: 'Với mọi bộ dữ liệu khác, λ = 10 cũng sẽ là lựa chọn tốt nhất', why: 'λ phù hợp phụ thuộc dữ liệu; phải chọn lại cho từng bài toán.' }
      ], answer: ['a'],
      explanation: 'Slide viết λ quá lớn **hoặc quá nhỏ** thường cho dự đoán xấu. Đó là nhận định chung đúng, nhưng bảng này chỉ minh họa phía λ lớn: phạt nặng làm mô hình underfitting.', ref: 'Bài 13 tr.22' },

    { id: 'ch13-q20', type: 'multi', level: 2, partial: true, tags: ['bias-variance', 'overfitting'],
      stem: 'Đồ thị “hiện đại” trong slide vẽ lỗi theo độ phức tạp, chia hai vùng bởi **ngưỡng nội suy**, nơi lỗi huấn luyện chạm gần 0. Những mô tả nào **khớp** với đồ thị?',
      options: [
        { id: 'a', text: 'Trước ngưỡng, lỗi kiểm tra có dạng chữ U như quan điểm cổ điển', why: 'Vùng “classical”: giảm, chạm đáy, rồi tăng tới đỉnh ở ngưỡng.' },
        { id: 'b', text: 'Sau ngưỡng, lỗi kiểm tra có thể giảm trở lại', why: 'Vùng “modern”: mô hình rất giàu khớp hoàn toàn dữ liệu mà vẫn đoán tốt.' },
        { id: 'c', text: 'Sau ngưỡng, lỗi huấn luyện gần bằng 0', why: 'Mô hình được huấn luyện để khớp hoàn toàn dữ liệu.' },
        { id: 'd', text: 'Lỗi kiểm tra giảm đều ở mọi mức độ phức tạp', why: 'Nó tăng tới một đỉnh ở gần ngưỡng nội suy rồi mới giảm lại.' },
        { id: 'e', text: 'Lỗi kiểm tra thấp nhất nằm ngay tại ngưỡng nội suy', why: 'Ngược lại: tại ngưỡng đồ thị có **đỉnh**.' }
      ], answer: ['a', 'b', 'c'],
      explanation: 'Quan điểm cổ điển vẫn mô tả đúng vùng ít tham số. Slide để ngỏ câu hỏi vì sao vùng nhiều tham số lại hoạt động tốt.', ref: 'Bài 13 tr.23' },

    { id: 'ch13-q21', type: 'single', level: 4, tags: ['ridge', 'chon-lambda'],
      stem: 'Dự đoán giá nhà (triệu đồng) với 50 mẫu; đầu ra có trung bình 500. Mọi thuộc tính đã chuẩn hóa về trung bình 0. Nhóm cực tiểu RSS + λ·Σ_{j=0..n} w_{j}^{2}. Khi λ = 100, **mọi** dự đoán, kể cả trên tập huấn luyện, tụt xuống quanh 167. Nguyên nhân chính và cách sửa nào đúng?',
      options: [
        { id: 'a', text: 'w₀ cũng bị phạt nên bị kéo về 0; bỏ w₀ khỏi số hạng phạt rồi chọn lại λ', why: 'Tổng chạy từ j = 0. Với thuộc tính có trung bình 0, w₀ = 50·500/(50 + 100) ≈ 167.' },
        { id: 'b', text: 'Mô hình overfitting nên dự đoán lệch; tăng λ lên 1000 để giảm variance', why: 'Dự đoán sai cả trên tập huấn luyện là underfitting. λ = 1000 kéo w₀ xuống còn khoảng 24.' },
        { id: 'c', text: 'L2 co hệ số quá mạnh; đổi sang phạt L1 với cùng tổng từ j = 0', why: 'L1 vẫn phạt w₀ nên vẫn kéo mức chung của dự đoán xuống. Vấn đề là phạt **cái gì**, không phải loại chuẩn.' },
        { id: 'd', text: 'Thuộc tính có thang đo khác nhau; chuẩn hóa lại thuộc tính trước khi học', why: 'Đề cho biết đã chuẩn hóa. Chuẩn hóa thuộc tính không ngăn w₀ bị phạt.' }
      ], answer: ['a'],
      explanation: `Khi thuộc tính có trung bình 0, w_{0} tách riêng khỏi các hệ số khác:
\`\`\`math
w_{0} = n·ȳ / (n + λ) = 50 · 500 / 150 ≈ 166.7
\`\`\`
Bỏ w_{0} khỏi số hạng phạt thì w_{0} = ȳ = 500, còn các hệ số khác vẫn được co. w_{0} chỉ đặt mức chung của đầu ra, không làm hàm phức tạp hơn. Slide Bài 3 tr.19 cũng khuyên như vậy.`, ref: 'Bài 13 tr.10, 12; Bài 3 tr.19' },

    { id: 'ch13-tl1', type: 'scenario', essay: true, level: 3, tags: ['ridge', 'chon-lambda'],
      stem: '**Tự luận.** Ridge một biến, **không có w_{0}**: ŷ = w·x, cực tiểu RSS_{train}(w) + λ·w^{2}. Hãy lập công thức nghiệm, tính cho ba giá trị λ, chọn λ rồi chuyển sang dạng ràng buộc. Kết quả viết tới 2 chữ số thập phân.',
      lang: 'none',
      code: `Huấn luyện (x, y):  (1, 5)  (3, 5)
Validation (x, y):  (1, 2)  (2, 2)
λ thử:              0, 10, 15`,
      parts: [
        { type: 'table', stem: 'Nghiệm w và RSS trên tập huấn luyện.', corner: 'λ', rows: ['0', '10', '15'], cols: ['w', 'RSS huấn luyện'],
          mode: 'num', tol: 0.01, answer: { '0|0': 2, '0|1': 10, '1|0': 1, '1|1': 20, '2|0': 0.8, '2|1': 24.4 },
          explanation: `\`\`\`math
Sxx = 1 + 9 = 10;  Sxy = 5 + 15 = 20;  w = 20/(10 + λ)
λ = 0: w = 2; RSS = 3^{2} + (−1)^{2} = 10
λ = 10: w = 1; RSS = 4^{2} + 2^{2} = 20
λ = 15: w = 0.8; RSS = 4.2^{2} + 2.6^{2} = 24.4
\`\`\`` },
        { type: 'table', stem: 'RSS trên tập **validation** (không cộng phần phạt), dùng w = 2; 1; 0.8 ứng với ba λ.', corner: 'λ', rows: ['0', '10', '15'], cols: ['RSS validation'],
          mode: 'num', tol: 0.01, answer: { '0|0': 4, '1|0': 1, '2|0': 1.6 },
          explanation: 'λ = 0: 0² + 2² = 4. λ = 10: 1² + 0² = 1. λ = 15: 1.2² + 0.4² = 1.6.' },
        { type: 'single', stem: 'Chọn λ nào và vì sao?', options: [
          { id: 'a', text: 'λ = 10, vì RSS validation nhỏ nhất', why: 'Đúng quy trình chọn siêu tham số.' },
          { id: 'b', text: 'λ = 0, vì RSS huấn luyện nhỏ nhất', why: 'RSS huấn luyện luôn nhỏ nhất khi không phạt, nên không dùng để chọn λ được.' },
          { id: 'c', text: 'λ = 15, vì w nhỏ nhất nên mô hình đơn giản nhất', why: 'Đơn giản hơn chưa chắc tốt hơn: validation tăng lại từ 1 lên 1.6.' }
        ], answer: ['a'], explanation: 'λ = 0 cho w quá lớn (khớp D tốt, validation kém); λ = 15 đã co quá tay.' },
        { type: 'table', stem: 'Xét dạng ràng buộc: cực tiểu RSS huấn luyện sao cho w^{2} ≤ s. Tìm s **nhỏ nhất** để nghiệm trùng với nghiệm của dạng có phạt.', corner: 'λ', rows: ['10', '15'], cols: ['s'],
          mode: 'num', tol: 0.01, answer: { '0|0': 1, '1|0': 0.64 },
          explanation: 'Nghiệm không ràng buộc là w = 2 nên ràng buộc phải chặt: nghiệm nằm đúng trên biên, s = w². λ = 10 → s = 1; λ = 15 → s = 0.64. λ tăng thì s giảm.' }
      ],
      explanation: `**Lời giải mẫu:** đặt J(w) = Σ(y − wx)^{2} + λw^{2}. J′(w) = −2Sxy + 2w·Sxx + 2λw = 0 nên w = Sxy/(Sxx + λ). Đạo hàm bậc hai 2(Sxx + λ) > 0 nên đây là cực tiểu.
**Thang điểm gợi ý (10):** lập công thức 3; tính w và RSS huấn luyện 3; RSS validation và chọn λ 2; dạng ràng buộc 2. Viết bằng công thức ma trận (A^{T}A + λI)^{−1}A^{T}y với ma trận 1×1 cũng được.`, ref: 'Bài 13 tr.12, 20, 22' },

    { id: 'ch13-tl2', type: 'scenario', essay: true, level: 3, tags: ['map', 'mle', 'ridge'],
      stem: '**Tự luận.** Mô hình một biến y = w·x + ε, ε ~ N(0, 1); tiên nghiệm w ~ N(0, σ^{2}). Dữ liệu D: (x, y) = (1, 3) và (2, 6). Hãy suy ra hàm mục tiêu của ước lượng MAP, rồi tính MLE và MAP. Kết quả viết tới 2 chữ số thập phân.',
      parts: [
        { type: 'order', stem: 'Sắp xếp các bước suy ra hàm mục tiêu, bắt đầu từ định nghĩa MAP.', items: [
          { id: 's1', text: 'arg max log Pr(w | D)' },
          { id: 's2', text: 'arg max [ log Pr(D | w) + log Pr(w) ], bỏ log Pr(D) vì không chứa w' },
          { id: 's3', text: 'arg max [ −½ Σ(y − wx)² − w²/(2σ²) ], thay mật độ Gauss và bỏ hằng số' },
          { id: 's4', text: 'arg min [ ½ Σ(y − wx)² + w²/(2σ²) ], đổi dấu' },
          { id: 's5', text: 'arg min [ Σ(y − wx)² + λw² ] với λ = 1/σ², nhân cả biểu thức với 2' }
        ], answerOrder: ['s1', 's2', 's3', 's4', 's5'],
          explanation: 'Dùng quy tắc Bayes, thay mật độ, đổi max thành min, rồi nhân 2. Nhân hàm mục tiêu với một số dương không làm đổi nghiệm.' },
        { type: 'table', stem: 'Tính λ và ước lượng w.', corner: 'Ước lượng', rows: ['MLE (không có tiên nghiệm)', 'MAP, σ^{2} = 0.2', 'MAP, σ^{2} = 0.04'], cols: ['λ', 'w'],
          mode: 'num', tol: 0.01, given: { '0|0': '0' }, answer: { '0|1': 3, '1|0': 5, '1|1': 1.5, '2|0': 25, '2|1': 0.5 },
          explanation: `\`\`\`math
Sxx = 1 + 4 = 5;  Sxy = 3 + 12 = 15
MLE: 15/5 = 3
σ^{2} = 0.2: λ = 5; w = 15/(5 + 5) = 1.5
σ^{2} = 0.04: λ = 25; w = 15/(5 + 25) = 0.5
\`\`\`` },
        { type: 'single', stem: 'Khi σ^{2} → ∞ thì ước lượng MAP tiến tới đâu?', options: [
          { id: 'a', text: 'Tới MLE, vì tiên nghiệm gần như phẳng nên λ → 0', why: 'Không còn ưu tiên giá trị nào của w, dữ liệu quyết định hết.' },
          { id: 'b', text: 'Tới 0, vì tiên nghiệm có trung bình 0', why: 'Đó là khi σ² → 0: tiên nghiệm co chặt quanh 0.' },
          { id: 'c', text: 'Tới vô cùng, vì w được phép rất lớn', why: 'Được phép lớn không có nghĩa là phải lớn: số hạng likelihood vẫn giữ w gần 3.' }
        ], answer: ['a'], explanation: 'λ = 1/σ² → 0 nên hàm mục tiêu trở về RSS.' }
      ],
      explanation: `**Nhận xét:** D khớp hoàn hảo với w = 3, nhưng tiên nghiệm tin rằng w gần 0 nên MAP nằm giữa 0 và 3. Tiên nghiệm càng hẹp (σ^{2} nhỏ) thì MAP càng gần 0.
**Thang điểm gợi ý (10):** biến đổi tới hàm mục tiêu 4; MLE 1; λ và MAP 3; nhận xét khi σ^{2} thay đổi 2. Ra 2.88 là do lấy λ = σ^{2}.`, ref: 'Bài 13 tr.16–19' },

    /* ---------- Nâng cao: design/ch13-nang-cao.md ---------- */
    { id: 'ch13-q22', type: 'table', level: 3, tags: ['nang-cao', 'lasso', 'ridge'],
      stem: `Các cột của A trực chuẩn (A^{T}A = I), không có w_{0}, z = A^{T}y = (4, −0.4, 1.2). Khi đó từng hệ số tính riêng:
\`\`\`math
Ridge (RSS + λ‖w‖_{2}^{2}): w_{i} = z_{i} / (1 + λ)
Lasso (RSS + λ‖w‖_{1}): w_{i} = dấu(z_{i}) · max(|z_{i}| − λ/2, 0)
\`\`\`
Tính nghiệm của hai phương pháp với **λ = 1**, viết tới 2 chữ số thập phân.`,
      corner: 'Hệ số', rows: ['w_{1}', 'w_{2}', 'w_{3}'], cols: ['Ridge', 'Lasso'],
      mode: 'num', tol: 0.01, answer: { '0|0': 2, '0|1': 3.5, '1|0': -0.2, '1|1': 0, '2|0': 0.6, '2|1': 0.7 },
      explanation: `\`\`\`math
Ridge: chia cho 2 → (2, −0.2, 0.6)
Lasso: ngưỡng λ/2 = 0.5 → 4 − 0.5 = 3.5;  |−0.4| < 0.5 → 0;  1.2 − 0.5 = 0.7
\`\`\`
Ridge co mọi hệ số theo **cùng tỉ lệ** nên không có số 0, và hệ số lớn bị giảm nhiều nhất. Lasso trừ **cùng một lượng** nên cắt hẳn hệ số nhỏ. Lấy ngưỡng là λ sẽ ra 3; 0; 0.2.
Công thức Lasso là mở rộng ngoài slide. Nguồn: do Claude soạn.`, ref: 'Bài 13 tr.12–13' },

    { id: 'ch13-q23', type: 'single', level: 4, tags: ['nang-cao', 'lasso'],
      stem: 'Lasso cực tiểu RSS(w) + λ‖w‖_{1}, không có w_{0}. Dữ liệu cho A^{T}y = (6, −10, 4). Giá trị λ **nhỏ nhất** để nghiệm là w = (0, 0, 0) bằng bao nhiêu?\nGợi ý: xét xem từ điểm w = 0, nhích một hệ số ra khỏi 0 có làm hàm mục tiêu giảm không.',
      options: [
        { id: 'a', text: '20', why: 'Nhích w₂ về phía âm làm RSS giảm với tốc độ 2·10 = 20; phạt phải tăng ít nhất nhanh như vậy.' },
        { id: 'b', text: '10', why: 'Quên hệ số 2 khi lấy đạo hàm của tổng bình phương. Với λ = 10, nhích w₂ vẫn có lợi.' },
        { id: 'c', text: '8', why: 'Đó là 2·4, chỉ đủ chặn hệ số có |Aᵀy| nhỏ nhất. Hai hệ số kia vẫn muốn rời khỏi 0.' },
        { id: 'd', text: 'Không có λ hữu hạn nào', why: 'Đúng với Ridge, vì đạo hàm của w² tại 0 bằng 0. Phạt |w| có độ dốc λ ngay tại 0.' }
      ], answer: ['a'],
      explanation: `Tại w = 0, đạo hàm của RSS theo w_{j} là −2(A^{T}y)_{j}. Nhích w_{j} một đoạn nhỏ t theo hướng có lợi:
\`\`\`math
thay đổi ≈ −2·|(A^{T}y)_{j}|·t + λ·t
\`\`\`
w = 0 là tối ưu khi thay đổi này không âm với mọi j, tức λ ≥ 2·max|(A^{T}y)_{j}| = 20. Hàm mục tiêu lồi nên tối ưu cục bộ cũng là toàn cục. Kết quả không cần các cột trực chuẩn. Đây cũng là lý do L1 cho nghiệm thưa còn L2 thì không.
Nguồn: do Claude soạn.`, ref: 'Bài 13 tr.12–13' },

    { id: 'ch13-q24', type: 'table', level: 3, tags: ['nang-cao', 'ridge', 'ols'],
      stem: 'Hồi quy một biến không có w_{0}: Σx^{2} = 2, Σxy = 8. Bài toán được cho ở dạng ràng buộc: cực tiểu RSS(w) sao cho **w^{2} ≤ s**. Với mỗi s, tìm nghiệm w và giá trị λ ≥ 0 để dạng có phạt RSS(w) + λw^{2} cho **cùng nghiệm** đó.',
      corner: 's', rows: ['1', '4', '25'], cols: ['w', 'λ'],
      mode: 'num', tol: 0.01, answer: { '0|0': 1, '0|1': 6, '1|0': 2, '1|1': 2, '2|0': 4, '2|1': 0 },
      explanation: `Nghiệm không ràng buộc là w = 8/2 = 4, có w^{2} = 16.
\`\`\`math
s = 1 < 16: nghiệm nằm trên biên, w = 1;  8/(2 + λ) = 1 → λ = 6
s = 4 < 16: w = 2;  8/(2 + λ) = 2 → λ = 2
s = 25 ≥ 16: ràng buộc không chạm tới, w = 4;  λ = 0
\`\`\`
Ra w = 5 ở s = 25 là do nghĩ nghiệm luôn nằm trên biên; khi đó RSS còn lớn hơn ở w = 4. Vùng tìm kiếm đã đủ rộng thì ràng buộc mất tác dụng, giống như không phạt. s tăng thì λ giảm hoặc giữ nguyên.
Nguồn: do Claude soạn.`, ref: 'Bài 13 tr.12, 20' },

    { id: 'ch13-q25', type: 'table', level: 4, tags: ['nang-cao', 'map', 'ridge', 'lasso'],
      stem: `Mô hình y = w^{T}x + ε với ε ~ N(0, τ^{2}); ở đây τ^{2} **không nhất thiết bằng 1**. Xét hai tiên nghiệm cho từng w_{i}:
• Gauss N(0, σ^{2}) với σ^{2} = 0.25;
• Laplace có mật độ (1/2b)·exp(−|w_{i}|/b) với b = 0.8.

Ước lượng MAP được viết ở dạng **RSS + λ·‖w‖_{2}^{2}** hoặc **RSS + λ·‖w‖_{1}** (RSS không nhân ½). Tính λ khi dùng cảm biến cũ (τ^{2} = 2) và cảm biến mới (τ^{2} = 0.5).`,
      corner: 'Tiên nghiệm', rows: ['Gauss', 'Laplace'], cols: ['λ, τ^{2} = 2', 'λ, τ^{2} = 0.5'],
      mode: 'num', tol: 0.01, answer: { '0|0': 8, '0|1': 2, '1|0': 5, '1|1': 1.25 },
      explanation: `\`\`\`math
−log Pr(D|w) − log Pr(w) = RSS/(2τ^{2}) + ‖w‖_{2}^{2}/(2σ^{2})   (Gauss)
−log Pr(D|w) − log Pr(w) = RSS/(2τ^{2}) + ‖w‖_{1}/b   (Laplace)
\`\`\`
Nhân với 2τ^{2} để RSS có hệ số 1:
\`\`\`math
Gauss: λ = τ^{2}/σ^{2} → 2/0.25 = 8;  0.5/0.25 = 2
Laplace: λ = 2τ^{2}/b → 4/0.8 = 5;  1/0.8 = 1.25
\`\`\`
Phương sai nhiễu giảm 4 lần thì λ giảm 4 lần: dữ liệu đáng tin hơn nên ít cần dựa vào tiên nghiệm. Công thức λ = σ^{−2} của slide là trường hợp τ^{2} = 1; còn λ = b^{−1} dùng cho mục tiêu ½RSS + λ‖w‖₁.
Nguồn: theo dạng đề CSE446 (Washington, 2022) và CS189 (Berkeley, hè 2019), số liệu mới.`, ref: 'Bài 13 tr.16–18' },

    { id: 'ch13-q26', type: 'single', level: 4, tags: ['nang-cao', 'overfitting', 'kiem-tra-cheo'],
      stem: 'Nhóm có 1000 ảnh. Để giảm overfitting, nhóm tạo thêm 9 bản xoay và cắt nhẹ từ mỗi ảnh, được 10 000 ảnh, rồi chia ngẫu nhiên 80% huấn luyện, 20% validation. Kết quả: huấn luyện 99%, validation 98%, nhưng trên ảnh chụp mới cùng nguồn chỉ đúng 81%. Giải thích và cách sửa nào đúng?',
      options: [
        { id: 'a', text: 'Bản biến đổi của cùng một ảnh nằm ở cả hai tập; hãy chia 1000 ảnh gốc trước, rồi chỉ tăng cường phần huấn luyện', why: 'Validation gần như đã được thấy lúc học nên 98% không đo khả năng tổng quát.' },
        { id: 'b', text: 'Tăng cường dữ liệu làm mô hình overfitting nặng hơn; hãy bỏ tăng cường và giữ nguyên cách chia ngẫu nhiên 10 000 ảnh', why: 'Tăng cường vốn để giảm overfitting. Lỗi nằm ở **thứ tự** chia và tăng cường; bỏ tăng cường thì cũng không còn 10 000 ảnh để chia.' },
        { id: 'c', text: 'Mô hình còn bias cao vì ảnh biến đổi quá khó; hãy tăng độ phức tạp cho tới khi lỗi huấn luyện bằng 0', why: 'Huấn luyện đã đạt 99%, không có dấu hiệu bias cao.' },
        { id: 'd', text: 'Tập validation quá nhỏ nên con số dao động; hãy tạo 50 bản cho mỗi ảnh rồi chia ngẫu nhiên lại', why: 'Thêm bản sao làm rò rỉ nặng hơn: hầu như ảnh validation nào cũng có họ hàng trong tập huấn luyện.' }
      ], answer: ['a'],
      explanation: 'Slide tr.15: các bản biến đổi được thêm vào **tập huấn luyện**. Nếu tăng cường trước khi chia, với 9 bản khác của cùng ảnh, xác suất một ảnh validation không có bản nào trong tập huấn luyện chỉ khoảng 0.2^{9} ≈ 0.0000005. Chia theo ảnh gốc thì validation mới giống tình huống gặp ảnh mới.\nNguồn: do Claude soạn.', ref: 'Bài 13 tr.15' },

    { id: 'ch13-q27', type: 'multi', level: 4, partial: true, tags: ['nang-cao', 'map', 'ridge'],
      stem: 'Mô hình y = w·x + ε, ε ~ N(0, 1), dữ liệu có Σx^{2} = 4, Σxy = 12. Từ nghiên cứu trước, nhóm tin rằng w ở quanh **1**, nên dùng tiên nghiệm w ~ N(**1**, σ^{2}) với σ^{2} = 0.25 thay cho trung bình 0. Những phát biểu nào **đúng** về ước lượng MAP?',
      options: [
        { id: 'a', text: 'Tương đương với cực tiểu RSS(w) + 4·(w − 1)²', why: '−log tiên nghiệm = (w − 1)²/(2σ²); nhân 2 được hệ số 1/σ² = 4.' },
        { id: 'b', text: 'Nghiệm là w = 2, nằm giữa 1 và ước lượng MLE', why: 'Đạo hàm bằng 0: −24 + 8w + 8(w − 1) = 0 → w = 2. MLE là 12/4 = 3.' },
        { id: 'c', text: 'Khi σ² → 0, nghiệm tiến tới 1', why: 'Tiên nghiệm co chặt quanh trung bình của nó, và trung bình đó là 1.' },
        { id: 'd', text: 'Nghiệm là w = 1.5, giống Ridge với λ = 4', why: '12/(4 + 4) = 1.5 là nghiệm khi tiên nghiệm có trung bình 0. Ở đây trung bình là 1.' },
        { id: 'e', text: 'Khi σ² → ∞, nghiệm tiến tới 1', why: 'Tiên nghiệm phẳng không còn kéo về đâu cả, nên nghiệm tiến tới MLE = 3.' }
      ], answer: ['a', 'b', 'c'],
      explanation: `\`\`\`math
w = (Σxy + λ·m) / (Σx^{2} + λ) = (12 + 4 · 1) / (4 + 4) = 2,   m là trung bình của tiên nghiệm
\`\`\`
Phạt L2 thông thường kéo hệ số về 0 chỉ vì tiên nghiệm được chọn có trung bình 0. Đổi tiên nghiệm là đổi nơi nghiệm bị kéo tới: chính quy hóa là cách đưa hiểu biết có trước vào mô hình.
Nguồn: do Claude soạn.`, ref: 'Bài 13 tr.8, 16–18' },

    { id: 'ch13-q28', type: 'table', level: 4, tags: ['nang-cao', 'lasso', 'ridge'],
      stem: 'Cực tiểu L(w) = (w_{1} − 2)^{2} + (w_{2} − 0.5)^{2} dưới một trong hai ràng buộc. Tức là tìm điểm **gần (2, 0.5) nhất** trong vùng cho phép. Tính nghiệm, viết tới 3 chữ số thập phân.',
      corner: 'Ràng buộc', rows: ['‖w‖_{1} ≤ 1', '‖w‖_{2} ≤ 1'], cols: ['w_{1}', 'w_{2}'],
      mode: 'num', tol: 0.005, answer: { '0|0': 1, '0|1': 0, '1|0': 0.970, '1|1': 0.243 },
      explanation: `**Hình tròn:** đi từ gốc theo hướng (2, 0.5) tới khi chạm biên.
\`\`\`math
‖(2, 0.5)‖_{2} = √4.25 = 2.0616 → w = (2, 0.5)/2.0616 = (0.970, 0.243)
\`\`\`
**Hình thoi:** chiếu vuông góc lên đường w_{1} + w_{2} = 1 được (1.25, −0.25), nằm ngoài cạnh nối (1, 0) với (0, 1). Điểm gần nhất trên hình thoi vì vậy là **góc** (1, 0). Kiểm tra: L(1, 0) = 1.25; trên cạnh trên, (1 − t, t) cho (1 + t)^{2} + (t − 0.5)^{2} = 1.25 + t + 2t^{2} > 1.25 khi t > 0; cạnh dưới còn xa hơn.
Góc của hình thoi nằm trên trục nên hay cho hệ số đúng bằng 0; hình tròn không có góc. Chia theo tổng để được (0.8, 0.2) là sai: đó không phải điểm gần nhất.
Nguồn: do Claude soạn.`, ref: 'Bài 13 tr.11, 20; Bài 3 tr.23' },

    { id: 'ch13-q29', type: 'single', level: 4, tags: ['nang-cao', 'ridge'],
      stem: 'Một bạn cài Ridge cho hai thuộc tính tương quan mạnh, không có w_{0}, và in ra bảng dưới. Bạn ấy lo rằng code sai vì w_{2} đổi dấu và có lúc |w_{2}| tăng. Nhận định nào đúng?',
      lang: 'none',
      code: `λ     w1       w2       ‖w‖₂
0     3.0000  -1.0000   3.162
1     1.9000  -0.1000   1.903
3     1.2500   0.2500   1.275
7     0.8125   0.3125   0.871
15    0.5000   0.2500   0.559`,
      options: [
        { id: 'a', text: 'Bảng không mâu thuẫn với lý thuyết: chỉ độ dài cả vector phải không tăng', why: 'Cột cuối giảm đều. Từng hệ số được phép tăng tạm thời hoặc đổi dấu.' },
        { id: 'b', text: 'Code sai, vì Ridge chỉ co hệ số về 0 nên dấu phải giữ nguyên như OLS', why: 'Chỉ đúng khi các cột trực giao. Với cột tương quan, dấu có thể đổi như S2 ở slide tr.21.' },
        { id: 'c', text: 'Code sai, vì λ tăng từ 3 lên 7 mà |w₂| tăng từ 0.25 lên 0.3125', why: 'Lý thuyết không đảm bảo từng |wⱼ| giảm. Khi w₁ bị co mạnh, w₂ gánh thêm phần dự đoán chung.' },
        { id: 'd', text: 'Code đúng, nhưng λ > 0 mà chưa hệ số nào bằng 0 thì phạt chưa có tác dụng', why: 'Ridge thường không cho hệ số đúng 0; ‖w‖₂ giảm từ 3.162 xuống 0.559 cho thấy phạt có tác dụng.' }
      ], answer: ['a'],
      explanation: `Bảng ứng với A^{T}A = (5 4; 4 5) và A^{T}y = (11, 7). OLS dùng w_{1} lớn và w_{2} âm để bù trừ nhau. Phạt L2 không thích hai hệ số lớn triệt tiêu nhau nên kéo chúng về gần nhau, sau đó mới cùng co về 0.
Muốn thử code Ridge, hãy kiểm: ‖w‖_{2} không tăng, RSS huấn luyện không giảm, và (A^{T}A + λI)w = A^{T}y.
Nguồn: do Claude soạn.`, ref: 'Bài 13 tr.12, 21' },

    { id: 'ch13-q30', type: 'table', level: 3, tags: ['nang-cao', 'le', 'chinh-quy-hoa'],
      stem: 'SVM lề mềm cực tiểu ½⟨w·w⟩ + C·Σξ_{i}. Giả sử chỉ có ba ứng viên P, Q, R. Với mỗi C, ghi ứng viên được chọn. Sau đó viết lại cùng bài toán ở dạng **Σξ_{i} + λ·⟨w·w⟩** và tính λ (viết tới 2 chữ số thập phân).',
      lang: 'none',
      code: `Ứng viên   ½⟨w·w⟩   Σξ
P          4.5       0
Q          0.5       2
R          2.0       0.6`,
      corner: 'C', rows: ['0.5', '2', '10'], cols: ['Ứng viên', 'λ'],
      mode: 'num', tol: 0.001, modes: { '0|0': 'text', '1|0': 'text', '2|0': 'text' },
      answer: { '0|0': 'Q', '0|1': 1, '1|0': 'R', '1|1': 0.25, '2|0': 'P', '2|1': 0.05 },
      explanation: `\`\`\`math
C = 0.5: P 4.5;  Q 0.5 + 1 = 1.5;  R 2 + 0.3 = 2.3 → Q
C = 2: P 4.5;  Q 0.5 + 4 = 4.5;  R 2 + 1.2 = 3.2 → R
C = 10: P 4.5;  Q 20.5;  R 8 → P
\`\`\`
Chia hàm mục tiêu cho C: Σξ + (1/(2C))·⟨w·w⟩, nên λ = 1/(2C): 1; 0.25; 0.05. C lớn chọn ứng viên không có lỗi huấn luyện dù w lớn; C nhỏ chọn w nhỏ. Quên hệ số ½ sẽ ra 2; 0.5; 0.1.
Nguồn: do Claude soạn.`, ref: 'Bài 13 tr.14' },

    { id: 'ch13-q31', type: 'table', level: 3, tags: ['nang-cao', 'overfitting'],
      stem: 'Dừng sớm với độ **kiên nhẫn** k: sau mỗi epoch, nếu lỗi validation nhỏ hơn hẳn mức tốt nhất từ trước tới giờ thì ghi lại epoch đó và đặt bộ đếm về 0; nếu không thì tăng bộ đếm thêm 1. Dừng ngay khi bộ đếm bằng k, rồi **dùng trọng số của epoch tốt nhất** đã ghi. Điền kết quả cho k = 1 và k = 2.',
      lang: 'none',
      code: `Epoch        1     2     3     4     5     6     7     8
Huấn luyện   0.85  0.62  0.47  0.38  0.31  0.25  0.21  0.18
Validation   0.90  0.70  0.58  0.60  0.55  0.57  0.59  0.61`,
      corner: 'k', rows: ['1', '2'], cols: ['Dừng sau epoch', 'Dùng trọng số của epoch'],
      mode: 'num', tol: 0, answer: { '0|0': 4, '0|1': 3, '1|0': 7, '1|1': 5 },
      explanation: 'k = 1: epoch 4 (0.60) không tốt hơn 0.58 nên dừng, dùng epoch 3. k = 2: epoch 4 tăng đếm lên 1, epoch 5 (0.55) tốt hơn nên đếm về 0, epoch 6 và 7 đều không tốt hơn nên dừng sau epoch 7, dùng epoch 5. k quá nhỏ dễ dừng vì một dao động ngẫu nhiên; k lớn tốn thêm thời gian. Lỗi huấn luyện giảm đều nên không cho biết lúc nào nên dừng.\nSlide chỉ nêu ý tưởng dừng sớm; quy tắc kiên nhẫn là mở rộng ngoài slide. Nguồn: do Claude soạn.', ref: 'Bài 13 tr.15' },

    { id: 'ch13-tl3', type: 'scenario', essay: true, level: 4, tags: ['nang-cao', 'bias-variance', 'ridge'],
      stem: `**Tự luận nâng cao.** Dữ liệu sinh theo y_{i} = ω·x_{i} + ε_{i}, ε_{i} ~ N(0, 1) độc lập; ω là hệ số thật. Các x_{i} **cố định**: x = (1, 1, 1, 1). Ridge không có w_{0}: ŵ = Sxy/(Sxx + λ). Xét dự đoán ŵ·z tại z = 1; giá trị quan sát mới tại z cũng có nhiễu phương sai 1.

Hãy tìm kỳ vọng và phương sai của ŵ, rồi phân tích lỗi theo λ.`,
      parts: [
        { type: 'single', stem: 'Kỳ vọng và phương sai của ŵ (theo nhiễu ε) là gì?', options: [
          { id: 'a', text: 'E = ω·Sxx/(Sxx + λ);  Var = Sxx/(Sxx + λ)²', why: 'E[Sxy] = ω·Sxx và Var(Sxy) = Σxᵢ²·1 = Sxx; chia cho hằng số thì phương sai chia bình phương.' },
          { id: 'b', text: 'E = ω·Sxx/(Sxx + λ);  Var = 1/(Sxx + λ)', why: 'Chỉ đúng khi λ = 0. Quên rằng Var(Sxy) = Sxx còn mẫu số bị bình phương.' },
          { id: 'c', text: 'E = ω;  Var = Sxx/(Sxx + λ)²', why: 'Ridge với λ > 0 không còn không lệch: kỳ vọng bị co về 0.' },
          { id: 'd', text: 'E = ω·λ/(Sxx + λ);  Var = Sxx/(Sxx + λ)²', why: 'ωλ/(Sxx + λ) là độ lệch ω − E[ŵ], không phải kỳ vọng.' }
        ], answer: ['a'], explanation: 'Sxy = Σxᵢ(ωxᵢ + εᵢ) = ω·Sxx + Σxᵢεᵢ. Số hạng thứ hai có trung bình 0 và phương sai Sxx.' },
        { type: 'table', stem: 'Cho **ω = 0.5**. Điền bảng tại z = 1, viết tới 3 chữ số thập phân (err gồm cả phương sai nhiễu 1).', corner: 'λ', rows: ['0', '4', '12'], cols: ['Bias^{2}', 'Variance', 'err'],
          mode: 'num', tol: 0.002, answer: { '0|0': 0, '0|1': 0.25, '0|2': 1.25, '1|0': 0.0625, '1|1': 0.0625, '1|2': 1.125, '2|0': 0.1406, '2|1': 0.0156, '2|2': 1.1563 },
          explanation: `Sxx = 4; Bias = ωλ/(4 + λ); Variance = 4/(4 + λ)^{2}.
\`\`\`math
λ = 0: 0;  4/16 = 0.25;  err = 1.25
λ = 4: (2/8)^{2} = 0.0625;  4/64 = 0.0625;  err = 1.125
λ = 12: (6/16)^{2} = 0.1406;  4/256 = 0.0156;  err = 1.1563
\`\`\`` },
        { type: 'table', stem: 'Giữ λ = 4 nhưng hệ số thật là **ω = 2**. Tính lỗi của Ridge và của OLS, viết tới 3 chữ số thập phân.', corner: 'Phương pháp', rows: ['Ridge, λ = 4', 'OLS'], cols: ['err'],
          mode: 'num', tol: 0.002, answer: { '0|0': 2.0625, '1|0': 1.25 },
          explanation: 'Ridge: Bias² = (2·4/8)² = 1, Variance = 0.0625, err = 2.0625. OLS không lệch với mọi ω nên err vẫn là 1.25.' },
        { type: 'single', stem: 'Kết luận nào được hai bảng trên ủng hộ?', options: [
          { id: 'a', text: 'Ridge có thể tốt hơn OLS dù có bias, nếu phần variance giảm nhiều hơn phần bias² tăng; điều đó tùy λ và ω', why: 'ω = 0.5: variance giảm 0.1875, bias² tăng 0.0625. ω = 2: bias² tăng 1.' },
          { id: 'b', text: 'OLS luôn tốt hơn vì không lệch', why: 'Với ω = 0.5, OLS có err 1.25, cao hơn cả hai Ridge.' },
          { id: 'c', text: 'Ridge với λ > 0 luôn tốt hơn OLS vì variance nhỏ hơn', why: 'Với ω = 2, λ = 4, Ridge có err 2.0625 so với 1.25.' }
        ], answer: ['a'], explanation: 'Phạt L2 là đặt cược rằng hệ số thật gần 0. Cược đúng thì lợi, cược sai với λ quá mạnh thì thiệt.' }
      ],
      explanation: `**Thang điểm gợi ý (10):** suy ra kỳ vọng và phương sai 4; bảng với ω = 0.5 3; nhận xét λ tăng thì bias^{2} tăng và variance giảm 1; trường hợp ω = 2 và kết luận có điều kiện 2. Để kết quả dạng phân số cũng được.
**Mở rộng:** ở bài một biến này, err nhỏ nhất khi λ = 1/ω^{2}; với ω = 0.5 chính là λ = 4. Trong thực tế không biết ω nên phải chọn λ bằng validation.
Nguồn: theo dạng câu 4 đề giữa kỳ CS189 (Berkeley, xuân 2019), số liệu mới và thêm phần so sánh với OLS.`, ref: 'Bài 13 tr.5–6, 12' },

    { id: 'ch13-tl4', type: 'scenario', essay: true, level: 4, tags: ['nang-cao', 'chon-lambda', 'kiem-tra-cheo'],
      stem: '**Tự luận nâng cao.** Phản biện báo cáo thí nghiệm dưới đây: chỉ ra bước sai, nêu hậu quả, rồi viết lại quy trình đúng.',
      lang: 'none',
      code: `B1. Có 500 mẫu. Tính trung bình và độ lệch chuẩn của từng thuộc tính
    trên cả 500 mẫu rồi chuẩn hóa.
B2. Chia ngẫu nhiên: 300 huấn luyện, 100 validation, 100 kiểm tra.
B3. Với mỗi λ trong {0.1, 1, 10, 100}: học Ridge trên 300 mẫu huấn luyện,
    không phạt w₀.
B4. Chọn λ = 10 vì có lỗi kiểm tra nhỏ nhất; báo cáo lỗi 0.42.
B5. Kết luận: chính quy hóa luôn làm giảm lỗi trên dữ liệu mới.

λ      Validation   Kiểm tra
0.1    0.48         0.50
1      0.41         0.46
10     0.44         0.42
100    0.70         0.69`,
      parts: [
        { type: 'multi', partial: true, stem: 'Nhận xét nào về báo cáo là **đúng**?', options: [
          { id: 'a', text: 'B1 sai: thống kê chuẩn hóa đã dùng cả mẫu validation và kiểm tra, gây rò rỉ dữ liệu', why: 'Trung bình và độ lệch chuẩn phải tính từ 300 mẫu huấn luyện rồi áp dụng cho hai tập kia.' },
          { id: 'b', text: 'B4 sai: tập kiểm tra bị dùng để chọn λ nên 0.42 là con số lạc quan', why: 'Lấy giá trị nhỏ nhất trong bốn lỗi kiểm tra là đã chọn theo may mắn của tập đó.' },
          { id: 'c', text: 'B5 sai: bảng không có kết quả λ = 0, và λ = 100 cho thấy phạt quá tay làm lỗi tăng', why: 'Không có mốc so sánh, và từ “luôn” bị chính bảng phản bác.' },
          { id: 'd', text: 'B3 sai: bỏ w₀ khỏi số hạng phạt làm mất tác dụng của chính quy hóa', why: 'Các hệ số khác vẫn bị phạt. Bỏ w₀ là cách nên làm (Bài 3 tr.19).' },
          { id: 'e', text: 'B3 sai: các giá trị λ phải cách đều nhau, không được gấp 10 lần', why: 'Lưới theo lũy thừa là cách thường dùng, như bảng của slide tr.22.' }
        ], answer: ['a', 'b', 'c'], explanation: 'Ba lỗi: rò rỉ khi chuẩn hóa, chọn siêu tham số bằng tập kiểm tra, kết luận vượt quá bằng chứng.' },
        { type: 'table', stem: 'Tạm bỏ qua lỗi ở B1. Theo đúng quy trình, λ nào được chọn và lỗi nào được báo cáo?', corner: '', rows: ['Kết quả đúng'], cols: ['λ', 'Lỗi báo cáo'],
          mode: 'num', tol: 0, answer: { '0|0': 1, '0|1': 0.46 },
          explanation: 'Validation nhỏ nhất là 0.41 ở λ = 1. Lỗi báo cáo là lỗi **kiểm tra** của λ đó: 0.46. Không báo 0.41, vì tập validation đã được dùng để chọn.' },
        { type: 'order', stem: 'Sắp xếp quy trình đúng.', items: [
          { id: 'p1', text: 'Chia dữ liệu thành huấn luyện, validation, kiểm tra' },
          { id: 'p2', text: 'Tính trung bình, độ lệch chuẩn trên tập huấn luyện và chuẩn hóa cả ba tập bằng các số đó' },
          { id: 'p3', text: 'Học một mô hình Ridge trên tập huấn luyện đã chuẩn hóa cho mỗi λ' },
          { id: 'p4', text: 'So lỗi validation của các mô hình đã học và chọn λ' },
          { id: 'p5', text: 'Đo lỗi của mô hình được chọn trên tập kiểm tra, một lần' }
        ], answerOrder: ['p1', 'p2', 'p3', 'p4', 'p5'], explanation: 'Chia trước, chuẩn hóa sau. Tập kiểm tra chỉ dùng ở bước cuối.' },
        { type: 'single', stem: 'Nếu nhóm chọn λ theo lỗi **huấn luyện** (RSS trên 300 mẫu) thì điều gì xảy ra với lưới trên?', options: [
          { id: 'a', text: 'λ = 0.1 luôn nằm trong số tốt nhất, với bất kỳ dữ liệu nào', why: 'RSS huấn luyện không giảm khi λ tăng, nên λ nhỏ nhất không bao giờ thua.' },
          { id: 'b', text: 'λ = 1 được chọn, giống như khi dùng validation', why: 'Lỗi huấn luyện không có đáy ở giữa: nó chỉ đi lên hoặc giữ nguyên theo λ.' },
          { id: 'c', text: 'λ = 100 được chọn, vì phạt nặng nhất nên hàm mục tiêu nhỏ nhất', why: 'Phạt nặng làm RSS lớn hơn. Giá trị hàm mục tiêu của các λ khác nhau cũng không so với nhau được.' }
        ], answer: ['a'], explanation: 'Vì vậy lỗi huấn luyện không dùng để chọn λ được.' }
      ],
      explanation: `**Thang điểm gợi ý (10):** mỗi lỗi ở B1, B4, B5 kèm lý do 2 điểm (tổng 6); chọn lại λ = 1 và báo 0.46 2; viết lại quy trình 2. Dùng kiểm tra chéo thay cho tập validation, hoặc học lại trên huấn luyện + validation trước khi đo tập kiểm tra, cũng được chấp nhận.
**Lưu ý:** trên thực tế phải làm lại từ B1 nên các con số trong bảng sẽ thay đổi đôi chút; bảng ở đây chỉ dùng để luyện quy tắc chọn.
Nguồn: tình huống do Claude soạn, có tham khảo dạng câu 3.3 đề luyện 10-601 (CMU, 2025).`, ref: 'Bài 13 tr.10, 22, 24; Bài 3 tr.19' }
  ]
});
