# 06. Quy trình thiết kế bài tập cho một slide

Lấy từ quy trình của web IT3323, chỉnh cho IT3190 ngày 25/12/2026. Đã dùng cho Bài 4.

## 1. Các bước
Số bước trùng với số giai đoạn trong [AGENTS.md](../AGENTS.md).

| # | Bước | Đầu ra | Ai |
|---|---|---|---|
| 1 | Đọc **toàn bộ** slide theo mục 2 | ghi chú, lỗi slide mới vào [08](08-loi-slide.md) | Claude |
| 2 | Viết blueprint | `design/chNN.md` (mục 3), CHỜ DUYỆT | Claude |
| 3 | Đo độ phủ, bổ sung câu cho chỗ trống | `design/chNN-coverage.md` (mục 4) | Claude |
| 4 | Kiểm mọi đáp án tính toán, phương án nhiễu và dung sai | mục "Kiểm đáp án" (mục 6) | Claude |
| 5 | **Rà soát** bằng `assessment-validity-checker` | mục "Kết quả rà soát" | Claude |
| 6 | Sửa theo quy tắc sửa của AGENTS.md | mục "Lịch sử sửa"; chạy lại bước 4 | Claude, bạn |
| 7 | **Duyệt** | "ĐÃ DUYỆT" + quyết định | **Bạn** |
| 8 | Viết nội dung | `web/data/chNN.js`, thẻ `<script>` | Claude |
| 9 | Gộp script vào `web/tools/check-chNN.js`, chạy validator, dựng thử mọi câu | tất cả pass | Claude |
| 10 | Commit khi bạn đồng ý | | Bạn |

**Không viết nội dung (bước 8) khi blueprint chưa được duyệt. Không trình duyệt (bước 7) khi chưa có "Kết quả rà soát".**

## 2. Đọc slide
```bash
pdftotext -enc UTF-8 -layout Slides/L4-Random-forests.pdf <thư mục tạm>/L4.txt
pdftoppm -r 80 -png -f 14 -l 20 Slides/L4-Random-forests.pdf <thư mục tạm>/L4
```
- Chữ thường trích được, nhưng **công thức mất ký hiệu và ô bảng bị xáo**. Ví dụ thật: Bài 4 tr.17, bản chữ ghi D8 có Humidity = Normal, trên slide là High. Lấy số từ bản chữ là sai cả bài gain.
- Trang có công thức, bảng, đồ thị, code dạng ảnh: **bắt buộc xem ảnh**. Số liệu chép vào đề phải lấy từ ảnh.
- Với mỗi ví dụ số trên slide: tính lại bằng script ngay khi đọc; khác thì ghi vào [08](08-loi-slide.md).
- Ghi riêng ký hiệu của slide đó, vì các slide do nhiều người soạn và dùng ký hiệu khác nhau (vd θ của Bài 5 tr.9 và tr.10–12).

## 3. Blueprint `design/chNN.md`
Mẫu để điền: [design/_mau-blueprint.md](../design/_mau-blueprint.md). Mười bốn mục:
1. **Mục tiêu học tập** (4–8), mỗi mục gắn mức Bloom và số trang.
2. **Bản đồ khái niệm**.
3. **Thẻ kiến thức**: trực giác → định nghĩa/công thức → ví dụ số → lỗi hay nhầm → tóm tắt → tự kiểm tra (lấy lại câu từ ngân hàng).
4. **Phân bố câu hỏi**: theo mức, loại câu, loại tri thức, mục tiêu; thêm **mạch tính toán từ dễ đến khó** cho từng kỹ năng.
5. **Danh sách câu dự kiến**: ID, mục tiêu, mức, loại, ý tưởng kèm **dữ liệu, đáp án và phương án nhiễu**, trang.
6. **Quy tắc ra đề theo mức** (riêng của bài).
7. **Ngân hàng đáp án nhiễu**: hiểu sai, và **con số mà hiểu sai đó tính ra**.
8. **Nguyên liệu code, mã giả** trong slide để đục lỗ (nếu có).
9. **Quy ước tính và ký hiệu** của bài.
10. **Lộ trình học gợi ý**.
11. **Vấn đề phát hiện trong slide**.
12. **Cần bạn quyết định**.
13. **Kiểm đáp án**: script đã chạy, số phép kiểm, giới hạn.
14. **Kết quả rà soát** và **Lịch sử sửa**.

