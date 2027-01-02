# Cheatsheet công thức 14 bài: bản thiết kế

**Trạng thái: ĐÃ DUYỆT** · bản 1 · 02/01/2027 · duyệt cả bốn đề xuất ở mục 6 · đã đưa lên web: `web/data/cheatsheet.js`, `web/js/cheatsheet.js`.

Nguồn: thẻ kiến thức trong `web/data/chNN.js`, ảnh slide của các trang công thức chính, bảng quy ước [docs/06](../docs/06-quy-trinh-thiet-ke-bai-tap.md) mục 7, lỗi slide [docs/08](../docs/08-loi-slide.md), và 392 câu đề cũ trong `web/data/exams/`.

## 1. Mục đích và phạm vi
Một trang để **tra nhanh** khi làm bài và **đọc lại** sát ngày thi. Người dùng đã học thẻ kiến thức; cheatsheet không dạy lại từ đầu.

- **Có:** công thức, quy tắc tính, bảng so sánh ngắn, bẫy gây sai đáp án.
- **Không có:** giải thích dài, chứng minh, code thư viện. Mỗi bài có liên kết về thẻ kiến thức.
- **Giới hạn:** mỗi công thức có tối đa một ví dụ và một câu "Nhớ".

## 2. Cách hiển thị trên web (đề xuất)
| Phần | Đề xuất |
|---|---|
| Trang riêng | `#/cheatsheet`, mục menu **Công thức**. Xếp theo bài, có ô tìm kiếm và nút lọc "Chỉ công thức cần thuộc" |
| Khi luyện tập | nút **Công thức** mở bảng bên cạnh câu hỏi, mở sẵn đúng bài của câu đó; không làm mất đáp án đang chọn |
| Khi kiểm tra, thi thử | **ẩn** nút này để điểm phản ánh đúng sức mình |
| In | nút In / lưu PDF, khổ A4 dọc, hai cột, chữ đen trên nền trắng |
| Điện thoại | một cột; công thức dài cuộn ngang trong khung, trang không bị tràn |

Dữ liệu để ở một file mới `web/data/cheatsheet.js`. Mỗi mục có dạng:
```js
{ id: 'c04-2', ch: 4, star: true, name: 'Information gain',
  formula: 'Gain(S, A) = Entropy(S) − Σ_{v} (|S_{v}| / |S|) · Entropy(S_{v})',
  ex: '9+/5−, chia 6+/2− và 3+/3− → 0.048', tip: 'Nhân trọng số theo cỡ nhánh.', ref: 'tr.16' }
```
Mục nằm ngoài slide có thêm `ext: true` và hiện nhãn "ngoài slide".

## 3. Ký hiệu trong bản này
- **★** = cần thuộc; không có ★ = biết chỗ để tra. Dấu ★ là **đề xuất của Claude**: công thức là lõi của một dạng tính tay, hoặc ý hay gặp trong đề cũ. Có 51/91 mục được đánh dấu.
- **Trang** = số trang của file PDF, không phải số in ở góc slide (hai số lệch nhau ở vài trang của Bài 4).
- **(+)** = không có trong slide, hoặc slide không ghi công thức.
- log trong entropy là log₂; mọi chỗ khác ghi ln.

---

## 4. Nội dung

### Bài 1. Giới thiệu học máy
| ID | ★ | Tên | Nội dung | Nhớ | Trang |
|---|---|---|---|---|---|
| c01-1 | | Máy "học" | bộ ba (T, P, E): hiệu năng P ở nhiệm vụ T tăng nhờ kinh nghiệm E | T làm gì, P đo thế nào, E học từ đâu | 22–23 |
| c01-2 | ★ | Loại bài toán | y rời rạc → phân lớp; y là số thực → hồi quy; y là tập nhãn → đa nhãn; không có y → không giám sát | nhãn viết bằng số (mã quận) vẫn là phân lớp | 27–30 |
| c01-3 | ★ | Overfitting | có g khác: h hơn g trên tập học nhưng kém g trên dữ liệu mới | lỗi cao ở cả hai nơi là underfitting | 38 |
| c01-4 | | No-free-lunch | không thuật toán nào thắng trên mọi miền bài toán | trên một bài cụ thể vẫn có thuật toán tốt hơn | 35 |

