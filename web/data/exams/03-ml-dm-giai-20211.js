/* Sinh tự động từ quiz-json/03-ml-dm-giai-20211.json bằng web/tools/build-exams.js, không sửa tay. */
DATA.addExam({
  "id": "exam-03",
  "title": "Đề thi trắc nghiệm ML & DM có lời giải (2021.1 – 44 câu)",
  "sourceFile": "ML_DM-giai.pdf",
  "description": "Nguồn: ML_DM-giai.pdf.",
  "questions": [
    {
      "id": "e03-q01",
      "chapter": 8,
      "type": "single",
      "level": 3,
      "tags": [
        "exam-03",
        "kmeans",
        "clustering"
      ],
      "dedupKey": "exam:e03-q01",
      "stem": "Cho tập dữ liệu gồm các điểm dữ liệu sau: A = (0; 2), B = (0; 1) và C = (1; 0). Thuật toán K-means (với khoảng cách Euclid) với 2 cụm và tâm cụm được khởi tạo tại A và B. Khi hội tụ, tâm cụm sẽ là",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "A và C",
          "why": "B và C nằm chung một cụm nên tâm cụm thứ hai là trung điểm BC = (0.5; 0.5), không phải C."
        },
        {
          "id": "b",
          "text": "A và trung điểm BC",
          "why": "Ở vòng 1: A thuộc cụm 1 (tâm A), B và C gần B hơn nên thuộc cụm 2. Tâm mới là A = (0; 2) và trung điểm BC = (0.5; 0.5); ở vòng 2 gán cụm không đổi nên hội tụ."
        },
        {
          "id": "c",
          "text": "C và trung điểm AB",
          "why": "C gần B (√2) hơn A (√5), còn B có khoảng cách tới tâm B bằng 0 nên B thuộc cùng cụm với C, không phải với A."
        },
        {
          "id": "d",
          "text": "A và B",
          "why": "Sau vòng 1, cụm 2 gồm {B, C} nên tâm cụm 2 dịch từ B sang trung điểm BC = (0.5; 0.5)."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Khởi tạo m_{1} = A = (0; 2), m_{2} = B = (0; 1).\n- Vòng 1: d(A, m_{1}) = 0 < d(A, m_{2}) = 1 ⇒ A ∈ C_{1}; d(B, m_{2}) = 0 < d(B, m_{1}) = 1 ⇒ B ∈ C_{2}; d(C, m_{1}) = √5 ≈ 2.24 > d(C, m_{2}) = √2 ≈ 1.41 ⇒ C ∈ C_{2}.\n- Cập nhật tâm: m_{1} = A = (0; 2), m_{2} = (B + C)/2 = (0.5; 0.5).\n- Vòng 2: d(A, m_{1}) = 0 < d(A, m_{2}) = √2.5; d(B, m_{2}) = √0.5 < d(B, m_{1}) = 1; d(C, m_{2}) = √0.5 < d(C, m_{1}) = √5. Phân cụm giữ nguyên nên thuật toán hội tụ tại A và trung điểm BC.",
      "ref": "ML_DM-giai.pdf, tr.1"
    },
    {
      "id": "e03-q02",
      "chapter": 5,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-03",
        "neural-network"
      ],
      "dedupKey": "exam:e01-q02",
      "stem": "Trong mạng nơ-ron, đâu là lợi ích của hàm kích hoạt ReLU so với hàm kích hoạt Sigmoid?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "ReLUs chấp nhận tính toán lan truyền ngược gradient nhanh hơn",
          "why": "Đạo hàm của ReLU đơn giản (0 hoặc 1) và không bị bão hòa ở miền dương, giúp tránh tiêu biến đạo hàm và lan truyền ngược nhanh hơn Sigmoid."
        },
        {
          "id": "b",
          "text": "ReLUs có thể sử dụng cho tầng đầu ra, trong khi hàm sigmoid thì không thể",
          "why": "Sai: Sigmoid rất phổ biến ở tầng đầu ra cho bài toán phân lớp nhị phân (đầu ra xác suất trong (0, 1))."
        },
        {
          "id": "c",
          "text": "ReLUs chấp nhận mô hình học một đường quyết định phi tuyến",
          "why": "Cả ReLU và Sigmoid đều là hàm kích hoạt phi tuyến nên đây không phải lợi ích riêng của ReLU."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "ReLU(z) = max(0, z) có đạo hàm bằng 1 khi z > 0 và 0 khi z < 0, không bị bão hòa gradient ở miền dương và chi phí tính đạo hàm rất nhỏ so với hàm mũ của Sigmoid, giúp lan truyền ngược nhanh hơn.",
      "ref": "ML_DM-giai.pdf, tr.1"
    },
    {
      "id": "e03-q03",
      "chapter": 4,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-03",
        "decision-tree"
      ],
      "dedupKey": "exam:e03-q03",
      "stem": "Cây quyết định ...",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "không phải là phương pháp học có giám sát và cũng không phải là phương pháp học không giám sát",
          "why": "Cây quyết định sử dụng dữ liệu huấn luyện có nhãn nên thuộc học có giám sát."
        },
        {
          "id": "b",
          "text": "là một phương pháp học có giám sát và cũng là một phương pháp học không giám sát",
          "why": "Cây quyết định yêu cầu biến mục tiêu (nhãn lớp hoặc giá trị hồi quy), không phải học không giám sát."
        },
        {
          "id": "c",
          "text": "là một phương pháp học có giám sát",
          "why": "Đúng: cây quyết định (phân loại hoặc hồi quy) học từ tập dữ liệu có nhãn đầu ra."
        },
        {
          "id": "d",
          "text": "là một phương pháp học không giám sát",
          "why": "Sai: học không giám sát (như K-means, Apriori) không dùng nhãn đầu ra."
        }
      ],
      "answer": [
        "c"
      ],
      "explanation": "Cây quyết định (Decision Tree) là phương pháp học có giám sát, sử dụng nhãn của tập huấn luyện để tính tiêu chí phân chia (Entropy/Information Gain, Gini, MSE).",
      "ref": "ML_DM-giai.pdf, tr.1"
    },
    {
      "id": "e03-q04",
      "chapter": 10,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-03",
        "intro",
        "data"
      ],
      "dedupKey": "exam:e03-q04",
      "stem": "Một biến quan sát được có thể biểu diễn",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "bất kể thứ gì",
          "why": "Biến quan sát được (observed variable) chỉ biểu diễn những sự kiện/đại lượng có thể đo đạc hoặc quan sát được, không bao gồm biến ẩn."
        },
        {
          "id": "b",
          "text": "một sự kiện mà không thể quan sát được",
          "why": "Đó là định nghĩa của biến ẩn (latent/hidden variable), không phải biến quan sát được."
        },
        {
          "id": "c",
          "text": "một sự kiện mà có thể quan sát được hoặc không",
          "why": "Biến quan sát được phải thực sự quan sát/đo được trong thực tế."
        },
        {
          "id": "d",
          "text": "một sự kiện mà có thể quan sát được trong thực tế",
          "why": "Đúng theo định nghĩa biến quan sát được (observed variable) trong thống kê và học máy."
        }
      ],
      "answer": [
        "d"
      ],
      "explanation": "Biến quan sát được (observed variable) biểu diễn một đại lượng hoặc sự kiện có thể trực tiếp đo đạc, ghi nhận được trong thực tế (đối lập với biến ẩn/latent variable).",
      "ref": "ML_DM-giai.pdf, tr.1"
    },
    {
      "id": "e03-q05",
      "chapter": 4,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-03",
        "decision-tree"
      ],
      "dedupKey": "exam:e01-q21",
      "stem": "Hàm đánh giá nào để chọn thuộc tính kiểm tra là phù hợp nhất đối với các biến (thuộc tính) kiểu định danh có nhiều giá trị?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Entropy",
          "why": "Entropy chỉ đo độ hỗn tạp của một tập dữ liệu, không tự chuẩn hóa theo số nhánh phân chia của thuộc tính."
        },
        {
          "id": "b",
          "text": "Gain Ratio",
          "why": "Gain Ratio (dùng trong C4.5) chia Information Gain cho SplitInformation, giúp khử thiên vị đối với các thuộc tính định danh có nhiều giá trị."
        },
        {
          "id": "c",
          "text": "Information Gain",
          "why": "Information Gain bị thiên vị mạnh về phía các thuộc tính có nhiều giá trị (ví dụ mã định danh ID cho IG tối đa nhưng không tổng quát hóa được)."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Information Gain có nhược điểm thiên vị các thuộc tính nhiều giá trị. Gain Ratio = Gain(S, A) / SplitInfo(S, A) chuẩn hóa theo độ phân tán giá trị của thuộc tính A nên phù hợp nhất cho thuộc tính định danh nhiều giá trị.",
      "ref": "ML_DM-giai.pdf, tr.1"
    },
    {
      "id": "e03-q06",
      "chapter": 8,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-03",
        "kmeans",
        "clustering"
      ],
      "dedupKey": "exam:e03-q06",
      "stem": "Cho trước tập dữ liệu không có nhãn gồm N điểm dữ liệu: {x_{1}, x_{2}, ..., x_{N}}. Chúng ta chạy K-means với 50 lần khởi tạo ngẫu nhiên tâm cụm khác nhau (luôn với cùng số lượng tâm cụm K) và thu được 50 bộ tâm cụm khác nhau. Đâu là cách được gợi ý cho việc chọn 1 kết quả từ 50 kết quả trên để sử dụng?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Chỉ có cách duy nhất để chọn là yêu cầu dữ liệu phải có nhãn y_{i}",
          "why": "K-means là học không giám sát và có hàm mục tiêu nội tại (tổng bình phương khoảng cách đến tâm cụm), không cần nhãn."
        },
        {
          "id": "b",
          "text": "Chọn kết quả mà (1/N) · Σ_{i=1}^{N} ||x_{i} - m_{z_{i}}||^{2} đạt giá trị nhỏ nhất trong 50 lần, với m_{z_{i}} là tâm cụm mà x_{i} được gán vào.",
          "why": "Đúng: K-means chỉ hội tụ về cực tiểu địa phương, nên ta chạy nhiều lần khởi tạo và chọn lần có giá trị hàm méo (distortion/SSE) nhỏ nhất."
        },
        {
          "id": "c",
          "text": "Luôn chọn lần cuối cùng (thứ 50), vì lần này có khả năng đã hội tụ thành một giải pháp tốt",
          "why": "50 lần khởi tạo ngẫu nhiên là độc lập nhau, lần thứ 50 không có lý do gì tốt hơn các lần trước."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Hàm mục tiêu của K-means là cực tiểu hóa hàm méo (distortion): J = (1/N) · Σ_{i=1}^{N} ||x_{i} - m_{z_{i}}||^{2}. Do K-means nhạy cảm với khởi tạo và dễ mắc kẹt ở cực tiểu địa phương, cách chuẩn là chọn lần chạy có giá trị hàm mục tiêu nhỏ nhất trong 50 lần.",
      "ref": "ML_DM-giai.pdf, tr.1"
    },
    {
      "id": "e03-q07",
      "chapter": 13,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-03",
        "overfitting",
        "evaluation"
      ],
      "dedupKey": "exam:e03-q07",
      "stem": "Hãy chọn phát biểu đúng về Quá khớp (Overfitting)",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Một hàm được gọi là bị quá khớp so với hàm khác nếu nó xấp xỉ kém chính xác hơn trên tập dữ liệu huấn luyện, nhưng chính xác hơn khi phán đoán các dữ liệu trong tương lai",
          "why": "Đây là trường hợp ngược lại: hàm này tổng quát hóa tốt hơn chứ không bị quá khớp."
        },
        {
          "id": "b",
          "text": "Một hàm được gọi là bị quá khớp so với hàm khác nếu nó xấp xỉ kém chính xác hơn trên tập dữ liệu huấn luyện và phán đoán các dữ liệu trong tương lai kém chính xác hơn",
          "why": "Kém trên cả tập huấn luyện lẫn dữ liệu tương lai là biểu hiện của kém khớp (underfitting), không phải quá khớp."
        },
        {
          "id": "c",
          "text": "Một hàm được gọi là bị quá khớp so với hàm khác nếu nó xấp xỉ chính xác hơn trên tập dữ liệu huấn luyện, nhưng kém chính xác hơn khi phán đoán các dữ liệu trong tương lai",
          "why": "Đúng theo định nghĩa quá khớp (overfitting): khớp rất sát dữ liệu huấn luyện (kể cả nhiễu) nhưng tổng quát hóa kém trên dữ liệu mới."
        },
        {
          "id": "d",
          "text": "Tất cả các lựa chọn khác là sai",
          "why": "Sai vì lựa chọn c là định nghĩa chuẩn của overfitting."
        }
      ],
      "answer": [
        "c"
      ],
      "explanation": "Giả thuyết h được gọi là quá khớp (overfit) so với h' nếu h có sai số nhỏ hơn (chính xác hơn) trên tập huấn luyện nhưng lại có sai số lớn hơn (kém chính xác hơn) trên toàn bộ phân bố dữ liệu tương lai.",
      "ref": "ML_DM-giai.pdf, tr.2"
    },
    {
      "id": "e03-q08",
      "chapter": 3,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-03",
        "linear-regression"
      ],
      "dedupKey": "exam:e03-q08",
      "stem": "Phương pháp bình phương tối thiểu chỉ có thể áp dụng được khi hàm hồi quy có độ lệch (slope/bias) dương?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "True",
          "why": "Sai: phương pháp bình phương tối thiểu (OLS) không ràng buộc dấu của hệ số góc hay hệ số tự do."
        },
        {
          "id": "b",
          "text": "False",
          "why": "Đúng: các hệ số hồi quy w_{0}, w_{1}, ..., w_{n} trong bình phương tối thiểu có thể nhận bất kỳ giá trị thực nào (âm, dương hoặc bằng 0)."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Phương pháp bình phương tối thiểu cực tiểu hóa tổng bình phương sai số trên toàn không gian thực R^{n+1}, hoàn toàn không yêu cầu độ lệch hay hệ số góc phải dương.",
      "ref": "ML_DM-giai.pdf, tr.2"
    },
    {
      "id": "e03-q09",
      "chapter": 6,
      "type": "multi",
      "level": 3,
      "tags": [
        "exam-03",
        "svm"
      ],
      "dedupKey": "exam:e01-q08",
      "stem": "Những phát biểu nào sau đây là SAI khi huấn luyện bộ phân loại SVM tuyến tính từ một tập huấn luyện kích thước m?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Có thể không có vector hỗ trợ",
          "why": "SAI: với bài toán phân lớp nhị phân có cả 2 lớp, luôn tồn tại ít nhất 2 vector hỗ trợ (ít nhất 1 mẫu mỗi lớp để thỏa Σ α_{i} y_{i} = 0 và w ≠ 0)."
        },
        {
          "id": "b",
          "text": "Số lượng vector hỗ trợ phụ thuộc vào chọn hằng số phạt C",
          "why": "Đúng: trong soft-margin SVM, C điều chỉnh độ rộng lề và số mẫu nằm trong/trên lề nên ảnh hưởng trực tiếp đến số lượng vector hỗ trợ."
        },
        {
          "id": "c",
          "text": "Số lượng vector hỗ trợ phụ thuộc vào m",
          "why": "Đúng: số lượng vector hỗ trợ bị chặn trên bởi m và trong trường hợp tổng quát (đặc biệt với soft-margin SVM có nhiễu) thay đổi/tăng theo kích thước tập huấn luyện m."
        },
        {
          "id": "d",
          "text": "Bộ phân loại học được có thể đưa ra dự đoán sai cho tất cả tập dữ liệu huấn luyện",
          "why": "SAI: nghiệm tối ưu của SVM tuyến tính không thể phân loại sai 100% tập huấn luyện (chỉ cần chọn siêu phẳng phù hợp hoặc đổi dấu sẽ có ít nhất một nửa số mẫu đúng)."
        },
        {
          "id": "e",
          "text": "Số lượng vector hỗ trợ độc lập với m",
          "why": "SAI: số lượng vector hỗ trợ phụ thuộc vào tập huấn luyện và kích thước m, không thể độc lập hoàn toàn với m."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "d",
        "e"
      ],
      "explanation": "Đề hỏi các phát biểu SAI:\n- (a) SAI: luôn cần ít nhất 2 vector hỗ trợ.\n- (d) SAI: SVM tối ưu không thể dự đoán sai toàn bộ tập huấn luyện.\n- (e) SAI: số vector hỗ trợ phụ thuộc vào m (đối lập với (c) đúng).\n- Lưu ý: Trong ảnh nguồn, người làm đánh dấu nhầm (a, c, d) thay vì (a, d, e).",
      "ref": "ML_DM-giai.pdf, tr.2"
    },
    {
      "id": "e03-q10",
      "chapter": 6,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-03",
        "svm"
      ],
      "dedupKey": "exam:e01-q13",
      "stem": "Với soft-margin SVM, những mẫu nào sẽ có giá trị ξ_{i} khác 0?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Tất cả các mẫu nằm trên siêu phẳng lề",
          "why": "Mẫu nằm đúng trên siêu phẳng lề thỏa y_{i}(w^{T}x_{i} + b) = 1 nên ξ_{i} = 0."
        },
        {
          "id": "b",
          "text": "Tất cả các mẫu nằm ngoài lề",
          "why": "Mẫu nằm ngoài lề (phía phân loại đúng) thỏa y_{i}(w^{T}x_{i} + b) > 1 nên ξ_{i} = 0."
        },
        {
          "id": "c",
          "text": "Tất cả các mẫu bị sai lớp",
          "why": "Đúng: mẫu bị phân loại sai có y_{i}(w^{T}x_{i} + b) < 0 nên ξ_{i} > 1 > 0."
        },
        {
          "id": "d",
          "text": "Tất cả các mẫu nằm bên trong lề",
          "why": "Đúng: mẫu nằm bên trong vùng lề (dù đúng phía siêu phẳng quyết định) có 0 < y_{i}(w^{T}x_{i} + b) < 1 nên 0 < ξ_{i} < 1 (khác 0)."
        }
      ],
      "partial": true,
      "answer": [
        "c",
        "d"
      ],
      "explanation": "Trong soft-margin SVM với ràng buộc y_{i}(w^{T}x_{i} + b) ≥ 1 - ξ_{i} và ξ_{i} ≥ 0: các mẫu nằm đúng trên lề hoặc ngoài lề (phía đúng) có ξ_{i} = 0; các mẫu nằm bên trong lề (0 < ξ_{i} < 1) hoặc bị sai lớp (ξ_{i} > 1) đều có ξ_{i} > 0.",
      "ref": "ML_DM-giai.pdf, tr.2"
    },
    {
      "id": "e03-q11",
      "chapter": 3,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-03",
        "linear-regression"
      ],
      "dedupKey": "exam:e03-q11",
      "stem": "Trong hồi quy tuyến tính, ta thường muốn tìm một hàm f(x; w) = w_{0} + w_{1}x_{1} + ... + w_{n}x_{n} từ không gian hàm F, trong đó w = (w_{0}, w_{1}, ..., w_{n}) thuộc một không gian tham số W. Ta có thể nói gì về F và W?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Chúng có thể giao nhau",
          "why": "F chứa các hàm số (ánh xạ R^{n} → R), còn W = R^{n+1} chứa các vector số thực; hai tập này khác bản chất phần tử nên không giao nhau."
        },
        {
          "id": "b",
          "text": "Chúng không giao nhau",
          "why": "Đúng: mỗi phần tử của F là một hàm số f(·; w), còn mỗi phần tử của W là một vector tham số w ∈ R^{n+1}; chúng tương ứng 1-1 nhưng là hai tập rời nhau (F ∩ W = ∅)."
        },
        {
          "id": "c",
          "text": "Chúng là một",
          "why": "Sai: không gian hàm và không gian tham số có sự tương ứng (đẳng cấu) nhưng không phải là cùng một tập hợp."
        },
        {
          "id": "d",
          "text": "Ta không thể nói chúng giao nhau hay không giao nhau",
          "why": "Sai: vì bản chất phần tử của F (hàm) và W (vector tham số) đã xác định rõ là khác loại nên chắc chắn không giao nhau."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Không gian hàm F gồm các hàm tuyến tính f: R^{n} → R, còn không gian tham số W = R^{n+1} gồm các vector hệ số w = (w_{0}, ..., w_{n}). Dù có song ánh giữa W và F, về mặt tập hợp chúng không giao nhau (F ∩ W = ∅).\n- Lưu ý: Trong ảnh nguồn có đánh dấu nhỏ ở (d) kèm dấu X lớn (đánh dấu sai).",
      "ref": "ML_DM-giai.pdf, tr.2"
    },
    {
      "id": "e03-q12",
      "chapter": 3,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-03",
        "linear-regression"
      ],
      "dedupKey": "exam:e03-q12",
      "stem": "Mô hình hồi quy sau đây thuộc lớp nào? f(x) = w_{0} + w_{1}x_{1} + ... + w_{n}x_{n} trong đó w_{0}, w_{1}, ..., w_{n} là các hệ số hồi quy",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Mô hình tuyến tính",
          "why": "Đúng: f(x) là tổ hợp tuyến tính theo cả tham số w và các biến đầu vào x_{i}."
        },
        {
          "id": "b",
          "text": "Mô hình phi tuyến",
          "why": "Sai: không có hàm phi tuyến nào tác động lên tham số w hay biến x."
        },
        {
          "id": "c",
          "text": "Mô hình phi tham số",
          "why": "Sai: đây là mô hình tham số với số tham số cố định là n + 1."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Hàm f(x) = w_{0} + w_{1}x_{1} + ... + w_{n}x_{n} tuyến tính theo các tham số hồi quy w_{0}, ..., w_{n} (và cũng tuyến tính theo x), nên thuộc lớp mô hình tuyến tính.",
      "ref": "ML_DM-giai.pdf, tr.2"
    },
    {
      "id": "e03-q13",
      "chapter": 2,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-03",
        "data",
        "statistics"
      ],
      "dedupKey": "exam:e03-q13",
      "stem": "Định nghĩa \"mode\" là gì?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "giá trị lặp lại nhiều nhất",
          "why": "Đúng: mode (yếu vị) là giá trị xuất hiện với tần suất lớn nhất trong tập dữ liệu."
        },
        {
          "id": "b",
          "text": "giá trị trung bình",
          "why": "Đó là mean (trung bình cộng), không phải mode."
        },
        {
          "id": "c",
          "text": "giá trị nằm ở giữa",
          "why": "Đó là median (trung vị), không phải mode."
        },
        {
          "id": "d",
          "text": "độ phân tách dữ liệu",
          "why": "Độ phân tán/phân tách là phương sai, độ lệch chuẩn hoặc khoảng tứ phân vị (IQR)."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Trong thống kê mô tả, mode là giá trị xuất hiện nhiều lần nhất (có tần suất cao nhất) trong tập dữ liệu.",
      "ref": "ML_DM-giai.pdf, tr.3"
    },
    {
      "id": "e03-q14",
      "chapter": 5,
      "type": "multi",
      "level": 3,
      "tags": [
        "exam-03",
        "neural-network",
        "overfitting"
      ],
      "dedupKey": "exam:e01-q22",
      "stem": "Minh đang sử dụng một mạng nơ-ron nhiều tầng và nhận thấy rằng lỗi huấn luyện đang giảm và hội tụ tới một cực tiểu cục bộ. Sau đó, khi Minh kiểm tra trên dữ liệu mới, lỗi cao bất thường. Có lẽ những điều gì đang xảy ra và chúng ta khuyên Minh nên làm gì?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Sử dụng cùng dữ liệu huấn luyện nhưng thêm nhiều tầng ẩn hơn",
          "why": "Sai: lỗi train thấp nhưng lỗi test cao là dấu hiệu overfitting; thêm tầng ẩn sẽ tăng độ phức tạp và làm overfitting nghiêm trọng hơn."
        },
        {
          "id": "b",
          "text": "Kích thước dữ liệu huấn luyện không đủ lớn. Thu thập một dữ liệu lớn hơn và huấn luyện lại nó.",
          "why": "Đúng: thu thập thêm dữ liệu huấn luyện là một trong những cách hiệu quả nhất để giảm overfitting."
        },
        {
          "id": "c",
          "text": "Sử dụng cách khởi tạo khác và huấn luyện mạng nhiều lần. Sử dụng kết quả dự đoán trung bình của các mạng đã được huấn luyện để đưa ra dự đoán cho dữ liệu kiểm thử",
          "why": "Đúng: kết hợp (ensemble/averaging) nhiều mạng huấn luyện từ các khởi tạo khác nhau giúp giảm phương sai và giảm rủi ro mắc kẹt cực tiểu cục bộ kém."
        },
        {
          "id": "d",
          "text": "Thử nghiệm với các tốc độ học khác nhau (learning rate) và bổ sung thêm thành phần hiệu chỉnh (regularization) vào hàm mục tiêu",
          "why": "Đúng: bổ sung regularization (L2/weight decay, dropout) giúp chống overfitting, đồng thời điều chỉnh learning rate giúp tìm nghiệm tổng quát hóa tốt hơn."
        }
      ],
      "partial": true,
      "answer": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Lỗi huấn luyện thấp nhưng lỗi trên dữ liệu mới cao bất thường là hiện tượng quá khớp (overfitting) hoặc rơi vào cực tiểu cục bộ kém tổng quát. Các biện pháp hợp lý gồm: thu thập thêm dữ liệu (b), lấy trung bình dự đoán từ nhiều lần khởi tạo/huấn luyện (c), và thêm regularization kết hợp chỉnh learning rate (d). Thêm tầng ẩn trên cùng dữ liệu (a) chỉ làm quá khớp nặng hơn.",
      "ref": "ML_DM-giai.pdf, tr.3"
    },
    {
      "id": "e03-q15",
      "chapter": 3,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-03",
        "linear-regression",
        "regularization"
      ],
      "dedupKey": "exam:e03-q15",
      "stem": "Hồi quy Ridge sẽ tìm:\n```math\nw* = arg min_{w} Σ_{i=1}^{M} (y_{i} - w_{0} - w_{1}x_{i1} - ... - w_{n}x_{in})^{2} + λ||w||_{2}^{2}\n```\nkhi cần học một hàm từ một tập học {(x_{1}, y_{1}), ..., (x_{M}, y_{M})}. Tham số λ gợi ý điều gì?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Khi λ → +∞, hàm học được sẽ có xu hướng bị underfitting",
          "why": "Đúng: λ rất lớn ép các trọng số w → 0, mô hình trở nên quá đơn giản (bias cao) nên dễ bị underfitting."
        },
        {
          "id": "b",
          "text": "Khi λ → +∞, hàm học được sẽ có xu hướng bị overfitting",
          "why": "Sai: λ lớn làm giảm độ phức tạp mô hình, ngược với overfitting."
        },
        {
          "id": "c",
          "text": "Khi λ → 0, hàm học được sẽ có xu hướng bị underfitting",
          "why": "Sai: λ → 0 làm mất thành phần phạt, mô hình trở về OLS tự do nên dễ overfit hơn là underfit."
        },
        {
          "id": "d",
          "text": "λ chẳng liên quan gì đến overfitting hay underfitting",
          "why": "Sai: λ là siêu tham số hiệu chỉnh trực tiếp điều khiển đánh đổi bias–variance."
        },
        {
          "id": "e",
          "text": "Khi λ → 0, hàm học được sẽ có xu hướng bị overfitting",
          "why": "Đúng: khi λ → 0, hồi quy Ridge tiến về bình phương tối thiểu không hiệu chỉnh, dễ khớp quá sát dữ liệu huấn luyện (overfitting)."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "e"
      ],
      "explanation": "Trong hồi quy Ridge, λ ≥ 0 là hệ số hiệu chỉnh L2. Khi λ → +∞, trọng số bị kéo về 0 dẫn đến mô hình quá đơn giản (underfitting). Khi λ → 0, hiệu chỉnh biến mất nên mô hình có xu hướng quá khớp (overfitting) nếu có nhiều đặc trưng hoặc dữ liệu nhiễu.",
      "ref": "ML_DM-giai.pdf, tr.3"
    },
    {
      "id": "e03-q16",
      "chapter": 7,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-03",
        "evaluation"
      ],
      "dedupKey": "exam:e01-q24",
      "stem": "Cái gì là nhược điểm của Hold-out, nhưng lại có thể được giải quyết trong lấy mẫu phân tầng (stratified sampling) khi đánh giá hiệu quả?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Ảnh hưởng xấu của sự mất cân bằng giữa các lớp",
          "why": "Đúng: lấy mẫu phân tầng đảm bảo tỉ lệ mỗi lớp trong tập train và tập test giống với tập gốc, khắc phục nguy cơ chia lệch lớp của hold-out ngẫu nhiên."
        },
        {
          "id": "b",
          "text": "Ảnh hưởng xấu của thời gian đánh giá",
          "why": "Hold-out vốn đã rất nhanh; lấy mẫu phân tầng không nhằm giải quyết thời gian đánh giá."
        },
        {
          "id": "c",
          "text": "Ảnh hưởng xấu của tính ngẫu nhiên lên kết quả đánh giá, do cỡ của tập dữ liệu bé",
          "why": "Vấn đề cỡ tập dữ liệu bé và tính ngẫu nhiên của một lần chia được giải quyết chủ yếu bằng k-fold cross-validation hoặc lặp hold-out nhiều lần."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Khi dữ liệu mất cân bằng lớp, chia hold-out ngẫu nhiên có thể khiến tập test hoặc tập train chứa quá ít (thậm chí không có) mẫu của lớp thiểu số. Lấy mẫu phân tầng (stratified sampling) giữ nguyên phân bố lớp ở các tập con để khắc phục nhược điểm này.",
      "ref": "ML_DM-giai.pdf, tr.3"
    },
    {
      "id": "e03-q17",
      "chapter": 7,
      "type": "single",
      "level": 3,
      "tags": [
        "exam-03",
        "knn"
      ],
      "dedupKey": "exam:e03-q17",
      "stem": "Xét tập học sau đây, trong đó x_{1} và x_{2} là các biến (thuộc tính) đầu vào và c_{1} và c_{2} là các nhãn lớp.\n\n| x_{1} | x_{2} | Class |\n|---|---|---|\n| -1 | 1 | c_{2} |\n| 0 | 1 | c_{1} |\n| 0 | 2 | c_{2} |\n| 1 | -1 | c_{2} |\n| 1 | 0 | c_{1} |\n| 1 | 2 | c_{1} |\n| 2 | 2 | c_{2} |\n| 2 | 3 | c_{1} |\n\nÁp dụng giải thuật học láng giềng gần nhất và hàm khoảng cách Euclid và sử dụng 7 láng giềng gần nhất, hãy xác định nhãn lớp cho ví dụ (x_{1} = 1, x_{2} = 1)?",
      "ext": true,
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Không xác định",
          "why": "Với k = 7 (số lẻ) và 2 lớp, kết quả bầu chọn 4–3 không bị hòa nên xác định rõ ràng."
        },
        {
          "id": "b",
          "text": "c_{1}",
          "why": "Trong 7 láng giềng gần nhất chỉ có 3 mẫu thuộc c_{1} (mẫu (2, 3) thuộc c_{1} ở khoảng cách √5 bị loại)."
        },
        {
          "id": "c",
          "text": "c_{2}",
          "why": "Đúng: 7 láng giềng gần nhất gồm 4 mẫu c_{2} và 3 mẫu c_{1}, theo đa số suy ra nhãn c_{2}."
        }
      ],
      "answer": [
        "c"
      ],
      "explanation": "Tính khoảng cách Euclid từ điểm truy vấn q = (1, 1) đến 8 mẫu:\n- (0, 1) [c_{1}]: d = 1\n- (1, 0) [c_{1}]: d = 1\n- (1, 2) [c_{1}]: d = 1\n- (0, 2) [c_{2}]: d = √2 ≈ 1.414\n- (2, 2) [c_{2}]: d = √2 ≈ 1.414\n- (-1, 1) [c_{2}]: d = 2\n- (1, -1) [c_{2}]: d = 2\n- (2, 3) [c_{1}]: d = √5 ≈ 2.236 (xa nhất, bị loại).\nTrong 7 láng giềng gần nhất có 4 mẫu lớp c_{2} và 3 mẫu lớp c_{1} ⇒ dự đoán lớp c_{2}.",
      "ref": "ML_DM-giai.pdf, tr.3"
    },
    {
      "id": "e03-q18",
      "chapter": 7,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-03",
        "knn",
        "preprocessing"
      ],
      "dedupKey": "exam:e03-q18",
      "stem": "Phát biểu nào sau đây là đúng về giải thuật học láng giềng gần nhất?",
      "ext": true,
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Khi số lượng các thuộc tính kiểu số là ít, giải thuật học láng giềng gần nhất đạt độ chính xác cao hơn nếu các thuộc tính kiểu số đó có cùng khoảng giá trị.",
          "why": "Thu hẹp sai điều kiện: ngay cả khi nhiều thuộc tính số, chuẩn hóa cùng khoảng giá trị vẫn rất quan trọng."
        },
        {
          "id": "b",
          "text": "Bất kể số lượng các thuộc tính kiểu số, giải thuật học láng giềng gần nhất đạt độ chính xác cao hơn nếu các thuộc tính kiểu số đó có cùng khoảng giá trị.",
          "why": "Đúng: k-NN dựa trên hàm khoảng cách, nên dù có ít hay nhiều thuộc tính số, việc đưa về cùng thang đo giúp tránh thuộc tính miền lớn lấn át các thuộc tính khác."
        },
        {
          "id": "c",
          "text": "Khi số lượng các thuộc tính kiểu số là nhiều, giải thuật học láng giềng gần nhất đạt độ chính xác cao hơn nếu các thuộc tính kiểu số đó có cùng khoảng giá trị.",
          "why": "Thu hẹp sai điều kiện: kể cả khi chỉ có 2 thuộc tính số (ví dụ tuổi và thu nhập), khác biệt thang đo đã làm lệch khoảng cách."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Vì k-NN tính khoảng cách trực tiếp trên các thuộc tính số (Euclid, Manhattan...), thuộc tính có khoảng giá trị lớn sẽ chi phối khoảng cách nếu không chuẩn hóa. Do đó, chuẩn hóa cùng khoảng giá trị giúp cải thiện độ chính xác bất kể số lượng thuộc tính số là ít hay nhiều.",
      "ref": "ML_DM-giai.pdf, tr.4"
    },
    {
      "id": "e03-q19",
      "chapter": 10,
      "type": "multi",
      "level": 3,
      "tags": [
        "exam-03",
        "bayes",
        "map"
      ],
      "dedupKey": "exam:e01-q25",
      "stem": "Phát biểu nào sau đây là SAI về Maximum A Posteriori estimation (MAP)?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "MAP cần biết vài tri thức về các (siêu) tham số của mô hình",
          "why": "Đúng về MAP: MAP yêu cầu xác định phân bố tiên nghiệm P(θ) (cùng siêu tham số của tiên nghiệm đó)."
        },
        {
          "id": "b",
          "text": "MAP có thể được dùng để học một mô hình từ dữ liệu",
          "why": "Đúng về MAP: MAP ước lượng tham số mô hình bằng cách cực đại hóa xác suất hậu nghiệm P(θ | D)."
        },
        {
          "id": "c",
          "text": "MAP không cần biết bất kỳ tri thức nào về các (siêu) tham số của mô hình",
          "why": "SAI: đây là phát biểu trái ngược với bản chất của MAP (MAP bắt buộc có phân bố tiên nghiệm về tham số)."
        },
        {
          "id": "d",
          "text": "MAP có thể ước lượng phân bố hậu nghiệm đầy đủ từ một tập dữ liệu",
          "why": "SAI: MAP chỉ là ước lượng điểm (tìm mode của phân bố hậu nghiệm), không ước lượng toàn bộ phân bố hậu nghiệm đầy đủ."
        },
        {
          "id": "e",
          "text": "MAP có thể thực hiện suy diễn và phán đoán cho các ví dụ (quan sát) cụ thể",
          "why": "Đúng về MAP: quy tắc quyết định MAP chọn nhãn y* = arg max_{y} P(y | x) để phán đoán cho quan sát cụ thể."
        }
      ],
      "partial": true,
      "answer": [
        "c",
        "d"
      ],
      "explanation": "Đề hỏi phát biểu SAI về MAP:\n- (c) SAI vì MAP cần phân bố tiên nghiệm (tri thức về tham số/siêu tham số).\n- (d) SAI vì MAP chỉ tìm một ước lượng điểm (mode hậu nghiệm), không ước lượng toàn bộ phân bố hậu nghiệm đầy đủ.\n- Các ý (a), (b), (e) đều đúng về MAP.\n- Lưu ý: Trong ảnh nguồn đánh dấu nhầm (a, e) kèm dấu X lớn.",
      "ref": "ML_DM-giai.pdf, tr.4"
    },
    {
      "id": "e03-q20",
      "chapter": 7,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-03",
        "evaluation"
      ],
      "dedupKey": "exam:e03-q20",
      "stem": "Đánh giá mô hình là",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "việc đánh giá hiệu quả (chất lượng) của một mô hình hoặc phương pháp phân tích dữ liệu, chỉ bằng cách sử dụng các kịch bản thực tế",
          "why": "Sai ở từ 'chỉ': đánh giá mô hình trong học máy thường thực hiện bằng một hoặc nhiều tập dữ liệu (validation/test set, cross-validation)."
        },
        {
          "id": "b",
          "text": "việc đánh giá hiệu quả (chất lượng) của một mô hình hoặc phương pháp phân tích dữ liệu, bằng cách sử dụng một hoặc nhiều tập dữ liệu",
          "why": "Đúng theo định nghĩa đánh giá mô hình (model evaluation) trong môn học."
        },
        {
          "id": "c",
          "text": "việc khám phá của chúng ta về một mô hình đã được học để tìm ra tri thức mới",
          "why": "Đó là diễn giải mô hình / khám phá tri thức (knowledge discovery), không phải đánh giá mô hình."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Đánh giá mô hình (Model Evaluation) là quá trình đo lường hiệu quả/chất lượng của một mô hình hoặc phương pháp học máy trên một hoặc nhiều tập dữ liệu (ví dụ tập kiểm thử, đánh giá chéo).",
      "ref": "ML_DM-giai.pdf, tr.4"
    },
    {
      "id": "e03-q21",
      "chapter": 7,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-03",
        "knn"
      ],
      "dedupKey": "exam:e01-q32",
      "stem": "Với một tập dữ liệu huấn luyện rất lớn, thuật toán nào có thời gian huấn luyện nhỏ nhất?",
      "ext": true,
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Random forests",
          "why": "Phải xây dựng nhiều cây quyết định trên dữ liệu lớn nên thời gian huấn luyện đáng kể."
        },
        {
          "id": "b",
          "text": "K-NN",
          "why": "Đúng: K-NN là thuật toán học lười (lazy learner), hầu như không có pha huấn luyện mà chỉ lưu trữ tập dữ liệu."
        },
        {
          "id": "c",
          "text": "linear SVM",
          "why": "Phải giải bài toán tối ưu bậc hai trên tập dữ liệu lớn."
        },
        {
          "id": "d",
          "text": "Neural nets",
          "why": "Phải chạy nhiều epoch lan truyền ngược trên dữ liệu lớn nên thời gian huấn luyện lớn."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "K-NN (k-Nearest Neighbors) là phương pháp học lười (lazy learning / instance-based learning): gần như không tốn thời gian huấn luyện (chỉ lưu dữ liệu), mà dồn chi phí tính toán sang pha dự đoán.",
      "ref": "ML_DM-giai.pdf, tr.4"
    },
    {
      "id": "e03-q22",
      "chapter": 13,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-03",
        "overfitting",
        "evaluation"
      ],
      "dedupKey": "exam:e03-q22",
      "stem": "Hãy chọn phát biểu đúng về Kém khớp (Underfitting)",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Một hàm được gọi là bị kém khớp so với hàm khác nếu nó xấp xỉ chính xác hơn trên tập dữ liệu huấn luyện, nhưng kém chính xác hơn khi phán đoán các dữ liệu trong tương lai",
          "why": "Đây là định nghĩa của quá khớp (overfitting)."
        },
        {
          "id": "b",
          "text": "Một hàm được gọi là bị kém khớp so với hàm khác nếu nó xấp xỉ kém chính xác hơn trên tập dữ liệu huấn luyện và phán đoán các dữ liệu trong tương lai kém chính xác hơn",
          "why": "Đúng: mô hình quá đơn giản nên kém chính xác trên cả tập huấn luyện lẫn dữ liệu tương lai."
        },
        {
          "id": "c",
          "text": "Tất cả các lựa chọn khác là sai",
          "why": "Sai vì lựa chọn b đúng."
        },
        {
          "id": "d",
          "text": "Một hàm được gọi là bị kém khớp so với hàm khác nếu nó xấp xỉ kém chính xác hơn trên tập dữ liệu huấn luyện, nhưng chính xác hơn khi phán đoán các dữ liệu trong tương lai",
          "why": "Nếu phán đoán dữ liệu tương lai chính xác hơn thì hàm này tổng quát hóa tốt hơn (hàm kia mới bị overfitting)."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Kém khớp (underfitting) xảy ra khi mô hình chưa đủ năng lực biểu diễn dữ liệu, dẫn tới độ chính xác thấp trên cả tập huấn luyện và tập kiểm thử/dữ liệu tương lai.",
      "ref": "ML_DM-giai.pdf, tr.4"
    },
    {
      "id": "e03-q23",
      "chapter": 12,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-03",
        "apriori",
        "association-rules"
      ],
      "dedupKey": "exam:e01-q33",
      "stem": "Thuật toán Apriori làm những gì?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Sinh ra những luật có confidence lớn hơn ngưỡng minconf",
          "why": "Đúng: từ các tập mục phổ biến, thuật toán sinh ra các luật kết hợp đạt độ tin cậy ≥ minconf."
        },
        {
          "id": "b",
          "text": "Sinh ra những luật có confidence nhỏ hơn ngưỡng minconf",
          "why": "Sai: các luật có confidence < minconf bị loại bỏ."
        },
        {
          "id": "c",
          "text": "Cắt đi những luật có support lớn hơn ngưỡng minsup",
          "why": "Sai: các tập mục/luật có support ≥ minsup được giữ lại."
        },
        {
          "id": "d",
          "text": "Cắt đi những luật có support nhỏ hơn ngưỡng minsup",
          "why": "Đúng: theo nguyên lý Apriori, mọi tập mục (và luật tương ứng) có support < minsup đều bị cắt tỉa."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "d"
      ],
      "explanation": "Khai phá luật kết hợp với Apriori gồm 2 bước chính: (1) tìm các tập mục thường xuyên bằng cách cắt bỏ các ứng viên có support < minsup (d), và (2) sinh các luật kết hợp có confidence ≥ minconf (a).",
      "ref": "ML_DM-giai.pdf, tr.4"
    },
    {
      "id": "e03-q24",
      "chapter": 10,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-03",
        "bayes",
        "mle"
      ],
      "dedupKey": "exam:e01-q26",
      "stem": "Cực đại hoá khả năng (Maximum Likelihood estimation) có thể được sử dụng để",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "thực hiện suy diễn hoặc phán đoán cho một ví dụ (quan sát)",
          "why": "Sai: MLE là phương pháp ước lượng tham số khi huấn luyện, không phải bản thân bước suy diễn cho một mẫu mới."
        },
        {
          "id": "b",
          "text": "ước lượng khả năng cực đại của một mô hình",
          "why": "Sai: MLE ước lượng bộ tham số tối ưu làm cực đại hàm khả năng (likelihood), không phải 'ước lượng khả năng cực đại của một mô hình'."
        },
        {
          "id": "c",
          "text": "suy diễn sự chính xác của một mô hình",
          "why": "Sai: đánh giá độ chính xác thuộc bước đánh giá mô hình (model evaluation)."
        },
        {
          "id": "d",
          "text": "học một mô hình từ một tập huấn luyện",
          "why": "Đúng: MLE tìm bộ tham số θ_{MLE} = arg max_{θ} P(D | θ) để học mô hình từ tập huấn luyện D."
        },
        {
          "id": "e",
          "text": "khám phá tri thức của một mô hình đã học",
          "why": "Sai: khám phá tri thức là bước phân tích/diễn giải mô hình sau khi đã học."
        }
      ],
      "partial": true,
      "answer": [
        "d"
      ],
      "explanation": "Ước lượng hợp lý cực đại (MLE) là phương pháp ước lượng tham số nhằm học một mô hình từ tập dữ liệu huấn luyện bằng cách cực đại hóa xác suất sinh ra dữ liệu P(D | θ).\n- Lưu ý: Trong ảnh nguồn người làm đánh dấu nhầm (c, e) và ghi chú 'MAP' cạnh (d), kèm dấu X lớn.",
      "ref": "ML_DM-giai.pdf, tr.4"
    },
    {
      "id": "e03-q25",
      "chapter": 8,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-03",
        "distance",
        "knn"
      ],
      "dedupKey": "exam:e03-q25",
      "stem": "Phát biểu nào sau đây là đúng về hàm khoảng cách Manhattan?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Hàm khoảng cách Manhattan được dùng cho các biến kiểu định danh",
          "why": "Sai: biến kiểu định danh (nominal) không có thứ tự số học nên phép trừ |x_{i} - y_{i}| không có nghĩa."
        },
        {
          "id": "b",
          "text": "Hàm khoảng cách Manhattan được dùng cho các biến (thuộc tính) kiểu liên tục",
          "why": "Đúng: khoảng cách Manhattan d(x, y) = Σ |x_{i} - y_{i}| được định nghĩa cho các thuộc tính số/liên tục."
        },
        {
          "id": "c",
          "text": "Hàm khoảng cách Manhattan không dùng được cho các biến kiểu liên tục hoặc kiểu định danh",
          "why": "Sai: Manhattan dùng rất phổ biến cho các biến số/liên tục."
        },
        {
          "id": "d",
          "text": "Hàm khoảng cách Manhattan được dùng cho các biến kiểu liên tục hoặc kiểu định danh",
          "why": "Sai: không áp dụng trực tiếp cho biến kiểu định danh."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Khoảng cách Manhattan (chuẩn L1) d(x, y) = Σ_{i=1}^{n} |x_{i} - y_{i}| yêu cầu phép trừ trên giá trị số nên dùng cho các thuộc tính kiểu liên tục (số thực), không dùng trực tiếp cho biến định danh.\n- Lưu ý: Trong ảnh nguồn đánh dấu nhầm (d) kèm dấu '?'.",
      "ref": "ML_DM-giai.pdf, tr.5"
    },
    {
      "id": "e03-q26",
      "chapter": 8,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-03",
        "clustering"
      ],
      "dedupKey": "exam:e03-q26",
      "stem": "Một cụm là",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "phép toán làm việc trên cơ sở dữ liệu để biến đổi hoặc đơn giản hóa dữ liệu nhằm chuẩn bị cho thuật toán máy học hoặc khai phá dữ liệu",
          "why": "Đây là mô tả của tiền xử lý dữ liệu (data preprocessing)."
        },
        {
          "id": "b",
          "text": "là nhóm các đối tượng giống và khác nhau",
          "why": "Sai: các đối tượng trong cùng một cụm phải giống nhau (tương đồng cao)."
        },
        {
          "id": "c",
          "text": "biểu diễn tượng trưng về các sự kiện hoặc ý tưởng mà từ đó thông tin có thể được trích xuất",
          "why": "Đây là mô tả khái niệm dữ liệu (data)."
        },
        {
          "id": "d",
          "text": "là một nhóm các đối tượng giống nhau và chúng khác biệt lớn với các đối tượng của nhóm khác",
          "why": "Đúng theo định nghĩa phân cụm: độ tương đồng nội cụm cao và độ tương đồng liên cụm thấp."
        }
      ],
      "answer": [
        "d"
      ],
      "explanation": "Một cụm (cluster) là tập hợp các đối tượng dữ liệu có độ tương đồng cao với nhau và khác biệt lớn so với các đối tượng thuộc những cụm khác.",
      "ref": "ML_DM-giai.pdf, tr.5"
    },
    {
      "id": "e03-q27",
      "chapter": 4,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-03",
        "decision-tree"
      ],
      "dedupKey": "exam:e03-q27",
      "stem": "Với một cây quyết định học được, thì nhãn phân loại đối với 1 ví dụ mới được xác định bởi việc duyệt (đi theo) ...",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "một đường đi duy nhất trong cây",
          "why": "Đúng: tại mỗi nút trong, ví dụ mới chỉ thỏa đúng một nhánh kiểm tra nên đi theo đúng một đường từ nút gốc tới một nút lá."
        },
        {
          "id": "b",
          "text": "đường đi có độ sâu lớn nhất trong cây",
          "why": "Sai: đường đi phụ thuộc vào giá trị thuộc tính của ví dụ mới, không nhất thiết là đường sâu nhất."
        },
        {
          "id": "c",
          "text": "tất cả các đường đi trong cây",
          "why": "Sai: các nhánh tại một nút phân hoạch không gian thuộc tính rời nhau nên chỉ đi theo một đường."
        },
        {
          "id": "d",
          "text": "đường đi có độ sâu nhỏ nhất trong cây",
          "why": "Sai: ví dụ mới chỉ rẽ nhánh theo điều kiện kiểm tra tại từng nút."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Khi phân loại một mẫu mới bằng cây quyết định, ta bắt đầu từ nút gốc, kiểm tra thuộc tính tương ứng để rẽ vào đúng một nhánh con cho tới khi gặp nút lá — tức duyệt đúng một đường đi duy nhất trong cây.",
      "ref": "ML_DM-giai.pdf, tr.5"
    },
    {
      "id": "e03-q28",
      "chapter": 12,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-03",
        "apriori",
        "association-rules"
      ],
      "dedupKey": "exam:e01-q34",
      "stem": "Giả sử rằng chúng ta có một cơ sở dữ liệu trong đó mỗi giao dịch chứa cả tên và giá của từng item. Thông tin về giá có ảnh hưởng đến chất lượng của thuật toán Apriori không?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "True",
          "why": "Sai: thuật toán Apriori kinh điển chỉ xét sự xuất hiện (có/không) của các item trong giao dịch."
        },
        {
          "id": "b",
          "text": "False",
          "why": "Đúng: Apriori chỉ đếm tần suất xuất hiện (support) và tính confidence dựa trên sự đồng xuất hiện của các item, không sử dụng giá."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Thuật toán Apriori kinh điển hoạt động trên dữ liệu giao dịch nhị phân (item có mặt hay không trong giao dịch) để tính support và confidence, nên thông tin về giá không ảnh hưởng đến thuật toán.",
      "ref": "ML_DM-giai.pdf, tr.5"
    },
    {
      "id": "e03-q29",
      "chapter": 12,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-03",
        "apriori",
        "association-rules"
      ],
      "dedupKey": "exam:e03-q29",
      "stem": "Tại sao bước tìm tập mục thường xuyên với kích thước 2 (2-itemsets) thường là khó nhất?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Đây luôn là bước bắt buộc để tìm bất kỳ tập mục thường xuyên lớn hơn.",
          "why": "Mọi bước k đều cần cho bước k+1, nên đây không phải lý do riêng khiến bước k = 2 khó nhất."
        },
        {
          "id": "b",
          "text": "Với một xác suất cao, nó yêu cầu bộ nhớ lớn nhất so với các loại tập thường xuyên kích thước khác.",
          "why": "Đúng: số ứng viên C_{2} = C(|L_{1}|, 2) = O(|L_{1}|^{2}) rất lớn và chưa thể cắt tỉa bằng điều kiện tập con (k-1) như các bước k ≥ 3, nên thường tiêu tốn bộ nhớ lớn nhất."
        },
        {
          "id": "c",
          "text": "Lý do chính là thời gian tính toán lớn",
          "why": "Nút thắt cổ chai đặc trưng của bước 2-itemsets trong Apriori là bùng nổ số lượng ứng viên C_{2} gây tiêu tốn bộ nhớ lớn nhất."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Từ |L_{1}| mục phổ biến kích thước 1, bước sinh ứng viên kích thước 2 tạo ra C(|L_{1}|, 2) cặp mà hầu như không cắt tỉa được (vì mọi tập con kích thước 1 đều đã thuộc L_{1}). Số lượng ứng viên C_{2} thường lớn nhất trong toàn bộ quá trình chạy Apriori, dẫn tới yêu cầu bộ nhớ lớn nhất.",
      "ref": "ML_DM-giai.pdf, tr.5"
    },
    {
      "id": "e03-q30",
      "chapter": 4,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-03",
        "decision-tree"
      ],
      "dedupKey": "exam:e01-q27",
      "stem": "Hàm đánh giá Information Gain có xu hướng ...",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "đẩy các thuộc tính có độ giảm ít hơn về mức độ hỗn tạp về phía gần hơn các nút lá",
          "why": "Đúng: thuộc tính giảm entropy ít hơn sẽ chỉ được chọn ở các mức sâu hơn (gần nút lá hơn)."
        },
        {
          "id": "b",
          "text": "đẩy các thuộc tính có độ giảm nhiều hơn về mức độ hỗn tạp về phía gần hơn nút gốc",
          "why": "Đúng: tại mỗi nút (bắt đầu từ gốc), ID3 chọn thuộc tính có Information Gain lớn nhất (giảm entropy nhiều nhất)."
        },
        {
          "id": "c",
          "text": "đẩy các thuộc tính có độ giảm ít hơn về mức độ hỗn tạp về phía gần hơn nút gốc",
          "why": "Sai: ngược với nguyên tắc chọn cực đại Information Gain ở các nút phía trên."
        },
        {
          "id": "d",
          "text": "đẩy các thuộc tính có độ giảm nhiều hơn về mức độ hỗn tạp về phía gần hơn các nút lá",
          "why": "Sai: thuộc tính giảm hỗn tạp nhiều nhất được ưu tiên đặt gần nút gốc."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "b"
      ],
      "explanation": "Information Gain đo độ giảm kỳ vọng của Entropy (độ hỗn tạp). Thuật toán xây dựng cây tham lam luôn chọn thuộc tính có IG lớn nhất trước, do đó thuộc tính giảm hỗn tạp nhiều nằm gần nút gốc (b) và thuộc tính giảm hỗn tạp ít nằm gần các nút lá hơn (a).",
      "ref": "ML_DM-giai.pdf, tr.5"
    },
    {
      "id": "e03-q31",
      "chapter": 2,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-03",
        "preprocessing"
      ],
      "dedupKey": "exam:e03-q31",
      "stem": "Rời rạc hoá dữ liệu (Data discretization) là",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "chuyển đổi từ liên tục thành rời rạc",
          "why": "Đúng: rời rạc hóa chia miền giá trị của thuộc tính liên tục thành một số hữu hạn khoảng/nhãn rời rạc."
        },
        {
          "id": "b",
          "text": "tìm loại lại (outliers)",
          "why": "Sai: đó là phát hiện ngoại lai (outlier detection)."
        },
        {
          "id": "c",
          "text": "chuyển đổi dữ liệu từ rời rạc thành liên tục",
          "why": "Sai: đây là chiều ngược lại với rời rạc hóa."
        },
        {
          "id": "d",
          "text": "mở rộng dữ liệu (scale up data)",
          "why": "Sai: đó là co giãn/chuẩn hóa thang đo (scaling)."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Rời rạc hóa dữ liệu (Data discretization) là kỹ thuật tiền xử lý chuyển đổi các thuộc tính số liên tục thành các giá trị/khoảng rời rạc (ví dụ chia giỏ equal-width, equal-frequency).",
      "ref": "ML_DM-giai.pdf, tr.5"
    },
    {
      "id": "e03-q32",
      "chapter": 12,
      "type": "single",
      "level": 3,
      "tags": [
        "exam-03",
        "apriori",
        "association-rules"
      ],
      "dedupKey": "exam:e03-q32",
      "stem": "Cho trước các tập mục kích thước là 2 (2-itemsets) và tổng số hỗ trợ (support count) của chúng như trong bảng sau đây.\n\n| 2-itemset | Count |\n|---|---|\n| {i1, i2} | 6 |\n| {i1, i3} | 7 |\n| {i1, i4} | 4 |\n| {i2, i3} | 6 |\n| {i2, i4} | 9 |\n| {i3, i4} | 6 |\n\nNếu ngưỡng của support count là 6, theo thuật toán Apriori, tập mục 3-itemset nào sau đây không phải là tập mục thường xuyên?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "{i2, i3, i4}",
          "why": "Mọi tập con kích thước 2 là {i2, i3} (6), {i2, i4} (9), {i3, i4} (6) đều ≥ 6 nên là ứng viên hợp lệ."
        },
        {
          "id": "b",
          "text": "{i1, i2, i4}",
          "why": "Đúng: chứa tập con {i1, i4} có support count = 4 < 6 nên theo nguyên lý Apriori chắc chắn không phải tập mục thường xuyên."
        },
        {
          "id": "c",
          "text": "tất cả các tập mục kích thước 3 (3-itemsets)",
          "why": "Sai: {i1, i2, i3} và {i2, i3, i4} đều có mọi tập con 2-itemset đạt ngưỡng ≥ 6."
        },
        {
          "id": "d",
          "text": "{i1, i2, i3}",
          "why": "Mọi tập con kích thước 2 là {i1, i2} (6), {i1, i3} (7), {i2, i3} (6) đều ≥ 6 nên là ứng viên hợp lệ."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Với ngưỡng support count = 6, trong bảng có duy nhất {i1, i4} có count = 4 < 6 (không thường xuyên). Theo tính chất phản đơn điệu (Apriori), mọi siêu tập chứa {i1, i4} — trong các phương án là {i1, i2, i4} — đều có support count ≤ 4 < 6 nên chắc chắn không phải tập mục thường xuyên.",
      "ref": "ML_DM-giai.pdf, tr.6"
    },
    {
      "id": "e03-q33",
      "chapter": 3,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-03",
        "linear-regression"
      ],
      "dedupKey": "exam:e03-q33",
      "stem": "Phương pháp bình phương tối thiểu học một hàm f(x) = w_{0} + w_{1}x_{1} + ... + w_{n}x_{n} từ một tập học có cỡ M bằng cách tìm véctơ w* = (w*_{0}, w*_{1}, ..., w*_{n}), trong đó",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "w* = arg min_{w} Σ_{i=1}^{M} (y_{i} - w_{0} - w_{1}x_{i1} - ... - w_{n}x_{in})^{2} + λ||w||_{2}^{2}",
          "why": "Đây là hàm mục tiêu của hồi quy Ridge (có thêm hiệu chỉnh L2), không phải bình phương tối thiểu thông thường."
        },
        {
          "id": "b",
          "text": "w* = arg min_{w} Σ_{i=1}^{M} (y_{i} - w_{0} - w_{1}x_{i1} - ... - w_{n}x_{in})",
          "why": "Sai: thiếu bình phương sai số nên các sai số âm và dương triệt tiêu nhau (hàm mục tiêu không bị chặn dưới)."
        },
        {
          "id": "c",
          "text": "w* = arg min_{w} Σ_{i=1}^{M} (y_{i} - w_{0} - w_{1}x_{i1} - ... - w_{n}x_{in})^{2}",
          "why": "Đúng: phương pháp bình phương tối thiểu (OLS) cực tiểu hóa tổng bình phương phần dư trên M mẫu huấn luyện."
        }
      ],
      "answer": [
        "c"
      ],
      "explanation": "Phương pháp bình phương tối thiểu (Ordinary Least Squares) tìm véctơ tham số w* cực tiểu hóa tổng bình phương sai số: Σ_{i=1}^{M} (y_{i} - f(x_{i}))^{2}.",
      "ref": "ML_DM-giai.pdf, tr.6"
    },
    {
      "id": "e03-q34",
      "chapter": 7,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-03",
        "knn"
      ],
      "dedupKey": "exam:e01-q15",
      "stem": "Đối với giải thuật học láng giềng gần nhất, điều gì xảy ra nếu sử dụng một số lượng rất lớn các láng giềng gần nhất để đưa ra dự đoán?",
      "ext": true,
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Kết quả dự đoán sẽ có xu hướng trở nên chính xác hơn",
          "why": "Sai: k quá lớn làm biên quyết định quá mượt, bỏ qua cấu trúc cục bộ nên độ chính xác thường giảm."
        },
        {
          "id": "b",
          "text": "Kết quả dự đoán sẽ có xu hướng là hiển nhiên (trivial)",
          "why": "Đúng: khi k tiến tới kích thước tập huấn luyện N, mọi điểm mới đều được dự đoán là lớp đa số toàn cục (hoặc giá trị trung bình toàn cục) — kết quả hiển nhiên."
        },
        {
          "id": "c",
          "text": "Giải thuật học láng giềng gần nhất sẽ có xu hướng học quá khớp (overfitting)",
          "why": "Sai: k quá nhỏ (ví dụ k = 1) mới dễ gây overfitting."
        },
        {
          "id": "d",
          "text": "Giải thuật học láng giềng gần nhất sẽ có xu hướng học chưa khớp (underfitting)",
          "why": "Đúng: k rất lớn làm mô hình có bias cao, biên quyết định quá đơn giản nên bị chưa khớp (underfitting)."
        }
      ],
      "partial": true,
      "answer": [
        "b",
        "d"
      ],
      "explanation": "Trong k-NN, tăng k quá lớn làm mô hình quá mượt (bias cao, variance thấp) dẫn tới chưa khớp (underfitting) (d); ở cực hạn k = N, mọi truy vấn đều cho ra cùng một nhãn lớp đa số (dự đoán hiển nhiên/trivial) (b).",
      "ref": "ML_DM-giai.pdf, tr.6"
    },
    {
      "id": "e03-q35",
      "chapter": 5,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-03",
        "neural-network"
      ],
      "dedupKey": "exam:e01-q35",
      "stem": "Một mạng nơ-ron nhân tạo có thể được coi là một hàm phi tuyến. Hàm phi tuyến đó theo gì?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Cả tín hiệu vào x và bộ trọng số",
          "why": "Đúng: nhờ hàm kích hoạt phi tuyến và sự chồng ghép nhiều tầng (ví dụ σ(W_{2}σ(W_{1}x + b_{1}) + b_{2})), đầu ra là hàm phi tuyến theo cả đầu vào x lẫn bộ trọng số."
        },
        {
          "id": "b",
          "text": "Bộ trọng số",
          "why": "Chưa đủ: đầu ra cũng là hàm phi tuyến theo tín hiệu đầu vào x."
        },
        {
          "id": "c",
          "text": "Tín hiệu đầu vào x",
          "why": "Chưa đủ: đầu ra cũng là hàm phi tuyến theo bộ trọng số (đó là lý do hàm mất mát của mạng nơ-ron không lồi theo trọng số)."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Một mạng nơ-ron với hàm kích hoạt phi tuyến (như Sigmoid, Tanh, ReLU) tạo ra ánh xạ phi tuyến theo cả véctơ đầu vào x lẫn bộ trọng số W.\n- Lưu ý: Trong ảnh nguồn đánh dấu nhầm (c) kèm dấu '?'.",
      "ref": "ML_DM-giai.pdf, tr.6"
    },
    {
      "id": "e03-q36",
      "chapter": 6,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-03",
        "svm"
      ],
      "dedupKey": "exam:e01-q12",
      "stem": "Nhắc lại hàm mục tiêu của soft-margin SVM có dạng ||w||^{2} + C · Σ_{i} ξ_{i}. Giảm giá trị của C có thể dẫn đến",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "tăng khả năng overfitting",
          "why": "Sai: tăng C mới phạt nặng sai số huấn luyện và dễ gây overfitting; giảm C có tác dụng ngược lại."
        },
        {
          "id": "b",
          "text": "giảm khả năng overfitting",
          "why": "Đúng: giảm C đồng nghĩa ưu tiên tối thiểu hóa ||w||^{2} (nới rộng lề, tăng hiệu chỉnh), giúp giảm overfitting."
        },
        {
          "id": "c",
          "text": "ít nhạy cảm với ngoại lai (outliers)",
          "why": "Về mặt toán học ý này cũng đúng khi giảm C (cho phép bỏ qua nhiều vi phạm lề hơn), nhưng đề chụp Moodle ở câu này chỉ cho phép chọn một (Select one), nên (b) là đáp án chính."
        },
        {
          "id": "d",
          "text": "lề nhỏ hơn",
          "why": "Sai: giảm C làm ||w||^{2} nhỏ hơn, suy ra độ rộng lề 2/||w|| lớn hơn."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Trong hàm mục tiêu ||w||^{2} + C · Σ_{i} ξ_{i}, giảm C làm giảm trọng số phạt sai số trên tập huấn luyện và tăng vai trò tối đa hóa độ rộng lề 2/||w||, do đó giúp giảm khả năng overfitting (b).\n- Lưu ý: Về bản chất toán học, giảm C cũng giúp mô hình ít nhạy cảm với ngoại lai (c) — ở phiên bản ngân hàng đề dạng chọn nhiều (như exam-01), cả (b) và (c) đều đúng; trong ảnh nguồn câu này để nút chọn một (Select one) và người làm đánh dấu cả (b, c) kèm dấu '?'.",
      "ref": "ML_DM-giai.pdf, tr.6"
    },
    {
      "id": "e03-q37",
      "chapter": 8,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-03",
        "kmeans",
        "clustering"
      ],
      "dedupKey": "exam:e03-q37",
      "stem": "Thuật toán K-means",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "có thể hội tụ tới các cụm khác nhau, phụ thuộc vào cách khởi tạo tâm cụm",
          "why": "Đúng: hàm mục tiêu K-means không lồi nên thuật toán chỉ hội tụ về cực tiểu địa phương phụ thuộc tâm khởi tạo."
        },
        {
          "id": "b",
          "text": "luôn hội tụ tới một cách phân cụm duy nhất",
          "why": "Sai: các lần khởi tạo tâm khác nhau có thể cho ra các phân cụm khác nhau."
        },
        {
          "id": "c",
          "text": "nhạy cảm với dữ liệu ngoại lai (outliers)",
          "why": "Đúng: tâm cụm được tính bằng trung bình cộng nên dễ bị các điểm ngoại lai kéo lệch."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "c"
      ],
      "explanation": "K-means hội tụ về cực tiểu địa phương nên kết quả phụ thuộc vào khởi tạo tâm cụm (a), đồng thời do dùng trung bình cộng (mean) và khoảng cách bình phương Euclid nên rất nhạy cảm với ngoại lai (c).",
      "ref": "ML_DM-giai.pdf, tr.6"
    },
    {
      "id": "e03-q38",
      "chapter": 5,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-03",
        "neural-network"
      ],
      "dedupKey": "exam:e01-q30",
      "stem": "Tất cả các mạng nơ-ron tính toán các hàm phi tuyến theo bộ tham số của nó?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "True",
          "why": "Sai: tồn tại mạng nơ-ron đơn tầng không có tầng ẩn dùng hàm kích hoạt tuyến tính (đồng nhất) f(x) = w^{T}x + b, là hàm tuyến tính theo tham số."
        },
        {
          "id": "b",
          "text": "False",
          "why": "Đúng: không phải mọi mạng nơ-ron đều tính hàm phi tuyến; ví dụ mạng 1 nơ-ron kích hoạt tuyến tính (Adaline) tính hàm tuyến tính theo bộ tham số."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Phát biểu dùng lượng từ 'Tất cả' là sai (False), vì một mạng nơ-ron không có tầng ẩn và dùng hàm kích hoạt tuyến tính (identity) sẽ biểu diễn một hàm tuyến tính theo bộ tham số của nó.",
      "ref": "ML_DM-giai.pdf, tr.7"
    },
    {
      "id": "e03-q39",
      "chapter": 2,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-03",
        "dimensionality-reduction",
        "preprocessing"
      ],
      "dedupKey": "exam:e01-q28",
      "stem": "Giảm chiều dữ liệu có thể được sử dụng như một cách tiền xử lý cho các thuật toán học máy như cây quyết định, K-means, mạng nơ-ron, etc.?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "True",
          "why": "Đúng: giảm chiều (PCA, chọn đặc trưng...) là bước tiền xử lý phổ biến giúp giảm nhiễu, tránh lời nguyền số chiều và tăng tốc huấn luyện cho nhiều thuật toán học máy."
        },
        {
          "id": "b",
          "text": "False",
          "why": "Sai: giảm chiều hoàn toàn có thể áp dụng trước khi chạy cây quyết định, K-means, mạng nơ-ron hay SVM."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Giảm chiều dữ liệu (Dimensionality Reduction) thường được dùng như một bước tiền xử lý trước các thuật toán học có giám sát và không giám sát (cây quyết định, K-means, mạng nơ-ron...) để giảm chi phí tính toán và nhiễu.\n- Lưu ý: Trong ảnh nguồn đánh dấu nhầm 'False'.",
      "ref": "ML_DM-giai.pdf, tr.7"
    },
    {
      "id": "e03-q40",
      "chapter": 6,
      "type": "multi",
      "level": 3,
      "tags": [
        "exam-03",
        "svm"
      ],
      "dedupKey": "exam:e01-q29",
      "stem": "Những phát biểu nào sau đây là đúng về bài toán đối ngẫu và SVM?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Chúng ta sử dụng nhân tử Lagrange trong vấn đề tối ưu với ràng buộc bất đẳng thức tuyến tính",
          "why": "Đúng: bài toán gốc của SVM có các ràng buộc bất đẳng thức tuyến tính y_{i}(w^{T}x_{i} + b) ≥ 1 (hoặc ≥ 1 - ξ_{i}) và được chuyển sang bài toán đối ngẫu bằng nhân tử Lagrange."
        },
        {
          "id": "b",
          "text": "Khi giải quyết bài toán đối ngẫu của SVM, chúng ta chỉ cần tích vô hướng của x_{i} và x_{j} cho tất cả i, j; và không cần thông tin của x_{i}.",
          "why": "Đúng: trong hàm mục tiêu đối ngẫu Σ α_{i} - (1/2) Σ_{i,j} α_{i} α_{j} y_{i} y_{j} (x_{i}^{T} x_{j}), dữ liệu chỉ xuất hiện qua tích vô hướng x_{i}^{T} x_{j} — cơ sở của kernel trick."
        },
        {
          "id": "c",
          "text": "Chúng ta sử dụng nhân tử Lagrange trong vấn đề tối ưu với ràng buộc bất đẳng thức bậc 2",
          "why": "Sai: trong SVM, hàm mục tiêu là bậc 2 nhưng các ràng buộc là bất đẳng thức tuyến tính, không phải bậc 2."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "b"
      ],
      "explanation": "Bài toán SVM gốc tối ưu hàm mục tiêu bậc 2 dưới các ràng buộc bất đẳng thức tuyến tính, dùng nhân tử Lagrange để lập bài toán đối ngẫu (a). Trong bài toán đối ngẫu, các mẫu x_{i} chỉ xuất hiện dưới dạng tích vô hướng x_{i}^{T} x_{j} nên chỉ cần ma trận Gram/kernel mà không cần trực tiếp tọa độ từng x_{i} (b).\n- Lưu ý: Trong ảnh nguồn chỉ tích (a), ghi '??' ở (b) kèm dấu X lớn.",
      "ref": "ML_DM-giai.pdf, tr.7"
    },
    {
      "id": "e03-q41",
      "chapter": 10,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-03",
        "bayes"
      ],
      "dedupKey": "exam:e01-q01",
      "stem": "Phân loại Bayes là",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Một lớp các thuật toán mà sử dụng tính toán về tần suất xuất hiện của các giá trị thuộc tính trong tập huấn luyện",
          "why": "Tần suất chỉ là một cách ước lượng xác suất thành phần, chưa phản ánh bản chất phân loại Bayes."
        },
        {
          "id": "b",
          "text": "Một lớp các thuật toán mà sử dụng các tính toán về xác suất hậu nghiệm",
          "why": "Đúng: phân loại Bayes dựa trên định lý Bayes để tính xác suất hậu nghiệm P(y | x) và chọn lớp cực đại hóa xác suất này."
        },
        {
          "id": "c",
          "text": "Một lớp các thuật toán mà sử dụng information gain",
          "why": "Information gain là tiêu chí của cây quyết định (ID3), không phải phân loại Bayes."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Phân loại Bayes (Bayesian classification) tính xác suất hậu nghiệm P(y | x) ∝ P(x | y) P(y) theo định lý Bayes và phân lớp mẫu vào lớp có xác suất hậu nghiệm lớn nhất.",
      "ref": "ML_DM-giai.pdf, tr.7"
    },
    {
      "id": "e03-q42",
      "chapter": 1,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-03",
        "intro"
      ],
      "dedupKey": "exam:e01-q03",
      "stem": "Học máy (Machine Learning) cung cấp các phương pháp để phân tích dữ liệu, tạo các phán đoán cho các quan sát trong tương lai",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Đúng",
          "why": "Đúng: mục tiêu cốt lõi của học máy là học mô hình từ dữ liệu để phân tích và dự đoán cho các quan sát mới trong tương lai."
        },
        {
          "id": "b",
          "text": "Sai, nó cung cấp các phương pháp tăng tốc tính toán của máy tính",
          "why": "Sai: học máy không phải lĩnh vực về tăng tốc tính toán phần cứng/máy tính."
        },
        {
          "id": "c",
          "text": "Đúng, nó còn cung cấp các phương pháp tăng tốc tính toán của máy tính",
          "why": "Sai ở vế sau: học máy không nhằm cung cấp các phương pháp tăng tốc tính toán của máy tính."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Theo định nghĩa cơ bản trong Bài 1, học máy tập trung vào các phương pháp phân tích dữ liệu và xây dựng mô hình để đưa ra phán đoán cho các quan sát mới trong tương lai, không phải để tăng tốc tính toán của máy tính.\n- Lưu ý: Trong ảnh nguồn đánh dấu nhầm (c) kèm dấu '?'.",
      "ref": "ML_DM-giai.pdf, tr.7"
    },
    {
      "id": "e03-q43",
      "chapter": 7,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-03",
        "evaluation",
        "model-selection"
      ],
      "dedupKey": "exam:e03-q43",
      "stem": "Phát biểu nào sau đây là phù hợp nhất về lựa chọn mô hình (model selection)?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Lựa chọn mô hình quan tâm đến việc tìm thiết đặt tốt nhất về bộ (siêu) tham số trong một mô hình khi huấn luyện nó từ một tập dữ liệu. Đôi khi nó cũng nói đến việc lựa chọn một trong số các mô hình đang có.",
          "why": "Đúng: model selection bao gồm cả việc chọn siêu tham số tối ưu (hyperparameter tuning) và lựa chọn giữa nhiều họ mô hình khác nhau."
        },
        {
          "id": "b",
          "text": "Các phát biểu khác đều sai.",
          "why": "Sai vì phát biểu (a) đúng và đầy đủ."
        },
        {
          "id": "c",
          "text": "Lựa chọn mô hình chỉ quan tâm đến việc lựa chọn một mô hình tốt nhất từ một tập đang có.",
          "why": "Chưa đầy đủ vì dùng từ 'chỉ': lựa chọn mô hình còn bao gồm chọn bộ siêu tham số tốt nhất cho một mô hình."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Lựa chọn mô hình (Model Selection) gồm cả việc tìm bộ siêu tham số tốt nhất cho một thuật toán/mô hình và việc so sánh, lựa chọn mô hình tốt nhất trong số các mô hình ứng viên.",
      "ref": "ML_DM-giai.pdf, tr.7"
    },
    {
      "id": "e03-q44",
      "chapter": 7,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-03",
        "evaluation",
        "cross-validation"
      ],
      "dedupKey": "exam:e03-q44",
      "stem": "Hãy chọn các phát biểu đúng",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Đánh giá chéo có thể được dùng để đánh giá hiệu quả và lựa chọn tham số cho một mô hình học máy",
          "why": "Đúng: k-fold cross-validation vừa dùng để ước lượng sai số tổng quát hóa vừa dùng để chọn siêu tham số/mô hình."
        },
        {
          "id": "b",
          "text": "Đánh giá chéo không tốn kém thời gian",
          "why": "Sai: k-fold CV phải huấn luyện và kiểm thử mô hình k lần nên tốn thời gian hơn hold-out."
        },
        {
          "id": "c",
          "text": "Đánh giá chéo có thể tốn thời gian",
          "why": "Đúng: đặc biệt với k lớn (như Leave-One-Out) hoặc mô hình phức tạp, chi phí thời gian tăng gấp k lần."
        },
        {
          "id": "d",
          "text": "Đánh giá chéo không bị ảnh hưởng xấu từ sự ngẫu nhiên, nghĩa là việc chia tập dữ liệu một cách ngẫu nhiên không làm ảnh hưởng nhiều đến kết quả đánh giá",
          "why": "Đúng: vì mọi mẫu đều lần lượt làm dữ liệu kiểm thử và kết quả được lấy trung bình qua k lần nên giảm mạnh phương sai do chia ngẫu nhiên so với hold-out."
        },
        {
          "id": "e",
          "text": "Đánh giá chéo (Cross validation) chỉ được sử dụng để đánh giá hiệu quả của một mô hình học máy",
          "why": "Sai ở từ 'chỉ': còn được sử dụng rộng rãi để lựa chọn siêu tham số và lựa chọn mô hình."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "c",
        "d"
      ],
      "explanation": "Đánh giá chéo (Cross-validation) vừa đánh giá hiệu quả vừa chọn siêu tham số/mô hình (a), có nhược điểm là tốn thời gian vì phải huấn luyện nhiều lần (c), nhưng ưu điểm là giảm thiểu ảnh hưởng xấu của sự ngẫu nhiên khi chia dữ liệu nhờ lấy trung bình qua nhiều fold (d).",
      "ref": "ML_DM-giai.pdf, tr.7"
    }
  ]
});