### Số câu
- 18–25 câu/bài; bài nhóm 1 ([04](04-content-priorities.md)) được vượt khung nếu đo độ phủ đòi hỏi. Không chép phân bố của bài khác.
- Đừng thêm câu nhớ/hiểu chỉ để đủ số. Đừng lặp một phép tính trên nhiều bộ số chỉ để tăng câu vận dụng.

## 4. Đo độ phủ (mượn từ kiểm thử)
| Trong kiểm thử | Khi ra đề | Ngưỡng đạt |
|---|---|---|
| Ma trận truy vết yêu cầu | mục tiêu × mức độ | mọi mục tiêu có ≥ 1 câu |
| Statement coverage | tách slide thành ý nhỏ (lõi ● / phụ ○), gán câu vào ý | **100% ý lõi**; ý phụ bỏ trống có lý do |
| Phân lớp tương đương, giá trị biên | **kiểu đầu vào** của mỗi thuật toán (gợi ý ở [04](04-content-priorities.md) mục 3) | mọi lớp có ≥ 1 câu |
| Mutation score | mỗi hiểu sai trong ngân hàng nhiễu có câu "bắt" được, tức cho ra đáp án **khác** đáp án đúng quá dung sai | 100% |
| Chức năng × mức test | bảng Anderson–Krathwohl: sự kiện / khái niệm / quy trình × quá trình nhận thức | có câu tính một bước ở mức Hiểu; có ≥ 1 câu Phân tích/Đánh giá/Sáng tạo |
| *(thêm cho môn này)* Bốn góc hỏi | mỗi thuật toán: tối ưu gì · một bước làm gì · khi nào dừng/hỏng · siêu tham số tăng thì sao | mỗi thuật toán lõi có ≥ 3/4 góc |

Con số % phụ thuộc cách tách ý, nên danh sách ý phải được bạn soát. Phủ 100% là không bỏ sót, không phải câu nào cũng hay.

## 5. Quy tắc viết câu
- **Mức 1 Nhớ:** định nghĩa đúng như slide; nhiễu là định nghĩa của khái niệm lân cận.
- **Mức 2 Hiểu:** nhận biết, phân loại, giải thích trên ví dụ **có trong slide**; câu tính chỉ **một bước** (một entropy, một khoảng cách).
- **Mức 3 Vận dụng:** làm trọn một vòng thuật toán trên dữ liệu **mới**.
- **Mức 4 Vận dụng cao:** ≥ 2 bước suy luận **và** có quyết định: chọn phương pháp, tìm lỗi trong bài giải hay thí nghiệm, dự đoán ảnh hưởng khi đổi dữ liệu hoặc siêu tham số, dựng phản ví dụ. Tính dài hơn không làm câu thành mức 4.
- **Cỡ dữ liệu tính tay:** ≤ 8 điểm cho K-means/phân cấp, ≤ 10 dòng × 3 thuộc tính cho cây, ≤ 6 giao dịch × 5 mục cho Apriori, ma trận ≤ 2×2 cho nghịch đảo, mạng ≤ 2-2-1, ≤ 2 vòng lặp. Lớn hơn thì cho sẵn kết quả trung gian.
- **Chọn số đẹp:** ưu tiên dữ liệu cho kết quả nguyên, phân số gọn, hoặc cho sẵn log/exp cần dùng trong đề.
- **Đề luôn nêu quy ước** nếu bài toán có hơn một cách làm (mục 7), kể cả khi thấy hiển nhiên.
- **Tự luận từng bước:** `scenario` với `essay: true`; câu con là điểm kiểm tra, lời giải đầy đủ ở `explanation`. Câu con sau không phụ thuộc số của câu con trước, hoặc đề cho lại số đó, để sai một bước không mất hết.
- Mọi câu có `explanation` (nêu quy tắc, không chỉ đáp án); mọi đáp án của câu single/multi cấp ngoài có `why`; `ref` dạng `Bài 4 tr.18`.
- Nhiễu là hiểu sai phổ biến. Với câu số: nhiễu là **kết quả tính theo hiểu sai**, `why` ghi rõ đã sai ở bước nào (vd "0.55: quên nhân trọng số |Sᵥ|/|S|").
- Câu so sánh phương pháp phải nêu điều kiện; tránh hỏi "phương pháp nào tốt nhất".
- Code trong đề phải chạy được trên phiên bản thư viện ghi trong đề.