### Bài 2. Thu thập và tiền xử lý
| ID | ★ | Tên | Công thức | Ví dụ | Nhớ | Trang |
|---|---|---|---|---|---|---|
| c02-1 | ★ | Min-max (+) | `x' = (x − min) / (max − min)` | 2, 4, 9: giá trị 4 → 0.286 | min, max lấy từ **tập học**; dữ liệu mới có thể ra ngoài [0, 1] | 25 |
| c02-2 | ★ | Z-score | `x' = (x − x̄) / s` | x = 8, x̄ = 5, s = 2 → 1.5 | bảng số trên slide khớp với s chia n − 1 | 25 |
| c02-3 | | Điền giá trị thiếu | trung bình chung, hoặc trung bình của mẫu **cùng lớp** | 4, 6, ? (lớp X); 10, 14 (lớp Y) → 8.5 hoặc 5 | chia cho số ô biết được; cách cùng lớp cần biết nhãn | 20 |
| c02-4 | | One-hot | k giá trị → k cột 0/1, đúng một cột bằng 1 | 3 màu → 3 cột | hai giá trị khác nhau luôn cách √2 | 25 |
| c02-5 | | tf-idf (+) | `tf(t, d) · log₂(N / df(t))` | tf = 3, N = 8, df = 2 → 6 | df đếm **số văn bản**; từ có ở mọi văn bản → 0 | 29 |

### Bài 3. Hồi quy tuyến tính
| ID | ★ | Tên | Công thức | Ví dụ | Nhớ | Trang |
|---|---|---|---|---|---|---|
| c03-1 | | Mô hình | `f(x) = w₀ + w₁x₁ + … + wₙxₙ` | | tuyến tính theo **w** | 5 |
| c03-2 | ★ | RSS, lỗi thực nghiệm | `RSS = Σᵢ (yᵢ − f(xᵢ))²` ; `L = RSS / M` | phần dư 1, −2, 1 → RSS = 6, L = 2 | RSS không chia M | 11 |
| c03-3 | ★ | OLS | `w* = (AᵀA)⁻¹ Aᵀy` | | A có cột 1 đầu tiên; cần AᵀA khả nghịch | 13 |
| c03-4 | | OLS một biến (+) | `D = M·Σx² − (Σx)²` ; `w₁ = (M·Σxy − Σx·Σy) / D` ; `w₀ = ȳ − w₁·x̄` | (0,1), (1,1), (2,4) → w₀ = 0.5, w₁ = 1.5 | kiểm: tổng phần dư bằng 0 | suy từ 13 |
| c03-5 | ★ | Ridge | `min RSS + λ‖w‖₂²` ; `w* = (AᵀA + λI)⁻¹ Aᵀy` | (0,1), (1,1), (2,4), λ = 1 → w₀ = 0.6, w₁ = 1.2 | **cộng** λ; công thức slide phạt cả w₀ | 16, 18 |
| c03-6 | | Ridge không phạt w₀ (+) | `w₁ = Sxy / (Sxx + λ)` ; `w₀ = ȳ − w₁·x̄` ; Sxx, Sxy tính quanh trung bình | (0,1), (1,1), (2,4), λ = 1 → w₁ = 1, w₀ = 1 | xem đề có phạt w₀ không | ý ở 19 |
| c03-7 | ★ | LASSO | `min RSS + λ‖w‖₁` | | hệ số có thể **đúng bằng 0**; không có công thức nghiệm gọn | 22 |
| c03-8 | | Chiều của λ | λ tăng: RSS tập học không giảm, khoản phạt không tăng; λ → 0: về OLS nếu OLS có nghiệm duy nhất | | chọn λ bằng validation | 18, 21 |

**AᵀA không khả nghịch** khi các cột phụ thuộc tuyến tính, hoặc M < n + 1. Khi đó có vô số nghiệm RSS nhỏ nhất.

