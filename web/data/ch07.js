/* Bài 7 – Đánh giá và lựa chọn mô hình. Blueprint: design/ch07.md, design/ch07-nang-cao.md · Kiểm đáp án: node web/tools/check-ch07.js
   Câu hỏi do AI soạn từ slide L7; ref ghi số trang PDF. q24–q31, tl3, tl4 là phần nâng cao. */
DATA.add({
  id: 7, title: 'Đánh giá và lựa chọn mô hình',
  summary: 'Hold-out, phân tầng, cross-validation, bootstrap, chọn siêu tham số, ma trận nhầm lẫn, precision, recall, F1, micro/macro.',
  notes: [
    { title: '1. Đánh giá mô hình để làm gì',
      body: `Mô hình tốt là mô hình đoán đúng trên dữ liệu **chưa thấy**. Ta chỉ có tập D đã quan sát, nên phải giữ lại một phần D để giả làm dữ liệu mới.

**Hai việc khác nhau:**
• **Đánh giá (model assessment):** ước lượng chất lượng của một phương pháp, chỉ dựa trên D.
• **Lựa chọn (model selection):** chọn siêu tham số, vd λ của Ridge hay C của SVM, để hàm học được tổng quát hóa tốt.

**Hai thành phần của một đánh giá:** **chiến lược** (chia D thế nào) giúp kết quả đáng tin; **độ đo** (accuracy, F1…) biến chất lượng thành con số.

**Đánh đổi:** nhiều dữ liệu học thì mô hình thường tốt hơn; nhiều dữ liệu kiểm tra thì con số đáng tin hơn. D cố định nên được cái này mất cái kia.

Tóm tắt: đánh giá để biết tốt đến đâu, lựa chọn để biết dùng cấu hình nào.`,
      pitfalls: ['Lấy accuracy trên tập huấn luyện làm chất lượng của mô hình. Mô hình học thuộc lòng đạt 100% ở đó.',
        'Lẫn chiến lược với độ đo: 10-fold là chiến lược, F1 là độ đo; một thí nghiệm cần cả hai.'] },
    { title: '2. Chia một lần: hold-out và phân tầng',
      body: `**Hold-out:** chia ngẫu nhiên D thành D_{train} và D_{test} **không giao nhau**, phổ biến là 2/3 và 1/3. Hợp khi D lớn.

**Vấn đề:** D nhỏ hoặc lệch lớp thì chia ngẫu nhiên có thể làm một lớp gần như biến mất khỏi D_{train}.

**Phân tầng (stratified sampling):** chia ngẫu nhiên **trong từng lớp**, rồi gộp lại. Tỉ lệ lớp ở D_{train} giống ở D.

**Ví dụ:** D có 90 mẫu lớp A, 9 mẫu lớp B, chia 2/3–1/3 phân tầng:
\`\`\`
         D_train   D_test
A          60        30
B           6         3
\`\`\`
Tóm tắt: hold-out nhanh nhưng phụ thuộc may rủi của một lần chia; phân tầng bớt rủi ro về tỉ lệ lớp.`,
      pitfalls: ['Phân tầng cần nhãn lớp, nên không áp dụng trực tiếp cho hồi quy và học không giám sát (tr.9).',
        'Phân tầng **giữ nguyên** tỉ lệ lớp của D, không làm các lớp cân bằng nhau.'] },
    { title: '3. Chia nhiều lần: hold-out lặp, K-fold, leave-one-out',
      body: `**Hold-out lặp:** chia ngẫu nhiên n lần, lấy trung bình. Các tập kiểm tra có thể trùng nhau: mẫu này được kiểm tra nhiều lần, mẫu kia không lần nào.

**K-fold cross-validation:** chia D thành K phần bằng nhau, không giao nhau. Chạy K lượt; mỗi lượt một phần để kiểm tra, K − 1 phần còn lại để học. Lấy trung bình K kết quả. Thường K = 10 hoặc 5; nên kết hợp với phân tầng.

**Leave-one-out (LOO):** K-fold với K = |D|. Mỗi lượt kiểm tra đúng một mẫu.

**Ví dụ với 100 mẫu:**
\`\`\`
              số lần học   cỡ tập học   cỡ tập kiểm tra
10-fold           10           90              10
LOO              100           99               1
\`\`\`
**Chọn thế nào:** D lớn → hold-out; D vừa hoặc nhỏ → K-fold; D rất nhỏ và học nhanh → LOO.

Tóm tắt: K-fold cho mỗi mẫu được kiểm tra đúng một lần.`,
      pitfalls: ['Trong K-fold, tập **học** gồm K − 1 phần, không phải một phần.',
        'LOO không có ngẫu nhiên ở cách chia (tr.12). Bản thân thuật toán học vẫn có thể ngẫu nhiên.',
        'Quên trộn dữ liệu trước khi chia. File xếp theo lớp sẽ cho các phần lệch hẳn nhau.'] },
    { title: '4. Bootstrap',
      body: `Các cách trên không cho một mẫu xuất hiện hai lần trong tập học. Bootstrap thì có.

**Cách làm:** D có n mẫu. Rút **có hoàn lại** n lần để được D_{train}; D_{test} là các mẫu của D **không được rút lần nào**.

**Bao nhiêu mẫu không được rút?** Một lần rút bỏ qua mẫu x với xác suất 1 − 1/n; n lần độc lập:
\`\`\`math
P(x không được rút) = (1 − 1/n)^{n} → 1/e ≈ 0.368
\`\`\`
Vậy khi n lớn, D_{train} chứa khoảng 63.2% số mẫu khác nhau của D, còn 36.8% để kiểm tra.

Tóm tắt: tập học vẫn đủ n mẫu (tính cả lặp), hợp với D nhỏ.`,
      pitfalls: ['Đếm cỡ D_{train} mà bỏ các lần lặp: |D_{train}| luôn bằng n.',
        '63.2% là giá trị **trung bình** khi n lớn. Với n = 5 là 67.2%, và từng lần rút cụ thể còn dao động.'] },
    { title: '5. Chọn siêu tham số rồi mới đánh giá',
      body: `Siêu tham số phải đặt trước khi học, nên cần một tập riêng để thử: tập **validation** T_{valid}.

**Quy trình đủ (tr.17):**
1) Chọn tập giá trị S cần thử và độ đo P.
2) Chia D thành D_{train}, T_{valid}, T_{test} không giao nhau.
3) Với mỗi λ ∈ S: học trên D_{train}, đo trên T_{valid} được P_{λ}.
4) Chọn λ* có P_{λ} tốt nhất.
5) Học lại trên D_{train} ∪ T_{valid} với λ*.
6) Đo trên T_{test}. **Đây** là con số để báo cáo.

**Vì sao không báo số đo trên T_{valid}?** P_{λ*} là số cao nhất trong nhiều số, nên thường cao hơn thực tế một chút.

**Đếm số lần học:** thử |S| giá trị bằng K-fold rồi học lại một lần thì tốn |S| · K + 1 lần. Ví dụ 3 giá trị, 5-fold: 16 lần.

Tóm tắt: train để học, validation để chọn, test để chấm và chỉ dùng một lần.`,
      pitfalls: ['Xem kết quả trên T_{test} rồi quay lại đổi λ: T_{test} đã thành tập validation.',
        'Tính thống kê chuẩn hóa hoặc chọn thuộc tính trên **cả D** trước khi chia: thông tin của tập kiểm tra đã lọt vào lúc học.',
        'Slide tr.16 viết `n_estimates`; trong scikit-learn tham số tên là `n_estimators`.'] },
    { title: '6. Ma trận nhầm lẫn, precision, recall, F1',
      body: `**Accuracy** = số dự đoán đúng / tổng số dự đoán. **Hồi quy** dùng MAE, là độ đo **lỗi** nên càng nhỏ càng tốt:
\`\`\`math
MAE = (1 / |D_{test}|) · Σ_{x} |o(x) − y(x)|
\`\`\`
**Ma trận nhầm lẫn** (hàng = nhãn thật, cột = nhãn đoán). Với lớp c_{i}: TP_{i} là ô chéo; FN_{i} là phần còn lại của **hàng** i; FP_{i} là phần còn lại của **cột** i.
\`\`\`math
Precision = TP / (TP + FP)      trong các mẫu được đoán là c_{i}, bao nhiêu đúng
Recall = TP / (TP + FN)      trong các mẫu thật sự thuộc c_{i}, bắt được bao nhiêu
F_{1} = 2 · P · R / (P + R)      trung bình điều hòa
\`\`\`
**Ví dụ:** lớp thư rác có TP = 30, FP = 10, FN = 20.
\`\`\`math
P = 30/40 = 0.75;  R = 30/50 = 0.6;  F_{1} = 2 · 0.75 · 0.6 / 1.35 = 0.667
\`\`\`
Tóm tắt: F_{1} nghiêng về số **nhỏ** hơn, chỉ lớn khi cả P và R đều lớn. Gộp về một số còn giúp so hai mô hình khi một bên hơn về P, bên kia hơn về R.`,
      pitfalls: ['Đảo P với R. Mẹo nhớ: precision chia cho **cột** (đã đoán), recall chia cho **hàng** (có thật).',
        'Slide tr.20 ghi mỗi ô ngoài đường chéo là FN **hoặc** FP. Thật ra ô ở hàng i, cột j vừa là FN của lớp i vừa là FP của lớp j.',
        'Tài liệu khác có thể đặt hàng là nhãn đoán. Luôn đọc chú thích trước khi tính.'] },
    { title: '7. Micro, macro và lớp lệch',
      body: `Có P và R của từng lớp rồi, muốn một số chung thì có hai cách.

**Micro:** cộng TP, FP, FN của mọi lớp rồi mới chia. Mỗi **dự đoán** một phiếu, lớp đông quyết định.
**Macro:** tính P, R từng lớp rồi lấy trung bình cộng. Mỗi **lớp** một phiếu, lớp hiếm nặng ngang lớp đông.

**Ví dụ:** lớp A có 90 mẫu, đoán đúng 90; lớp B có 10 mẫu, đoán đúng 2.
\`\`\`math
micro-R = 92/100 = 0.92;  macro-R = (1 + 0.2) / 2 = 0.6
\`\`\`
**Tính chất:** khi mỗi mẫu có đúng một nhãn thật và một nhãn đoán, mỗi lần sai sinh ra một FP và một FN. Vì vậy micro-P = micro-R = accuracy.

**Lớp lệch:** 1% bệnh nhân có bệnh thì đoán "khỏe" cho mọi người đã đạt accuracy 99%. Hãy xem recall, precision của lớp hiếm hoặc macro.

Tóm tắt: micro cao mà macro thấp là dấu hiệu mô hình kém ở lớp hiếm.`,
      pitfalls: ['Chỉ báo accuracy khi lớp lệch.',
        'Lớp không được đoán lần nào có P = 0/0. Trong web này quy ước tính là 0 và lớp đó **vẫn** được đếm khi lấy macro; bỏ nó ra sẽ làm macro cao giả tạo.'] },
    { title: '8. Đường cong học và các tiêu chí khác',
      body: `**Đường cong học** vẽ chất lượng theo **số mẫu học**.
• Còn dốc lên ở cuối: thêm dữ liệu nhiều khả năng còn có ích.
• Đã phẳng: thêm dữ liệu cùng loại khó giúp thêm, nên nghĩ tới mô hình hoặc thuộc tính khác.

**Trong slide** (1135 tin, 10 lớp, 10-fold): rừng 100 và 250 cây gần như nhau, đều hơn 20 cây (tr.16); SVM hơn rừng ở phần lớn các cỡ tập học (tr.24); SVM với C = 0.1 kém hẳn C từ 1 trở lên (tr.26).

**Ngoài accuracy (tr.18):**
\`\`\`
Efficiency   (hiệu quả)       thời gian, bộ nhớ khi học và dự đoán
Robustness   (chống nhiễu)    chịu được nhiễu, lỗi, giá trị thiếu
Scalability  (khả mở)         hiệu năng thay đổi thế nào theo cỡ tập học
Complexity   (độ phức tạp)    độ phức tạp của hàm học được
\`\`\`
Tóm tắt: "mô hình nào tốt hơn" phải kèm "với bao nhiêu dữ liệu và theo độ đo nào".`,
      pitfalls: ['Kết luận từ một cỡ dữ liệu rồi áp dụng cho mọi cỡ: thứ hạng hai mô hình có thể đảo.',
        'Kéo dài đường cong ra ngoài vùng đã đo rồi coi là chắc chắn.',
        'Lẫn scalability (theo cỡ dữ liệu) với efficiency (thời gian, bộ nhớ).'] }
  ],
  questions: [
    { id: 'ch07-q01', type: 'single', level: 1, tags: ['chon-mo-hinh'],
      stem: 'Theo slide, **đánh giá mô hình** (model assessment) và **lựa chọn mô hình** (model selection) khác nhau ở điểm nào?',
      options: [
        { id: 'a', text: 'Đánh giá là ước lượng chất lượng của phương pháp; lựa chọn là tìm bộ siêu tham số để hàm học được tổng quát hóa tốt', why: 'Đúng định nghĩa ở tr.6 và tr.14.' },
        { id: 'b', text: 'Đánh giá là tìm bộ siêu tham số tốt; lựa chọn là ước lượng chất lượng của phương pháp đã có', why: 'Đảo hai khái niệm.' },
        { id: 'c', text: 'Đánh giá dùng chứng minh toán học; lựa chọn dùng thực nghiệm trên một hoặc nhiều tập dữ liệu', why: 'Đó là phân biệt đánh giá lý thuyết với đánh giá thực nghiệm (tr.5).' },
        { id: 'd', text: 'Đánh giá đo trên tập huấn luyện; lựa chọn đo trên tập kiểm tra để có con số khách quan', why: 'Cả hai phải đo trên dữ liệu không dùng để học, và không được chọn theo tập kiểm tra.' }
      ], answer: ['a'],
      explanation: 'Hai việc cần hai tập riêng: T_{valid} để lựa chọn, T_{test} để đánh giá.', ref: 'Bài 7 tr.6, 14' },

    { id: 'ch07-q02', type: 'table', level: 2, tags: ['do-do'],
      stem: 'Mỗi phép đo dưới đây nhắm vào tiêu chí nào trong slide?\nMã: `A` = Accuracy, `E` = Efficiency, `R` = Robustness, `S` = Scalability, `C` = Complexity.',
      corner: 'Phép đo', rows: ['Xóa ngẫu nhiên 8% giá trị thuộc tính, xem chất lượng giảm bao nhiêu', 'Đo bộ nhớ và số mili giây cho một lần dự đoán', 'Đếm số nút của cây học được', 'Vẽ chất lượng khi tập học tăng từ 100 lên 10000 mẫu', 'Đếm được 93 dự đoán đúng trên 100 mẫu kiểm tra'], cols: ['Mã'],
      mode: 'text', answer: { '0|0': 'R', '1|0': 'E', '2|0': 'C', '3|0': 'S', '4|0': 'A' },
      explanation: 'Robustness là chịu được nhiễu, lỗi, giá trị thiếu. Efficiency là chi phí thời gian và bộ nhớ. Complexity nói về **hàm học được**. Scalability theo slide là quan hệ giữa hiệu năng và cỡ tập học.', ref: 'Bài 7 tr.18' },

    { id: 'ch07-q03', type: 'multi', level: 2, partial: true, tags: ['chon-mo-hinh'],
      stem: 'Những phát biểu nào **đúng** về việc đánh giá một phương pháp học máy?',
      options: [
        { id: 'a', text: 'Dùng nhiều mẫu kiểm tra hơn thì kết quả đánh giá đáng tin hơn', why: 'Slide tr.4. Ít mẫu kiểm tra thì con số dao động mạnh.' },
        { id: 'b', text: 'Có nhiều dữ liệu học hơn thì phương pháp thường cho kết quả tốt hơn', why: 'Slide tr.4 ghi “often improves”: thường, không phải luôn luôn.' },
        { id: 'c', text: 'Với D cố định, hold-out phải đánh đổi giữa hai điều trên', why: 'Hai tập không giao nhau nên tập kiểm tra lớn lên thì tập học nhỏ đi.' },
        { id: 'd', text: 'Tập huấn luyện lớn nhất nên accuracy trên đó là ước lượng đáng tin nhất', why: 'Mô hình đã thấy các mẫu này. Nhiều mẫu không bù được việc chúng không phải dữ liệu mới.' },
        { id: 'e', text: 'Đánh giá lý thuyết cần một tập kiểm tra và một độ đo', why: 'Đó là đánh giá thực nghiệm. Đánh giá lý thuyết dùng chứng minh toán học (tr.5).' }
      ], answer: ['a', 'b', 'c'],
      explanation: 'Cross-validation giảm bớt sự đánh đổi ở ý c: mẫu nào cũng có lúc dùng để học và có lúc dùng để kiểm tra.', ref: 'Bài 7 tr.4–5, 8' },

    { id: 'ch07-q04', type: 'table', level: 2, tags: ['kiem-tra-cheo', 'bootstrap'],
      stem: 'Mỗi mô tả ứng với kỹ thuật nào?\nMã: `H` = hold-out một lần, `S` = phân tầng, `R` = hold-out lặp, `K` = K-fold với K = 10, `L` = leave-one-out, `B` = bootstrap. Mỗi mã dùng đúng một lần.',
      corner: 'Mô tả', rows: ['Chạy 10 lượt, mỗi mẫu của D được kiểm tra đúng một lần', 'Chỉ chia ngẫu nhiên một lần, hợp khi D rất lớn', 'Tập học có thể chứa cùng một mẫu nhiều lần', 'Mỗi lượt chỉ kiểm tra một mẫu; cách chia không có ngẫu nhiên', 'Chia ngẫu nhiên riêng trong từng lớp', 'Chia ngẫu nhiên nhiều lần rồi lấy trung bình; hai tập kiểm tra có thể trùng mẫu'], cols: ['Mã'],
      mode: 'text', answer: { '0|0': 'K', '1|0': 'H', '2|0': 'B', '3|0': 'L', '4|0': 'S', '5|0': 'R' },
      explanation: 'K-fold và hold-out lặp đều chạy nhiều lượt. Khác biệt: các phần kiểm tra của K-fold **không giao nhau** và phủ hết D, còn hold-out lặp thì không bảo đảm điều đó.', ref: 'Bài 7 tr.8–13' },

    { id: 'ch07-q05', type: 'single', level: 2, tags: ['kiem-tra-cheo'],
      stem: 'Vì sao slide nói phân tầng không áp dụng (trực tiếp) được cho bài toán hồi quy?',
      options: [
        { id: 'a', text: 'Nhãn là số liên tục nên không có các lớp để chia riêng từng lớp', why: 'Phân tầng định nghĩa bằng “với mỗi lớp của D, chia thành hai phần”.' },
        { id: 'b', text: 'Tập dữ liệu hồi quy thường quá nhỏ để chia thành hai phần', why: 'Cỡ dữ liệu không liên quan. Hồi quy vẫn dùng hold-out và K-fold bình thường.' },
        { id: 'c', text: 'Hồi quy đánh giá bằng MAE nên không cần giữ lại tập kiểm tra', why: 'MAE vẫn phải tính trên tập kiểm tra (tr.19).' },
        { id: 'd', text: 'Phân tầng làm các lớp cân bằng, còn hồi quy cần giữ phân bố gốc', why: 'Phân tầng **giữ** tỉ lệ lớp của D, không làm cân bằng.' }
      ], answer: ['a'],
      explanation: 'Học không giám sát cũng vậy: không có nhãn lớp. Trong thực tế có thể chia nhãn liên tục thành vài khoảng rồi phân tầng theo khoảng; đó là cách biến đổi thêm, ngoài slide.', ref: 'Bài 7 tr.9' },

    { id: 'ch07-q06', type: 'table', level: 2, tags: ['kiem-tra-cheo'],
      stem: 'D có 240 mẫu: lớp A 150, lớp B 60, lớp C 30. Dùng **5-fold có phân tầng**. Ở mỗi lượt, mỗi lớp có bao nhiêu mẫu trong phần kiểm tra và trong tập học?',
      corner: 'Lớp', rows: ['A', 'B', 'C'], cols: ['Phần kiểm tra', 'Tập học'],
      mode: 'num', tol: 0, answer: { '0|0': 30, '0|1': 120, '1|0': 12, '1|1': 48, '2|0': 6, '2|1': 24 },
      explanation: 'Mỗi lớp được chia đều cho 5 phần: 150/5 = 30, 60/5 = 12, 30/5 = 6; tập học là 4 phần còn lại. Mỗi phần có 48 mẫu, tỉ lệ 30 : 12 : 6 đúng bằng 150 : 60 : 30. Phân tầng không chia đều 16 mẫu cho mỗi lớp.', ref: 'Bài 7 tr.9, 11' },

    { id: 'ch07-q07', type: 'table', level: 3, tags: ['kiem-tra-cheo'],
      stem: 'D có 600 mẫu. Với mỗi kỹ thuật, cho biết số lần phải học mô hình, cỡ tập học và cỡ tập kiểm tra **ở mỗi lượt**. Chỉ tính các lượt đánh giá, không học lại trên D.',
      corner: 'Kỹ thuật', rows: ['5-fold', 'Leave-one-out', 'Hold-out lặp 8 lần, chia 2/3–1/3'], cols: ['Số lần học', 'Cỡ tập học', 'Cỡ tập kiểm tra'],
      mode: 'num', tol: 0, answer: { '0|0': 5, '0|1': 480, '0|2': 120, '1|0': 600, '1|1': 599, '1|2': 1, '2|0': 8, '2|1': 400, '2|2': 200 },
      explanation: '5-fold: mỗi phần 600/5 = 120, học trên 4 phần còn lại. LOO: 600 lượt, mỗi lượt bỏ ra một mẫu. Hold-out lặp: tổng cộng có 8 · 200 = 1600 lượt kiểm tra trên 600 mẫu, nên chắc chắn có mẫu bị kiểm tra nhiều lần.', ref: 'Bài 7 tr.8, 10–12' },

    { id: 'ch07-q08', type: 'single', level: 2, tags: ['kiem-tra-cheo'],
      stem: 'So với hold-out lặp 10 lần, 10-fold cross-validation bảo đảm thêm điều gì?',
      options: [
        { id: 'a', text: 'Mỗi mẫu của D được dùng để kiểm tra đúng một lần', why: '10 phần không giao nhau và phủ hết D, mỗi phần kiểm tra một lượt.' },
        { id: 'b', text: 'Tập học của hai lượt bất kỳ không có mẫu chung', why: 'Hai tập học của 10-fold chung nhau 8 phần. Chỉ các tập **kiểm tra** là rời nhau.' },
        { id: 'c', text: 'Không cần lấy trung bình, vì các lượt cho cùng kết quả', why: 'Các lượt vẫn cho kết quả khác nhau và phải lấy trung bình.' },
        { id: 'd', text: 'Số lần học mô hình ít hơn, vì các phần không trùng nhau', why: 'Cả hai đều học 10 lần.' }
      ], answer: ['a'],
      explanation: 'Slide tr.11 nêu nhược điểm của hold-out lặp: các tập chồng lên nhau nên có phần thừa. K-fold bỏ được sự chồng lấn ở tập kiểm tra.', ref: 'Bài 7 tr.10–11' },

    { id: 'ch07-q09', type: 'table', level: 3, tags: ['bootstrap'],
      stem: 'D có 10 mẫu đánh số 1 đến 10. Một lần bootstrap rút được lần lượt:\n**3, 7, 7, 1, 9, 3, 10, 3, 6, 1**\nĐiền kết quả. Cột D_{test} nhập các chỉ số, ngăn bằng dấu phẩy.',
      corner: '', rows: ['Lần rút này'], cols: ['|D_{train}|', 'Số mẫu khác nhau trong D_{train}', 'D_{test}'],
      mode: 'num', tol: 0, modes: { '0|2': 'set' }, answer: { '0|0': 10, '0|1': 6, '0|2': '{2, 4, 5, 8}' }, placeholder: { '0|2': 'vd {1, 2}' },
      explanation: 'D_{train} giữ cả các lần lặp nên có đủ 10 mẫu, trong đó 6 mẫu khác nhau: 1, 3, 6, 7, 9, 10. D_{test} gồm 4 mẫu không được rút. Tỉ lệ 40% gần với 36.8% nhưng không bằng: 36.8% là trung bình khi n lớn.', ref: 'Bài 7 tr.13' },

    { id: 'ch07-q10', type: 'table', level: 3, tags: ['bootstrap'],
      stem: 'Bootstrap rút có hoàn lại n lần từ n mẫu. Tính xác suất để **một mẫu cho trước không được rút lần nào**, làm tròn 3 chữ số.',
      corner: 'Cỡ của D', rows: ['n = 2', 'n = 5', 'n = 1000'], cols: ['Xác suất'],
      mode: 'num', tol: 0.002, answer: { '0|0': 0.25, '1|0': 0.328, '2|0': 0.368 },
      explanation: `Mỗi lần rút bỏ qua mẫu đó với xác suất 1 − 1/n; n lần rút độc lập nên nhân lại:
\`\`\`math
n = 2: (1/2)^{2} = 0.25;   n = 5: (4/5)^{5} = 0.328;   n = 1000: (0.999)^{1000} = 0.368
\`\`\`
Giới hạn là 1/e ≈ 0.368, nguồn gốc của con số 36.8% trong slide. Ra 0.5, 0.8 là do quên lũy thừa n.`, ref: 'Bài 7 tr.13' },

    { id: 'ch07-q11', type: 'order', level: 2, tags: ['chon-mo-hinh'],
      stem: 'Sắp xếp các bước của quy trình **vừa chọn siêu tham số λ vừa đánh giá** phương pháp.',
      items: [
        { id: 's1', text: 'Chọn tập giá trị S của λ và độ đo P' },
        { id: 's2', text: 'Chia D thành D_{train}, T_{valid}, T_{test} không giao nhau' },
        { id: 's3', text: 'Với mỗi λ ∈ S: học trên D_{train}, đo trên T_{valid} được P_{λ}' },
        { id: 's4', text: 'Chọn λ* ứng với P_{λ} tốt nhất' },
        { id: 's5', text: 'Học lại trên D_{train} ∪ T_{valid} với λ*' },
        { id: 's6', text: 'Đo hệ thống vừa học trên T_{test}' }
      ], answerOrder: ['s1', 's2', 's3', 's4', 's5', 's6'],
      explanation: 'T_{test} chỉ xuất hiện ở bước cuối. Học lại ở bước 5 để tận dụng cả dữ liệu validation, lúc đó đã xong nhiệm vụ chọn λ.', ref: 'Bài 7 tr.17' },

    { id: 'ch07-q12', type: 'single', level: 3, tags: ['chon-mo-hinh'],
      stem: 'D đã chia thành D_{train}, T_{valid}, T_{test}. Một sinh viên đo accuracy của mô hình (học trên D_{train}) ở **cả ba** tập. Làm theo quy trình của slide thì chọn λ nào và báo cáo con số nào?',
      lang: 'none',
      code: `λ       train   valid   test
0.01    0.99    0.81    0.84
0.1     0.95    0.86    0.83
1       0.90    0.84    0.87
10      0.72    0.71    0.70`,
      options: [
        { id: 'a', text: 'λ = 0.1; học lại trên D_{train} ∪ T_{valid} rồi báo accuracy đo trên T_{test}', why: 'Validation cao nhất ở 0.1; con số báo cáo lấy từ tập chưa tham gia chọn.' },
        { id: 'b', text: 'λ = 0.1; báo 0.86 vì đó là accuracy cao nhất trên T_{valid}', why: 'Chọn đúng λ, nhưng 0.86 là số lớn nhất trong bốn số nên có xu hướng lạc quan.' },
        { id: 'c', text: 'λ = 1; báo 0.87 vì tập kiểm tra phản ánh đúng nhất dữ liệu mới', why: 'Chọn theo T_{test} thì T_{test} không còn là dữ liệu mới, 0.87 cũng thành lạc quan.' },
        { id: 'd', text: 'λ = 0.01; học lại trên cả D rồi báo accuracy đo trên D_{train}', why: 'Chọn theo tập huấn luyện sẽ ưu tiên mô hình khớp quá mức.' }
      ], answer: ['a'],
      explanation: 'Đáng ra không nên nhìn cột test trước khi chọn xong. Việc λ = 1 có test cao hơn không phải lý do đổi lựa chọn.', ref: 'Bài 7 tr.14, 17' },

    { id: 'ch07-q13', type: 'table', level: 3, tags: ['chon-mo-hinh', 'kiem-tra-cheo'],
      stem: 'D có 200 mẫu. Cần chọn đồng thời C (4 giá trị) và kernel (3 loại) cho SVM bằng cách thử **mọi cặp**, sau đó học lại **một lần** trên D với cặp tốt nhất. Tổng cộng phải học mô hình bao nhiêu lần, tính cả lần học lại?',
      corner: 'Cách đo mỗi cặp', rows: ['Hold-out một lần', '10-fold', 'Leave-one-out'], cols: ['Tổng số lần học'],
      mode: 'num', tol: 0, answer: { '0|0': 13, '1|0': 121, '2|0': 2401 },
      explanation: 'Có 4 · 3 = 12 cặp. Hold-out: 12 + 1 = 13. 10-fold: 12 · 10 + 1 = 121. LOO: 12 · 200 + 1 = 2401. Vì vậy LOO chỉ hợp với D nhỏ và mô hình học nhanh.', ref: 'Bài 7 tr.11–12, 15' },

    { id: 'ch07-q14', type: 'single', level: 4, tags: ['kiem-tra-cheo'],
      stem: 'File dữ liệu có 90 mẫu, **xếp theo lớp**: 30 mẫu A, rồi 30 mẫu B, rồi 30 mẫu C. Một người chạy 3-fold, phần 1 là 30 dòng đầu, phần 2 là 30 dòng giữa, phần 3 là 30 dòng cuối, không trộn. Bộ phân lớp chỉ có thể đoán các lớp nó đã thấy khi học. Accuracy trung bình và cách sửa đúng là gì?',
      options: [
        { id: 'a', text: '0%; trộn dữ liệu trước khi chia, hoặc dùng 3-fold phân tầng', why: 'Lượt nào lớp kiểm tra cũng vắng mặt hoàn toàn trong tập học. Lỗi ở cách chia nên sửa cách chia.' },
        { id: 'b', text: '0%; đổi sang một bộ phân lớp mạnh hơn, vì mô hình hiện tại không học được gì', why: 'Con số đúng nhưng chẩn đoán sai: mô hình nào cũng được 0% với cách chia này.' },
        { id: 'c', text: 'Khoảng 33%; tăng số lượt lên và lấy trung bình để kết quả bớt dao động', why: '33% là khi đoán bừa giữa ba lớp. Ở đây lớp đúng không bao giờ được đoán.' },
        { id: 'd', text: 'Khoảng 67%; không cần sửa, vì mỗi lượt vẫn học được hai trong ba lớp', why: 'Học được hai lớp, nhưng lại chỉ kiểm tra trên lớp thứ ba.' }
      ], answer: ['a'],
      explanation: 'Bước 1: phần kiểm tra của mỗi lượt chỉ có một lớp, và lớp đó không có trong tập học → sai hết. Bước 2: nguyên nhân là tập học không đại diện cho D, đúng vấn đề mà phân tầng giải quyết. Slide tr.11 cũng khuyên kết hợp K-fold với phân tầng.', ref: 'Bài 7 tr.9, 11' },

    { id: 'ch07-q15', type: 'table', level: 2, tags: ['do-do'],
      stem: 'Ma trận nhầm lẫn 10 lớp trong slide tr.20: **hàng = nhãn thật, cột = nhãn đoán**. Tìm TP, FP, FN của lớp 1 và lớp 2.',
      lang: 'none',
      code: `thật\\đoán   0   1   2   3   4   5   6   7   8   9
0          22   0   1   0   2   0   0   1   0   0
1           1   8   4   0   0   1   0   0   0   0
2           0   0  35   1   0   2   0   1   0   0
3           0   0   1  12   0   0   0   0   0   0
4           0   0   0   0  27   1   0   0   0   0
5           0   0   0   0   0  56   0   1   0   0
6           0   0   0   0   0   1  11   0   0   0
7           1   0   0   0   0   0   0  30   0   0
8           0   0   0   0   0   0   0   0  37   0
9           0   0   0   0   0   0   0   1   0  10`,
      corner: 'Lớp', rows: ['1', '2'], cols: ['TP', 'FP', 'FN'],
      mode: 'num', tol: 0, answer: { '0|0': 8, '0|1': 0, '0|2': 6, '1|0': 35, '1|1': 6, '1|2': 4 },
      explanation: 'TP là ô chéo. FP cộng theo **cột** (bỏ ô chéo): cột 2 có 1 + 4 + 1 = 6. FN cộng theo **hàng**: hàng 1 có 1 + 4 + 1 = 6, hàng 2 có 1 + 2 + 1 = 4. Lớp 1 không có FP: hễ đoán là 1 thì đúng, nhưng bỏ sót 6 trong 14 mẫu.', ref: 'Bài 7 tr.20' },

    { id: 'ch07-q16', type: 'table', level: 3, tags: ['do-do'],
      stem: 'Ma trận nhầm lẫn của một bộ phân lớp ba lớp, **hàng = nhãn thật, cột = nhãn đoán**. Tính precision, recall và F_{1} của từng lớp, làm tròn **3 chữ số**.',
      lang: 'none',
      code: `thật\\đoán    A    B    C
A           40    8    2
B            5   22    3
C            3   10    7`,
      corner: 'Lớp', rows: ['A', 'B', 'C'], cols: ['Precision', 'Recall', 'F_{1}'],
      mode: 'num', tol: 0.002, answer: { '0|0': 0.833, '0|1': 0.8, '0|2': 0.816, '1|0': 0.55, '1|1': 0.733, '1|2': 0.629, '2|0': 0.583, '2|1': 0.35, '2|2': 0.438 },
      explanation: `Precision chia cho tổng **cột** (48, 40, 12), recall chia cho tổng **hàng** (50, 30, 20).
\`\`\`math
A: P = 40/48 = 0.833;  R = 40/50 = 0.800;  F_{1} = 0.816
B: P = 22/40 = 0.550;  R = 22/30 = 0.733;  F_{1} = 0.629
C: P = 7/12 = 0.583;  R = 7/20 = 0.350;  F_{1} = 0.438
\`\`\`
Kiểm nhanh: F_{1} = 2 · TP / (tổng hàng + tổng cột), vd lớp C: 14/32 = 0.438. Ra 0.467 ở lớp C là do lấy trung bình cộng của P và R.`, ref: 'Bài 7 tr.20–21, 23' },

    { id: 'ch07-q17', type: 'table', level: 3, tags: ['do-do', 'lop-lech'],
      stem: 'Một bộ phân lớp ba lớp, mỗi mẫu có đúng một nhãn thật và một nhãn đoán. Số đếm từng lớp cho bên dưới. Tính precision và recall trung bình theo hai cách, làm tròn **3 chữ số**.',
      lang: 'none',
      code: `Lớp    TP   FP   FN
c1     90   12   10
c2      6    2   14
c3      4   16    6`,
      corner: 'Cách lấy trung bình', rows: ['Micro', 'Macro'], cols: ['Precision', 'Recall'],
      mode: 'num', tol: 0.002, answer: { '0|0': 0.769, '0|1': 0.769, '1|0': 0.611, '1|1': 0.533 },
      explanation: `\`\`\`math
micro-P = (90 + 6 + 4) / (102 + 8 + 20) = 100/130 = 0.769
micro-R = 100 / (100 + 20 + 10) = 0.769
macro-P = (0.8824 + 0.75 + 0.2) / 3 = 0.611
macro-R = (0.9 + 0.3 + 0.4) / 3 = 0.533
\`\`\`
Hai số micro bằng nhau không phải tình cờ: phân lớp đơn nhãn thì ΣFP = ΣFN = số mẫu bị sai, nên micro-P = micro-R = accuracy. Macro thấp hơn nhiều vì c2, c3 kém mà mỗi lớp vẫn được một phiếu.`, ref: 'Bài 7 tr.22' },

    { id: 'ch07-q18', type: 'multi', level: 2, partial: true, tags: ['do-do'],
      stem: 'Những phát biểu nào **đúng** về F_{1}? (P, R > 0)',
      options: [
        { id: 'a', text: 'F_{1} nằm gần số nhỏ hơn trong hai số P và R', why: 'Trung bình điều hòa bị số nhỏ kéo xuống (tr.23).' },
        { id: 'b', text: 'F_{1} không bao giờ lớn hơn trung bình cộng của P và R', why: 'Trung bình điều hòa ≤ trung bình cộng, bằng nhau chỉ khi P = R.' },
        { id: 'c', text: 'F_{1} = 0.95 thì cả P và R đều trên 0.9', why: 'Dù một số bằng 1, số kia phải bằng F/(2 − F) = 0.95/1.05 ≈ 0.905.' },
        { id: 'd', text: 'P = 1 và R = 0.1 cho F_{1} = 0.55', why: '0.55 là trung bình cộng. F_{1} = 2 · 1 · 0.1 / 1.1 = 0.182.' },
        { id: 'e', text: 'Accuracy cao thì F_{1} của mọi lớp đều cao', why: 'Lớp hiếm có thể bị bỏ sót hết mà accuracy gần như không đổi.' }
      ], answer: ['a', 'b', 'c'],
      explanation: 'F_{1} gộp P và R thành một số để dễ so sánh, và không cho phép số này bù cho số kia: chỉ đoán một mẫu chắc chắn nhất thì P có thể bằng 1 nhưng F_{1} vẫn thấp.', ref: 'Bài 7 tr.23' },

    { id: 'ch07-q19', type: 'table', level: 2, tags: ['do-do'],
      stem: 'Hai mô hình hồi quy được đo trên 5 mẫu kiểm tra. Tính MAE của từng mô hình.',
      lang: 'none',
      code: `y (thật)        10   14    7   20    9
Mô hình 1       12   13    7   15   11
Mô hình 2       11   12    9   22    8`,
      corner: 'Mô hình', rows: ['1', '2'], cols: ['MAE'],
      mode: 'num', tol: 0.01, answer: { '0|0': 2, '1|0': 1.6 },
      explanation: 'Mô hình 1: (2 + 1 + 0 + 5 + 2)/5 = 2. Mô hình 2: (1 + 2 + 2 + 2 + 1)/5 = 1.6. MAE là **lỗi** nên mô hình 2 tốt hơn theo độ đo này. Quên giá trị tuyệt đối thì mô hình 1 ra −0.4, vì sai số dương và âm triệt tiêu.', ref: 'Bài 7 tr.19' },

    { id: 'ch07-q20', type: 'single', level: 3, tags: ['do-do', 'lop-lech'],
      stem: 'Sàng lọc 1000 người, trong đó 20 người có bệnh. Mục tiêu chính là **không bỏ sót người bệnh**; người bị báo nhầm sẽ được xét nghiệm lại.\n• Mô hình A đoán “khỏe” cho mọi người.\n• Mô hình B đoán “bệnh” cho 62 người, trong đó 16 người có bệnh thật.\nNên chọn mô hình nào?',
      options: [
        { id: 'a', text: 'B, vì recall của lớp bệnh là 0.8 trong khi A là 0, dù accuracy của A cao hơn', why: 'B bắt được 16/20. Accuracy: A 98%, B 95%.' },
        { id: 'b', text: 'A, vì accuracy 98% cao hơn 95% của B', why: '98% chỉ phản ánh tỉ lệ người khỏe. A bỏ sót cả 20 người bệnh.' },
        { id: 'c', text: 'A, vì A không báo nhầm ai nên precision của lớp bệnh là 100%', why: 'A không đoán “bệnh” lần nào: precision là 0/0, không phải 100%.' },
        { id: 'd', text: 'Không chọn được, vì lớp bệnh quá ít nên mọi độ đo đều vô nghĩa', why: '20 mẫu làm ước lượng kém chắc chắn, nhưng 16/20 so với 0/20 vẫn cho thấy khác biệt rõ.' }
      ], answer: ['a'],
      explanation: 'B: TP = 16, FN = 4, FP = 46, TN = 934 → accuracy 950/1000 = 95%, recall 0.8, precision 16/62 = 0.258. Precision thấp chấp nhận được vì đề cho phép xét nghiệm lại; mục tiêu khác thì lựa chọn có thể khác.', ref: 'Bài 7 tr.19–21' },

    { id: 'ch07-q21', type: 'multi', level: 2, partial: true, tags: ['duong-cong-hoc'],
      stem: 'Đồ thị tr.26: accuracy của SVM theo số mẫu học với các giá trị C, đọc gần đúng bằng mắt. Nhận xét nào **được đồ thị ủng hộ**?',
      lang: 'none',
      code: `Số mẫu học          khoảng 100   khoảng 560   khoảng 1000
C = 0.1                0.14         0.25          0.45
C = 1, 2, 5, 10     0.63–0.66    0.84–0.85        0.88`,
      options: [
        { id: 'a', text: 'C = 0.1 kém hẳn các giá trị còn lại ở mọi cỡ tập học được đo', why: 'Khoảng cách từ 0.4 trở lên ở cả ba cột.' },
        { id: 'b', text: 'Từ C = 1 đến C = 10, kết quả gần như không đổi', why: 'Bốn đường gần trùng nhau.' },
        { id: 'c', text: 'Với mỗi C trong đồ thị, có nhiều mẫu học hơn thì accuracy cao hơn', why: 'Đúng trên các cột đã cho, với cả hai hàng.' },
        { id: 'd', text: 'C càng lớn thì mô hình càng tốt, nên C = 100 sẽ tốt hơn nữa', why: 'Từ 1 lên 10 đã không cải thiện, và C = 100 chưa được đo.' },
        { id: 'e', text: 'C = 0.1 đã phẳng, thêm dữ liệu không còn ích gì', why: 'Đường này vẫn đang đi lên: 0.25 rồi 0.45.' }
      ], answer: ['a', 'b', 'c'],
      explanation: 'Chọn siêu tham số thường không cần đúng một giá trị: quan trọng là tránh vùng xấu (ở đây là C quá nhỏ). Chỉ kết luận trong phạm vi đã đo.', ref: 'Bài 7 tr.26' },

    { id: 'ch07-q22', type: 'single', level: 3, tags: ['duong-cong-hoc'],
      stem: 'Accuracy đo bằng 10-fold của hai mô hình khi thay đổi số mẫu học. Kết luận nào phù hợp nhất?',
      lang: 'none',
      code: `Số mẫu học    100    200    400    800
M1           0.74   0.77   0.78   0.78
M2           0.55   0.66   0.75   0.83`,
      options: [
        { id: 'a', text: 'Có khoảng 200 mẫu thì dùng M1; có khoảng 800 mẫu thì dùng M2, và thêm dữ liệu nhiều khả năng còn giúp M2', why: 'Thứ hạng đảo giữa 400 và 800; M1 đã phẳng, M2 còn tăng 0.08 ở bước cuối.' },
        { id: 'b', text: 'M1 tốt hơn, vì thắng ở ba trên bốn cỡ dữ liệu', why: 'Cỡ dữ liệu cần xét là cỡ mình có, không phải đếm số lần thắng.' },
        { id: 'c', text: 'M2 tốt hơn ở mọi trường hợp, vì accuracy cao nhất trong bảng thuộc về M2', why: 'Với 100 hoặc 200 mẫu, M2 kém M1 hơn 0.1.' },
        { id: 'd', text: 'Nên thu thập thêm dữ liệu cho M1, vì M1 ổn định hơn', why: 'M1 không tăng từ 400 lên 800 mẫu, thêm dữ liệu khó giúp.' }
      ], answer: ['a'],
      explanation: 'So hai phương pháp phải kèm cỡ dữ liệu. Phần “còn giúp M2” là dự đoán từ xu hướng, chưa được đo.', ref: 'Bài 7 tr.24–25' },

    { id: 'ch07-q23', type: 'table', level: 3, tags: ['kiem-tra-cheo'],
      stem: 'Chọn kỹ thuật chia dữ liệu phù hợp nhất cho từng tình huống phân lớp.\nMã: `H` = hold-out ngẫu nhiên một lần, `S` = hold-out phân tầng một lần, `K` = 10-fold, `L` = leave-one-out, `B` = bootstrap.',
      corner: 'Tình huống', rows: ['5 triệu mẫu, các lớp cân bằng; học một lần mất 9 giờ và chỉ đủ thời gian học một lần', '30 mẫu, học mất dưới 1 giây; muốn hai người chia độc lập vẫn ra đúng cùng các tập', '800 mẫu, học một lần mất 2 phút, có nửa giờ; muốn mẫu nào cũng được kiểm tra đúng một lần', '600 mẫu, lớp hiếm chỉ có 12 mẫu; chỉ được học một lần'], cols: ['Mã'],
      mode: 'text', answer: { '0|0': 'H', '1|0': 'L', '2|0': 'K', '3|0': 'S' },
      explanation: 'Tình huống 1: dữ liệu rất lớn và cân bằng, chia ngẫu nhiên đã đủ đại diện. Tình huống 2: chỉ LOO không có ngẫu nhiên khi chia. Tình huống 3: 10-fold tốn 20 phút; LOO cũng kiểm tra mỗi mẫu một lần nhưng tốn 1600 phút. Tình huống 4: chia ngẫu nhiên có thể để rất ít mẫu lớp hiếm vào một phía.', ref: 'Bài 7 tr.8–13' },

    /* ---------- NÂNG CAO ---------- */
    { id: 'ch07-q24', type: 'scenario', level: 4, tags: ['kiem-tra-cheo'],
      stem: '**Nâng cao.** Dữ liệu ảnh chụp từ hai phòng khám. 5-fold được chia theo thứ tự file nên phần 1 gồm **toàn bộ** ảnh của phòng khám X, bốn phần còn lại là ảnh của phòng khám Y. Mô hình sẽ được triển khai ở các phòng khám **mới**, chưa có trong dữ liệu.',
      lang: 'none',
      code: `Phần kiểm tra     1      2      3      4      5
Tỉ lệ lỗi       0.60   0.05   0.04   0.06   0.05`,
      parts: [
        { type: 'table', stem: 'Tính lỗi trung bình của 5-fold.', corner: '', rows: ['5-fold'], cols: ['Lỗi trung bình'], mode: 'num', tol: 0.002, answer: { '0|0': 0.16 },
          explanation: '(0.60 + 0.05 + 0.04 + 0.06 + 0.05)/5 = 0.80/5 = 0.16.' },
        { type: 'single', stem: 'Nhận xét nào đúng nhất cho mục đích triển khai nói trên?', options: [
          { id: 'a', text: 'Phần 1 là lượt duy nhất mô phỏng một phòng khám chưa từng thấy; lỗi 0.60 là cảnh báo mà con số 0.16 che mất', why: 'Ở lượt 1, mô hình chỉ học từ Y rồi gặp X, đúng tình huống triển khai.' },
          { id: 'b', text: 'Cần trộn ảnh rồi chia lại; lỗi khi đó thấp hơn và phản ánh đúng hơn chất lượng ở phòng khám mới', why: 'Trộn xong thì ảnh của X có mặt cả ở tập học. Con số đẹp hơn nhưng chỉ nói về phòng khám **đã thấy**.' },
          { id: 'c', text: 'Phần 1 là ngoại lai, nên bỏ đi và báo lỗi trung bình 0.05 của bốn phần còn lại', why: 'Bốn phần này đều học và kiểm tra trên cùng phòng khám Y.' },
          { id: 'd', text: 'Nên báo trung vị 0.05 thay cho trung bình, vì trung vị không bị một phần cá biệt kéo lệch', why: 'Vẫn là giấu đi trường hợp quan trọng nhất đối với việc triển khai.' }
        ], answer: ['a'], explanation: 'Cách chia phải mô phỏng cách sử dụng. Nếu mô hình chỉ dùng tiếp ở X và Y thì trộn và phân tầng lại là hợp lý. Mới có một phòng khám “lạ” nên 0.60 cũng chỉ là một lần quan sát; cần thêm dữ liệu từ nhiều nơi.' }
      ],
      explanation: 'Trung bình của cross-validation tóm tắt K con số; hãy nhìn cả từng con số. Theo dạng đề CMU 10-315 (Spring 2024), viết lại với dữ liệu mới. Lưu ý: lời giải của đề gốc ghi (K − 1)/K cho lỗi trung bình khi một phần lỗi 1 và các phần khác lỗi 0; kết quả đúng là 1/K.', ref: 'Bài 7 tr.4, 11' },

    { id: 'ch07-q25', type: 'single', level: 4, tags: ['ro-ri', 'kiem-tra-cheo'],
      stem: '**Nâng cao.** Có 60 mẫu, 5000 thuộc tính, hai lớp cân bằng. Một nhóm làm như sau:\n1) Dùng cả 60 mẫu, giữ lại 20 thuộc tính liên quan mạnh nhất với nhãn.\n2) Chạy 5-fold trên 60 mẫu với 20 thuộc tính đó, được accuracy trung bình 90%.\nVề sau họ phát hiện nhãn đã bị gán **hoàn toàn ngẫu nhiên**. Giải thích nào đúng?',
      options: [
        { id: 'a', text: 'Bước 1 đã dùng nhãn của cả các mẫu kiểm tra; phải chọn lại thuộc tính trong từng lượt, chỉ dựa trên phần học', why: 'Trong 5000 thuộc tính nhiễu luôn có vài chục cái tình cờ khớp nhãn của **cả 60 mẫu**, gồm cả phần sẽ kiểm tra.' },
        { id: 'b', text: 'K = 5 quá nhỏ với 60 mẫu; dùng leave-one-out thì accuracy sẽ về khoảng 50%', why: 'LOO vẫn dùng 20 thuộc tính đã chọn bằng nhãn của mẫu bị bỏ ra, nên vẫn rò rỉ.' },
        { id: 'c', text: '5-fold không phân tầng nên tỉ lệ lớp lệch; phân tầng thì accuracy sẽ về khoảng 50%', why: 'Hai lớp cân bằng; lệch nhẹ giữa các phần không tạo ra 90%.' },
        { id: 'd', text: 'Không có gì sai: 20 thuộc tính được chọn thật sự dự đoán được nhãn, nên 90% cũng đúng với dữ liệu mới', why: 'Nhãn ngẫu nhiên thì trên dữ liệu mới không thuộc tính nào đoán tốt hơn 50%.' }
      ], answer: ['a'],
      explanation: 'Quy tắc: **mọi bước có học từ dữ liệu** (chọn thuộc tính, chuẩn hóa, chọn siêu tham số) phải nằm bên trong từng lượt. Mô phỏng 20 lần với đúng cấu hình này (scikit-learn, SVM tuyến tính): chọn thuộc tính trước khi chia được trung bình 91%, chọn trong từng lượt được 51%. Lỗi này gọi là rò rỉ dữ liệu (data leakage); tên gọi nằm ngoài slide, nguyên tắc ở tr.8. Câu do Claude soạn.', ref: 'Bài 7 tr.8, 11' },

    { id: 'ch07-q26', type: 'table', level: 3, tags: ['do-do'],
      stem: '**Nâng cao.** Một bài báo chỉ ghi: tập kiểm tra 200 mẫu, trong đó 50 mẫu dương; với lớp dương, recall = 0.8 và precision = 0.5. Khôi phục bốn số đếm, rồi tính accuracy và F_{1} của lớp dương (làm tròn 3 chữ số).',
      corner: '', rows: ['Kết quả'], cols: ['TP', 'FP', 'FN', 'TN', 'Accuracy', 'F_{1}'],
      mode: 'num', tol: 0, tols: { '0|4': 0.002, '0|5': 0.002 }, answer: { '0|0': 40, '0|1': 40, '0|2': 10, '0|3': 110, '0|4': 0.75, '0|5': 0.615 },
      explanation: `\`\`\`math
R = TP/50 = 0.8 → TP = 40, FN = 10
P = 40/(40 + FP) = 0.5 → FP = 40
TN = 150 − 40 = 110;  accuracy = (40 + 110)/200 = 0.75
F_{1} = 2 · 0.5 · 0.8 / 1.3 = 0.615
\`\`\`
Đoán “âm” cho mọi mẫu cũng đạt accuracy 150/200 = 0.75. Câu do Claude soạn; công thức theo dạng câu 7 đề mẫu Fordham CISC 4631.`, ref: 'Bài 7 tr.19–21, 23' },

    { id: 'ch07-q27', type: 'scenario', level: 4, tags: ['do-do'],
      stem: '**Nâng cao.** Mô hình cho mỗi mẫu một điểm số; mẫu được đoán là **dương** khi điểm **≥ ngưỡng t**. Mười mẫu kiểm tra, sắp theo điểm giảm dần:',
      lang: 'none',
      code: `Điểm        0.92  0.88  0.80  0.71  0.58  0.44  0.39  0.33  0.21  0.10
Nhãn thật     +     +     -     +     -     +     -     +     -     -`,
      parts: [
        { type: 'table', stem: 'Tính precision, recall, F_{1} của lớp dương ở ba ngưỡng, làm tròn 3 chữ số.', corner: 'Ngưỡng', rows: ['t = 0.65', 't = 0.5', 't = 0.3'], cols: ['Precision', 'Recall', 'F_{1}'],
          mode: 'num', tol: 0.002, answer: { '0|0': 0.75, '0|1': 0.6, '0|2': 0.667, '1|0': 0.6, '1|1': 0.6, '1|2': 0.6, '2|0': 0.625, '2|1': 1, '2|2': 0.769 },
          explanation: 'Có 5 mẫu dương. t = 0.65: đoán dương 4 mẫu, đúng 3 → P = 3/4, R = 3/5. t = 0.5: đoán 5, đúng 3 → 3/5, 3/5. t = 0.3: đoán 8, đúng 5 → 5/8, 5/5.' },
        { type: 'single', stem: 'Khi **hạ** ngưỡng (với một mô hình và một tập kiểm tra bất kỳ), điều gì luôn đúng?', options: [
          { id: 'a', text: 'Recall không giảm; precision có thể giảm hoặc tăng', why: 'Hạ ngưỡng chỉ thêm mẫu được đoán dương, nên TP không giảm. Precision tùy vào mẫu mới thêm đúng hay sai.' },
          { id: 'b', text: 'Recall không giảm; precision không tăng', why: 'Ở đây từ t = 0.5 xuống 0.3, precision tăng từ 0.6 lên 0.625.' },
          { id: 'c', text: 'Recall tăng thật sự; F_{1} cũng tăng', why: 'Từ 0.65 xuống 0.5, recall đứng yên và F_{1} giảm.' },
          { id: 'd', text: 'Precision tăng; recall không thay đổi', why: 'Trái với cả hai bước trong bảng.' }
        ], answer: ['a'], explanation: 'Mẫu số của recall (số mẫu dương thật) cố định, còn mẫu số của precision thay đổi theo ngưỡng.' }
      ],
      explanation: 'Mở rộng ngoài slide: slide không nói về ngưỡng, nhưng chỉ cần định nghĩa P và R để làm. Xu hướng thường gặp là hạ ngưỡng thì precision giảm, song không phải luôn luôn. Ngưỡng cũng là siêu tham số: chọn trên validation, không chọn trên tập kiểm tra. Câu do Claude soạn.', ref: 'Bài 7 tr.21, 23' },

    { id: 'ch07-q28', type: 'scenario', level: 4, tags: ['do-do', 'lop-lech'],
      stem: '**Nâng cao.** Một bộ phát hiện gian lận đoán đúng **90% số mẫu ở mỗi lớp**: 90% mẫu gian lận bị bắt và 90% mẫu bình thường được cho qua. Giả sử hai tỉ lệ này giữ nguyên trên mọi tập dữ liệu. Xét ba tập, mỗi tập 1000 mẫu, khác nhau ở số mẫu gian lận.',
      parts: [
        { type: 'table', stem: 'Tính precision của lớp gian lận và accuracy trên từng tập, làm tròn 3 chữ số.', corner: 'Số mẫu gian lận', rows: ['500', '100', '20'], cols: ['Precision', 'Accuracy'],
          mode: 'num', tol: 0.002, answer: { '0|0': 0.9, '0|1': 0.9, '1|0': 0.5, '1|1': 0.9, '2|0': 0.155, '2|1': 0.9 },
          explanation: '500: TP 450, FP 50 → 450/500. 100: TP 90, FP 0.1 · 900 = 90 → 90/180. 20: TP 18, FP 98 → 18/116 = 0.155. Accuracy luôn là 0.9 vì hai lớp có cùng tỉ lệ đúng.' },
        { type: 'single', stem: 'Vì sao precision tụt từ 0.9 xuống 0.155 dù mô hình không đổi?', options: [
          { id: 'a', text: 'Lớp bình thường đông lên nên số báo nhầm tăng, trong khi số bắt đúng giảm theo số mẫu gian lận', why: 'Precision so TP với FP, hai số này đến từ hai lớp khác nhau nên phụ thuộc tỉ lệ lớp.' },
          { id: 'b', text: 'Recall của lớp gian lận giảm khi lớp này hiếm đi, kéo precision giảm theo', why: 'Recall giữ nguyên 0.9 theo giả thiết.' },
          { id: 'c', text: 'Mô hình bị overfit vào tập 500 mẫu gian lận nên kém trên hai tập còn lại', why: 'Tỉ lệ đúng ở từng lớp không đổi, nên không có dấu hiệu overfit.' },
          { id: 'd', text: 'Accuracy giảm khi các lớp lệch nhau, mà precision luôn đi cùng accuracy', why: 'Accuracy đứng yên ở 0.9 trong cả ba tập.' }
        ], answer: ['a'], explanation: 'Hệ quả: precision đo trên tập kiểm tra đã cân bằng lại **không** dùng được để dự đoán precision ngoài thực tế, nơi gian lận hiếm hơn nhiều.' }
      ],
      explanation: 'Recall chỉ dùng một hàng của ma trận nhầm lẫn nên không phụ thuộc tỉ lệ lớp; precision dùng một cột, trộn nhiều hàng, nên có phụ thuộc. Vì vậy tập kiểm tra cần giữ tỉ lệ lớp như thực tế. Mở rộng ngoài slide, câu do Claude soạn; liên hệ công thức Bayes ở Bài 10.', ref: 'Bài 7 tr.19–21' },

    { id: 'ch07-q29', type: 'cloze', level: 3, tags: ['ro-ri', 'chon-mo-hinh'],
      stem: '**Nâng cao.** Bài phân lớp có lớp hiếm. Điền để đoạn scikit-learn làm đúng quy trình: chia có phân tầng, chọn C bằng 5-fold với bước chuẩn hóa được học lại trong từng lượt, rồi đánh giá đúng một lần.',
      code: `X_dev, X_test, y_dev, y_test = train_test_split(
    X, y, test_size=0.2, random_state=0, {{b1}})
pipe = Pipeline([("scale", StandardScaler()),
                 ("svm", SVC(kernel="linear"))])
grid = GridSearchCV({{b2}}, {"svm__C": [0.1, 1, 10]},
                    cv=5, scoring="f1_macro")
grid.fit({{b3}})
print(grid.score({{b4}}))`,
      blanks: [
        { id: 'b1', choices: ['stratify=y', 'stratify=X', 'shuffle=False'], answer: 'stratify=y' },
        { id: 'b2', choices: ['pipe', 'StandardScaler()', 'SVC(kernel="linear")'], answer: 'pipe' },
        { id: 'b3', choices: ['X_dev, y_dev', 'X, y', 'X_test, y_test'], answer: 'X_dev, y_dev' },
        { id: 'b4', choices: ['X_test, y_test', 'X_dev, y_dev', 'X, y'], answer: 'X_test, y_test' }
      ],
      explanation: '[1] phân tầng theo nhãn y. [2] đưa **cả pipeline** vào để trung bình và độ lệch chuẩn được tính lại trên phần học của từng lượt; tên `svm__C` cũng chỉ hợp lệ với pipeline. [3] không được đụng tới tập kiểm tra. [4] con số báo cáo. Sau khi chọn C, `GridSearchCV` tự học lại trên toàn bộ X_dev, đúng bước “học lại” ở tr.17. Mở rộng ngoài slide, câu do Claude soạn; code đã chạy trên scikit-learn 1.7.2.', ref: 'Bài 7 tr.9, 17' },

    { id: 'ch07-q30', type: 'multi', level: 4, tags: ['ro-ri', 'chon-mo-hinh'],
      stem: '**Nâng cao.** Báo cáo lọc thư rác, D có 500 thư, 8% là thư rác. Những bước nào **tự nó** vi phạm nguyên tắc đánh giá? (Chọn đủ và không thừa.)\n**Bước 1.** Chia phân tầng thành 400 thư phát triển và 100 thư kiểm tra.\n**Bước 2.** Chuẩn hóa mọi thuộc tính bằng trung bình và độ lệch chuẩn của cả 500 thư.\n**Bước 3.** Với C ∈ {0.1, 1, 10}, chạy 5-fold phân tầng trên 400 thư, chọn C có F_{1} trung bình cao nhất.\n**Bước 4.** Học lại trên cả 400 thư với C đã chọn.\n**Bước 5.** Đo trên 100 thư kiểm tra được F_{1} = 0.61. Thấy thấp, thử thêm C ∈ {30, 100, 300}, đo từng mô hình trên 100 thư đó và giữ mô hình đạt 0.70.\n**Bước 6.** Báo cáo F_{1} = 0.70.',
      options: [
        { id: 'a', text: 'Bước 1', why: 'Đúng cách: hai tập không giao nhau, giữ tỉ lệ lớp hiếm.' },
        { id: 'b', text: 'Bước 2', why: 'Thống kê có chứa 100 thư kiểm tra. Phải tính trên phần học rồi áp dụng cho phần còn lại.' },
        { id: 'c', text: 'Bước 3', why: 'Xét riêng bước này thì đúng: chọn siêu tham số bằng cross-validation trên phần phát triển, với độ đo hợp lớp lệch.' },
        { id: 'd', text: 'Bước 4', why: 'Đúng: slide khuyên học lại trên D_{train} ∪ T_{valid}.' },
        { id: 'e', text: 'Bước 5', why: 'Chọn C theo tập kiểm tra, nên tập này không còn là dữ liệu mới.' }
      ], answer: ['b', 'e'],
      explanation: 'Bước 6 chỉ báo lại hậu quả của bước 5: 0.70 là số lớn nhất trong bốn lần đo trên cùng 100 thư, trong đó chỉ có khoảng 8 thư rác, nên rất dễ cao do may mắn. Cách sửa: chuẩn hóa bên trong từng lượt; đưa cả 6 giá trị C vào bước 3; nếu đã nhìn tập kiểm tra thì cần một tập kiểm tra mới. Mức hại của bước 2 thường nhỏ hơn bước 5, nhưng vẫn là sai nguyên tắc. Câu do Claude soạn.', ref: 'Bài 7 tr.8, 17' },

    { id: 'ch07-q31', type: 'table', level: 4, tags: ['kiem-tra-cheo'],
      stem: '**Nâng cao.** Bộ phân lớp “đa số” luôn đoán lớp có nhiều mẫu hơn trong tập học, không nhìn thuộc tính. Accuracy đo bằng **leave-one-out** trên hai tập dưới đây là bao nhiêu? (số thập phân)',
      corner: 'Tập', rows: ['10 mẫu +, 10 mẫu −', '11 mẫu +, 9 mẫu −'], cols: ['Accuracy LOO'],
      mode: 'num', tol: 0.002, answer: { '0|0': 0, '1|0': 0.55 },
      explanation: 'Tập 1: bỏ ra một mẫu + thì tập học còn 9+/10−, đoán −, sai; bỏ ra một mẫu − thì đoán +, cũng sai. Accuracy bằng **0** dù chất lượng thật khoảng 0.5. Tập 2: bỏ một mẫu + còn 10+/9−, đoán + đúng; bỏ một mẫu − còn 11+/8−, đoán + sai. Đúng 11/20 = 0.55. Bài học: LOO dùng dữ liệu nhiều nhất nhưng không bảo đảm ước lượng tốt; việc bỏ một mẫu làm tập học lệch **ngược** với mẫu đó. Câu do Claude soạn.', ref: 'Bài 7 tr.12' },

    /* ---------- TỰ LUẬN ---------- */
    { id: 'ch07-tl1', type: 'scenario', essay: true, level: 3, tags: ['do-do', 'lop-lech'],
      stem: '**Tự luận.** Bộ phân loại bài báo có ba lớp: T (Thể thao), K (Kinh tế), G (Giải trí). Kết quả trên 12 bài kiểm tra ở dưới. Quy ước: tỉ số có mẫu số 0 thì tính là 0, và lớp đó **vẫn được đếm** khi lấy macro. Tỉ số làm tròn 3 chữ số.',
      lang: 'none',
      code: `Bài         1  2  3  4  5  6  7  8  9  10  11  12
Nhãn thật   T  K  T  G  T  K  T  T  K  G   K   T
Nhãn đoán   T  K  T  T  T  T  K  T  K  K   T   T`,
      parts: [
        { type: 'table', stem: 'Lập ma trận nhầm lẫn, hàng = nhãn thật, cột = nhãn đoán.', corner: 'thật \\ đoán', rows: ['T', 'K', 'G'], cols: ['T', 'K', 'G'],
          mode: 'num', tol: 0, answer: { '0|0': 5, '0|1': 1, '0|2': 0, '1|0': 2, '1|1': 2, '1|2': 0, '2|0': 1, '2|1': 1, '2|2': 0 },
          explanation: 'Tổng hàng: T 6, K 4, G 2 (số bài thật của mỗi lớp). Tổng cột: T 8, K 4, G 0. Tổng cả bảng phải bằng 12.' },
        { type: 'table', stem: 'Tính precision, recall, F_{1} từng lớp.', corner: 'Lớp', rows: ['T', 'K', 'G'], cols: ['Precision', 'Recall', 'F_{1}'],
          mode: 'num', tol: 0.002, answer: { '0|0': 0.625, '0|1': 0.833, '0|2': 0.714, '1|0': 0.5, '1|1': 0.5, '1|2': 0.5, '2|0': 0, '2|1': 0, '2|2': 0 },
          explanation: 'T: P = 5/8, R = 5/6, F_{1} = 10/14. K: P = 2/4, R = 2/4. G không được đoán lần nào: P = 0/0 → 0 theo quy ước; R = 0/2 = 0.' },
        { type: 'table', stem: 'Tính các giá trị trung bình.', corner: '', rows: ['Cả bộ phân loại'], cols: ['Macro-P', 'Macro-R', 'Micro-P'],
          mode: 'num', tol: 0.002, answer: { '0|0': 0.375, '0|1': 0.444, '0|2': 0.583 },
          explanation: 'Macro-P = (0.625 + 0.5 + 0)/3 = 0.375. Macro-R = (0.8333 + 0.5 + 0)/3 = 0.444. Micro-P = 7/12 = 0.583, cũng là accuracy.' },
        { type: 'single', stem: 'Nhận xét nào giải thích đúng việc macro thấp hơn micro?', options: [
          { id: 'a', text: 'Lớp G bị bỏ sót hoàn toàn; macro cho G một phiếu ngang T, còn trong micro G chỉ góp 2 trên 12 bài', why: 'Đúng khác biệt giữa trung bình theo lớp và theo dự đoán.' },
          { id: 'b', text: 'Macro luôn thấp hơn micro, dù mô hình tốt hay kém', why: 'Không đúng: nếu lớp hiếm được đoán tốt hơn lớp đông thì macro cao hơn.' },
          { id: 'c', text: 'Macro tính sai vì đã đếm lớp G; bỏ G ra thì macro bằng micro', why: 'Bỏ G thì macro-P = 0.563, macro-R = 0.667, vẫn khác 0.583 và còn che mất lỗi ở G.' }
        ], answer: ['a'], explanation: 'Micro nhìn chung cả 12 dự đoán; macro nhấn vào từng lớp.' }
      ],
      explanation: `**Thang điểm gợi ý (10):** ma trận 3; precision, recall, F_{1} 4; macro và micro 2; nhận xét 1. Viết kết quả dạng phân số cũng được.

**Sai hay gặp:** đảo hàng với cột làm P và R của lớp T đổi chỗ; bỏ lớp G khỏi macro được 0.563 và 0.667.`, ref: 'Bài 7 tr.20–23' },

    { id: 'ch07-tl2', type: 'scenario', essay: true, level: 3, tags: ['chon-mo-hinh', 'kiem-tra-cheo'],
      stem: '**Tự luận.** D có 300 mẫu. Giữ riêng T_{test} 50 mẫu; trên 250 mẫu còn lại chạy 5-fold để chọn C cho SVM. Accuracy (%) của từng phần cho bên dưới. Trình bày trọn quy trình chọn và đánh giá.',
      lang: 'none',
      code: `C       phần 1  phần 2  phần 3  phần 4  phần 5
0.1       80      84      78      82      76
1         84      82      86      80      84
10        90      74      80      82      80`,
      parts: [
        { type: 'table', stem: 'Accuracy trung bình (%) của mỗi giá trị C.', corner: 'C', rows: ['0.1', '1', '10'], cols: ['Trung bình (%)'],
          mode: 'num', tol: 0.05, answer: { '0|0': 80, '1|0': 83.2, '2|0': 81.2 },
          explanation: '400/5 = 80; 416/5 = 83.2; 406/5 = 81.2.' },
        { type: 'single', stem: 'Chọn C nào?', options: [
          { id: 'a', text: 'C = 1, vì trung bình 5 phần cao nhất', why: '83.2 là trung bình lớn nhất.' },
          { id: 'b', text: 'C = 10, vì có phần đạt 90%, cao nhất bảng', why: 'Một phần cao có thể do may mắn: C = 10 cũng có phần thấp nhất bảng, 74%.' },
          { id: 'c', text: 'C = 0.1, vì phạt lỗi nhẹ nhất nên ít overfit nhất', why: 'Phải dựa vào kết quả đo; trung bình của 0.1 thấp nhất.' }
        ], answer: ['a'], explanation: 'Chất lượng của một cấu hình trong K-fold là trung bình của K lượt.' },
        { type: 'table', stem: 'Đếm. “Tổng số lần học” gồm cả lần học lại cuối cùng.', corner: '', rows: ['Số lượng'], cols: ['Cỡ tập học ở mỗi lượt 5-fold', 'Cỡ tập học của lần học lại', 'Tổng số lần học'],
          mode: 'num', tol: 0, answer: { '0|0': 200, '0|1': 250, '0|2': 16 },
          explanation: 'Mỗi phần 250/5 = 50 mẫu nên mỗi lượt học trên 200. Học lại trên cả 250 mẫu (không dùng T_{test}). Số lần học: 3 · 5 + 1 = 16.' },
        { type: 'single', stem: 'Mô hình học lại đoán đúng 41/50 mẫu của T_{test}. Con số nào được báo cáo là chất lượng của phương pháp?', options: [
          { id: 'a', text: '82%, đo trên T_{test}', why: '41/50 = 82%, và T_{test} chưa tham gia bước nào trước đó.' },
          { id: 'b', text: '83.2%, trung bình 5-fold của C được chọn', why: 'Đây là số lớn nhất trong ba số, đã dùng để chọn C nên có xu hướng lạc quan.' },
          { id: 'c', text: '82.6%, trung bình của hai số trên', why: 'Trộn thêm con số đã dùng để chọn làm mất ý nghĩa của tập kiểm tra riêng.' }
        ], answer: ['a'], explanation: '82% thấp hơn 83.2% không có nghĩa là làm sai. Với 50 mẫu, mỗi mẫu đã là 2%.' }
      ],
      explanation: `**Trình bày mẫu:** S = {0.1, 1, 10}, độ đo accuracy → tách T_{test} → 5-fold trên 250 mẫu → C* = 1 → học lại trên 250 mẫu → đo trên T_{test}: 82%.

**Thang điểm gợi ý (10):** ba trung bình 3; chọn C kèm lý do 2; đếm 3; con số báo cáo kèm lý do 2.`, ref: 'Bài 7 tr.11, 15, 17' },

    { id: 'ch07-tl3', type: 'scenario', essay: true, level: 4, tags: ['kiem-tra-cheo', 'do-do'],
      stem: '**Tự luận nâng cao.** So hai mô hình hồi quy trên 4 điểm:\n• **A:** luôn đoán **trung bình cộng** các y trong tập học.\n• **B:** đoán bằng y của điểm trong tập học có x **gần nhất**.\nĐo bằng MAE trên chính tập huấn luyện, rồi bằng leave-one-out. Khi tính MAE huấn luyện, điểm gần nhất của một điểm là chính nó.',
      lang: 'none',
      code: `x    1   2   4   8
y    9   0   6   3`,
      parts: [
        { type: 'table', stem: 'MAE trên **tập huấn luyện** (học và đo trên cả 4 điểm).', corner: 'Mô hình', rows: ['A', 'B'], cols: ['MAE huấn luyện'],
          mode: 'num', tol: 0.01, answer: { '0|0': 3, '1|0': 0 },
          explanation: 'A đoán 18/4 = 4.5 cho mọi điểm: (4.5 + 4.5 + 1.5 + 1.5)/4 = 3. B tìm lại chính điểm đó nên lỗi bằng 0.' },
        { type: 'table', stem: '**Leave-one-out:** sai số tuyệt đối khi từng điểm được bỏ ra, và MAE.', corner: 'Điểm bỏ ra', rows: ['x = 1', 'x = 2', 'x = 4', 'x = 8', 'MAE leave-one-out'], cols: ['Mô hình A', 'Mô hình B'],
          mode: 'num', tol: 0.01, answer: { '0|0': 6, '1|0': 6, '2|0': 2, '3|0': 2, '4|0': 4, '0|1': 9, '1|1': 9, '2|1': 6, '3|1': 3, '4|1': 6.75 },
          explanation: `A tính lại trung bình của ba điểm còn lại: 3, 6, 4, 5 → sai số 6, 6, 2, 2.
B dùng láng giềng gần nhất: 1 → 2, 2 → 1, 4 → 2, 8 → 4, đoán 0, 9, 0, 6 → sai số 9, 9, 6, 3. MAE = 27/4 = 6.75.` },
        { type: 'single', stem: 'Nên chọn mô hình nào và vì sao?', options: [
          { id: 'a', text: 'A, vì MAE leave-one-out nhỏ hơn; MAE huấn luyện bằng 0 của B chỉ cho thấy B nhớ được dữ liệu', why: 'LOO đo trên điểm chưa dùng để học: 4 so với 6.75.' },
          { id: 'b', text: 'B, vì MAE huấn luyện bằng 0, không thể tốt hơn', why: 'Mô hình ghi nhớ nào cũng đạt 0 trên dữ liệu đã thấy.' },
          { id: 'c', text: 'B, vì MAE trung bình của hai cách đo là 3.375, thấp hơn 3.5 của A', why: 'MAE huấn luyện không phải ước lượng cho dữ liệu mới, nên không đem trộn vào.' },
          { id: 'd', text: 'A, vì mô hình đơn giản hơn luôn tổng quát hóa tốt hơn', why: 'Chọn đúng nhưng lý do sai: với dữ liệu khác, B có thể thắng. Căn cứ phải là kết quả đo.' }
        ], answer: ['a'], explanation: 'Thứ hạng đảo ngược giữa hai cách đo: 3 so với 0, rồi 4 so với 6.75. Chỉ có 4 điểm nên kết luận còn yếu; bài này để thấy cơ chế.' }
      ],
      explanation: `**Thang điểm gợi ý (10):** hai MAE huấn luyện 2; bảng leave-one-out 5; kết luận kèm lý do 3.

**Sai hay gặp:** giữ nguyên trung bình 4.5 khi đã bỏ một điểm ra (được MAE 3 thay vì 4). Mỗi lượt phải **học lại từ đầu** không có điểm đó.

Mô hình B không có trong slide, đề đã nêu đủ quy tắc. Bài do Claude soạn.`, ref: 'Bài 7 tr.4, 12, 19' },

    { id: 'ch07-tl4', type: 'scenario', essay: true, level: 4, tags: ['chon-mo-hinh', 'lop-lech', 'do-do'],
      stem: '**Tự luận nâng cao.** D có 1000 giao dịch, 50 giao dịch là **gian lận**. Cần so sánh SVM (C có 5 giá trị) với rừng ngẫu nhiên (số cây có 3 giá trị), rồi báo cáo chất lượng của phương án được chọn. Kế hoạch: tách **phân tầng** 20% làm T_{test}; trên phần còn lại chạy 10-fold phân tầng cho **mọi cấu hình của cả hai phương pháp**; lấy cấu hình tốt nhất học lại một lần rồi đo trên T_{test}.',
      parts: [
        { type: 'table', stem: 'Tính trước các con số của kế hoạch. “Tổng số lần học” gồm cả lần học lại.', corner: '', rows: ['Kế hoạch'], cols: ['Số gian lận trong T_{test}', 'Số gian lận trong mỗi phần của 10-fold', 'Tổng số lần học'],
          mode: 'num', tol: 0, answer: { '0|0': 10, '0|1': 4, '0|2': 81 },
          explanation: 'T_{test}: 20% của 50 là 10. Còn 40 gian lận chia 10 phần: mỗi phần 4. Số cấu hình là 5 + 3 = 8 (hai phương pháp có siêu tham số riêng nên **cộng**, không nhân): 8 · 10 + 1 = 81.' },
        { type: 'single', stem: 'Dùng độ đo nào để chọn cấu hình, nếu vừa muốn bắt được gian lận vừa hạn chế báo nhầm?', options: [
          { id: 'a', text: 'F_{1} của lớp gian lận', why: 'Chỉ cao khi cả precision và recall của lớp gian lận đều cao.' },
          { id: 'b', text: 'Accuracy', why: 'Đoán “bình thường” cho tất cả đã đạt 95%, nên accuracy gần như không phân biệt được các cấu hình.' },
          { id: 'c', text: 'Recall của lớp gian lận', why: 'Đoán “gian lận” cho tất cả có recall bằng 1, nhưng báo nhầm 950 giao dịch.' },
          { id: 'd', text: 'Micro-F_{1} trên cả hai lớp', why: 'Phân lớp đơn nhãn thì micro-F_{1} bằng accuracy, nên gặp đúng vấn đề của accuracy.' }
        ], answer: ['a'], explanation: 'Độ đo phải được chọn trước khi chạy thí nghiệm, theo mục tiêu của bài toán.' },
        { type: 'table', stem: 'Trung bình 10-fold: SVM tốt nhất đạt F_{1} = 0.64, rừng tốt nhất đạt 0.66, nên chọn rừng. Trên T_{test}, rừng đoán “gian lận” 9 lần, đúng 6. Tính các độ đo (3 chữ số). Cột cuối là accuracy của mô hình luôn đoán “bình thường”.', corner: '', rows: ['Trên T_{test}'], cols: ['Precision', 'Recall', 'F_{1}', 'Accuracy', 'Accuracy khi luôn đoán bình thường'],
          mode: 'num', tol: 0.002, answer: { '0|0': 0.667, '0|1': 0.6, '0|2': 0.632, '0|3': 0.965, '0|4': 0.95 },
          explanation: 'T_{test} có 10 gian lận, 190 bình thường. TP = 6, FP = 3, FN = 4, TN = 187. P = 6/9, R = 6/10, F_{1} = 12/19 = 0.632. Accuracy = 193/200 = 0.965; luôn đoán bình thường: 190/200 = 0.95.' },
        { type: 'single', stem: 'Kết luận nào hợp lý nhất?', options: [
          { id: 'a', text: 'Báo F_{1} = 0.632 cho rừng, kèm lưu ý T_{test} chỉ có 10 mẫu gian lận; việc thấp hơn 0.66 một chút không phải lý do đổi mô hình', why: 'Dùng đúng con số chưa tham gia lựa chọn và nói rõ độ chắc chắn.' },
          { id: 'b', text: 'Đổi sang SVM, vì 0.632 của rừng trên T_{test} thấp hơn 0.64 của SVM', why: 'So hai con số đo trên hai tập khác nhau, lại dùng T_{test} để chọn mô hình.' },
          { id: 'c', text: 'Báo F_{1} = 0.66, vì 10-fold dùng nhiều mẫu gian lận hơn nên đáng tin hơn', why: '0.66 là số lớn nhất trong 8 cấu hình và đã dùng để chọn, nên có xu hướng lạc quan.' },
          { id: 'd', text: 'Báo accuracy 0.965, vì con số này cho thấy mô hình gần như hoàn hảo', why: 'Chỉ hơn 0.015 so với mô hình không bắt được gian lận nào.' }
        ], answer: ['a'], explanation: 'Với 10 mẫu gian lận, bắt thêm hay bỏ sót một mẫu đã đổi recall 0.1.' }
      ],
      explanation: `**Thang điểm gợi ý (10):** thiết kế và đếm 3; chọn độ đo kèm lý do 2; tính độ đo 3; kết luận 2. Chọn cặp precision và recall thay cho F_{1} cũng được nếu nêu rõ cách so hai cấu hình.

**Sai hay gặp:** nhân 5 · 3 = 15 cấu hình được 151 lần học; quên lần học lại được 80. Chênh lệch 0.64 và 0.66 cũng nhỏ, nên chưa đủ để nói rừng tốt hơn SVM nói chung. Bài do Claude soạn.`, ref: 'Bài 7 tr.9, 11, 17, 19–24' }
  ]
});