## 6. Kiểm đáp án
- **Mọi đáp án tính toán phải được script kiểm**, kể cả ví dụ chép từ slide. Mẫu: [web/tools/_mau-check.js](../web/tools/_mau-check.js); hàm dùng chung: [web/tools/ml.js](../web/tools/ml.js).
- **Script đọc dữ liệu thật** trong `web/data/chNN.js` ở bước 9, không chép tay đáp án sang script.
- **Hai đường độc lập** cho thuật toán nhiều bước: cài từ định nghĩa, rồi đối chiếu bằng cách khác (numpy/scikit-learn, vét cạn, đạo hàm số). Đối chiếu thư viện phải khớp quy ước:
  | Thư viện | Điểm lệch với slide |
  |---|---|
  | `DecisionTreeClassifier` | cây nhị phân kiểu CART, kể cả `criterion="entropy"`: **không** dùng để kiểm cây ID3 nhiều nhánh |
  | `KMeans` | đưa tâm ban đầu qua `init=<mảng>`, `n_init=1`; xử lý hòa và cụm rỗng có thể khác |
  | `Ridge`, `Lasso` | không phạt hệ số chặn; `Lasso` chia RSS cho 2n nên `alpha` khác λ |
  | `SVC` | lề cứng thì đặt `C` rất lớn |
  | `GaussianNB` | có `var_smoothing`; phương sai chia n |
  | `numpy.var` / `pandas.var` | mặc định chia n / chia n−1 |
  | `silhouette_score`, `linkage` | tính theo Euclid; `ward` trả khoảng cách theo định nghĩa riêng |
- **Kiểm dung sai**, với mỗi ô `num`:
  1. tính với số thực đầy đủ, và tính với số trung gian làm tròn đúng theo quy định của đề: cả hai phải được chấm **đúng**;
  2. tính theo từng hiểu sai trong ngân hàng nhiễu: phải bị chấm **sai**;
  3. không thỏa cả hai thì đổi dữ liệu hoặc đổi số chữ số yêu cầu, đừng nới `tol`.
- **Kiểm hòa:** script báo mọi chỗ hòa (gain bằng nhau, khoảng cách bằng nhau, đúng bằng ngưỡng); đề phải có quy tắc xử lý cho từng chỗ đó.
- Kiểm phương án nhiễu thực sự sai theo đúng lý do ghi trong `why`.
- Khẳng định lý thuyết (không phải số) thì thử tìm **phản ví dụ** bằng script nhỏ khi có thể.

## 7. Bảng quy ước tính và ký hiệu
Dùng cho cả môn; blueprint muốn khác phải ghi ở mục 9 của nó và nhắc trong đề.

| Chủ đề | Quy ước |
|---|---|
| Làm tròn | số trung gian giữ ≥ 4 chữ số thập phân; đáp án 2 hoặc 3 chữ số, đề ghi rõ; `tol` mặc định 0.01 cho 2 chữ số, 0.002 cho 3 chữ số; số nguyên `tol: 0` |
| Dấu thập phân | đề viết dấu chấm (0.25); ô nhập nhận 0.25, 0,25, 1/4, 25% |
| Entropy, gain | log₂; 0·log 0 = 0 |
| Log-likelihood, cross-entropy, AdaBoost | ln, trừ khi đề ghi khác |
| Phương sai | MLE: chia **n** (Bài 10 tr.38); chia n−1 chỉ khi đề ghi "phương sai mẫu" |
| Khoảng cách | Euclid; SSE là tổng **bình phương** khoảng cách tới tâm |
| Hòa | chọn chỉ số nhỏ hơn (cụm, thuộc tính theo thứ tự cột); đề vẫn phải ghi |
| K-means | một vòng = gán lại toàn bộ điểm rồi cập nhật mọi tâm; dừng khi không điểm nào đổi cụm |
| Ngưỡng minSupp, minConf | đạt khi **≥** ngưỡng |
| Hồi quy | w = (w₀, w₁, …), A có cột 1 đầu tiên; RSS không chia; Ridge theo slide phạt cả w₀ (Bài 3 tr.16), đề nói rõ nếu bỏ |
| Nơ-ron | Net = Σ wᵢxᵢ + w₀; cập nhật w ← w + η·δ·đầu vào với δ như Bài 5 tr.49; lỗi E = ½(d − Out)² |
| SVM | nhãn ±1; siêu phẳng w·x + b = 0; lề là khoảng cách giữa hai siêu phẳng biên = 2/‖w‖ |
| Ma trận nhầm lẫn | hàng = nhãn thật, cột = nhãn đoán (Bài 7 tr.20); đề ghi lại |
| P, R khi mẫu số 0 | đề quy định; mặc định tính là 0, lớp đó vẫn được đếm khi lấy macro |
| Tiên nghiệm Naïve Bayes | ước lượng bằng tần suất lớp; có làm trơn hay không phải ghi |