### Bài 4. Cây quyết định, rừng ngẫu nhiên
| ID | ★ | Tên | Công thức | Ví dụ | Nhớ | Trang |
|---|---|---|---|---|---|---|
| c04-1 | ★ | Entropy | `−Σᵢ pᵢ · log₂ pᵢ` , 0·log₂0 = 0 | 9+/5− → 0.940 | thuần: 0; c lớp đều nhau: log₂ c | 14 |
| c04-2 | ★ | Information gain | `Entropy(S) − Σᵥ (\|Sᵥ\| / \|S\|) · Entropy(Sᵥ)` | 9+/5− chia 6+/2− và 3+/3− → 0.048 | chọn gain **lớn nhất**; nhân trọng số nhánh | 16 |
| c04-3 | ★ | Gain ratio | `Gain / SplitInfo` ; `SplitInfo = −Σᵥ (\|Sᵥ\| / \|S\|) · log₂(\|Sᵥ\| / \|S\|)` | 8 nhánh 1 mẫu: SplitInfo = 3 | dùng cho thuộc tính **nhiều giá trị**; SplitInfo không nhìn nhãn | 28 |
| c04-4 | ★ | Khi nào tạo lá | thuần → lớp đó; hết thuộc tính → đa số tại nút; nhánh rỗng → đa số của nút **đang chia** | | gain tính lại ở mỗi nút; ID3 không quay lui | 12 |
| c04-5 | | Rừng ngẫu nhiên | bootstrap mẫu + rút tập con thuộc tính **tại mỗi nút** + lấy trung bình hoặc bỏ phiếu | 5 cây đoán 2, 4, 3, 5, 6 → 4 | cây không tỉa | 32 |

**Entropy hay gặp (2 lớp):** 1:1 → 1 · 2:3 → 0.971 · 1:2 → 0.918 · 1:3 → 0.811 · 1:4 → 0.722.

### Bài 5. Mạng nơ-ron
| ID | ★ | Tên | Công thức | Ví dụ | Nhớ | Trang |
|---|---|---|---|---|---|---|
| c05-1 | | Nơ-ron | `Net = w₀ + Σ wᵢxᵢ` ; `Out = f(Net)` | w = (0.5, 0.75, −1), x = (2, 1) → Net = 1 | đừng quên w₀ | 8 |
| c05-2 | ★ | Sigmoid | `1 / (1 + e^(−α(Net + θ)))` ; với α = 1, θ = 0: `f′ = Out(1 − Out)` | Net = 0 → 0.5, f′ = 0.25 | \|Net\| lớn: bão hòa, f′ ≈ 0 | 11 |
| c05-3 | | Tanh của slide | `2 / (1 + e^(−α(Net + θ))) − 1` ; với α = 1, θ = 0: `f′ = (1 − Out²) / 2` | Net = 2 → 0.762 | bằng tanh(Net/2) trên máy tính, không phải tanh(Net) | 12 |
| c05-4 | | ReLU | `max(0, Net)` ; f′ = 1 nếu Net > 0, 0 nếu Net < 0 | Net = −3 → 0 | không khả vi tại 0 | 13 |
| c05-5 | | Đếm trọng số | giữa hai tầng: `(số vào + 1) · số nơ-ron tầng sau` | mạng 3-4-2 → 26 | +1 là bias | suy từ 14 |
| c05-6 | ★ | Perceptron | `Out = 1 nếu Net > 0, ngược lại −1` ; khi sai: `Δw = η(d − Out)x` | w = (0,1,1), x = (1,1), d = −1, η = 0.5 → w = (−1, 0, 0) | d − Out = ±2; chỉ hội tụ khi tách được tuyến tính | 20, 22 |
| c05-7 | | Hàm lỗi, gradient | `Eₓ = ½ Σᵢ (dᵢ − Outᵢ)²` ; `Δw = −η · ∂E/∂w` | E = (w − 1)², w = 0, η = 0.25 → 0.5 | đi **ngược** gradient | 24, 25 |
| c05-8 | ★ | Backprop | ra: `δᵢ = (dᵢ − Outᵢ) f′(Netᵢ)` ; ẩn: `δ_q = f′(Net_q) Σᵢ wᵢ_q δᵢ` ; cập nhật: `w ← w + η · δ(nút nhận) · đầu vào` | x = 1, w₁ = 2, w₂ = 3, d = 8, η = 0.1, ẩn ReLU, ra tuyến tính, không bias → w₂ = 3.4, w₁ = 2.6 | tính **mọi δ** bằng trọng số cũ rồi mới cập nhật | 35, 37 |
| c05-9 | | Momentum | `Δw⁽ᵗ⁾ = −η∇E⁽ᵗ⁾ + α·Δw⁽ᵗ⁻¹⁾` | η = 0.1, α = 0.5, gradient 4 rồi 4 → −0.4, −0.6 | α này khác α độ dốc | 63 |

