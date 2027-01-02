/* Cheatsheet công thức, theo design/cheatsheet.md. Viết theo mini-markdown của U.md: x_{i}, x^{2}, **đậm**.
   Mục: formula (công thức, mỗi dòng một công thức) hoặc text (quy tắc bằng chữ); star = nên thuộc; ex = ví dụ số; tip = điều cần nhớ;
   ref = trang PDF của slide; ext: true = ngoài slide, 'part' = slide không ghi công thức này.
   Mọi ví dụ số được tính lại trong tools/check-cheatsheet.js. */
window.CHEAT = {
  pairs: [
    ['Ridge / LASSO', 'co về gần 0 / có thể đúng bằng 0'],
    ['λ / C', 'λ lớn → mô hình đơn giản; C lớn → khớp dữ liệu chặt hơn'],
    ['Precision / recall', 'chia theo số đã đoán / chia theo số có thật'],
    ['MLE / MAP', 'chỉ likelihood / thêm tiên nghiệm'],
    ['K-means / EM', 'gán cứng / gán mềm'],
    ['Bagging / boosting', 'song song, giảm variance / tuần tự, giảm bias'],
    ['K-means / k-NN', 'không giám sát, k là số cụm / có giám sát, k là số hàng xóm'],
    ['Support / confidence', 'chia cho n / chia cho σ(vế trái)'],
    ['log_{2} / ln', 'entropy, tf-idf / likelihood, AdaBoost'],
    ['Chia n / n − 1', 'MLE của Gauss / phương sai mẫu']
  ],
  groups: [
    { ch: 1, title: 'Giới thiệu học máy',
      items: [
        { id: 'c01-1', name: 'Máy "học"', text: 'bộ ba (T, P, E): hiệu năng P ở nhiệm vụ T tăng nhờ kinh nghiệm E', tip: 'T làm gì, P đo thế nào, E học từ đâu', ref: '22–23' },
        { id: 'c01-2', star: true, name: 'Loại bài toán', text: 'y rời rạc → phân lớp; y là số thực → hồi quy; y là tập nhãn → đa nhãn; không có y → không giám sát', tip: 'nhãn viết bằng số (mã quận) vẫn là phân lớp', ref: '27–30' },
        { id: 'c01-3', star: true, name: 'Overfitting', text: 'có g khác: h hơn g trên tập học nhưng kém g trên dữ liệu mới', tip: 'lỗi cao ở cả hai nơi là underfitting', ref: '38' },
        { id: 'c01-4', name: 'No-free-lunch', text: 'không thuật toán nào thắng trên mọi miền bài toán', tip: 'trên một bài cụ thể vẫn có thuật toán tốt hơn', ref: '35' }
      ] },
    { ch: 2, title: 'Thu thập và tiền xử lý',
      items: [
        { id: 'c02-1', star: true, name: 'Min-max', formula: 'x\' = (x − min) / (max − min)', ex: '2, 4, 9: giá trị 4 → 0.286', tip: 'min, max lấy từ **tập học**; dữ liệu mới có thể ra ngoài [0, 1]', ref: '25', ext: 'part' },
        { id: 'c02-2', star: true, name: 'Z-score', formula: 'x\' = (x − x̄) / s', ex: 'x = 8, x̄ = 5, s = 2 → 1.5', tip: 'bảng số trên slide khớp với s chia n − 1', ref: '25' },
        { id: 'c02-3', name: 'Điền giá trị thiếu', text: 'trung bình chung, hoặc trung bình của mẫu **cùng lớp**', ex: '4, 6, ? (lớp X); 10, 14 (lớp Y) → 8.5 hoặc 5', tip: 'chia cho số ô biết được; cách cùng lớp cần biết nhãn', ref: '20' },
        { id: 'c02-4', name: 'One-hot', text: 'k giá trị → k cột 0/1, đúng một cột bằng 1', ex: '3 màu → 3 cột', tip: 'hai giá trị khác nhau luôn cách √2', ref: '25' },
        { id: 'c02-5', name: 'tf-idf', formula: 'tf(t, d) · log_{2}(N / df(t))', ex: 'tf = 3, N = 8, df = 2 → 6', tip: 'df đếm **số văn bản**; từ có ở mọi văn bản → 0', ref: '29', ext: 'part' }
      ] },
    { ch: 3, title: 'Hồi quy tuyến tính',
      more: ['**A^{T}A không khả nghịch** khi các cột phụ thuộc tuyến tính, hoặc M < n + 1. Khi đó có vô số nghiệm RSS nhỏ nhất.'],
      items: [
        { id: 'c03-1', name: 'Mô hình', formula: 'f(x) = w_{0} + w_{1}x_{1} + … + w_{n}x_{n}', tip: 'tuyến tính theo **w**', ref: '5' },
        { id: 'c03-2', star: true, name: 'RSS, lỗi thực nghiệm', formula: 'RSS = Σ_{i} (y_{i} − f(x_{i}))^{2}\nL = RSS / M', ex: 'phần dư 1, −2, 1 → RSS = 6, L = 2', tip: 'RSS không chia M', ref: '11' },
        { id: 'c03-3', star: true, name: 'OLS', formula: 'w* = (A^{T}A)^{−1} A^{T}y', tip: 'A có cột 1 đầu tiên; cần A^{T}A khả nghịch', ref: '13' },
        { id: 'c03-4', name: 'OLS một biến', formula: 'D = M·Σx^{2} − (Σx)^{2}\nw_{1} = (M·Σxy − Σx·Σy) / D\nw_{0} = ȳ − w_{1}·x̄', ex: '(0,1), (1,1), (2,4) → w_{0} = 0.5, w_{1} = 1.5', tip: 'kiểm: tổng phần dư bằng 0', ref: '13', ext: 'part' },
        { id: 'c03-5', star: true, name: 'Ridge', formula: 'min RSS + λ‖w‖_{2}^{2}\nw* = (A^{T}A + λI)^{−1} A^{T}y', ex: '(0,1), (1,1), (2,4), λ = 1 → w_{0} = 0.6, w_{1} = 1.2', tip: '**cộng** λ; công thức slide phạt cả w_{0}', ref: '16, 18' },
        { id: 'c03-6', name: 'Ridge không phạt w_{0}', formula: 'w_{1} = Sxy / (Sxx + λ)\nw_{0} = ȳ − w_{1}·x̄\nSxx, Sxy tính quanh trung bình', ex: '(0,1), (1,1), (2,4), λ = 1 → w_{1} = 1, w_{0} = 1', tip: 'xem đề có phạt w_{0} không', ref: '19', ext: 'part' },
        { id: 'c03-7', star: true, name: 'LASSO', formula: 'min RSS + λ‖w‖_{1}', tip: 'hệ số có thể **đúng bằng 0**; không có công thức nghiệm gọn', ref: '22' },
        { id: 'c03-8', name: 'Chiều của λ', text: 'λ tăng: RSS tập học không giảm, khoản phạt không tăng; λ → 0: về OLS nếu OLS có nghiệm duy nhất', tip: 'chọn λ bằng validation', ref: '18, 21' }
      ] },
    { ch: 4, title: 'Cây quyết định, rừng ngẫu nhiên',
      more: ['**Entropy hay gặp (2 lớp):** 1:1 → 1 · 2:3 → 0.971 · 1:2 → 0.918 · 1:3 → 0.811 · 1:4 → 0.722.'],
      items: [
        { id: 'c04-1', star: true, name: 'Entropy', formula: '−Σ_{i} p_{i} · log_{2} p_{i}, 0·log_{2}0 = 0', ex: '9+/5− → 0.940', tip: 'thuần: 0; c lớp đều nhau: log_{2} c', ref: '14' },
        { id: 'c04-2', star: true, name: 'Information gain', formula: 'Entropy(S) − Σ_{v} (|S_{v}| / |S|) · Entropy(S_{v})', ex: '9+/5− chia 6+/2− và 3+/3− → 0.048', tip: 'chọn gain **lớn nhất**; nhân trọng số nhánh', ref: '16' },
        { id: 'c04-3', star: true, name: 'Gain ratio', formula: 'Gain / SplitInfo\nSplitInfo = −Σ_{v} (|S_{v}| / |S|) · log_{2}(|S_{v}| / |S|)', ex: '8 nhánh 1 mẫu: SplitInfo = 3', tip: 'dùng cho thuộc tính **nhiều giá trị**; SplitInfo không nhìn nhãn', ref: '28' },
        { id: 'c04-4', star: true, name: 'Khi nào tạo lá', text: 'thuần → lớp đó; hết thuộc tính → đa số tại nút; nhánh rỗng → đa số của nút **đang chia**', tip: 'gain tính lại ở mỗi nút; ID3 không quay lui', ref: '12' },
        { id: 'c04-5', name: 'Rừng ngẫu nhiên', text: 'bootstrap mẫu + rút tập con thuộc tính **tại mỗi nút** + lấy trung bình hoặc bỏ phiếu', ex: '5 cây đoán 2, 4, 3, 5, 6 → 4', tip: 'cây không tỉa', ref: '32' }
      ] },
    { ch: 5, title: 'Mạng nơ-ron',
      items: [
        { id: 'c05-1', name: 'Nơ-ron', formula: 'Net = w_{0} + Σ w_{i}x_{i}\nOut = f(Net)', ex: 'w = (0.5, 0.75, −1), x = (2, 1) → Net = 1', tip: 'đừng quên w_{0}', ref: '8' },
        { id: 'c05-2', star: true, name: 'Sigmoid', formula: '1 / (1 + e^{−α(Net + θ)})\nvới α = 1, θ = 0: f′ = Out(1 − Out)', ex: 'Net = 0 → 0.5, f′ = 0.25', tip: '|Net| lớn: bão hòa, f′ ≈ 0', ref: '11' },
        { id: 'c05-3', name: 'Tanh của slide', formula: '2 / (1 + e^{−α(Net + θ)}) − 1\nvới α = 1, θ = 0: f′ = (1 − Out^{2}) / 2', ex: 'Net = 2 → 0.762', tip: 'bằng tanh(Net/2) trên máy tính, không phải tanh(Net)', ref: '12' },
        { id: 'c05-4', name: 'ReLU', formula: 'max(0, Net)\nf′ = 1 nếu Net > 0, 0 nếu Net < 0', ex: 'Net = −3 → 0', tip: 'không khả vi tại 0', ref: '13' },
        { id: 'c05-5', name: 'Đếm trọng số', formula: 'giữa hai tầng: (số vào + 1) · số nơ-ron tầng sau', ex: 'mạng 3-4-2 → 26', tip: '+1 là bias', ref: '14' },
        { id: 'c05-6', star: true, name: 'Perceptron', formula: 'Out = 1 nếu Net > 0, ngược lại −1\nkhi sai: Δw = η(d − Out)x', ex: 'w = (0,1,1), x = (1,1), d = −1, η = 0.5 → w = (−1, 0, 0)', tip: 'd − Out = ±2; chỉ hội tụ khi tách được tuyến tính', ref: '20, 22' },
        { id: 'c05-7', name: 'Hàm lỗi, gradient', formula: 'E_{x} = ½ Σ_{i} (d_{i} − Out_{i})^{2}\nΔw = −η · ∂E/∂w', ex: 'E = (w − 1)^{2}, w = 0, η = 0.25 → 0.5', tip: 'đi **ngược** gradient', ref: '24, 25' },
        { id: 'c05-8', star: true, name: 'Backprop', formula: 'ra: δ_{i} = (d_{i} − Out_{i}) f′(Net_{i})\nẩn: δ_{q} = f′(Net_{q}) Σ_{i} w_{iq} δ_{i}\ncập nhật: w ← w + η · δ(nút nhận) · đầu vào', ex: 'x = 1, w_{1} = 2, w_{2} = 3, d = 8, η = 0.1, ẩn ReLU, ra tuyến tính, không bias → w_{2} = 3.4, w_{1} = 2.6', tip: 'tính **mọi δ** bằng trọng số cũ rồi mới cập nhật', ref: '35, 37' },
        { id: 'c05-9', name: 'Momentum', formula: 'Δw^{(t)} = −η∇E^{(t)} + α·Δw^{(t−1)}', ex: 'η = 0.1, α = 0.5, gradient 4 rồi 4 → −0.4, −0.6', tip: 'α này khác α độ dốc', ref: '63' }
      ] },
    { ch: 6, title: 'SVM',
      more: ['**Đọc α (lề mềm):** α = 0 → y·f ≥ 1, không ảnh hưởng · 0 < α < C → đúng trên lề · α = C → y·f ≤ 1, trong lề hoặc sai phía.'],
      items: [
        { id: 'c06-1', name: 'Khoảng cách tới siêu phẳng', formula: '|⟨w·x⟩ + b| / ‖w‖', ex: 'w = (3, 4), b = −10, x = (4, 2) → 2', tip: 'phải chia ‖w‖', ref: '12' },
        { id: 'c06-2', star: true, name: 'Lề', formula: '2 / ‖w‖', ex: 'w = (3, 4) → 0.4', tip: '(w, b) phải ở dạng chuẩn tắc; 1/‖w‖ mới là một bên', ref: '13' },
        { id: 'c06-3', name: 'Bài toán lề cứng', formula: 'min ½⟨w·w⟩ với y_{i}(⟨w·x_{i}⟩ + b) ≥ 1', tip: 'nhãn ±1', ref: '15' },
        { id: 'c06-4', star: true, name: 'Từ α ra w, b', formula: 'w = Σ α_{i}y_{i}x_{i}\nb = y_{k} − ⟨w·x_{k}⟩\nΣ α_{i}y_{i} = 0', ex: '(2,0)+, (0,0)−, α = 0.5 → w = (1, 0), b = −1', tip: 'k phải có 0 < α_{k} < C', ref: '20, 24, 35' },
        { id: 'c06-5', name: 'Đối ngẫu', formula: 'max Σα_{i} − ½ ΣΣ α_{i}α_{j}y_{i}y_{j}⟨x_{i}·x_{j}⟩\n0 ≤ α_{i} (lề mềm thêm ≤ C)', tip: 'chỉ dùng **tích vô hướng**', ref: '23, 34' },
        { id: 'c06-6', star: true, name: 'Lề mềm', formula: 'min ½⟨w·w⟩ + C Σξ_{i} với y_{i}f(x_{i}) ≥ 1 − ξ_{i}, ξ_{i} ≥ 0\nξ_{i} = max(0, 1 − y_{i}f(x_{i}))', ex: 'y·f = 0.3 → ξ = 0.7', tip: 'C lớn → lề hẹp, dễ khớp nhiễu', ref: '30' },
        { id: 'c06-7', name: 'Kernel', formula: 'đa thức (⟨x·z⟩ + θ)^{d}\nRBF e^{−‖x − z‖^{2} / (2σ)}', ex: 'x = (1, 2), z = (3, 1), θ = 1, d = 2 → 36', tip: 'slide viết **2σ**, tài liệu khác viết 2σ^{2}: theo đề', ref: '47' },
        { id: 'c06-8', name: 'Nhiều lớp', text: 'một-với-phần-còn-lại: K bộ; một-với-một: K(K − 1)/2 bộ', ex: 'K = 4 → 4 hoặc 6', tip: 'slide chỉ nêu tên, không ghi số bộ', ref: '48' }
      ] },
    { ch: 7, title: 'Đánh giá và lựa chọn mô hình',
      items: [
        { id: 'c07-1', name: 'Accuracy', text: 'số đoán đúng / tổng số', ex: '92 đúng trong 100 → 0.92', tip: 'đánh lừa khi lớp lệch', ref: '19' },
        { id: 'c07-2', star: true, name: 'Precision, recall', formula: 'P = TP / (TP + FP)\nR = TP / (TP + FN)', ex: 'TP = 30, FP = 10, FN = 20 → 0.75; 0.6', tip: 'P chia theo **cột** (đã đoán), R chia theo **hàng** (có thật)', ref: '21' },
        { id: 'c07-3', star: true, name: 'F_{1}', formula: '2PR / (P + R)', ex: '0.75 và 0.6 → 0.667', tip: 'nghiêng về số nhỏ hơn', ref: '23' },
        { id: 'c07-4', star: true, name: 'Micro, macro', text: 'micro: cộng TP, FP, FN rồi chia; macro: trung bình cộng P, R từng lớp', ex: 'lớp 90 mẫu đúng 90, lớp 10 mẫu đúng 2 → micro-R 0.92, macro-R 0.6', tip: 'mỗi mẫu một nhãn: micro-P = micro-R = accuracy', ref: '22' },
        { id: 'c07-5', name: 'MAE', formula: '(1 / |D_{test}|) · Σ |o(x) − y(x)|', ex: 'lỗi 1, −2, 3 → 2', tip: 'càng nhỏ càng tốt', ref: '19' },
        { id: 'c07-6', star: true, name: 'K-fold, LOO', text: 'K lượt, mỗi lượt học trên K − 1 phần; LOO: K = |D|', ex: '100 mẫu, 10-fold → học 90, kiểm 10', tip: 'thử s giá trị rồi học lại: s·K + 1 lần học', ref: '11, 12' },
        { id: 'c07-7', name: 'Bootstrap', formula: 'mẫu không được rút: (1 − 1/n)^{n} → 1/e ≈ 0.368', ex: 'n = 5 → 0.328', tip: 'khoảng 63.2% mẫu khác nhau vào tập học', ref: '13' },
        { id: 'c07-8', star: true, name: 'Ba tập', text: 'train để học, validation để **chọn**, test để **chấm** một lần', tip: 'không chọn siêu tham số bằng test', ref: '17' }
      ] },
    { ch: 8, title: 'Phân cụm',
      items: [
        { id: 'c08-1', star: true, name: 'Khoảng cách', formula: 'L1: Σ|x_{i} − z_{i}|\nL2: √Σ(x_{i} − z_{i})^{2}\nHamming: số chiều khác nhau', ex: '(0,0), (3,4) → 7; 5; 2', tip: 'định danh → Hamming', ref: '21' },
        { id: 'c08-2', star: true, name: 'K-means', text: 'gán vào tâm gần nhất → tâm = trung bình cụm → lặp tới khi tâm không đổi', ex: '{1, 2, 6, 7}, tâm 1 và 2 → tâm 1.5 và 6.5', tip: 'chỉ chắc tới cực tiểu địa phương; phụ thuộc khởi tạo', ref: '17' },
        { id: 'c08-3', star: true, name: 'SSE', formula: 'Σ_{i} Σ_{x∈C_{i}} d(x, cen_{i})^{2}', ex: 'cụm {1, 2} và {6, 7} → 1', tip: 'bình phương; k tăng thì SSE tối ưu không tăng', ref: '9' },
        { id: 'c08-4', star: true, name: 'Silhouette', formula: 's = (b − a) / max(a, b)', ex: 'a = 2, b = 5 → 0.6', tip: 'a chia |C| − 1; b lấy cụm khác **gần nhất**', ref: '9, 29' },
        { id: 'c08-5', name: 'K-means++', formula: 'chọn x làm tâm với xác suất D(x)^{2} / Σ D^{2}', ex: 'D = 1 và 3 → 0.1 và 0.9', tip: 'D tới tâm gần nhất, có **bình phương**', ref: '32' },
        { id: 'c08-6', name: 'Online K-means', formula: 'w ← w + γ(x − w)', ex: 'w = 2, x = 6, γ = 0.25 → 3', tip: 'chỉ tâm gần nhất dời', ref: '39' },
        { id: 'c08-7', star: true, name: 'Khoảng cách hai cụm', text: 'single: cặp gần nhất; complete: cặp xa nhất; average: trung bình mọi cặp; centroid: hai tâm; Ward: mức tăng SSE', ex: '{0, 1}, {4, 6} → single 3, complete 6, average 4.5', tip: 'luôn gộp cặp cụm có khoảng cách **nhỏ nhất**', ref: '46–48' }
      ] },
    { ch: 10, title: 'Mô hình xác suất',
      items: [
        { id: 'c10-1', name: 'Tích, tổng', formula: 'P(A, B) = P(A|B)P(B)\nP(A) = Σ_{b} P(A, B = b)', tip: 'sau dấu "|" là mẫu số', ref: '22' },
        { id: 'c10-2', star: true, name: 'Bayes', formula: 'P(θ|D) = P(D|θ)P(θ) / P(D)', ex: 'tiên nghiệm 0.25, likelihood 0.8 và 0.2 → 0.571', tip: 'hậu nghiệm ∝ likelihood × tiên nghiệm', ref: '23' },
        { id: 'c10-3', name: 'Độc lập khi biết C', formula: 'P(A, B|C) = P(A|C)P(B|C)', tip: 'không suy ra độc lập thường', ref: '20' },
        { id: 'c10-4', star: true, name: 'MLE, MAP', formula: 'MLE: argmax P(D|h)\nMAP: argmax P(D|h)P(h)', tip: 'tiên nghiệm đều → hai cách trùng nhau', ref: '35, 36' },
        { id: 'c10-5', name: 'Gauss', formula: '1/√(2πσ^{2}) · e^{−(x − μ)^{2} / (2σ^{2})}', ex: 'x = μ, σ = 1 → 0.399', tip: 'là mật độ, có thể > 1; tham số thứ hai là **phương sai**', ref: '28' },
        { id: 'c10-6', star: true, name: 'MLE của Gauss', formula: 'μ = (1/n)Σx_{i}\nσ^{2} = (1/n)Σ(x_{i} − μ)^{2}', ex: '{1, 2, 6} → 3; 4.67', tip: 'chia **n**, không phải n − 1', ref: '38' },
        { id: 'c10-7', star: true, name: 'Gaussian Naïve Bayes', formula: 'argmax_{c} ln φ_{c} + Σ_{j} [−(z_{j} − μ_{cj})^{2} / (2σ^{2}_{cj}) − ½ ln(2πσ^{2}_{cj})]', ex: 'φ đều, A: N(0, 1), B: N(4, 4), z = 1 → −2.112 và −3.430, chọn A', tip: 'không bỏ ln σ^{2}; slide viết Σ_{c} đầy đủ, "naïve" là Σ_{c} chéo', ref: '43' },
        { id: 'c10-8', star: true, name: 'Multinomial Naïve Bayes', formula: 'θ_{cj} = số lần từ j trong lớp c / tổng số từ lớp c\nargmax_{c} ln φ_{c} + Σ_{j} z_{j} ln θ_{cj}', ex: 'θ_{A} = (0.8, 0.2), θ_{B} = (0.5, 0.5), z = (2, 1) → 0.128 và 0.125, chọn A', tip: 'từ xuất hiện z_{j} lần thì nhân z_{j} lần', ref: '45, 46' }
      ] },
    { ch: 10.1, title: 'Thuật toán EM',
      items: [
        { id: 'c101-1', name: 'GMM', formula: 'p(x) = Σ_{k} φ_{k} N(x|μ_{k}, Σ_{k}), Σφ_{k} = 1', ex: 'φ = (0.4, 0.6), mật độ 0.10 và 0.25 → 0.19', tip: 'nhân φ trước khi cộng', ref: '6, 8' },
        { id: 'c101-2', star: true, name: 'Bước E', formula: 'T_{ki} = φ_{k} N(x_{i}|μ_{k}, Σ_{k}) / (tổng theo k)', ex: 'φ·N = 0.04 và 0.15 → (0.211, 0.789)', tip: 'tổng bằng 1 theo k, với **từng điểm**', ref: '10' },
        { id: 'c101-3', star: true, name: 'Bước M', formula: 'N_{k} = Σ_{i} T_{ki}\nφ_{k} = N_{k} / M\nμ_{k} = Σ_{i} T_{ki} x_{i} / N_{k}\nσ^{2}_{k} = Σ_{i} T_{ki} (x_{i} − μ_{k})^{2} / N_{k}', ex: 'x = 0, 4, 10; T = 1, 0.5, 0 → φ = 0.5, μ = 1.333, σ^{2} = 3.556', tip: 'dùng φ, μ **mới**', ref: '10' },
        { id: 'c101-4', name: 'Tính chất', text: 'log-likelihood không giảm; tới điểm dừng, thường là cực đại địa phương', tip: 'gán mềm, khác K-means gán cứng', ref: '17' }
      ] },
    { ch: 11, title: 'Khai phá dữ liệu',
      items: [
        { id: 'c11-1', star: true, name: 'KDD', text: 'chọn → tiền xử lý → biến đổi → **khai phá** → diễn giải', tip: 'khai phá chỉ là một bước', ref: '22' },
        { id: 'c11-2', name: 'Nhiệm vụ', text: 'dự đoán: phân lớp, hồi quy, ngoại lai; mô tả: phân cụm, tóm tắt, phụ thuộc, luật kết hợp', tip: 'xếp ngoại lai vào dự đoán là theo slide', ref: '14–19' },
        { id: 'c11-3', name: '4V', text: 'volume, variety, velocity, veracity', ref: '24–27' }
      ] },
    { ch: 12, title: 'Luật kết hợp, Apriori',
      items: [
        { id: 'c12-1', star: true, name: 'Support', formula: 'supp(X) = σ(X) / n', ex: '3 trong 5 giỏ → 0.6', tip: 'giỏ phải chứa **đủ** mọi mục; đạt khi ≥ ngưỡng', ref: '8' },
        { id: 'c12-2', star: true, name: 'Confidence', formula: 'conf(X→Y) = σ(X∪Y) / σ(X)', ex: 'σ(Milk, Bread) = 3, σ(Milk) = 4 → 0.75', tip: 'chia cho **vế trái**; không đối xứng', ref: '10' },
        { id: 'c12-3', star: true, name: 'Phản đơn điệu', formula: 'X ⊆ Y ⇒ supp(Y) ≤ supp(X)', tip: 'X không phổ biến → mọi tập cha không phổ biến', ref: '15, 16' },
        { id: 'c12-4', star: true, name: 'Apriori', text: 'L_{k} → **ghép** hai tập khác nhau một mục → **tỉa** nếu có tập con cỡ k ∉ L_{k} → **đếm** → L_{k+1}', tip: 'ghép từ L, không phải từ C', ref: '26–28' },
        { id: 'c12-5', name: 'Sinh luật', formula: 'tập k mục → 2^{k} − 2 luật; chỉ kiểm conf', ex: 'k = 3 → 6', tip: 'bớt mục ở vế trái thì conf không tăng (cùng một tập)', ref: '33, 34' },
        { id: 'c12-6', star: true, name: 'Interest (lift)', formula: 'conf(R) / P(Y)', ex: 'conf 0.5, P(Y) = 0.8 → 0.625', tip: '1: độc lập; > 1: hay đi cùng; < 1: ít đi cùng', ref: '21' },
        { id: 'c12-7', name: 'Độ đo khác', formula: 'conviction (1 − P(Y)) / (1 − conf)\nreliability conf − P(Y)\nCF (conf − P(Y)) / (1 − P(Y))', ex: 'conf 0.5, P(Y) = 0.8 → 0.4; −0.3; −1.5', tip: 'CF: slide in conf(X), đúng là conf(R)', ref: '21' }
      ] },
    { ch: 13, title: 'Chính quy hóa',
      more: ['**Cách khác:** dropout, batch normalization, tăng cường dữ liệu, dừng sớm (tr.15).'],
      items: [
        { id: 'c13-1', star: true, name: 'Bias–variance', formula: 'err = σ^{2} + Bias^{2} + Variance\nBias = y* − E[f̂]', ex: 'y* = 5, σ^{2} = 1, dự đoán 3, 4, 4, 5 → 1 + 1 + 0.5 = 2.5', tip: 'mô hình phức tạp hơn: bias có xu hướng giảm, variance tăng', ref: '6' },
        { id: 'c13-2', name: 'Nguyên lý', formula: 'min L(f, D) + λ·g(w)', tip: 'λ lớn: dễ underfitting; λ nhỏ: dễ overfitting', ref: '10' },
        { id: 'c13-3', name: 'Chuẩn', formula: '‖w‖_{0} = số phần tử khác 0\n‖w‖_{1} = Σ|w_{i}|\n‖w‖_{2}^{2} = Σw_{i}^{2}', ex: '(1, −2, 0, 2) → 3; 5; 9', tip: 'L1 cho nghiệm thưa; Ridge phạt **bình phương** chuẩn L2', ref: '11' },
        { id: 'c13-4', name: 'Góc nhìn MAP', formula: 'Gauss N(0, σ^{2}) → L2, λ = 1/σ^{2}\nLaplace(b) → L1, λ = 1/b với mục tiêu ½RSS', ex: 'σ = 0.5 → λ = 4', tip: 'mục tiêu viết RSS + λ‖w‖_{1} thì λ = 2/b', ref: '17, 18' },
        { id: 'c13-5', star: true, name: 'λ và C', text: 'Ridge: λ đứng cạnh phạt; SVM: C đứng cạnh lỗi', tip: 'λ tăng ngược chiều C tăng', ref: '12, 14' }
      ] },
    { ch: 13.1, title: 'Học kết hợp',
      items: [
        { id: 'c131-1', star: true, name: 'Bagging và boosting', text: 'bagging: song song, bootstrap, giảm variance; boosting: tuần tự, chú ý mẫu sai, giảm bias', tip: 'chiều hay bị đảo trong đề', ref: '20–21, 33–37' },
        { id: 'c131-2', star: true, name: 'Lỗi có trọng số', formula: 'ε = Σ D(i) trên các mẫu đoán sai', ex: '10 mẫu đều, sai 3 → 0.3', tip: 'cộng **trọng số**, không đếm mẫu', ref: '43' },
        { id: 'c131-3', star: true, name: 'Trọng số bộ học', formula: 'α = ½ ln((1 − ε) / ε)', ex: 'ε = 0.3 → 0.424', tip: 'ε = 0.5 → α = 0; dùng ln', ref: '43' },
        { id: 'c131-4', star: true, name: 'Cập nhật mẫu', formula: 'D ← D · e^{∓α} / Z\nđúng nhân e^{−α}, sai nhân e^{α}', ex: 'mẫu sai 0.167, mẫu đúng 0.071', tip: 'nhanh: sai → D/(2ε); đúng → D/(2(1 − ε)) (ngoài slide)', ref: '43' },
        { id: 'c131-5', name: 'Bộ cuối', formula: 'H(x) = sign(Σ α_{t} h_{t}(x))', ex: 'α = 0.42, 0.65, 0.92, phiếu +, +, − → 0.15, chọn +1', tip: 'cộng α, không đếm phiếu', ref: '43' }
      ] },
    { ch: 'knn', title: 'k-NN (k láng giềng gần nhất)',
      items: [
        { id: 'cknn-1', star: true, name: 'Dự đoán', text: 'tìm k điểm học gần nhất → phân lớp: nhãn đa số; hồi quy: trung bình', ex: '7 hàng xóm: 3 c_{1}, 4 c_{2} → c_{2}', tip: 'hai lớp thì chọn k lẻ để tránh hòa', ext: true },
        { id: 'cknn-2', star: true, name: 'Chọn k', text: 'k nhỏ: nhạy với nhiễu, variance cao; k lớn: bias cao, nghiêng về lớp đông', tip: 'chọn bằng kiểm tra chéo', ext: true },
        { id: 'cknn-3', star: true, name: 'Chi phí', text: 'học gần như không tốn; **dự đoán** tốn vì phải so với mọi mẫu', tip: '"học lười"', ext: true },
        { id: 'cknn-4', star: true, name: 'Khoảng cách', formula: 'số: Euclid, Manhattan\nđịnh danh: Hamming\nvăn bản: cosine ⟨x·z⟩ / (‖x‖‖z‖)', ex: '(1, 0), (1, 1) → cosine 0.707', tip: 'chuẩn hóa thang đo trước; cosine lớn là **gần**', ext: true },
        { id: 'cknn-5', name: 'Trọng số thuộc tính', formula: '√Σ w_{i}(x_{i} − z_{i})^{2}', ex: 'w = (1, 4), hiệu (3, 2) → 5', tip: 'nhân trọng số vào phép tính khoảng cách', ext: true }
      ] }
  ]
};
