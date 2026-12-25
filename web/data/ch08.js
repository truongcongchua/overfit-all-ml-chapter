/* Bài 8-9 – Phân cụm. Blueprint: design/ch08.md, design/ch08-nang-cao.md · Kiểm đáp án: node web/tools/check-ch08.js
   Câu hỏi do AI soạn từ slide L8-9; ref ghi số trang PDF. q31–q42, tl3, tl4 là phần nâng cao. */
DATA.add({
  id: 8, label: '8-9', title: 'Phân cụm',
  summary: 'K-means, chọn k bằng elbow và silhouette, K-means++, online K-means, phân cụm phân cấp; có phần nâng cao.',
  notes: [
    { title: '1. Phân cụm là gì',
      body: `Có dữ liệu nhưng **không có nhãn**, ta muốn gom những mẫu giống nhau vào một nhóm. Đó là phân cụm (clustering), một bài toán học **không giám sát**: đầu vào là {x_{1}, …, x_{N}}, đầu ra là các cụm.

**Cụm tốt** cần hai điều cùng lúc:
• Khoảng cách **trong cụm** (intra-cluster) nhỏ.
• Khoảng cách **giữa các cụm** (inter-cluster) lớn.

**Ba họ phương pháp:**
\`\`\`
Phân hoạch (dựa vào tâm)       K-means
Phân cấp (dựa vào kết nối)     BIRCH, gộp dần (agglomerative)
Dựa vào mật độ                 DBSCAN
\`\`\`
**Ví dụ:** chia khách hàng thành các nhóm chưa biết trước là phân cụm. Đoán khách thuộc hạng Vàng hay Bạc từ dữ liệu đã gán hạng là phân lớp.

Tóm tắt: không nhãn, gần trong cụm, xa giữa các cụm.`,
      pitfalls: ['Gọi mọi việc “chia nhóm” là phân cụm. Nếu dữ liệu học đã có nhãn nhóm thì đó là phân lớp.'] },
    { title: '2. Khoảng cách',
      body: `“Giống nhau” được đo bằng khoảng cách, nên chọn cách đo là chọn luôn kiểu cụm sẽ tìm được.
\`\`\`math
Manhattan (L1): d(x, z) = Σ_{i} |x_{i} − z_{i}|
Euclid (L2): d(x, z) = √( Σ_{i} (x_{i} − z_{i})^{2} )
Hamming: d(x, z) = số chiều mà x_{i} ≠ z_{i}
\`\`\`
**Ví dụ:** x = (0, 0), z = (3, 4): L1 = 7, L2 = 5, Hamming = 2.

Cũng có thể dùng **độ tương tự**: khi đó giá trị **lớn** nghĩa là gần.

Tóm tắt: đổi cách đo hoặc đổi đơn vị của một thuộc tính đều có thể làm đổi cụm.`,
      pitfalls: ['Để một thuộc tính có thang đo lớn (vd thu nhập tính bằng đồng) lấn át các thuộc tính khác. Thường phải chuẩn hóa trước.',
        'Đọc ma trận độ tương tự như ma trận khoảng cách.'] },
    { title: '3. Thuật toán K-means',
      body: `K-means lặp hai việc: **gán** mỗi điểm vào tâm gần nhất, rồi **dời** mỗi tâm về trung bình các điểm của cụm.
\`\`\`
1. Chọn k tâm ban đầu
2. Với mỗi điểm x: gán x vào cụm có tâm gần nhất
3. Với mỗi cụm i: tâm_i = trung bình các điểm của cụm i
4. Lặp bước 2 và 3 tới khi các tâm không đổi
\`\`\`
**Đại lượng được giảm:** tổng bình phương khoảng cách từ mỗi điểm tới tâm cụm của nó (SSE).
\`\`\`math
E = Σ_{i=1..k} Σ_{x ∈ C_{i}} dist(x, cen_{i})^{2}
\`\`\`
**Ví dụ một chiều:** {1, 2, 6, 7}, tâm ban đầu 1 và 2.
\`\`\`
Vòng 1: {1}, {2, 6, 7}     tâm 1 và 5       SSE 14
Vòng 2: {1, 2}, {6, 7}     tâm 1.5 và 6.5   SSE 1
Vòng 3: không điểm nào đổi cụm -> dừng
\`\`\`
**Khi nào dừng:** rất ít điểm đổi cụm, hoặc tâm gần như không đổi, hoặc SSE gần như không giảm.

**Quy ước trong các bài tập:** một vòng = gán lại **mọi** điểm rồi cập nhật **mọi** tâm; SSE tính sau khi cập nhật tâm.

Tóm tắt: mỗi bước đều không làm tăng SSE nên thuật toán dừng, nhưng chỉ chắc chắn dừng ở cực tiểu **địa phương**.`,
      pitfalls: ['Cộng cả tâm cũ vào trung bình. Tâm mới chỉ tính từ các điểm của cụm.',
        'Quên bình phương khi tính SSE.',
        'Dừng sau vòng đầu tiên. Phải gán lại với tâm mới để biết còn điểm nào đổi cụm.'] },
    { title: '4. Khi nào K-means cho kết quả xấu',
      body: `**Khởi tạo xấu.** Kết quả phụ thuộc tâm ban đầu. Cách chữa: chạy nhiều lần với các tâm khác nhau, hoặc dùng K-means++. Cách thường dùng là giữ lần chạy có SSE nhỏ nhất.

**Ngoại lai.** Tâm là trung bình nên một điểm rất xa kéo lệch cả tâm. Cách chữa: bỏ các điểm quá xa tâm, hoặc phân cụm trên một **mẫu ngẫu nhiên** nhỏ rồi gán các điểm còn lại.

**Hình dạng.** Gán theo tâm gần nhất nên ranh giới giữa hai cụm là đường thẳng; cụm hình lưỡi liềm hay vòng tròn lồng nhau bị cắt sai.

**Cụm rỗng.** Không điểm nào gần một tâm thì |C_{i}| = 0 và công thức trung bình không tính được.

Tóm tắt: thuật toán hội tụ không có nghĩa là kết quả đúng.`,
      pitfalls: ['Tăng số vòng lặp để sửa khởi tạo xấu. Thuật toán đã dừng thì lặp thêm không đổi gì.',
        'Slide tr.24 nói “kết hợp” kết quả nhiều lần chạy. Trong thực hành thường chỉ chọn lần có SSE nhỏ nhất.',
        'Slide tr.26: mẫu ngẫu nhiên chứa **ít** ngoại lai hơn về số lượng; tỉ lệ ngoại lai trung bình không đổi.'] },
    { title: '5. Đánh giá phân cụm và chọn k',
      body: `**SSE và elbow.** Chạy K-means với nhiều k, vẽ SSE theo k, chọn chỗ đường gấp khúc: trước đó SSE giảm mạnh, sau đó giảm rất ít.

**Silhouette** của điểm i:
\`\`\`math
s(i) = (b(i) − a(i)) / max(a(i), b(i))
\`\`\`
• a(i): khoảng cách trung bình tới các điểm **khác** cùng cụm.
• b(i): tính khoảng cách trung bình tới từng cụm khác, rồi lấy giá trị **nhỏ nhất**.

s nằm trong [−1, 1]. Gần 1: điểm nằm gọn trong cụm. Gần 0: nằm giữa hai cụm. Âm: trung bình gần một cụm khác hơn cụm của mình.

**Ví dụ:** a = 2, b = 5 → s = (5 − 2)/5 = 0.6.

**Chọn k bằng silhouette:** lấy k có silhouette trung bình lớn nhất.

**Đánh giá ngoài (extrinsic):** nếu có nhãn do người gán thì so các cụm với nhãn đó.

Tóm tắt: elbow nhìn độ gấp, silhouette nhìn độ tách; hai cách có thể cho hai k khác nhau.`,
      pitfalls: ['Chọn k có SSE nhỏ nhất. SSE tối ưu không tăng theo k và bằng 0 khi mỗi điểm là một cụm.',
        'Tính a(i) mà chia cho |C| thay vì |C| − 1.',
        'Đồ thị slide tr.29 đặt silhouette bằng 0 tại k = 1. Thực ra một cụm thì không có b(i) nên silhouette không xác định.'] },
    { title: '6. K-means++',
      body: `K-means++ chỉ thay **bước khởi tạo**: chọn các tâm có xu hướng nằm xa nhau, rồi chạy K-means như thường.
\`\`\`
1. Chọn c1 đều ngẫu nhiên trong các điểm dữ liệu
2. Chọn tâm tiếp theo là điểm x' với xác suất D(x')² / Σ D(x)²
3. Lặp bước 2 tới khi đủ k tâm
\`\`\`
D(x) là khoảng cách từ x tới tâm **gần nhất** trong các tâm đã chọn, nên phải tính lại sau mỗi lần thêm tâm.

**Ví dụ:** còn hai điểm có D = 1 và D = 3. Xác suất là 1/10 và 9/10.

Tóm tắt: xa thì dễ được chọn, nhưng vẫn là ngẫu nhiên.`,
      pitfalls: ['Quên bình phương D.',
        'Tưởng luôn lấy điểm xa nhất. Điểm xa nhất chỉ có xác suất cao nhất, và một nhóm đông điểm ở xa vừa có thể có tổng xác suất lớn hơn.',
        'Slide tr.33 ghi xác suất tỉ lệ thuận với khoảng cách; đúng ra là với **bình phương** khoảng cách.'] },
    { title: '7. Online K-means',
      body: `K-means thường cần toàn bộ dữ liệu ở mỗi vòng. Khi dữ liệu quá lớn hoặc đến dần theo dòng, online K-means cập nhật ngay với **một** điểm.
\`\`\`
Khi điểm x tới:
  tìm tâm w gần x nhất (theo vị trí hiện tại của các tâm)
  w ← w + γ · (x − w)
\`\`\`
Đây là gradient ngẫu nhiên của SSE: mỗi bước kéo tâm gần nhất về phía x một đoạn bằng γ lần khoảng cách. Các tâm khác **đứng yên**.

**Ví dụ:** w = 2, x = 6, γ = 0.25 → w = 2 + 0.25 · 4 = 3.

**Tốc độ học** phải thỏa Σ γ_{t} = ∞ và Σ γ_{t}^{2} < ∞. Lựa chọn phổ biến:
\`\`\`math
γ_{t} = (t + τ)^{−κ},  τ > 0,  κ ∈ (0.5, 1]
\`\`\`
κ lớn thì γ_{t} giảm nhanh, điểm mới ít ảnh hưởng hơn.

Tóm tắt: một điểm, một tâm, một bước nhỏ.`,
      pitfalls: ['Cập nhật mọi tâm. Chỉ tâm gần nhất dời.',
        'Slide tr.40 gọi κ là “tốc độ quên”, nhưng κ lớn lại **nhớ lâu hơn**. Nên suy từ công thức.',
        'Slide tr.37 viết x_{t} trong tổng theo i; đúng ra là x_{i}.'] },
    { title: '8. Phân cụm phân cấp',
      body: `Không chọn k trước mà dựng cả một cây cụm lồng nhau, gọi là **dendrogram**.

**Gộp dần (agglomerative, từ dưới lên):** mỗi điểm là một cụm; lặp lại: gộp hai cụm **gần nhau nhất**, tính khoảng cách từ cụm mới tới các cụm khác; dừng khi còn một cụm.
**Tách dần (divisive, từ trên xuống):** làm ngược lại.

**Khoảng cách giữa hai cụm:**
\`\`\`
Single-link     khoảng cách của cặp điểm gần nhất
Complete-link   khoảng cách của cặp điểm xa nhất
Average-link    trung bình khoảng cách của mọi cặp điểm
Centroid        khoảng cách giữa hai tâm
Ward            mức tăng SSE nếu gộp hai cụm
\`\`\`
**Ví dụ một chiều:** A = {0, 1}, B = {4, 6}. Single = 3, complete = 6, average = (4 + 6 + 3 + 5)/4 = 4.5.

**Cắt dendrogram:** cắt ở độ cao h thì mọi lần gộp thấp hơn h được giữ. n điểm sau m lần gộp còn n − m cụm.

**Ưu:** xem được ở mọi mức chi tiết; single-link tìm được cụm hình dạng bất kỳ.
**Nhược:** single-link bị **hiệu ứng chuỗi**; complete-link nhạy với ngoại lai; thời gian và bộ nhớ ít nhất bậc hai theo số điểm.

Tóm tắt: luôn gộp cặp có khoảng cách **nhỏ nhất**; các kiểu liên kết chỉ khác ở cách tính khoảng cách đó.`,
      pitfalls: ['Với complete-link lại đi gộp cặp có khoảng cách lớn nhất. “Xa nhất” chỉ dùng khi đo giữa hai cụm; khi chọn cặp để gộp vẫn lấy nhỏ nhất.',
        'Average-link: lấy trung bình của hai số trung bình. Phải lấy trung bình trên **mọi cặp điểm**.'] },
    { title: '9. Dùng thư viện',
      body: `\`\`\`python
from sklearn.cluster import KMeans, AgglomerativeClustering
from sklearn.metrics import silhouette_score

km = KMeans(n_clusters=3, n_init=10, random_state=0).fit(data)
km.labels_            # cụm của từng điểm
km.cluster_centers_   # tọa độ các tâm
km.inertia_           # SSE
silhouette_score(data, km.labels_)   # silhouette trung bình, cần k >= 2

AgglomerativeClustering(n_clusters=3, metric='euclidean',
                        linkage='single').fit_predict(data)
\`\`\`
\`n_init=10\` nghĩa là chạy 10 khởi tạo và giữ lần có SSE nhỏ nhất.

Vẽ dendrogram bằng SciPy: \`linkage(data, method='complete')\` rồi \`dendrogram(...)\`.

Tóm tắt: \`inertia_\` cho elbow, \`labels_\` cho silhouette.`,
      pitfalls: ['Slide tr.53 viết `import Kmeans`; tên đúng là `KMeans`.',
        'Slide tr.58 dùng tham số `affinity`; scikit-learn mới đổi thành `metric`.',
        'Dendrogram ở slide tr.57 cao khoảng 147 dù code ghi complete-link. Complete-link không thể cao hơn khoảng cách xa nhất giữa hai điểm (ở đây cỡ 13), nên hình đó nhiều khả năng vẽ bằng Ward.'] }
  ],
  questions: [
    { id: 'ch08-q01', type: 'single', level: 1, tags: ['khong-giam-sat'],
      stem: 'Bài toán nào dưới đây là **phân cụm**?',
      options: [
        { id: 'a', text: 'Chia khách hàng thành các nhóm có hành vi mua giống nhau, chưa biết trước có những nhóm nào', why: 'Không có nhãn, chỉ tìm cấu trúc ẩn trong dữ liệu.' },
        { id: 'b', text: 'Đoán email mới là rác hay không, dựa trên các email đã được người dùng đánh dấu', why: 'Có nhãn rác / không rác: phân lớp, học có giám sát.' },
        { id: 'c', text: 'Đoán giá bán căn hộ từ diện tích, dựa trên các căn đã bán', why: 'Có giá trị cần đoán là số thực: hồi quy.' },
        { id: 'd', text: 'Đoán bệnh của bệnh nhân mới từ các hồ sơ đã có chẩn đoán', why: 'Chẩn đoán chính là nhãn: phân lớp.' }
      ], answer: ['a'],
      explanation: 'Dấu hiệu nhận ra phân cụm: tập học chỉ có x, không có y. Phân khúc thị trường là ứng dụng đầu tiên slide nêu.', ref: 'Bài 8-9 tr.6–7, 14' },

    { id: 'ch08-q02', type: 'table', level: 1, tags: ['kmeans', 'phan-cap'],
      stem: 'Mỗi thuật toán thuộc họ nào? Dùng mã: **PH** = phân hoạch (dựa vào tâm), **PC** = phân cấp (dựa vào kết nối), **MD** = dựa vào mật độ. Một mã có thể dùng nhiều lần.',
      corner: 'Thuật toán', rows: ['K-means', 'BIRCH', 'DBSCAN', 'Gộp dần (agglomerative)'], cols: ['Họ'],
      mode: 'text', answer: { '0|0': 'PH', '1|0': 'PC', '2|0': 'MD', '3|0': 'PC' },
      explanation: 'K-means chia dữ liệu quanh k tâm; BIRCH và gộp dần dựng một cây cụm; DBSCAN nối các vùng dày điểm.', ref: 'Bài 8-9 tr.10–12, 43' },

    { id: 'ch08-q03', type: 'table', level: 2, tags: ['khoang-cach'],
      stem: 'Cho x = (1, 5, 2) và z = (4, 1, 2). Tính ba khoảng cách.',
      corner: 'Khoảng cách', rows: ['Manhattan (L1)', 'Euclid (L2)', 'Hamming'], cols: ['d(x, z)'],
      mode: 'num', tol: 0, answer: { '0|0': 7, '1|0': 5, '2|0': 2 },
      explanation: `\`\`\`math
L1 = |1 − 4| + |5 − 1| + |2 − 2| = 3 + 4 + 0 = 7
L2 = √(9 + 16 + 0) = 5
Hamming = số chiều khác nhau = 2
\`\`\`
Hamming chỉ đếm khác hay giống, không quan tâm khác bao nhiêu. Ra 25 ở L2 là do quên lấy căn.`, ref: 'Bài 8-9 tr.21' },

    { id: 'ch08-q04', type: 'table', level: 2, tags: ['kmeans'],
      stem: 'Một cụm gồm ba điểm (2, 1), (4, 3), (6, 8). Tính tâm cụm và phần đóng góp của cụm vào SSE.',
      corner: '', rows: ['Cụm'], cols: ['Tâm: x', 'Tâm: y', 'SSE'],
      mode: 'num', tol: 0, answer: { '0|0': 4, '0|1': 4, '0|2': 34 },
      explanation: `Tâm lấy trung bình theo từng chiều: ((2+4+6)/3, (1+3+8)/3) = (4, 4).
\`\`\`math
SSE = (4 + 9) + (0 + 1) + (4 + 16) = 34
\`\`\`
Ra 9.08 là do cộng khoảng cách mà không bình phương; ra 11.33 là do chia cho số điểm. Slide không chia.`, ref: 'Bài 8-9 tr.18, 20' },

    { id: 'ch08-q05', type: 'cloze', level: 2, tags: ['kmeans'],
      stem: 'Điền vào mã giả của K-means.',
      code: `K-means(D, k):
  chọn ngẫu nhiên k tâm c[1..k]
  lặp:
      với mỗi điểm x trong D:
          gán x vào cụm có {{b1}}
      với mỗi cụm i = 1..k:
          c[i] ← {{b2}} {{b3}}
  tới khi {{b4}}`,
      blanks: [
        { id: 'b1', choices: ['tâm gần x nhất', 'tâm xa x nhất', 'ít điểm nhất'], answer: 'tâm gần x nhất' },
        { id: 'b2', choices: ['trung bình của', 'điểm xa tâm nhất trong', 'tổng của'], answer: 'trung bình của' },
        { id: 'b3', choices: ['các điểm đang thuộc cụm i', 'các điểm của cụm i và tâm cũ c[i]', 'mọi điểm trong D'], answer: 'các điểm đang thuộc cụm i' },
        { id: 'b4', choices: ['các tâm không đổi nữa', 'SSE bằng 0', 'mọi cụm có số điểm bằng nhau', 'đã lặp đúng k lần'], answer: 'các tâm không đổi nữa' }
      ],
      explanation: 'Hai bước xen kẽ: gán rồi cập nhật. SSE thường không về 0 (chỉ bằng 0 khi mọi điểm trùng tâm của nó), và số vòng lặp không liên quan tới k.', ref: 'Bài 8-9 tr.17–18' },

    { id: 'ch08-q06', type: 'table', level: 3, tags: ['kmeans'],
      stem: 'Sáu điểm P1(1, 2), P2(2, 1), P3(4, 3), P4(5, 7), P5(7, 5), P6(9, 6). Chạy K-means với k = 2, khoảng cách Euclid, tâm ban đầu c_{1} = P1, c_{2} = P3. Ghi kết quả sau **đúng một vòng** (gán mọi điểm, rồi cập nhật cả hai tâm); SSE tính với tâm **vừa cập nhật**. Làm tròn 2 chữ số.',
      corner: '', rows: ['Cụm 1', 'Cụm 2', 'Cả hai cụm'], cols: ['Các điểm', 'Tâm: x', 'Tâm: y', 'SSE'],
      mode: 'num', tol: 0.01, modes: { '0|0': 'set', '1|0': 'set' },
      given: { '0|3': '–', '1|3': '–', '2|0': '–', '2|1': '–', '2|2': '–' },
      placeholder: { '0|0': 'vd P1, P2' },
      answer: { '0|0': '{P1, P2}', '0|1': 1.5, '0|2': 1.5, '1|0': '{P3, P4, P5, P6}', '1|1': 6.25, '1|2': 5.25, '2|3': 24.5 },
      explanation: `P2 cách P1 là √2, cách P3 là √8 → cụm 1. P4, P5, P6 gần P3 hơn → cụm 2.
\`\`\`math
c_{1} = ((1+2)/2, (2+1)/2) = (1.5, 1.5)
c_{2} = ((4+5+7+9)/4, (3+7+5+6)/4) = (6.25, 5.25)
SSE = 1 + 23.5 = 24.5
\`\`\`
Nếu bạn ra {P1, P2, P3} và SSE 16.67 thì bạn đã làm thêm vòng thứ hai: với tâm mới, P3 chuyển sang cụm 1.`, ref: 'Bài 8-9 tr.17–20' },

    { id: 'ch08-q07', type: 'table', level: 3, tags: ['kmeans'],
      stem: 'Dữ liệu một chiều {3, 4, 5, 6, 9, 12}, k = 2, tâm ban đầu c_{1} = 4, c_{2} = 5. Chạy K-means và ghi hai tâm cùng SSE **sau khi cập nhật tâm** ở mỗi vòng.',
      corner: 'Vòng', rows: ['1', '2', '3'], cols: ['c_{1}', 'c_{2}', 'SSE'],
      mode: 'num', tol: 0.01,
      answer: { '0|0': 3.5, '0|1': 8, '0|2': 30.5, '1|0': 4, '1|1': 9, '1|2': 20, '2|0': 4.5, '2|1': 10.5, '2|2': 9.5 },
      explanation: `Với dữ liệu một chiều, ranh giới giữa hai cụm là điểm giữa hai tâm.
\`\`\`
Vòng 1: ranh giới 4.5    {3, 4}, {5, 6, 9, 12}    tâm 3.5 và 8
Vòng 2: ranh giới 5.75   {3, 4, 5}, {6, 9, 12}    tâm 4 và 9
Vòng 3: ranh giới 6.5    {3, 4, 5, 6}, {9, 12}    tâm 4.5 và 10.5
Vòng 4: ranh giới 7.5    không điểm nào đổi cụm -> dừng
\`\`\`
SSE giảm 30.5 → 20 → 9.5. Mỗi vòng chỉ một điểm đổi cụm, nhưng dừng sớm ở vòng 1 thì SSE gấp hơn ba lần.`, ref: 'Bài 8-9 tr.17–20' },

    { id: 'ch08-q08', type: 'single', level: 3, tags: ['kmeans'],
      stem: 'Dữ liệu {1, 2, 3, 9, 10}, k = 3, tâm ban đầu 2, 9 và 30. Điều gì xảy ra ở vòng đầu tiên nếu làm đúng theo công thức của slide?',
      options: [
        { id: 'a', text: 'Cụm 3 không có điểm nào, nên trung bình của nó không tính được', why: 'Mọi điểm đều gần 2 hoặc 9 hơn 30, |C| = 0 và 1/|C| không xác định.' },
        { id: 'b', text: 'Điểm 10 được chuyển sang cụm 3 để không cụm nào bị rỗng', why: 'Bước gán chỉ nhìn tâm gần nhất: 10 cách 9 một đơn vị, cách 30 hai mươi đơn vị.' },
        { id: 'c', text: 'Tâm thứ ba dời về trung bình của toàn bộ dữ liệu, là 5', why: 'Công thức chỉ lấy các điểm của chính cụm đó, không lấy cả dữ liệu.' },
        { id: 'd', text: 'Thuật toán dừng ngay, vì tâm thứ ba không thay đổi', why: 'Dừng khi **mọi** tâm không đổi; ở đây tâm thứ hai dời từ 9 sang 9.5.' }
      ], answer: ['a'],
      explanation: 'Slide không nói cách xử lý cụm rỗng; thư viện thường đặt lại tâm đó vào một điểm dữ liệu. Chọn tâm ban đầu **từ chính các điểm dữ liệu** thì ở vòng gán đầu mỗi tâm có ít nhất chính nó (khi các điểm khác nhau).', ref: 'Bài 8-9 tr.18, 31' },

    { id: 'ch08-q09', type: 'multi', level: 2, partial: true, tags: ['kmeans'],
      stem: 'Những phát biểu nào **đúng** về K-means với khoảng cách Euclid?',
      options: [
        { id: 'a', text: 'Qua mỗi vòng lặp, SSE không tăng', why: 'Gán vào tâm gần nhất không làm tăng SSE; lấy trung bình là tâm tốt nhất cho cụm đã cho.' },
        { id: 'b', text: 'Hai tập tâm ban đầu khác nhau có thể cho hai kết quả khác nhau', why: 'Đây là điểm yếu đầu tiên slide nêu.' },
        { id: 'c', text: 'Người dùng phải cho trước số cụm k', why: 'k là hằng số định trước.' },
        { id: 'd', text: 'Khi dừng, SSE chắc chắn là nhỏ nhất trong mọi cách chia thành k cụm', why: 'Chỉ chắc chắn không cải thiện được bằng hai bước của thuật toán; có thể kẹt ở nghiệm xấu.' },
        { id: 'e', text: 'Cần một phần dữ liệu có nhãn để tính tâm cụm', why: 'Tâm chỉ là trung bình các điểm; không dùng nhãn.' }
      ], answer: ['a', 'b', 'c'],
      explanation: 'SSE không tăng và số cách chia là hữu hạn nên K-means dừng. Nhưng dừng ở đâu lại phụ thuộc điểm xuất phát.', ref: 'Bài 8-9 tr.16, 20, 23, 27' },

    { id: 'ch08-q10', type: 'scenario', level: 4, tags: ['kmeans'],
      stem: 'Bốn điểm là bốn đỉnh hình chữ nhật: P1(0, 0), P2(0, 3), P3(8, 0), P4(8, 3). Chạy K-means với k = 2 tới khi dừng, từ hai khởi tạo khác nhau.',
      parts: [
        { type: 'table', stem: 'SSE khi thuật toán **dừng**.', corner: 'Tâm ban đầu', rows: ['P1 và P2', 'P1 và P4'], cols: ['SSE'],
          mode: 'num', tol: 0, answer: { '0|0': 64, '1|0': 9 },
          explanation: 'Khởi tạo P1, P2: cụm {P1, P3} và {P2, P4}, tâm (4, 0) và (4, 3), SSE = 4 · 16 = 64. Gán lại không đổi gì nên dừng. Khởi tạo P1, P4: cụm {P1, P2} và {P3, P4}, SSE = 4 · 2.25 = 9.' },
        { type: 'single', stem: 'Một nhóm chỉ chạy khởi tạo thứ nhất và nhận SSE = 64. Cách nào có thể giúp họ tìm ra cách chia tốt hơn mà vẫn giữ k = 2 và đủ bốn điểm?', options: [
          { id: 'a', text: 'Chạy lại với nhiều bộ tâm ban đầu khác nhau, giữ lần có SSE nhỏ nhất', why: 'Đổi điểm xuất phát mới thoát được nghiệm xấu.' },
          { id: 'b', text: 'Tăng số vòng lặp tối đa từ 100 lên 1000', why: 'Thuật toán đã dừng sau một vòng; lặp thêm không đổi gì.' },
          { id: 'c', text: 'Hạ ngưỡng dừng, để SSE có thể giảm thêm chút nữa', why: 'Các tâm đã đứng yên hẳn, SSE không giảm thêm dù ngưỡng nhỏ tới đâu.' },
          { id: 'd', text: 'Đảo thứ tự hai tâm ban đầu, để P2 là tâm thứ nhất', why: 'Chỉ đổi tên hai cụm, SSE vẫn là 64.' }
        ], answer: ['a'], explanation: 'K-means++ cũng giúp: từ P1, xác suất chọn P3 hoặc P4 là (64 + 73)/(9 + 64 + 73) ≈ 0.94.' }
      ],
      explanation: 'Hai điểm dừng cùng hợp lệ nhưng SSE chênh hơn 7 lần. “Đã hội tụ” chỉ nói rằng hai bước gán và cập nhật không cải thiện được nữa.', ref: 'Bài 8-9 tr.23–24' },

    { id: 'ch08-q11', type: 'single', level: 3, tags: ['kmeans'],
      stem: 'Dữ liệu {1, 2, 3, 8, 9, 10, 50}, k = 2, tâm ban đầu 2 và 9. K-means dừng ở hai cụm nào?',
      options: [
        { id: 'a', text: '{1, 2, 3, 8, 9, 10} và {50}', why: 'Điểm 50 kéo tâm thứ hai lên 19.25; 8, 9, 10 khi đó gần tâm 2 hơn.' },
        { id: 'b', text: '{1, 2, 3} và {8, 9, 10, 50}', why: 'Đây là kết quả **vòng 1**. Tâm thứ hai lúc đó là 19.25, ranh giới 10.625 nên còn điểm đổi cụm.' },
        { id: 'c', text: '{1, 2, 3} và {8, 9, 10}, còn 50 bị loại', why: 'K-means gán mọi điểm vào một cụm; muốn bỏ ngoại lai phải làm riêng.' },
        { id: 'd', text: '{1, 2, 3, 8} và {9, 10, 50}', why: 'Với tâm 3.5 và 23, ranh giới 13.25 nên 9 và 10 vẫn chuyển cụm: chưa phải điểm dừng.' }
      ], answer: ['a'],
      explanation: `\`\`\`
Vòng 1: {1, 2, 3}, {8, 9, 10, 50}     tâm 2 và 19.25
Vòng 2: {1, 2, 3, 8, 9, 10}, {50}     tâm 5.5 và 50   -> dừng
\`\`\`
Một ngoại lai chiếm riêng một cụm và làm hai nhóm thật bị nhập làm một. Slide gợi ý hai cách: bỏ các điểm quá xa tâm, hoặc phân cụm trên một mẫu ngẫu nhiên rồi gán các điểm còn lại.`, ref: 'Bài 8-9 tr.25–26' },

    { id: 'ch08-q12', type: 'single', level: 3, tags: ['kmeans', 'phan-cap'],
      stem: 'Dữ liệu là hai vòng tròn **đồng tâm**, không có nhiễu. Các điểm kề nhau trên một vòng cách nhau khoảng 0.1; khe hở giữa hai vòng là 2. Cách nào tách được mỗi vòng thành một cụm?',
      options: [
        { id: 'a', text: 'Phân cấp single-link, cắt còn 2 cụm', why: 'Các điểm trên một vòng nối dần ở độ cao khoảng 0.1; hai vòng chỉ nhập lại ở độ cao 2.' },
        { id: 'b', text: 'K-means với k = 2, chạy 100 khởi tạo', why: 'Hai vòng có cùng tâm; K-means chia mặt phẳng bằng một đường thẳng nên luôn cắt ngang vòng.' },
        { id: 'c', text: 'K-means++ với k = 2', why: 'Chỉ cải thiện khởi tạo, ranh giới vẫn là đường thẳng.' },
        { id: 'd', text: 'Phân cấp complete-link, cắt còn 2 cụm', why: 'Hai điểm đối diện trên một vòng rất xa nhau, nên complete-link ưu tiên các cụm gọn thay vì cả vòng.' }
      ], answer: ['a'],
      explanation: 'Single-link chỉ cần một cặp điểm gần nhau để nối, nên đi theo được hình dạng bất kỳ. Cũng chính vì vậy nó sẽ hỏng nếu có vài điểm nhiễu bắc cầu qua khe hở.', ref: 'Bài 8-9 tr.30, 46, 49' },

    { id: 'ch08-q13', type: 'single', level: 3, tags: ['kmeans', 'chon-k'],
      stem: 'Chạy K-means với k từ 1 tới 8, ghi SSE. Theo phương pháp **elbow**, nên chọn k bằng bao nhiêu?',
      lang: 'none',
      code: `k     1     2     3     4     5     6     7     8
SSE   920   610   330   95    82    71    63    58`,
      options: [
        { id: 'a', text: '4', why: 'Trước k = 4 mỗi bước giảm hơn 230, sau đó mỗi bước giảm không quá 13.' },
        { id: 'b', text: '8', why: 'SSE nhỏ nhất, nhưng SSE hầu như luôn giảm khi thêm cụm; theo cách này sẽ chọn k = số điểm.' },
        { id: 'c', text: '2', why: 'Sau k = 2, SSE vẫn giảm mạnh thêm 280 rồi 235: đường chưa gấp.' },
        { id: 'd', text: '5', why: 'Từ 4 lên 5 chỉ giảm 13; chỗ gấp là điểm **bắt đầu** đoạn phẳng.' }
      ], answer: ['a'],
      explanation: 'Mức giảm lần lượt: 310, 280, 235, 13, 11, 8, 5. Đường gấp khúc rõ nhất ở k = 4.', ref: 'Bài 8-9 tr.28, 55' },

    { id: 'ch08-q14', type: 'table', level: 3, tags: ['silhouette'],
      stem: 'Dữ liệu một chiều chia thành ba cụm A = {5, 7, 9}, B = {12, 14}, C = {20, 22}. Tính silhouette của điểm **9**, làm tròn 2 chữ số.',
      corner: '', rows: ['Điểm 9'], cols: ['a', 'b', 'silhouette'],
      mode: 'num', tol: 0.01, answer: { '0|0': 3, '0|1': 4, '0|2': 0.25 },
      explanation: `\`\`\`math
a = (4 + 2) / 2 = 3
tới B: (3 + 5) / 2 = 4;  tới C: (11 + 13) / 2 = 12  → b = 4
s = (4 − 3) / max(3, 4) = 0.25
\`\`\`
Sai hay gặp: a = 2 (chia cho 3, tính cả chính điểm 9); b = 8 (gộp B và C làm một); s = 0.33 (chia cho a thay vì cho số lớn hơn).`, ref: 'Bài 8-9 tr.9, 29' },

    { id: 'ch08-q15', type: 'multi', level: 2, partial: true, tags: ['silhouette'],
      stem: 'Những phát biểu nào **đúng** về silhouette s(i)?',
      options: [
        { id: 'a', text: 's(i) gần 1: điểm i gần cụm của mình và xa các cụm khác', why: 'a nhỏ hơn b nhiều thì (b − a)/b gần 1.' },
        { id: 'b', text: 's(i) gần 0: điểm i nằm giữa hai cụm', why: 'a xấp xỉ b.' },
        { id: 'c', text: 's(i) âm: tính trung bình, i gần một cụm khác hơn cụm của mình', why: 'a lớn hơn b.' },
        { id: 'd', text: 's(i) luôn nằm trong [0, 1]', why: 'Khoảng giá trị là [−1, 1].' },
        { id: 'e', text: 'Phải có nhãn thật mới tính được s(i)', why: 'Chỉ cần khoảng cách và kết quả chia cụm. So với nhãn thật là phương pháp đánh giá **ngoài**.' }
      ], answer: ['a', 'b', 'c'],
      explanation: 'Dấu của s(i) là dấu của b(i) − a(i). Trung bình s(i) trên mọi điểm dùng để so các giá trị k.', ref: 'Bài 8-9 tr.9, 29' },

    { id: 'ch08-q16', type: 'single', level: 4, tags: ['chon-k', 'silhouette'],
      stem: 'Trên cùng một tập dữ liệu, hai cách chọn k cho hai gợi ý khác nhau. Nhận định nào hợp lý nhất?',
      lang: 'none',
      code: `k                       1     2     3     4     5     6
SSE                     400   210   150   90    78    70
silhouette trung bình   -     0.52  0.41  0.47  0.36  0.31`,
      options: [
        { id: 'a', text: 'Elbow gợi ý 4, silhouette gợi ý 2; hai cách đo hai điều khác nhau, nên xem cả hai mức chia rồi chọn theo mục đích', why: 'Slide cũng nêu: số cụm tối ưu có tính chủ quan. Có thể 2 nhóm lớn, mỗi nhóm gồm 2 nhóm con.' },
        { id: 'b', text: 'Một trong hai lần chạy bị lỗi, vì elbow và silhouette phải cho cùng một k', why: 'Không có đảm bảo nào như vậy. Hai đồ thị ở slide tr.28 và tr.29 cũng gợi ý 4 và 2.' },
        { id: 'c', text: 'Lấy trung bình hai gợi ý, chọn k = 3', why: 'k = 3 có silhouette thấp hơn cả hai và không phải chỗ gấp của SSE.' },
        { id: 'd', text: 'Chọn k = 6 vì SSE nhỏ nhất trong bảng', why: 'SSE giảm theo k nên không so trực tiếp được giữa các k.' }
      ], answer: ['a'],
      explanation: 'SSE chỉ nhìn độ chặt trong cụm; silhouette so cả độ chặt và độ tách. Mức giảm SSE: 190, 60, 60, 12, 8 → gấp ở 4. Silhouette lớn nhất ở 2, lớn thứ hai ở 4: gợi ý cấu trúc hai tầng.', ref: 'Bài 8-9 tr.27–29' },

    { id: 'ch08-q17', type: 'single', level: 2, tags: ['kmeans++'],
      stem: 'So với K-means thường, K-means++ thay đổi điều gì?',
      options: [
        { id: 'a', text: 'Cách chọn các tâm ban đầu', why: 'Sau khi có đủ k tâm, thuật toán chạy như K-means thường.' },
        { id: 'b', text: 'Cách gán: mỗi điểm được gán theo xác suất', why: 'Xác suất chỉ dùng khi **chọn tâm ban đầu**; bước gán vẫn là tâm gần nhất.' },
        { id: 'c', text: 'Cách cập nhật tâm: trung bình có trọng số D²', why: 'Tâm vẫn là trung bình thường.' },
        { id: 'd', text: 'Tự tìm ra số cụm k', why: 'k vẫn do người dùng cho trước.' }
      ], answer: ['a'],
      explanation: 'Tâm rải xa nhau làm tăng khả năng mỗi tâm rơi vào một cụm thật. Vẫn có ngẫu nhiên nên vẫn có thể gặp kết quả chưa tốt.', ref: 'Bài 8-9 tr.31–33' },

    { id: 'ch08-q18', type: 'table', level: 3, tags: ['kmeans++'],
      stem: 'K-means++ đã chọn tâm đầu tiên c_{1} = (2, 1). Tính xác suất mỗi điểm còn lại được chọn làm tâm thứ hai, làm tròn 2 chữ số.',
      corner: 'Điểm', rows: ['(0, 1)', '(2, 5)', '(10, 5)'], cols: ['Xác suất'],
      mode: 'num', tol: 0.005, answer: { '0|0': 0.04, '1|0': 0.16, '2|0': 0.8 },
      explanation: `\`\`\`math
D^{2}: 4;  16;  64 + 16 = 80   → tổng 100
Xác suất: 0.04;  0.16;  0.80
\`\`\`
Chính c_{1} có D = 0 nên không được chọn lại. Ra 0.13, 0.27, 0.60 là do dùng D thay vì D^{2}.`, ref: 'Bài 8-9 tr.32–33' },

    { id: 'ch08-q19', type: 'table', level: 3, tags: ['online', 'gradient'],
      stem: 'Online K-means có hai tâm c_{1} = (0, 0), c_{2} = (10, 10). Ba điểm lần lượt tới: (4, 2) với γ = 0.5; (8, 6) với γ = 0.25; (8, 2.5) với γ = 0.2. Khoảng cách Euclid. Ghi vị trí hai tâm **sau cả ba điểm**.',
      corner: 'Tâm', rows: ['c_{1}', 'c_{2}'], cols: ['x', 'y'],
      mode: 'num', tol: 0.01, answer: { '0|0': 3.2, '0|1': 1.3, '1|0': 9.5, '1|1': 9 },
      explanation: `\`\`\`
(4, 2): gần c1    c1 = (0, 0) + 0.5·(4, 2)        = (2, 1)
(8, 6): gần c2    c2 = (10, 10) + 0.25·(-2, -4)   = (9.5, 9)
(8, 2.5): tới c1: 36 + 2.25 = 38.25;  tới c2: 2.25 + 42.25 = 44.5  -> gần c1
                  c1 = (2, 1) + 0.2·(6, 1.5)      = (3.2, 1.3)
\`\`\`
Nếu so (8, 2.5) với vị trí **ban đầu** của hai tâm (70.25 và 60.25) thì sẽ gán nhầm sang c_{2} và ra c_{1} = (2, 1), c_{2} = (9.2, 7.7).`, ref: 'Bài 8-9 tr.38–39' },

    { id: 'ch08-q20', type: 'single', level: 3, tags: ['online', 'gradient'],
      stem: 'Dãy tốc độ học nào thỏa **cả hai** điều kiện Σ γ_{t} = ∞ và Σ γ_{t}^{2} < ∞ (t = 1, 2, 3, …)?',
      options: [
        { id: 'a', text: 'γ_{t} = 1/(t + 1)', why: 'Tổng 1/t phân kỳ, tổng 1/t² hội tụ. Ứng với κ = 1, τ = 1.' },
        { id: 'b', text: 'γ_{t} = 0.1 với mọi t', why: 'Tổng bình phương cũng vô hạn: tâm dao động mãi, không lắng xuống.' },
        { id: 'c', text: 'γ_{t} = 1/t^{2}', why: 'Σ γ hữu hạn: bước giảm quá nhanh, tâm có thể đứng lại trước khi tới nơi.' },
        { id: 'd', text: 'γ_{t} = (t + 1)^{−0.4}', why: 'Σ γ² = Σ (t + 1)^{−0.8} = ∞; κ phải lớn hơn 0.5.' }
      ], answer: ['a'],
      explanation: 'Với γ_{t} = (t + τ)^{−κ}: điều kiện thứ nhất cần κ ≤ 1, điều kiện thứ hai cần 2κ > 1. Vì vậy slide ghi κ ∈ (0.5, 1].', ref: 'Bài 8-9 tr.40' },

    { id: 'ch08-q21', type: 'single', level: 2, tags: ['online'],
      stem: 'Tình huống nào cho thấy rõ nhất nên dùng **online K-means** thay cho K-means thường?',
      options: [
        { id: 'a', text: 'Dữ liệu cảm biến đến liên tục, không thể giữ lại toàn bộ để duyệt nhiều lần', why: 'Online K-means chỉ cần một điểm cho mỗi lần cập nhật.' },
        { id: 'b', text: 'Các cụm có hình lưỡi liềm lồng vào nhau', why: 'Online K-means vẫn gán theo tâm gần nhất nên vẫn hỏng.' },
        { id: 'c', text: 'Chưa biết có bao nhiêu cụm và muốn thuật toán tự quyết định', why: 'Online K-means vẫn cần k tâm ngay từ đầu.' },
        { id: 'd', text: 'Tập dữ liệu nhỏ, cần đạt SSE nhỏ nhất có thể', why: 'Khi đó nên chạy K-means thường với nhiều khởi tạo.' }
      ], answer: ['a'],
      explanation: 'Cả hai cùng giảm SSE, nhưng K-means thường dùng gradient trên toàn bộ dữ liệu, còn online K-means dùng gradient ngẫu nhiên từ một điểm. Slide nói K-means “không chạy được” với dữ liệu lớn; nên hiểu là tốn kém vì mỗi vòng phải duyệt hết.', ref: 'Bài 8-9 tr.36–38, 41' },

    { id: 'ch08-q22', type: 'single', level: 2, tags: ['online'],
      stem: 'Với γ_{t} = (t + τ)^{−κ} và τ = 1, so sánh κ = 1 và κ = 0.6 tại bước t = 99.',
      options: [
        { id: 'a', text: 'κ = 1 cho bước nhỏ hơn (0.01 so với khoảng 0.063), nên điểm mới ít ảnh hưởng tới tâm hơn', why: '100^{−1} = 0.01 và 100^{−0.6} ≈ 0.063.' },
        { id: 'b', text: 'κ = 1 cho bước lớn hơn, nên tâm chạy theo điểm mới nhanh hơn', why: 'Số mũ âm: κ càng lớn thì γ càng nhỏ.' },
        { id: 'c', text: 'Hai bước bằng nhau, κ chỉ có tác dụng ở vài bước đầu', why: 'Ngược lại, chênh lệch giữa hai κ tăng dần theo t.' },
        { id: 'd', text: 'κ = 1 cho bước nhỏ hơn, nên thuật toán quên dữ liệu cũ nhanh hơn', why: 'Vế đầu đúng nhưng suy luận ngược: bước nhỏ thì vị trí cũ của tâm được giữ lại nhiều hơn.' }
      ], answer: ['a'],
      explanation: 'w_{mới} = (1 − γ) · w_{cũ} + γ · x. γ nhỏ thì phần cũ chiếm ưu thế: nhớ lâu. Tên “forgetting rate” của κ dễ gây hiểu ngược, nên suy từ công thức.', ref: 'Bài 8-9 tr.40' },

    { id: 'ch08-q23', type: 'order', level: 2, tags: ['phan-cap'],
      stem: 'Sắp xếp các bước của phân cụm phân cấp **gộp dần** theo đúng thứ tự. Bước lặp lại đặt ở cuối.',
      items: [
        { id: 'a', text: 'Coi mỗi điểm dữ liệu là một cụm' },
        { id: 'b', text: 'Tính khoảng cách giữa mọi cặp điểm' },
        { id: 'c', text: 'Tìm hai cụm gần nhau nhất' },
        { id: 'd', text: 'Gộp hai cụm đó thành cụm mới c' },
        { id: 'e', text: 'Tính khoảng cách từ c tới các cụm còn lại' },
        { id: 'f', text: 'Quay lại bước tìm, tới khi chỉ còn một cụm' }
      ], answerOrder: ['a', 'b', 'c', 'd', 'e', 'f'],
      explanation: 'Các kiểu liên kết (single, complete, average…) chỉ khác nhau ở bước tính khoảng cách từ c tới các cụm còn lại.', ref: 'Bài 8-9 tr.44' },

    { id: 'ch08-q24', type: 'table', level: 2, tags: ['phan-cap'],
      stem: 'Cụm A gồm (0, 0) và (0, 6); cụm B gồm một điểm (8, 0). Tính khoảng cách giữa A và B theo từng cách, Euclid, làm tròn 2 chữ số.',
      corner: 'Cách đo', rows: ['Single-link', 'Complete-link', 'Average-link', 'Centroid'], cols: ['d(A, B)'],
      mode: 'num', tol: 0.01, answer: { '0|0': 8, '1|0': 10, '2|0': 9, '3|0': 8.54 },
      explanation: `Hai cặp điểm có khoảng cách 8 và √(64 + 36) = 10.
\`\`\`math
single = 8;  complete = 10;  average = (8 + 10)/2 = 9
centroid: tâm A là (0, 3) → √(64 + 9) = 8.54
\`\`\`
Average-link và centroid nghe giống nhau nhưng khác: một bên lấy trung bình các khoảng cách, một bên lấy khoảng cách giữa hai trung bình.`, ref: 'Bài 8-9 tr.46–48' },

    { id: 'ch08-q25', type: 'table', level: 3, tags: ['phan-cap'],
      stem: 'Cho ma trận khoảng cách của 5 điểm. Chạy phân cụm gộp dần với **single-link**. Ghi cụm **mới tạo** (liệt kê mọi điểm của nó) và khoảng cách giữa hai cụm được gộp.',
      lang: 'none',
      code: `      P1   P2   P3   P4   P5
P1    0
P2    10   0
P3    3    13   0
P4    7    11   4    0
P5    6    12   8    5    0`,
      corner: 'Lần gộp', rows: ['1', '2', '3', '4'], cols: ['Cụm mới', 'Khoảng cách'],
      mode: 'num', tol: 0, modes: { '0|0': 'set', '1|0': 'set', '2|0': 'set' }, given: { '3|0': 'cả 5 điểm' },
      placeholder: { '0|0': 'vd P1, P2' },
      answer: { '0|0': '{P1, P3}', '0|1': 3, '1|0': '{P1, P3, P4}', '1|1': 4, '2|0': '{P1, P3, P4, P5}', '2|1': 5, '3|1': 10 },
      explanation: `\`\`\`
Lần 1: P1–P3 = 3
Lần 2: {P1,P3}–P4 = min(7, 4) = 4;  P4–P5 = 5          -> gộp P4 vào
Lần 3: {P1,P3,P4}–P5 = min(6, 8, 5) = 5
Lần 4: P2 với phần còn lại = min(10, 13, 11, 12) = 10
\`\`\`
Từng điểm được kéo thêm vào một cụm duy nhất: đây là hiệu ứng chuỗi. So với complete-link trên cùng ma trận ở câu sau.`, ref: 'Bài 8-9 tr.44, 46' },

    { id: 'ch08-q26', type: 'table', level: 3, tags: ['phan-cap'],
      stem: 'Cho ma trận khoảng cách của 5 điểm. Chạy phân cụm gộp dần với **complete-link**. Ghi cụm **mới tạo** (liệt kê mọi điểm của nó) và khoảng cách giữa hai cụm được gộp.',
      lang: 'none',
      code: `      P1   P2   P3   P4   P5
P1    0
P2    10   0
P3    3    13   0
P4    7    11   4    0
P5    6    12   8    5    0`,
      corner: 'Lần gộp', rows: ['1', '2', '3', '4'], cols: ['Cụm mới', 'Khoảng cách'],
      mode: 'num', tol: 0, modes: { '0|0': 'set', '1|0': 'set', '2|0': 'set' }, given: { '3|0': 'cả 5 điểm' },
      placeholder: { '0|0': 'vd P1, P2' },
      answer: { '0|0': '{P1, P3}', '0|1': 3, '1|0': '{P4, P5}', '1|1': 5, '2|0': '{P1, P3, P4, P5}', '2|1': 8, '3|1': 13 },
      explanation: `\`\`\`
Lần 1: P1–P3 = 3
Lần 2: {P1,P3}–P4 = max(7, 4) = 7;  P4–P5 = 5          -> gộp P4, P5
Lần 3: {P1,P3}–{P4,P5} = max(7, 6, 4, 8) = 8
Lần 4: P2 với phần còn lại = max(10, 13, 11, 12) = 13
\`\`\`
Đo giữa hai cụm bằng cặp **xa nhất**, nhưng vẫn gộp hai cụm có số đo **nhỏ nhất**.`, ref: 'Bài 8-9 tr.44, 47' },

    { id: 'ch08-q27', type: 'table', level: 3, tags: ['phan-cap', 'chon-k'],
      stem: 'Phân cụm gộp dần 7 điểm A, B, C, D, E, F, G cho lịch sử gộp dưới đây (độ cao là khoảng cách lúc gộp). Trả lời ba câu về cách cắt dendrogram.',
      lang: 'none',
      code: `Lần 1   A + B            độ cao 1.0
Lần 2   D + E            độ cao 1.5
Lần 3   {A, B} + C       độ cao 2.2
Lần 4   F + G            độ cao 3.0
Lần 5   {D, E} + {F, G}  độ cao 4.1
Lần 6   gộp tất cả       độ cao 7.4`,
      corner: 'Câu hỏi', rows: ['Cắt ở độ cao 2.5: có mấy cụm?', 'Cắt ở độ cao 5: có mấy cụm?', 'Cắt để còn đúng 3 cụm: cụm chứa D gồm những điểm nào?'], cols: ['Trả lời'],
      mode: 'num', tol: 0, modes: { '2|0': 'set' },
      answer: { '0|0': 4, '1|0': 2, '2|0': '{D, E}' },
      explanation: `Số cụm = số điểm − số lần gộp nằm **dưới** đường cắt.
\`\`\`
h = 2.5: 3 lần gộp -> 7 - 3 = 4 cụm: {A,B,C}, {D,E}, {F}, {G}
h = 5:   5 lần gộp -> 2 cụm: {A,B,C}, {D,E,F,G}
3 cụm:   4 lần gộp -> {A,B,C}, {D,E}, {F,G}
\`\`\`
Khoảng trống lớn nhất giữa hai độ cao liên tiếp là từ 4.1 tới 7.4, nên cắt ở đó (2 cụm) là lựa chọn tự nhiên.`, ref: 'Bài 8-9 tr.43–45, 49' },

    { id: 'ch08-q28', type: 'multi', level: 2, partial: true, tags: ['phan-cap'],
      stem: 'Những phát biểu nào **đúng** về phân cụm phân cấp gộp dần?',
      options: [
        { id: 'a', text: 'Dựng xong một lần, có thể xem kết quả với nhiều số cụm khác nhau', why: 'Chỉ cần cắt dendrogram ở mức khác.' },
        { id: 'b', text: 'Single-link có thể nối hai cụm thật thành một qua một dãy điểm nhiễu', why: 'Đó là hiệu ứng chuỗi.' },
        { id: 'c', text: 'Thời gian và bộ nhớ tăng ít nhất theo bình phương số điểm', why: 'Riêng ma trận khoảng cách đã có cỡ n².' },
        { id: 'd', text: 'Complete-link không bị ảnh hưởng bởi ngoại lai', why: 'Slide nêu ngược lại: complete-link nhạy với ngoại lai, vì đo bằng cặp điểm xa nhất.' },
        { id: 'e', text: 'Kết quả phụ thuộc các tâm được khởi tạo ngẫu nhiên', why: 'Đó là K-means. Gộp dần không có tâm ban đầu; khi không có khoảng cách bằng nhau, kết quả là duy nhất.' }
      ], answer: ['a', 'b', 'c'],
      explanation: 'Single và complete hỏng theo hai kiểu khác nhau: một bên bị chuỗi, một bên bị ngoại lai kéo giãn.', ref: 'Bài 8-9 tr.46–50' },

    { id: 'ch08-q29', type: 'cloze', level: 2, tags: ['thu-vien', 'chon-k', 'silhouette'],
      stem: 'Hoàn thiện đoạn code tính SSE và silhouette trung bình cho nhiều giá trị k, rồi chọn k theo silhouette (scikit-learn 1.7; `data` là mảng 1500 × 2).',
      code: `import numpy as np
from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score

ks = list(range({{b1}}, 11))
sse, sil = [], []
for k in ks:
    km = KMeans({{b2}}=k, n_init=10, random_state=0)
    km.fit(data)
    sse.append(km.{{b3}})
    sil.append(silhouette_score(data, km.{{b4}}))
best_k = ks[int(np.{{b5}}(sil))]`,
      blanks: [
        { id: 'b1', choices: ['0', '1', '2'], answer: '2' },
        { id: 'b2', choices: ['n_clusters', 'k', 'max_iter'], answer: 'n_clusters' },
        { id: 'b3', choices: ['inertia_', 'n_iter_', 'cluster_centers_'], answer: 'inertia_' },
        { id: 'b4', choices: ['labels_', 'cluster_centers_', 'inertia_'], answer: 'labels_' },
        { id: 'b5', choices: ['argmax', 'argmin', 'max'], answer: 'argmax' }
      ],
      explanation: 'Silhouette cần ít nhất 2 cụm: để k = 1, `silhouette_score` báo ValueError. `inertia_` là SSE. Silhouette càng lớn càng tốt nên lấy `argmax` (vị trí), không phải `max` (giá trị).', ref: 'Bài 8-9 tr.53–56' },

    { id: 'ch08-q30', type: 'cloze', level: 2, tags: ['thu-vien', 'phan-cap'],
      stem: 'Hoàn thiện đoạn code phân cụm phân cấp (SciPy và scikit-learn 1.7).',
      code: `from scipy.cluster.hierarchy import linkage, dendrogram
from sklearn.cluster import AgglomerativeClustering

# khoảng cách hai cụm = cặp điểm XA nhất
Z = linkage(data, method={{b1}}, metric='euclidean')
dendrogram(Z)

# chia thành 3 cụm, khoảng cách hai cụm = cặp điểm GẦN nhất
model = AgglomerativeClustering(n_clusters=3, {{b2}}='euclidean', linkage={{b3}})
labels = model.{{b4}}(data)`,
      blanks: [
        { id: 'b1', choices: ["'complete'", "'single'", "'average'", "'ward'"], answer: "'complete'" },
        { id: 'b2', choices: ['metric', 'distance', 'affinity'], answer: 'metric' },
        { id: 'b3', choices: ["'single'", "'complete'", "'ward'"], answer: "'single'" },
        { id: 'b4', choices: ['fit_predict', 'predict', 'transform'], answer: 'fit_predict' }
      ],
      explanation: 'Slide tr.58 dùng `affinity`; tham số này đã đổi tên thành `metric`, bản 1.7 báo TypeError nếu dùng tên cũ. `AgglomerativeClustering` không có `predict` vì nó không học ra tâm nào để gán điểm mới.', ref: 'Bài 8-9 tr.57–58' },

    { id: 'ch08-tl1', type: 'scenario', essay: true, level: 3, tags: ['kmeans', 'silhouette'],
      stem: '**Tự luận.** Chạy K-means với k = 2 và khoảng cách Euclid trên sáu điểm A(8, 5), B(1, 3), C(5, 5), D(6, 6), E(7, 4), F(0, 4). Tâm ban đầu c_{1} = A, c_{2} = C. Mỗi vòng gồm gán lại mọi điểm rồi cập nhật cả hai tâm; SSE tính sau khi cập nhật. Làm trọn bài ra giấy rồi nhập các điểm kiểm tra.',
      parts: [
        { type: 'table', stem: 'Kết quả sau **vòng 1**.', corner: '', rows: ['Cụm 1', 'Cụm 2'], cols: ['Các điểm', 'Tâm: x', 'Tâm: y'],
          mode: 'num', tol: 0.01, modes: { '0|0': 'set', '1|0': 'set' }, placeholder: { '0|0': 'vd A, B' },
          answer: { '0|0': '{A, E}', '0|1': 7.5, '0|2': 4.5, '1|0': '{B, C, D, F}', '1|1': 3, '1|2': 4.5 },
          explanation: 'Bình phương khoảng cách tới A và C: B 53 / 20, D 5 / 2, E 2 / 5, F 65 / 26. Chỉ E về cụm của A.' },
        { type: 'table', stem: 'Hai tâm sau **vòng 2**.', corner: '', rows: ['c_{1}', 'c_{2}'], cols: ['x', 'y'],
          mode: 'num', tol: 0.01, answer: { '0|0': 7, '0|1': 5, '1|0': 2, '1|1': 4 },
          explanation: 'D(6, 6): tới (7.5, 4.5) là 4.5, tới (3, 4.5) là 11.25 → D chuyển sang cụm 1. C(5, 5): 6.5 so với 4.25 → ở lại cụm 2. Cụm mới: {A, D, E}, {B, C, F}.' },
        { type: 'table', stem: 'Trạng thái khi thuật toán **dừng**.', corner: '', rows: ['Kết quả'], cols: ['Các điểm của cụm chứa A', 'SSE'],
          mode: 'num', tol: 0.01, modes: { '0|0': 'set' }, answer: { '0|0': '{A, C, D, E}', '0|1': 8 },
          explanation: 'Vòng 3: C tới (7, 5) là 4, tới (2, 4) là 10 → C chuyển cụm. Tâm (6.5, 5) và (0.5, 3.5), SSE = 7 + 1 = 8. Vòng 4 không điểm nào đổi cụm.' },
        { type: 'table', stem: 'Silhouette của điểm **B** với kết quả cuối, làm tròn 3 chữ số (số trung gian giữ ít nhất 4 chữ số).', corner: '', rows: ['B'], cols: ['a', 'b', 'silhouette'],
          mode: 'num', tol: 0.002, answer: { '0|0': 1.414, '0|1': 5.916, '0|2': 0.761 },
          explanation: `\`\`\`math
a = d(B, F) = √2 = 1.4142
b = (√53 + √20 + √34 + √37) / 4 = (7.2801 + 4.4721 + 5.8310 + 6.0828) / 4 = 5.9165
s = (5.9165 − 1.4142) / 5.9165 = 0.761
\`\`\`
Dùng khoảng cách tới tâm (6.5, 5) thay cho trung bình khoảng cách sẽ ra b = 5.852.` }
      ],
      explanation: `**Tóm tắt các vòng:**
\`\`\`
Vòng 1: {A,E}      {B,C,D,F}   tâm (7.5, 4.5), (3, 4.5)     SSE 32
Vòng 2: {A,D,E}    {B,C,F}     tâm (7, 5), (2, 4)           SSE 20
Vòng 3: {A,C,D,E}  {B,F}       tâm (6.5, 5), (0.5, 3.5)     SSE 8
Vòng 4: không đổi -> dừng
\`\`\`
**Thang điểm gợi ý (10):** mỗi vòng 2.5 (gán 1.5, tâm 1); nêu điều kiện dừng 0.5; silhouette 2. So sánh bằng bình phương khoảng cách thay cho khoảng cách đều được.`, ref: 'Bài 8-9 tr.17–20, 29' },

    { id: 'ch08-tl2', type: 'scenario', essay: true, level: 3, tags: ['phan-cap'],
      stem: '**Tự luận.** Cho ma trận khoảng cách của 5 đối tượng. Chạy phân cụm gộp dần với **average-link** (trung bình khoảng cách của **mọi cặp điểm** giữa hai cụm), vẽ dendrogram ra giấy, rồi so với single-link và complete-link.',
      lang: 'none',
      code: `     A    B    C    D    E
A    0
B    11   0
C    8    15   0
D    9    10   14   0
E    5    12   13   4    0`,
      parts: [
        { type: 'table', stem: 'Bốn lần gộp với **average-link**. Khoảng cách làm tròn 2 chữ số.', corner: 'Lần gộp', rows: ['1', '2', '3', '4'], cols: ['Cụm mới', 'Khoảng cách'],
          mode: 'num', tol: 0.01, modes: { '0|0': 'set', '1|0': 'set', '2|0': 'set' }, given: { '3|0': 'cả 5 đối tượng' }, placeholder: { '0|0': 'vd A, B' },
          answer: { '0|0': '{D, E}', '0|1': 4, '1|0': '{A, D, E}', '1|1': 7, '2|0': '{A, B, D, E}', '2|1': 11, '3|1': 12.5 },
          explanation: `\`\`\`
Lần 1: D–E = 4
Lần 2: {D,E}–A = (9 + 5)/2 = 7;  {D,E}–B = 11;  {D,E}–C = 13.5;  A–C = 8
Lần 3: {A,D,E}–B = (11 + 10 + 12)/3 = 11;  {A,D,E}–C = (8 + 14 + 13)/3 = 11.67;  B–C = 15
Lần 4: {A,B,D,E}–C = (8 + 15 + 14 + 13)/4 = 12.5
\`\`\`
Lấy trung bình của các trung bình là sai: {A,D,E}–C thành (8 + 13.5)/2 = 10.75 < 11, nên gộp nhầm C ở lần 3 và ra 13 ở lần 4.` },
        { type: 'table', stem: 'Cắt để còn **k = 2** cụm. Cụm chứa **C** gồm những đối tượng nào theo từng kiểu liên kết?', corner: 'Liên kết', rows: ['Single', 'Complete', 'Average'], cols: ['Cụm chứa C'],
          mode: 'set', answer: { '0|0': '{A, C, D, E}', '1|0': '{A, C}', '2|0': '{C}' },
          explanation: `\`\`\`
Single:   {D,E} 4, {A,D,E} 5, {A,C,D,E} 8, tất cả 10    -> {A,C,D,E}, {B}
Complete: {D,E} 4, {A,C} 8, {B,D,E} 12, tất cả 15       -> {B,D,E}, {A,C}
Average:  -> {A,B,D,E}, {C}
\`\`\`` }
      ],
      explanation: `Cùng một ma trận, ba kiểu liên kết cho **ba** cách chia khác nhau khi k = 2. Chọn kiểu liên kết là một quyết định mô hình, không phải chi tiết kỹ thuật.

**Thang điểm gợi ý (10):** mỗi lần gộp 1.5; mỗi cách cắt 1; dendrogram đúng độ cao 1. Đảo nhánh trái và phải của dendrogram vẫn đúng.`, ref: 'Bài 8-9 tr.44–48' },

    /* ---------- Nâng cao: design/ch08-nang-cao.md ---------- */
    { id: 'ch08-q31', type: 'scenario', level: 4, tags: ['khoang-cach', 'kmeans', 'nang-cao'],
      stem: 'Mỗi khách hàng có hai thuộc tính (tuổi; thu nhập triệu đồng mỗi tháng). Hai tâm hiện tại là c_{1} = (25; 10) và c_{2} = (45; 14). Xét khách x = (28; 13).',
      parts: [
        { type: 'table', stem: 'Tính khoảng cách Euclid khi thu nhập tính bằng **triệu**, bằng **nghìn đồng**, và sau **min–max** (tuổi từ 20–60, thu nhập từ 5–25 triệu đưa về [0, 1]). Hai hàng đầu làm tròn 2 chữ số, hàng cuối 3 chữ số.', corner: 'Đơn vị', rows: ['Triệu', 'Nghìn đồng', 'Min–max'], cols: ['d(x, c_{1})', 'd(x, c_{2})'],
          mode: 'num', tol: 0.01, tols: { '2|0': 0.002, '2|1': 0.002 },
          answer: { '0|0': 4.24, '0|1': 17.03, '1|0': 3000, '1|1': 1000.14, '2|0': 0.168, '2|1': 0.428 },
          explanation: `\`\`\`math
Triệu: √(3^{2} + 3^{2}) = 4.24;  √(17^{2} + 1^{2}) = 17.03
Nghìn: √(3^{2} + 3000^{2}) = 3000.00;  √(17^{2} + 1000^{2}) = 1000.14
Min–max: √(0.075^{2} + 0.15^{2}) = 0.168;  √(0.425^{2} + 0.05^{2}) = 0.428
\`\`\`` },
        { type: 'single', stem: 'Kết luận nào đúng?', options: [
          { id: 'a', text: 'Chỉ đổi đơn vị đã làm x đổi cụm; nên đưa các thuộc tính về thang đo tương đương trước khi phân cụm', why: 'Tính bằng nghìn đồng thì thu nhập lấn át hoàn toàn tuổi.' },
          { id: 'b', text: 'Khách x thuộc cụm 1 với mọi đơn vị, vì đổi đơn vị không đổi bản chất dữ liệu', why: 'Bảng cho thấy khi dùng nghìn đồng, x gần c₂ hơn.' },
          { id: 'c', text: 'Nên dùng nghìn đồng, vì số lớn hơn thì đo chính xác hơn', why: 'Số lớn hơn chỉ làm thuộc tính đó có trọng số lớn hơn, không chính xác hơn.' },
          { id: 'd', text: 'Vấn đề này biến mất nếu dùng Manhattan thay cho Euclid', why: 'Với nghìn đồng: L1 tới c₁ là 3003, tới c₂ là 1017, vẫn bị thu nhập lấn át.' }
        ], answer: ['a'], explanation: 'Euclid cộng các chiều như thể chúng cùng đơn vị.' }
      ],
      explanation: 'Slide tr.22 nhắc rằng mỗi cách đo cho một góc nhìn về dữ liệu; đơn vị đo cũng là một phần của cách đo. Chuẩn hóa là một lựa chọn: nó coi các thuộc tính quan trọng ngang nhau. Câu do Claude soạn; min–max thuộc Bài 2.', ref: 'Bài 8-9 tr.21–22' },

    { id: 'ch08-q32', type: 'scenario', level: 4, tags: ['kmeans', 'nang-cao'],
      stem: 'Dữ liệu {2, 4, 9, 11, 13}, k = 2, tâm ban đầu c_{1} = 4 và c_{2} = 13 (đều là điểm dữ liệu). Một sinh viên giải như sau; có **đúng một** bước sai về phương pháp, các bước sau chỉ sai theo.',
      lang: 'none',
      code: `Bước 1.  Gán:  cụm 1 = {2, 4}      cụm 2 = {9, 11, 13}
Bước 2.  Tâm:  c1 = (4 + 2 + 4)/3 = 3.33
               c2 = (13 + 9 + 11 + 13)/4 = 11.5
Bước 3.  SSE = (2-3.33)² + (4-3.33)² + (9-11.5)² + (11-11.5)² + (13-11.5)²
             = 10.97
Bước 4.  Lặp lại bước gán với tâm mới, dừng khi các tâm không đổi.`,
      parts: [
        { type: 'single', stem: 'Bước nào sai?', options: [
          { id: 'a', text: 'Bước 2: tâm mới chỉ là trung bình của các điểm trong cụm, không cộng thêm tâm cũ', why: '4 và 13 đã được tính một lần với tư cách điểm dữ liệu.' },
          { id: 'b', text: 'Bước 1: điểm 9 phải thuộc cụm 1, vì cụm 1 đang ít điểm hơn', why: '9 cách 13 là 4, cách 4 là 5. Số điểm của cụm không ảnh hưởng.' },
          { id: 'c', text: 'Bước 3: SSE phải dùng khoảng cách tới tâm ban đầu', why: 'SSE dùng tâm hiện tại của cụm.' },
          { id: 'd', text: 'Bước 4: phải lặp tới khi SSE bằng 0', why: 'SSE chỉ bằng 0 khi mọi điểm trùng tâm của nó.' }
        ], answer: ['a'], explanation: 'Lỗi hay gặp khi tâm ban đầu lấy từ chính dữ liệu: điểm đó bị tính hai lần.' },
        { type: 'table', stem: 'Làm lại cho đúng: tâm và SSE sau vòng 1.', corner: '', rows: ['Vòng 1'], cols: ['c_{1}', 'c_{2}', 'SSE'],
          mode: 'num', tol: 0.01, answer: { '0|0': 3, '0|1': 11, '0|2': 10 },
          explanation: 'c_{1} = (2 + 4)/2 = 3; c_{2} = (9 + 11 + 13)/3 = 11; SSE = 1 + 1 + 4 + 0 + 4 = 10.' }
      ],
      explanation: 'SSE sai (10.97) lớn hơn SSE đúng (10): với một cụm cho trước, trung bình là điểm có tổng bình phương khoảng cách nhỏ nhất, nên mọi tâm khác đều cho SSE lớn hơn. Đây là một cách tự kiểm tra. Câu do Claude soạn.', ref: 'Bài 8-9 tr.18, 20' },

    { id: 'ch08-q33', type: 'single', level: 4, tags: ['kmeans', 'chon-k', 'nang-cao'],
      stem: 'Một nhóm chạy K-means **một lần** cho mỗi k, khởi tạo ngẫu nhiên, và nhận SSE(k = 3) = 52, SSE(k = 4) = 61. Giải thích và cách xử lý nào hợp lý nhất?',
      options: [
        { id: 'a', text: 'Lần chạy k = 4 dừng ở nghiệm xấu; chạy lại mỗi k với nhiều khởi tạo rồi lấy SSE nhỏ nhất', why: 'Lấy nghiệm k = 3 rồi tách thêm một cụm thì SSE không thể tăng, nên phải có nghiệm k = 4 với SSE ≤ 52.' },
        { id: 'b', text: 'SSE bắt đầu tăng từ k = 4, chứng tỏ k = 3 là số cụm đúng', why: 'SSE **tối ưu** không bao giờ tăng theo k; tăng là dấu hiệu của khởi tạo xấu, không phải của k đúng.' },
        { id: 'c', text: 'Code tính SSE chắc chắn sai, vì K-means luôn cho SSE giảm khi k tăng', why: 'Chỉ nghiệm tối ưu mới có tính chất này; một lần chạy K-means không đảm bảo tối ưu.' },
        { id: 'd', text: 'Dữ liệu có ngoại lai; bỏ các điểm xa tâm nhất rồi chạy lại một lần cho mỗi k', why: 'Ngoại lai không giải thích được việc SSE tăng theo k, và chạy một lần vẫn có thể kẹt.' }
      ], answer: ['a'],
      explanation: 'Trước khi đọc đồ thị elbow phải chắc rằng SSE ở mỗi k đã đủ tốt. Đồ thị ở slide tr.28 cũng nhích lên nhẹ quanh k = 9. Trong scikit-learn, `n_init` làm việc chạy nhiều khởi tạo. Câu do Claude soạn; việc chọn khởi tạo có SSE nhỏ nhất cũng được hỏi trong CMU 10-601 (2012).', ref: 'Bài 8-9 tr.23–24, 28' },

    { id: 'ch08-q34', type: 'scenario', level: 4, tags: ['kmeans++', 'nang-cao'],
      stem: 'K-means++ đã chọn c_{1}. Khoảng cách D từ các điểm còn lại tới c_{1}: năm điểm cùng nhóm với c_{1} có D = 1; sáu điểm của nhóm B có D = 5; một ngoại lai Z có D = 10.',
      parts: [
        { type: 'table', stem: 'Xác suất tâm thứ hai rơi vào từng đối tượng, làm tròn 3 chữ số.', corner: '', rows: ['Ngoại lai Z', 'Một trong sáu điểm của nhóm B'], cols: ['Xác suất'],
          mode: 'num', tol: 0.003, answer: { '0|0': 0.392, '1|0': 0.588 },
          explanation: `\`\`\`math
Σ D^{2} = 5 · 1 + 6 · 25 + 100 = 255
P(Z) = 100/255 = 0.392;  P(nhóm B) = 150/255 = 0.588
\`\`\`
Không bình phương sẽ ra 10/45 = 0.222 và 30/45 = 0.667.` },
        { type: 'single', stem: 'Nhận xét nào đúng?', options: [
          { id: 'a', text: 'Z dễ được chọn hơn bất kỳ điểm nào khác, nhưng tâm thứ hai vẫn nhiều khả năng nằm trong nhóm B hơn', why: 'Mỗi điểm của B chỉ có 25/255 ≈ 0.098, nhưng cả nhóm cộng lại lớn hơn Z.' },
          { id: 'b', text: 'K-means++ chắc chắn chọn Z, vì Z xa c₁ nhất', why: 'Đó là cách “lấy điểm xa nhất”. K-means++ chọn ngẫu nhiên theo D².' },
          { id: 'c', text: 'Z không bao giờ được chọn, vì K-means++ tự bỏ ngoại lai', why: 'Không có bước nào loại ngoại lai; Z có xác suất gần 40%.' },
          { id: 'd', text: 'Mỗi điểm của nhóm B dễ được chọn hơn Z, vì nhóm B đông hơn', why: 'Lẫn xác suất của cả nhóm với xác suất của từng điểm.' }
        ], answer: ['a'], explanation: 'Tính ngẫu nhiên vừa giữ được ưu tiên cho điểm xa, vừa giảm rủi ro luôn chọn trúng ngoại lai.' }
      ],
      explanation: 'K-means++ giảm rủi ro khởi tạo xấu nhưng không miễn nhiễm với ngoại lai: gần 40% số lần chạy sẽ lấy Z làm tâm. Vì vậy vẫn nên chạy nhiều lần hoặc xử lý ngoại lai trước. Câu do Claude soạn.', ref: 'Bài 8-9 tr.25, 32–33' },

    { id: 'ch08-q35', type: 'table', level: 3, tags: ['phan-cap', 'khoang-cach', 'nang-cao'],
      stem: 'Bảng dưới là ma trận **độ tương tự** (1 là giống hệt, 0 là khác hẳn). Chạy phân cụm gộp dần với **complete-link**: độ tương tự giữa hai cụm là của cặp điểm **kém giống nhau nhất**. Ghi cụm mới tạo và độ tương tự khi gộp.',
      lang: 'none',
      code: `     A      B      C      D      E
A    1.00
B    0.30   1.00
C    0.85   0.40   1.00
D    0.55   0.70   0.60   1.00
E    0.20   0.65   0.25   0.45   1.00`,
      corner: 'Lần gộp', rows: ['1', '2', '3', '4'], cols: ['Cụm mới', 'Độ tương tự'],
      mode: 'num', tol: 0, modes: { '0|0': 'set', '1|0': 'set', '2|0': 'set' }, given: { '3|0': 'cả 5 điểm' }, placeholder: { '0|0': 'vd A, B' },
      answer: { '0|0': '{A, C}', '0|1': 0.85, '1|0': '{B, D}', '1|1': 0.7, '2|0': '{B, D, E}', '2|1': 0.45, '3|1': 0.2 },
      explanation: `Với độ tương tự, mọi so sánh đảo chiều: gộp cặp có giá trị **lớn nhất**; “xa nhất” của complete-link trở thành **nhỏ nhất**.
\`\`\`
Lần 1: A–C = 0.85 (lớn nhất bảng)
Lần 2: B–D = 0.70
Lần 3: {B,D}–E = min(0.65, 0.45) = 0.45
       {A,C}–{B,D} = min(0.30, 0.55, 0.40, 0.60) = 0.30;  {A,C}–E = 0.20
Lần 4: {A,C}–{B,D,E} = 0.20
\`\`\`
Đọc bảng như khoảng cách sẽ gộp nhầm A với E (0.20) trước tiên. Lấy max (0.65; 0.60) là single-link. Theo dạng đề IIT Madras, Introduction to ML, Assignment 10; dữ liệu mới.`, ref: 'Bài 8-9 tr.22, 44, 47' },

    { id: 'ch08-q36', type: 'scenario', level: 4, tags: ['phan-cap', 'nang-cao'],
      stem: 'Dữ liệu một chiều {0, 1, 3, 9, 16, 17}. Tại một thời điểm của phân cụm gộp dần, còn ba cụm: P = {0, 1, 3}, Q = {9}, R = {16, 17}.',
      parts: [
        { type: 'table', stem: 'Lần gộp **kế tiếp** là cặp nào theo từng kiểu liên kết? Nhập PQ, QR hoặc PR.', corner: 'Liên kết', rows: ['Single', 'Complete', 'Average'], cols: ['Cặp được gộp'],
          mode: 'text', answer: { '0|0': 'PQ', '1|0': 'QR', '2|0': 'QR' },
          explanation: `\`\`\`
            P–Q                      Q–R                 P–R
Single      6                        7                   13
Complete    9                        8                   17
Average     (9 + 8 + 6)/3 = 7.67     (7 + 8)/2 = 7.5     15.17
\`\`\`` },
        { type: 'single', stem: 'Bạn chỉ quan sát được rằng lần gộp kế tiếp là Q với R. Có thể kết luận gì về kiểu liên kết, trong ba kiểu trên?', options: [
          { id: 'a', text: 'Không phải single; chưa phân biệt được complete với average', why: 'Cả complete và average đều gộp QR.' },
          { id: 'b', text: 'Chắc chắn là complete, vì complete tránh tạo cụm dài', why: 'Average cũng cho cùng kết quả ở bước này.' },
          { id: 'c', text: 'Chắc chắn là average, vì Q nằm giữa P và R', why: 'Complete cũng cho cùng kết quả ở bước này.' },
          { id: 'd', text: 'Không loại được kiểu nào, vì cả ba đều gộp hai cụm gần nhất', why: '“Gần nhất” được đo khác nhau; single phải gộp PQ (6 < 7).' }
        ], answer: ['a'], explanation: 'Quan sát chỉ loại được các kiểu liên kết cho dự đoán khác.' }
      ],
      explanation: 'P rộng nên với complete và average nó “xa” Q hơn vẻ ngoài; single chỉ nhìn mép gần nhất. Theo dạng đề CMU 10-315 (Spring 2022), Recitation 11; dữ liệu mới.', ref: 'Bài 8-9 tr.46–48' },

    { id: 'ch08-q37', type: 'single', level: 4, tags: ['phan-cap', 'thu-vien', 'nang-cao'],
      stem: 'Mọi điểm dữ liệu nằm trong hình chữ nhật kích thước 12 × 9. Một báo cáo vẽ dendrogram ghi là “complete-link, Euclid”, lần gộp cuối ở độ cao **40**. Nhận xét nào đúng?',
      options: [
        { id: 'a', text: 'Không thể là complete-link, vì độ cao tối đa là 15; hình có thể được vẽ bằng Ward', why: 'Độ cao của complete-link là khoảng cách giữa hai điểm có thật, không vượt đường chéo √(144 + 81) = 15.' },
        { id: 'b', text: 'Bình thường, vì độ cao cộng dồn khoảng cách của mọi lần gộp trước đó', why: 'Độ cao là khoảng cách giữa hai cụm tại **lần gộp đó**, không cộng dồn.' },
        { id: 'c', text: 'Không thể là complete-link; hình có thể được vẽ bằng single-link', why: 'Single-link còn thấp hơn: cũng là khoảng cách giữa hai điểm, và là cặp gần nhất.' },
        { id: 'd', text: 'Bình thường nếu dữ liệu có đủ nhiều điểm', why: 'Với complete-link, số điểm không đổi được chặn trên 15.' }
      ], answer: ['a'],
      explanation: 'Single, complete, average và centroid đều cho độ cao không vượt khoảng cách xa nhất trong vùng dữ liệu. Ward đo **mức tăng SSE** nên tăng theo số điểm và vượt được. Chính slide tr.57 có dấu hiệu này: code ghi complete nhưng hình cao khoảng 147 trong khi các điểm chỉ cách nhau tối đa cỡ 13. Câu do Claude soạn.', ref: 'Bài 8-9 tr.47–48, 57' },

    { id: 'ch08-q38', type: 'scenario', level: 4, tags: ['phan-cap', 'nang-cao'],
      stem: 'Ba cụm một chiều: A có 10 điểm, tâm 0; B có 10 điểm, tâm 4; C có 1 điểm, tại 10. Ward đo khoảng cách hai cụm bằng **mức tăng SSE** khi gộp. Cho sẵn công thức rút gọn, với n là số điểm và μ là tâm:\n```math\nΔ(X, Y) = (n_{X} · n_{Y}) / (n_{X} + n_{Y}) · ‖μ_{X} − μ_{Y}‖^{2}\n```',
      parts: [
        { type: 'table', stem: 'Mức tăng SSE của từng cặp, làm tròn 2 chữ số.', corner: 'Cặp', rows: ['A và B', 'B và C', 'A và C'], cols: ['Δ'],
          mode: 'num', tol: 0.01, answer: { '0|0': 80, '1|0': 32.73, '2|0': 90.91 },
          explanation: 'AB: (100/20) · 16 = 80. BC: (10/11) · 36 = 32.73. AC: (10/11) · 100 = 90.91.' },
        { type: 'single', stem: 'Lần gộp kế tiếp theo **Ward** và theo **centroid** là gì?', options: [
          { id: 'a', text: 'Ward gộp B và C; centroid gộp A và B', why: 'Ward: 32.73 nhỏ nhất. Centroid: 4 < 6 < 10.' },
          { id: 'b', text: 'Cả hai gộp A và B, vì hai tâm này gần nhau nhất', why: 'Đúng cho centroid; Ward còn tính số điểm.' },
          { id: 'c', text: 'Ward gộp A và B; centroid gộp B và C', why: 'Đảo hai phương pháp.' },
          { id: 'd', text: 'Cả hai gộp B và C, vì C chỉ có một điểm', why: 'Centroid không quan tâm số điểm.' }
        ], answer: ['a'], explanation: 'Gộp hai cụm đông làm nhiều điểm rời xa tâm cùng lúc, nên SSE tăng nhiều dù hai tâm gần nhau.' }
      ],
      explanation: 'Ward có xu hướng gộp cụm nhỏ trước và giữ các cụm lớn tách nhau. Slide chỉ định nghĩa Ward là mức tăng SSE; **công thức rút gọn là phần mở rộng ngoài slide**, suy ra được bằng cách khai triển SSE trước và sau khi gộp. Câu do Claude soạn.', ref: 'Bài 8-9 tr.48' },

    { id: 'ch08-q39', type: 'multi', level: 4, partial: true, tags: ['kmeans', 'nang-cao'],
      stem: 'Dữ liệu {0, 2, 5, 9}, k = 2. Cách chia nào là **điểm dừng** của K-means, tức là tính tâm rồi gán lại thì không điểm nào đổi cụm?',
      options: [
        { id: 'a', text: '{0, 2} và {5, 9}', why: 'Tâm 1 và 7, ranh giới 4: không điểm nào đổi cụm. SSE = 10.' },
        { id: 'b', text: '{0, 2, 5} và {9}', why: 'Tâm 2.33 và 9, ranh giới 5.67: không điểm nào đổi cụm. SSE = 12.67, lớn hơn nhưng vẫn dừng.' },
        { id: 'c', text: '{0} và {2, 5, 9}', why: 'Tâm 0 và 5.33, ranh giới 2.67: điểm 2 chuyển sang cụm của 0.' },
        { id: 'd', text: '{0, 5} và {2, 9}', why: 'Tâm 2.5 và 5.5, ranh giới 4: cả 5 và 2 đều đổi cụm.' },
        { id: 'e', text: '{0, 9} và {2, 5}', why: 'Tâm 4.5 và 3.5, ranh giới 4: 0 gần 3.5 hơn, 5 gần 4.5 hơn.' }
      ], answer: ['a', 'b'],
      explanation: 'Có hai điểm dừng với SSE 10 và 12.67; K-means tới điểm nào tùy khởi tạo. Đây là phản ví dụ nhỏ cho câu “K-means hội tụ nên đã tìm được cách chia tốt nhất”. Câu do Claude soạn.', ref: 'Bài 8-9 tr.17, 20, 23' },

    { id: 'ch08-q40', type: 'scenario', level: 4, tags: ['silhouette', 'kmeans', 'nang-cao'],
      stem: 'K-means trên {0, 1, 2, 5, 12} với k = 2 đã dừng ở hai cụm {0, 1, 2} (tâm 1) và {5, 12} (tâm 8.5). Xét điểm **5**.',
      parts: [
        { type: 'table', stem: 'Tính silhouette của điểm 5, làm tròn 3 chữ số.', corner: '', rows: ['Điểm 5'], cols: ['a', 'b', 'silhouette'],
          mode: 'num', tol: 0.002, answer: { '0|0': 7, '0|1': 4, '0|2': -0.429 },
          explanation: 'a = |5 − 12| = 7; b = (5 + 4 + 3)/3 = 4; s = (4 − 7)/7 = −0.429.' },
        { type: 'single', stem: 'Vì sao K-means đã dừng mà điểm 5 vẫn có silhouette âm?', options: [
          { id: 'a', text: 'K-means so khoảng cách tới **tâm** (3.5 so với 4), còn silhouette so trung bình khoảng cách tới **các điểm** (7 so với 4)', why: 'Tâm 8.5 gần điểm 5, nhưng ở đó không có điểm nào; điểm duy nhất cùng cụm lại ở tận 12.' },
          { id: 'b', text: 'K-means chưa hội tụ thật; chạy thêm một vòng thì 5 sẽ sang cụm kia', why: 'Ranh giới là (1 + 8.5)/2 = 4.75 < 5 nên 5 ở lại.' },
          { id: 'c', text: 'Tính nhầm, vì mỗi điểm đã ở cụm có tâm gần nhất thì silhouette phải ≥ 0', why: 'Không có đảm bảo này; hai đại lượng đo khác nhau.' },
          { id: 'd', text: 'Vì cụm {5, 12} chỉ có hai điểm, mà silhouette chỉ dùng được cho cụm từ ba điểm', why: 'Chỉ cần cụm có từ hai điểm để tính được a.' }
        ], answer: ['a'], explanation: 'Cụm rời rạc có tâm nằm ở chỗ trống, nên “gần tâm” không có nghĩa là “gần các thành viên”.' }
      ],
      explanation: 'Silhouette âm là tín hiệu để xem lại k hoặc xem lại điểm đó, không phải bằng chứng thuật toán chạy sai. Ý “một điểm có thể gần cụm khác hơn cụm mình” lấy từ IIT Madras, Introduction to ML, Assignment 10 (hỏi cho phân cấp); câu này chuyển sang K-means, dữ liệu mới.', ref: 'Bài 8-9 tr.9, 18, 29' },

    { id: 'ch08-q41', type: 'scenario', level: 4, tags: ['chon-k', 'nang-cao'],
      stem: '150 ảnh đã có nhãn do người gán, nhưng phân cụm **không** dùng nhãn. K-means với k = 3 cho bảng dưới. Để đánh giá ngoài, gán cho mỗi cụm nhãn đông nhất trong cụm, rồi tính tỉ lệ ảnh có nhãn thật trùng nhãn của cụm.',
      lang: 'none',
      code: `         chó   mèo   thỏ
Cụm 1    40    5     5
Cụm 2    6     30    4
Cụm 3    4     15    41`,
      parts: [
        { type: 'table', stem: 'Tính tỉ lệ đó, làm tròn 2 chữ số.', corner: '', rows: ['k = 3'], cols: ['Tỉ lệ trùng'],
          mode: 'num', tol: 0.003, answer: { '0|0': 0.74 },
          explanation: '(40 + 30 + 41)/150 = 111/150 = 0.74. Lấy trung bình tỉ lệ của ba cụm (0.80; 0.75; 0.683) sẽ ra 0.744: gần giống nhưng là đại lượng khác.' },
        { type: 'single', stem: 'Nhóm định tăng k và chọn k có tỉ lệ này **cao nhất**. Nhận xét nào đúng?', options: [
          { id: 'a', text: 'Không ổn: với k = 150, mỗi ảnh một cụm, tỉ lệ đạt 100% dù cách chia vô ích', why: 'Tỉ lệ này thiên vị k lớn, giống như SSE.' },
          { id: 'b', text: 'Ổn, vì có nhãn thật thì tỉ lệ cao hơn luôn là phân cụm tốt hơn', why: 'Chỉ so được khi k bằng nhau.' },
          { id: 'c', text: 'Ổn, vì tỉ lệ này chính là accuracy trên dữ liệu mới', why: 'Nhãn của cụm được lấy từ chính các ảnh đang chấm, không phải dữ liệu mới.' },
          { id: 'd', text: 'Không ổn, vì đánh giá phân cụm không bao giờ được dùng nhãn', why: 'So với nhãn do người gán là phương pháp đánh giá ngoài mà slide nêu.' }
        ], answer: ['a'], explanation: 'Tách nhỏ một cụm không bao giờ làm giảm tổng số ảnh thuộc nhãn đông nhất.' }
      ],
      explanation: 'Đánh giá ngoài hữu ích để so các phương pháp **ở cùng k**. Slide chỉ nêu ý “so với phân cụm thủ công”; cách tính cụ thể ghi trong đề theo dạng bài CMU 10-601 (Fall 2012), Problem Set 4; dữ liệu mới.', ref: 'Bài 8-9 tr.9' },

    { id: 'ch08-q42', type: 'table', level: 3, tags: ['online', 'nang-cao'],
      stem: 'Online K-means với hai tâm ban đầu c_{1} = 0, c_{2} = 10 và γ = 0.5 cố định. Ba điểm 4, 5, 9 tới theo hai thứ tự khác nhau. Ghi hai tâm cuối cùng, làm tròn 2 chữ số.',
      corner: 'Thứ tự tới', rows: ['4, 5, 9', '9, 5, 4'], cols: ['c_{1}', 'c_{2}'],
      mode: 'num', tol: 0.01, answer: { '0|0': 3.5, '0|1': 9.5, '1|0': 0, '1|1': 5.625 },
      explanation: `\`\`\`
4, 5, 9:   4 -> c1 = 2;     5 -> c1 = 3.5 (3 < 5);       9 -> c2 = 9.5
9, 5, 4:   9 -> c2 = 9.5;   5 -> c2 = 7.25 (4.5 < 5);    4 -> c2 = 5.625 (3.25 < 4)
\`\`\`
Cùng dữ liệu, cùng khởi tạo nhưng thứ tự khác cho kết quả khác hẳn: ở dòng thứ hai c_{1} không nhận điểm nào. Vì vậy khi có sẵn dữ liệu, người ta thường xáo trộn và cho γ_{t} giảm dần. Câu do Claude soạn.`, ref: 'Bài 8-9 tr.38–40' },

    { id: 'ch08-tl3', type: 'scenario', essay: true, level: 4, tags: ['kmeans++', 'kmeans', 'nang-cao'],
      stem: '**Tự luận nâng cao.** Bảy điểm A(0, 0), B(1, 0), C(0, 1), D(7, 0), E(8, 1), F(3, 8), G(4, 8); k = 3. Khởi tạo bằng K-means++ rồi chạy K-means. Tâm đầu tiên là c_{1} = A. Để chọn theo xác suất: cộng dồn xác suất theo thứ tự A, B, C, D, E, F, G và lấy điểm **đầu tiên** có tổng dồn ≥ u, với u là số ngẫu nhiên cho sẵn.',
      parts: [
        { type: 'table', stem: 'Xác suất được chọn làm c_{2}, làm tròn 3 chữ số.', corner: 'Điểm', rows: ['D', 'G'], cols: ['Xác suất'],
          mode: 'num', tol: 0.002, answer: { '0|0': 0.182, '1|0': 0.297 },
          explanation: 'D^{2} = 0, 1, 1, 49, 65, 73, 80; tổng 269. P(D) = 49/269 = 0.182, P(G) = 80/269 = 0.297. Quên bình phương sẽ ra P(G) = 0.259.' },
        { type: 'single', stem: 'Với u = 0.6, c_{2} là điểm nào?', options: [
          { id: 'a', text: 'F', why: 'Tổng dồn: tới D là 0.190, tới E là 0.431, tới F là 0.703 ≥ 0.6.' },
          { id: 'b', text: 'G', why: 'G có xác suất lớn nhất nhưng tổng dồn đã vượt 0.6 ngay ở F.' },
          { id: 'c', text: 'E', why: 'Tổng dồn tới E mới là 0.431.' },
          { id: 'd', text: 'D', why: 'Tổng dồn tới D mới là 0.190.' }
        ], answer: ['a'], explanation: 'Điểm có xác suất lớn nhất không nhất thiết được chọn.' },
        { type: 'table', stem: 'Đã có c_{1} = A, c_{2} = F. Tính lại D^{2} rồi cho biết xác suất c_{3} là **D hoặc E** (tổng của hai điểm), làm tròn 3 chữ số.', corner: '', rows: ['D hoặc E'], cols: ['Xác suất'],
          mode: 'num', tol: 0.002, answer: { '0|0': 0.974 },
          explanation: 'D^{2} tới tâm gần nhất: A 0, B 1, C 1, D 49, E 65, F 0, G 1; tổng 117. (49 + 65)/117 = 0.974. Quên cập nhật D^{2} theo F sẽ ra 114/269 = 0.424.' },
        { type: 'table', stem: 'Với u = 0.5, c_{3} = E. Chạy K-means từ A, F, E tới khi dừng; so với khởi tạo B, F, G. Ghi SSE cuối cùng, làm tròn 2 chữ số.', corner: 'Tâm ban đầu', rows: ['A, F, E', 'B, F, G'], cols: ['SSE'],
          mode: 'num', tol: 0.01, answer: { '0|0': 2.83, '1|0': 64 },
          explanation: 'A, F, E: cụm {A, B, C}, {D, E}, {F, G}, SSE = 1.33 + 1 + 0.5 = 2.83. B, F, G: cụm {A, B, C, D, E}, {F}, {G}; tâm (3.2, 0.4), SSE = 62.8 + 1.2 = 64, và gán lại không đổi gì.' }
      ],
      explanation: `Sau khi có tâm ở hai nhóm, K-means++ rơi vào nhóm thứ ba với xác suất 97.4%: đó là lý do nó thường tránh được nghiệm xấu như SSE = 64.

**Thang điểm gợi ý (10):** xác suất lần đầu 3; chọn c_{2} theo u 2; tính lại D^{2} và xác suất 2; K-means và SSE 2; so sánh 1. Viết phân số thay số thập phân đều được. Câu do Claude soạn.`, ref: 'Bài 8-9 tr.23, 31–33' },

    { id: 'ch08-tl4', type: 'scenario', essay: true, level: 4, tags: ['phan-cap', 'silhouette', 'nang-cao'],
      stem: '**Tự luận nâng cao.** Sáu điểm trên trục số: a = 0, b = 3, c = 8, d = 14, e = 18, f = 27. Chạy phân cụm gộp dần bằng single-link và complete-link, vẽ hai dendrogram, rồi so hai cách chia khi k = 2.',
      parts: [
        { type: 'table', stem: 'Khoảng cách tại từng lần gộp, theo thứ tự gộp.', corner: 'Lần gộp', rows: ['1', '2', '3', '4', '5'], cols: ['Single', 'Complete'],
          mode: 'num', tol: 0, answer: { '0|0': 3, '0|1': 3, '1|0': 4, '1|1': 4, '2|0': 5, '2|1': 8, '3|0': 6, '3|1': 13, '4|0': 9, '4|1': 27 },
          explanation: `\`\`\`
Single:    ab 3,  de 4,  abc 5,  abcde 6,  tất cả 9
Complete:  ab 3,  de 4,  abc 8,  def 13,   tất cả 27
\`\`\`
Với điểm trên trục số, single-link gộp theo khe hở từ nhỏ tới lớn: 3, 4, 5, 6, 9.` },
        { type: 'table', stem: 'Khi k = 2, cụm chứa **f** gồm những điểm nào?', corner: 'Liên kết', rows: ['Single', 'Complete'], cols: ['Cụm chứa f'],
          mode: 'set', answer: { '0|0': '{f}', '1|0': '{d, e, f}' },
          explanation: 'Single: các khe 5 và 6 nối hai nhóm thành một chuỗi, f đứng riêng. Complete: {d, e} tới f là 13, tới {a, b, c} là 18, nên d, e gộp với f.' },
        { type: 'table', stem: 'Silhouette của điểm **d** trong từng cách chia, làm tròn 3 chữ số.', corner: 'Liên kết', rows: ['Single', 'Complete'], cols: ['s(d)'],
          mode: 'num', tol: 0.002, answer: { '0|0': 0.327, '1|0': 0.177 },
          explanation: `\`\`\`math
Single: a = (14 + 11 + 6 + 4)/4 = 8.75;  b = 13;  s = 4.25/13 = 0.327
Complete: a = (4 + 13)/2 = 8.5;  b = (14 + 11 + 6)/3 = 10.3333;  s = 1.8333/10.3333 = 0.177
\`\`\`` },
        { type: 'single', stem: 'Quy ước cụm một điểm có silhouette 0. Silhouette **trung bình** của cả tập là 0.326 (single) và 0.529 (complete). Kết luận nào hợp lý nhất?', options: [
          { id: 'a', text: 'Theo silhouette trung bình thì cách chia của complete tốt hơn ở k = 2, dù riêng điểm d có silhouette thấp hơn', why: 'Tiêu chí trên cả tập dùng trung bình; một điểm có thể đi ngược xu hướng.' },
          { id: 'b', text: 'Single tốt hơn, vì s(d) cao hơn', why: 'Kết luận cho cả tập từ một điểm.' },
          { id: 'c', text: 'Complete luôn tốt hơn single, trên mọi dữ liệu', why: 'Chỉ mới xét một tập, một k, một tiêu chí. Với hai vòng tròn đồng tâm thì ngược lại.' },
          { id: 'd', text: 'Hai cách tương đương, vì cả hai silhouette trung bình đều dương', why: 'Dương chỉ nói trung bình b > a; vẫn so được độ lớn.' }
        ], answer: ['a'], explanation: 'Nếu biết chắc f là ngoại lai thì cách của single (tách f ra) lại có ích: tiêu chí số không thay được mục đích sử dụng.' }
      ],
      explanation: `**Thang điểm gợi ý (10):** hai dãy độ cao 5 (mỗi lần gộp 0.5); hai cách cắt 2; hai silhouette 2; kết luận có điều kiện 1. Nộp dendrogram có ghi độ cao thay cho dãy số cũng được.

Theo dạng đề CMU 10-601 (Fall 2012), Problem Set 4 (so single và complete trên cùng dữ liệu); dữ liệu và phần silhouette do Claude soạn.`, ref: 'Bài 8-9 tr.29, 46–47' }
  ]
});