### Bài 6. SVM
| ID | ★ | Tên | Công thức | Ví dụ | Nhớ | Trang |
|---|---|---|---|---|---|---|
| c06-1 | | Khoảng cách tới siêu phẳng | `\|⟨w·x⟩ + b\| / ‖w‖` | w = (3, 4), b = −10, x = (4, 2) → 2 | phải chia ‖w‖ | 12 |
| c06-2 | ★ | Lề | `2 / ‖w‖` | w = (3, 4) → 0.4 | (w, b) phải ở dạng chuẩn tắc; 1/‖w‖ mới là một bên | 13 |
| c06-3 | | Bài toán lề cứng | `min ½⟨w·w⟩` với `yᵢ(⟨w·xᵢ⟩ + b) ≥ 1` | | nhãn ±1 | 15 |
| c06-4 | ★ | Từ α ra w, b | `w = Σ αᵢyᵢxᵢ` ; `b = y_k − ⟨w·x_k⟩` ; `Σ αᵢyᵢ = 0` | (2,0)+, (0,0)−, α = 0.5 → w = (1, 0), b = −1 | k phải có 0 < α_k < C | 20, 24, 35 |
| c06-5 | | Đối ngẫu | `max Σαᵢ − ½ ΣΣ αᵢαⱼyᵢyⱼ⟨xᵢ·xⱼ⟩` ; 0 ≤ αᵢ (lề mềm thêm ≤ C) | | chỉ dùng **tích vô hướng** | 23, 34 |
| c06-6 | ★ | Lề mềm | `min ½⟨w·w⟩ + C Σξᵢ` với `yᵢf(xᵢ) ≥ 1 − ξᵢ, ξᵢ ≥ 0` ; `ξᵢ = max(0, 1 − yᵢf(xᵢ))` | y·f = 0.3 → ξ = 0.7 | C lớn → lề hẹp, dễ khớp nhiễu | 30 |
| c06-7 | | Kernel | đa thức `(⟨x·z⟩ + θ)^d` ; RBF `e^(−‖x − z‖² / (2σ))` | x = (1, 2), z = (3, 1), θ = 1, d = 2 → 36 | slide viết **2σ**, tài liệu khác viết 2σ²: theo đề | 47 |
| c06-8 | | Nhiều lớp | một-với-phần-còn-lại: K bộ; một-với-một: K(K − 1)/2 bộ | K = 4 → 4 hoặc 6 | slide chỉ nêu tên, số bộ là (+) | 48 |

**Đọc α (lề mềm):** α = 0 → y·f ≥ 1, không ảnh hưởng · 0 < α < C → đúng trên lề · α = C → y·f ≤ 1, trong lề hoặc sai phía.

### Bài 7. Đánh giá và lựa chọn mô hình
| ID | ★ | Tên | Công thức | Ví dụ | Nhớ | Trang |
|---|---|---|---|---|---|---|
| c07-1 | | Accuracy | số đoán đúng / tổng số | 92 đúng trong 100 → 0.92 | đánh lừa khi lớp lệch | 19 |
| c07-2 | ★ | Precision, recall | `P = TP / (TP + FP)` ; `R = TP / (TP + FN)` | TP = 30, FP = 10, FN = 20 → 0.75; 0.6 | P chia theo **cột** (đã đoán), R chia theo **hàng** (có thật) | 21 |
| c07-3 | ★ | F₁ | `2PR / (P + R)` | 0.75 và 0.6 → 0.667 | nghiêng về số nhỏ hơn | 23 |
| c07-4 | ★ | Micro, macro | micro: cộng TP, FP, FN rồi chia; macro: trung bình cộng P, R từng lớp | lớp 90 mẫu đúng 90, lớp 10 mẫu đúng 2 → micro-R 0.92, macro-R 0.6 | mỗi mẫu một nhãn: micro-P = micro-R = accuracy | 22 |
| c07-5 | | MAE | `(1 / \|D_test\|) · Σ \|o(x) − y(x)\|` | lỗi 1, −2, 3 → 2 | càng nhỏ càng tốt | 19 |
| c07-6 | ★ | K-fold, LOO | K lượt, mỗi lượt học trên K − 1 phần; LOO: K = \|D\| | 100 mẫu, 10-fold → học 90, kiểm 10 | thử s giá trị rồi học lại: s·K + 1 lần học | 11, 12 |
| c07-7 | | Bootstrap | mẫu không được rút: `(1 − 1/n)ⁿ → 1/e ≈ 0.368` | n = 5 → 0.328 | khoảng 63.2% mẫu khác nhau vào tập học | 13 |
| c07-8 | ★ | Ba tập | train để học, validation để **chọn**, test để **chấm** một lần | | không chọn siêu tham số bằng test | 17 |

