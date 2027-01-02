/* Sinh tự động từ quiz-json/06-it3191e-20222-en.json bằng web/tools/build-exams.js, không sửa tay. */
DATA.addExam({
  "id": "exam-06",
  "title": "Final exam of IT3191E in semester 2022-2 (37/45 câu đầy đủ từ PDF)",
  "sourceFile": "Machine Learning and Data Mining - 3/ml3.pdf",
  "description": "Nguồn: Machine Learning and Data Mining - 3/ml3.pdf.",
  "questions": [
    {
      "id": "e06-q01",
      "chapter": 13,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-06",
        "overfitting"
      ],
      "dedupKey": "exam:e06-q01",
      "stem": "Choose the most appropriate statement about overfitting",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "A function is said to overfit relative to another one if it is less accurate in fitting known data, but more accurate in predicting unseen data",
          "why": "Ngược với định nghĩa overfitting: kém hơn trên dữ liệu đã biết nhưng tốt hơn trên dữ liệu mới là dấu hiệu tổng quát hóa tốt hơn."
        },
        {
          "id": "b",
          "text": "A function is said to overfit relative to another one if it is less accurate in both fitting known data and predicting unseen data",
          "why": "Kém trên cả dữ liệu huấn luyện lẫn dữ liệu mới là biểu hiện của underfitting, không phải overfitting."
        },
        {
          "id": "c",
          "text": "A function is said to overfit relative to another one if it is more accurate in fitting known data, but less accurate in predicting unseen data",
          "why": "Đúng định nghĩa overfitting: khớp dữ liệu huấn luyện (known data) tốt hơn nhưng dự đoán dữ liệu mới (unseen data) kém hơn."
        },
        {
          "id": "d",
          "text": "All the above mentioned statements are wrong",
          "why": "Sai vì phương án c phát biểu chính xác định nghĩa overfitting."
        }
      ],
      "answer": [
        "c"
      ],
      "explanation": "Quá khớp (overfitting) xảy ra khi mô hình/hàm khớp dữ liệu đã biết (tập huấn luyện) chính xác hơn một hàm khác nhưng lại dự đoán kém chính xác hơn trên dữ liệu chưa từng thấy (tập kiểm tra/thực tế).",
      "ref": "Machine Learning and Data Mining - 3/ml3.pdf, p.1"
    },
    {
      "id": "e06-q02",
      "chapter": 1,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-06",
        "intro"
      ],
      "dedupKey": "exam:e06-q02",
      "stem": "Where is the difference between supervised learning and unsupervised learning?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "From the way we train a model, supervised learning means that we have to provide detailed steps for a machine to learn",
          "why": "Sai: học có giám sát không phải là lập trình từng bước chi tiết mà là cung cấp dữ liệu đầu vào kèm nhãn mong muốn."
        },
        {
          "id": "b",
          "text": "From the training data for which supervised learning often requires labels/responses for the training phase",
          "why": "Đúng: điểm khác biệt cốt lõi là dữ liệu huấn luyện của học có giám sát có kèm nhãn/đầu ra (labels/responses), còn học không giám sát thì không."
        },
        {
          "id": "c",
          "text": "From the aim of the algorithm, unsupervised learning often does not do prediction",
          "why": "Không phải tiêu chí phân biệt bản chất nhất; nhiều phương pháp không giám sát (vd ước lượng mật độ, phân cụm) vẫn có thể gán nhãn cụm hoặc dự đoán cho điểm mới."
        },
        {
          "id": "d",
          "text": "From the type of the output which is often a real number in supervised learning",
          "why": "Sai: học có giám sát gồm cả phân lớp (nhãn rời rạc) lẫn hồi quy (số thực)."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Sự khác biệt cơ bản giữa học có giám sát (supervised learning) và học không giám sát (unsupervised learning) nằm ở dữ liệu huấn luyện: học có giám sát cần có nhãn/giá trị đầu ra (labels/responses), còn học không giám sát chỉ có dữ liệu đầu vào không nhãn.",
      "ref": "Machine Learning and Data Mining - 3/ml3.pdf, p.1"
    },
    {
      "id": "e06-q03",
      "chapter": 11,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-06",
        "intro",
        "data-mining"
      ],
      "dedupKey": "exam:e06-q03",
      "stem": "Knowledge discovery is ...",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "the process of creating knowledge from a dataset",
          "why": "Đúng: Khám phá tri thức (Knowledge Discovery in Databases - KDD) là quá trình chiết xuất/tạo ra tri thức hữu ích từ tập dữ liệu."
        },
        {
          "id": "b",
          "text": "the process of grouping objects in such a way that objects in the same group are more similar than those in the other groups",
          "why": "Đây là định nghĩa của phân cụm (clustering), chỉ là một kỹ thuật con trong khai phá dữ liệu."
        },
        {
          "id": "c",
          "text": "the process of converting data from one format (or structure) into a different type of format (or structure)",
          "why": "Đây là biến đổi dữ liệu (data transformation), một bước tiền xử lý."
        },
        {
          "id": "d",
          "text": "the process of finding in a dataset those data points that do not have values for the input variables",
          "why": "Đây là bước phát hiện dữ liệu thiếu (missing values), không phải toàn bộ quá trình khám phá tri thức."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Khám phá tri thức (Knowledge discovery / KDD) là quá trình tổng thể nhằm phát hiện và tạo ra tri thức có ý nghĩa, hữu ích từ tập dữ liệu.",
      "ref": "Machine Learning and Data Mining - 3/ml3.pdf, p.2"
    },
    {
      "id": "e06-q04",
      "chapter": 2,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-06",
        "preprocessing"
      ],
      "dedupKey": "exam:e01-q37",
      "stem": "Which of the following is a solution to cleaning noise data?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Binning",
          "why": "Đúng: chia giỏ (binning) giúp làm mượt dữ liệu nhiễu (smoothing by bin means/medians/boundaries)."
        },
        {
          "id": "b",
          "text": "Outlier detection",
          "why": "Đúng: phát hiện ngoại lai (outlier detection / clustering) giúp nhận diện và xử lý các điểm nhiễu."
        },
        {
          "id": "c",
          "text": "Normalization",
          "why": "Sai: chuẩn hóa thuộc bước biến đổi dữ liệu (data transformation), không phải làm sạch nhiễu."
        },
        {
          "id": "d",
          "text": "Aggregation",
          "why": "Sai: tổng hợp dữ liệu thuộc bước biến đổi/giảm chiều dữ liệu, không phải kỹ thuật làm sạch nhiễu trực tiếp."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "b"
      ],
      "explanation": "Trong tiền xử lý dữ liệu, các kỹ thuật xử lý dữ liệu nhiễu (noisy data) gồm: chia giỏ (binning), hồi quy (regression) và phát hiện ngoại lai/phân cụm (outlier detection). Normalization và Aggregation là các bước biến đổi/rút gọn dữ liệu.",
      "ref": "Machine Learning and Data Mining - 3/ml3.pdf, p.2"
    },
    {
      "id": "e06-q05",
      "chapter": 2,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-06",
        "preprocessing"
      ],
      "dedupKey": "exam:e06-q05",
      "stem": "Data discretization is",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "to convert discrete attributes to continuous ones",
          "why": "Ngược lại hoàn toàn với rời rạc hóa."
        },
        {
          "id": "b",
          "text": "to find outliers",
          "why": "Đó là phát hiện ngoại lai (outlier detection)."
        },
        {
          "id": "c",
          "text": "to convert continuous attributes to discrete ones",
          "why": "Đúng: rời rạc hóa dữ liệu (data discretization) chuyển thuộc tính liên tục thành các khoảng/giá trị rời rạc."
        },
        {
          "id": "d",
          "text": "to scale up data",
          "why": "Đó là co giãn/chuẩn hóa dữ liệu (scaling/normalization)."
        }
      ],
      "answer": [
        "c"
      ],
      "explanation": "Rời rạc hóa dữ liệu (Data discretization) là quá trình biến đổi các thuộc tính số liên tục thành các thuộc tính rời rạc (chia thành các khoảng hoặc mức).",
      "ref": "Machine Learning and Data Mining - 3/ml3.pdf, p.2"
    },
    {
      "id": "e06-q06",
      "chapter": 2,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-06",
        "preprocessing"
      ],
      "dedupKey": "exam:e06-q06",
      "stem": "Data preprocessing may refer to",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "deciding the data format and collecting data then",
          "why": "Đây là giai đoạn thu thập dữ liệu (data collection), diễn ra trước tiền xử lý."
        },
        {
          "id": "b",
          "text": "process of transforming a raw dataset into a suitable form for analysis",
          "why": "Đúng: tiền xử lý dữ liệu biến đổi dữ liệu thô (làm sạch, tích hợp, biến đổi, rút gọn) sang dạng phù hợp cho phân tích và học máy."
        },
        {
          "id": "c",
          "text": "analyzing some main properties of the dataset",
          "why": "Đây là khám phá/hiểu dữ liệu (data understanding / exploratory data analysis)."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Tiền xử lý dữ liệu (Data preprocessing) là quá trình biến đổi tập dữ liệu thô thành dạng sạch và phù hợp để phân tích hoặc huấn luyện mô hình học máy.",
      "ref": "Machine Learning and Data Mining - 3/ml3.pdf, p.3"
    },
    {
      "id": "e06-q07",
      "chapter": 2,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-06",
        "statistics",
        "preprocessing"
      ],
      "dedupKey": "exam:e06-q07",
      "stem": "What does \"mode\" mean?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Variation",
          "why": "Variation chỉ độ phân tán/biến thiên (như phương sai, độ lệch chuẩn), không phải mode."
        },
        {
          "id": "b",
          "text": "Repeats the most",
          "why": "Đúng: Mode (yếu vị) là giá trị xuất hiện với tần suất nhiều nhất (lặp lại nhiều nhất) trong tập dữ liệu."
        },
        {
          "id": "c",
          "text": "Middle",
          "why": "Middle (giá trị ở giữa sau khi sắp xếp) là Median (trung vị), không phải Mode."
        },
        {
          "id": "d",
          "text": "Average",
          "why": "Sai: Average (trung bình cộng) là Mean, không phải Mode. (Lưu ý: ảnh đề gốc khoanh nhầm phương án d)."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Mode (yếu vị) là giá trị xuất hiện nhiều lần nhất trong tập dữ liệu ('Repeats the most'). Trong khi đó, Average = Mean (trung bình) và Middle = Median (trung vị). Lưu ý: ảnh gốc trong PDF đánh dấu nhầm phương án d (Average).",
      "ref": "Machine Learning and Data Mining - 3/ml3.pdf, p.3"
    },
    {
      "id": "e06-q08",
      "chapter": 2,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-06",
        "preprocessing"
      ],
      "dedupKey": "exam:e06-q08",
      "stem": "Normalization is the process of",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "replacing missing values",
          "why": "Đây là điền khuyết (imputation), thuộc làm sạch dữ liệu."
        },
        {
          "id": "b",
          "text": "removing outliers",
          "why": "Đây là loại bỏ ngoại lai, thuộc làm sạch dữ liệu."
        },
        {
          "id": "c",
          "text": "transforming the data from one vector space to another one",
          "why": "Đây là phép chiếu/biến đổi không gian đặc trưng (như PCA, kernel mapping)."
        },
        {
          "id": "d",
          "text": "transforming the data to fall within a common range",
          "why": "Đúng: chuẩn hóa (normalization) đưa giá trị các thuộc tính về cùng một miền giá trị chung (vd [0, 1] hoặc [-1, 1])."
        }
      ],
      "answer": [
        "d"
      ],
      "explanation": "Chuẩn hóa dữ liệu (Normalization) là quá trình co giãn/biến đổi giá trị các thuộc tính sao cho chúng nằm trong một khoảng giá trị chung (ví dụ Min-Max về [0, 1] hoặc Z-score).",
      "ref": "Machine Learning and Data Mining - 3/ml3.pdf, p.3"
    },
    {
      "id": "e06-q09",
      "chapter": 1,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-06",
        "loss-function"
      ],
      "dedupKey": "exam:e06-q09",
      "stem": "What is the role of an loss/error function in machine learning?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "No role in the machine learning process",
          "why": "Sai: hàm mất mát là thành phần trung tâm trong huấn luyện mô hình."
        },
        {
          "id": "b",
          "text": "To measure the error in some senses and to often play as the objective function for training a model",
          "why": "Đúng: hàm mất mát đo lường sai số giữa dự đoán và giá trị thật, đồng thời thường đóng vai trò hàm mục tiêu để tối ưu khi huấn luyện mô hình."
        },
        {
          "id": "c",
          "text": "To measure the loss/error when making future prediction",
          "why": "Thiếu vai trò quan trọng nhất là làm hàm mục tiêu trong quá trình huấn luyện; ngoài ra khi dự đoán tương lai ta thường không biết nhãn thật ngay để tính loss."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Hàm mất mát/sai số (loss/error function) dùng để định lượng sai lệch giữa đầu ra dự đoán và nhãn thật, và thường trực tiếp đóng vai trò hàm mục tiêu cần cực tiểu hóa khi huấn luyện mô hình.",
      "ref": "Machine Learning and Data Mining - 3/ml3.pdf, p.3"
    },
    {
      "id": "e06-q10",
      "chapter": 7,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-06",
        "evaluation"
      ],
      "dedupKey": "exam:e06-q10",
      "stem": "What is the wrong statement in the followings?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Model assessment and model selection in machine learning are independent",
          "why": "Đây là phát biểu SAI (đáp án cần chọn): đánh giá mô hình và lựa chọn mô hình có liên hệ chặt chẽ, không độc lập với nhau."
        },
        {
          "id": "b",
          "text": "Model selection is a must when comparing different machine learning models/methods",
          "why": "Phát biểu đúng: lựa chọn mô hình là cần thiết khi so sánh các mô hình/phương pháp hoặc siêu tham số khác nhau."
        },
        {
          "id": "c",
          "text": "Model assessment often requires model selection as an internal step",
          "why": "Phát biểu đúng: khi đánh giá mô hình (vd nested cross-validation), bước chọn mô hình thường được thực hiện như một bước bên trong."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Model selection (chọn mô hình/siêu tham số tốt nhất) và Model assessment (ước lượng sai số tổng quát hóa của mô hình cuối cùng) liên quan mật thiết với nhau chứ không độc lập; thực tế model assessment thường bao hàm model selection bên trong. Do đó phát biểu a là sai.",
      "ref": "Machine Learning and Data Mining - 3/ml3.pdf, p.4"
    },
    {
      "id": "e06-q11",
      "chapter": 7,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-06",
        "evaluation"
      ],
      "dedupKey": "exam:e06-q11",
      "stem": "What is the drawback of Hold-out, but can be overcome by stratified sampling for evaluation?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "The bad effect of randomness on evaluation results, due to small data size",
          "why": "Nhược điểm này được khắc phục bằng lặp lại Hold-out nhiều lần hoặc k-fold cross-validation, không phải riêng stratified sampling."
        },
        {
          "id": "b",
          "text": "The bad effect of the imbalance between classes",
          "why": "Đúng: lấy mẫu phân tầng (stratified sampling) đảm bảo tỷ lệ các lớp trong tập train và tập test giống với tập gốc, khắc phục vấn đề mất cân bằng lớp."
        },
        {
          "id": "c",
          "text": "The bad effect of evaluation time",
          "why": "Hold-out vốn đã rất nhanh về thời gian đánh giá, và stratified sampling không nhằm giảm thời gian."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Với Hold-out chia ngẫu nhiên thuần túy trên dữ liệu mất cân bằng lớp, tập test có thể thiếu hẳn hoặc lệch mạnh tỷ lệ lớp thiểu số. Lấy mẫu phân tầng (stratified sampling) giữ nguyên phân phối lớp ở cả tập train và tập test để khắc phục nhược điểm này.",
      "ref": "Machine Learning and Data Mining - 3/ml3.pdf, p.4"
    },
    {
      "id": "e06-q12",
      "chapter": 7,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-06",
        "evaluation"
      ],
      "dedupKey": "exam:e06-q12",
      "stem": "Is Hold-out a method for data pre-processing and understanding?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "No, it is a strategy for model assessment and selection",
          "why": "Đúng: Hold-out chia tập dữ liệu thành tập huấn luyện và tập kiểm tra/validation để đánh giá và lựa chọn mô hình."
        },
        {
          "id": "b",
          "text": "Yes, of course",
          "why": "Sai: Hold-out không phải phương pháp tiền xử lý hay khám phá dữ liệu."
        },
        {
          "id": "c",
          "text": "No, it is a method for training a model from a given dataset",
          "why": "Sai: Hold-out không phải thuật toán huấn luyện mô hình mà là chiến lược chia dữ liệu để đánh giá/lựa chọn mô hình."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Hold-out là chiến lược chia dữ liệu (thành tập train và validation/test) dùng cho đánh giá mô hình (model assessment) và lựa chọn mô hình (model selection), không phải tiền xử lý dữ liệu.",
      "ref": "Machine Learning and Data Mining - 3/ml3.pdf, p.4"
    },
    {
      "id": "e06-q13",
      "chapter": 3,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-06",
        "linear-regression",
        "regularization"
      ],
      "dedupKey": "exam:e06-q13",
      "stem": "The ordinary least squares (OLS) method learns a function f(x) = w_{0} + w_{1} x_{1} + ... + w_{n} x_{n} from a dataset of size M by minimizing the loss L = Σ_{i=1}^{M} (y_{i} - w_{0} - w_{1} x_{i1} - ... - w_{n} x_{in})^{2}. Consider the regularized loss L_{lambda} = Σ_{i=1}^{M} (y_{i} - w_{0} - w_{1} x_{i1} - ... - w_{n} x_{in})^{2} + λ ||w||_{2}^{2}, where lambda is a non-negative constant. Which of the following statement is WRONG?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "λ can preserve the goodness of the solution of OLS",
          "why": "Phát biểu SAI (đáp án cần chọn): khi thêm thành phần phạt λ||w||_{2}^{2} (λ > 0), nghiệm bị co trọng số nên sai số trên tập huấn luyện lớn hơn nghiệm OLS gốc (tăng bias để đổi lấy giảm variance)."
        },
        {
          "id": "b",
          "text": "λ can help to reducing overfitting",
          "why": "Phát biểu đúng: điều chuẩn L2 (Ridge) phạt trọng số lớn giúp giảm overfitting."
        },
        {
          "id": "c",
          "text": "λ plays as the central role on the generalization of f(x)",
          "why": "Phát biểu đúng: siêu tham số λ kiểm soát sự đánh đổi bias-variance, đóng vai trò trung tâm với khả năng tổng quát hóa."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Điều chuẩn L2 (Ridge regression) thêm số hạng λ||w||_{2}^{2} nhằm giảm độ phức tạp/overfitting (b) và kiểm soát khả năng tổng quát hóa (c). Tuy nhiên với λ > 0, nghiệm tối ưu của L_λ sẽ có sai số huấn luyện cao hơn nghiệm OLS không điều chuẩn, tức λ KHÔNG bảo toàn độ khớp (goodness of fit) của nghiệm OLS.",
      "ref": "Machine Learning and Data Mining - 3/ml3.pdf, p.5"
    },
    {
      "id": "e06-q14",
      "chapter": 3,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-06",
        "linear-regression"
      ],
      "dedupKey": "exam:e06-q14",
      "stem": "What kind of models does the following regression model belong to?\nf(x) = w_{0} + w_{1} x_{1} + ... + w_{n} x_{n} where w_{0}, w_{1}, ..., w_{n} are the regression coefficients",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "A non-linear model",
          "why": "Sai: biểu thức là tổ hợp tuyến tính theo cả biến x và hệ số w."
        },
        {
          "id": "b",
          "text": "A non-parametric model",
          "why": "Sai: mô hình có số lượng tham số hữu hạn, cố định (w_{0}, ..., w_{n}) nên là mô hình tham số (parametric)."
        },
        {
          "id": "c",
          "text": "A linear model",
          "why": "Đúng: f(x) là hàm tuyến tính theo các hệ số hồi quy w_{0}, w_{1}, ..., w_{n} và các đặc trưng x_{1}, ..., x_{n}."
        }
      ],
      "answer": [
        "c"
      ],
      "explanation": "Mô hình f(x) = w_{0} + w_{1} x_{1} + ... + w_{n} x_{n} là mô hình hồi quy tuyến tính (a linear model) và là mô hình có tham số (parametric).",
      "ref": "Machine Learning and Data Mining - 3/ml3.pdf, p.5"
    },
    {
      "id": "e06-q15",
      "chapter": 3,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-06",
        "linear-regression"
      ],
      "dedupKey": "exam:e06-q15",
      "stem": "The least-square linear regression method is applicable only in situations where the estimated regression line has a positive slope/bias.",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "No",
          "why": "Đúng: hồi quy tuyến tính bình phương tối thiểu áp dụng được với mọi giá trị hệ số góc (slope) và hệ số chệch (bias) dương, âm hoặc bằng 0."
        },
        {
          "id": "b",
          "text": "Yes",
          "why": "Sai: OLS không hề giới hạn dấu của slope hay bias."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Phương pháp bình phương tối thiểu (OLS) không yêu cầu hệ số góc (slope) hay hệ số tự do (bias) phải dương; nó hoạt động bình thường với cả giá trị âm, dương hay bằng 0.",
      "ref": "Machine Learning and Data Mining - 3/ml3.pdf, p.5"
    },
    {
      "id": "e06-q16",
      "chapter": 7,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-06",
        "knn"
      ],
      "dedupKey": "exam:e06-q16",
      "stem": "What can happen when we use an extremely large number of nearest neighbors for prediction in k-NN?",
      "ext": true,
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "The prediction will be prone to trivial",
          "why": "Đúng: khi k rất lớn (gần bằng N), k-NN có xu hướng luôn dự đoán lớp đa số (hoặc giá trị trung bình toàn cục), trở nên tầm thường."
        },
        {
          "id": "b",
          "text": "The prediction will tend to be more accurate",
          "why": "Sai: k quá lớn làm biên quyết định quá trơn, bỏ qua cấu trúc cục bộ nên độ chính xác giảm."
        },
        {
          "id": "c",
          "text": "k-NN will tend to get under-fitting",
          "why": "Đúng: k cực lớn làm tăng bias mạnh, dẫn đến underfitting."
        },
        {
          "id": "d",
          "text": "k-NN will tend to get over-fitting",
          "why": "Sai: overfitting trong k-NN xảy ra khi k quá nhỏ (vd k = 1), không phải khi k quá lớn."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "c"
      ],
      "explanation": "Trong k-NN, khi chọn k cực lớn (tiệm cận kích thước tập huấn luyện), mô hình mất tính cục bộ, có xu hướng luôn dự đoán lớp chiếm đa số (trivial) và bị underfitting (bias cao). Ngược lại, k quá nhỏ mới dễ gây overfitting.",
      "ref": "Machine Learning and Data Mining - 3/ml3.pdf, p.6"
    },
    {
      "id": "e06-q17",
      "chapter": 7,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-06",
        "knn"
      ],
      "dedupKey": "exam:e06-q17",
      "stem": "Which of the following options is true about Nearest Neighbor-based Learning (k-NN) algorithm?",
      "ext": true,
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "It can be used for both classification and regression",
          "why": "Đúng: k-NN dùng cho phân lớp (bỏ phiếu đa số) và hồi quy (lấy trung bình có hoặc không trọng số của k láng giềng)."
        },
        {
          "id": "b",
          "text": "It can be used for regression only",
          "why": "Sai: k-NN rất phổ biến cho bài toán phân lớp."
        },
        {
          "id": "c",
          "text": "It can be used for classification only",
          "why": "Sai: k-NN cũng áp dụng được cho bài toán hồi quy."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Thuật toán k-NN có thể sử dụng cho cả bài toán phân lớp (lấy nhãn đa số trong k láng giềng gần nhất) và bài toán hồi quy (lấy trung bình giá trị đầu ra của k láng giềng gần nhất).",
      "ref": "Machine Learning and Data Mining - 3/ml3.pdf, p.6"
    },
    {
      "id": "e06-q18",
      "chapter": 8,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-06",
        "knn",
        "distance"
      ],
      "dedupKey": "exam:e06-q18",
      "stem": "Which of the following statements is true for Manhattan distance function?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "It can be used for continuous variables",
          "why": "Đúng: khoảng cách Manhattan d(x, y) = sum |x_{i} - y_{i}| yêu cầu phép trừ số học nên dùng cho biến liên tục (biến số)."
        },
        {
          "id": "b",
          "text": "It can be used for nominal variables",
          "why": "Sai: biến định danh (nominal) không có thứ tự hay phép trừ số học (thường dùng khoảng cách Hamming/match-mismatch)."
        },
        {
          "id": "c",
          "text": "It can be used for neither continuous nor nominal variables",
          "why": "Sai vì nó dùng được cho biến liên tục."
        },
        {
          "id": "d",
          "text": "It can be used for both continuous and nominal variables",
          "why": "Sai vì không áp dụng trực tiếp cho biến nominal."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Khoảng cách Manhattan (chuẩn L1) được tính bằng tổng trị tuyệt đối hiệu từng tọa độ, do đó áp dụng cho các biến liên tục (số), không áp dụng trực tiếp cho biến định danh (nominal).",
      "ref": "Machine Learning and Data Mining - 3/ml3.pdf, p.6"
    },
    {
      "id": "e06-q19",
      "chapter": 8,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-06",
        "knn",
        "distance"
      ],
      "dedupKey": "exam:e06-q19",
      "stem": "Which of the following values is the Euclidean distance between the two data points X(1,7) and Y(4,3)?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "3",
          "why": "Đây chỉ là |4 - 1| = 3 (chênh lệch theo trục hoành)."
        },
        {
          "id": "b",
          "text": "1",
          "why": "Sai công thức khoảng cách Euclid."
        },
        {
          "id": "c",
          "text": "9",
          "why": "Đây chỉ là (4 - 1)^{2} = 9."
        },
        {
          "id": "d",
          "text": "7",
          "why": "Đây là khoảng cách Manhattan: |4 - 1| + |3 - 7| = 3 + 4 = 7, không phải Euclid."
        },
        {
          "id": "e",
          "text": "5",
          "why": "Đúng: sqrt((4 - 1)^{2} + (3 - 7)^{2}) = sqrt(9 + 16) = sqrt(25) = 5."
        }
      ],
      "answer": [
        "e"
      ],
      "explanation": "Khoảng cách Euclid giữa X(1, 7) và Y(4, 3) là d(X, Y) = sqrt((4 - 1)^{2} + (3 - 7)^{2}) = sqrt(3^{2} + (-4)^{2}) = sqrt(9 + 16) = 5.",
      "ref": "Machine Learning and Data Mining - 3/ml3.pdf, p.7"
    },
    {
      "id": "e06-q20",
      "chapter": 7,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-06",
        "knn"
      ],
      "dedupKey": "exam:e06-q20",
      "stem": "Which of the following statements are true about the Nearest Neighbor-based Learning (k-NN) algorithm?\nA. In case of very large value of k, it may include data points from other classes into the neighborhood.\nB. In case of too small value of k, it is very sensitive to noise.",
      "ext": true,
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "A and B",
          "why": "Đúng: cả hai nhận xét đều phản ánh đúng tính chất kinh điển của tham số k trong k-NN."
        },
        {
          "id": "b",
          "text": "A",
          "why": "Thiếu B: k quá nhỏ (như k = 1) thực sự rất nhạy cảm với nhiễu."
        },
        {
          "id": "c",
          "text": "Neither A nor B",
          "why": "Sai vì cả A và B đều đúng."
        },
        {
          "id": "d",
          "text": "B",
          "why": "Thiếu A: k quá lớn làm lân cận mở rộng và lẫn nhiều điểm thuộc lớp khác."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Trong k-NN: khi k rất lớn, vùng lân cận mở rộng nên có thể bao gồm nhiều điểm từ các lớp khác (A đúng); khi k quá nhỏ, một điểm nhiễu gần điểm truy vấn có thể làm sai lệch dự đoán (B đúng).",
      "ref": "Machine Learning and Data Mining - 3/ml3.pdf, p.7"
    },
    {
      "id": "e06-q21",
      "chapter": 7,
      "type": "single",
      "level": 3,
      "tags": [
        "exam-06",
        "knn"
      ],
      "dedupKey": "exam:e06-q21",
      "stem": "Given the following training dataset:\n(x_{1}, x_{2}, Class): (-1, 1, c_{2}), (0, 1, c_{1}), (0, 2, c_{2}), (1, -1, c_{2}), (1, 0, c_{1}), (1, 2, c_{1}), (2, 2, c_{2}), (2, 3, c_{1}).\nUsing the Nearest Neighbor-based Learning (k-NN) algorithm and Euclidean distance and 7 nearest neighbors, which class does the data point (x_{1} = 1, x_{2} = 1) belong to?",
      "ext": true,
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "c_{2}",
          "why": "Đúng: trong 7 láng giềng gần nhất (loại điểm xa nhất (2,3) thuộc c_{1} có khoảng cách sqrt(5)), có 4 điểm thuộc c_{2} và 3 điểm thuộc c_{1} nên chọn c_{2}."
        },
        {
          "id": "b",
          "text": "Undefined",
          "why": "Sai: 7 là số lẻ và không có hòa giữa 7 láng giềng (4 phiếu c_{2} vs 3 phiếu c_{1})."
        },
        {
          "id": "c",
          "text": "c_{1}",
          "why": "Sai: c_{1} chỉ có 3 điểm trong 7 láng giềng gần nhất (ít hơn 4 điểm của c_{2})."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Tính khoảng cách Euclid từ điểm truy vấn (1, 1) đến 8 điểm:\n- (0,1) [c_{1}]: 1; (1,0) [c_{1}]: 1; (1,2) [c_{1}]: 1\n- (0,2) [c_{2}]: sqrt(2) ≈ 1.414; (2,2) [c_{2}]: sqrt(2) ≈ 1.414\n- (-1,1) [c_{2}]: 2; (1,-1) [c_{2}]: 2\n- (2,3) [c_{1}]: sqrt(5) ≈ 2.236 (xa nhất, bị loại khi k = 7).\nTrong 7 láng giềng gần nhất có 4 điểm lớp c_{2} và 3 điểm lớp c_{1} → phân vào lớp c_{2}.",
      "ref": "Machine Learning and Data Mining - 3/ml3.pdf, p.7-8"
    },
    {
      "id": "e06-q22",
      "chapter": 10,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-06",
        "mle",
        "bayes"
      ],
      "dedupKey": "exam:e06-q22",
      "stem": "Maximum likelihood estimation can be used to",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "make inference/prediction for a new example/observation",
          "why": "MLE là nguyên lý ước lượng tham số mô hình từ dữ liệu huấn luyện, không tự thân là quy tắc suy diễn/dự đoán cho mẫu mới."
        },
        {
          "id": "b",
          "text": "explore the knowledge in a learned model",
          "why": "Sai: MLE không dùng để khám phá tri thức trong mô hình đã học."
        },
        {
          "id": "c",
          "text": "estimate the maximum likelihood of a model",
          "why": "Sai: MLE tìm bộ tham số làm cực đại hàm khả năng P(D | θ); mục đích không phải là ước lượng giá trị khả năng cực đại của mô hình."
        },
        {
          "id": "d",
          "text": "learn a model from a given training dataset",
          "why": "Đúng: MLE là phương pháp học/ước lượng tham số của mô hình từ tập dữ liệu huấn luyện cho trước."
        },
        {
          "id": "e",
          "text": "infer the correctness of a given model",
          "why": "Sai: MLE không chứng minh hay suy diễn tính đúng đắn của một mô hình."
        }
      ],
      "partial": true,
      "answer": [
        "d"
      ],
      "explanation": "Ước lượng hợp lý cực đại (MLE) tìm bộ tham số θ cực đại hóa hàm khả năng P(D | θ), tức là dùng để học một mô hình từ tập huấn luyện. Lưu ý: cách viết \"ước lượng khả năng cực đại của một mô hình\" khá mập mờ; ở đây chấm là sai, thống nhất với các đề khác có cùng câu này.",
      "ref": "Machine Learning and Data Mining - 3/ml3.pdf, p.8"
    },
    {
      "id": "e06-q23",
      "chapter": 10,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-06",
        "bayes"
      ],
      "dedupKey": "exam:e06-q23",
      "stem": "Posterior probability may refer to",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "the knowledge of our model",
          "why": "Diễn đạt chung chung, thiên về xác suất tiên nghiệm (prior) hơn là hậu nghiệm."
        },
        {
          "id": "b",
          "text": "probability of an observation given a model/hypothesis",
          "why": "Sai: P(data | model) là hàm hợp lý (likelihood), không phải xác suất hậu nghiệm."
        },
        {
          "id": "c",
          "text": "probability of a model/hypothesis given observed data",
          "why": "Đúng: xác suất hậu nghiệm (posterior) là P(model/hypothesis | observed data)."
        }
      ],
      "answer": [
        "c"
      ],
      "explanation": "Theo định lý Bayes, xác suất hậu nghiệm (posterior probability) là P(h | D) — xác suất của một mô hình/giả thuyết khi đã quan sát được dữ liệu D.",
      "ref": "Machine Learning and Data Mining - 3/ml3.pdf, p.8"
    },
    {
      "id": "e06-q24",
      "chapter": 10,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-06",
        "map",
        "bayes"
      ],
      "dedupKey": "exam:e06-q24",
      "stem": "What are wrong about Maximum A Posteriori (MAP) estimation?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "MAP needs not to know any knowledge about the parameters of a model",
          "why": "Phát biểu SAI (cần chọn): MAP bắt buộc phải có phân phối tiên nghiệm (prior — tri thức ban đầu về tham số)."
        },
        {
          "id": "b",
          "text": "MAP needs to know some knowledge about the parameters of a model",
          "why": "Phát biểu đúng: MAP sử dụng phân phối tiên nghiệm P(θ) biểu diễn tri thức về tham số."
        },
        {
          "id": "c",
          "text": "MAP can estimate the full posterior distribution from a training dataset",
          "why": "Phát biểu SAI (cần chọn): MAP chỉ cho ước lượng điểm (mode của phân phối hậu nghiệm), không ước lượng toàn bộ phân phối hậu nghiệm."
        },
        {
          "id": "d",
          "text": "MAP can be used to learn a model from a training dataset",
          "why": "Phát biểu đúng: MAP được dùng để học/ước lượng tham số mô hình từ dữ liệu huấn luyện."
        },
        {
          "id": "e",
          "text": "MAP can make inference or prediction for new examples",
          "why": "Phát biểu đúng: quy tắc quyết định MAP (argmax_{y} P(y | x)) được dùng để suy diễn/dự đoán nhãn cho mẫu mới."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "c"
      ],
      "explanation": "MAP yêu cầu phân phối tiên nghiệm (prior) về tham số (nên a sai) và chỉ tìm một điểm cực đại hóa xác suất hậu nghiệm chứ không tính toàn bộ phân phối hậu nghiệm như suy diễn Bayes đầy đủ (nên c sai).",
      "ref": "Machine Learning and Data Mining - 3/ml3.pdf, p.9"
    },
    {
      "id": "e06-q25",
      "chapter": 4,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-06",
        "decision-tree"
      ],
      "dedupKey": "exam:e06-q25",
      "stem": "The ID3 decision tree learning algorithm can be used for ...",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "regression",
          "why": "Sai: ID3 dùng Entropy và Information Gain cho nhãn lớp rời rạc, không dùng cho hồi quy."
        },
        {
          "id": "b",
          "text": "both classification and regression",
          "why": "Sai: CART mới dùng cho cả phân lớp và hồi quy; ID3 chỉ dùng cho phân lớp."
        },
        {
          "id": "c",
          "text": "neither classification nor regression",
          "why": "Sai vì ID3 là thuật toán học cây quyết định phân lớp kinh điển."
        },
        {
          "id": "d",
          "text": "classification",
          "why": "Đúng: thuật toán ID3 được thiết kế cho bài toán phân lớp (classification)."
        }
      ],
      "answer": [
        "d"
      ],
      "explanation": "Thuật toán ID3 chọn thuộc tính phân nhánh dựa trên Entropy và Information Gain, chỉ áp dụng cho bài toán phân lớp (classification) với thuộc tính và nhãn rời rạc.",
      "ref": "Machine Learning and Data Mining - 3/ml3.pdf, p.9"
    },
    {
      "id": "e06-q26",
      "chapter": 4,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-06",
        "decision-tree"
      ],
      "dedupKey": "exam:e06-q26",
      "stem": "Decision tree is ... algorithm.",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "a supervised learning",
          "why": "Đúng: cây quyết định cần dữ liệu có nhãn (phân lớp hoặc giá trị hồi quy) để tính tiêu chí phân nhánh."
        },
        {
          "id": "b",
          "text": "both a supervised and an unsupervised learning",
          "why": "Sai: cây quyết định chuẩn là thuật toán học có giám sát."
        },
        {
          "id": "c",
          "text": "neither a supervised nor an unsupervised learning",
          "why": "Sai."
        },
        {
          "id": "d",
          "text": "an unsupervised learning",
          "why": "Sai: học không giám sát không dùng nhãn đầu ra."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Cây quyết định (Decision tree) là thuật toán học có giám sát (supervised learning) vì quá trình xây dựng cây sử dụng nhãn lớp hoặc giá trị mục tiêu của tập huấn luyện.",
      "ref": "Machine Learning and Data Mining - 3/ml3.pdf, p.9"
    },
    {
      "id": "e06-q27",
      "chapter": 4,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-06",
        "decision-tree",
        "overfitting"
      ],
      "dedupKey": "exam:e06-q27",
      "stem": "Over-fitting in Decision Tree can be handled by ...",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Reducing the number of input attributes",
          "why": "Không phải hai phương pháp chính của cây quyết định trong slide IT3190 (pre-pruning và post-pruning/rule post-pruning), dù giảm đặc trưng có thể hỗ trợ giảm overfitting nói chung."
        },
        {
          "id": "b",
          "text": "Reducing the number of training examples",
          "why": "Sai: giảm số mẫu huấn luyện thường làm overfitting trầm trọng hơn."
        },
        {
          "id": "c",
          "text": "Stopping the growing of the decision tree earlier",
          "why": "Đúng: đây là tiền cắt tỉa (pre-pruning), dừng mở rộng cây sớm trước khi cây khớp cả nhiễu."
        },
        {
          "id": "d",
          "text": "Translating to a set of rules and pruning the rules",
          "why": "Đúng: chuyển cây thành tập luật và cắt tỉa luật (rule post-pruning, như trong C4.5) là kỹ thuật chống overfitting chuẩn."
        },
        {
          "id": "e",
          "text": "Growing a complete tree",
          "why": "Sai: phát triển cây đầy đủ đến khi lá hoàn toàn thuần nhất là nguyên nhân gây overfitting."
        }
      ],
      "partial": true,
      "answer": [
        "c",
        "d"
      ],
      "explanation": "Theo slide Cây quyết định (IT3190), hai cách chuẩn xử lý overfitting trong cây quyết định là dừng sớm quá trình phát triển cây (pre-pruning) và chuyển cây thành tập luật rồi cắt tỉa (rule post-pruning).",
      "ref": "Machine Learning and Data Mining - 3/ml3.pdf, p.10"
    },
    {
      "id": "e06-q28",
      "chapter": 4,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-06",
        "decision-tree"
      ],
      "dedupKey": "exam:e06-q28",
      "stem": "Which of the following are true about decision trees?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "They can be used only for regression.",
          "why": "Sai: cây quyết định dùng phổ biến cho cả phân lớp và hồi quy."
        },
        {
          "id": "b",
          "text": "Pruning usually achieves better test accuracy than stopping early.",
          "why": "Đúng: hậu cắt tỉa (post-pruning) thường cho độ chính xác kiểm tra tốt hơn tiền cắt tỉa (stopping early) vì tránh được hiệu ứng đường chân trời (horizon effect)."
        },
        {
          "id": "c",
          "text": "All data instances in each leaf must have the same class.",
          "why": "Sai: một nút lá có thể chứa nhiều lớp khác nhau (sau cắt tỉa, dừng sớm, hoặc khi các mẫu cùng đặc trưng nhưng khác nhãn) và dự đoán theo lớp đa số."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Hậu cắt tỉa (pruning) thường đạt độ chính xác trên tập kiểm tra tốt hơn dừng sớm (early stopping/pre-pruning), vì dừng sớm dễ bỏ lỡ những nhánh tách kết hợp hữu ích ở tầng sâu hơn.",
      "ref": "Machine Learning and Data Mining - 3/ml3.pdf, p.10"
    },
    {
      "id": "e06-q29",
      "chapter": 5,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-06",
        "neural-network"
      ],
      "dedupKey": "exam:e06-q29",
      "stem": "Which of the following are true of neural networks?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Optimize a linear objective function",
          "why": "Sai: hàm mục tiêu của mạng nơ-ron nhiều tầng là hàm phi tuyến (và không lồi) theo trọng số."
        },
        {
          "id": "b",
          "text": "Can only be trained with stochastic gradient descent",
          "why": "Sai: có thể huấn luyện bằng nhiều thuật toán tối ưu khác như Batch GD, Mini-batch GD, Adam, RMSProp, L-BFGS..."
        },
        {
          "id": "c",
          "text": "Can use a mix of different activation functions",
          "why": "Đúng: các tầng/nơ-ron khác nhau có thể dùng các hàm kích hoạt khác nhau (vd ReLU ở tầng ẩn, Sigmoid/Softmax ở tầng đầu ra)."
        },
        {
          "id": "d",
          "text": "Can be made to perform well even when the number of parameters/weights is much greater than the number of data points",
          "why": "Đúng: nhờ điều chuẩn (regularization), dropout, dừng sớm..., mạng nơ-ron quá tham số vẫn có thể tổng quát hóa tốt dù số trọng số lớn hơn nhiều số mẫu."
        }
      ],
      "partial": true,
      "answer": [
        "c",
        "d"
      ],
      "explanation": "Mạng nơ-ron có thể kết hợp nhiều hàm kích hoạt khác nhau giữa các tầng (c) và vẫn hoạt động/tổng quát hóa tốt ngay cả khi số tham số lớn hơn nhiều số điểm dữ liệu nếu áp dụng các kỹ thuật chống quá khớp phù hợp (d).",
      "ref": "Machine Learning and Data Mining - 3/ml3.pdf, p.10"
    },
    {
      "id": "e06-q30",
      "chapter": 5,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-06",
        "neural-network"
      ],
      "dedupKey": "exam:e06-q30",
      "stem": "What is activation function?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "It computes the output of the neural network",
          "why": "Sai: hàm kích hoạt hoạt động ở mức từng nơ-ron, không phải trực tiếp tính toàn bộ đầu ra mạng."
        },
        {
          "id": "b",
          "text": "It computes weighted sum of a neuron's input signals",
          "why": "Sai: tổng có trọng số là net input (z = sum w_{i} x_{i} + b), diễn ra trước hàm kích hoạt."
        },
        {
          "id": "c",
          "text": "It computes the output of a neuron given its net input",
          "why": "Đúng: hàm kích hoạt f(z) tính đầu ra của một nơ-ron từ đầu vào tổng hợp (net input z) của nó."
        },
        {
          "id": "d",
          "text": "It computes the output of a neuron given its input signals",
          "why": "Chưa chính xác bằng c: đầu vào trực tiếp của hàm kích hoạt là net input (sau khi đã lấy tổng có trọng số của các tín hiệu vào)."
        }
      ],
      "answer": [
        "c"
      ],
      "explanation": "Trong một nơ-ron nhân tạo, trước hết tín hiệu vào được tổ hợp thành đầu vào tổng hợp (net input z = w^{T} x + b), sau đó hàm kích hoạt f(z) tính đầu ra của nơ-ron dựa trên net input đó.",
      "ref": "Machine Learning and Data Mining - 3/ml3.pdf, p.11"
    },
    {
      "id": "e06-q31",
      "chapter": 5,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-06",
        "neural-network"
      ],
      "dedupKey": "exam:e06-q31",
      "stem": "A neural network can be seen as a non-linear function. Which is/are that function non-linear in?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Both input signal x and weights",
          "why": "Đúng: do có các hàm kích hoạt phi tuyến (và hợp thành qua nhiều tầng), đầu ra của mạng nơ-ron phi tuyến theo cả đầu vào x lẫn các trọng số w."
        },
        {
          "id": "b",
          "text": "The weights",
          "why": "Thiếu: mạng cũng phi tuyến theo tín hiệu đầu vào x."
        },
        {
          "id": "c",
          "text": "Input signal x",
          "why": "Thiếu: mạng cũng phi tuyến theo các trọng số (khác với hồi quy đa thức tuyến tính theo trọng số)."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Với các hàm kích hoạt phi tuyến và kiến trúc nhiều tầng, hàm biểu diễn bởi mạng nơ-ron là phi tuyến theo cả tín hiệu đầu vào x và các tham số trọng số w.",
      "ref": "Machine Learning and Data Mining - 3/ml3.pdf, p.11"
    },
    {
      "id": "e06-q32",
      "chapter": 5,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-06",
        "neural-network"
      ],
      "dedupKey": "exam:e06-q32",
      "stem": "When training a neural network, we are trying to search for ...",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "A function in the function family, which maps from an example to an output",
          "why": "Đúng: với kiến trúc mạng cố định, quá trình huấn luyện tìm một hàm cụ thể trong họ hàm biểu diễn ánh xạ từ mẫu đầu vào sang đầu ra."
        },
        {
          "id": "b",
          "text": "The best weights from the weight space",
          "why": "Đúng: cụ thể hơn, huấn luyện mạng là tìm bộ trọng số tối ưu trong không gian trọng số để cực tiểu hóa hàm mất mát."
        },
        {
          "id": "c",
          "text": "The hyper-parameter(s) that give best performance",
          "why": "Sai: tìm siêu tham số thuộc giai đoạn chọn mô hình (model selection / validation), không phải bước training với siêu tham số cố định."
        },
        {
          "id": "d",
          "text": "An estimate of the testing error",
          "why": "Sai: ước lượng sai số kiểm tra thuộc giai đoạn đánh giá mô hình (model assessment)."
        },
        {
          "id": "e",
          "text": "A configuration of the network architecture",
          "why": "Sai: chọn cấu hình kiến trúc mạng thuộc bước thiết kế/chọn mô hình trước khi huấn luyện."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "b"
      ],
      "explanation": "Khi huấn luyện (training) một mạng nơ-ron với kiến trúc và siêu tham số đã cho, ta tìm bộ trọng số tốt nhất trong không gian trọng số (b), điều này tương đương với việc chọn ra một hàm trong họ hàm giả thuyết ánh xạ từ mẫu đầu vào đến đầu ra (a).",
      "ref": "Machine Learning and Data Mining - 3/ml3.pdf, p.11"
    },
    {
      "id": "e06-q33",
      "chapter": 8,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-06",
        "clustering"
      ],
      "dedupKey": "exam:e06-q33",
      "stem": "A cluster is",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "A group of similar objects that differ significantly from other objects in a different group",
          "why": "Đúng: định nghĩa chuẩn của cụm (độ tương tự nội cụm cao, độ tương tự liên cụm thấp)."
        },
        {
          "id": "b",
          "text": "Symbolic representation of facts or ideas from which information can potentially be extracted",
          "why": "Đây là định nghĩa của dữ liệu (data), không phải cụm."
        },
        {
          "id": "c",
          "text": "A group of similar or different objects",
          "why": "Sai vì cụm đòi hỏi các đối tượng trong cùng nhóm phải tương tự nhau và khác biệt với nhóm khác."
        },
        {
          "id": "d",
          "text": "Operation on a database to transform or simplify data in order to prepare it for a machine learning or data mining algorithm",
          "why": "Đây là tiền xử lý/biến đổi dữ liệu."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Một cụm (cluster) là tập hợp các đối tượng tương tự nhau trong cùng nhóm và khác biệt đáng kể so với các đối tượng thuộc những nhóm khác.",
      "ref": "Machine Learning and Data Mining - 3/ml3.pdf, p.12"
    },
    {
      "id": "e06-q34",
      "chapter": 8,
      "type": "single",
      "level": 3,
      "tags": [
        "exam-06",
        "clustering",
        "k-means"
      ],
      "dedupKey": "exam:e06-q34",
      "stem": "Consider the following dataset: A = (0; 2), B = (0; 1) and C = (1; 0). The K-means algorithm (with the Euclidean distance) is initialized with centers at A and B. Upon convergence, the two centers will be at",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "C and the midpoint of AB",
          "why": "Sai: ngay vòng đầu B gần tâm B (d=0) và C gần B hơn A (sqrt(2) < sqrt(5)) nên B và C gom thành một cụm."
        },
        {
          "id": "b",
          "text": "A and B",
          "why": "Sai: sau khi C được gán vào cụm của B, tâm thứ hai cập nhật thành trung điểm BC = (0.5, 0.5)."
        },
        {
          "id": "c",
          "text": "A and C",
          "why": "Sai: B và C cùng cụm nên tâm là trung điểm BC chứ không phải C."
        },
        {
          "id": "d",
          "text": "A and the midpoint of BC",
          "why": "Đúng: vòng 1 gán A vào C1, B và C vào C2 → tâm mới là A(0,2) và trung điểm BC = (0.5, 0.5); vòng 2 phân cụm không đổi nên hội tụ."
        }
      ],
      "answer": [
        "d"
      ],
      "explanation": "Khởi tạo m1 = A(0, 2), m2 = B(0, 1):\n- Vòng 1: d(A,m1)=0 < d(A,m2)=1 ⇒ A ∈ C1; d(B,m2)=0 < d(B,m1)=1 ⇒ B ∈ C2; d(C,m2)=sqrt(2) < d(C,m1)=sqrt(5) ⇒ C ∈ C2.\n- Cập nhật tâm: m1 = A(0, 2), m2 = trung điểm BC = (0.5, 0.5).\n- Vòng 2: A vẫn gần m1 nhất (0 < sqrt(2.5)); B và C vẫn gần m2 nhất (sqrt(0.5) < 1 và sqrt(0.5) < sqrt(5)). Thuật toán hội tụ với hai tâm tại A và trung điểm của BC.",
      "ref": "Machine Learning and Data Mining - 3/ml3.pdf, p.12"
    },
    {
      "id": "e06-q35",
      "chapter": 8,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-06",
        "clustering",
        "k-means"
      ],
      "dedupKey": "exam:e06-q35",
      "stem": "You want to cluster 7 points into 3 clusters using the k-Means clustering algorithm (with the Euclidean distance). Suppose after the first iteration, clusters C1, C2 and C3 contain the following two-dimensional points: C1 contains the 2 points {(0,6), (6,0)}, C2 contains the 3 points {(2,2), (4,4), (6,6)}, and C3 contains the 2 points {(5,5), (7,7)} What are the cluster centers computed for these 3 clusters?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "C1: (3,3), C2: (4,4), C3: (6,6)",
          "why": "Đúng: trung bình cộng tọa độ lần lượt là ((0+6)/2, (6+0)/2) = (3,3), ((2+4+6)/3, (2+4+6)/3) = (4,4), và ((5+7)/2, (5+7)/2) = (6,6)."
        },
        {
          "id": "b",
          "text": "C1: (6,6), C2: (12,12), C3: (12,12)",
          "why": "Sai: đây là tổng tọa độ chưa chia cho số điểm trong từng cụm."
        },
        {
          "id": "c",
          "text": "C1: (0,0), C2: (48,48), C3: (35,35)",
          "why": "Sai: đây là tích các tọa độ thay vì trung bình cộng."
        },
        {
          "id": "d",
          "text": "C1: (3,3), C2: (6,6), C3: (12,12)",
          "why": "Sai: tính sai tâm của C2 (chia 2 thay vì 3) và C3 (chưa chia 2)."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Trong K-means, tâm mỗi cụm là trung bình cộng các điểm thuộc cụm đó:\n- C1: ((0+6)/2, (6+0)/2) = (3, 3)\n- C2: ((2+4+6)/3, (2+4+6)/3) = (4, 4)\n- C3: ((5+7)/2, (5+7)/2) = (6, 6).",
      "ref": "Machine Learning and Data Mining - 3/ml3.pdf, p.13"
    },
    {
      "id": "e06-q36",
      "chapter": 12,
      "type": "multi",
      "level": 1,
      "tags": [
        "exam-06",
        "association-rules",
        "apriori"
      ],
      "dedupKey": "exam:e06-q36",
      "stem": "What does the Apriori algorithm do?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "prune rules whose support are lower than minimum support (minsup)",
          "why": "Đúng: Apriori loại bỏ (tỉa) các tập phổ biến/luật có độ hỗ trợ thấp hơn ngưỡng minsup."
        },
        {
          "id": "b",
          "text": "prune rules whose sup are higher than minimum support (minsup)",
          "why": "Sai: các tập/luật có support >= minsup mới được giữ lại, không bị tỉa."
        },
        {
          "id": "c",
          "text": "generate rules whose confidence are lower than minimum confidence (minconf)",
          "why": "Sai: luật có độ tin cậy thấp hơn minconf bị loại bỏ."
        },
        {
          "id": "d",
          "text": "generate rules whose confidence are higher than minimum confidence (minconf)",
          "why": "Đúng: từ các tập phổ biến, Apriori sinh ra các luật kết hợp có độ tin cậy đạt ngưỡng minconf trở lên."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "d"
      ],
      "explanation": "Thuật toán Apriori gồm hai giai đoạn chính: tỉa các tập hạng mục/luật có support < minsup để tìm tập phổ biến (a), sau đó sinh các luật kết hợp có confidence >= minconf (d).",
      "ref": "Machine Learning and Data Mining - 3/ml3.pdf, p.13"
    },
    {
      "id": "e06-q37",
      "chapter": 12,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-06",
        "association-rules"
      ],
      "dedupKey": "exam:e06-q37",
      "stem": "What does it mean by support count of itemset A?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Total number of transactions not containing A",
          "why": "Sai: support count đếm các giao dịch CÓ chứa A."
        },
        {
          "id": "b",
          "text": "Number of transactions not containing A / Total number of transactions",
          "why": "Sai cả tử số (không chứa A) lẫn khái niệm (tỷ lệ thay vì số đếm)."
        },
        {
          "id": "c",
          "text": "Number of transactions containing A / Total number of transactions",
          "why": "Sai: đây là độ hỗ trợ tương đối (relative support), không phải support count."
        },
        {
          "id": "d",
          "text": "Total number of transactions containing A",
          "why": "Đúng: support count (số đếm hỗ trợ) của tập hạng mục A là tổng số giao dịch chứa A."
        }
      ],
      "answer": [
        "d"
      ],
      "explanation": "Support count (tần suất/số đếm hỗ trợ) của tập hạng mục A là tổng số giao dịch trong cơ sở dữ liệu có chứa A. Khi chia cho tổng số giao dịch thì ta thu được relative support (độ hỗ trợ tương đối).",
      "ref": "Machine Learning and Data Mining - 3/ml3.pdf, p.13"
    }
  ]
});
