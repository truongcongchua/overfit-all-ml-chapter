/* Sinh tự động từ quiz-json/08-final-exam-ml.json bằng web/tools/build-exams.js, không sửa tay. */
DATA.addExam({
  "id": "exam-08",
  "title": "Đề thi cuối kỳ IT3190 – Final Exam ML (44 câu)",
  "sourceFile": "final-exam-ML.pdf",
  "description": "Nguồn: final-exam-ML.pdf.",
  "questions": [
    {
      "id": "e08-q01",
      "chapter": 6,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-08",
        "svm"
      ],
      "dedupKey": "exam:e01-q29",
      "stem": "Những phát biểu nào sau đây là đúng về bài toán đối ngẫu và SVM?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Chúng ta sử dụng nhân tử Lagrange trong vấn đề tối ưu với ràng buộc bất đẳng thức tuyến tính",
          "why": "Đúng: bài toán gốc SVM tối ưu hàm bậc hai dưới các ràng buộc bất đẳng thức tuyến tính y_{i}(w^{T}x_{i} + b) ≥ 1 (hoặc ≥ 1 - ξ_{i}) bằng nhân tử Lagrange và điều kiện KKT."
        },
        {
          "id": "b",
          "text": "Khi giải quyết bài toán đối ngẫu của SVM, chúng ta chỉ cần tích vô hướng của x_{i} và x_{j} cho tất cả i, j, và không cần thông tin của x_{i}.",
          "why": "Đúng: hàm mục tiêu đối ngẫu chỉ phụ thuộc vào tích vô hướng ⟨x_{i}, x_{j}⟩ (cơ sở cho kernel trick)."
        },
        {
          "id": "c",
          "text": "Chúng ta sử dụng nhân tử Lagrange trong vấn đề tối ưu với ràng buộc bất đẳng thức bậc 2",
          "why": "Sai: trong SVM, hàm mục tiêu là bậc 2 còn các ràng buộc bất đẳng thức là tuyến tính."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "b"
      ],
      "explanation": "Bài toán gốc của SVM có hàm mục tiêu bậc 2 với các ràng buộc bất đẳng thức tuyến tính nên dùng nhân tử Lagrange để lập bài toán đối ngẫu (a). Trong dạng đối ngẫu, dữ liệu chỉ xuất hiện qua các tích vô hướng x_{i}^{T}x_{j} mà không cần biểu diễn tường minh từng x_{i} (b).",
      "ref": "final-exam-ML.pdf, tr.1"
    },
    {
      "id": "e08-q02",
      "chapter": 5,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-08",
        "neural-network"
      ],
      "dedupKey": "exam:e01-q30",
      "stem": "Tất cả các mạng nơ-ron tính toán các hàm phi tuyến theo bộ tham số của nó?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "True",
          "why": "Sai: lượng từ 'tất cả' bị bác bỏ bởi trường hợp mạng nơ-ron đơn tầng dùng hàm kích hoạt tuyến tính."
        },
        {
          "id": "b",
          "text": "False",
          "why": "Đúng: một mạng nơ-ron không có tầng ẩn và dùng hàm kích hoạt tuyến tính (đồng nhất) f(x; w, b) = w^{T}x + b tính một hàm tuyến tính theo bộ tham số (w, b)."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Phát biểu dùng lượng từ 'Tất cả' là Sai (False), vì một mạng nơ-ron đơn tầng dùng hàm kích hoạt tuyến tính (identity) tính hàm tuyến tính theo bộ tham số w, b. Lưu ý: trong ảnh gốc tích xanh nhầm vào True (a).",
      "ref": "final-exam-ML.pdf, tr.2"
    },
    {
      "id": "e08-q03",
      "chapter": 5,
      "type": "multi",
      "level": 3,
      "tags": [
        "exam-08",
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
          "why": "Sai: thêm nhiều tầng ẩn làm tăng độ phức tạp mô hình và khiến hiện tượng quá khớp (overfitting) nghiêm trọng hơn."
        },
        {
          "id": "b",
          "text": "Kích thước dữ liệu huấn luyện không đủ lớn. Thu thập một dữ liệu lớn hơn và huấn luyện lại nó.",
          "why": "Đúng: thu thập thêm dữ liệu huấn luyện là một trong những cách hiệu quả nhất để giảm quá khớp."
        },
        {
          "id": "c",
          "text": "Sử dụng cách khởi tạo khác và huấn luyện mạng nhiều lần. Sử dụng kết quả dự đoán trung bình của các mạng đã được huấn luyện để đưa ra dự đoán cho dữ liệu kiểm thử",
          "why": "Đúng: kết hợp trung bình nhiều mạng khởi tạo khác nhau (ensemble) giúp giảm phương sai và cải thiện khả năng tổng quát hóa."
        },
        {
          "id": "d",
          "text": "Thử nghiệm với các tốc độ học khác nhau (learning rate) và bổ sung thêm thành phần hiệu chỉnh (regularization) vào hàm mục tiêu",
          "why": "Đúng: bổ sung regularization giảm quá khớp, còn điều chỉnh learning rate giúp quá trình tối ưu hội tụ vào nghiệm tổng quát tốt hơn."
        }
      ],
      "partial": true,
      "answer": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Lỗi huấn luyện thấp nhưng lỗi kiểm thử cao là dấu hiệu của quá khớp (overfitting), có thể kèm hội tụ vào cực tiểu cục bộ kém tổng quát. Các biện pháp phù hợp là tăng kích thước tập huấn luyện (b), huấn luyện nhiều mạng với khởi tạo khác nhau rồi lấy trung bình dự đoán (c), và bổ sung regularization cùng thử nghiệm tốc độ học (d); không nên thêm tầng ẩn trên cùng tập dữ liệu (a). Lưu ý: trong ảnh gốc tích xanh nhầm (a, d), bỏ sót (b, c).",
      "ref": "final-exam-ML.pdf, tr.3"
    },
    {
      "id": "e08-q04",
      "chapter": 7,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-08",
        "knn",
        "overfitting"
      ],
      "dedupKey": "exam:e01-q15",
      "stem": "Đối với giải thuật học láng giềng gần nhất, điều gì xảy ra nếu sử dụng một số lượng rất lớn các láng giềng gần nhất để đưa ra dự đoán?",
      "ext": true,
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Kết quả dự đoán sẽ có xu hướng trở nên chính xác hơn",
          "why": "Sai: khi k quá lớn, mô hình bỏ qua cấu trúc cục bộ của dữ liệu nên độ chính xác giảm."
        },
        {
          "id": "b",
          "text": "Kết quả dự đoán sẽ có xu hướng là hiển nhiên (trivial)",
          "why": "Đúng: khi k tiến tới kích thước tập huấn luyện N, mọi điểm truy vấn đều được dự đoán là lớp đa số (hoặc giá trị trung bình toàn cục) — một dự đoán hiển nhiên."
        },
        {
          "id": "c",
          "text": "Giải thuật học láng giềng gần nhất sẽ có xu hướng học quá khớp (overfitting)",
          "why": "Sai: k quá nhỏ (vd k = 1) mới dễ gây overfitting; k quá lớn gây underfitting."
        },
        {
          "id": "d",
          "text": "Giải thuật học láng giềng gần nhất sẽ có xu hướng học chưa khớp (underfitting)",
          "why": "Đúng: k rất lớn làm biên quyết định quá trơn/đơn giản, độ chệch (bias) cao dẫn tới underfitting."
        }
      ],
      "partial": true,
      "answer": [
        "b",
        "d"
      ],
      "explanation": "Trong k-NN, khi số láng giềng k quá lớn (tiến gần cỡ tập huấn luyện), dự đoán trở nên hằng số/hiển nhiên theo lớp chiếm đa số toàn cục (b) và mô hình có độ chệch cao nên bị chưa khớp (underfitting) (d).",
      "ref": "final-exam-ML.pdf, tr.4"
    },
    {
      "id": "e08-q05",
      "chapter": 7,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-08",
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
          "why": "Sai: cần xây dựng nhiều cây quyết định trên các tập mẫu bootstrap nên tốn thời gian huấn luyện."
        },
        {
          "id": "b",
          "text": "K-NN",
          "why": "Đúng: K-NN là thuật toán học lười (lazy learning), chỉ lưu trữ tập huấn luyện mà hầu như không phải tối ưu tham số trong pha huấn luyện."
        },
        {
          "id": "c",
          "text": "linear SVM",
          "why": "Sai: cần giải bài toán tối ưu bậc hai (hoặc tối ưu lặp) trên tập huấn luyện lớn."
        },
        {
          "id": "d",
          "text": "Neural nets",
          "why": "Sai: cần nhiều vòng lặp lan truyền ngược (backpropagation) trên tập dữ liệu lớn nên huấn luyện tốn thời gian."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "K-NN thuộc nhóm học lười (lazy learner): pha huấn luyện chỉ đơn giản là lưu trữ dữ liệu huấn luyện nên có thời gian huấn luyện nhỏ nhất (chi phí tính toán chủ yếu dồn sang pha dự đoán).",
      "ref": "final-exam-ML.pdf, tr.5"
    },
    {
      "id": "e08-q06",
      "chapter": 12,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-08",
        "apriori"
      ],
      "dedupKey": "exam:e01-q34",
      "stem": "Giả sử rằng chúng ta có một cơ sở dữ liệu trong đó mỗi giao dịch chứa cả tên và giá của từng item. Thông tin về giá có ảnh hưởng đến chất lượng của thuật toán Apriori không?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "True",
          "why": "Sai: thuật toán Apriori chuẩn không sử dụng thông tin định lượng như giá tiền của item."
        },
        {
          "id": "b",
          "text": "False",
          "why": "Đúng: Apriori chỉ dựa trên sự xuất hiện hay không xuất hiện của các mục (dữ liệu giỏ hàng nhị phân) để tính support và confidence."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Thuật toán Apriori kinh điển chỉ xét tập các item xuất hiện trong mỗi giao dịch để tính độ hỗ trợ (support) và độ tin cậy (confidence), không dùng thông tin giá cả, nên giá không ảnh hưởng tới kết quả của Apriori (False).",
      "ref": "final-exam-ML.pdf, tr.6"
    },
    {
      "id": "e08-q07",
      "chapter": 8,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-08",
        "clustering"
      ],
      "dedupKey": "exam:e03-q26",
      "stem": "Một cụm là",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "phép toán làm việc trên cơ sở dữ liệu để biến đổi hoặc đơn giản hóa dữ liệu nhằm chuẩn bị cho thuật toán máy học hoặc khai phá dữ liệu",
          "why": "Sai: đây là mô tả của bước tiền xử lý dữ liệu (data preprocessing)."
        },
        {
          "id": "b",
          "text": "là nhóm các đối tượng giống và khác nhau",
          "why": "Sai: các đối tượng trong cùng một cụm phải giống nhau, không phải lẫn lộn giống và khác nhau."
        },
        {
          "id": "c",
          "text": "biểu diễn tượng trưng về các sự kiện hoặc ý tưởng mà từ đó thông tin có thể được trích xuất",
          "why": "Sai: đây là khái niệm về dữ liệu (data), không phải cụm."
        },
        {
          "id": "d",
          "text": "là một nhóm các đối tượng giống nhau và chúng khác biệt lớn với các đối tượng của nhóm khác",
          "why": "Đúng: định nghĩa chuẩn của một cụm (cluster): độ tương đồng nội cụm cao và độ khác biệt liên cụm lớn."
        }
      ],
      "answer": [
        "d"
      ],
      "explanation": "Theo định nghĩa phân cụm dữ liệu, một cụm là tập hợp các đối tượng tương tự nhau (độ tương đồng trong cụm cao) và khác biệt lớn với các đối tượng thuộc những cụm khác.",
      "ref": "final-exam-ML.pdf, tr.7"
    },
    {
      "id": "e08-q08",
      "chapter": 5,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-08",
        "neural-network"
      ],
      "dedupKey": "exam:e01-q35",
      "stem": "Một mạng nơ-ron nhân tạo có thể được coi là một hàm phi tuyến. Hàm phi tuyến đó theo gì?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Cả tín hiệu vào x và bộ trọng số",
          "why": "Đúng: do có hàm kích hoạt phi tuyến và phép hợp qua các tầng, đầu ra mạng nơ-ron là hàm phi tuyến theo cả véctơ đầu vào x lẫn bộ trọng số W."
        },
        {
          "id": "b",
          "text": "Bộ trọng số",
          "why": "Sai vì thiếu: mạng nơ-ron không chỉ phi tuyến theo bộ trọng số mà còn phi tuyến theo đầu vào x."
        },
        {
          "id": "c",
          "text": "Tín hiệu đầu vào x",
          "why": "Sai vì thiếu: mạng nơ-ron cũng là hàm phi tuyến theo bộ trọng số W (vì thế hàm mất mát không lồi theo W)."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Với các hàm kích hoạt phi tuyến (như Sigmoid, Tanh, ReLU) và cấu trúc nhiều tầng, ánh xạ f(x; W) của mạng nơ-ron là hàm phi tuyến theo cả tín hiệu đầu vào x lẫn bộ trọng số W. Lưu ý: trong ảnh gốc tích xanh vào (b) và khoanh xanh vào (c) đều chưa đúng.",
      "ref": "final-exam-ML.pdf, tr.8"
    },
    {
      "id": "e08-q09",
      "chapter": 1,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-08",
        "intro"
      ],
      "dedupKey": "exam:e03-q04",
      "stem": "Một biến quan sát được có thể biểu diễn",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "bất kể thứ gì",
          "why": "Sai: biến quan sát được không biểu diễn những sự kiện/đại lượng ẩn không thể đo lường hay quan sát."
        },
        {
          "id": "b",
          "text": "một sự kiện mà không thể quan sát được",
          "why": "Sai: đó là biến ẩn (latent/hidden variable), không phải biến quan sát được."
        },
        {
          "id": "c",
          "text": "một sự kiện mà có thể quan sát được hoặc không",
          "why": "Sai: biến quan sát được phải gắn với đại lượng/sự kiện quan sát được trong thực tế."
        },
        {
          "id": "d",
          "text": "một sự kiện mà có thể quan sát được trong thực tế",
          "why": "Đúng: biến quan sát được (observable variable) biểu diễn các thuộc tính hay sự kiện có thể đo đạc, quan sát trực tiếp trong thực tế."
        }
      ],
      "answer": [
        "d"
      ],
      "explanation": "Biến quan sát được (observable variable) là biến biểu diễn một sự kiện hoặc thuộc tính có thể quan sát, đo lường trực tiếp trong thực tế (trái với biến ẩn – latent variable).",
      "ref": "final-exam-ML.pdf, tr.9"
    },
    {
      "id": "e08-q10",
      "chapter": 3,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-08",
        "linear-regression"
      ],
      "dedupKey": "exam:e03-q11",
      "stem": "Trong hồi quy tuyến tính, ta thường muốn tìm một hàm f(x; w) = w_{0} + w_{1}x_{1} + ... + w_{n}x_{n} từ không gian hàm F, trong đó w = (w_{0}, w_{1}, ..., w_{n}) thuộc một không gian tham số W. Ta có thể nói gì về F và W?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Chúng có thể giao nhau",
          "why": "Sai: phần tử của F là các hàm số, còn phần tử của W là các véctơ số thực, hai tập hợp khác bản chất nên không giao nhau."
        },
        {
          "id": "b",
          "text": "Chúng không giao nhau",
          "why": "Đúng: F là tập hợp các ánh xạ f: R^{n} → R còn W = R^{n+1} là tập các véctơ tham số w; dù tương ứng 1-1, về mặt tập hợp F ∩ W = ∅."
        },
        {
          "id": "c",
          "text": "Chúng là một",
          "why": "Sai: không gian hàm F và không gian tham số W có song ánh với nhau nhưng không phải cùng một tập hợp."
        },
        {
          "id": "d",
          "text": "Ta không thể nói chúng giao nhau hay không giao nhau",
          "why": "Sai: ta xác định rõ được bản chất phần tử của F (hàm số) và W (véctơ thực) nên khẳng định được chúng không giao nhau."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Không gian hàm F gồm các hàm tuyến tính f(·; w): R^{n} → R, còn không gian tham số W ⊆ R^{n+1} gồm các véctơ hệ số w = (w_{0}, w_{1}, ..., w_{n}). Tuy có tương ứng 1-1 giữa w ∈ W và f(·; w) ∈ F, hai tập hợp này khác loại phần tử nên không giao nhau (F ∩ W = ∅). Lưu ý: trong ảnh gốc tích xanh và khoanh xanh nhầm vào (d).",
      "ref": "final-exam-ML.pdf, tr.10"
    },
    {
      "id": "e08-q11",
      "chapter": 7,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-08",
        "evaluation"
      ],
      "dedupKey": "exam:e03-q44",
      "stem": "Hãy chọn các phát biểu đúng",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Đánh giá chéo có thể được dùng để đánh giá hiệu quả và lựa chọn tham số cho một mô hình học máy",
          "why": "Đúng: cross-validation vừa dùng để ước lượng hiệu năng tổng quát hóa vừa dùng để chọn siêu tham số/mô hình."
        },
        {
          "id": "b",
          "text": "Đánh giá chéo không tốn kém thời gian",
          "why": "Sai: phải huấn luyện và kiểm thử mô hình lặp lại k lần nên tốn kém thời gian hơn hold-out."
        },
        {
          "id": "c",
          "text": "Đánh giá chéo có thể tốn thời gian",
          "why": "Đúng: chi phí tính toán tăng theo số fold k (đặc biệt với LOOCV hoặc mô hình lớn)."
        },
        {
          "id": "d",
          "text": "Đánh giá chéo không bị ảnh hưởng xấu từ sự ngẫu nhiên, nghĩa là việc chia tập dữ liệu một cách ngẫu nhiên không làm ảnh hưởng nhiều đến kết quả đánh giá",
          "why": "Đúng: vì mọi mẫu đều lần lượt làm tập kiểm thử và lấy trung bình qua k fold, cross-validation giảm mạnh phương sai do sự ngẫu nhiên của một lần chia."
        },
        {
          "id": "e",
          "text": "Đánh giá chéo (Cross validation) chỉ được sử dụng để đánh giá hiệu quả của một mô hình học máy",
          "why": "Sai: ngoài đánh giá hiệu quả, đánh giá chéo còn được dùng phổ biến cho lựa chọn mô hình và tinh chỉnh siêu tham số."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "c",
        "d"
      ],
      "explanation": "Đánh giá chéo (k-fold cross-validation) có thể dùng cho cả đánh giá hiệu quả lẫn lựa chọn siêu tham số (a), có nhược điểm là tốn thời gian do huấn luyện k lần (c), và có ưu điểm là giảm ảnh hưởng xấu từ tính ngẫu nhiên của việc chia dữ liệu so với hold-out (d). Lưu ý: trong ảnh gốc chỉ tích (a, c) và bỏ sót (d).",
      "ref": "final-exam-ML.pdf, tr.11"
    },
    {
      "id": "e08-q12",
      "chapter": 4,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-08",
        "decision-tree"
      ],
      "dedupKey": "exam:e01-q27",
      "stem": "Hàm đánh giá Information Gain có xu hướng...",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "đẩy các thuộc tính có độ giảm ít hơn về mức độ hỗn tạp về phía gần hơn các nút lá",
          "why": "Đúng: thuộc tính có Information Gain nhỏ hơn (giảm entropy ít hơn) sẽ được chọn sau, nằm ở tầng sâu hơn gần các nút lá."
        },
        {
          "id": "b",
          "text": "đẩy các thuộc tính có độ giảm nhiều hơn về mức độ hỗn tạp về phía gần hơn nút gốc",
          "why": "Đúng: ở mỗi bước phân hoạch tham lam từ trên xuống, thuộc tính có Information Gain lớn nhất (giảm hỗn tạp nhiều nhất) được chọn trước, gần nút gốc."
        },
        {
          "id": "c",
          "text": "đẩy các thuộc tính có độ giảm ít hơn về mức độ hỗn tạp về phía gần hơn nút gốc",
          "why": "Sai: ngược với nguyên lý chọn thuộc tính tối đa hóa Information Gain."
        },
        {
          "id": "d",
          "text": "đẩy các thuộc tính có độ giảm nhiều hơn về mức độ hỗn tạp về phía gần hơn các nút lá",
          "why": "Sai: ngược với nguyên lý xây dựng cây quyết định từ gốc xuống lá."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "b"
      ],
      "explanation": "Thuật toán xây dựng cây quyết định (như ID3) chọn thuộc tính có Information Gain lớn nhất (giảm mức độ hỗn tạp/entropy nhiều nhất) ở gần nút gốc (b), do đó các thuộc tính giảm hỗn tạp ít hơn bị đẩy xuống phía gần các nút lá (a).",
      "ref": "final-exam-ML.pdf, tr.12"
    },
    {
      "id": "e08-q13",
      "chapter": 3,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-08",
        "linear-regression",
        "regularization"
      ],
      "dedupKey": "exam:e03-q15",
      "stem": "Hồi quy Ridge sẽ tìm:\n```math\nw^{*} = arg min_{w} Σ_{i=1}^{M} (y_{i} - w_{0} - w_{1}x_{i1} - ... - w_{n}x_{in})^{2} + λ ||w||_{2}^{2}\n```\nkhi cần học một hàm từ một tập học {(x_{1}, y_{1}), ..., (x_{M}, y_{M})}. Tham số λ gợi ý điều gì?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Khi λ → +∞, hàm học được sẽ có xu hướng bị underfitting",
          "why": "Đúng: λ rất lớn phạt nặng chuẩn L2 của w, ép các trọng số về gần 0 làm mô hình quá đơn giản dẫn tới underfitting."
        },
        {
          "id": "b",
          "text": "Khi λ → +∞, hàm học được sẽ có xu hướng bị overfitting",
          "why": "Sai: λ càng lớn hiệu chỉnh càng mạnh nên giảm overfitting và tăng nguy cơ underfitting."
        },
        {
          "id": "c",
          "text": "Khi λ → 0, hàm học được sẽ có xu hướng bị underfitting",
          "why": "Sai: khi λ → 0, thành phần hiệu chỉnh biến mất nên mô hình có xu hướng overfitting chứ không phải underfitting."
        },
        {
          "id": "d",
          "text": "λ chẳng liên quan gì đến overfitting hay underfitting",
          "why": "Sai: λ là siêu tham số điều khiển trực tiếp sự đánh đổi giữa bias (underfitting) và variance (overfitting)."
        },
        {
          "id": "e",
          "text": "Khi λ → 0, hàm học được sẽ có xu hướng bị overfitting",
          "why": "Đúng: khi λ → 0, bài toán trở về hồi quy bình phương tối thiểu không hiệu chỉnh, dễ khớp quá mức với nhiễu trên tập huấn luyện."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "e"
      ],
      "explanation": "Trong hồi quy Ridge, λ điều chỉnh mức phạt L2 lên trọng số: khi λ → +∞ các trọng số bị co về 0 gây underfitting (a); khi λ → 0 không còn hiệu chỉnh nên mô hình dễ bị overfitting (e).",
      "ref": "final-exam-ML.pdf, tr.13"
    },
    {
      "id": "e08-q14",
      "chapter": 7,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-08",
        "evaluation"
      ],
      "dedupKey": "exam:e01-q24",
      "stem": "Cái gì là nhược điểm của Hold-out, nhưng lại có thể được giải quyết trong lấy mẫu phân tầng (stratified sampling) khi đánh giá hiệu quả?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Ảnh hưởng xấu của sự mất cân bằng giữa các lớp",
          "why": "Đúng: lấy mẫu phân tầng đảm bảo tỷ lệ các lớp trong tập huấn luyện và tập kiểm thử khớp với tỷ lệ gốc, khắc phục việc chia ngẫu nhiên làm thiếu/mất lớp thiểu số."
        },
        {
          "id": "b",
          "text": "Ảnh hưởng xấu của thời gian đánh giá",
          "why": "Sai: Hold-out vốn có ưu điểm là nhanh, không gặp nhược điểm về thời gian đánh giá."
        },
        {
          "id": "c",
          "text": "Ảnh hưởng xấu của tính ngẫu nhiên lên kết quả đánh giá, do cỡ của tập dữ liệu bé",
          "why": "Sai: nhược điểm cỡ tập dữ liệu bé cần khắc phục bằng cross-validation hoặc lặp hold-out nhiều lần/bootstrap, không chỉ bằng phân tầng."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Khi dữ liệu mất cân bằng lớp, chia Hold-out ngẫu nhiên thuần túy có thể làm tập kiểm thử hoặc tập huấn luyện bị lệch tỷ lệ lớp nghiêm trọng. Lấy mẫu phân tầng (stratified sampling) giữ nguyên phân bố lớp ở cả hai tập.",
      "ref": "final-exam-ML.pdf, tr.14"
    },
    {
      "id": "e08-q15",
      "chapter": 7,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-08",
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
          "why": "Sai vì giới hạn quá hẹp: điều này đúng bất kể số lượng thuộc tính kiểu số là ít hay nhiều."
        },
        {
          "id": "b",
          "text": "Bất kể số lượng các thuộc tính kiểu số, giải thuật học láng giềng gần nhất đạt độ chính xác cao hơn nếu các thuộc tính kiểu số đó có cùng khoảng giá trị.",
          "why": "Đúng: k-NN tính khoảng cách trực tiếp trên các thuộc tính số, nên chuẩn hóa về cùng miền giá trị luôn cần thiết để tránh thuộc tính có thang đo lớn lấn át các thuộc tính khác."
        },
        {
          "id": "c",
          "text": "Khi số lượng các thuộc tính kiểu số là nhiều, giải thuật học láng giềng gần nhất đạt độ chính xác cao hơn nếu các thuộc tính kiểu số đó có cùng khoảng giá trị.",
          "why": "Sai vì giới hạn quá hẹp: ngay cả khi chỉ có 2 thuộc tính số, sự chênh lệch thang đo vẫn làm lệch khoảng cách."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Vì k-NN dựa trên độ đo khoảng cách (như Euclid, Manhattan), nếu các thuộc tính số có khoảng giá trị chênh lệch lớn thì thuộc tính có miền rộng sẽ chi phối hoàn toàn khoảng cách bất kể số chiều là ít hay nhiều. Do đó đưa các thuộc tính số về cùng khoảng giá trị (feature scaling) giúp cải thiện độ chính xác trong mọi trường hợp.",
      "ref": "final-exam-ML.pdf, tr.15"
    },
    {
      "id": "e08-q16",
      "chapter": 5,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-08",
        "neural-network"
      ],
      "dedupKey": "exam:e01-q02",
      "stem": "Trong mạng nơ-ron, đâu là lợi ích của hàm kích hoạt ReLU so với hàm kích hoạt Sigmoid?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "ReLUs chấp nhận tính toán lan truyền ngược gradient nhanh hơn",
          "why": "Đúng: ReLU(z) = max(0, z) có đạo hàm đơn giản (0 hoặc 1) và không bị bão hòa ở miền dương, giúp tránh tiêu biến đạo hàm và lan truyền ngược nhanh hơn Sigmoid."
        },
        {
          "id": "b",
          "text": "ReLUs có thể sử dụng cho tầng đầu ra, trong khi hàm sigmoid thì không thể",
          "why": "Sai: Sigmoid được dùng rất phổ biến ở tầng đầu ra cho bài toán phân lớp nhị phân."
        },
        {
          "id": "c",
          "text": "ReLUs chấp nhận mô hình học một đường quyết định phi tuyến",
          "why": "Sai: cả Sigmoid và ReLU đều là hàm kích hoạt phi tuyến, đây không phải lợi ích riêng của ReLU."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "So với Sigmoid (có phép tính mũ và bị bão hòa đạo hàm ở hai đầu), hàm ReLU có công thức và đạo hàm cực kỳ đơn giản (bằng 1 khi z > 0), giúp tránh tiêu biến gradient và tính lan truyền ngược nhanh hơn.",
      "ref": "final-exam-ML.pdf, tr.16"
    },
    {
      "id": "e08-q17",
      "chapter": 4,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-08",
        "decision-tree"
      ],
      "dedupKey": "exam:e03-q27",
      "stem": "Với một cây quyết định học được, thì nhãn phân loại đối với 1 ví dụ mới được xác định bởi việc duyệt (đi theo)...",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "một đường đi duy nhất trong cây",
          "why": "Đúng: tại mỗi nút trong, các nhánh là phân hoạch rời nhau theo điều kiện kiểm tra nên mỗi ví dụ mới đi theo đúng một đường từ nút gốc tới một nút lá."
        },
        {
          "id": "b",
          "text": "đường đi có độ sâu lớn nhất trong cây",
          "why": "Sai: ví dụ mới có thể dừng ở bất kỳ nút lá nào (nông hoặc sâu) tùy theo giá trị thuộc tính của nó."
        },
        {
          "id": "c",
          "text": "tất cả các đường đi trong cây",
          "why": "Sai: mỗi mẫu chỉ thỏa mãn điều kiện của một nhánh tại mỗi nút, không duyệt tất cả các đường đi."
        },
        {
          "id": "d",
          "text": "đường đi có độ sâu nhỏ nhất trong cây",
          "why": "Sai: đường đi phụ thuộc vào giá trị thuộc tính của ví dụ chứ không nhất thiết là đường ngắn nhất."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Khi phân loại một ví dụ mới bằng cây quyết định, ta bắt đầu từ nút gốc và tại mỗi nút trong rẽ theo đúng một nhánh khớp với giá trị thuộc tính của ví dụ, tạo thành một đường đi duy nhất đến một nút lá mang nhãn dự đoán.",
      "ref": "final-exam-ML.pdf, tr.17"
    },
    {
      "id": "e08-q18",
      "chapter": 10,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-08",
        "bayes"
      ],
      "dedupKey": "exam:e01-q25",
      "stem": "Phát biểu nào sau đây là SAI về Maximum A Posteriori estimation (MAP)?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "MAP cần biết vài tri thức về các (siêu) tham số của mô hình",
          "why": "Phát biểu này ĐÚNG (không chọn): MAP cần phân bố tiên nghiệm P(θ) (cùng các siêu tham số tiên nghiệm)."
        },
        {
          "id": "b",
          "text": "MAP có thể được dùng để học một mô hình từ dữ liệu",
          "why": "Phát biểu này ĐÚNG (không chọn): MAP tìm ước lượng điểm tham số θ_{MAP} = arg max_{θ} P(θ | D) để học mô hình từ dữ liệu."
        },
        {
          "id": "c",
          "text": "MAP không cần biết bất kỳ tri thức nào về các (siêu) tham số của mô hình",
          "why": "Phát biểu này SAI (cần chọn): trái với MLE, MAP bắt buộc phải có phân bố tiên nghiệm về tham số."
        },
        {
          "id": "d",
          "text": "MAP có thể ước lượng phân bố hậu nghiệm đầy đủ từ một tập dữ liệu",
          "why": "Phát biểu này SAI (cần chọn): MAP chỉ đưa ra một ước lượng điểm (mode của phân bố hậu nghiệm), không ước lượng toàn bộ phân bố hậu nghiệm."
        },
        {
          "id": "e",
          "text": "MAP có thể thực hiện suy diễn và phán đoán cho các ví dụ (quan sát) cụ thể",
          "why": "Phát biểu này ĐÚNG (không chọn): quy tắc MAP chọn lớp cực đại hóa xác suất hậu nghiệm P(y | x) để dự đoán cho quan sát cụ thể."
        }
      ],
      "partial": true,
      "answer": [
        "c",
        "d"
      ],
      "explanation": "Đề hỏi các phát biểu SAI về MAP: (c) sai vì MAP yêu cầu tri thức tiên nghiệm P(θ) về (siêu) tham số; (d) sai vì MAP chỉ tìm một ước lượng điểm (giá trị cực đại của hậu nghiệm) chứ không ước lượng phân bố hậu nghiệm đầy đủ như suy diễn Bayes toàn phần.",
      "ref": "final-exam-ML.pdf, tr.18"
    },
    {
      "id": "e08-q19",
      "chapter": 4,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-08",
        "decision-tree"
      ],
      "dedupKey": "exam:e01-q21",
      "stem": "Hàm đánh giá nào để chọn thuộc tính kiểm tra là phù hợp nhất đối với các biến (thuộc tính) kiểu định danh có nhiều giá trị?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Entropy",
          "why": "Sai: Entropy chỉ đo độ hỗn tạp của một tập dữ liệu, không khắc phục thiên lệch chọn thuộc tính nhiều giá trị."
        },
        {
          "id": "b",
          "text": "Gain Ratio",
          "why": "Đúng: Gain Ratio (trong C4.5) chia Information Gain cho SplitInfo để phạt các thuộc tính định danh có quá nhiều giá trị phân biệt."
        },
        {
          "id": "c",
          "text": "Information Gain",
          "why": "Sai: Information Gain có nhược điểm là thiên vị (bias) các thuộc tính có nhiều giá trị phân biệt (ví dụ mã ID)."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Information Gain thiên vị các thuộc tính định danh có nhiều giá trị khác nhau (vì chia thành nhiều nhánh nhỏ dễ thuần khiết). Gain Ratio = IG(D, A) / SplitInfo(D, A) chuẩn hóa độ lợi thông tin để khắc phục nhược điểm này.",
      "ref": "final-exam-ML.pdf, tr.19"
    },
    {
      "id": "e08-q20",
      "chapter": 8,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-08",
        "clustering"
      ],
      "dedupKey": "exam:e03-q37",
      "stem": "Thuật toán K-means",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "có thể hội tụ tới các cụm khác nhau, phụ thuộc vào cách khởi tạo tâm cụm",
          "why": "Đúng: bài toán K-means không lồi nên chỉ đảm bảo hội tụ tới cực tiểu cục bộ, phụ thuộc vào vị trí khởi tạo tâm cụm."
        },
        {
          "id": "b",
          "text": "luôn hội tụ tới một cách phân cụm duy nhất",
          "why": "Sai: với các cách khởi tạo tâm cụm khác nhau, K-means có thể cho ra các kết quả phân cụm khác nhau."
        },
        {
          "id": "c",
          "text": "nhạy cảm với dữ liệu ngoại lai (outliers)",
          "why": "Đúng: tâm cụm được cập nhật bằng trung bình cộng (mean) và hàm mục tiêu là tổng bình phương khoảng cách nên rất dễ bị kéo lệch bởi ngoại lai."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "c"
      ],
      "explanation": "K-means hội tụ về cực tiểu cục bộ phụ thuộc vào khởi tạo tâm cụm ban đầu (a) và dùng giá trị trung bình cộng để cập nhật tâm nên nhạy cảm với dữ liệu ngoại lai (c).",
      "ref": "final-exam-ML.pdf, tr.20"
    },
    {
      "id": "e08-q21",
      "chapter": 6,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-08",
        "svm"
      ],
      "dedupKey": "exam:e01-q13",
      "stem": "Với soft-margin SVM, những mẫu nào sẽ có giá trị ξ_{i} khác 0",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Tất cả các mẫu nằm trên siêu phẳng lề",
          "why": "Sai: các mẫu nằm đúng trên siêu phẳng lề thỏa y_{i}(w^{T}x_{i} + b) = 1 nên có ξ_{i} = 0."
        },
        {
          "id": "b",
          "text": "Tất cả các mẫu nằm ngoài lề",
          "why": "Sai: các mẫu phân loại đúng và nằm ngoài vùng lề thỏa y_{i}(w^{T}x_{i} + b) > 1 nên có ξ_{i} = 0."
        },
        {
          "id": "c",
          "text": "Tất cả các mẫu bị sai lớp",
          "why": "Đúng: các mẫu phân loại sai có y_{i}(w^{T}x_{i} + b) < 0 (hoặc ≤ 0), tương ứng ξ_{i} ≥ 1 > 0."
        },
        {
          "id": "d",
          "text": "Tất cả các mẫu nằm bên trong lề",
          "why": "Đúng: các mẫu phân loại đúng nhưng nằm bên trong dải lề có 0 < y_{i}(w^{T}x_{i} + b) < 1, tương ứng 0 < ξ_{i} < 1 (khác 0)."
        }
      ],
      "partial": true,
      "answer": [
        "c",
        "d"
      ],
      "explanation": "Trong soft-margin SVM với ràng buộc y_{i}(w^{T}x_{i} + b) ≥ 1 - ξ_{i} và ξ_{i} ≥ 0: các mẫu nằm ngoài hoặc trên siêu phẳng lề có ξ_{i} = 0; các mẫu nằm bên trong vùng lề (0 < ξ_{i} < 1) và các mẫu bị phân loại sai (ξ_{i} ≥ 1) đều có ξ_{i} > 0.",
      "ref": "final-exam-ML.pdf, tr.21"
    },
    {
      "id": "e08-q22",
      "chapter": 10,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-08",
        "bayes"
      ],
      "dedupKey": "exam:e01-q26",
      "stem": "Cực đại hoá khả năng (Maximum Likelihood estimation) có thể được sử dụng để",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "thực hiện suy diễn hoặc phán đoán cho một ví dụ (quan sát)",
          "why": "Sai: MLE là nguyên lý ước lượng tham số từ tập dữ liệu huấn luyện, không phải quy tắc suy diễn/dự đoán cho một ví dụ mới (khi dự đoán ta dùng mô hình đã học hoặc quy tắc hậu nghiệm MAP)."
        },
        {
          "id": "b",
          "text": "ước lượng khả năng cực đại của một mô hình",
          "why": "Đúng: MLE cực đại hóa hàm hợp lý L(θ; D) = P(D | θ), qua đó ước lượng giá trị khả năng cực đại của mô hình trên dữ liệu."
        },
        {
          "id": "c",
          "text": "suy diễn sự chính xác của một mô hình",
          "why": "Sai: độ chính xác của mô hình được đánh giá trên tập kiểm thử/validation, không suy diễn từ MLE."
        },
        {
          "id": "d",
          "text": "học một mô hình từ một tập huấn luyện",
          "why": "Đúng: MLE ước lượng bộ tham số θ_{MLE} = arg max_{θ} P(D | θ) để học mô hình xác suất từ tập huấn luyện."
        },
        {
          "id": "e",
          "text": "khám phá tri thức của một mô hình đã học",
          "why": "Sai: MLE không dùng để diễn giải hay khám phá tri thức từ mô hình đã huấn luyện sẵn."
        }
      ],
      "partial": true,
      "answer": [
        "b",
        "d"
      ],
      "explanation": "Ước lượng hợp lý cực đại (MLE) tìm bộ tham số θ cực đại hóa hàm khả năng P(D | θ), qua đó dùng để học một mô hình từ tập huấn luyện (d) và ước lượng khả năng cực đại của mô hình đó (b). Lưu ý: trong ảnh gốc tích xanh (a, b, d) kèm dấu '?', trong đó (a) bị tích thừa.",
      "ref": "final-exam-ML.pdf, tr.22"
    },
    {
      "id": "e08-q23",
      "chapter": 3,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-08",
        "linear-regression"
      ],
      "dedupKey": "exam:e03-q08",
      "stem": "Phương pháp bình phương tối thiểu chỉ có thể áp dụng được khi hàm hồi quy có độ lệch (slope/bias) dương?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "True",
          "why": "Sai: phương pháp bình phương tối thiểu không đặt ràng buộc dấu lên hệ số góc hay hệ số tự do."
        },
        {
          "id": "b",
          "text": "False",
          "why": "Đúng: OLS áp dụng được cho mọi giá trị thực (âm, dương hoặc bằng 0) của hệ số góc (slope) và độ lệch (bias)."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Phương pháp bình phương tối thiểu (OLS) tìm nghiệm w ∈ R^{n+1} cực tiểu hóa tổng bình phương sai số mà không có bất kỳ điều kiện nào yêu cầu slope hay bias phải dương. Do đó phát biểu là False.",
      "ref": "final-exam-ML.pdf, tr.23"
    },
    {
      "id": "e08-q24",
      "chapter": 8,
      "type": "single",
      "level": 3,
      "tags": [
        "exam-08",
        "clustering"
      ],
      "dedupKey": "exam:e03-q01",
      "stem": "Cho tập dữ liệu gồm các điểm dữ liệu sau: A = (0; 2), B = (0; 1) và C = (1; 0). Thuật toán K-means (với khoảng cách Euclid) với 2 cụm và tâm cụm được khởi tạo tại A và B. Khi hội tụ, tâm cụm sẽ là",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "A và C",
          "why": "Sai: B gần tâm B hơn tâm A và C cũng gần B hơn A nên cụm ban đầu là {A} và {B, C}, tâm cụm thứ hai trở thành trung điểm BC."
        },
        {
          "id": "b",
          "text": "A và trung điểm BC",
          "why": "Đúng: vòng 1 gán {A} và {B, C}, cập nhật tâm thành A = (0; 2) và M_{BC} = (0,5; 0,5); vòng 2 phân cụm giữ nguyên nên hội tụ."
        },
        {
          "id": "c",
          "text": "C và trung điểm AB",
          "why": "Sai: d(B, B) = 0 < d(B, A) = 1 và d(C, B) = √2 < d(C, A) = √5 nên A và B không nằm chung cụm."
        },
        {
          "id": "d",
          "text": "A và B",
          "why": "Sai: vì C thuộc cùng cụm với B nên tâm cụm thứ hai dịch chuyển về trung điểm BC = (0,5; 0,5)."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Khởi tạo c_{1} = A(0; 2), c_{2} = B(0; 1).\n- Bước gán 1: d(A, c_{1}) = 0 < d(A, c_{2}) = 1 → A ∈ C_{1}; d(B, c_{2}) = 0 < d(B, c_{1}) = 1 → B ∈ C_{2}; d(C, c_{2}) = √2 < d(C, c_{1}) = √5 → C ∈ C_{2}.\n- Cập nhật tâm: c_{1} = A(0; 2), c_{2} = ((0+1)/2; (1+0)/2) = (0,5; 0,5) (trung điểm BC).\n- Bước gán 2: d(B, c_{2}) = √0,5 ≈ 0,707 < d(B, c_{1}) = 1; A vẫn gần c_{1} và C vẫn gần c_{2}. Thuật toán hội tụ với hai tâm cụm là A và trung điểm BC.",
      "ref": "final-exam-ML.pdf, tr.24"
    },
    {
      "id": "e08-q25",
      "chapter": 7,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-08",
        "evaluation"
      ],
      "dedupKey": "exam:e03-q43",
      "stem": "Phát biểu nào sau đây là phù hợp nhất về lựa chọn mô hình (model selection)?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Lựa chọn mô hình quan tâm đến việc tìm thiết đặt tốt nhất về bộ (siêu) tham số trong một mô hình khi huấn luyện nó từ một tập dữ liệu. Đôi khi nó cũng nói đến việc lựa chọn một trong số các mô hình đang có.",
          "why": "Đúng: model selection bao gồm cả việc chọn bộ siêu tham số tối ưu cho một họ mô hình lẫn việc so sánh chọn ra mô hình tốt nhất giữa nhiều họ mô hình."
        },
        {
          "id": "b",
          "text": "Các phát biểu khác đều sai.",
          "why": "Sai: phát biểu (a) đã mô tả đúng và đầy đủ."
        },
        {
          "id": "c",
          "text": "Lựa chọn mô hình chỉ quan tâm đến việc lựa chọn một mô hình tốt nhất từ một tập đang có.",
          "why": "Sai vì quá hẹp: từ 'chỉ' bỏ qua bài toán tinh chỉnh siêu tham số của một mô hình."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Lựa chọn mô hình (model selection) vừa đề cập đến việc tìm cấu hình siêu tham số tốt nhất cho một mô hình khi huấn luyện từ dữ liệu, vừa bao gồm việc chọn ra mô hình phù hợp nhất trong số các mô hình ứng viên.",
      "ref": "final-exam-ML.pdf, tr.25"
    },
    {
      "id": "e08-q26",
      "chapter": 4,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-08",
        "decision-tree"
      ],
      "dedupKey": "exam:e03-q03",
      "stem": "Cây quyết định ...",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "không phải là phương pháp học có giám sát và cũng không phải là phương pháp học không giám sát",
          "why": "Sai: cây quyết định là một phương pháp học có giám sát kinh điển."
        },
        {
          "id": "b",
          "text": "là một phương pháp học có giám sát và cũng là một phương pháp học không giám sát",
          "why": "Sai: cây quyết định chuẩn cần nhãn/giá trị đầu ra để tính tiêu chí phân nhánh (entropy, Gini, MSE) nên là học có giám sát."
        },
        {
          "id": "c",
          "text": "là một phương pháp học có giám sát",
          "why": "Đúng: cây quyết định học từ dữ liệu có nhãn cho bài toán phân lớp hoặc hồi quy."
        },
        {
          "id": "d",
          "text": "là một phương pháp học không giám sát",
          "why": "Sai: học không giám sát không sử dụng nhãn đầu ra."
        }
      ],
      "answer": [
        "c"
      ],
      "explanation": "Cây quyết định (Decision Tree) là phương pháp học có giám sát (supervised learning), sử dụng dữ liệu có nhãn để xây dựng các quy tắc phân nhánh cho bài toán phân loại hoặc hồi quy.",
      "ref": "final-exam-ML.pdf, tr.26"
    },
    {
      "id": "e08-q27",
      "chapter": 12,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-08",
        "apriori"
      ],
      "dedupKey": "exam:e03-q29",
      "stem": "Tại sao bước tìm tập mục thường xuyên với kích thước 2 (2-itemsets) thường là khó nhất?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Đây luôn là bước bắt buộc để tìm bất kỳ tập mục thường xuyên lớn hơn.",
          "why": "Sai: đây không phải lý do chính khiến bước tìm 2-itemsets trở thành nút cổ chai hiệu năng."
        },
        {
          "id": "b",
          "text": "Với một xác suất cao, nó yêu cầu bộ nhớ lớn nhất so với các loại tập thường xuyên kích thước khác.",
          "why": "Đúng: số lượng cặp ứng viên C_{2} tỉ lệ bậc hai với số 1-itemset thường xuyên (|L_{1}|(|L_{1}|-1)/2), thường chiếm bộ nhớ đếm lớn nhất trước khi nguyên lý Apriori cắt tỉa mạnh ở k ≥ 3."
        },
        {
          "id": "c",
          "text": "Lý do chính là thời gian tính toán lớn",
          "why": "Sai: nút cổ chai đặc trưng của bước tìm 2-itemsets trong Apriori là bộ nhớ chính (RAM) để lưu bộ đếm cho số lượng cặp rất lớn."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Trong thuật toán Apriori, bước tìm tập phổ biến kích thước 2 (L_{2}) thường là nút cổ chai lớn nhất vì số ứng viên cặp |C_{2}| = C(|L_{1}|, 2) tăng theo bình phương |L_{1}|, đòi hỏi dung lượng bộ nhớ lớn nhất so với các kích thước k khác (từ k ≥ 3 trở đi lượng ứng viên giảm mạnh nhờ cắt tỉa).",
      "ref": "final-exam-ML.pdf, tr.27"
    },
    {
      "id": "e08-q28",
      "chapter": 2,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-08",
        "preprocessing"
      ],
      "dedupKey": "exam:e03-q31",
      "stem": "Rời rạc hoá dữ liệu (Data discretization) là",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "chuyển đổi từ liên tục thành rời rạc",
          "why": "Đúng: rời rạc hóa chia miền giá trị của thuộc tính liên tục thành một số hữu hạn các khoảng/nhãn rời rạc."
        },
        {
          "id": "b",
          "text": "tìm loại lai (outliers)",
          "why": "Sai: đây là bài toán phát hiện ngoại lai (outlier detection)."
        },
        {
          "id": "c",
          "text": "chuyển đổi dữ liệu từ rời rạc thành liên tục",
          "why": "Sai: ngược lại với định nghĩa rời rạc hóa."
        },
        {
          "id": "d",
          "text": "mở rộng dữ liệu (scale up data)",
          "why": "Sai: rời rạc hóa không phải là mở rộng kích thước dữ liệu."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Rời rạc hóa dữ liệu (data discretization) là kỹ thuật tiền xử lý biến đổi các thuộc tính số liên tục thành các giá trị hoặc khoảng rời rạc.",
      "ref": "final-exam-ML.pdf, tr.28"
    },
    {
      "id": "e08-q29",
      "chapter": 7,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-08",
        "evaluation"
      ],
      "dedupKey": "exam:e03-q20",
      "stem": "Đánh giá mô hình là",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "việc đánh giá hiệu quả (chất lượng) của một mô hình hoặc phương pháp phân tích dữ liệu chỉ bằng cách sử dụng các kịch bản thực tế",
          "why": "Sai vì từ 'chỉ': đánh giá mô hình thường sử dụng các tập dữ liệu kiểm thử/đánh giá, không chỉ dựa vào kịch bản thực tế."
        },
        {
          "id": "b",
          "text": "việc đánh giá hiệu quả (chất lượng) của một mô hình hoặc phương pháp phân tích dữ liệu, bằng cách sử dụng một hoặc nhiều tập dữ liệu",
          "why": "Đúng: đánh giá mô hình đo lường chất lượng/khả năng tổng quát hóa của mô hình trên một hoặc nhiều tập dữ liệu."
        },
        {
          "id": "c",
          "text": "việc khám phá của chúng ta về một mô hình đã được học để tìm ra tri thức mới",
          "why": "Sai: đây là diễn giải mô hình/khai phá tri thức, không phải đánh giá mô hình."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Đánh giá mô hình (model evaluation) là quá trình đo lường hiệu quả/chất lượng của một mô hình hoặc phương pháp phân tích dữ liệu dựa trên một hoặc nhiều tập dữ liệu (như hold-out, k-fold cross-validation).",
      "ref": "final-exam-ML.pdf, tr.29"
    },
    {
      "id": "e08-q30",
      "chapter": 6,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-08",
        "svm"
      ],
      "dedupKey": "exam:e01-q12",
      "stem": "Nhắc lại hàm mục tiêu của soft-margin SVM có dạng ||w||^{2} + C ∑_{i} ξ_{i}. Giảm giá trị của C có thể dẫn đến",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "tăng khả năng overfitting",
          "why": "Sai: tăng C (phạt nặng lỗi huấn luyện) mới làm tăng khả năng overfitting; giảm C làm giảm overfitting."
        },
        {
          "id": "b",
          "text": "giảm khả năng overfitting",
          "why": "Đúng: giảm C làm giảm trọng số phạt sai số trên tập huấn luyện và ưu tiên tối đa hóa độ rộng lề 2/||w||, giúp mô hình đơn giản hơn và giảm overfitting."
        },
        {
          "id": "c",
          "text": "ít nhạy cảm với ngoại lai (outliers)",
          "why": "Về mặt toán học, giảm C cũng làm mô hình ít nhạy cảm hơn với ngoại lai vì giảm phạt lên ξ_{i}; tuy nhiên trong câu chọn 1 này, đáp án trọng tâm về hiệu chỉnh là (b) giảm khả năng overfitting."
        },
        {
          "id": "d",
          "text": "lề nhỏ hơn",
          "why": "Sai: giảm C ưu tiên cực tiểu hóa ||w||^{2} nên độ rộng lề 2/||w|| lớn hơn, không nhỏ hơn."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Trong hàm mục tiêu ||w||^{2} + C · ∑_{i} ξ_{i}, giảm C làm giảm mức phạt đối với các vi phạm lề và nhấn mạnh vào cực tiểu hóa ||w||^{2} (tăng lề 2/||w||), nhờ đó giảm khả năng overfitting (b). Lưu ý: đề gốc thiết kế dạng chọn 1, dù về mặt lý thuyết (c) 'ít nhạy cảm với ngoại lai' cũng là hệ quả đúng khi giảm C.",
      "ref": "final-exam-ML.pdf, tr.30"
    },
    {
      "id": "e08-q31",
      "chapter": 7,
      "type": "single",
      "level": 3,
      "tags": [
        "exam-08",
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
          "why": "Sai: trong 7 láng giềng gần nhất không có hòa phiếu (4 thuộc c_{2}, 3 thuộc c_{1}) và ranh giới giữa điểm thứ 7 và thứ 8 tách bạch rõ (d^{2} = 4 < 5)."
        },
        {
          "id": "b",
          "text": "c_{1}",
          "why": "Sai: chỉ có 3/7 láng giềng gần nhất thuộc lớp c_{1} (điểm thứ 4 của c_{1} là (2, 3) có d^{2} = 5 nên bị loại)."
        },
        {
          "id": "c",
          "text": "c_{2}",
          "why": "Đúng: trong 7 láng giềng gần nhất có 4 điểm thuộc c_{2} và 3 điểm thuộc c_{1}, nên theo đa số dự đoán là c_{2}."
        }
      ],
      "answer": [
        "c"
      ],
      "explanation": "Tính bình phương khoảng cách Euclid d^{2} từ (1, 1) đến 8 điểm huấn luyện:\n- d^{2} = 1: (0, 1) [c_{1}], (1, 0) [c_{1}], (1, 2) [c_{1}] → 3 điểm lớp c_{1}.\n- d^{2} = 2: (0, 2) [c_{2}], (2, 2) [c_{2}] → 2 điểm lớp c_{2}.\n- d^{2} = 4: (-1, 1) [c_{2}], (1, -1) [c_{2}] → 2 điểm lớp c_{2}.\n- d^{2} = 5: (2, 3) [c_{1}] → điểm xa nhất, nằm ngoài top 7.\nVậy 7 láng giềng gần nhất gồm 4 điểm c_{2} và 3 điểm c_{1} → nhãn dự đoán là c_{2}.",
      "ref": "final-exam-ML.pdf, tr.31"
    },
    {
      "id": "e08-q32",
      "chapter": 13,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-08",
        "overfitting"
      ],
      "dedupKey": "exam:e03-q22",
      "stem": "Hãy chọn phát biểu đúng về Kém khớp (Underfitting)",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Một hàm được gọi là bị kém khớp so với hàm khác nếu nó xấp xỉ chính xác hơn trên tập dữ liệu huấn luyện, nhưng kém chính xác hơn khi phán đoán các dữ liệu trong tương lai",
          "why": "Sai: đây là định nghĩa của Quá khớp (Overfitting)."
        },
        {
          "id": "b",
          "text": "Một hàm được gọi là bị kém khớp so với hàm khác nếu nó xấp xỉ kém chính xác hơn trên tập dữ liệu huấn luyện và phán đoán các dữ liệu trong tương lai kém chính xác hơn",
          "why": "Đúng: kém khớp xảy ra khi mô hình quá đơn giản, cho sai số cao trên cả tập huấn luyện lẫn dữ liệu mới."
        },
        {
          "id": "c",
          "text": "Tất cả các lựa chọn khác là sai",
          "why": "Sai: lựa chọn (b) là định nghĩa đúng của kém khớp."
        },
        {
          "id": "d",
          "text": "Một hàm được gọi là bị kém khớp so với hàm khác nếu nó xấp xỉ kém chính xác hơn trên tập dữ liệu huấn luyện, nhưng chính xác hơn khi phán đoán các dữ liệu trong tương lai",
          "why": "Sai: một hàm dự đoán dữ liệu tương lai chính xác hơn thì tổng quát hóa tốt hơn chứ không bị kém khớp."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Kém khớp (underfitting) xảy ra khi mô hình không đủ năng lực biểu diễn quy luật dữ liệu, dẫn đến kém chính xác trên cả tập huấn luyện lẫn khi dự đoán dữ liệu trong tương lai.",
      "ref": "final-exam-ML.pdf, tr.32"
    },
    {
      "id": "e08-q33",
      "chapter": 3,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-08",
        "linear-regression"
      ],
      "dedupKey": "exam:e03-q33",
      "stem": "Phương pháp bình phương tối thiểu học một hàm f(x) = w_{0} + w_{1}x_{1} + ... + w_{n}x_{n} từ một tập học có cỡ M bằng cách tìm véctơ w^{*} = (w_{0}^{*}, w_{1}^{*}, ..., w_{n}^{*}), trong đó",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "w^{*} = arg min_{w} ∑_{i=1}^{M} (y_{i} - w_{0} - w_{1}x_{i1} - ... - w_{n}x_{in})^{2} + λ||w||_{2}^{2}",
          "why": "Sai: đây là hàm mục tiêu của hồi quy Ridge (có thêm hiệu chỉnh L2)."
        },
        {
          "id": "b",
          "text": "w^{*} = arg min_{w} ∑_{i=1}^{M} (y_{i} - w_{0} - w_{1}x_{i1} - ... - w_{n}x_{in})",
          "why": "Sai: thiếu bình phương nên sai số âm và dương triệt tiêu nhau (và hàm không bị chặn dưới)."
        },
        {
          "id": "c",
          "text": "w^{*} = arg min_{w} ∑_{i=1}^{M} (y_{i} - w_{0} - w_{1}x_{i1} - ... - w_{n}x_{in})^{2}",
          "why": "Đúng: phương pháp bình phương tối thiểu cực tiểu hóa tổng bình phương phần dư trên M mẫu huấn luyện."
        }
      ],
      "answer": [
        "c"
      ],
      "explanation": "Phương pháp bình phương tối thiểu (Ordinary Least Squares) tìm w^{*} cực tiểu hóa tổng bình phương sai số dự đoán ∑_{i=1}^{M} (y_{i} - f(x_{i}))^{2}, không có thành phần phạt L2 (đó là Ridge).",
      "ref": "final-exam-ML.pdf, tr.33"
    },
    {
      "id": "e08-q34",
      "chapter": 10,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-08",
        "bayes"
      ],
      "dedupKey": "exam:e01-q01",
      "stem": "Phân loại Bayes là",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Một lớp các thuật toán mà sử dụng tính toán về tần suất xuất hiện của các giá trị thuộc tính trong tập huấn luyện",
          "why": "Sai: tần suất chỉ là một cách ước lượng các xác suất thành phần, không phải bản chất định nghĩa của phân loại Bayes."
        },
        {
          "id": "b",
          "text": "Một lớp các thuật toán mà sử dụng các tính toán về xác suất hậu nghiệm",
          "why": "Đúng: phân loại Bayes dựa vào định lý Bayes để tính xác suất hậu nghiệm P(y | x) và chọn lớp cực đại hóa xác suất này."
        },
        {
          "id": "c",
          "text": "Một lớp các thuật toán mà sử dụng information gain",
          "why": "Sai: Information Gain là tiêu chí của cây quyết định (ID3)."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Phân loại Bayes (Bayesian classification) là lớp các thuật toán sử dụng định lý Bayes để tính xác suất hậu nghiệm P(y | x) nhằm gán nhãn cho quan sát x.",
      "ref": "final-exam-ML.pdf, tr.34"
    },
    {
      "id": "e08-q35",
      "chapter": 13,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-08",
        "overfitting"
      ],
      "dedupKey": "exam:e03-q07",
      "stem": "Hãy chọn phát biểu đúng về Quá khớp (Overfitting)",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Một hàm được gọi là bị quá khớp so với hàm khác nếu nó xấp xỉ kém chính xác hơn trên tập dữ liệu huấn luyện, nhưng chính xác hơn khi phán đoán các dữ liệu trong tương lai",
          "why": "Sai: đây là mô tả của hàm tổng quát hóa tốt hơn (không bị quá khớp)."
        },
        {
          "id": "b",
          "text": "Một hàm được gọi là bị quá khớp so với hàm khác nếu nó xấp xỉ kém chính xác hơn trên tập dữ liệu huấn luyện và phán đoán các dữ liệu trong tương lai kém chính xác hơn",
          "why": "Sai: đây là định nghĩa của Kém khớp (Underfitting)."
        },
        {
          "id": "c",
          "text": "Một hàm được gọi là bị quá khớp so với hàm khác nếu nó xấp xỉ chính xác hơn trên tập dữ liệu huấn luyện, nhưng kém chính xác hơn khi phán đoán các dữ liệu trong tương lai",
          "why": "Đúng: định nghĩa chuẩn của quá khớp (overfitting)."
        },
        {
          "id": "d",
          "text": "Tất cả các lựa chọn khác là sai",
          "why": "Sai: lựa chọn (c) đúng."
        }
      ],
      "answer": [
        "c"
      ],
      "explanation": "Theo định nghĩa chuẩn (Tom Mitchell / bài giảng IT3190), một giả thuyết h bị quá khớp nếu tồn tại giả thuyết h' có lỗi cao hơn trên tập huấn luyện nhưng lại có lỗi thấp hơn trên toàn bộ phân bố dữ liệu tương lai.",
      "ref": "final-exam-ML.pdf, tr.35"
    },
    {
      "id": "e08-q36",
      "chapter": 3,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-08",
        "linear-regression"
      ],
      "dedupKey": "exam:e03-q12",
      "stem": "Mô hình hồi quy sau đây thuộc lớp nào? f(x) = w_{0} + w_{1}x_{1} + ... + w_{n}x_{n} trong đó w_{0}, w_{1}, ..., w_{n} là các hệ số hồi quy",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Mô hình tuyến tính",
          "why": "Đúng: f(x) là tổ hợp tuyến tính của các hệ số w_{0}, w_{1}, ..., w_{n} (và cũng tuyến tính theo x)."
        },
        {
          "id": "b",
          "text": "Mô hình phi tuyến",
          "why": "Sai: biểu thức không chứa quan hệ phi tuyến theo tham số hay đầu vào."
        },
        {
          "id": "c",
          "text": "Mô hình phi tham số",
          "why": "Sai: đây là mô hình tham số với số lượng tham số cố định là n + 1."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Hàm f(x) = w_{0} + w_{1}x_{1} + ... + w_{n}x_{n} là mô hình hồi quy tuyến tính (thuộc lớp mô hình tuyến tính và là mô hình tham số).",
      "ref": "final-exam-ML.pdf, tr.36"
    },
    {
      "id": "e08-q37",
      "chapter": 12,
      "type": "single",
      "level": 3,
      "tags": [
        "exam-08",
        "apriori"
      ],
      "dedupKey": "exam:e03-q32",
      "stem": "Cho trước các tập mục kích thước là 2 (2-itemsets) và tổng số hỗ trợ (support count) của chúng như trong bảng sau đây.\n\n| 2-itemset | Count |\n|---|---|\n| {I1, I2} | 6 |\n| {I1, I3} | 7 |\n| {I1, I4} | 4 |\n| {I2, I3} | 6 |\n| {I2, I4} | 9 |\n| {I3, I4} | 6 |\n\nNếu ngưỡng của support count là 6, theo thuật toán Apriori, tập mục 3-itemset nào sau đây không phải là tập mục thường xuyên?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "{I2, I3, I4}",
          "why": "Sai: cả ba tập con kích thước 2 là {I2, I3} (6), {I2, I4} (9), {I3, I4} (6) đều đạt ngưỡng ≥ 6 nên là ứng viên hợp lệ."
        },
        {
          "id": "b",
          "text": "{I1, I2, I4}",
          "why": "Đúng: chứa tập con {I1, I4} có support count = 4 < 6 nên theo tính chất Apriori chắc chắn không phải là tập mục thường xuyên."
        },
        {
          "id": "c",
          "text": "tất cả các tập mục kích thước 3 (3-itemsets)",
          "why": "Sai: {I1, I2, I3} và {I2, I3, I4} đều có mọi tập con kích thước 2 đạt ngưỡng ≥ 6 nên không bị cắt tỉa bởi nguyên lý Apriori."
        },
        {
          "id": "d",
          "text": "{I1, I2, I3}",
          "why": "Sai: cả ba tập con kích thước 2 là {I1, I2} (6), {I1, I3} (7), {I2, I3} (6) đều đạt ngưỡng ≥ 6."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Với ngưỡng support count = 6, chỉ có tập 2-itemset {I1, I4} có count = 4 < 6 (không thường xuyên). Theo nguyên lý Apriori (tính phản đơn điệu), mọi tập cha chứa {I1, I4} đều không thể thường xuyên, do đó {I1, I2, I4} chắc chắn không phải tập mục thường xuyên.",
      "ref": "final-exam-ML.pdf, tr.37"
    },
    {
      "id": "e08-q38",
      "chapter": 2,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-08",
        "preprocessing"
      ],
      "dedupKey": "exam:e03-q13",
      "stem": "Định nghĩa 'mode' là gì?",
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
          "why": "Sai: giá trị trung bình là mean."
        },
        {
          "id": "c",
          "text": "giá trị nằm ở giữa",
          "why": "Sai: giá trị nằm ở giữa khi sắp xếp là median (trung vị)."
        },
        {
          "id": "d",
          "text": "độ phân tách dữ liệu",
          "why": "Sai: độ phân tán/phân tách được đo bằng phương sai, độ lệch chuẩn hoặc khoảng tứ phân vị."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Trong thống kê mô tả dữ liệu: mode là giá trị xuất hiện thường xuyên (lặp lại nhiều) nhất; mean là giá trị trung bình; median là giá trị ở giữa.",
      "ref": "final-exam-ML.pdf, tr.38"
    },
    {
      "id": "e08-q39",
      "chapter": 2,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-08",
        "preprocessing"
      ],
      "dedupKey": "exam:e01-q28",
      "stem": "Giảm chiều dữ liệu có thể được sử dụng như một cách tiền xử lý cho các thuật toán học máy như cây quyết định, K-means, mạng nơ-ron, etc.?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "True",
          "why": "Đúng: giảm chiều (như PCA, chọn đặc trưng) là bước tiền xử lý phổ biến giúp giảm nhiễu, giảm chi phí tính toán và tránh lời nguyền số chiều cho nhiều thuật toán học máy."
        },
        {
          "id": "b",
          "text": "False",
          "why": "Sai: giảm chiều dữ liệu hoàn toàn có thể áp dụng trước khi đưa vào cây quyết định, K-means, mạng nơ-ron,..."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Giảm chiều dữ liệu (dimensionality reduction) là một kỹ thuật tiền xử lý tiêu chuẩn giúp loại bỏ thuộc tính dư thừa/nhiễu, tăng tốc huấn luyện và cải thiện hiệu quả cho các thuật toán như cây quyết định, K-means, mạng nơ-ron (True).",
      "ref": "final-exam-ML.pdf, tr.39"
    },
    {
      "id": "e08-q40",
      "chapter": 8,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-08",
        "clustering"
      ],
      "dedupKey": "exam:e03-q06",
      "stem": "Cho trước tập dữ liệu không có nhãn gồm N điểm dữ liệu: {x_{1}, x_{2}, ..., x_{N}}. Chúng ta chạy K-means với 50 lần khởi tạo ngẫu nhiên tâm cụm khác nhau (luôn với cùng số lượng tâm cụm K) và thu được 50 bộ tâm cụm khác nhau. Đâu là cách được gợi ý cho việc chọn 1 kết quả từ 50 kết quả trên để sử dụng?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Chỉ có cách duy nhất để chọn là yêu cầu dữ liệu phải có nhãn y_{i}",
          "why": "Sai: K-means là học không giám sát, ta chọn kết quả dựa trên hàm mục tiêu nội tại (độ méo/SSE) chứ không cần nhãn."
        },
        {
          "id": "b",
          "text": "Chọn kết quả mà (1/N) ∑_{i=1}^{N} ||x_{i} - m_{c_{i}}||^{2} đạt giá trị nhỏ nhất trong 50 lần, với m_{c_{i}} là tâm cụm mà x_{i} được gán vào.",
          "why": "Đúng: vì K-means tối ưu hàm mục tiêu méo (distortion) J = (1/N) ∑_{i=1}^{N} ||x_{i} - m_{c_{i}}||^{2}, ta chọn lần chạy cho giá trị J nhỏ nhất để tránh cực tiểu cục bộ xấu."
        },
        {
          "id": "c",
          "text": "Luôn chọn lần cuối cùng (thứ 50), vì lần này có khả năng đã hội tụ thành một giải pháp tốt",
          "why": "Sai: 50 lần khởi tạo ngẫu nhiên là độc lập nhau, lần thứ 50 không kế thừa kết quả từ 49 lần trước."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Khi chạy K-means nhiều lần với các khởi tạo ngẫu nhiên độc lập để hạn chế kẹt ở cực tiểu cục bộ xấu, ta chọn kết quả phân cụm đạt giá trị hàm chi phí méo (distortion) (1/N) ∑_{i=1}^{N} ||x_{i} - m_{c_{i}}||^{2} nhỏ nhất.",
      "ref": "final-exam-ML.pdf, tr.40"
    },
    {
      "id": "e08-q41",
      "chapter": 12,
      "type": "multi",
      "level": 1,
      "tags": [
        "exam-08",
        "apriori"
      ],
      "dedupKey": "exam:e01-q33",
      "stem": "Thuật toán Apriori làm những gì?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Sinh ra những luật có confidence lớn hơn ngưỡng minconf",
          "why": "Đúng: ở giai đoạn sinh luật kết hợp từ các tập phổ biến, chỉ giữ lại các luật đạt ngưỡng độ tin cậy minconf."
        },
        {
          "id": "b",
          "text": "Sinh ra những luật có confidence nhỏ hơn ngưỡng minconf",
          "why": "Sai: các luật có confidence nhỏ hơn minconf bị loại bỏ."
        },
        {
          "id": "c",
          "text": "Cắt đi những luật có support lớn hơn ngưỡng minsup",
          "why": "Sai: các tập/luật có support đạt ngưỡng minsup được giữ lại, không bị cắt đi."
        },
        {
          "id": "d",
          "text": "Cắt đi những luật có support nhỏ hơn ngưỡng minsup",
          "why": "Đúng: Apriori cắt tỉa các tập mục/luật có độ hỗ trợ nhỏ hơn ngưỡng minsup."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "d"
      ],
      "explanation": "Thuật toán Apriori gồm 2 giai đoạn chính: cắt tỉa các tập mục/luật có support nhỏ hơn minsup để tìm tập phổ biến (d), sau đó sinh ra các luật kết hợp mạnh có confidence đạt/lớn hơn ngưỡng minconf (a).",
      "ref": "final-exam-ML.pdf, tr.41"
    },
    {
      "id": "e08-q42",
      "chapter": 6,
      "type": "multi",
      "level": 3,
      "tags": [
        "exam-08",
        "svm"
      ],
      "dedupKey": "exam:e01-q08",
      "stem": "Những phát biểu nào sau đây là SAI khi huấn luyện bộ phân loại SVM tuyến tính từ một tập huấn luyện kích thước m?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Có thể không có vector hỗ trợ",
          "why": "Phát biểu này SAI (cần chọn): với bài toán phân lớp nhị phân có cả 2 lớp, siêu phẳng tách w = ∑_{i} α_{i}y_{i}x_{i} ≠ 0 và ∑_{i} α_{i}y_{i} = 0 nên luôn phải có ít nhất 2 vector hỗ trợ (ít nhất 1 cho mỗi lớp)."
        },
        {
          "id": "b",
          "text": "Số lượng vector hỗ trợ phụ thuộc vào chọn hằng số phạt C",
          "why": "Phát biểu này ĐÚNG (không chọn): C nhỏ cho phép nhiều điểm nằm trong/vi phạm lề hơn nên thường tăng số vector hỗ trợ."
        },
        {
          "id": "c",
          "text": "Số lượng vector hỗ trợ phụ thuộc vào m",
          "why": "Phát biểu này ĐÚNG (không chọn): số vector hỗ trợ bị chặn bởi m và trong dữ liệu chồng lấn (soft-margin), số vector hỗ trợ tăng theo kích thước tập huấn luyện m."
        },
        {
          "id": "d",
          "text": "Bộ phân loại học được có thể đưa ra dự đoán sai cho tất cả tập dữ liệu huấn luyện",
          "why": "Phát biểu này SAI (cần chọn): nếu dự đoán sai hết thì ξ_{i} > 1 với mọi i, làm hàm mục tiêu > C·m, tệ hơn nghiệm tầm thường w = 0, b = 0 (có hàm mục tiêu = C·m), mâu thuẫn tính tối ưu."
        },
        {
          "id": "e",
          "text": "Số lượng vector hỗ trợ độc lập với m",
          "why": "Phát biểu này SAI (cần chọn): đối lập với (c), số vector hỗ trợ có phụ thuộc vào cỡ tập huấn luyện m."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "d",
        "e"
      ],
      "explanation": "Đề hỏi các phát biểu SAI: (a) sai vì SVM phân lớp nhị phân luôn có ít nhất 2 vector hỗ trợ; (d) sai vì nghiệm tối ưu SVM không bao giờ dự đoán sai toàn bộ tập huấn luyện (sẽ cho hàm mục tiêu lớn hơn nghiệm w = 0, b = 0); (e) sai vì số lượng vector hỗ trợ phụ thuộc vào m (trái với (c) đúng). Lưu ý: trong ảnh gốc tô xanh nhầm vào (c, d), bỏ sót (a, e).",
      "ref": "final-exam-ML.pdf, tr.42"
    },
    {
      "id": "e08-q43",
      "chapter": 1,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-08",
        "intro"
      ],
      "dedupKey": "exam:e01-q03",
      "stem": "Học máy (Machine Learning) cung cấp các phương pháp để phân tích dữ liệu, tạo các phán đoán cho các quan sát trong tương lai",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Đúng",
          "why": "Đúng: trọng tâm của học máy là xây dựng mô hình từ dữ liệu để dự đoán/phán đoán cho các quan sát mới trong tương lai."
        },
        {
          "id": "b",
          "text": "Sai, nó cung cấp các phương pháp tăng tốc tính toán của máy tính",
          "why": "Sai: học máy không phải lĩnh vực về tăng tốc tính toán phần cứng/máy tính."
        },
        {
          "id": "c",
          "text": "Đúng, nó còn cung cấp các phương pháp tăng tốc tính toán của máy tính",
          "why": "Sai ở vế sau: học máy không nhằm cung cấp phương pháp tăng tốc tính toán của máy tính."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Theo định nghĩa mở đầu môn học, Học máy cung cấp các phương pháp phân tích dữ liệu để học mô hình và đưa ra dự đoán cho các quan sát trong tương lai.",
      "ref": "final-exam-ML.pdf, tr.43"
    },
    {
      "id": "e08-q44",
      "chapter": 7,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-08",
        "knn"
      ],
      "dedupKey": "exam:e03-q25",
      "stem": "Phát biểu nào sau đây là đúng về hàm khoảng cách Manhattan?",
      "ext": true,
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Hàm khoảng cách Manhattan được dùng cho các biến kiểu định danh",
          "why": "Sai: biến định danh (nominal) không có thứ tự hay phép trừ đại số để tính |x_{i} - y_{i}|."
        },
        {
          "id": "b",
          "text": "Hàm khoảng cách Manhattan được dùng cho các biến (thuộc tính) kiểu liên tục",
          "why": "Đúng: khoảng cách Manhattan d(x, y) = ∑_{i} |x_{i} - y_{i}| được định nghĩa cho các thuộc tính số/liên tục."
        },
        {
          "id": "c",
          "text": "Hàm khoảng cách Manhattan không dùng được cho các biến kiểu liên tục hoặc kiểu định danh",
          "why": "Sai: khoảng cách Manhattan dùng được cho biến kiểu liên tục."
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
      "explanation": "Khoảng cách Manhattan (chuẩn L1) được tính bằng tổng trị tuyệt đối hiệu từng tọa độ ∑_{i} |x_{i} - y_{i}|, do đó áp dụng cho các thuộc tính số (liên tục) chứ không dùng trực tiếp cho biến kiểu định danh.",
      "ref": "final-exam-ML.pdf, tr.44"
    }
  ]
});
