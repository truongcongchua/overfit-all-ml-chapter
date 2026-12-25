/* Bài 13.1 – Học kết hợp. Blueprint: design/ch13-1.md, design/ch13-1-nang-cao.md · Kiểm đáp án: node web/tools/check-ch13-1.js
   Câu hỏi do AI soạn từ slide L13.1; ref ghi số trang PDF. q25–q34 và tl3 là phần nâng cao. */
DATA.add({
  id: 13.1, title: 'Học kết hợp (ensemble)',
  summary: 'Bias–variance, bốn cách kết hợp, bagging, random subspaces, rừng ngẫu nhiên, boosting và AdaBoost.',
  notes: [
    { title: '1. Bias, variance và bộ học không ổn định',
      body: `Mô hình sai theo hai kiểu. **Bias cao:** quá đơn giản nên sai có hệ thống. **Variance cao:** quá nhạy với dữ liệu, đổi vài mẫu là dự đoán đổi theo.

\`\`\`
              Lỗi huấn luyện   Lỗi trên dữ liệu mới   Thường gặp khi
Bias cao      cao              cao, gần bằng          underfitting
Variance cao  thấp             cao hơn hẳn            overfitting
\`\`\`
**Bộ học không ổn định** (unstable learner): thay đổi nhỏ trong tập huấn luyện dẫn tới dự đoán rất khác. Cây quyết định là ví dụ điển hình; mạng nơ-ron đôi khi cũng vậy.

**Học kết hợp** (ensemble learning): huấn luyện nhiều mô hình rồi gộp dự đoán. Bagging và rừng ngẫu nhiên nhắm vào variance, boosting nhắm vào bias.

Tóm tắt: nhìn **cả hai** lỗi mới chẩn đoán được.`,
      pitfalls: ['Chỉ nhìn lỗi validation: 22% có thể do bias (train 21%) hoặc do variance (train 1%), cách chữa khác nhau.',
        'Slide tr.9 nói mục tiêu của ensemble là giảm variance. Boosting là ngoại lệ: tr.33 nói nó nhằm giảm **bias**.'] },
    { title: '2. Bốn cách kết hợp',
      body: `Có h_{1}, …, h_{L}. Bộ gộp H(x) còn gọi là meta-classifier.

• **Bỏ phiếu đa số** (majority voting): mỗi bộ một phiếu. Với hồi quy là lấy trung bình.
• **Trung bình có trọng số:** H(x) theo Σ w_{i} · h_{i}(x), các w_{i} **cố định** với mọi x, học trên tập validation.
• **Gating:** trọng số **phụ thuộc x**, do một hàm gating quyết định; hàm này cũng học trên validation.
• **Stacking:** dự đoán của tầng một là **đầu vào** của một bộ phân lớp tầng hai, học trên validation.

**Ví dụ:** w = (0.6, 0.25, 0.15), ba bộ đoán (+1, −1, −1). Phiếu đa số cho −1; tổng có trọng số 0.6 − 0.25 − 0.15 = 0.2 > 0 nên cho +1.

Tóm tắt: đều nhau → trọng số cố định → trọng số theo x → học hẳn một mô hình để gộp.`,
      pitfalls: ['Học trọng số hoặc tầng hai trên chính tập đã huấn luyện tầng một: bộ nào học thuộc lòng sẽ được tin nhiều nhất.',
        'Slide tr.4 và tr.31 xếp boosting vào nhóm “stacking”. Ở đó “stacked” nghĩa là xếp nối tiếp; đừng nhầm với stacking ở tr.16.'] },
    { title: '3. Các bộ phải khác nhau',
      body: `Gộp chỉ có lợi khi các bộ sai ở **những chỗ khác nhau**. Ba bản sao của một mô hình bỏ phiếu thì vẫn là mô hình đó.

**Cách tạo khác biệt (tr.17):**
• Khác loại mô hình, vd SVM + KNN: học chung một tập dữ liệu cũng được.
• Cùng loại, khác dữ liệu lấy **ngẫu nhiên**: bagging, random subspaces.
• Cùng loại, xếp nối tiếp và **thích nghi** theo lỗi của bộ trước: boosting.

Tóm tắt: ngẫu nhiên thì song song được; thích nghi thì phải tuần tự.`,
      pitfalls: ['Chạy lại một thuật toán tất định trên cùng dữ liệu không tạo ra bộ mới.'] },
    { title: '4. Bootstrap và bagging',
      body: `**Bootstrap:** từ n mẫu, rút n lần **có hoàn lại**. Có mẫu lặp lại, có mẫu vắng mặt.

Xác suất một mẫu vắng mặt:
\`\`\`math
(1 − 1/n)^{n} → 1/e ≈ 0.368 khi n lớn
\`\`\`
**Bagging** = bootstrap + aggregating:
1) Tạo L tập bootstrap.
2) Học h_{i} trên tập thứ i.
3) Gộp h_{1}, …, h_{L} bằng trung bình, trung bình có trọng số hoặc gating.

**Đánh giá h_{i}** bằng dữ liệu **ngoài bootstrap** (out-of-bootstrap, hay out-of-bag): những mẫu h_{i} chưa thấy.

**Được:** giảm ảnh hưởng của ngoại lai và mẫu quá có ảnh hưởng, giảm variance. **Mất:** tốn thời gian và bộ nhớ hơn.

Tóm tắt: mẫu lặp lại vẫn được tính nhiều lần khi học.`,
      pitfalls: ['Slide tr.19 ghi “~35%” mẫu bị bỏ ra; con số khi n lớn là 36.8%.',
        'Đo lỗi của h_{i} trên mẫu nó đã học: kết quả bị lạc quan.'] },
    { title: '5. Random subspaces và rừng ngẫu nhiên',
      body: `**Random subspaces:** mỗi bộ học trên **mọi mẫu** nhưng chỉ q thuộc tính rút ngẫu nhiên, thường q ≪ p. Hợp khi thuộc tính tương quan, xử lý chưa tốt, hoặc số mẫu quá ít so với số thuộc tính.

\`\`\`
                  Mẫu của mỗi bộ   Thuộc tính
Bagging           bootstrap        tất cả
Random subspaces  toàn bộ          q cái, chọn một lần cho mỗi bộ
Rừng ngẫu nhiên   bootstrap        tập con nhỏ, chọn lại ở từng nút
\`\`\`
**Rừng so với một cây:** ổn định hơn, trung bình thì chính xác hơn; đổi lại học tốn hơn nhiều, dự đoán tốn hơn một chút, và không còn đọc được như một cây.

Tóm tắt: rừng = bagging + random subspaces ở mức **nút**. Cách dựng cây trong rừng: xem Bài 4.`,
      pitfalls: ['Lẫn “chọn thuộc tính một lần cho cả bộ” với “chọn lại tại mỗi nút”.',
        '“Trung bình thì tốt hơn” không có nghĩa là rừng thắng mọi cây trên mọi tập dữ liệu.'] },
    { title: '6. Boosting: học từ lỗi của bộ trước',
      body: `Dễ tìm nhiều quy tắc đơn giản “thường đúng”, khó tìm một quy tắc rất chính xác. Boosting ghép nhiều **bộ học yếu** (weak learner), chỉ cần tốt hơn đoán ngẫu nhiên.

**Nguyên tắc:** học **tuần tự**; bộ h_{t+1} tập trung vào những mẫu h_{t} đoán sai.

**Hai chiến lược (tr.38):**
• **Arcing:** tăng **xác suất được chọn** của mẫu khó vào tập huấn luyện kế tiếp.
• **AdaBoost:** tăng **trọng số** của mẫu khó khi học.

Thuật toán không nhận trọng số mẫu (vd ID3) thì lấy mẫu có hoàn lại theo phân bố D_{t} (tr.49).

Tóm tắt: bagging song song, giảm variance; boosting tuần tự, giảm bias.`,
      pitfalls: ['“Accuracy ≥ 55%” ở tr.36 là ví dụ. Điều kiện cần là ε < 0.5.',
        'Tr.53 ghi “không giả định gì về bộ học yếu”, nhưng vẫn cần nó tốt hơn đoán ngẫu nhiên.'] },
    { title: '7. AdaBoost từng bước',
      body: `Nhãn y ∈ {−1, +1}. Bắt đầu với D_{1}(i) = 1/n. Ở vòng t:
\`\`\`math
ε_{t} = Σ D_{t}(i) trên các mẫu h_{t} đoán sai
α_{t} = ½ · ln((1 − ε_{t}) / ε_{t})
D_{t+1}(i) = D_{t}(i) · exp(−α_{t} · y_{i} · h_{t}(x_{i})) / Z_{t}
\`\`\`
Z_{t} làm tổng trọng số bằng 1. Cuối cùng:
\`\`\`math
H(x) = sign(Σ_{t} α_{t} · h_{t}(x))
\`\`\`
Mẫu đúng nhân e^{−α}, mẫu sai nhân e^{α}. Bộ có ε nhỏ thì α lớn, tiếng nói nặng hơn.

**Tính nhanh:** sau khi chuẩn hóa, mẫu sai có trọng số D/(2ε), mẫu đúng có D/(2(1 − ε)). Vì vậy tổng trọng số các mẫu vừa sai luôn bằng ½.

**Ví dụ (tr.45):** 10 mẫu, h_{1} sai 3: ε = 0.30, α = 0.42. Mẫu sai lên 0.1/0.6 = 0.167, mẫu đúng xuống 0.1/1.4 = 0.071.

Tóm tắt: ε → α → D mới → lặp.`,
      pitfalls: ['Tính ε bằng cách **đếm** mẫu sai chia n. Chỉ đúng ở vòng 1, khi trọng số còn đều.',
        'Quên chuẩn hóa: tổng D phải bằng 1 trước khi sang vòng sau.',
        'ε = 0.5 cho α = 0: bộ đó không đóng góp gì. ε > 0.5 cho α < 0, tương đương lật ngược dự đoán.'] },
    { title: '8. Khi nào boosting tốt, khi nào hỏng',
      body: `**Điểm mạnh:** nhanh, dễ cài, gần như chỉ có một tham số L. Nhiều dữ liệu thì thường tốt hơn bagging.

**Bộ gốc nên yếu:** stump (cây một tầng), cây giới hạn độ sâu, bộ tuyến tính.

**Dễ hỏng khi:** dữ liệu ít hoặc không đại diện, bộ gốc quá phức tạp, nhiều nhiễu, nhiều ngoại lai. Mẫu bị sai liên tục có trọng số tăng mãi, mà mẫu như vậy hay là ngoại lai.

**Về overfitting:** lý thuyết đoán L lớn sẽ overfit, thực tế thường không, nếu đủ dữ liệu. Ở tr.52, lỗi kiểm tra vẫn giảm **sau khi** lỗi huấn luyện đã bằng 0.

Tóm tắt: chọn L bằng validation, không bằng lỗi huấn luyện.`,
      pitfalls: ['Đọc tr.52 thành “AdaBoost không bao giờ overfit”. Slide viết “often”, kèm điều kiện đủ dữ liệu.',
        'Tr.50: lỗi huấn luyện về 0 sau O(log n) vòng chỉ đúng khi mọi ε_{t} thấp hơn 0.5 một khoảng cố định.'] }
  ],
  questions: [
    { id: 'ch13-1-q01', type: 'single', level: 1, tags: ['bias-variance'],
      stem: 'Theo slide, **bias cao** và **variance cao** thường xảy ra khi nào?',
      options: [
        { id: 'a', text: 'Bias cao khi underfitting; variance cao khi overfitting', why: 'Mô hình quá đơn giản thì sai có hệ thống; quá phức tạp thì dao động theo dữ liệu.' },
        { id: 'b', text: 'Bias cao khi overfitting; variance cao khi underfitting', why: 'Đảo ngược: mô hình overfit khớp rất sát dữ liệu nên bias thấp.' },
        { id: 'c', text: 'Cả hai đều cao khi overfitting và đều thấp khi underfitting', why: 'Trên đồ thị tr.6, khi độ phức tạp tăng thì hai đại lượng đi ngược chiều.' },
        { id: 'd', text: 'Bias cao khi thiếu dữ liệu; variance cao khi thừa dữ liệu', why: 'Thêm dữ liệu thường làm variance giảm, không làm tăng.' }
      ], answer: ['a'],
      explanation: 'Độ phức tạp thấp: bias cao, variance thấp (underfitting). Độ phức tạp cao: bias thấp, variance cao (overfitting).', ref: 'Bài 13.1 tr.6' },

    { id: 'ch13-1-q02', type: 'table', level: 3, tags: ['bias-variance', 'ensemble'],
      stem: 'Bốn mô hình cho cùng một bài toán. Mức lỗi mục tiêu là **không quá 5%** ở cả hai tập. Quy ước: lỗi huấn luyện trên 20% và hai lỗi lệch nhau không quá 3 điểm là **BIAS**; lỗi huấn luyện dưới 5% nhưng lỗi validation cao hơn ít nhất 10 điểm là **VAR**; đạt mục tiêu là **OK**.\nCột cuối: `GIAM_BIAS` nếu nên thử hướng của boosting, `GIAM_VAR` nếu nên thử hướng của bagging, `KHONG` nếu chưa cần.',
      corner: 'Mô hình', rows: ['M1', 'M2', 'M3', 'M4'], cols: ['Lỗi train', 'Lỗi validation', 'Chẩn đoán', 'Hướng xử lý'],
      mode: 'text', given: { '0|0': '28%', '0|1': '29%', '1|0': '1%', '1|1': '22%', '2|0': '3%', '2|1': '4%', '3|0': '0%', '3|1': '15%' },
      answer: { '0|2': 'BIAS', '0|3': 'GIAM_BIAS', '1|2': 'VAR', '1|3': 'GIAM_VAR', '2|2': 'OK', '2|3': 'KHONG', '3|2': 'VAR', '3|3': 'GIAM_VAR' },
      explanation: 'M1 sai nhiều ngay trên dữ liệu đã học: bias cao, boosting nhằm giảm bias. M2 và M4 gần như thuộc lòng tập huấn luyện nhưng kém trên dữ liệu mới: variance cao, bagging nhằm giảm variance. Chỉ nhìn lỗi validation thì M1 và M2 trông giống nhau, dù cần cách chữa ngược nhau.', ref: 'Bài 13.1 tr.6, 9, 33' },

    { id: 'ch13-1-q03', type: 'single', level: 2, tags: ['bias-variance', 'cay-quyet-dinh'],
      stem: 'Slide nêu thí nghiệm: nhiều cây quyết định cùng siêu tham số, học trên các mẫu dữ liệu **hơi khác nhau**. Thuộc tính quan trọng nhất lúc thì là Title, lúc là Sex, có lần là Fare. Điều này cho thấy gì?',
      options: [
        { id: 'a', text: 'Cây là bộ học không ổn định, dự đoán có variance lớn', why: 'Dữ liệu đổi ít mà cấu trúc cây đổi nhiều; đây là chỗ học kết hợp có ích.' },
        { id: 'b', text: 'Cây có bias lớn nên cần thêm thuộc tính mới', why: 'Accuracy huấn luyện trong bảng khoảng 87–90%; vấn đề được minh họa là sự dao động giữa các cây.' },
        { id: 'c', text: 'Thuật toán cài sai, vì cùng siêu tham số phải ra cùng một cây', why: 'Cây phụ thuộc cả dữ liệu; tập mẫu khác nhau thì cây có thể khác.' },
        { id: 'd', text: 'Nên giữ cây có accuracy huấn luyện cao nhất, bỏ các cây khác', why: 'Accuracy huấn luyện cao không đảm bảo tốt trên dữ liệu mới, và cách này không làm giảm tính bất ổn.' }
      ], answer: ['a'],
      explanation: 'Bộ học không ổn định: thay đổi nhỏ ở tập huấn luyện gây thay đổi lớn ở dự đoán, tức variance lớn. Gộp nhiều cây khác nhau làm dao động bù trừ bớt.', ref: 'Bài 13.1 tr.7–9' },

    { id: 'ch13-1-q04', type: 'table', level: 2, tags: ['ensemble', 'stacking'],
      stem: 'Mỗi mô tả ứng với cách kết hợp nào? Nhập mã: `PHIEU` (bỏ phiếu đa số), `TRONGSO` (trung bình có trọng số cố định), `GATING`, `STACKING`.',
      corner: '', rows: ['Ba bộ, bộ nào cũng một phiếu, lấy lớp nhiều phiếu nhất', 'Dùng w = (0.5, 0.3, 0.2) cho mọi ảnh, w học trên validation', 'Ảnh chụp đêm thì tin h_{2} nhiều hơn, ảnh ban ngày thì tin h_{1}', 'Dự đoán của ba bộ là đầu vào của một hồi quy logistic, học trên validation'], cols: ['Mã'],
      mode: 'text', answer: { '0|0': 'PHIEU', '1|0': 'TRONGSO', '2|0': 'GATING', '3|0': 'STACKING' },
      explanation: 'Phân biệt bằng hai câu hỏi. Trọng số có đổi theo x không? Có là gating. Có một mô hình tầng hai **học từ** các dự đoán không? Có là stacking.', ref: 'Bài 13.1 tr.13–16' },

    { id: 'ch13-1-q05', type: 'table', level: 3, tags: ['ensemble'],
      stem: 'Năm bộ phân lớp có trọng số w = (0.45, 0.15, 0.15, 0.15, 0.10), nhãn là ±1. Với mỗi đầu vào, tính nhãn theo **bỏ phiếu đa số**, tổng S = Σ w_{i} · h_{i}(x), và nhãn theo dấu của S. Nhập nhãn là 1 hoặc -1.',
      lang: 'none',
      code: `     h1  h2  h3  h4  h5
xa   +1  -1  -1  -1  +1
xb   +1  -1  -1  -1  -1
xc   -1  +1  +1  -1  +1`,
      corner: 'Đầu vào', rows: ['x_{a}', 'x_{b}', 'x_{c}'], cols: ['Nhãn theo phiếu', 'S', 'Nhãn theo S'],
      mode: 'num', tol: 0, tols: { '0|1': 0.002, '1|1': 0.002, '2|1': 0.002 },
      answer: { '0|0': -1, '0|1': 0.10, '0|2': 1, '1|0': -1, '1|1': -0.10, '1|2': -1, '2|0': 1, '2|1': -0.20, '2|2': -1 },
      explanation: `\`\`\`math
x_{a}: 0.45 − 0.15 − 0.15 − 0.15 + 0.10 = 0.10 → +1   (phiếu 2–3 → −1)
x_{b}: 0.45 − 0.15 − 0.15 − 0.15 − 0.10 = −0.10 → −1   (phiếu 1–4 → −1)
x_{c}: −0.45 + 0.15 + 0.15 − 0.15 + 0.10 = −0.20 → −1   (phiếu 3–2 → +1)
\`\`\`
Bộ có trọng số lớn có thể lật kết quả, nhưng không phải lúc nào cũng thắng: ở x_{b} nó thua khi cả bốn bộ kia cùng phản đối.`, ref: 'Bài 13.1 tr.13–14' },

    { id: 'ch13-1-q06', type: 'single', level: 4, tags: ['stacking', 'ensemble'],
      stem: 'Một nhóm làm stacking với ba bộ tầng một: 1-NN, Naïve Bayes, SVM tuyến tính. Họ huấn luyện tầng một trên tập T, lấy dự đoán của chúng **trên chính T**, rồi học bộ tầng hai từ các dự đoán đó. Biết T không có hai mẫu trùng x mà khác nhãn. Vấn đề và cách sửa?',
      options: [
        { id: 'a', text: '1-NN đúng 100% trên T nên tầng hai gần như chỉ nghe nó; cần học tầng hai trên tập validation', why: 'Mỗi mẫu của T có láng giềng gần nhất là chính nó. Độ tin cậy thật của từng bộ chỉ lộ ra trên dữ liệu chưa học.' },
        { id: 'b', text: 'Không có vấn đề, vì tầng hai cần thật nhiều mẫu nên dùng lại T là cách tận dụng dữ liệu tốt nhất', why: 'Nhiều mẫu nhưng đầu vào sai lệch: dự đoán trên T không giống dự đoán trên dữ liệu mới.' },
        { id: 'c', text: 'Ba bộ khác loại nên không kết hợp được; cần thay bằng ba bộ 1-NN học trên cùng tập T', why: 'Khác loại là một cách tạo đa dạng. Ba bộ 1-NN giống hệt nhau thì không có gì để kết hợp.' },
        { id: 'd', text: 'Tầng hai thiếu dữ liệu mới; cần học nó trên tập kiểm tra rồi báo kết quả trên chính tập đó', why: 'Dữ liệu là mới với tầng một, nhưng tập kiểm tra đã bị dùng để học nên kết quả báo cáo bị lạc quan.' }
      ], answer: ['a'],
      explanation: 'Slide yêu cầu học trọng số, hàm gating và tầng hai trên tập validation. Lý do: trên dữ liệu đã học, bộ overfit trông giỏi nhất, nên bộ gộp sẽ tin nhầm chỗ.', ref: 'Bài 13.1 tr.14–16' },

    { id: 'ch13-1-q07', type: 'multi', level: 2, partial: true, tags: ['ensemble'],
      stem: 'Cách nào tạo ra được các bộ phân lớp **khác nhau** để kết hợp?',
      options: [
        { id: 'a', text: 'Học SVM và KNN trên cùng một tập dữ liệu', why: 'Khác loại mô hình thì chung dữ liệu vẫn có đa dạng.' },
        { id: 'b', text: 'Học ba cây, mỗi cây trên một tập bootstrap riêng', why: 'Đây là bagging: đa dạng nhờ dữ liệu khác nhau.' },
        { id: 'c', text: 'Học ba bộ trên cùng các mẫu, mỗi bộ dùng một tập con thuộc tính ngẫu nhiên', why: 'Đây là random subspaces.' },
        { id: 'd', text: 'Chạy ba lần một thuật toán tất định trên cùng dữ liệu, cùng siêu tham số', why: 'Ba lần cho ra cùng một mô hình.' },
        { id: 'e', text: 'Nhân một bộ thành ba bản với trọng số 0.5, 0.3, 0.2', why: 'Tổng có trọng số của ba dự đoán giống nhau vẫn là dự đoán đó.' }
      ], answer: ['a', 'b', 'c'],
      explanation: 'Gộp chỉ có lợi khi các bộ mắc lỗi khác nhau. Nguồn khác biệt: loại mô hình, mẫu, thuộc tính, hoặc trọng số mẫu (boosting).', ref: 'Bài 13.1 tr.12, 17' },

    { id: 'ch13-1-q08', type: 'cloze', level: 2, tags: ['bagging', 'bootstrap'],
      stem: 'Điền vào mã giả của bagging cho bài toán phân lớp. D có n mẫu.',
      code: `với i = 1..L:
    B[i] ← rút {{b1}} mẫu từ D, {{b2}}
    h[i] ← học trên B[i]
    ước lượng lỗi của h[i] trên {{b3}}
H(x) ← {{b4}}`,
      blanks: [
        { id: 'b1', choices: ['n', 'n/L', '0.35·n'], answer: 'n' },
        { id: 'b2', choices: ['có hoàn lại', 'không hoàn lại', 'ưu tiên mẫu h[i-1] đoán sai'], answer: 'có hoàn lại' },
        { id: 'b3', choices: ['các mẫu của D không nằm trong B[i]', 'toàn bộ D', 'chính B[i]'], answer: 'các mẫu của D không nằm trong B[i]' },
        { id: 'b4', choices: ['lớp nhiều phiếu nhất trong h[1](x), …, h[L](x)', 'h[L](x)', 'dự đoán của bộ có lỗi nhỏ nhất'], answer: 'lớp nhiều phiếu nhất trong h[1](x), …, h[L](x)' }
      ],
      explanation: 'Mỗi tập bootstrap có đúng n mẫu, rút có hoàn lại [1], [2]. Mẫu bị bỏ ra dùng để đánh giá từng bộ [3]. Ưu tiên mẫu đoán sai là ý tưởng của boosting. Bước gộp [4] cũng có thể dùng trọng số hoặc gating.', ref: 'Bài 13.1 tr.19–21' },

    { id: 'ch13-1-q09', type: 'table', level: 3, tags: ['bagging', 'bootstrap'],
      stem: 'D có 8 mẫu, đánh số 1–8. Dưới đây là ba tập bootstrap và danh sách mọi mẫu của D mà mỗi bộ đoán sai. Tìm các mẫu **ngoài bootstrap** và **tỉ lệ lỗi trên các mẫu đó** (làm tròn 3 chữ số, hoặc nhập phân số).',
      lang: 'none',
      code: `      Tập bootstrap              Đoán sai (trên cả D)
h1    1, 1, 3, 4, 4, 6, 7, 8     3, 5
h2    2, 2, 2, 3, 5, 6, 6, 7     1, 4
h3    1, 2, 3, 4, 5, 5, 7, 8     2`,
      corner: 'Bộ', rows: ['h_{1}', 'h_{2}', 'h_{3}'], cols: ['Mẫu ngoài bootstrap', 'Lỗi ngoài bootstrap'],
      mode: 'num', tol: 0.005, modes: { '0|0': 'set', '1|0': 'set', '2|0': 'set' },
      placeholder: { '0|0': 'vd {1, 2}' },
      answer: { '0|0': '{2, 5}', '0|1': 0.5, '1|0': '{1, 4, 8}', '1|1': 0.667, '2|0': '{6}', '2|1': 0 },
      explanation: 'h₁ chưa thấy 2, 5 và sai mẫu 5: 1/2. Mẫu 3 cũng sai nhưng đã nằm trong tập học nên không tính. h₂ chưa thấy 1, 4, 8, sai 1 và 4: 2/3. h₃ chỉ chưa thấy 6 và đoán đúng: 0. Lấy số lỗi chia 8 (0.25, 0.25, 0.125) là sai vì trộn cả mẫu đã học. Với vài mẫu như ở đây, ước lượng này rất thô.', ref: 'Bài 13.1 tr.19, 21' },

    { id: 'ch13-1-q10', type: 'table', level: 3, tags: ['bootstrap'],
      stem: 'Một tập bootstrap được tạo bằng cách rút n lần có hoàn lại từ n mẫu, mỗi lần mọi mẫu có cơ hội như nhau. Xác suất để **một mẫu cho trước không được rút lần nào** là bao nhiêu? Làm tròn 3 chữ số.',
      corner: 'n', rows: ['2', '4', '10', 'rất lớn (n → ∞)'], cols: ['Xác suất vắng mặt'],
      mode: 'num', tol: 0.002, answer: { '0|0': 0.25, '1|0': 0.316, '2|0': 0.349, '3|0': 0.368 },
      explanation: `Mỗi lần rút không trúng với xác suất 1 − 1/n; n lần độc lập:
\`\`\`math
(1 − 1/n)^{n}: 0.5^{2} = 0.25;  0.75^{4} = 0.316;  0.9^{10} = 0.349;  n → ∞: 1/e = 0.368
\`\`\`
Slide chỉ ghi “~35%”, không có công thức. Với n lớn, con số đúng là khoảng 36.8%, tức mỗi tập bootstrap chứa khoảng 63.2% số mẫu **khác nhau** của D.`, ref: 'Bài 13.1 tr.19' },

    { id: 'ch13-1-q11', type: 'table', level: 2, tags: ['bagging', 'random-subspace', 'rung-ngau-nhien'],
      stem: 'So sánh ba phương pháp.\n**Mẫu** mà mỗi bộ dùng: `BOOT` (tập bootstrap) hoặc `TOANBO`.\n**Thuộc tính:** `TATCA` (xét tất cả), `MOTLAN` (tập con ngẫu nhiên, chọn một lần cho mỗi bộ), `MOINUT` (tập con ngẫu nhiên, chọn lại ở từng nút).',
      corner: 'Phương pháp', rows: ['Bagging', 'Random subspaces', 'Rừng ngẫu nhiên'], cols: ['Mẫu', 'Thuộc tính'],
      mode: 'text', answer: { '0|0': 'BOOT', '0|1': 'TATCA', '1|0': 'TOANBO', '1|1': 'MOTLAN', '2|0': 'BOOT', '2|1': 'MOINUT' },
      explanation: 'Bagging đổi mẫu, random subspaces đổi thuộc tính. Rừng dùng cả hai, nhưng tập con thuộc tính được rút lại ở **mỗi nút** (“node-level random subspaces”).', ref: 'Bài 13.1 tr.20, 23, 27' },

    { id: 'ch13-1-q12', type: 'single', level: 3, tags: ['random-subspace', 'ensemble'],
      stem: 'Dữ liệu có 60 bệnh nhân và 5000 gen, nhiều gen tương quan mạnh với nhau. Nhóm muốn mỗi bộ gốc vẫn dùng **đủ 60 bệnh nhân**, đồng thời giảm ảnh hưởng của tương quan và của việc có quá ít mẫu so với số thuộc tính. Phương pháp nào khớp nhất với các yêu cầu này?',
      options: [
        { id: 'a', text: 'Random subspaces với q nhỏ hơn 5000 nhiều', why: 'Mỗi bộ học trên mọi mẫu nhưng chỉ q thuộc tính; đúng ba mục tiêu nêu ở tr.23.' },
        { id: 'b', text: 'Bagging, mỗi bộ dùng đủ 5000 gen', why: 'Mỗi bộ chỉ thấy khoảng 63% số bệnh nhân khác nhau và vẫn phải đối mặt với 5000 gen.' },
        { id: 'c', text: 'AdaBoost với cây không giới hạn độ sâu', why: 'Slide cảnh báo boosting dễ hỏng khi ít mẫu và khi bộ gốc quá phức tạp.' },
        { id: 'd', text: 'Bỏ phiếu giữa 100 bản sao của một SVM', why: 'Các bản sao dự đoán giống nhau nên không giải quyết được yêu cầu nào.' }
      ], answer: ['a'],
      explanation: 'Random subspaces giảm **số thuộc tính** của mỗi bộ thay vì giảm số mẫu. Giá trị q vẫn cần chọn bằng validation.', ref: 'Bài 13.1 tr.23, 25, 40' },

    { id: 'ch13-1-q13', type: 'multi', level: 2, partial: true, tags: ['rung-ngau-nhien'],
      stem: 'So với một cây quyết định, những phát biểu nào **đúng** về rừng ngẫu nhiên theo slide?',
      options: [
        { id: 'a', text: 'Ổn định hơn vì variance giảm', why: 'Đây là ưu điểm đầu tiên ở tr.30.' },
        { id: 'b', text: 'Tốn tính toán hơn, nhất là ở giai đoạn học', why: 'Học tốn hơn nhiều, phân lớp tốn hơn một chút.' },
        { id: 'c', text: 'Mất khả năng đọc hiểu như một cây đơn', why: 'Không thể theo dõi hàng trăm cây như một tập luật.' },
        { id: 'd', text: 'Chính xác hơn mọi cây thành viên trên mọi tập dữ liệu', why: 'Slide chỉ nói **trung bình** thì tốt hơn các cây riêng lẻ.' },
        { id: 'e', text: 'Trong bản gốc, từng cây phải được tỉa trước khi gộp', why: 'Bản gốc không tỉa; việc gộp lo phần giảm variance.' }
      ], answer: ['a', 'b', 'c'],
      explanation: 'Đổi chi phí và khả năng diễn giải lấy sự ổn định. Thư viện cho phép giới hạn độ sâu cây (tr.29), nhưng đó là tùy chọn.', ref: 'Bài 13.1 tr.28–30' },

    { id: 'ch13-1-q14', type: 'single', level: 1, tags: ['boosting'],
      stem: 'Boosting chủ yếu nhằm mục đích gì và làm bằng cách nào?',
      options: [
        { id: 'a', text: 'Giảm bias, bằng cách học tuần tự và tập trung vào mẫu các bộ trước đoán sai', why: 'Đúng với phần động lực ở tr.33 và ý tưởng ở tr.35.' },
        { id: 'b', text: 'Giảm variance, bằng cách học song song trên các tập bootstrap độc lập', why: 'Đây là bagging.' },
        { id: 'c', text: 'Giảm nhiễu, bằng cách loại dần các mẫu bị đoán sai khỏi tập huấn luyện', why: 'Ngược lại: mẫu đoán sai được **tăng** mức quan trọng.' },
        { id: 'd', text: 'Giảm số chiều, bằng cách cho mỗi bộ một tập con thuộc tính ngẫu nhiên', why: 'Đây là random subspaces.' }
      ], answer: ['a'],
      explanation: 'Các phương pháp lấy mẫu giảm được variance nhưng có thể còn bias lớn. Boosting xếp các bộ yếu nối tiếp để sửa phần sai còn lại.', ref: 'Bài 13.1 tr.33, 35–37' },

    { id: 'ch13-1-q15', type: 'single', level: 2, tags: ['boosting', 'adaboost'],
      stem: 'Muốn chạy AdaBoost với ID3, nhưng ID3 không nhận trọng số mẫu. Slide đề nghị đưa phân bố D_{t} vào việc học bằng cách nào?',
      options: [
        { id: 'a', text: 'Tạo tập huấn luyện bằng cách rút có hoàn lại, mẫu i được chọn với xác suất D_{t}(i)', why: 'Weighted bootstrap sampling: mẫu nặng xuất hiện nhiều lần hơn.' },
        { id: 'b', text: 'Tạo tập huấn luyện bằng cách rút có hoàn lại, mọi mẫu có xác suất bằng nhau', why: 'Đây là bootstrap của bagging, D_{t} không được dùng tới.' },
        { id: 'c', text: 'Chỉ giữ những mẫu bộ trước đoán sai, bỏ hết mẫu đã đoán đúng', why: 'Mẫu đúng bị giảm trọng số chứ không bị xóa; bỏ hết thì phân bố lệch hẳn khỏi D_{t}.' },
        { id: 'd', text: 'Nhân giá trị các thuộc tính của mẫu i với D_{t}(i) rồi học như thường', why: 'Làm vậy đổi dữ liệu chứ không đổi mức quan trọng của mẫu.' }
      ], answer: ['a'],
      explanation: 'Thuật toán có hàm mất mát dạng tổng (vd hồi quy logistic) thì nhân D(i) vào từng số hạng. Thuật toán khác thì lấy mẫu lại theo D. Tăng xác suất chọn mẫu khó cũng là ý tưởng của arcing (tr.38).', ref: 'Bài 13.1 tr.38, 49' },

    { id: 'ch13-1-q16', type: 'table', level: 2, tags: ['adaboost'],
      stem: 'Trong AdaBoost, α = ½ · ln((1 − ε)/ε). Tính α và hệ số e^{α} mà trọng số của mẫu **bị đoán sai** được nhân vào (trước khi chuẩn hóa). Làm tròn 3 chữ số.',
      corner: 'ε', rows: ['0.1', '0.2', '0.4', '0.5'], cols: ['α', 'e^{α}'],
      mode: 'num', tol: 0.002, answer: { '0|0': 1.099, '0|1': 3, '1|0': 0.693, '1|1': 2, '2|0': 0.203, '2|1': 1.225, '3|0': 0, '3|1': 1 },
      explanation: `\`\`\`math
e^{α} = √((1 − ε)/ε):  √9 = 3;  √4 = 2;  √1.5 = 1.225;  √1 = 1
\`\`\`
ε càng nhỏ thì α càng lớn. Ở ε = 0.5, bộ học không hơn đoán ngẫu nhiên: α = 0 và trọng số không đổi. Ra 2.197 ở dòng đầu là quên hệ số ½.`, ref: 'Bài 13.1 tr.43' },

    { id: 'ch13-1-q17', type: 'cloze', level: 2, tags: ['adaboost'],
      stem: 'Điền vào mã giả AdaBoost. Nhãn y[i] và h[t](x) nhận giá trị ±1; Z là hệ số chuẩn hóa.',
      code: `D[i] ← {{b1}} với mọi i = 1..n
với t = 1..L:
    h[t] ← bộ học yếu, học với trọng số D
    ε ← {{b2}}
    α[t] ← {{b3}}
    D[i] ← D[i] · exp({{b4}}) / Z   với mọi i
H(x) ← {{b5}}`,
      blanks: [
        { id: 'b1', choices: ['1/n', '1', '1/L'], answer: '1/n' },
        { id: 'b2', choices: ['tổng D[i] của các mẫu h[t] đoán sai', 'số mẫu h[t] đoán sai chia n', 'tổng D[i] của các mẫu h[t] đoán đúng'], answer: 'tổng D[i] của các mẫu h[t] đoán sai' },
        { id: 'b3', choices: ['½·ln((1−ε)/ε)', '½·ln(ε/(1−ε))', '1 − ε'], answer: '½·ln((1−ε)/ε)' },
        { id: 'b4', choices: ['−α[t]·y[i]·h[t](x[i])', '+α[t]·y[i]·h[t](x[i])', '−α[t]·h[t](x[i])'], answer: '−α[t]·y[i]·h[t](x[i])' },
        { id: 'b5', choices: ['sign(Σ α[t]·h[t](x))', 'sign(Σ h[t](x))', 'h[L](x)'], answer: 'sign(Σ α[t]·h[t](x))' }
      ],
      explanation: 'Đoán đúng thì y·h = 1, số mũ là −α nên trọng số giảm; đoán sai thì y·h = −1, trọng số tăng [4]. Sai số phải tính theo D hiện tại [2]; đếm mẫu chỉ trùng kết quả ở vòng đầu.', ref: 'Bài 13.1 tr.42–43' },

    { id: 'ch13-1-q18', type: 'table', level: 3, tags: ['adaboost'],
      stem: 'AdaBoost trên 14 mẫu, D_{1} đều nhau. Bộ h_{1} đoán sai **2** mẫu. Tính các đại lượng sau vòng 1, làm tròn 3 chữ số. D_{2} là trọng số **đã chuẩn hóa**.',
      corner: 'Đại lượng', rows: ['ε_{1}', 'α_{1}', 'Z_{1}', 'D_{2} của mỗi mẫu h_{1} đoán sai', 'D_{2} của mỗi mẫu h_{1} đoán đúng'], cols: ['Giá trị'],
      mode: 'num', tol: 0.002, answer: { '0|0': 0.143, '1|0': 0.896, '2|0': 0.700, '3|0': 0.25, '4|0': 0.042 },
      explanation: `\`\`\`math
ε_{1} = 2/14 = 0.143;  α_{1} = ½ · ln(12/2) = ½ · ln 6 = 0.896
Z_{1} = 2 · (1/14) · √6 + 12 · (1/14) / √6 = 0.700
Sai:  (1/14) · √6 / 0.700 = 0.25
Đúng: (1/14) / √6 / 0.700 = 1/24 = 0.042
\`\`\`
Kiểm tra: 2 · 0.25 + 12 · (1/24) = 1, và nhóm mẫu sai chiếm đúng một nửa. Ra 0.175 và 0.029 là quên chia Z.`, ref: 'Bài 13.1 tr.43' },

    { id: 'ch13-1-q19', type: 'table', level: 3, tags: ['adaboost'],
      stem: 'Đang ở **vòng 2** của AdaBoost trên 5 mẫu, trọng số D_{2} và dự đoán của h_{2} cho dưới đây. Tính ε_{2}, α_{2} và D_{3} đã chuẩn hóa. Làm tròn 3 chữ số.',
      lang: 'none',
      code: `Mẫu    y   h2   D2
1     +1   -1   0.1
2     +1   +1   0.2
3     -1   -1   0.4
4     -1   -1   0.1
5     +1   -1   0.2`,
      corner: 'Đại lượng', rows: ['ε_{2}', 'α_{2}', 'D_{3}(1)', 'D_{3}(2)', 'D_{3}(3)', 'D_{3}(4)', 'D_{3}(5)'], cols: ['Giá trị'],
      mode: 'num', tol: 0.002, answer: { '0|0': 0.3, '1|0': 0.424, '2|0': 0.167, '3|0': 0.143, '4|0': 0.286, '5|0': 0.071, '6|0': 0.333 },
      explanation: `h_{2} sai mẫu 1 và 5, nên ε_{2} = 0.1 + 0.2 = 0.3 (không phải 2/5), α_{2} = ½ · ln(0.7/0.3) = 0.424.
\`\`\`math
Sai:  D / (2 · 0.3):  0.1 → 0.167;  0.2 → 0.333
Đúng: D / (2 · 0.7):  0.2 → 0.143;  0.4 → 0.286;  0.1 → 0.071
\`\`\`
Mẫu 3 vẫn nặng hơn mẫu 1 dù vừa được đoán đúng: trọng số tích lũy từ các vòng trước.`, ref: 'Bài 13.1 tr.43' },

    { id: 'ch13-1-q20', type: 'table', level: 3, tags: ['adaboost'],
      stem: 'AdaBoost cho ba stump trên một thuộc tính x:\n• h_{1}: +1 nếu x < 3, ngược lại −1; α_{1} = 0.3\n• h_{2}: +1 nếu x < 8, ngược lại −1; α_{2} = 0.4\n• h_{3}: +1 nếu x > 5, ngược lại −1; α_{3} = 0.9\nTính S(x) = Σ α_{t} · h_{t}(x) và nhãn H(x), nhập 1 hoặc -1.',
      corner: 'x', rows: ['2', '4', '6', '9'], cols: ['S(x)', 'H(x)'],
      mode: 'num', tol: 0.002, tols: { '0|1': 0, '1|1': 0, '2|1': 0, '3|1': 0 },
      answer: { '0|0': -0.2, '0|1': -1, '1|0': -0.8, '1|1': -1, '2|0': 1.0, '2|1': 1, '3|0': 0.2, '3|1': 1 },
      explanation: `\`\`\`math
x = 2:  0.3 + 0.4 − 0.9 = −0.2 → −1
x = 4: −0.3 + 0.4 − 0.9 = −0.8 → −1
x = 6: −0.3 + 0.4 + 0.9 =  1.0 → +1
x = 9: −0.3 − 0.4 + 0.9 =  0.2 → +1
\`\`\`
Bỏ phiếu đều sẽ sai ở x = 2 và x = 9: ở đó hai bộ kia cùng chống h_{3}, nhưng 0.3 + 0.4 < 0.9.`, ref: 'Bài 13.1 tr.43, 48' },

    { id: 'ch13-1-q21', type: 'multi', level: 3, partial: true, tags: ['adaboost'],
      stem: 'Những phát biểu nào **đúng** về một vòng của AdaBoost?',
      options: [
        { id: 'a', text: 'Nếu ε_{t} = 0.5 thì D_{t+1} = D_{t} và h_{t} không ảnh hưởng tới H', why: 'α = 0 nên mọi hệ số nhân đều bằng 1 và số hạng α·h bằng 0.' },
        { id: 'b', text: 'Bộ h_{t} có ε_{t} = 0.7 dùng với α âm tương đương bộ lật ngược −h_{t} có sai số 0.3', why: 'α(0.7) = −α(0.3), nên α(0.7)·h = α(0.3)·(−h).' },
        { id: 'c', text: 'Bộ ở vòng sau có thể có α lớn hơn bộ ở vòng trước', why: 'α chỉ phụ thuộc ε của vòng đó. Trong ví dụ tr.45–47, α tăng 0.42, 0.65, 0.92.' },
        { id: 'd', text: 'Nếu ε_{t} = 0.5 thì trọng số các mẫu sai vẫn tăng', why: 'e^{0} = 1: không trọng số nào thay đổi.' },
        { id: 'e', text: 'Mẫu vừa được đoán đúng luôn nhẹ hơn mẫu vừa bị đoán sai', why: 'Còn tùy trọng số trước đó: một mẫu rất nặng được đoán đúng vẫn có thể nặng hơn.' }
      ], answer: ['a', 'b', 'c'],
      explanation: 'Mọi thứ suy ra từ α = ½ · ln((1 − ε)/ε): bằng 0 tại 0.5, đổi dấu khi thay ε bằng 1 − ε, và không phụ thuộc thứ tự vòng.', ref: 'Bài 13.1 tr.43, 45–47' },

    { id: 'ch13-1-q22', type: 'single', level: 4, tags: ['adaboost', 'bagging'],
      stem: 'Tập huấn luyện có khoảng 12% mẫu bị **ghi sai nhãn**. Khi tăng số bộ L, lỗi validation của AdaBoost giảm rồi tăng dần, còn của bagging giữ ổn định. Tập validation có nhãn sạch. Giải thích và bước tiếp theo nào hợp lý nhất?',
      options: [
        { id: 'a', text: 'Mẫu sai nhãn bị đoán sai nhiều lần nên nặng dần; soát lại các mẫu nặng nhất, giảm L hoặc dùng bagging', why: 'Đúng cơ chế ở tr.51: mẫu nặng nhất thường là ngoại lai. Danh sách mẫu nặng cũng là gợi ý để tìm nhãn sai.' },
        { id: 'b', text: 'Số vòng còn ít nên mẫu sai nhãn chưa được học hết; tăng L cho tới khi lỗi huấn luyện bằng 0', why: 'Học hết các nhãn sai chính là học nhiễu; lỗi validation đang tăng theo L.' },
        { id: 'c', text: 'Các stump quá yếu để vượt qua nhiễu; thay bằng cây không giới hạn độ sâu rồi giữ nguyên L', why: 'Bộ gốc phức tạp càng dễ khớp nhãn sai; slide xếp đây là một trường hợp boosting thất bại.' },
        { id: 'd', text: 'AdaBoost không nhạy với nhãn sai vì trọng số được chuẩn hóa; nguyên nhân là tập validation quá nhỏ', why: 'Chuẩn hóa chỉ giữ tổng bằng 1, tỉ lệ dồn vào mẫu sai nhãn vẫn tăng. Bagging đo trên cùng tập đó lại ổn định.' }
      ], answer: ['a'],
      explanation: 'Boosting coi mẫu khó là mẫu cần học kỹ hơn, không phân biệt được “khó” với “ghi sai”. Bagging không tăng trọng số cho mẫu sai nên ít bị kéo theo. Lựa chọn cuối cùng vẫn phải kiểm bằng validation.', ref: 'Bài 13.1 tr.51, 53' },

    { id: 'ch13-1-q23', type: 'single', level: 3, tags: ['adaboost'],
      stem: 'Lỗi (%) của AdaBoost theo số vòng L như dưới đây. Nên chọn L nào trong các giá trị đã thử?',
      lang: 'none',
      code: `L             1     5    20   100   500
Huấn luyện   12     0     0     0     0
Validation   18   9.5   6.1   4.4   4.9`,
      options: [
        { id: 'a', text: 'L = 100', why: 'Lỗi validation nhỏ nhất, 4.4%.' },
        { id: 'b', text: 'L = 5', why: 'Lỗi huấn luyện vừa về 0, nhưng lỗi validation còn giảm hơn một nửa nếu chạy tiếp.' },
        { id: 'c', text: 'L = 500', why: 'Nhiều vòng hơn nhưng lỗi validation đã nhích lên và tốn gấp 5 lần.' },
        { id: 'd', text: 'L = 1', why: 'Đơn giản nhất nhưng lỗi cao nhất ở cả hai tập.' }
      ], answer: ['a'],
      explanation: 'Lỗi huấn luyện bằng 0 không phải tín hiệu dừng: ở tr.52, lỗi kiểm tra tiếp tục giảm sau thời điểm đó. L là tham số cần chọn, và phải chọn trên validation.', ref: 'Bài 13.1 tr.52–53' },

    { id: 'ch13-1-q24', type: 'scenario', level: 4, tags: ['adaboost'],
      stem: 'Bài làm sau chạy AdaBoost trên 10 mẫu. h_{1} đoán sai mẫu 1, 2. h_{2} đoán sai mẫu 3, 4, 5, 6.',
      lang: 'none',
      code: `Bước 1: ε₁ = 2/10 = 0.2, α₁ = ½·ln(0.8/0.2) = 0.693
Bước 2: D₂ = 0.25 cho mẫu 1, 2; D₂ = 0.0625 cho mẫu 3..10
Bước 3: ε₂ = 4/10 = 0.4
Bước 4: α₂ = ½·ln(0.6/0.4) = 0.203`,
      parts: [
        { type: 'single', stem: 'Bước **đầu tiên** bị sai là bước nào, vì sao?', options: [
          { id: 'a', text: 'Bước 3: phải cộng D₂ của các mẫu sai, không đếm mẫu', why: 'Trọng số không còn đều sau vòng 1.' },
          { id: 'b', text: 'Bước 1: phải dùng log₂ thay cho ln', why: 'Slide dùng ln, và α₁ = 0.693 là đúng.' },
          { id: 'c', text: 'Bước 2: mẫu đoán sai phải bị giảm trọng số', why: 'AdaBoost tăng trọng số mẫu sai; tổng 2·0.25 + 8·0.0625 = 1 cũng đúng.' },
          { id: 'd', text: 'Bước 4: công thức α₂ bị đảo tử và mẫu', why: 'Công thức đúng; kết quả sai vì ε₂ đưa vào đã sai.' }
        ], answer: ['a'], explanation: 'Bước 4 chỉ sai theo bước 3.' },
        { type: 'table', stem: 'Tính lại cho đúng, làm tròn 3 chữ số.', corner: 'Đại lượng', rows: ['ε_{2}', 'α_{2}', 'D_{3} của mẫu 3 (chuẩn hóa)', 'D_{3} của mẫu 1 (chuẩn hóa)'], cols: ['Giá trị'],
          mode: 'num', tol: 0.002, answer: { '0|0': 0.25, '1|0': 0.549, '2|0': 0.125, '3|0': 0.167 },
          explanation: `\`\`\`math
ε_{2} = 4 · 0.0625 = 0.25;  α_{2} = ½ · ln 3 = 0.549
Mẫu 3 (sai):  0.0625 / (2 · 0.25) = 0.125
Mẫu 1 (đúng): 0.25 / (2 · 0.75) = 0.167
\`\`\`` }
      ],
      explanation: 'h₂ sai nhiều mẫu hơn h₁ nhưng toàn mẫu nhẹ, nên sai số có trọng số chỉ 0.25. Đếm mẫu làm h₂ bị đánh giá thấp: α₂ còn 0.203 thay vì 0.549.', ref: 'Bài 13.1 tr.43' },

    { id: 'ch13-1-tl1', type: 'scenario', essay: true, level: 3, tags: ['adaboost'],
      stem: '**Tự luận.** Lọc thư rác bằng AdaBoost, 8 email, y = +1 là thư rác. Có ba quy tắc, mỗi quy tắc đoán +1 nếu email có đặc điểm tương ứng, ngược lại −1:\n• **A:** có liên kết · **B:** viết HOA nhiều · **C:** người gửi lạ\nBảng ghi dự đoán của từng quy tắc. Chạy **3 vòng**, mỗi vòng chọn quy tắc có ε nhỏ nhất theo D_{t} (được chọn lại quy tắc cũ). Số trung gian giữ ít nhất 4 chữ số hoặc dùng phân số; đáp án làm tròn 3 chữ số.',
      lang: 'none',
      code: `Email   y    A    B    C
1      +1   +1   -1   +1
2      +1   +1   -1   +1
3      +1   -1   +1   -1
4      +1   +1   +1   -1
5      -1   -1   +1   -1
6      -1   -1   -1   +1
7      -1   +1   -1   -1
8      -1   -1   +1   -1`,
      parts: [
        { type: 'table', stem: '**Vòng 1.** Sai số của từng quy tắc theo D_{1}, và α_{1} của quy tắc được chọn.', corner: '', rows: ['ε của A', 'ε của B', 'ε của C', 'α_{1}'], cols: ['Giá trị'],
          mode: 'num', tol: 0.002, answer: { '0|0': 0.25, '1|0': 0.5, '2|0': 0.375, '3|0': 0.549 },
          explanation: 'A sai email 3, 7; B sai 1, 2, 5, 8; C sai 3, 4, 6. Chọn A: α₁ = ½ · ln 3 = 0.549.' },
        { type: 'table', stem: '**Vòng 2.** Cập nhật D rồi tính lại sai số của cả ba, và α_{2}.', corner: '', rows: ['ε của A', 'ε của B', 'ε của C', 'α_{2}'], cols: ['Giá trị'],
          mode: 'num', tol: 0.002, answer: { '0|0': 0.5, '1|0': 0.333, '2|0': 0.417, '3|0': 0.347 },
          explanation: `D_{2}: email 3, 7 là 1/4; sáu email còn lại là 1/12.
\`\`\`math
A: 1/4 + 1/4 = 0.5;  B: 4 · (1/12) = 0.333;  C: 1/4 + 2 · (1/12) = 0.417
\`\`\`
Chọn B: α_{2} = ½ · ln 2 = 0.347.` },
        { type: 'table', stem: '**Vòng 3.** Cập nhật D rồi tính lại, và α_{3}.', corner: '', rows: ['ε của A', 'ε của B', 'ε của C', 'α_{3}'], cols: ['Giá trị'],
          mode: 'num', tol: 0.002, answer: { '0|0': 0.375, '1|0': 0.5, '2|0': 0.3125, '3|0': 0.394 },
          explanation: `D_{3}: email 1, 2, 5, 8 là 1/8; email 3, 7 là 3/16; email 4, 6 là 1/16.
\`\`\`math
A: 2 · (3/16) = 0.375;  B: 4 · (1/8) = 0.5;  C: 3/16 + 2 · (1/16) = 5/16 = 0.3125
\`\`\`
Chọn C: α_{3} = ½ · ln(11/5) = 0.394.` },
        { type: 'table', stem: 'Email mới: **không** có liên kết, viết HOA nhiều, người gửi lạ. Tính S = Σ α_{t} · h_{t}(x) và nhãn (1 hoặc -1).', corner: '', rows: ['Email mới'], cols: ['S', 'Nhãn'],
          mode: 'num', tol: 0.002, tols: { '0|1': 0 }, answer: { '0|0': 0.191, '0|1': 1 },
          explanation: '−0.5493 + 0.3466 + 0.3942 = 0.1915 > 0 → thư rác. A có trọng số lớn nhất nhưng thua khi B và C cùng phản đối.' }
      ],
      explanation: `**Điểm đáng chú ý:** B sai một nửa số email nên ở vòng 1 vô dụng, nhưng lại đúng cả hai email mà A sai, vì vậy thành lựa chọn tốt nhất ở vòng 2. Quy tắc vừa dùng luôn có sai số 0.5 theo phân bố mới.

**Thang điểm gợi ý (10):** vòng 1 3; vòng 2 3; vòng 3 2; email mới 2. Để đáp án dạng phân số cũng được.

**Sai lầm hay gặp:** ở vòng 2 vẫn đếm email sai chia 8, ra 0.25; 0.5; 0.375 và lại chọn A.`, ref: 'Bài 13.1 tr.34, 42–43' },

    { id: 'ch13-1-tl2', type: 'scenario', essay: true, level: 3, tags: ['bagging', 'bootstrap'],
      stem: '**Tự luận.** Bagging với 3 stump trên một thuộc tính x. Stump có dạng “+1 nếu x < θ, ngược lại −1” hoặc chiều ngược lại. Với mỗi tập bootstrap: ngưỡng θ là **trung điểm của hai giá trị x khác nhau kề nhau có trong tập đó**; chọn stump sai ít nhất trên tập đó, mẫu rút nhiều lần được tính nhiều lần.',
      lang: 'none',
      code: `Mẫu    1   2   3   4   5   6   7
x      1   2   4   5   7   8  10
y     +1  +1  +1  -1  +1  -1  -1

B1 = 1, 2, 5, 6, 6, 7, 7
B2 = 1, 2, 3, 4, 4, 5, 6
B3 = 1, 1, 2, 4, 6, 7, 7`,
      parts: [
        { type: 'table', stem: 'Ngưỡng θ của stump học được từ mỗi tập.', corner: 'Bộ', rows: ['h_{1}', 'h_{2}', 'h_{3}'], cols: ['θ'],
          mode: 'num', tol: 0, answer: { '0|0': 7.5, '1|0': 4.5, '2|0': 3.5 },
          explanation: 'Cả ba có dạng “+1 nếu x < θ”. B1 có x = 1, 2, 7 (+) và 8, 10 (−): θ = 7.5, không sai mẫu nào. B2: θ = 4.5 chỉ sai mẫu 5; θ = 7.5 sai mẫu 4 **hai lần**. B3 có x = 1, 2 (+) và 5, 8, 10 (−): θ = (2 + 5)/2 = 3.5.' },
        { type: 'table', stem: 'Các mẫu ngoài bootstrap và tỉ lệ lỗi trên các mẫu đó.', corner: 'Bộ', rows: ['h_{1}', 'h_{2}', 'h_{3}'], cols: ['Mẫu ngoài bootstrap', 'Lỗi'],
          mode: 'num', tol: 0.005, modes: { '0|0': 'set', '1|0': 'set', '2|0': 'set' }, answer: { '0|0': '{3, 4}', '0|1': 0.5, '1|0': '{7}', '1|1': 0, '2|0': '{3, 5}', '2|1': 1 },
          explanation: 'h₁: mẫu 3 đúng, mẫu 4 (x = 5 < 7.5 nên đoán +1) sai. h₂: mẫu 7 đúng. h₃: mẫu 3 (x = 4) và 5 (x = 7) đều bị đoán −1, sai cả hai.' },
        { type: 'table', stem: 'Tổng phiếu h_{1}(x) + h_{2}(x) + h_{3}(x) và nhãn của H (1 hoặc -1).', corner: 'x', rows: ['3', '4.2', '6', '9'], cols: ['Tổng phiếu', 'H(x)'],
          mode: 'num', tol: 0, answer: { '0|0': 3, '0|1': 1, '1|0': 1, '1|1': 1, '2|0': -1, '2|1': -1, '3|0': -3, '3|1': -1 },
          explanation: 'H đổi dấu tại 4.5, là ngưỡng nằm giữa ba ngưỡng 3.5, 4.5, 7.5.' }
      ],
      explanation: `**Nhận xét:** ba tập bootstrap cho ba ngưỡng khá xa nhau (3.5 đến 7.5): stump cũng dao động theo dữ liệu. Bỏ phiếu lấy ngưỡng ở giữa, ít bị một tập lệch kéo đi.

**Thang điểm gợi ý (10):** ba stump 4; mẫu và lỗi ngoài bootstrap 3; bỏ phiếu 3. Chỉ ghi nhãn mà không ghi tổng phiếu vẫn được.

**Sai lầm hay gặp:** bỏ các mẫu lặp khi đếm lỗi; đo lỗi trên mẫu đã học, ra 0; 1/7; 0.`, ref: 'Bài 13.1 tr.19–21' },

    /* ---------- Nâng cao: design/ch13-1-nang-cao.md ---------- */
    { id: 'ch13-1-q25', type: 'table', level: 3, tags: ['ensemble', 'nang-cao'],
      stem: 'L bộ phân lớp hai lớp, mỗi bộ đoán đúng với xác suất p. Tính xác suất **bỏ phiếu đa số** đoán đúng, làm tròn 3 chữ số. Ba dòng đầu: các bộ sai **độc lập** với nhau. Dòng cuối: ba bộ là bản sao của nhau.',
      corner: 'Trường hợp', rows: ['L = 3, p = 0.7, độc lập', 'L = 5, p = 0.7, độc lập', 'L = 3, p = 0.4, độc lập', 'L = 3, p = 0.7, bản sao'], cols: ['P(đa số đúng)'],
      mode: 'num', tol: 0.002, answer: { '0|0': 0.784, '1|0': 0.837, '2|0': 0.352, '3|0': 0.7 },
      explanation: `Đa số đúng khi có hơn L/2 bộ đúng:
\`\`\`math
L = 3: p^{3} + 3 · p^{2} · (1 − p) = 0.343 + 0.441 = 0.784
L = 5: p^{5} + 5 · p^{4} · (1 − p) + 10 · p^{3} · (1 − p)^{2} = 0.837
p = 0.4: 0.064 + 0.288 = 0.352
\`\`\`
Ba điều rút ra: thêm bộ độc lập tốt hơn ngẫu nhiên thì có lợi; bộ **kém** hơn ngẫu nhiên thì bỏ phiếu còn tệ hơn; bản sao không giúp gì.
**Mở rộng ngoài slide:** slide chỉ yêu cầu các bộ “diverse”. Trong thực tế các bộ học chung nguồn dữ liệu nên không độc lập hoàn toàn. Do Claude soạn, cùng ý với ghi chú Cornell CS3780.`, ref: 'Bài 13.1 tr.12–13' },

    { id: 'ch13-1-q26', type: 'table', level: 4, tags: ['ensemble', 'nang-cao'],
      stem: 'Ba bộ phân lớp hai lớp, bộ nào cũng đúng **70%** trên cùng 10 mẫu. Dưới đây là các mẫu mỗi bộ đoán sai trong ba tình huống. Accuracy (%) của bỏ phiếu đa số trên 10 mẫu đó là bao nhiêu?',
      lang: 'none',
      code: `       h1 sai      h2 sai      h3 sai
I      1, 2, 3     4, 5, 6     7, 8, 9
II     1, 2, 3     1, 2, 3     1, 2, 3
III    1, 2, 3     1, 2, 4     3, 4, 5`,
      corner: 'Tình huống', rows: ['I', 'II', 'III'], cols: ['Accuracy của H (%)'],
      mode: 'num', tol: 0, answer: { '0|0': 100, '1|0': 70, '2|0': 60 }, placeholder: { '0|0': 'vd 55' },
      explanation: 'H sai ở mẫu có **ít nhất hai** bộ cùng sai. I: không mẫu nào. II: mẫu 1, 2, 3. III: mẫu 1, 2 (h₁, h₂), 3 (h₁, h₃), 4 (h₂, h₃), tức 4 mẫu.\nTình huống III cho thấy bỏ phiếu có thể **tệ hơn** từng thành viên, dù các bộ không giống hệt nhau. Điều quyết định là lỗi có trùng nhau theo cặp hay không. Do Claude soạn.', ref: 'Bài 13.1 tr.12–13' },

    { id: 'ch13-1-q27', type: 'table', level: 3, tags: ['bagging', 'bias-variance', 'nang-cao'],
      stem: 'L mô hình hồi quy có cùng phương sai dự đoán σ^{2} = 8 và tương quan từng cặp ρ. Phương sai của dự đoán trung bình là:\n```math\nVar = ρ · σ^{2} + (1 − ρ) · σ^{2} / L\n```\nTính Var cho từng trường hợp.',
      corner: 'Trường hợp', rows: ['ρ = 0, L = 8', 'ρ = 0.5, L = 8', 'ρ = 0.5, L → ∞', 'ρ = 1, L = 8'], cols: ['Var'],
      mode: 'num', tol: 0.01, answer: { '0|0': 1, '1|0': 4.5, '2|0': 4, '3|0': 8 },
      explanation: `\`\`\`math
ρ = 0:            8/8 = 1
ρ = 0.5, L = 8:   4 + 4/8 = 4.5
ρ = 0.5, L → ∞:   4
ρ = 1:            8
\`\`\`
Tăng L chỉ làm nhỏ số hạng thứ hai; phần ρ · σ^{2} là sàn. Muốn hạ sàn phải làm các mô hình **bớt tương quan**, đó là lý do rừng ngẫu nhiên giới hạn thuộc tính ở từng nút.
**Mở rộng ngoài slide:** công thức có trong sách Hastie và cộng sự (slide có dẫn sách này), slide không ghi.`, ref: 'Bài 13.1 tr.9, 23, 27' },

    { id: 'ch13-1-q28', type: 'scenario', level: 4, tags: ['bagging', 'bootstrap', 'nang-cao'],
      stem: 'Bagging với 5 bộ trên 6 mẫu. Bảng ghi dự đoán; dấu `*` nghĩa là mẫu đó **nằm ngoài** tập bootstrap của bộ ở cột đó. Lỗi ngoài bootstrap **của cả tập hợp** được tính như sau: với mỗi mẫu, chỉ những bộ chưa thấy mẫu đó được bỏ phiếu; rồi lấy tỉ lệ mẫu bị đoán sai.',
      lang: 'none',
      code: `Mẫu   y     h1    h2    h3    h4    h5
1    +1    +1*   +1    +1*   -1*   +1
2    -1    -1    +1*   -1    -1    -1
3    +1    +1    -1*   +1    -1*   -1*
4    -1    -1*   -1    -1    -1*   -1*
5    +1    +1    +1    -1*   +1    +1
6    -1    -1    -1*   +1    -1    -1`,
      parts: [
        { type: 'table', stem: 'Tính hai tỉ lệ lỗi, làm tròn 3 chữ số hoặc nhập phân số.', corner: '', rows: ['Chỉ các bộ chưa thấy mẫu bỏ phiếu', 'Cả 5 bộ cùng bỏ phiếu trên mọi mẫu'], cols: ['Tỉ lệ lỗi'],
          mode: 'num', tol: 0.005, answer: { '0|0': 0.5, '1|0': 0.167 },
          explanation: 'Phiếu của các bộ có dấu `*`: mẫu 1 là 2–1 cho +1 (đúng); mẫu 2 chỉ h₂, +1 (sai); mẫu 3 ba phiếu −1 (sai); mẫu 4 ba phiếu −1 (đúng); mẫu 5 chỉ h₃, −1 (sai); mẫu 6 chỉ h₂, −1 (đúng). Lỗi 3/6. Khi cả 5 bộ bỏ phiếu, chỉ mẫu 3 sai (2–3): 1/6.' },
        { type: 'single', stem: 'Không có tập validation riêng. Nên dùng con số nào để ước lượng lỗi trên dữ liệu mới?', options: [
          { id: 'a', text: 'Tỉ lệ thứ nhất, vì mỗi phiếu đến từ bộ chưa học mẫu đó', why: 'Nó đóng vai trò gần giống tập validation.' },
          { id: 'b', text: 'Tỉ lệ thứ hai, vì dùng đủ 5 bộ nên phản ánh đúng H', why: 'Phần lớn phiếu đến từ bộ đã học chính mẫu đó, nên kết quả lạc quan.' },
          { id: 'c', text: 'Trung bình hai tỉ lệ, để sai lệch hai bên bù trừ nhau', why: 'Không có căn cứ nào cho thấy hai sai lệch bù nhau.' }
        ], answer: ['a'], explanation: 'Ước lượng này hơi bi quan vì mỗi mẫu chỉ có một phần số bộ bỏ phiếu, và với 6 mẫu thì rất dao động.' }
      ],
      explanation: 'Slide tr.21 dùng dữ liệu ngoài bootstrap để đánh giá **từng** h_{i}. Cùng ý tưởng đó, gộp theo từng mẫu, cho ước lượng lỗi của **cả tập hợp**.\n**Mở rộng ngoài slide**, theo dạng ghi chú bagging của Cornell CS3780; dữ liệu do Claude soạn.', ref: 'Bài 13.1 tr.21' },

    { id: 'ch13-1-q29', type: 'table', level: 4, tags: ['adaboost', 'nang-cao'],
      stem: 'AdaBoost trên 15 mẫu, D_{1} đều nhau, ε_{1} < 0.5. Sau vòng 1, đã chuẩn hóa, có **3 mẫu nặng 1/6** và **12 mẫu nặng 1/24**. Suy ngược lại các đại lượng sau (làm tròn 3 chữ số).',
      corner: 'Đại lượng', rows: ['Số mẫu h_{1} đoán sai', 'ε_{1}', 'α_{1}', 'Sai số của chính h_{1} nếu tính theo D_{2}'], cols: ['Giá trị'],
      mode: 'num', tol: 0.002, tols: { '0|0': 0 }, answer: { '0|0': 3, '1|0': 0.2, '2|0': 0.693, '3|0': 0.5 },
      explanation: `ε_{1} < 0.5 nên α_{1} > 0: mẫu **nặng** là mẫu bị đoán sai. Vậy h_{1} sai 3 mẫu, ε_{1} = 3/15 = 0.2, α_{1} = ½ · ln 4 = 0.693. Kiểm lại: tỉ số hai trọng số là (1/6)/(1/24) = 4 = e^{2α}.
Theo D_{2}, h_{1} có sai số 3 · (1/6) = 0.5. Điều này luôn đúng: phân bố mới khiến bộ vừa học không hơn đoán ngẫu nhiên, nên bộ học tìm được sai số dưới 0.5 sẽ **không** chọn lại đúng bộ đó ở vòng kế tiếp.
Do Claude soạn, cùng dạng cập nhật trọng số với CMU 07-380 HW7.`, ref: 'Bài 13.1 tr.43' },

    { id: 'ch13-1-q30', type: 'table', level: 3, tags: ['adaboost', 'nang-cao'],
      stem: 'Lỗi huấn luyện của H sau T vòng AdaBoost không vượt quá Z_{1} · Z_{2} · … · Z_{T}, với Z_{t} = 2√(ε_{t}(1 − ε_{t})). Trên n mẫu, lỗi nhỏ hơn 1/n nghĩa là không sai mẫu nào.\nGiả sử **mọi** vòng có cùng sai số ε. Tính Z (3 chữ số) và số vòng T **nhỏ nhất** để cận này nhỏ hơn 1/n. Khi tính T hãy giữ Z với ít nhất 4 chữ số.',
      corner: 'Trường hợp', rows: ['ε = 0.2, n = 100', 'ε = 0.2, n = 10000', 'ε = 0.3, n = 100'], cols: ['Z', 'T'],
      mode: 'num', tol: 0, tols: { '0|0': 0.002, '1|0': 0.002, '2|0': 0.002 }, answer: { '0|0': 0.8, '0|1': 21, '1|0': 0.8, '1|1': 42, '2|0': 0.917, '2|1': 53 },
      explanation: `Cần Z^{T} < 1/n, tức T > ln n / (−ln Z):
\`\`\`math
4.6052 / 0.2231 = 20.6 → 21;  9.2103 / 0.2231 = 41.3 → 42;  4.6052 / 0.0872 = 52.8 → 53
\`\`\`
n tăng 100 lần mà T chỉ tăng gấp đôi: đây là O(log n) ở tr.50. Bộ yếu hơn thì cần nhiều vòng hơn; ε = 0.5 cho Z = 1 và cận không bao giờ giảm. Vì vậy phát biểu ở tr.50 cần mọi ε_{t} thấp hơn 0.5 một khoảng cố định. Đây là **cận trên**, thực tế có thể cần ít vòng hơn.
**Mở rộng ngoài slide**, theo dạng đề CMU 10-701 năm 2010, câu 6.3; số liệu do Claude soạn.`, ref: 'Bài 13.1 tr.50' },

    { id: 'ch13-1-q31', type: 'cloze', level: 3, tags: ['adaboost', 'nang-cao'],
      stem: 'Hoàn thành AdaBoost với bộ gốc là **stump** (scikit-learn 1.7, numpy). `X`, `y` là mảng numpy, `y` nhận ±1; giả sử 0 < eps < 0.5 ở mọi vòng.',
      code: `D = np.full(n, 1 / n)
F = np.zeros(n)
for t in range(T):
    h = DecisionTreeClassifier(max_depth={{b1}})
    h.fit(X, y, sample_weight={{b2}})
    p = h.predict(X)
    eps = {{b3}}
    a = 0.5 * np.log((1 - eps) / eps)
    D = D * np.exp({{b4}})
    D = D / D.sum()
    F = F + {{b5}}
H = np.sign(F)`,
      blanks: [
        { id: 'b1', choices: ['1', 'None', 'n'], answer: '1' },
        { id: 'b2', choices: ['D', 'y', 'F'], answer: 'D' },
        { id: 'b3', choices: ['D[p != y].sum()', '(p != y).mean()', 'D[p == y].sum()'], answer: 'D[p != y].sum()' },
        { id: 'b4', choices: ['-a * y * p', 'a * y * p', '-a * p'], answer: '-a * y * p' },
        { id: 'b5', choices: ['a * p', 'p', 'D * p'], answer: 'a * p' }
      ],
      explanation: 'Stump là cây một tầng [1]. D phải đi vào **cả** việc học [2] lẫn việc tính sai số [3]; `(p != y).mean()` là đếm mẫu, chỉ đúng khi D đều. y·p bằng 1 khi đúng và −1 khi sai, nên mũ −a·y·p tăng trọng số mẫu sai [4]. F tích lũy phiếu có trọng số [5].\n**Mở rộng ngoài slide:** slide không có code. Đoạn này đã chạy thử trên scikit-learn 1.7.2. Do Claude soạn; CMU 10-701 (2010) cũng hỏi vì sao bộ gốc nên yếu.', ref: 'Bài 13.1 tr.42–43, 49–50' },

    { id: 'ch13-1-q32', type: 'single', level: 4, tags: ['adaboost', 'nang-cao'],
      stem: 'Một nhóm chạy AdaBoost với bộ gốc là cây ID3 **không tỉa, không giới hạn độ sâu**, học trực tiếp trên D_{1} đều. Dữ liệu không có hai mẫu giống hệt nhau mà khác nhãn. Điều gì xảy ra và nên sửa thế nào?',
      options: [
        { id: 'a', text: 'Cây đầu khớp hết nên ε_{1} = 0, α_{1} vô hạn, boosting không còn gì để sửa; nên đổi sang stump', why: 'Không có mẫu sai thì không có gì để tăng trọng số. Đây là trường hợp “boosting is useless” ở tr.40.' },
        { id: 'b', text: 'Cây đầu khớp hết nên α_{1} = 0 và bị bỏ qua; nên chạy thêm vòng để có những cây tốt hơn', why: 'α = 0 ứng với ε = 0.5. Khi ε tiến về 0 thì α tăng vô hạn.' },
        { id: 'c', text: 'D_{2} dồn hết vào vài mẫu khó nhất nên cây sau bị lệch; nên bỏ những mẫu khó đó khỏi tập huấn luyện', why: 'Không mẫu nào bị đoán sai ở vòng 1, nên không có mẫu nào được tăng trọng số.' },
        { id: 'd', text: 'Bộ gốc càng mạnh thì H càng tốt, lỗi trên dữ liệu mới cũng về 0; không cần sửa gì thêm', why: 'Lỗi **huấn luyện** bằng 0, còn H thực chất chỉ là một cây có variance cao.' }
      ], answer: ['a'],
      explanation: 'AdaBoost cần bộ gốc yếu: đơn giản, bias cao, tốt hơn ngẫu nhiên. Có thể dùng stump, cây giới hạn độ sâu hoặc bộ tuyến tính. Nếu vẫn muốn dùng cây sâu thì bagging hợp hơn. Theo dạng bài HMC CS158 (bộ gốc là SVM lề cứng trên dữ liệu tách được); tình huống do Claude soạn.', ref: 'Bài 13.1 tr.40, 43, 50, 53' },

    { id: 'ch13-1-q33', type: 'single', level: 4, tags: ['adaboost', 'nang-cao'],
      stem: 'AdaBoost chạy 3 vòng, được ε_{1} = 0.05, ε_{2} = 0.20, ε_{3} = 0.25. Sau đó chạy thêm vòng 4 với ε_{4} = 0.35. So sánh H với h_{1}, xét mọi x có thể có. Kết luận nào đúng?',
      options: [
        { id: 'a', text: 'Sau 3 vòng H luôn trùng h_{1}; sau 4 vòng H khác h_{1} chỉ khi h_{2}, h_{3}, h_{4} cùng trái h_{1}', why: 'α = 1.472; 0.693; 0.549; 0.310. Ta có 0.693 + 0.549 < 1.472 nhưng 0.693 + 0.549 + 0.310 = 1.552 > 1.472.' },
        { id: 'b', text: 'Sau 3 vòng H khác h_{1} khi h_{2}, h_{3} cùng trái h_{1}; sau 4 vòng H khác h_{1} khi ít nhất ba bộ trái h_{1}', why: 'Đây là đếm phiếu. 0.693 + 0.549 = 1.242 không thắng được 1.472.' },
        { id: 'c', text: 'Sau 3 vòng cũng như sau 4 vòng, H luôn trùng h_{1}, vì h_{1} có sai số nhỏ nhất trong bốn bộ', why: 'Có α lớn nhất chưa đủ; phải lớn hơn **tổng** các α còn lại. Sau vòng 4 điều đó không còn đúng.' },
        { id: 'd', text: 'Sau 3 vòng H luôn trùng h_{1}; sau 4 vòng H khác h_{1} ngay khi h_{2}, h_{3} cùng trái h_{1}', why: 'Nếu h_{4} đồng ý với h_{1} thì 1.472 + 0.310 = 1.782 vẫn thắng 1.242.' }
      ], answer: ['a'],
      explanation: 'So α của một bộ với **tổng** α của các bộ phản đối. Một bộ rất giỏi có thể át mọi bộ khác trong vài vòng đầu; cần thêm vòng thì tập hợp mới khác nó. Hệ quả: với 2 vòng và α₁ ≠ α₂, H luôn trùng bộ có |α| lớn hơn. Do Claude soạn, phát triển ý của câu 6.1 đề CMU 10-701 năm 2010.', ref: 'Bài 13.1 tr.43, 48' },

    { id: 'ch13-1-q34', type: 'scenario', level: 4, tags: ['bagging', 'boosting', 'bias-variance', 'nang-cao'],
      stem: 'Kết quả của năm mô hình trên cùng dữ liệu, tập lớn và nhãn sạch. Lỗi tính bằng %.',
      lang: 'none',
      code: `Mô hình                        Huấn luyện   Validation
P  một stump                       30           31
Q  bagging 200 stump               29           30
R  AdaBoost 200 stump               4            9
S  một cây không tỉa                0           18
T  bagging 200 cây không tỉa        0           10`,
      parts: [
        { type: 'single', stem: 'Vì sao Q gần như không hơn P, trong khi R hơn hẳn?', options: [
          { id: 'a', text: 'Lỗi của stump chủ yếu do bias; bagging nhắm vào variance, boosting nhắm vào bias', why: 'P có lỗi huấn luyện 30% gần bằng lỗi validation: bias cao, variance nhỏ.' },
          { id: 'b', text: '200 stump còn quá ít để bagging phát huy, trong khi AdaBoost cần ít bộ hơn', why: 'Trung bình của nhiều stump vẫn mang phần sai có hệ thống của stump; thêm bộ không xóa được nó.' },
          { id: 'c', text: 'Lỗi của stump chủ yếu do variance; các tập bootstrap làm variance tăng thêm', why: 'Hai lỗi của P gần bằng nhau, không có dấu hiệu variance cao.' }
        ], answer: ['a'], explanation: 'Bagging một bộ học ổn định, bias cao thì gần như ra lại chính nó.' },
        { type: 'single', stem: 'Cặp nào cho thấy rõ nhất tác dụng **giảm variance** của bagging?', options: [
          { id: 'a', text: 'S so với T', why: 'Cùng lỗi huấn luyện 0%, khoảng cách tới validation giảm từ 18 xuống 10 điểm.' },
          { id: 'b', text: 'P so với R', why: 'R là boosting, và thay đổi chính là lỗi huấn luyện giảm mạnh, tức giảm bias.' },
          { id: 'c', text: 'P so với Q', why: 'Hai kết quả gần như nhau.' },
          { id: 'd', text: 'R so với T', why: 'Khác cả bộ gốc lẫn cách kết hợp nên không tách riêng được tác dụng của bagging.' }
        ], answer: ['a'], explanation: 'So sánh công bằng cần giữ nguyên bộ gốc và chỉ đổi cách kết hợp.' },
        { type: 'single', stem: 'Đợt dữ liệu huấn luyện sau có khoảng 20% nhãn bị ghi sai. Theo slide, nên **thử trước** hướng nào?', options: [
          { id: 'a', text: 'Kiểu T, rồi so với R trên tập validation có nhãn sạch', why: 'Slide liệt kê nhiễu và ngoại lai là trường hợp boosting dễ hỏng, còn bagging giảm ảnh hưởng của ngoại lai.' },
          { id: 'b', text: 'Kiểu R, vì trên dữ liệu cũ nó có lỗi validation thấp nhất', why: 'Kết quả cũ có nhãn sạch; với nhãn sai, trọng số sẽ dồn vào chính các mẫu sai.' },
          { id: 'c', text: 'Kiểu R nhưng tăng số vòng để lỗi huấn luyện về 0', why: 'Ép khớp hết nhãn sai là học nhiễu.' }
        ], answer: ['a'], explanation: 'Đây là thứ tự thử hợp lý, không phải kết luận chắc chắn: validation mới quyết định.' }
      ],
      explanation: 'Đọc hai cột lỗi để biết bộ gốc thiếu gì, rồi chọn cách kết hợp: bias cao → boosting, variance cao → bagging, nhiều nhiễu → cẩn thận với boosting. Số liệu minh họa do Claude soạn, không phải kết quả đo thật.', ref: 'Bài 13.1 tr.6, 9, 21, 33, 40, 53' },

    { id: 'ch13-1-tl3', type: 'scenario', essay: true, level: 4, tags: ['adaboost', 'nang-cao'],
      stem: '**Tự luận (nâng cao).** AdaBoost trên 6 mẫu một chiều, với năm stump cho sẵn (không đúng điều kiện thì đoán −1):\n• **A:** +1 khi x < 3.5 · **B:** +1 khi x < 6 · **C:** +1 khi x > 8.5 · **D:** +1 khi x > 11 · **E:** +1 khi x < 13.5\nMỗi vòng chọn stump có ε nhỏ nhất theo D_{t}. Dùng phân số hoặc giữ ít nhất 4 chữ số; đáp án làm tròn 3 chữ số.',
      lang: 'none',
      code: `Mẫu    1    2    3    4    5    6
x      2    5    7   10   12   15
y     +1   -1   -1   -1   +1   -1`,
      parts: [
        { type: 'table', stem: 'Stump được chọn (nhập A–E), sai số ε_{t} và α_{t} của ba vòng.', corner: 'Vòng', rows: ['1', '2', '3'], cols: ['Stump', 'ε_{t}', 'α_{t}'],
          mode: 'num', tol: 0.002, modes: { '0|0': 'text', '1|0': 'text', '2|0': 'text' },
          answer: { '0|0': 'A', '0|1': 0.167, '0|2': 0.805, '1|0': 'D', '1|1': 0.2, '1|2': 0.693, '2|0': 'E', '2|1': 0.1875, '2|2': 0.733 },
          explanation: `\`\`\`
         D1    D2     D3
Mẫu 1    1/6   1/10   4/16
Mẫu 2    1/6   1/10   1/16
Mẫu 3    1/6   1/10   1/16
Mẫu 4    1/6   1/10   1/16
Mẫu 5    1/6   5/10   5/16
Mẫu 6    1/6   1/10   4/16
\`\`\`
Vòng 1: A chỉ sai mẫu 5, ε = 1/6. Vòng 2: D sai mẫu 1, 6, ε = 2/10. Vòng 3: E sai mẫu 2, 3, 4, ε = 3/16.
\`\`\`math
α_{1} = ½ · ln 5 = 0.805;  α_{2} = ½ · ln 4 = 0.693;  α_{3} = ½ · ln(13/3) = 0.733
\`\`\`` },
        { type: 'table', stem: 'Số mẫu huấn luyện mà H đoán sai khi dừng sau 1, 2 và 3 vòng.', corner: 'Số vòng', rows: ['1', '2', '3'], cols: ['Số mẫu sai'],
          mode: 'num', tol: 0, answer: { '0|0': 1, '1|0': 1, '2|0': 0 },
          explanation: `\`\`\`
Mẫu   0.805·A   0.693·D   0.733·E    tổng 2 vòng   tổng 3 vòng    y
1      +0.805    -0.693    +0.733       +0.112        +0.845     +1
2..4   -0.805    -0.693    +0.733       -1.498        -0.765     -1
5      -0.805    +0.693    +0.733       -0.112        +0.622     +1
6      -0.805    +0.693    -0.733       -0.112        -0.845     -1
\`\`\`
Sau 2 vòng vẫn sai mẫu 5.` },
        { type: 'single', stem: 'Có thể chọn hai stump khác trong danh sách để H = sign(α_{1}h_{1} + α_{2}h_{2}), với α_{1} > α_{2} > 0, không sai mẫu nào không?', options: [
          { id: 'a', text: 'Không: H luôn trùng h_{1}, mà không stump nào đúng cả 6 mẫu', why: 'Khi hai bộ trái nhau, dấu của tổng theo bộ có α lớn hơn; khi đồng ý thì cũng là h_{1}.' },
          { id: 'b', text: 'Có: chọn hai stump có ngưỡng nằm ở hai chỗ nhãn đổi dấu', why: 'Hai ngưỡng tạo ba khoảng, nhưng dấu trên cả ba khoảng vẫn theo h_{1}.' },
          { id: 'c', text: 'Có: chỉ cần hai stump sai ở những mẫu khác nhau là bù được cho nhau', why: 'Bù lỗi cần đa số có trọng số; với hai bộ thì bộ yếu hơn không bao giờ thắng.' },
          { id: 'd', text: 'Không: vì mọi stump đều có sai số lớn hơn 0.5 theo phân bố đều', why: 'Kết luận đúng nhưng lý do sai: A có sai số 1/6, B và D có 1/3.' }
        ], answer: ['a'], explanation: 'Cần ít nhất ba bộ để hai bộ có thể thắng bộ còn lại. Ở đây 0.693 + 0.733 > 0.805, nên mẫu 5 được sửa ở vòng 3.' }
      ],
      explanation: `**Ý chính:** không stump nào phân được dãy nhãn + − − − + −, nhưng ba stump có trọng số thì được. Đây là cách boosting giảm bias.

**Thang điểm gợi ý (10):** vòng 1 2; vòng 2 2.5; vòng 3 2.5; số mẫu sai 1.5; lập luận về hai vòng 1.5.
**Cũng chấp nhận:** đáp án phân số 1/6, 1/5, 3/16; lập luận “nhãn đổi dấu ba lần nên cần ít nhất ba ngưỡng”.
**Sai lầm hay gặp:** ở vòng 2 đếm mẫu sai chia 6, ra 1/6 cho A và chọn lại A.

Theo dạng đề CMU 10-701 năm 2010 (câu 6.1) và CMU 07-380 HW7; dữ liệu do Claude soạn.`, ref: 'Bài 13.1 tr.42–48' }
  ]
});