Thẻ `tags` khởi đầu: `co-giam-sat`, `khong-giam-sat`, `tien-xu-ly`, `hoi-quy`, `ham-mat-mat`, `ols`, `ridge`, `lasso`, `entropy`, `gain`, `cay-quyet-dinh`, `rung-ngau-nhien`, `perceptron`, `backprop`, `mang-no-ron`, `ham-kich-hoat`, `kien-truc`, `momentum`, `khoi-tao`, `gradient`, `le`, `svm`, `le-mem`, `kernel`, `do-do`, `kiem-tra-cheo`, `chon-mo-hinh`, `lop-lech`, `duong-cong-hoc`, `ro-ri`, `bootstrap`, `kmeans`, `phan-cap`, `bayes`, `mle`, `map`, `em`, `itemset`, `apriori`, `luat`, `bias-variance`, `bagging`, `boosting`, `gmm`, `bien-an`, `can-duoi`, `hoi-tu`, `nang-cao`, `xac-suat`, `mo-hinh-xac-suat`, `gauss`, `naive-bayes`, `ensemble`, `stacking`, `random-subspace`, `adaboost`, `khoang-cach`, `chon-k`, `silhouette`, `kmeans++`, `online`, `thu-vien`, `do-do-luat`, `thu-thap`, `gia-tri-thieu`, `chuan-hoa`, `one-hot`, `tf-idf`, `giam-chieu`, `gioi-thieu`, `tpe`, `loai-bai-toan`, `quy-trinh`, `overfitting`, `no-free-lunch`, `kdd`, `tri-thuc`, `nhiem-vu-khai-pha`, `ngoai-lai`, `du-lieu-lon`, `so-chieu`. Bài sau thêm thẻ mới vào danh sách này.

## 8. Lưu ý kỹ thuật của web
- **Ô `num`:** mỗi ô **một** số. Tọa độ tách thành hai cột. `tol` bắt buộc, ghi cho cả bảng hoặc từng ô (`tols`).
- **Ô `set`:** không phân biệt hoa/thường, ngăn bằng dấu phẩy hoặc khoảng trắng, nên **tên mục là một từ** (`Milk`, không dùng `Ice cream`). Tập rỗng gõ `∅` hoặc `{}`.
- **Ô `text`:** dùng mã ngắn và ghi nghĩa trong đề; ít nhất 3 mã.
- **Công thức:** Unicode (Σ, √, ‖w‖, ŷ, μ) với `x_{i}`, `w^{(t+1)}`; công thức riêng dòng dùng khối ` ```math `. Phân số nhiều tầng viết `(a + b) / (c + d)`. Trong `code`, khối code và ô chọn của cloze thì chỉ số không được dựng: dùng Unicode (x₁) hoặc `x[i]`.
- **Khối code:** ` ```python ` để tô màu; ` ``` ` trơn cho vết chạy, ma trận, dendrogram. Trường `code` của câu mặc định là Python, đổi bằng `lang: 'none'`.
- Chữ `**đậm**` không được chứa `*`: viết phép nhân bằng `·`.
- Chưa có chỗ gắn hình. Dữ liệu 2 chiều thì cho bảng tọa độ; blueprint cần đồ thị thật thì ghi vào "Cần bạn quyết định" để bổ sung web.