### Bài 8-9. Phân cụm
| ID | ★ | Tên | Công thức | Ví dụ | Nhớ | Trang |
|---|---|---|---|---|---|---|
| c08-1 | ★ | Khoảng cách | L1: `Σ\|xᵢ − zᵢ\|` ; L2: `√Σ(xᵢ − zᵢ)²` ; Hamming: số chiều khác nhau | (0,0), (3,4) → 7; 5; 2 | định danh → Hamming | 21 |
| c08-2 | ★ | K-means | gán vào tâm gần nhất → tâm = trung bình cụm → lặp tới khi tâm không đổi | {1, 2, 6, 7}, tâm 1 và 2 → tâm 1.5 và 6.5 | chỉ chắc tới cực tiểu địa phương; phụ thuộc khởi tạo | 17 |
| c08-3 | ★ | SSE | `Σᵢ Σ_{x∈Cᵢ} d(x, cenᵢ)²` | cụm {1, 2} và {6, 7} → 1 | bình phương; k tăng thì SSE tối ưu không tăng | 9 |
| c08-4 | ★ | Silhouette | `s = (b − a) / max(a, b)` | a = 2, b = 5 → 0.6 | a chia \|C\| − 1; b lấy cụm khác **gần nhất** | 9, 29 |
| c08-5 | | K-means++ | chọn x làm tâm với xác suất `D(x)² / Σ D²` | D = 1 và 3 → 0.1 và 0.9 | D tới tâm gần nhất, có **bình phương** | 32 |
| c08-6 | | Online K-means | `w ← w + γ(x − w)` | w = 2, x = 6, γ = 0.25 → 3 | chỉ tâm gần nhất dời | 39 |
| c08-7 | ★ | Khoảng cách hai cụm | single: cặp gần nhất; complete: cặp xa nhất; average: trung bình mọi cặp; centroid: hai tâm; Ward: mức tăng SSE | {0, 1}, {4, 6} → single 3, complete 6, average 4.5 | luôn gộp cặp cụm có khoảng cách **nhỏ nhất** | 46–48 |

### Bài 10. Mô hình xác suất
| ID | ★ | Tên | Công thức | Ví dụ | Nhớ | Trang |
|---|---|---|---|---|---|---|
| c10-1 | | Tích, tổng | `P(A, B) = P(A\|B)P(B)` ; `P(A) = Σ_b P(A, B = b)` | | sau dấu "\|" là mẫu số | 22 |
| c10-2 | ★ | Bayes | `P(θ\|D) = P(D\|θ)P(θ) / P(D)` | tiên nghiệm 0.25, likelihood 0.8 và 0.2 → 0.571 | hậu nghiệm ∝ likelihood × tiên nghiệm | 23 |
| c10-3 | | Độc lập khi biết C | `P(A, B\|C) = P(A\|C)P(B\|C)` | | không suy ra độc lập thường | 20 |
| c10-4 | ★ | MLE, MAP | MLE: `argmax P(D\|h)` ; MAP: `argmax P(D\|h)P(h)` | | tiên nghiệm đều → hai cách trùng nhau | 35, 36 |
| c10-5 | | Gauss | `1/√(2πσ²) · e^(−(x − μ)² / (2σ²))` | x = μ, σ = 1 → 0.399 | là mật độ, có thể > 1; tham số thứ hai là **phương sai** | 28 |
| c10-6 | ★ | MLE của Gauss | `μ = (1/n)Σxᵢ` ; `σ² = (1/n)Σ(xᵢ − μ)²` | {1, 2, 6} → 3; 4.67 | chia **n**, không phải n − 1 | 38 |
| c10-7 | ★ | Gaussian Naïve Bayes | `argmax_c ln φ_c + Σⱼ [−(zⱼ − μ_cj)² / (2σ²_cj) − ½ ln(2πσ²_cj)]` | φ đều, A: N(0, 1), B: N(4, 4), z = 1 → −2.112 và −3.430, chọn A | không bỏ ln σ²; slide viết Σ_c đầy đủ, "naïve" là Σ_c chéo | 43 |
| c10-8 | ★ | Multinomial Naïve Bayes | `θ_cj = số lần từ j trong lớp c / tổng số từ lớp c` ; `argmax_c ln φ_c + Σⱼ zⱼ ln θ_cj` | θ_A = (0.8, 0.2), θ_B = (0.5, 0.5), z = (2, 1) → 0.128 và 0.125, chọn A | từ xuất hiện zⱼ lần thì nhân zⱼ lần | 45, 46 |

