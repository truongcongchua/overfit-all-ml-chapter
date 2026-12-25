# 08. Lỗi và chỗ mơ hồ trong slide

Ghi khi đọc toàn bộ slide ngày 25/12/2026. Cột "Căn cứ": **script** = có phép kiểm trong [check-slides.js](../web/tools/check-slides.js); **chạy thử** = chạy trên scikit-learn 1.7.2; **đọc** = đối chiếu với định nghĩa, chưa có script. Đây là nhận xét của Claude; nếu giảng viên đã giải thích khác thì theo giảng viên và sửa bảng.

## 1. Sai số liệu hoặc công thức
| Bài, trang | Trên slide | Đúng ra | Căn cứ |
|---|---|---|---|
| 10 tr.38 | σ² ≈ 0.0015 | ≈ 0.0029 (chia n); ≈ 0.0032 nếu chia n−1. μ = 1.683 đúng | script |
| 10 tr.28, 29, 37 | đường cong Gauss của dữ liệu chiều cao có đỉnh ≈ 10.3 | ≈ 7.38; hình vẽ với phương sai bằng một nửa giá trị MLE | script (đỉnh trên hình đọc bằng mắt) |
| 10 tr.30 | đồ thị GMM có đỉnh ≈ 87 | không phải mật độ đã chuẩn hóa; với dữ liệu này đỉnh chỉ cỡ dưới 10 | script |
| 10 tr.39, 42 | gọi là Naïve Bayes nhưng dùng Σ_c đầy đủ | giả định "naïve" (tr.46) đòi Σ_c chéo | đọc |
| 10 tr.40 | argmax P(y₁…y_M \| D, θ) | biểu thức ngay dưới là log của phân bố **đồng thời** P(x, y \| θ); không có tiên nghiệm trên θ nên phần học là MLE | đọc |
| 12 tr.20 | "Milk is in 2% of trans" | 30/1000 = 3% (dòng dưới cùng slide cũng ghi 3%) | script |
| 12 tr.21 | CF(R) = (conf(X) − P[Y]) / (1 − P[Y]) | conf(**R**), vì confidence là của luật. Với conf(R) < P[Y], một số tài liệu dùng công thức khác | đọc |
| 12 tr.17 | sinh luật từ tập phổ biến: cần kiểm **supp** ≥ minSupp | support đã chắc chắn đạt; cần kiểm **confidence** ≥ minConf (tr.18 làm đúng) | đọc |
| 12 tr.28 | C₂ ghép từ cᵢ, cⱼ ∈ **C₁** | ghép từ **L₁** (chú thích và tr.30 đều nói mục phổ biến). Dùng C₁ sinh thừa ứng viên | script |
| 12 tr.18 | A ⊆ A′ thì conf(A → I\A) **≥** conf(A → I\A′) | chiều ngược lại: conf(A → I\A) **≤** conf(A′ → I\A′), vì σ(A) ≥ σ(A′). Ví dụ ABC→D ≥ AB→CD ngay dưới thì đúng | script (`check-ch12.js`) |
| 12 tr.39 | From "whole milk", To "beef", confidence 0.405 | là của beef → whole milk; chiều in trên slide chỉ 0.021/0.256 = 0.083 (tr.42). Lấy vế từ `frozenset` không có thứ tự | script (`check-ch12.js`, q30) |
| 12 tr.28 | dòng tỉa ghi Cₖ₊₁.remove(**C**) | xóa ứng viên C ∪ {cᵢ} chứa tập con C không phổ biến | đọc |
| 12 tr.27 | c **∈** basket | c **⊆** basket | đọc |
| 6 tr.12 | ‖w‖ = √(w₁² + w₁² + … + w₁²) | √(w₁² + w₂² + … + wₙ²) | đọc |
| 6 tr.47 | tanh(β⟨x·z⟩ − λ) = 1/(1 + e^…) | hai hàm khác nhau: tanh ∈ (−1, 1), logistic ∈ (0, 1) | script |
| 8-9 tr.37 | Σᵢ [x**ₜ** − w(xᵢ)] trong bước gradient | chỉ số phải là x**ᵢ** | đọc |
| 10.1 tr.15 | bước E: Q(θ\|θ⁽ᵗ⁾) = LB(θ⁽ᵗ⁻¹⁾) | kỳ vọng lấy theo θ⁽ᵗ⁾, còn θ là biến; chỉ số trong LB gây lẫn | đọc |
| 10.1 tr.14 | E log P(D\|θ) tính dễ dàng | E log P(D, **z**\|θ); thiếu z | đọc |
| 10.1 tr.17 | EM trả về điểm dừng của LB(θ) | với LB ở tr.8 (kỳ vọng theo chính θ), EM hội tụ về điểm dừng của log-likelihood L. L không giảm qua các vòng, LB có thể giảm | script `check-ch10-1.js`, q24 |
| 13 tr.13, 18 | Lasso: RSS + λ‖w‖₁ với λ = b⁻¹ | với nhiễu phương sai 1, λ = 2/b; λ = b⁻¹ chỉ đúng khi mục tiêu là ½RSS + λ‖w‖₁ | script |
| 13 tr.17 | y có phương sai 1 | Var(y) = σ² nếu tính cả ngẫu nhiên của w; chỉ bằng 1 khi σ² = 1 | script |
| 13 tr.15 | dropout của "Hilton" | Hinton | đọc |
| 8-9 tr.53 | `from sklearn.cluster import Kmeans` | `KMeans`; bản trên slide báo ImportError | chạy thử |
| 8-9 tr.58 | `AgglomerativeClustering(affinity=…)` | tham số nay là `metric`; `affinity` báo TypeError | chạy thử |
| 8-9 tr.57 | code ghi `method='complete'`, dendrogram cao khoảng 147 | độ cao complete-link không vượt đường kính dữ liệu (≈ 13); dữ liệu cùng phân bố cho complete 13.0, Ward 146.7, nên hình nhiều khả năng là Ward. Dấu nháy `’` trong code còn gây lỗi cú pháp | chạy thử |
| 8-9 tr.33 | xác suất của K-means++ "tỉ lệ thuận với khoảng cách" | với **bình phương** khoảng cách (công thức tr.32 đúng) | đọc |
| 1 tr.26 | tập học có x₁…x_N nhưng y₁…y_M | học có giám sát cần M = N, như tr.27 | đọc |
| 2 tr.11, 12 | "Scrapping" | scraping (tr.6 viết đúng) | đọc |
| 11 tr.22 | "Target **Date**" | Target **Data** | đọc |
| 11 tr.24 | "volumn" | volume | đọc |

