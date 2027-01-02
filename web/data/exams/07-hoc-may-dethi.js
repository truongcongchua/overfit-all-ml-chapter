/* Sinh tự động từ quiz-json/07-hoc-may-dethi.json bằng web/tools/build-exams.js, không sửa tay. */
DATA.addExam({
  "id": "exam-07",
  "title": "Đề thi trắc nghiệm Học máy và khai phá dữ liệu (34 câu từ 41 trang ảnh)",
  "sourceFile": "Học-máy-Dethi.pdf",
  "description": "Nguồn: Học-máy-Dethi.pdf.",
  "questions": [
    {
      "id": "e07-q01",
      "chapter": 7,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-07",
        "evaluation"
      ],
      "dedupKey": "exam:e07-q01",
      "stem": "Hold-out có phải là một phương pháp để tiền xử lý và hiểu dữ liệu?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Không, nó là một phương pháp để huấn luyện một mô hình từ một tập dữ liệu cho trước",
          "why": "Hold-out không phải thuật toán huấn luyện mô hình; nó chỉ chia dữ liệu thành tập huấn luyện và tập kiểm tra để đánh giá."
        },
        {
          "id": "b",
          "text": "Đúng, tất nhiên rồi",
          "why": "Sai: hold-out không thuộc bước tiền xử lý hay khám phá dữ liệu."
        },
        {
          "id": "c",
          "text": "Không, nó là một chiến lược để đánh giá một mô hình",
          "why": "Đúng: hold-out là chiến lược đánh giá mô hình bằng cách tách dữ liệu thành tập huấn luyện (train) và tập kiểm tra (test)."
        }
      ],
      "answer": [
        "c"
      ],
      "explanation": "Hold-out là chiến lược đánh giá mô hình (model evaluation) bằng cách chia tập dữ liệu thành tập huấn luyện và tập kiểm tra (thường theo tỷ lệ 70/30 hoặc 80/20), không phải phương pháp tiền xử lý dữ liệu.",
      "ref": "Học-máy-Dethi.pdf, tr.1"
    },
    {
      "id": "e07-q02",
      "chapter": 4,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-07",
        "decision-tree"
      ],
      "dedupKey": "exam:e03-q03",
      "stem": "Cây quyết định ...",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "không phải là phương pháp học có giám sát và cũng không phải là phương pháp học không giám sát",
          "why": "Sai: cây quyết định cần dữ liệu có nhãn để học luật phân chia."
        },
        {
          "id": "b",
          "text": "là một phương pháp học có giám sát",
          "why": "Đúng: cây quyết định huấn luyện trên tập dữ liệu có nhãn (phân loại hoặc hồi quy)."
        },
        {
          "id": "c",
          "text": "là một phương pháp học không giám sát",
          "why": "Sai: học không giám sát không dùng nhãn đầu ra (như K-means, Apriori)."
        },
        {
          "id": "d",
          "text": "là một phương pháp học có giám sát và cũng là một phương pháp học không giám sát",
          "why": "Sai: cây quyết định chuẩn là phương pháp học có giám sát."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Cây quyết định (Decision Tree) là mô hình học có giám sát (supervised learning), sử dụng nhãn đầu ra y để chọn thuộc tính phân chia tốt nhất tại mỗi nút.",
      "ref": "Học-máy-Dethi.pdf, tr.2"
    },
    {
      "id": "e07-q03",
      "chapter": 12,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-07",
        "association-rules",
        "apriori"
      ],
      "dedupKey": "exam:e07-q03",
      "stem": "Một nút thắt cổ chai nghiêm trọng của thuật toán Apriori là",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "sinh ứng viên",
          "why": "Đúng: Apriori có thể sinh ra số lượng rất lớn các tập ứng viên (candidate generation), đặc biệt là ở bước 2-itemsets hoặc khi có nhiều tập mục thường xuyên dài."
        },
        {
          "id": "b",
          "text": "tìm các tập mục thường xuyên",
          "why": "Đây là mục tiêu chung của bài toán, không phải tên nút thắt cổ chai cụ thể trong bước thuật toán."
        },
        {
          "id": "c",
          "text": "số vòng lặp",
          "why": "Số vòng lặp chỉ bằng độ dài tập mục thường xuyên lớn nhất (+1); chi phí lớn nhất đến từ việc sinh tập ứng viên khổng lồ và quét CSDL nhiều lần."
        },
        {
          "id": "d",
          "text": "cắt tỉa",
          "why": "Cắt tỉa (pruning) là bước giúp giảm bớt ứng viên chứ không phải nguyên nhân gây nút thắt cổ chai."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Nút thắt cổ chai kinh điển của Apriori là bước sinh ứng viên (candidate generation) tạo ra tập ứng viên khổng lồ (ví dụ C_{2} có kích thước bậc hai theo |L_{1}|) cùng với việc phải quét cơ sở dữ liệu nhiều lần. Lưu ý: ảnh gốc đánh dấu nhầm phương án b.",
      "ref": "Học-máy-Dethi.pdf, tr.3"
    },
    {
      "id": "e07-q04",
      "chapter": 10,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-07",
        "bayes"
      ],
      "dedupKey": "exam:e01-q01",
      "stem": "Phân loại Bayes là",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Một lớp các thuật toán mà sử dụng information gain",
          "why": "Information gain là tiêu chí chia nút của cây quyết định (ID3), không phải phân loại Bayes."
        },
        {
          "id": "b",
          "text": "Một lớp các thuật toán mà sử dụng tính toán về tần suất xuất hiện của các giá trị thuộc tính trong tập huấn luyện",
          "why": "Tần suất chỉ là cách ước lượng xác suất tiên nghiệm/khả năng (prior/likelihood), chưa nêu đúng bản chất phân loại Bayes."
        },
        {
          "id": "c",
          "text": "Một lớp các thuật toán mà sử dụng các tính toán về xác suất hậu nghiệm",
          "why": "Đúng: phân loại Bayes áp dụng định lý Bayes để tính xác suất hậu nghiệm P(y | x) và chọn lớp cực đại hóa xác suất này (MAP)."
        }
      ],
      "answer": [
        "c"
      ],
      "explanation": "Phân loại Bayes (Bayesian classification) dựa trên định lý Bayes để tính xác suất hậu nghiệm P(y | x) và gán nhãn có xác suất hậu nghiệm lớn nhất. Lưu ý: ảnh gốc đánh dấu nhầm phương án b.",
      "ref": "Học-máy-Dethi.pdf, tr.4"
    },
    {
      "id": "e07-q05",
      "chapter": 5,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-07",
        "neural-network"
      ],
      "dedupKey": "exam:e01-q02",
      "stem": "Trong mạng nơ-ron, đâu là lợi ích của hàm kích hoạt ReLU so với hàm kích hoạt Sigmoid?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "ReLUs chấp nhận tính toán lan truyền ngược gradient nhanh hơn",
          "why": "Đúng: đạo hàm của ReLU rất đơn giản (bằng 1 khi z > 0 và 0 khi z < 0), không bị bão hòa ở miền dương nên lan truyền ngược nhanh và giảm hiện tượng tiêu biến đạo hàm."
        },
        {
          "id": "b",
          "text": "ReLUs có thể sử dụng cho tầng đầu ra, trong khi hàm sigmoid thì không thể",
          "why": "Sai: Sigmoid rất phổ biến ở tầng đầu ra cho bài toán phân lớp nhị phân."
        },
        {
          "id": "c",
          "text": "ReLUs chấp nhận mô hình học một đường quyết định phi tuyến",
          "why": "Cả ReLU và Sigmoid đều là hàm phi tuyến, nên đây không phải lợi ích riêng của ReLU."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Hàm ReLU(z) = max(0, z) có đạo hàm đơn giản và không bão hòa với z > 0, giúp tính toán backpropagation nhanh hơn và hạn chế vanishing gradient so với Sigmoid.",
      "ref": "Học-máy-Dethi.pdf, tr.5"
    },
    {
      "id": "e07-q06",
      "chapter": 8,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-07",
        "clustering",
        "k-means"
      ],
      "dedupKey": "exam:e01-q11",
      "stem": "Thuật toán K-means cho phân cụm đảm bảo hội tụ tới một điểm cực trị địa phương hoặc điểm dừng?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "True",
          "why": "Đúng: hàm mục tiêu SSE giảm đơn điệu (không tăng) sau mỗi bước gán cụm và cập nhật tâm, trong khi số cách phân hoạch là hữu hạn nên K-means chắc chắn hội tụ về cực tiểu địa phương hoặc điểm dừng."
        },
        {
          "id": "b",
          "text": "False",
          "why": "Sai: K-means luôn hội tụ sau hữu hạn bước (chỉ không đảm bảo đạt cực tiểu toàn cục)."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Ở mỗi vòng lặp, cả hai bước (gán điểm vào tâm gần nhất và cập nhật tâm bằng trung bình cụm) đều không làm tăng hàm mục tiêu SSE. Vì số phân hoạch hữu hạn, K-means đảm bảo hội tụ tới một cực tiểu địa phương hoặc điểm dừng.",
      "ref": "Học-máy-Dethi.pdf, tr.6"
    },
    {
      "id": "e07-q07",
      "chapter": 12,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-07",
        "association-rules",
        "apriori"
      ],
      "dedupKey": "exam:e07-q07",
      "stem": "Số vòng lặp của thuật toán Apriori",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "giảm khi kích thước tập mục thường xuyên lớn nhất tăng kích thước",
          "why": "Sai: ngược lại, tập mục thường xuyên lớn nhất càng dài thì càng cần nhiều vòng lặp."
        },
        {
          "id": "b",
          "text": "tăng theo kích thước của dữ liệu",
          "why": "Sai: số vòng lặp phụ thuộc vào độ dài tối đa k của tập mục thường xuyên, không phụ thuộc trực tiếp vào số lượng giao dịch."
        },
        {
          "id": "c",
          "text": "tăng theo kích thước của tập mục thường xuyên lớn nhất",
          "why": "Đúng: mỗi vòng lặp k tìm tập mục thường xuyên kích thước k, nên số vòng lặp tỷ lệ thuận với kích thước của tập mục thường xuyên lớn nhất."
        }
      ],
      "answer": [
        "c"
      ],
      "explanation": "Apriori duyệt theo từng mức kích thước 1, 2, ..., k cho đến khi không còn tập mục thường xuyên mới. Do đó số vòng lặp tăng theo kích thước của tập mục thường xuyên lớn nhất.",
      "ref": "Học-máy-Dethi.pdf, tr.7"
    },
    {
      "id": "e07-q08",
      "chapter": 7,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-07",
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
          "why": "Chưa đầy đủ: việc chuẩn hóa về cùng khoảng giá trị quan trọng bất kể số lượng thuộc tính kiểu số là ít hay nhiều."
        },
        {
          "id": "b",
          "text": "Khi số lượng các thuộc tính kiểu số là nhiều, giải thuật học láng giềng gần nhất đạt độ chính xác cao hơn nếu các thuộc tính kiểu số đó có cùng khoảng giá trị.",
          "why": "Chưa đầy đủ: kể cả khi chỉ có 2 thuộc tính số với thang đo chênh lệch lớn, thuộc tính có biên độ lớn vẫn lấn át khoảng cách."
        },
        {
          "id": "c",
          "text": "Bất kể số lượng các thuộc tính kiểu số, giải thuật học láng giềng gần nhất đạt độ chính xác cao hơn nếu các thuộc tính kiểu số đó có cùng khoảng giá trị.",
          "why": "Đúng: k-NN dựa trên độ đo khoảng cách nên nếu các thuộc tính số có thang đo khác nhau, thuộc tính có miền giá trị lớn sẽ chi phối khoảng cách; chuẩn hóa về cùng khoảng giá trị giúp cải thiện độ chính xác bất kể số lượng thuộc tính."
        }
      ],
      "answer": [
        "c"
      ],
      "explanation": "k-NN tính khoảng cách trực tiếp trên các thuộc tính số. Dù có ít hay nhiều thuộc tính số, nếu miền giá trị chênh lệch lớn thì thuộc tính có giá trị lớn sẽ áp đảo khoảng cách; chuẩn hóa về cùng khoảng giá trị giúp k-NN chính xác hơn.",
      "ref": "Học-máy-Dethi.pdf, tr.8"
    },
    {
      "id": "e07-q09",
      "chapter": 11,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-07",
        "data-mining",
        "preprocessing"
      ],
      "dedupKey": "exam:e07-q09",
      "stem": "Lựa chọn nào sau đây không là một bài toán của Khai phá dữ liệu?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Khám phá dữ liệu (Data exploration)",
          "why": "Là một phần gắn liền với quá trình khám phá mẫu và tri thức trong khai phá dữ liệu."
        },
        {
          "id": "b",
          "text": "Phân cụm (Cluster analysis)",
          "why": "Phân cụm là một trong những bài toán cốt lõi của khai phá dữ liệu."
        },
        {
          "id": "c",
          "text": "Biến đổi dữ liệu (Data Transformation)",
          "why": "Đúng: biến đổi dữ liệu là một bước trong giai đoạn tiền xử lý dữ liệu (Data Preprocessing), không phải một bài toán khai phá dữ liệu."
        },
        {
          "id": "d",
          "text": "Trích rút tri thức (Knowledge extraction)",
          "why": "Là mục tiêu/bài toán cốt lõi của quá trình khai phá dữ liệu."
        }
      ],
      "answer": [
        "c"
      ],
      "explanation": "Biến đổi dữ liệu (Data Transformation — như chuẩn hóa, rời rạc hóa, tổng hợp) thuộc giai đoạn tiền xử lý dữ liệu trước khi đưa vào thuật toán khai phá dữ liệu, không phải một bài toán của khai phá dữ liệu.",
      "ref": "Học-máy-Dethi.pdf, tr.9"
    },
    {
      "id": "e07-q10",
      "chapter": 1,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-07",
        "introduction"
      ],
      "dedupKey": "exam:e01-q03",
      "stem": "Học máy (Machine Learning) cung cấp các phương pháp để phân tích dữ liệu, tạo các phán đoán cho các quan sát trong tương lai",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Đúng",
          "why": "Đúng: học máy tập trung xây dựng mô hình học từ dữ liệu để phân tích và dự đoán cho các quan sát mới trong tương lai."
        },
        {
          "id": "b",
          "text": "Sai, nó cung cấp các phương pháp tăng tốc tính toán của máy tính",
          "why": "Sai: học máy không phải lĩnh vực tăng tốc phần cứng hay tốc độ tính toán của máy tính."
        },
        {
          "id": "c",
          "text": "Đúng, nó còn cung cấp các phương pháp tăng tốc tính toán của máy tính",
          "why": "Sai ở vế sau: học máy không cung cấp các phương pháp tăng tốc tính toán của máy tính."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Học máy cung cấp các phương pháp học từ dữ liệu để phân tích và đưa ra dự đoán cho các quan sát mới trong tương lai; nó không phải ngành cung cấp phương pháp tăng tốc tính toán của máy tính. Lưu ý: ảnh gốc đánh dấu nhầm phương án c.",
      "ref": "Học-máy-Dethi.pdf, tr.10"
    },
    {
      "id": "e07-q11",
      "chapter": 4,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-07",
        "decision-tree"
      ],
      "dedupKey": "exam:e03-q27",
      "stem": "Với một cây quyết định học được, thì nhãn phân loại đối với 1 ví dụ mới được xác định bởi việc duyệt (đi theo) ...",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "tất cả các đường đi trong cây",
          "why": "Sai: tại mỗi nút trong, ví dụ mới chỉ thỏa mãn một nhánh rẽ duy nhất."
        },
        {
          "id": "b",
          "text": "một đường đi duy nhất trong cây",
          "why": "Đúng: bắt đầu từ nút gốc, tại mỗi nút kiểm tra một điều kiện để rẽ xuống đúng một nhánh con cho đến khi gặp một nút lá duy nhất."
        },
        {
          "id": "c",
          "text": "đường đi có độ sâu lớn nhất trong cây",
          "why": "Sai: đường đi phụ thuộc vào giá trị thuộc tính của ví dụ mới, không nhất thiết là đường sâu nhất."
        },
        {
          "id": "d",
          "text": "đường đi có độ sâu nhỏ nhất trong cây",
          "why": "Sai: đường đi phụ thuộc vào giá trị thuộc tính của ví dụ mới, không nhất thiết là đường ngắn nhất."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Khi phân loại một ví dụ mới bằng cây quyết định, ta đi từ nút gốc theo đúng một đường đi duy nhất dựa trên giá trị các thuộc tính kiểm tra tại mỗi nút cho tới khi đạt một nút lá. Lưu ý: trong ảnh gốc nút chọn radio đang để ở d (sai), còn dấu tích đen ở b (đúng).",
      "ref": "Học-máy-Dethi.pdf, tr.11"
    },
    {
      "id": "e07-q12",
      "chapter": 10,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-07",
        "probability",
        "graphical-model"
      ],
      "dedupKey": "exam:e03-q04",
      "stem": "Một biến quan sát được có thể biểu diễn",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "bất kể thứ gì",
          "why": "Sai: biến quan sát được phải đại diện cho sự kiện có thể đo đạc hoặc quan sát trong thực tế."
        },
        {
          "id": "b",
          "text": "một sự kiện mà có thể quan sát được hoặc không",
          "why": "Sai: sự kiện không quan sát được thuộc về biến ẩn (latent/hidden variable)."
        },
        {
          "id": "c",
          "text": "một sự kiện mà không thể quan sát được",
          "why": "Sai: đây là định nghĩa của biến ẩn (hidden/latent variable)."
        },
        {
          "id": "d",
          "text": "một sự kiện mà có thể quan sát được trong thực tế",
          "why": "Đúng: biến quan sát được (observed variable) biểu diễn các đại lượng/sự kiện đo đạc hoặc quan sát trực tiếp được trong dữ liệu thực tế."
        }
      ],
      "answer": [
        "d"
      ],
      "explanation": "Biến quan sát được (observed variable) biểu diễn một sự kiện hoặc thuộc tính có thể quan sát, đo đạc được trong thực tế (đối lập với biến ẩn/latent variable). Lưu ý: trang 13 trong PDF là bản chụp trùng hệt trang 12.",
      "ref": "Học-máy-Dethi.pdf, tr.12"
    },
    {
      "id": "e07-q13",
      "chapter": 6,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-07",
        "svm"
      ],
      "dedupKey": "exam:e01-q05",
      "stem": "Trong hard-margin SVM cho dữ liệu phân tách tuyến tính, các vector hỗ trợ nằm",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "nằm ở vùng giữa đường phân tách âm hoặc đường phân tách dương",
          "why": "Sai: hard-margin SVM không cho phép mẫu nào nằm bên trong vùng lề giữa hai siêu phẳng lề."
        },
        {
          "id": "b",
          "text": "trên đường phân tách âm",
          "why": "Chưa đủ: vector hỗ trợ có ở cả hai phía (siêu phẳng lề âm và siêu phẳng lề dương)."
        },
        {
          "id": "c",
          "text": "trên đường phân tách dương",
          "why": "Chưa đủ: còn có các vector hỗ trợ nằm trên siêu phẳng lề âm."
        },
        {
          "id": "d",
          "text": "trên đường phân tách âm hoặc đường phân tách dương",
          "why": "Đúng: trong hard-margin SVM, mọi vector hỗ trợ thỏa mãn y_{i}(w^{T}x_{i} + b) = 1, tức nằm đúng trên siêu phẳng lề dương (+1) hoặc siêu phẳng lề âm (-1)."
        }
      ],
      "answer": [
        "d"
      ],
      "explanation": "Trong hard-margin SVM, các vector hỗ trợ là các điểm gần siêu phẳng quyết định nhất và thỏa mãn y_{i}(w^{T}x_{i} + b) = 1, nên chúng nằm trên đường (siêu phẳng) phân tách dương hoặc đường phân tách âm. Lưu ý: trang 15 trong PDF là bản chụp trùng hệt trang 14.",
      "ref": "Học-máy-Dethi.pdf, tr.14"
    },
    {
      "id": "e07-q14",
      "chapter": 4,
      "type": "single",
      "level": 3,
      "tags": [
        "exam-07",
        "decision-tree",
        "id3"
      ],
      "dedupKey": "exam:e07-q14",
      "stem": "Xét tập huấn luyện như sau ghi lại các trường hợp khách hàng có hay không mua máy tính. Mỗi ví dụ huấn luyện được biểu diễn bởi 3 thuộc tính:\n- `Age`: mức độ tuổi của khách hàng.\n- `Income`: mức độ thu nhập của khách hàng.\n- `Buy a computer`: khách hàng mua hay không mua máy tính.\n\n| Age | Income | Buy a computer |\n|---|---|---|\n| Young | Low | No |\n| Young | High | Yes |\n| Medium | Low | Yes |\n| Old | Low | No |\n| Old | High | Yes |\n| Old | High | Yes |\n| Medium | High | Yes |\n| Young | Low | No |\n| Young | High | Yes |\n| Old | Low | No |\n\nÁp dụng giải thuật học cây quyết định ID3, hãy xác định thuộc tính kiểm tra cho nút gốc của cây quyết định học được?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Age",
          "why": "Sai: IG(S, Age) ≈ 0.1710 nhỏ hơn nhiều so với IG(S, Income) ≈ 0.6100."
        },
        {
          "id": "b",
          "text": "Income",
          "why": "Đúng: IG(S, Income) ≈ 0.6100 > IG(S, Age) ≈ 0.1710 nên ID3 chọn Income làm nút gốc."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Tập S có 10 mẫu: 6 Yes, 4 No:\n```math\nH(S) = -(6/10)log_{2}(6/10) - (4/10)log_{2}(4/10) ≈ 0.9710\n```\n- Theo `Age`: Young (4 mẫu: 2 Yes, 2 No → H = 1), Medium (2 mẫu: 2 Yes, 0 No → H = 0), Old (4 mẫu: 2 Yes, 2 No → H = 1):\n```math\nIG(S, Age) = 0.9710 - (4/10)·1 - (2/10)·0 - (4/10)·1 = 0.1710\n```\n- Theo `Income`: High (5 mẫu: 5 Yes, 0 No → H = 0), Low (5 mẫu: 1 Yes, 4 No → H ≈ 0.7219):\n```math\nIG(S, Income) = 0.9710 - (5/10)·0 - (5/10)·0.7219 ≈ 0.6100\n```\nVì IG(S, Income) > IG(S, Age), nút gốc là `Income`. Lưu ý: ảnh gốc chọn nhầm nút radio ở phương án a (Age).",
      "ref": "Học-máy-Dethi.pdf, tr.16"
    },
    {
      "id": "e07-q15",
      "chapter": 8,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-07",
        "clustering",
        "k-means"
      ],
      "dedupKey": "exam:e01-q07",
      "stem": "Những phát biểu nào sau đây SAI về thuật toán K-means",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "K-means không thể bị quá khớp (overfitting) do không có hàm lỗi nào được sử dụng cho huấn luyện",
          "why": "SAI (cần chọn): K-means tối ưu hàm mục tiêu SSE (tổng bình phương khoảng cách đến tâm cụm) và vẫn có thể quá khớp khi K quá lớn (ví dụ K tiến tới số mẫu N khiến SSE → 0)."
        },
        {
          "id": "b",
          "text": "Hiệu năng của thuật toán K-means có thể thay đổi khi chạy các lần khác nhau với các khởi tạo tâm cụm khác nhau",
          "why": "Đúng (không chọn): vì K-means chỉ hội tụ về cực tiểu địa phương nên kết quả phụ thuộc vào khởi tạo tâm cụm ban đầu."
        },
        {
          "id": "c",
          "text": "Hiệu năng của thuật toán K-means có thể phụ thuộc vào chọn độ đo khoảng cách giữa 2 điểm",
          "why": "Đúng (không chọn): độ đo khoảng cách quyết định hình dạng cụm và kết quả phân cụm."
        },
        {
          "id": "d",
          "text": "Khi số lượng cụm tăng, lỗi huấn luyện sẽ có thể giảm",
          "why": "Đúng (không chọn): tăng K giúp các điểm gần tâm cụm hơn nên SSE trên tập huấn luyện giảm dần (hoặc không tăng)."
        },
        {
          "id": "e",
          "text": "K-means có thể chịu kết quả học tồi (underfitting) khi tăng số lượng cụm",
          "why": "SAI (cần chọn): tăng số lượng cụm K làm tăng độ phức tạp mô hình, dẫn tới xu hướng overfitting chứ không phải underfitting (underfitting xảy ra khi K quá nhỏ)."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "e"
      ],
      "explanation": "Đề hỏi các phát biểu SAI: (a) sai vì K-means có hàm mục tiêu SSE và có thể quá khớp khi K lớn; (e) sai vì tăng K làm tăng độ phức tạp mô hình (xu hướng quá khớp, không phải underfitting). Các phát biểu b, c, d đều đúng.",
      "ref": "Học-máy-Dethi.pdf, tr.17"
    },
    {
      "id": "e07-q16",
      "chapter": 2,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-07",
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
          "why": "Đúng: giảm chiều (như PCA, chọn đặc trưng) thường dùng ở bước tiền xử lý để giảm nhiễu, giảm chi phí tính toán và tránh lời nguyền số chiều cho nhiều thuật toán học máy."
        },
        {
          "id": "b",
          "text": "False",
          "why": "Sai: giảm chiều là kỹ thuật tiền xử lý rất phổ biến trước khi huấn luyện các mô hình học máy."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Giảm chiều dữ liệu (dimensionality reduction) là một kỹ thuật tiền xử lý quan trọng giúp loại bỏ đặc trưng dư thừa/nhiễu và tăng tốc huấn luyện cho cây quyết định, K-means, mạng nơ-ron, v.v.",
      "ref": "Học-máy-Dethi.pdf, tr.18"
    },
    {
      "id": "e07-q17",
      "chapter": 10,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-07",
        "probability",
        "graphical-model"
      ],
      "dedupKey": "exam:e03-q04",
      "stem": "Một biến quan sát được có thể biểu diễn",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "bất kể thứ gì",
          "why": "Sai: biến quan sát được phải tương ứng với sự kiện có thể quan sát/đo đạc được."
        },
        {
          "id": "b",
          "text": "một sự kiện mà không thể quan sát được",
          "why": "Sai: đó là biến ẩn (latent/hidden variable)."
        },
        {
          "id": "c",
          "text": "một sự kiện mà có thể quan sát được hoặc không",
          "why": "Sai: sự kiện không quan sát được không phải biến quan sát được."
        },
        {
          "id": "d",
          "text": "một sự kiện mà có thể quan sát được trong thực tế",
          "why": "Đúng: biến quan sát được (observed variable) biểu diễn sự kiện có thể quan sát trực tiếp trong thực tế."
        }
      ],
      "answer": [
        "d"
      ],
      "explanation": "Biến quan sát được biểu diễn một sự kiện có thể quan sát, đo đạc được trong thực tế (cùng nội dung với câu ở trang 12 nhưng thuộc lần thi khác với thứ tự phương án b, c hoán đổi).",
      "ref": "Học-máy-Dethi.pdf, tr.19"
    },
    {
      "id": "e07-q18",
      "chapter": 6,
      "type": "multi",
      "level": 3,
      "tags": [
        "exam-07",
        "svm"
      ],
      "dedupKey": "exam:e01-q08",
      "stem": "Những phát biểu nào sau đây là SAI khi huấn luyện bộ phân loại SVM tuyến tính từ một tập huấn luyện kích thước m?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Số lượng vector hỗ trợ độc lập với m",
          "why": "SAI (cần chọn): số lượng vector hỗ trợ bị chặn trên bởi m và trong thực tế (đặc biệt với soft-margin SVM khi dữ liệu có nhiễu/chồng lấn) phụ thuộc vào kích thước tập huấn luyện m."
        },
        {
          "id": "b",
          "text": "Bộ phân loại học được có thể đưa ra dự đoán sai cho tất cả tập dữ liệu huấn luyện",
          "why": "SAI (cần chọn): một bộ phân loại SVM tuyến tính tối ưu không thể dự đoán sai 100% tập huấn luyện (nếu sai hết thì chỉ cần đổi dấu (w, b) hoặc đặt w = 0 với b theo lớp đa số sẽ làm giảm hẳn hàm mất mát)."
        },
        {
          "id": "c",
          "text": "Số lượng vector hỗ trợ phụ thuộc vào m",
          "why": "Đúng (không chọn): khi tăng kích thước tập huấn luyện m, số điểm nằm trên hoặc vi phạm lề (vector hỗ trợ) có thể thay đổi theo m."
        },
        {
          "id": "d",
          "text": "Số lượng vector hỗ trợ phụ thuộc vào chọn hằng số phạt C",
          "why": "Đúng (không chọn): với soft-margin SVM, C nhỏ cho phép nhiều mẫu vi phạm lề hơn (nhiều vector hỗ trợ hơn), C lớn phạt nặng vi phạm lề (ít vector hỗ trợ hơn)."
        },
        {
          "id": "e",
          "text": "Có thể không có vector hỗ trợ",
          "why": "SAI (cần chọn): với bài toán phân lớp có cả hai lớp, nếu không có vector hỗ trợ thì mọi α_{i} = 0 suy ra w = 0, không tạo được siêu phẳng phân tách hợp lệ."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "b",
        "e"
      ],
      "explanation": "Đề hỏi các phát biểu SAI: (a) sai vì số lượng vector hỗ trợ phụ thuộc vào kích thước tập huấn luyện m (bị chặn bởi m và tăng khi dữ liệu chồng lấn tăng); (b) sai vì nghiệm tối ưu SVM không thể phân loại sai toàn bộ tập huấn luyện; (e) sai vì bài toán phân lớp 2 lớp luôn có ít nhất các vector hỗ trợ (nếu không thì w = 0). Lưu ý: ảnh gốc đánh dấu nhầm phương án c thay vì a.",
      "ref": "Học-máy-Dethi.pdf, tr.20"
    },
    {
      "id": "e07-q19",
      "chapter": 5,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-07",
        "neural-network"
      ],
      "dedupKey": "exam:e01-q30",
      "stem": "Tất cả các mạng nơ-ron tính toán các hàm phi tuyến theo bộ tham số của nó?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "True",
          "why": "Sai: khẳng định 'tất cả' là quá mạnh; một mạng nơ-ron đơn tầng dùng hàm kích hoạt tuyến tính (như linear unit / Adaline: y = w^{T}x + b) tính hàm tuyến tính theo bộ tham số w, b."
        },
        {
          "id": "b",
          "text": "False",
          "why": "Đúng: không phải mọi mạng nơ-ron đều phi tuyến theo tham số — ví dụ mạng 1 tầng với hàm kích hoạt đồng nhất (linear activation) là hàm tuyến tính theo trọng số."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Phát biểu 'Tất cả các mạng nơ-ron tính toán các hàm phi tuyến theo bộ tham số của nó' là Sai (False), vì một mạng nơ-ron đơn tầng dùng hàm kích hoạt tuyến tính (y = w^{T}x + b) tính một hàm tuyến tính theo tham số. Lưu ý: ảnh gốc đánh dấu nhầm True.",
      "ref": "Học-máy-Dethi.pdf, tr.21"
    },
    {
      "id": "e07-q20",
      "chapter": 4,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-07",
        "decision-tree",
        "id3"
      ],
      "dedupKey": "exam:e07-q20",
      "stem": "Giải thuật học cây quyết định ID3 ...",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "có thể dùng cho bài toán hồi quy",
          "why": "Sai: ID3 dùng Entropy và Information Gain trên nhãn lớp rời rạc nên chỉ dùng cho phân loại (khác với CART)."
        },
        {
          "id": "b",
          "text": "có thể dùng cho bài toán phân loại",
          "why": "Đúng: ID3 được thiết kế cho bài toán phân loại với thuộc tính rời rạc dựa trên Information Gain."
        },
        {
          "id": "c",
          "text": "có thể dùng cho cả bài toán phân loại và bài toán hồi quy",
          "why": "Sai: đó là đặc điểm của CART (dùng Gini cho phân loại và MSE cho hồi quy), không phải ID3."
        },
        {
          "id": "d",
          "text": "không thể dùng cho bài toán phân loại cũng như bài toán hồi quy",
          "why": "Sai: ID3 là giải thuật phân loại kinh điển."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Giải thuật ID3 sử dụng Entropy và Information Gain cho các lớp rời rạc nên dùng cho bài toán phân loại (không dùng cho hồi quy). Lưu ý: trong ảnh gốc nút chọn radio đang ở a (sai), còn dấu tích đen ở b (đúng).",
      "ref": "Học-máy-Dethi.pdf, tr.22"
    },
    {
      "id": "e07-q21",
      "chapter": 3,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-07",
        "linear-regression"
      ],
      "dedupKey": "exam:e07-q21",
      "stem": "Trong mô hình hồi quy tuyến tính, hàm `f(x)` cần tìm là hàm tuyến tính theo đầu vào `x`.",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Đúng",
          "why": "Sai: hồi quy tuyến tính chỉ yêu cầu tuyến tính theo bộ tham số w, không bắt buộc tuyến tính theo đầu vào x."
        },
        {
          "id": "b",
          "text": "Sai",
          "why": "Đúng: trong hồi quy tuyến tính, f(x) = w^{T}φ(x) là hàm tuyến tính theo tham số w, nhưng có thể phi tuyến theo đầu vào x (ví dụ hồi quy đa thức f(x) = w_{0} + w_{1}x + w_{2}x^{2})."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Mô hình hồi quy tuyến tính (linear regression) là tuyến tính theo **tham số** w, không nhất thiết tuyến tính theo **đầu vào** x vì ta có thể ánh xạ x qua các hàm cơ sở phi tuyến φ(x) (như đa thức, Gaussian). Lưu ý: ảnh gốc chọn nhầm nút radio ở phương án a (Đúng).",
      "ref": "Học-máy-Dethi.pdf, tr.23"
    },
    {
      "id": "e07-q22",
      "chapter": 2,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-07",
        "preprocessing"
      ],
      "dedupKey": "exam:e03-q31",
      "stem": "Rời rạc hoá dữ liệu (Data discretization) là",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "chuyển đổi từ liên tục thành rời rạc",
          "why": "Đúng: rời rạc hóa chia miền giá trị liên tục thành các khoảng/nhãn rời rạc."
        },
        {
          "id": "b",
          "text": "chuyển đổi dữ liệu từ rời rạc thành liên tục",
          "why": "Sai: đây là chiều ngược lại."
        },
        {
          "id": "c",
          "text": "tìm loại lai (outliers)",
          "why": "Sai: tìm ngoại lai là bài toán phát hiện bất thường (outlier detection), không phải rời rạc hóa."
        },
        {
          "id": "d",
          "text": "mở rộng dữ liệu (scale up data)",
          "why": "Sai: rời rạc hóa không phải mở rộng dữ liệu."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Rời rạc hóa dữ liệu (Data discretization) là quá trình chuyển đổi thuộc tính có giá trị liên tục thành các khoảng hoặc giá trị rời rạc. Lưu ý: trang 25 trong PDF là bản chụp trùng hệt trang 24.",
      "ref": "Học-máy-Dethi.pdf, tr.24"
    },
    {
      "id": "e07-q23",
      "chapter": 8,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-07",
        "knn",
        "distance"
      ],
      "dedupKey": "exam:e07-q23",
      "stem": "Những hàm khoảng cách nào sau đây có thể được dùng trong giải thuật học láng giềng gần nhất đối với các biến (thuộc tính) kiểu định danh (nominal)?\n1. Hàm khoảng cách Hamming\n2. Hàm khoảng cách Manhattan\n3. Hàm khoảng cách Euclidean",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "1, 2 and 3",
          "why": "Sai: Manhattan và Euclidean đòi hỏi phép trừ số học nên không áp dụng trực tiếp cho biến định danh."
        },
        {
          "id": "b",
          "text": "1",
          "why": "Đúng: với biến định danh (nominal), ta chỉ so sánh giống/khác nhau (0 nếu giống, 1 nếu khác), đó chính là khoảng cách Hamming."
        },
        {
          "id": "c",
          "text": "3",
          "why": "Sai: khoảng cách Euclidean dùng cho thuộc tính số liên tục."
        },
        {
          "id": "d",
          "text": "2",
          "why": "Sai: khoảng cách Manhattan dùng cho thuộc tính số."
        },
        {
          "id": "e",
          "text": "1 and 2",
          "why": "Sai: khoảng cách Manhattan không dùng trực tiếp cho biến định danh (không có thứ tự và hiệu số học)."
        },
        {
          "id": "f",
          "text": "2 and 3",
          "why": "Sai: cả Manhattan và Euclidean đều dành cho biến số."
        },
        {
          "id": "g",
          "text": "1 and 3",
          "why": "Sai: khoảng cách Euclidean không dùng trực tiếp cho biến định danh."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Biến kiểu định danh (nominal) chỉ có quan hệ bằng hoặc khác nhau, không có thứ tự hay phép trừ số học, nên chỉ dùng được khoảng cách Hamming (1). Manhattan và Euclidean đòi hỏi dữ liệu dạng số. Lưu ý: ảnh gốc đánh dấu nhầm cả mục 1 và mục 2.",
      "ref": "Học-máy-Dethi.pdf, tr.26"
    },
    {
      "id": "e07-q24",
      "chapter": 5,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-07",
        "perceptron",
        "neural-network"
      ],
      "dedupKey": "exam:e01-q09",
      "stem": "Thuật toán Perceptron sẽ hội tụ",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "luôn luôn hội tụ",
          "why": "Sai: nếu dữ liệu không phân tách tuyến tính (ví dụ bài toán XOR), Perceptron sẽ lặp vô hạn không hội tụ."
        },
        {
          "id": "b",
          "text": "dù cho dữ liệu không phân tách tuyến tính",
          "why": "Sai: khi dữ liệu không phân tách tuyến tính, Perceptron không hội tụ."
        },
        {
          "id": "c",
          "text": "nếu dữ liệu phân tách tuyến tính",
          "why": "Đúng: theo Định lý hội tụ Perceptron (Novikoff), thuật toán đảm bảo hội tụ sau hữu hạn bước nếu dữ liệu phân tách tuyến tính."
        },
        {
          "id": "d",
          "text": "nếu chúng ta khởi tạo tất cả các tham số mạng bằng 0",
          "why": "Sai: việc khởi tạo trọng số bằng 0 không giúp hội tụ nếu dữ liệu không phân tách tuyến tính."
        }
      ],
      "answer": [
        "c"
      ],
      "explanation": "Theo Định lý hội tụ Perceptron, thuật toán học Perceptron đảm bảo hội tụ sau hữu hạn bước cập nhật nếu và chỉ nếu tập dữ liệu huấn luyện phân tách tuyến tính. Lưu ý: trong ảnh gốc nút radio chọn d (sai), dấu tích đen chọn c (đúng); trang 28 là bản chụp trùng hệt trang 27.",
      "ref": "Học-máy-Dethi.pdf, tr.27"
    },
    {
      "id": "e07-q25",
      "chapter": 2,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-07",
        "preprocessing"
      ],
      "dedupKey": "exam:e07-q25",
      "stem": "Tiền xử lý dữ liệu có thể xem như",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "là quá trình quyết định định dạng về dữ liệu và thu thập dữ liệu",
          "why": "Sai: thu thập dữ liệu là bước trước tiền xử lý."
        },
        {
          "id": "b",
          "text": "là quá trình biến đổi dữ liệu thô tới một dạng thích hợp để cho bước phân tích",
          "why": "Đúng: tiền xử lý dữ liệu gồm làm sạch, tích hợp, biến đổi, rút gọn để đưa dữ liệu thô về dạng phù hợp cho mô hình phân tích/học máy."
        },
        {
          "id": "c",
          "text": "phân tích một số tính chất chính của tập dữ liệu",
          "why": "Sai: đây là mô tả của khám phá dữ liệu (data exploration)."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Tiền xử lý dữ liệu (Data preprocessing) là quá trình làm sạch và biến đổi dữ liệu thô thành dạng phù hợp, có chất lượng tốt cho các bước phân tích và mô hình hóa tiếp theo.",
      "ref": "Học-máy-Dethi.pdf, tr.29"
    },
    {
      "id": "e07-q26",
      "chapter": 4,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-07",
        "decision-tree"
      ],
      "dedupKey": "exam:e03-q03",
      "stem": "Cây quyết định ...",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "là một phương pháp học có giám sát",
          "why": "Đúng: cây quyết định học từ dữ liệu có nhãn đầu ra."
        },
        {
          "id": "b",
          "text": "không phải là phương pháp học có giám sát và cũng không phải là phương pháp học không giám sát",
          "why": "Sai: cây quyết định là mô hình học có giám sát."
        },
        {
          "id": "c",
          "text": "là một phương pháp học không giám sát",
          "why": "Sai: cây quyết định cần nhãn để tính tiêu chí chia nhánh."
        },
        {
          "id": "d",
          "text": "là một phương pháp học có giám sát và cũng là một phương pháp học không giám sát",
          "why": "Sai: cây quyết định chuẩn thuộc học có giám sát."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Cây quyết định là một phương pháp học có giám sát (cùng nội dung với câu ở trang 2 nhưng thuộc lần thi khác với thứ tự phương án a, b hoán đổi). Lưu ý: trong ảnh gốc nút radio chọn b (sai), dấu tích đen ở a (đúng); trang 31 là bản chụp trùng hệt trang 30.",
      "ref": "Học-máy-Dethi.pdf, tr.30"
    },
    {
      "id": "e07-q27",
      "chapter": 12,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-07",
        "association-rules"
      ],
      "dedupKey": "exam:e04-q05",
      "stem": "Trong khai phá luật kết hợp, tổng số hỗ trợ (support count) của tập mục (itemset) A được định nghĩa là gì?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Tỷ lệ tổng số giao dịch chứa A và tổng số tất cả giao dịch",
          "why": "Sai: đây là định nghĩa của độ hỗ trợ (support), không phải tổng số hỗ trợ (support count)."
        },
        {
          "id": "b",
          "text": "Tổng số lượng giao dịch chứa A",
          "why": "Đúng: support count σ(A) là số lượng tuyệt đối các giao dịch trong CSDL có chứa tập mục A."
        },
        {
          "id": "c",
          "text": "Tỷ lệ tổng số giao dịch không chứa A và tổng số tất cả giao dịch",
          "why": "Sai: đây là 1 - support(A)."
        },
        {
          "id": "d",
          "text": "Tổng số giao dịch không chứa A",
          "why": "Sai: support count đếm các giao dịch có chứa A."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Tổng số hỗ trợ (support count) σ(A) của tập mục A là tổng số lượng giao dịch chứa A, khác với độ hỗ trợ (support) là tỷ lệ σ(A)/|D|. Lưu ý: trong ảnh gốc nút radio chọn a (sai), dấu tích đen ở b (đúng).",
      "ref": "Học-máy-Dethi.pdf, tr.32"
    },
    {
      "id": "e07-q28",
      "chapter": 5,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-07",
        "neural-network"
      ],
      "dedupKey": "exam:e01-q30",
      "stem": "Tất cả các mạng nơ-ron tính toán các hàm phi tuyến theo bộ tham số của nó?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "True",
          "why": "Sai: một mạng nơ-ron đơn tầng dùng hàm kích hoạt tuyến tính (y = w^{T}x + b) là hàm tuyến tính theo bộ tham số."
        },
        {
          "id": "b",
          "text": "False",
          "why": "Đúng: không phải tất cả các mạng nơ-ron đều tính hàm phi tuyến theo tham số."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Phát biểu này là Sai (False) vì mạng nơ-ron đơn tầng với hàm kích hoạt tuyến tính tính hàm tuyến tính theo tham số (cùng nội dung với câu ở trang 21 nhưng thuộc lần thi khác). Lưu ý: trong ảnh gốc nút radio chọn False (đúng), còn dấu tích đen đánh nhầm True.",
      "ref": "Học-máy-Dethi.pdf, tr.33"
    },
    {
      "id": "e07-q29",
      "chapter": 7,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-07",
        "evaluation",
        "confusion-matrix"
      ],
      "dedupKey": "exam:e07-q29",
      "stem": "Giả sử có ma trận nhầm lẫn dưới đây. Độ chính xác của bộ phân loại là bao nhiêu nếu nó phán đoán một người có mua máy tính hay không?\n\n| | Buy_computer = yes | Buy_computer = no | Total |\n|---|---|---|---|\n| **Buy_computer = yes** | 6954 | 46 | 7000 |\n| **Buy_computer = no** | 412 | 2588 | 3000 |\n| **Total** | 7366 | 2634 | 10000 |",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "(6954 + 46)/10000",
          "why": "Sai: 6954 + 46 = 7000 là tổng số mẫu thực tế (hoặc dự đoán) thuộc lớp yes, không phải số mẫu dự đoán đúng."
        },
        {
          "id": "b",
          "text": "(6954 + 412)/10000",
          "why": "Sai: 6954 + 412 = 7366 là tổng cột đầu tiên, bao gồm cả dự đoán sai."
        },
        {
          "id": "c",
          "text": "(6954 + 2588)/10000",
          "why": "Đúng: Accuracy = (TP + TN) / Total = (6954 + 2588) / 10000 = 9542 / 10000 = 95.42%."
        },
        {
          "id": "d",
          "text": "(46 + 412)/10000",
          "why": "Sai: đây là tỷ lệ lỗi (error rate = (FP + FN) / Total)."
        }
      ],
      "answer": [
        "c"
      ],
      "explanation": "Độ chính xác (Accuracy) bằng tổng các phần tử trên đường chéo chính (TP + TN) chia cho tổng số mẫu:\n```math\nAccuracy = (6954 + 2588) / 10000 = 9542 / 10000 = 0.9542\n```\nLưu ý: trang 35 trong PDF là bản chụp trùng hệt trang 34.",
      "ref": "Học-máy-Dethi.pdf, tr.34"
    },
    {
      "id": "e07-q30",
      "chapter": 8,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-07",
        "clustering",
        "k-means"
      ],
      "dedupKey": "exam:e01-q11",
      "stem": "Thuật toán K-means cho phân cụm đảm bảo hội tụ tới một điểm cực trị địa phương hoặc điểm dừng?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "True",
          "why": "Đúng: hàm mục tiêu SSE giảm đơn điệu trên không gian phân hoạch hữu hạn nên K-means đảm bảo hội tụ về cực tiểu địa phương hoặc điểm dừng."
        },
        {
          "id": "b",
          "text": "False",
          "why": "Sai: K-means luôn hội tụ sau hữu hạn bước."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "K-means luôn giảm (không tăng) hàm mục tiêu SSE sau mỗi bước lặp và số cách gán cụm là hữu hạn, nên đảm bảo hội tụ tới cực tiểu địa phương hoặc điểm dừng (cùng nội dung với câu ở trang 6 nhưng thuộc lần thi khác).",
      "ref": "Học-máy-Dethi.pdf, tr.36"
    },
    {
      "id": "e07-q31",
      "chapter": 12,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-07",
        "association-rules",
        "apriori"
      ],
      "dedupKey": "exam:e01-q34",
      "stem": "Giả sử rằng chúng ta có một cơ sở dữ liệu trong đó mỗi giao dịch chứa cả tên và giá của từng item. Thông tin về giá có ảnh hưởng đến chất lượng của thuật toán Apriori không?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "True",
          "why": "Sai: thuật toán Apriori chuẩn chỉ xét sự xuất hiện hay không xuất hiện của item trong giao dịch để tính support/confidence, bỏ qua giá và số lượng."
        },
        {
          "id": "b",
          "text": "False",
          "why": "Đúng: Apriori chuẩn hoạt động trên dữ liệu giỏ hàng nhị phân (có/không xuất hiện item), nên thông tin về giá không ảnh hưởng đến thuật toán Apriori."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Apriori chuẩn chỉ dựa vào việc một item có xuất hiện trong giao dịch hay không để đếm support và sinh luật kết hợp; nó không sử dụng thông tin giá hay số lượng. Lưu ý: trong ảnh gốc nút radio chọn True (sai), dấu tích đen ở False (đúng); trang 38 là bản chụp trùng hệt trang 37.",
      "ref": "Học-máy-Dethi.pdf, tr.37"
    },
    {
      "id": "e07-q32",
      "chapter": 6,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-07",
        "svm"
      ],
      "dedupKey": "exam:e01-q12",
      "stem": "Nhắc lại hàm mục tiêu của soft-margin SVM có dạng ||w||^{2} + C ∑_{i} ξ_{i}. Giảm giá trị của `C` có thể dẫn đến",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "giảm khả năng overfitting",
          "why": "Đúng: giảm C làm giảm trọng số phạt vi phạm lề và ưu tiên cực tiểu hóa ||w||^{2}, lề rộng hơn nên giảm khả năng overfitting."
        },
        {
          "id": "b",
          "text": "ít nhạy cảm với ngoại lai (outliers)",
          "why": "Đúng: khi C nhỏ, các biến bù ξ_{i} bị phạt nhẹ hơn nên điểm ngoại lai ít kéo lệch siêu phẳng quyết định."
        },
        {
          "id": "c",
          "text": "lề nhỏ hơn",
          "why": "Sai: giảm C ưu tiên tối thiểu hóa ||w||^{2} nhiều hơn, dẫn đến lề rộng hơn (2/||w|| lớn hơn)."
        },
        {
          "id": "d",
          "text": "tăng khả năng overfitting",
          "why": "Sai: tăng C mới làm tăng khả năng overfitting; giảm C làm tăng bias (xu hướng underfitting)."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "b"
      ],
      "explanation": "Giảm C làm giảm mức phạt vi phạm lề và tăng vai trò của việc cực tiểu hóa ||w||^{2}, nên lề 2/||w|| rộng hơn. Nhờ đó mô hình giảm khả năng overfitting và ít nhạy cảm với ngoại lai. Lưu ý: đề gốc là dạng chọn một với đáp án \"giảm khả năng overfitting\"; ở đây đổi sang chọn nhiều vì cả hai ý đều đúng.",
      "ref": "Học-máy-Dethi.pdf, tr.39"
    },
    {
      "id": "e07-q33",
      "chapter": 12,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-07",
        "association-rules",
        "apriori"
      ],
      "dedupKey": "exam:e03-q29",
      "stem": "Tại sao bước tìm tập mục thường xuyên với kích thước 2 (2-itemsets) thường là khó nhất?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Đây luôn là bước bắt buộc để tìm bất kỳ tập mục thường xuyên lớn hơn.",
          "why": "Đúng về trình tự nhưng không giải thích tại sao bước này lại là nút thắt khó nhất về tài nguyên."
        },
        {
          "id": "b",
          "text": "Với một xác suất cao, nó yêu cầu bộ nhớ lớn nhất so với các loại tập thường xuyên kích thước khác.",
          "why": "Đúng: số lượng cặp ứng viên C_{2} = |L_{1}|(|L_{1}| - 1)/2 tăng theo bậc hai, thường lớn hơn rất nhiều so với C_{1}, C_{3}, ... nên tiêu tốn bộ nhớ chính lớn nhất (là lý do ra đời thuật toán PCY)."
        },
        {
          "id": "c",
          "text": "Lý do chính là thời gian tính toán lớn",
          "why": "Sai: nút thắt đặc trưng của bước tìm cặp (2-itemsets) trong Apriori là dung lượng bộ nhớ chính cần thiết để lưu bộ đếm cho O(|L_{1}|^{2}) cặp ứng viên."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Ở bước tìm 2-itemsets, số cặp ứng viên C_{2} có kích thước O(|L_{1}|^{2}), thường đòi hỏi bộ nhớ chính lớn nhất so với các kích thước khác (ở các bước k ≥ 3, nguyên lý Apriori đã cắt tỉa mạnh nên tập ứng viên nhỏ đi nhiều). Lưu ý: trong ảnh gốc nút radio chọn b (đúng), còn dấu tích đen đánh nhầm c.",
      "ref": "Học-máy-Dethi.pdf, tr.40"
    },
    {
      "id": "e07-q34",
      "chapter": 6,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-07",
        "svm"
      ],
      "dedupKey": "exam:e01-q13",
      "stem": "Với soft-margin SVM, những mẫu nào sẽ có giá trị ξ_{i} khác 0",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Tất cả các mẫu nằm bên trong lề",
          "why": "Đúng (cần chọn): các mẫu nằm bên trong lề (vi phạm lề nhưng vẫn đúng phía siêu phẳng quyết định) có 0 < ξ_{i} < 1, nên ξ_{i} ≠ 0."
        },
        {
          "id": "b",
          "text": "Tất cả các mẫu nằm trên siêu phẳng lề",
          "why": "Sai (không chọn): các mẫu nằm đúng trên siêu phẳng lề thỏa mãn y_{i}(w^{T}x_{i} + b) = 1 nên ξ_{i} = 0."
        },
        {
          "id": "c",
          "text": "Tất cả các mẫu bị sai lớp",
          "why": "Đúng (cần chọn): các mẫu bị phân loại sai (nằm sai phía siêu phẳng quyết định) có ξ_{i} > 1 (hoặc ξ_{i} ≥ 1 nếu nằm trên siêu phẳng quyết định), nên ξ_{i} ≠ 0."
        },
        {
          "id": "d",
          "text": "Tất cả các mẫu nằm ngoài lề",
          "why": "Sai (không chọn): các mẫu phân loại đúng và nằm ngoài lề thỏa mãn y_{i}(w^{T}x_{i} + b) > 1 nên ξ_{i} = 0."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "c"
      ],
      "explanation": "Trong soft-margin SVM, biến bù ξ_{i} = max(0, 1 - y_{i}(w^{T}x_{i} + b)):\n- ξ_{i} = 0 khi mẫu nằm ngoài lề hoặc đúng trên siêu phẳng lề.\n- 0 < ξ_{i} < 1 khi mẫu nằm bên trong lề (đúng lớp nhưng vi phạm lề).\n- ξ_{i} ≥ 1 khi mẫu nằm trên siêu phẳng quyết định hoặc bị phân loại sai lớp.\nDo đó các mẫu có ξ_{i} ≠ 0 là các mẫu nằm bên trong lề (a) và các mẫu bị sai lớp (c).",
      "ref": "Học-máy-Dethi.pdf, tr.41"
    }
  ]
});