Slide để phần học của c10-8 làm bài tập; công thức θ_cj là kết quả MLE (+).

### Bài 10.1. Thuật toán EM
| ID | ★ | Tên | Công thức | Ví dụ | Nhớ | Trang |
|---|---|---|---|---|---|---|
| c101-1 | | GMM | `p(x) = Σ_k φ_k N(x\|μ_k, Σ_k)` , Σφ_k = 1 | φ = (0.4, 0.6), mật độ 0.10 và 0.25 → 0.19 | nhân φ trước khi cộng | 6, 8 |
| c101-2 | ★ | Bước E | `T_ki = φ_k N(xᵢ\|μ_k, Σ_k) / (tổng theo k)` | φ·N = 0.04 và 0.15 → (0.211, 0.789) | tổng bằng 1 theo k, với **từng điểm** | 10 |
| c101-3 | ★ | Bước M | `N_k = Σᵢ T_ki` ; `φ_k = N_k / M` ; `μ_k = Σᵢ T_ki xᵢ / N_k` ; `σ²_k = Σᵢ T_ki (xᵢ − μ_k)² / N_k` | x = 0, 4, 10; T = 1, 0.5, 0 → φ = 0.5, μ = 1.333, σ² = 3.556 | dùng φ, μ **mới** | 10 |
| c101-4 | | Tính chất | log-likelihood không giảm; tới điểm dừng, thường là cực đại địa phương | | gán mềm, khác K-means gán cứng | 17 |

### Bài 11. Khai phá dữ liệu
| ID | ★ | Tên | Nội dung | Nhớ | Trang |
|---|---|---|---|---|---|
| c11-1 | ★ | KDD | chọn → tiền xử lý → biến đổi → **khai phá** → diễn giải | khai phá chỉ là một bước | 22 |
| c11-2 | | Nhiệm vụ | dự đoán: phân lớp, hồi quy, ngoại lai; mô tả: phân cụm, tóm tắt, phụ thuộc, luật kết hợp | xếp ngoại lai vào dự đoán là theo slide | 14–19 |
| c11-3 | | 4V | volume, variety, velocity, veracity | | 24–27 |

### Bài 12. Luật kết hợp, Apriori
| ID | ★ | Tên | Công thức | Ví dụ | Nhớ | Trang |
|---|---|---|---|---|---|---|
| c12-1 | ★ | Support | `supp(X) = σ(X) / n` | 3 trong 5 giỏ → 0.6 | giỏ phải chứa **đủ** mọi mục; đạt khi ≥ ngưỡng | 8 |
| c12-2 | ★ | Confidence | `conf(X→Y) = σ(X∪Y) / σ(X)` | σ(Milk, Bread) = 3, σ(Milk) = 4 → 0.75 | chia cho **vế trái**; không đối xứng | 10 |
| c12-3 | ★ | Phản đơn điệu | `X ⊆ Y ⇒ supp(Y) ≤ supp(X)` | | X không phổ biến → mọi tập cha không phổ biến | 15, 16 |
| c12-4 | ★ | Apriori | L_k → **ghép** hai tập khác nhau một mục → **tỉa** nếu có tập con cỡ k ∉ L_k → **đếm** → L_(k+1) | | ghép từ L, không phải từ C | 26–28 |
| c12-5 | | Sinh luật | tập k mục → `2ᵏ − 2` luật; chỉ kiểm conf | k = 3 → 6 | bớt mục ở vế trái thì conf không tăng (cùng một tập) | 33, 34 |
| c12-6 | ★ | Interest (lift) | `conf(R) / P(Y)` | conf 0.5, P(Y) = 0.8 → 0.625 | 1: độc lập; > 1: hay đi cùng; < 1: ít đi cùng | 21 |
| c12-7 | | Độ đo khác | conviction `(1 − P(Y)) / (1 − conf)` ; reliability `conf − P(Y)` ; CF `(conf − P(Y)) / (1 − P(Y))` | conf 0.5, P(Y) = 0.8 → 0.4; −0.3; −1.5 | CF: slide in conf(X), đúng là conf(R) | 21 |