## 2. Diễn đạt dễ hiểu sai: phải tránh hỏi mập mờ
| Bài, trang | Vấn đề | Khi ra đề |
|---|---|---|
| 6 tr.28 | "Điểm nhiễu thì ξ > 1, ngược lại ξ = 0" bỏ qua điểm **trong lề nhưng đúng phía** (0 < ξ ≤ 1). Script có ví dụ | dùng ba trường hợp: ξ = 0, 0 < ξ ≤ 1, ξ > 1 |
| 6 tr.10 | "lề lớn nhất có ít lỗi nhất trong mọi siêu phẳng" | lý thuyết cho cận trên của lỗi, không đảm bảo trên từng bài toán |
| 6 tr.30 | hai dạng lề mềm "tương đương", không ghi điều kiện | đúng khi λ = 1/(2rC) (script `check-ch06.js`, q27) |
| 6 tr.35 | b* tính từ điểm 0 < α < C | có thể không có điểm nào như vậy, khi đó b có thể không duy nhất |
| 6 tr.47 | kernel đa thức với θ ∈ R | θ < 0 có thể không hợp lệ: θ = −1, d = 1 cho K(0, 0) = −1 (script `check-ch06.js`, q30) |
| 6 tr.36 | α = C ⇒ y·f(x) < 1 và ξ > 0 | KKT chỉ cho ≤ 1 và ≥ 0; tránh trường hợp biên |
| 6 tr.47 | RBF viết mẫu số 2σ, tài liệu khác viết 2σ² | luôn ghi công thức trong đề |
| 5 tr.9–12 | hard-limiter đặt ngưỡng tại θ, các hàm sau đặt tại −θ | đề viết rõ công thức |
| 5 tr.12 | "tanh(Net, α, θ)" thật ra bằng tanh(α(Net + θ)/2) (script) | không trộn với tanh(x) thông thường |
| 5 tr.13 | "không có đạo hàm tại 0" nằm trong mục ưu điểm của ReLU | không hỏi như ưu điểm |
| 5 tr.41 | bước 4 cập nhật w trước rồi mới tính δ tầng trước; đọc đúng từng dòng là dùng trọng số mới, trái với gradient và với ví dụ tr.49–60 (script `check-ch05.js`, q27) | đề ghi mọi δ tính bằng trọng số trước khi cập nhật |
| 5 tr.23 | perceptron cần η "đủ nhỏ" | dữ liệu tách được thì mọi η > 0 đều hội tụ (từ w = 0, đổi η chỉ nhân w: script q34) |
| 5 tr.9 và tr.20 | tại ngưỡng: HL cho 1 khi Net ≥ θ, perceptron cho 1 khi Net > 0 | đề ghi rõ đầu ra khi Net = 0 |
| 5 tr.25, 28 | hàm kích hoạt phải trơn, khả vi, nhưng ReLU không khả vi tại 0 | không hỏi đạo hàm ReLU tại 0 |
| 5 tr.24 và tr.41 | E_D chia \|D\|, còn E trong mã giả chỉ cộng dồn | đề ghi tổng hay trung bình |
| 5 tr.63 | α là momentum, khác α độ dốc ở tr.10–12; "η + α ≳ 1" chỉ là kinh nghiệm | nhắc lại nghĩa của α |
| 5 tr.65 | xấp xỉ phổ quát thiếu điều kiện | ghi "đủ nơ-ron ẩn, miền bị chặn" |
| 4 tr.5 | "(…, "My God", …) → Interested" bỏ qua việc cây hỏi "sport" trước: {sport, My God} ra Uninterested (script `check-ch04.js`, q02) | đề ghi tập **tất cả** các từ có mặt |
| 4 tr.15 | "entropy luôn thuộc (0, 1)" chỉ đúng với 2 lớp; 4 lớp đều nhau cho 2 (script `check-ch04.js`, q04) | nêu số lớp |
| 4 tr.28 | "thuộc tính nhiều giá trị sẽ nằm gần gốc hơn" là xu hướng, không phải luôn đúng | tránh "luôn" |
| 4 tr.31 | rừng chạy được với số chiều rất cao "without overfitting" là nói quá | không hỏi như khẳng định tuyệt đối |
| 4 tr.16 | "thông tin bị **mất**" khi chia, trong khi ý đầu trang nói gain là mức **giảm entropy** | dùng "giảm entropy" |
| 4 tr.19 | 0.246 và 0.151 là số **cắt đuôi**; làm tròn là 0.247 và 0.152 (script) | `tol` ≥ 0.001 nếu dùng lại ví dụ |
| 4 tr.33 | "chia nút theo S" (S là tập con thuộc tính) | là chọn thuộc tính tốt nhất **trong** S |
| 7 tr.20 | ô ngoài đường chéo ghi cố định FN hoặc FP | mỗi ô là FN của lớp ở hàng **và** FP của lớp ở cột |
| 7 tr.9 | "phân tầng không dùng được cho hồi quy" | đúng với cách chia theo lớp; có thể chia nhãn liên tục thành khoảng rồi phân tầng. Đề ghi "trực tiếp" |
| 7 tr.12 | LOO "không có ngẫu nhiên" | chỉ nói về cách chia; thuật toán học vẫn có thể ngẫu nhiên |
| 7 tr.16, 24 | `n_estimates`, `n_estimate` | tham số trong scikit-learn là `n_estimators` |
| 7 tr.19 | MAE nằm dưới tiêu đề "Accuracy" | MAE là độ đo lỗi, càng nhỏ càng tốt |
| 7 tr.13 và 13.1 tr.19 | 36.8% và "~35%" mẫu không được chọn | dùng 36.8% (≈ 1/e, script) |
| 3 tr.11 | "generalization error" là \|L − E[r]\| | nhiều sách gọi E[r] là generalization error; ghi rõ "theo slide" |
| 3 tr.16, 19, 22 | công thức phạt cả w₀, ghi chú tr.19 khuyên bỏ | đề nói rõ có phạt w₀ không |
| 3 tr.6 và tr.14 | hai bảng số gần giống nhưng khác nhau; f*(x) = 0.81x − 0.78 chỉ khớp bảng tr.14 (script) | dẫn đúng trang |
| 3 tr.15 | "A will be singular" | A thường không vuông; nói "các cột của A phụ thuộc tuyến tính" |
| 3 tr.18 | "Ridge always works", "Reduce overfitting" | chỉ chắc là luôn có nghiệm duy nhất khi λ > 0; giảm overfitting còn tùy λ |
| 3 tr.20 | dễ hiểu là Ridge co mọi hệ số | gleason đi từ −0.021 sang 0.040; thứ co lại là ‖w‖ (phản ví dụ: script `check-ch03.js`, q19) |
| 3 tr.20, 24 | "Test RSS" 0.521/0.492/0.479 với 30 mẫu | có lẽ là lỗi trung bình (suy luận, chưa đối chiếu sách); chỉ dùng để so sánh |
| 3 tr.24 | hệ số 0 → "may not be important" | là gợi ý, không phải kết luận |
| 13 tr.17 | y = wᵀx không có nhiễu, nhưng hàm mục tiêu cần nhiễu Gauss phương sai 1. λ = σ⁻² đúng với giả định đó (script) | đề ghi y = wᵀx + nhiễu N(0, 1) |
| 13 tr.7 | đường "Bias" trong hình k-NN | là bias²: cộng với Variance ra đường lỗi |
| 13 tr.11 | mục "L2-norm" in ‖w‖₂²; L0 gọi là chuẩn | đề ghi rõ "bình phương chuẩn L2"; L0 chỉ là số phần tử khác 0 |
| 13 tr.13 | "λ lớn thì dễ có wᵢ = 0" | mật độ liên tục nên xác suất đúng bằng 0 là 0; hiểu là tập trung quanh 0 (tr.19), tính thưa là của nghiệm tối ưu |
| 13 tr.16 | "Likelihood" ghi dưới L | L là **âm** log-likelihood |
| 13 tr.22 | nói λ quá nhỏ cũng xấu | bảng chỉ cho thấy phía λ lớn; không hỏi như kết luận từ bảng |
| 10 tr.43 | "dùng MLE thì không cần tiên nghiệm P(c)" | hiểu là phân lớp theo likelihood; ghi rõ quy tắc quyết định |
| 10 tr.39, 42 | GNB nhưng Σ_c đầy đủ | đề ghi "mỗi thuộc tính một phương sai riêng cho từng lớp (Σ chéo)" |
| 10 tr.46 | ghi chú tiếng Việt về "naïve" thiếu "khi biết lớp" | luôn viết "độc lập **khi biết lớp**" |
| 13.1 tr.4, 31 | xếp boosting vào "classifier stacking" | nghĩa là xếp nối tiếp; khác stacking ở tr.16 (tầng hai học từ dự đoán của tầng một) |
| 13.1 tr.9 | mục tiêu của ensemble là giảm variance | boosting nhằm giảm bias (tr.33) |
| 13.1 tr.36 | bộ yếu cần accuracy ≥ 55% | chỉ là ví dụ; điều kiện là ε < 0.5 |
| 13.1 tr.40 | boosting "giảm ảnh hưởng của mẫu khó" | nó **tăng** trọng số mẫu khó; ý là giảm lỗi trên các mẫu đó |
| 13.1 tr.50 | lỗi huấn luyện về 0 sau O(log n) vòng | cần mọi ε thấp hơn 0.5 một khoảng cố định (script `check-ch13-1.js`, q30) |
| 13.1 tr.53 | "không giả định gì về bộ học yếu" | vẫn cần tốt hơn đoán ngẫu nhiên (tr.36, 50) |
| 8-9 tr.40 | κ gọi là "tốc độ quên" nhưng κ lớn thì **nhớ lâu hơn** | hỏi theo công thức γₜ, không hỏi theo tên |
| 8-9 tr.24 | "kết hợp kết quả" các lần chạy K-means | thường giữ lần có SSE nhỏ nhất; đề hỏi theo cách này |
| 8-9 tr.26 | mẫu ngẫu nhiên "chứa ít nhiễu hơn" | ít hơn về số lượng; tỉ lệ trung bình không đổi |
| 8-9 tr.29 | đồ thị đặt silhouette = 0 tại k = 1 | không định nghĩa với một cụm (scikit-learn báo ValueError) |
| 8-9 tr.36 | K-means "không chạy được" với dữ liệu lớn | hiểu là tốn kém vì mỗi vòng duyệt hết dữ liệu |
| 8-9 tr.37, 38 | gradient viết Σ(xᵢ − w), thiếu hệ số −2 | hệ số gộp vào γ; công thức cập nhật với dấu + là đúng |
| 10.1 tr.10 | φₖ ở mẫu số của μ, Σ không ghi (t+1); bước E viết x thay cho xᵢ | dùng φₖ **mới**; đề ghi rõ phương sai theo μ vừa cập nhật |
| 10.1 tr.11, 17 | trục tung đồ thị GMM lên tới 80–160, không phải mật độ đã chuẩn hóa | chỉ hỏi hình dạng, không hỏi giá trị |
| 10.1 tr.17 | đặt mật độ nhiều đỉnh theo x cạnh ý "log-likelihood không lõm" | tính không lõm là theo θ; không suy từ hình này |
| 12 tr.10, 18 | P(X∪Y) là hợp hai **tập mục**, không phải "X hoặc Y" | viết "giỏ có cả X và Y" |
| 1 tr.27 và tr.36, 38 | yᵢ = y*(xᵢ) không có nhiễu, trong khi các trang sau nói dữ liệu có nhiễu | nói rõ có nhiễu hay không |
| 1 tr.28 và 11 tr.15 | sentiment analysis khi thì đa nhãn, khi thì hai lớp | mô tả rõ mỗi mẫu có mấy nhãn |
| 1 tr.38 | g "**might be** worse" trên tập học | định nghĩa Mitchell cần g kém hơn thật; đề chép định nghĩa đầy đủ |
| 1 tr.18, 2 tr.4, 11 tr.22 | tỉ lệ công sức 70–90% (hoặc 19% + 60%) gán cho các phạm vi khác nhau | không hỏi con số |
| 2 tr.10 | dùng một lần bầu cử làm bằng chứng mẫu lệch | dự báo 28.6% không sai chỉ vì sự kiện xảy ra; không hỏi như bằng chứng |
| 2 tr.17, 21 | cùng ví dụ Age = 42 nhưng ngày sinh khác nhau (03/07/2010, 03/08/2020) | dùng một ngày sinh, ghi năm khảo sát |
| 2 tr.19 và 11 tr.16 | gộp ngoại lai với nhiễu; bài sau nói hai thứ khác nhau | không hỏi "ngoại lai phải xóa" |
| 2 tr.25 | z-score (x − x̄)/s không nói s chia gì; bảng số khớp với n − 1 (script) | ghi "s chia cho n − 1" |
| 2 tr.25, 28–30 | dùng tf-idf, min-max mà không cho công thức | đề ghi tf, idf, cơ số log, công thức min-max |
| 11 tr.7 | "Data make everything clearer" cạnh hai đường tìm kiếm | là ngoại suy; không hỏi như kết luận đúng |
| 11 tr.16 | xếp phát hiện ngoại lai vào nhóm dự đoán | ghi "theo slide"; nhiều cách làm không cần nhãn |
| 11 tr.28 | "phi cấu trúc tăng cực nhanh" | đúng về lượng (19.8 lần); tỉ trọng 76.0% → 74.8%, email tăng nhanh hơn (script) |
| 11 tr.30 | ảnh 1024×1024 có ~1 triệu chiều | đúng với ảnh xám; RGB khoảng 3 triệu (script) |

## 3. Đánh số
Mục lục trong slide dùng thứ tự cũ, xem [01](01-module-design.md).

## Cách cập nhật
Tìm thấy lỗi mới khi làm một bài: thêm dòng ở đây, thêm phép kiểm vào `check-slides.js` nếu là số, và ghi trong mục 11 của blueprint. Nội dung web theo bản đúng, thêm ghi chú trong "Lỗi hay nhầm" để người học không bối rối khi đối chiếu slide.