### Bài 13. Chính quy hóa
| ID | ★ | Tên | Công thức | Ví dụ | Nhớ | Trang |
|---|---|---|---|---|---|---|
| c13-1 | ★ | Bias–variance | `err = σ² + Bias² + Variance` ; `Bias = y* − E[f̂]` | y* = 5, σ² = 1, dự đoán 3, 4, 4, 5 → 1 + 1 + 0.5 = 2.5 | mô hình phức tạp hơn: bias có xu hướng giảm, variance tăng | 6 |
| c13-2 | | Nguyên lý | `min L(f, D) + λ·g(w)` | | λ lớn: dễ underfitting; λ nhỏ: dễ overfitting | 10 |
| c13-3 | | Chuẩn | `‖w‖₀` = số phần tử khác 0 ; `‖w‖₁ = Σ\|wᵢ\|` ; `‖w‖₂² = Σwᵢ²` | (1, −2, 0, 2) → 3; 5; 9 | L1 cho nghiệm thưa; Ridge phạt **bình phương** chuẩn L2 | 11 |
| c13-4 | | Góc nhìn MAP | Gauss N(0, σ²) → L2, `λ = 1/σ²` ; Laplace(b) → L1, `λ = 1/b` với mục tiêu ½RSS | σ = 0.5 → λ = 4 | mục tiêu viết RSS + λ‖w‖₁ thì λ = 2/b | 17, 18 |
| c13-5 | ★ | λ và C | Ridge: λ đứng cạnh phạt; SVM: C đứng cạnh lỗi | | λ tăng ngược chiều C tăng | 12, 14 |

**Cách khác:** dropout, batch normalization, tăng cường dữ liệu, dừng sớm (tr.15).

### Bài 13.1. Học kết hợp
| ID | ★ | Tên | Công thức | Ví dụ | Nhớ | Trang |
|---|---|---|---|---|---|---|
| c131-1 | ★ | Bagging và boosting | bagging: song song, bootstrap, giảm variance; boosting: tuần tự, chú ý mẫu sai, giảm bias | | chiều hay bị đảo trong đề | 20–21, 33–37 |
| c131-2 | ★ | Lỗi có trọng số | `ε = Σ D(i)` trên các mẫu đoán sai | 10 mẫu đều, sai 3 → 0.3 | cộng **trọng số**, không đếm mẫu | 43 |
| c131-3 | ★ | Trọng số bộ học | `α = ½ ln((1 − ε) / ε)` | ε = 0.3 → 0.424 | ε = 0.5 → α = 0; dùng ln | 43 |
| c131-4 | ★ | Cập nhật mẫu | `D ← D · e^(∓α) / Z` : đúng nhân e^(−α), sai nhân e^(α) | mẫu sai 0.167, mẫu đúng 0.071 | nhanh: sai → D/(2ε); đúng → D/(2(1 − ε)) (+) | 43 |
| c131-5 | | Bộ cuối | `H(x) = sign(Σ α_t h_t(x))` | α = 0.42, 0.65, 0.92, phiếu +, +, − → 0.15, chọn +1 | cộng α, không đếm phiếu | 43 |

### Bổ sung: k-NN (ngoài slide, có trong đề cũ)
Slide không có phần dạy k-NN, chỉ nhắc tên (Bài 6 tr.51, Bài 13.1 tr.17). Nhưng **36/392 câu đề cũ**, nằm trong 8/9 bộ, có nhắc tới nó (gồm cả câu chỉ có ở phương án; nhiều câu lặp giữa các bộ).

| ID | ★ | Tên | Nội dung | Ví dụ | Nhớ |
|---|---|---|---|---|---|
| cknn-1 | ★ | Dự đoán (+) | tìm k điểm học gần nhất → phân lớp: nhãn đa số; hồi quy: trung bình | 7 hàng xóm: 3 c₁, 4 c₂ → c₂ | hai lớp thì chọn k lẻ để tránh hòa |
| cknn-2 | ★ | Chọn k (+) | k nhỏ: nhạy với nhiễu, variance cao; k lớn: bias cao, nghiêng về lớp đông | | chọn bằng kiểm tra chéo |
| cknn-3 | ★ | Chi phí (+) | học gần như không tốn; **dự đoán** tốn vì phải so với mọi mẫu | | "học lười" |
| cknn-4 | ★ | Khoảng cách (+) | số: Euclid, Manhattan; định danh: Hamming; văn bản: cosine `⟨x·z⟩ / (‖x‖‖z‖)` | (1, 0), (1, 1) → cosine 0.707 | chuẩn hóa thang đo trước; cosine lớn là **gần** |
| cknn-5 | | Trọng số thuộc tính (+) | `√Σ wᵢ(xᵢ − zᵢ)²` | w = (1, 4), hiệu (3, 2) → 5 | nhân trọng số vào phép tính khoảng cách |

---

## 5. Các cặp hay lẫn (hộp ở đầu trang)
| Cặp | Phân biệt |
|---|---|
| Ridge / LASSO | co về gần 0 / có thể đúng bằng 0 |
| λ / C | λ lớn → mô hình đơn giản; C lớn → khớp dữ liệu chặt hơn |
| Precision / recall | chia theo số đã đoán / chia theo số có thật |
| MLE / MAP | chỉ likelihood / thêm tiên nghiệm |
| K-means / EM | gán cứng / gán mềm |
| Bagging / boosting | song song, giảm variance / tuần tự, giảm bias |
| K-means / k-NN | không giám sát, k là số cụm / có giám sát, k là số hàng xóm |
| Support / confidence | chia cho n / chia cho σ(vế trái) |
| log₂ / ln | entropy, tf-idf / likelihood, AdaBoost |
| Chia n / n − 1 | MLE của Gauss / phương sai mẫu |

## 6. Cần bạn quyết định
| # | Câu hỏi | Claude đề xuất | Vì sao |
|---|---|---|---|
| 1 | Có đưa k-NN vào không? | **Có**, gắn nhãn "ngoài slide" | 36/392 câu đề cũ nhắc tới |
| 2 | Có hiện cheatsheet khi làm kiểm tra, thi thử không? | **Không**, chỉ khi luyện tập | giữ điểm thi thử đúng thực lực; nếu phòng thi cho mang tài liệu thì nên đổi |
| 3 | Dấu ★ đã hợp lý chưa? | giữ như bảng | bạn sửa được từng dòng |
| 4 | Có giữ cột Ví dụ trên bản in không? | **Có** | ví dụ giúp kiểm tra mình nhớ đúng công thức |

## 7. Việc sẽ làm sau khi duyệt
1. Viết `web/data/cheatsheet.js` từ mục 4 và 5.
2. Thêm trang, mục menu, ô tìm kiếm, bộ lọc ★, kiểu in; thêm bảng công thức khi luyện tập.
3. Viết `web/tools/check-cheatsheet.js`: tính lại mọi ví dụ, kiểm ID không trùng, mỗi mục có `ref` hoặc `ext`.
4. Chạy bộ kiểm tra chung, mở web trên máy tính và điện thoại, xem thử bản in.

## 8. Kiểm đáp án và rà soát
- **Ví dụ số:** script nháp tính lại mọi ví dụ, 106 phép kiểm, không lệch. Backprop và đạo hàm tanh được đối chiếu thêm bằng đạo hàm số; câu k-NN dựng lại từ dữ liệu của e03-q17.
- **Cấu trúc:** 91 mục, ID không trùng, số cột của mọi bảng đều khớp.
- **Trang dẫn:** đã xem ảnh slide của phần lớn công thức chính; các trang chỉ có chữ thì đối chiếu bằng chữ trích ra.
- **Lỗi slide:** các chỗ liên quan (Bài 6 tr.36 và 47, Bài 10 tr.39–43, Bài 12 tr.21 và 28, Bài 13 tr.13) đã viết theo bản đúng trong docs/08. Không tìm thấy lỗi slide mới.
- **Trên web:** `web/tools/check-cheatsheet.js` tính lại ví dụ từ dữ liệu; đã xem trên máy tính, điện thoại và bản in (5 trang A4).
- Không chạy `assessment-validity-checker`: bản này không có câu hỏi để chấm điểm.

| Mức | Chỗ | Lỗi | Cách sửa | Trạng thái |
|---|---|---|---|---|
| Vừa | dấu ★ | bản nháp đánh dấu 75/91 mục, gần như mục nào cũng "cần thuộc" | giữ lại 51 mục | đã sửa |
