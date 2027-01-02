/* Sinh tự động từ quiz-json/01-trac-nghiem-tong-hop-48.json bằng web/tools/build-exams.js, không sửa tay. */
DATA.addExam({
  "id": "exam-01",
  "title": "Câu hỏi trắc nghiệm môn Nhập môn học máy và khai phá dữ liệu (48 câu)",
  "sourceFile": "Câu hỏi trắc nghiệm môn Nhập môn học máy và khai phá dữ liệu.pdf",
  "description": "Nguồn: Câu hỏi trắc nghiệm môn Nhập môn học máy và khai phá dữ liệu.pdf.",
  "questions": [
    {
      "id": "e01-q01",
      "chapter": 10,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-01",
        "bayes"
      ],
      "dedupKey": "exam:e01-q01",
      "stem": "Phân loại Bayes là",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Một lớp các thuật toán mà sử dụng information gain",
          "why": "Information gain là tiêu chí của cây quyết định (ID3), không phải phân loại Bayes."
        },
        {
          "id": "b",
          "text": "Một lớp các thuật toán mà sử dụng tính toán về tần suất xuất hiện của các giá trị thuộc tính trong tập huấn luyện",
          "why": "Tần suất chỉ là cách ước lượng xác suất thành phần (likelihood/prior), chưa nói tới bản chất phân loại Bayes."
        },
        {
          "id": "c",
          "text": "Một lớp các thuật toán mà sử dụng các tính toán về xác suất hậu nghiệm",
          "why": "Phân loại Bayes chọn lớp cực đại hóa xác suất hậu nghiệm P(y | x) theo định lý Bayes."
        }
      ],
      "answer": [
        "c"
      ],
      "explanation": "Phân loại Bayes (Bayesian classification) dựa trên định lý Bayes để tính xác suất hậu nghiệm P(y | x) và gán mẫu x vào lớp có xác suất hậu nghiệm lớn nhất (quy tắc MAP).",
      "ref": "Câu hỏi trắc nghiệm môn Nhập môn học máy và khai phá dữ liệu.pdf, tr.1"
    },
    {
      "id": "e01-q02",
      "chapter": 5,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-01",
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
          "why": "Sai: Sigmoid vẫn dùng rất phổ biến ở tầng đầu ra cho bài toán phân lớp nhị phân."
        },
        {
          "id": "c",
          "text": "ReLUs chấp nhận mô hình học một đường quyết định phi tuyến",
          "why": "Cả Sigmoid và ReLU đều là hàm kích hoạt phi tuyến, đây không phải lợi ích riêng của ReLU."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "ReLU(z) = max(0, z) có đạo hàm bằng 1 khi z > 0 nên không bị bão hòa gradient như Sigmoid, đồng thời phép tính đạo hàm rất nhẹ giúp backpropagation nhanh hơn.",
      "ref": "Câu hỏi trắc nghiệm môn Nhập môn học máy và khai phá dữ liệu.pdf, tr.1"
    },
    {
      "id": "e01-q03",
      "chapter": 1,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-01",
        "intro"
      ],
      "dedupKey": "exam:e01-q03",
      "stem": "Học máy (Machine Learning) cung cấp các phương pháp để phân tích dữ liệu, tạo các phán đoán cho các quan sát trong tương lai",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Đúng",
          "why": "Trọng tâm của học máy là học từ dữ liệu để dự đoán/phán đoán cho các quan sát mới trong tương lai."
        },
        {
          "id": "b",
          "text": "Sai, nó cung cấp các phương pháp tăng tốc tính toán của máy tính",
          "why": "Học máy không phải lĩnh vực về tối ưu tốc độ phần cứng/tính toán máy tính."
        },
        {
          "id": "c",
          "text": "Đúng, nó còn cung cấp các phương pháp tăng tốc tính toán của máy tính",
          "why": "Vế sau sai: học máy không nhằm cung cấp phương pháp tăng tốc tính toán của máy tính."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Theo định nghĩa trong Bài 1, học máy tập trung vào việc xây dựng mô hình từ dữ liệu để đưa ra dự đoán cho các quan sát mới trong tương lai.",
      "ref": "Câu hỏi trắc nghiệm môn Nhập môn học máy và khai phá dữ liệu.pdf, tr.1"
    },
    {
      "id": "e01-q04",
      "chapter": 4,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-01",
        "decision-tree"
      ],
      "dedupKey": "exam:e01-q04",
      "stem": "Với một cây quyết định học được, nhãn phân loại đối với một ví dụ mới được xác định bởi việc duyệt theo...",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Tất cả các đường đi trong cây",
          "why": "Mỗi ví dụ mới chỉ rẽ theo đúng một nhánh tại mỗi nút kiểm tra, không duyệt tất cả đường đi."
        },
        {
          "id": "b",
          "text": "Một đường đi duy nhất trong cây",
          "why": "Tại mỗi nút trong, giá trị thuộc tính của ví dụ chọn đúng một nhánh cho tới khi gặp đúng một nút lá."
        },
        {
          "id": "c",
          "text": "Dọc đường đi có độ sâu lớn nhất trong cây",
          "why": "Đường đi phụ thuộc vào giá trị thuộc tính của ví dụ, không phải đường dài nhất."
        },
        {
          "id": "d",
          "text": "Dọc đường đi có độ sâu nhỏ nhất trong cây",
          "why": "Đường đi phụ thuộc vào giá trị thuộc tính của ví dụ, không phải đường ngắn nhất."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Khi dự đoán với cây quyết định, ta bắt đầu từ nút gốc, kiểm tra thuộc tính ở mỗi nút để đi theo đúng một nhánh tương ứng cho tới một nút lá duy nhất.",
      "ref": "Câu hỏi trắc nghiệm môn Nhập môn học máy và khai phá dữ liệu.pdf, tr.1"
    },
    {
      "id": "e01-q05",
      "chapter": 6,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-01",
        "svm"
      ],
      "dedupKey": "exam:e01-q05",
      "stem": "Trong hard-margin SVM cho dữ liệu phân tách tuyến tính, các vector hỗ trợ nằm",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "nằm ở vùng giữa đường phân tách âm hoặc đường phân tách dương",
          "why": "Trong hard-margin SVM không có điểm nào nằm trong vùng lề giữa hai siêu phẳng biên."
        },
        {
          "id": "b",
          "text": "trên đường phân tách âm",
          "why": "Thiếu các vector hỗ trợ thuộc lớp dương nằm trên đường phân tách dương."
        },
        {
          "id": "c",
          "text": "trên đường phân tách dương",
          "why": "Thiếu các vector hỗ trợ thuộc lớp âm nằm trên đường phân tách âm."
        },
        {
          "id": "d",
          "text": "nằm ở trên đường phân tách âm hoặc đường phân tách dương",
          "why": "Các vector hỗ trợ là những điểm gần siêu phẳng quyết định nhất, nằm đúng trên hai biên w·x + b = +1 hoặc w·x + b = -1."
        }
      ],
      "answer": [
        "d"
      ],
      "explanation": "Trong hard-margin SVM, mọi mẫu thỏa y_{i}(w·x_{i} + b) ≥ 1; các vector hỗ trợ là các mẫu đạt dấu bằng, tức nằm trên siêu phẳng biên dương (+1) hoặc biên âm (-1).",
      "ref": "Câu hỏi trắc nghiệm môn Nhập môn học máy và khai phá dữ liệu.pdf, tr.1"
    },
    {
      "id": "e01-q06",
      "chapter": 4,
      "type": "single",
      "level": 3,
      "tags": [
        "exam-01",
        "decision-tree",
        "id3"
      ],
      "dedupKey": "exam:e01-q06",
      "stem": "Xét tập huấn luyện gồm 10 mẫu ghi lại việc khách hàng có mua máy tính hay không (`Age`, `Income` → `Buy a computer`):\n```\nAge    | Income | Buy a computer\nYoung  | Low    | No\nYoung  | High   | Yes\nMedium | Low    | Yes\nOld    | Low    | No\nOld    | High   | Yes\nOld    | High   | Yes\nMedium | High   | Yes\nYoung  | Low    | No\nYoung  | High   | Yes\nOld    | Low    | No\n```\nÁp dụng giải thuật học cây quyết định ID3 (log cơ số 2), hãy xác định thuộc tính kiểm tra cho nút gốc của cây quyết định học được?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Age (Gain(S, Age) ≈ 0.171)",
          "why": "Gain(S, Age) ≈ 0.171 nhỏ hơn Gain(S, Income) ≈ 0.610 nên không được chọn làm nút gốc."
        },
        {
          "id": "b",
          "text": "Income (Gain(S, Income) ≈ 0.610)",
          "why": "ID3 chọn thuộc tính có Information Gain lớn nhất: Gain(S, Income) ≈ 0.610 > Gain(S, Age) ≈ 0.171."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Tập S có 6 Yes, 4 No nên H(S) = -(6/10)log_{2}(6/10) - (4/10)log_{2}(4/10) ≈ 0.971.\n• Theo Age: Young (2Y, 2N → H=1), Medium (2Y, 0N → H=0), Old (2Y, 2N → H=1) ⇒ Gain(S, Age) = 0.971 - (4/10·1 + 2/10·0 + 4/10·1) = 0.171.\n• Theo Income: Low (1Y, 4N → H≈0.722), High (5Y, 0N → H=0) ⇒ Gain(S, Income) = 0.971 - (5/10·0.722 + 5/10·0) ≈ 0.610.\nVì 0.610 > 0.171 nên chọn Income làm nút gốc.",
      "ref": "Câu hỏi trắc nghiệm môn Nhập môn học máy và khai phá dữ liệu.pdf, tr.1"
    },
    {
      "id": "e01-q07",
      "chapter": 8,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-01",
        "kmeans"
      ],
      "dedupKey": "exam:e01-q07",
      "stem": "Những phát biểu nào sau đây SAI về thuật toán K-means?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "K-means không thể bị quá khớp (overfitting) do không có hàm lỗi nào được sử dụng cho huấn luyện",
          "why": "Phát biểu SAI (chọn): K-means tối thiểu hóa hàm lỗi SSE (distortion) và hoàn toàn có thể bị overfitting khi chọn K quá lớn (ví dụ K = N)."
        },
        {
          "id": "b",
          "text": "Hiệu năng của thuật toán K-means có thể thay đổi khi chạy các lần khác nhau với các khởi tạo tâm cụm khác nhau",
          "why": "Phát biểu ĐÚNG (không chọn): K-means chỉ hội tụ về cực tiểu địa phương nên nhạy cảm với khởi tạo tâm cụm."
        },
        {
          "id": "c",
          "text": "Hiệu năng của thuật toán K-means có thể phụ thuộc vào chọn độ đo khoảng cách giữa 2 điểm",
          "why": "Phát biểu ĐÚNG (không chọn): Độ đo khoảng cách ảnh hưởng trực tiếp tới hình dạng cụm và chất lượng phân cụm."
        },
        {
          "id": "d",
          "text": "Khi số lượng cụm tăng, lỗi huấn luyện sẽ có thể giảm",
          "why": "Phát biểu ĐÚNG (không chọn): Tăng K luôn làm giá trị tối ưu của SSE trên tập huấn luyện giảm hoặc giữ nguyên."
        },
        {
          "id": "e",
          "text": "K-means có thể chịu kết quả học tồi (underfitting) khi tăng số lượng cụm",
          "why": "Phát biểu SAI (chọn): Tăng số cụm K làm mô hình phức tạp hơn (xu hướng overfitting), không phải underfitting."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "e"
      ],
      "explanation": "K-means tối thiểu hóa hàm mục tiêu SSE và tăng K sẽ giảm lỗi huấn luyện (xu hướng overfitting chứ không phải underfitting). Do đó hai phát biểu sai là A và E.",
      "ref": "Câu hỏi trắc nghiệm môn Nhập môn học máy và khai phá dữ liệu.pdf, tr.2"
    },
    {
      "id": "e01-q08",
      "chapter": 6,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-01",
        "svm"
      ],
      "dedupKey": "exam:e01-q08",
      "stem": "Những phát biểu nào sau đây là SAI khi huấn luyện bộ phân loại SVM tuyến tính từ một tập huấn luyện kích thước m?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Số lượng vector hỗ trợ độc lập với m",
          "why": "Phát biểu SAI (chọn): Số lượng vector hỗ trợ phụ thuộc vào tập dữ liệu huấn luyện (cỡ m) và tối đa bằng m."
        },
        {
          "id": "b",
          "text": "Bộ phân loại học được có thể đưa ra dự đoán sai cho tất cả tập dữ liệu huấn luyện",
          "why": "Phát biểu SAI (chọn): Khi tối ưu hàm mục tiêu SVM, siêu phẳng tối ưu không dự đoán sai toàn bộ tập huấn luyện (đảo dấu w, b sẽ giảm ngay tổn thất)."
        },
        {
          "id": "c",
          "text": "Số lượng vector hỗ trợ phụ thuộc vào m",
          "why": "Phát biểu ĐÚNG (không chọn): Thay đổi kích thước tập huấn luyện m thường làm thay đổi tập và số lượng vector hỗ trợ."
        },
        {
          "id": "d",
          "text": "Số lượng vector hỗ trợ phụ thuộc vào chọn hằng số phạt C",
          "why": "Phát biểu ĐÚNG (không chọn): Trong soft-margin SVM, C kiểm soát độ rộng lề và số mẫu vi phạm lề nên ảnh hưởng trực tiếp tới số vector hỗ trợ."
        },
        {
          "id": "e",
          "text": "Có thể không có vector hỗ trợ",
          "why": "Phát biểu SAI (chọn): Vì w = Σ α_{i} y_{i} x_{i}, nếu không có vector hỗ trợ nào (mọi α_{i} = 0) thì w = 0, không tạo được siêu phẳng phân tách."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "b",
        "e"
      ],
      "explanation": "Với SVM tuyến tính (dữ liệu có đủ 2 lớp), luôn phải có vector hỗ trợ để xác định w ≠ 0, số vector hỗ trợ phụ thuộc vào tập dữ liệu (m) và hằng số phạt C, và mô hình tối ưu không thể dự đoán sai toàn bộ tập huấn luyện.",
      "ref": "Câu hỏi trắc nghiệm môn Nhập môn học máy và khai phá dữ liệu.pdf, tr.2"
    },
    {
      "id": "e01-q09",
      "chapter": 5,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-01",
        "perceptron"
      ],
      "dedupKey": "exam:e01-q09",
      "stem": "Thuật toán Perceptron sẽ hội tụ",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "luôn luôn hội tụ",
          "why": "Sai: Nếu dữ liệu không phân tách tuyến tính, Perceptron sẽ lặp vô hạn."
        },
        {
          "id": "b",
          "text": "dù cho dữ liệu không phân tách tuyến tính",
          "why": "Sai: Dữ liệu không phân tách tuyến tính khiến Perceptron không hội tụ."
        },
        {
          "id": "c",
          "text": "khi dữ liệu phân tách tuyến tính",
          "why": "Theo định lý hội tụ Perceptron, thuật toán đảm bảo hội tụ sau hữu hạn bước nếu dữ liệu phân tách tuyến tính."
        },
        {
          "id": "d",
          "text": "nếu chúng ta khởi tạo tất cả các tham số mạng bằng 0",
          "why": "Khởi tạo bằng 0 không đủ để đảm bảo hội tụ nếu dữ liệu không phân tách tuyến tính."
        }
      ],
      "answer": [
        "c"
      ],
      "explanation": "Định lý hội tụ Perceptron khẳng định thuật toán dừng sau hữu hạn bước cập nhật khi và chỉ khi tập huấn luyện phân tách tuyến tính.",
      "ref": "Câu hỏi trắc nghiệm môn Nhập môn học máy và khai phá dữ liệu.pdf, tr.2"
    },
    {
      "id": "e01-q10",
      "chapter": 7,
      "type": "table",
      "level": 3,
      "tags": [
        "exam-01",
        "evaluation",
        "confusion-matrix"
      ],
      "dedupKey": "exam:e01-q10",
      "stem": "Giả sử có ma trận nhầm lẫn dưới đây (hàng là nhãn thực tế, cột là nhãn dự đoán) cho bài toán dự đoán khách hàng có mua máy tính hay không:\n```\n                     | Pred = Yes | Pred = No | Total\nActual = Yes         |       6954 |        46 |  7000\nActual = No          |        412 |      2588 |  3000\nTotal                |       7366 |      2634 | 10000\n```\nTính các giá trị Accuracy, Precision (Yes, No, Macro) và Recall (Yes, No, Macro) (làm tròn 4 chữ số thập phân, sai số cho phép 0.001):",
      "corner": "Độ đo",
      "rows": [
        "Accuracy",
        "Precision(Yes)",
        "Precision(No)",
        "Precision-Macro",
        "Recall(Yes)",
        "Recall(No)",
        "Recall-Macro"
      ],
      "cols": [
        "Giá trị"
      ],
      "mode": "num",
      "tol": 0.001,
      "answer": {
        "0|0": 0.9542,
        "1|0": 0.9441,
        "2|0": 0.9825,
        "3|0": 0.9633,
        "4|0": 0.9934,
        "5|0": 0.8627,
        "6|0": 0.928
      },
      "explanation": "• Accuracy = (6954 + 2588) / 10000 = 0.9542.\n• Precision(Yes) = 6954 / (6954 + 412) = 6954 / 7366 ≈ 0.9441; Precision(No) = 2588 / (2588 + 46) = 2588 / 2634 ≈ 0.9825 ⇒ Precision-Macro = (0.944067 + 0.982536) / 2 ≈ 0.9633.\n• Recall(Yes) = 6954 / (6954 + 46) = 6954 / 7000 ≈ 0.9934; Recall(No) = 2588 / (2588 + 412) = 2588 / 3000 ≈ 0.8627 ⇒ Recall-Macro = (0.993429 + 0.862667) / 2 ≈ 0.9280 (lấy trung bình sau làm tròn ra 0.9281, đều nằm trong sai số ±0.001).",
      "ref": "Câu hỏi trắc nghiệm môn Nhập môn học máy và khai phá dữ liệu.pdf, tr.2"
    },
    {
      "id": "e01-q11",
      "chapter": 8,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-01",
        "kmeans"
      ],
      "dedupKey": "exam:e01-q11",
      "stem": "Thuật toán K-means cho phân cụm đảm bảo hội tụ tới một điểm cực trị địa phương hoặc điểm dừng?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "True",
          "why": "Mỗi bước gán cụm và cập nhật tâm đều không làm tăng hàm mục tiêu SSE, trong khi số cách phân hoạch là hữu hạn nên K-means chắc chắn hội tụ về cực tiểu địa phương hoặc điểm dừng."
        },
        {
          "id": "b",
          "text": "False",
          "why": "K-means không đảm bảo cực tiểu toàn cục, nhưng luôn đảm bảo hội tụ về cực tiểu địa phương hoặc điểm dừng."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Hàm mục tiêu SSE bị chặn dưới bởi 0, không tăng qua mỗi vòng lặp và số phân hoạch hữu hạn, nên K-means luôn dừng tại cực tiểu địa phương hoặc điểm dừng.",
      "ref": "Câu hỏi trắc nghiệm môn Nhập môn học máy và khai phá dữ liệu.pdf, tr.2"
    },
    {
      "id": "e01-q12",
      "chapter": 6,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-01",
        "svm"
      ],
      "dedupKey": "exam:e01-q12",
      "stem": "Nhắc lại hàm mục tiêu của soft-margin SVM có dạng ||w||^{2} + C · Σ ξ_{i}. Giảm giá trị của C có thể dẫn đến",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "giảm khả năng overfitting",
          "why": "C nhỏ phạt nhẹ các vi phạm lề, tăng cường điều chuẩn (lề rộng hơn), giúp giảm overfitting."
        },
        {
          "id": "b",
          "text": "ít nhạy cảm với ngoại lai (outliers)",
          "why": "Khi C nhỏ, các điểm ngoại lai bị phạt nhẹ hơn nên ít kéo lệch siêu phẳng quyết định."
        },
        {
          "id": "c",
          "text": "lề nhỏ hơn",
          "why": "Sai: Giảm C ưu tiên thu nhỏ ||w||^{2} hơn nên lề (2/||w||) sẽ lớn hơn."
        },
        {
          "id": "d",
          "text": "tăng khả năng overfitting",
          "why": "Sai: Tăng C mới làm tăng khả năng overfitting; giảm C làm giảm overfitting."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "b"
      ],
      "explanation": "Giảm C đồng nghĩa giảm trọng số phạt vi phạm lề, cho phép lề rộng hơn, nhờ đó giảm overfitting và ít bị ảnh hưởng bởi ngoại lai.",
      "ref": "Câu hỏi trắc nghiệm môn Nhập môn học máy và khai phá dữ liệu.pdf, tr.3"
    },
    {
      "id": "e01-q13",
      "chapter": 6,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-01",
        "svm"
      ],
      "dedupKey": "exam:e01-q13",
      "stem": "Với soft-margin SVM, những mẫu nào sẽ có giá trị ξ_{i} khác 0?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Tất cả các mẫu nằm bên trong lề",
          "why": "Mẫu nằm bên trong vùng lề (đúng phía siêu phẳng nhưng vi phạm lề) có 0 < ξ_{i} ≤ 1."
        },
        {
          "id": "b",
          "text": "Tất cả các mẫu nằm trên siêu phẳng lề",
          "why": "Mẫu nằm đúng trên siêu phẳng lề thỏa y_{i}(w·x_{i} + b) = 1 nên ξ_{i} = 0."
        },
        {
          "id": "c",
          "text": "Tất cả các mẫu bị sai lớp",
          "why": "Mẫu bị phân loại sai phía siêu phẳng quyết định có y_{i}(w·x_{i} + b) < 0 nên ξ_{i} > 1 > 0."
        },
        {
          "id": "d",
          "text": "Tất cả các mẫu nằm ngoài lề",
          "why": "Mẫu nằm ngoài lề đúng phía có y_{i}(w·x_{i} + b) > 1 nên ξ_{i} = 0."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "c"
      ],
      "explanation": "Biến bù ξ_{i} = max(0, 1 - y_{i}(w·x_{i} + b)) dương khi và chỉ khi mẫu vi phạm lề: nằm bên trong lề (0 < ξ_{i} ≤ 1) hoặc bị phân sai lớp (ξ_{i} > 1).",
      "ref": "Câu hỏi trắc nghiệm môn Nhập môn học máy và khai phá dữ liệu.pdf, tr.3"
    },
    {
      "id": "e01-q14",
      "chapter": 13,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-01",
        "overfitting",
        "regularization"
      ],
      "dedupKey": "exam:e01-q14",
      "stem": "Giả sử bạn huấn luyện một mô hình phân loại trên một tập huấn luyện gồm 10,000 điểm và thu được độ chính xác trên tập đó là 99%. Tuy nhiên khi bạn gửi nó lên Kaggle thì thu được độ chính xác là 67%. Cách làm nào sau đây có khả năng giúp bạn tăng hiệu quả trên Kaggle?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Bỏ bớt dữ liệu một cách ngẫu nhiên khi huấn luyện",
          "why": "Giảm dữ liệu huấn luyện làm mô hình càng dễ overfitting hơn."
        },
        {
          "id": "b",
          "text": "Dừng sớm bước tối ưu tham số",
          "why": "Early stopping giúp mô hình dừng trước khi học thuộc nhiễu tập train, giảm overfitting."
        },
        {
          "id": "c",
          "text": "Đặt hệ số hiệu chỉnh (nếu có) bằng 0",
          "why": "Đặt hệ số điều chuẩn bằng 0 là tắt regularization, khiến overfitting nặng hơn."
        },
        {
          "id": "d",
          "text": "Huấn luyện trên nhiều dữ liệu hơn",
          "why": "Tăng lượng dữ liệu huấn luyện giúp mô hình tổng quát hóa tốt hơn và giảm overfitting."
        }
      ],
      "partial": true,
      "answer": [
        "b",
        "d"
      ],
      "explanation": "Độ chính xác train 99% nhưng test chỉ 67% là dấu hiệu rõ của overfitting. Hai biện pháp giảm overfitting đúng ở đây là dừng sớm bước tối ưu (early stopping) và huấn luyện trên nhiều dữ liệu hơn. (Lưu ý: file PDF gốc gõ lỗi dấu thành 'Dùng bước tối ưu tham số', bản chuẩn trên đề Moodle là 'Dừng bước tối ưu tham số'.)",
      "ref": "Câu hỏi trắc nghiệm môn Nhập môn học máy và khai phá dữ liệu.pdf, tr.3"
    },
    {
      "id": "e01-q15",
      "chapter": 7,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-01",
        "knn"
      ],
      "dedupKey": "exam:e01-q15",
      "stem": "Đối với giải thuật học láng giềng gần nhất (k-NN), điều gì xảy ra nếu sử dụng một số lượng rất lớn các láng giềng gần nhất để đưa ra dự đoán?",
      "ext": true,
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Giải thuật học láng giềng gần nhất sẽ có xu hướng học quá khớp (overfitting)",
          "why": "Sai: k quá nhỏ (vd k = 1) mới gây overfitting; k rất lớn làm biên quyết định quá trơn."
        },
        {
          "id": "b",
          "text": "Kết quả dự đoán sẽ có xu hướng trở nên chính xác hơn",
          "why": "Sai: Khi k quá lớn, vùng lân cận bao phủ cả các điểm xa thuộc lớp khác nên độ chính xác giảm."
        },
        {
          "id": "c",
          "text": "Kết quả dự đoán sẽ có xu hướng là hiển nhiên (trivial)",
          "why": "Khi k tiến tới N, mọi điểm kiểm thử đều nhận nhãn lớp đa số (hoặc giá trị trung bình toàn tập), trở thành dự đoán hiển nhiên."
        },
        {
          "id": "d",
          "text": "Giải thuật học láng giềng gần nhất sẽ có xu hướng học chưa khớp (underfitting)",
          "why": "k quá lớn làm mô hình quá đơn giản (bias cao), dẫn tới underfitting."
        }
      ],
      "partial": true,
      "answer": [
        "c",
        "d"
      ],
      "explanation": "Khi k rất lớn (gần bằng cỡ tập huấn luyện N), k-NN mất khả năng phân biệt cấu trúc cục bộ, luôn dự đoán lớp phổ biến nhất (hiển nhiên/trivial) và bị underfitting (bias cao).",
      "ref": "Câu hỏi trắc nghiệm môn Nhập môn học máy và khai phá dữ liệu.pdf, tr.3"
    },
    {
      "id": "e01-q16",
      "chapter": 2,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-01",
        "similarity",
        "text"
      ],
      "dedupKey": "exam:e01-q16",
      "stem": "Trong ứng dụng về xử lý văn bản (text), người ta thường đo độ tương tự giữa hai văn bản bằng cách nào?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "tính khoảng cách Minkowski giữa hai vector",
          "why": "Không phải độ đo tiêu chuẩn cho văn bản vì nhạy với độ dài văn bản."
        },
        {
          "id": "b",
          "text": "tính khoảng cách Manhattan giữa hai vector",
          "why": "Nhạy cảm với độ dài văn bản và độ thưa của vector từ."
        },
        {
          "id": "c",
          "text": "tính khoảng cách Euclid giữa hai vector",
          "why": "Hai văn bản cùng chủ đề nhưng dài ngắn khác nhau vẫn có khoảng cách Euclid lớn."
        },
        {
          "id": "d",
          "text": "tính góc giữa hai vector thông qua cosine",
          "why": "Cosine similarity bất biến với độ dài văn bản và rất hiệu quả cho vector biểu diễn văn bản thưa (TF-IDF/BoW)."
        }
      ],
      "answer": [
        "d"
      ],
      "explanation": "Độ tương tự cosine đo cosin góc giữa hai vector đặc trưng văn bản, không bị ảnh hưởng bởi độ dài văn bản nên là lựa chọn phổ biến nhất trong xử lý văn bản.",
      "ref": "Câu hỏi trắc nghiệm môn Nhập môn học máy và khai phá dữ liệu.pdf, tr.3"
    },
    {
      "id": "e01-q17",
      "chapter": 10,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-01",
        "naive-bayes"
      ],
      "dedupKey": "exam:e01-q17",
      "stem": "Từ “Naive” trong thuật toán học máy Naive Bayes có ý nghĩa là các thuộc tính của dữ liệu đầu vào",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "có mối quan hệ tuyến tính",
          "why": "Naive Bayes không giả định quan hệ tuyến tính giữa các thuộc tính."
        },
        {
          "id": "b",
          "text": "có mối quan hệ theo hàm sigmoid",
          "why": "Hàm sigmoid liên quan tới hồi quy logistic / mạng nơ-ron, không phải giả định Naive."
        },
        {
          "id": "c",
          "text": "có mối quan hệ phi tuyến",
          "why": "Giả định Naive là độc lập có điều kiện, không phải quan hệ phi tuyến."
        },
        {
          "id": "d",
          "text": "là độc lập nhau",
          "why": "Naive Bayes giả định các thuộc tính độc lập có điều kiện với nhau khi biết nhãn lớp y."
        }
      ],
      "answer": [
        "d"
      ],
      "explanation": "Giả định “ngây thơ” (naive) của Naive Bayes là các đặc trưng đầu vào độc lập có điều kiện theo lớp: P(x_{1}, ..., x_{d} | y) = Π P(x_{j} | y).",
      "ref": "Câu hỏi trắc nghiệm môn Nhập môn học máy và khai phá dữ liệu.pdf, tr.3"
    },
    {
      "id": "e01-q18",
      "chapter": 4,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-01",
        "decision-tree",
        "overfitting"
      ],
      "dedupKey": "exam:e01-q18",
      "stem": "Vấn đề học quá khớp (overfitting) trong phương pháp học cây quyết định có thể được xử lý bằng cách...",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "giảm số lượng các ví dụ huấn luyện",
          "why": "Giảm dữ liệu huấn luyện làm tăng nguy cơ overfitting."
        },
        {
          "id": "b",
          "text": "phát triển hoàn chỉnh (đầy đủ) cây quyết định",
          "why": "Phát triển đầy đủ cây (không cắt tỉa) khiến cây học thuộc cả nhiễu, gây overfitting nặng."
        },
        {
          "id": "c",
          "text": "ngừng sớm đối với quá trình phát triển cây quyết định",
          "why": "Pre-pruning (dừng sớm theo độ sâu, số mẫu tối thiểu, ngưỡng gain) là cách chuẩn chống overfitting."
        },
        {
          "id": "d",
          "text": "giảm số lượng các thuộc tính đầu vào",
          "why": "Trong giáo trình/slide cây quyết định (Mitchell / IT3190), hai phương pháp chính xử lý overfitting của cây quyết định là pre-pruning (ngừng sớm) và post-pruning (cắt tỉa cây hoặc cắt tỉa luật)."
        },
        {
          "id": "e",
          "text": "chuyển đổi cây quyết định thành một tập các luật, rồi tiến hành cắt tỉa các luật đó",
          "why": "Rule post-pruning (như trong C4.5) là phương pháp chuẩn và rất hiệu quả để giảm overfitting cho cây quyết định."
        }
      ],
      "partial": true,
      "answer": [
        "c",
        "e"
      ],
      "explanation": "Hai hướng chuẩn để tránh overfitting trong học cây quyết định là: (1) ngừng sớm khi xây cây (pre-pruning) và (2) xây cây đầy đủ rồi cắt tỉa sau (post-pruning, bao gồm rule post-pruning).",
      "ref": "Câu hỏi trắc nghiệm môn Nhập môn học máy và khai phá dữ liệu.pdf, tr.3-4"
    },
    {
      "id": "e01-q19",
      "chapter": 8,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-01",
        "clustering"
      ],
      "dedupKey": "exam:e01-q19",
      "stem": "Những công việc nào dưới đây mà sử dụng phân cụm (clustering) có thể là cách tiếp cận phù hợp?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Từ các kiểu sử dụng của người dùng trên một trang web, hãy xác định các nhóm người dùng khác nhau.",
          "why": "Không có nhãn sẵn, mục tiêu gom các người dùng có hành vi tương tự thành từng nhóm — đúng bài toán phân cụm."
        },
        {
          "id": "b",
          "text": "Cho trước dữ liệu lịch sử thời tiết, hãy dự đoán xem thời tiết ngày mai là nắng hay mưa.",
          "why": "Đây là bài toán phân lớp (học có giám sát với nhãn nắng/mưa)."
        },
        {
          "id": "c",
          "text": "Cho trước dữ liệu bán hàng từ một số lượng lớn sản phẩm trong siêu thị, hãy dự đoán doanh số bán hàng trong tương lai cho từng sản phẩm này.",
          "why": "Đây là bài toán hồi quy (dự đoán giá trị số liên tục)."
        },
        {
          "id": "d",
          "text": "Cho trước cơ sở dữ liệu về người dùng, tự động nhóm họ thành các phân khúc thị trường khác nhau.",
          "why": "Phân khúc khách hàng tự động không có nhãn định trước là ứng dụng kinh điển của phân cụm."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "d"
      ],
      "explanation": "Phân cụm là học không giám sát nhằm gom các đối tượng tương đồng vào từng nhóm (A và D). Dự đoán nắng/mưa là phân lớp (B), dự đoán doanh số là hồi quy (C).",
      "ref": "Câu hỏi trắc nghiệm môn Nhập môn học máy và khai phá dữ liệu.pdf, tr.4"
    },
    {
      "id": "e01-q20",
      "chapter": 1,
      "type": "multi",
      "level": 1,
      "tags": [
        "exam-01",
        "intro"
      ],
      "dedupKey": "exam:e01-q20",
      "stem": "Một máy học có thể",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Học một hàm mà có thể ánh xạ từ đầu vào tới một đầu ra",
          "why": "Đúng: học có giám sát tìm hàm f: X → Y ánh xạ đầu vào tới đầu ra."
        },
        {
          "id": "b",
          "text": "Học từ một tập dữ liệu cho trước và sau đó tạo ra các phán đoán cho dữ liệu trong tương lai",
          "why": "Đúng: đây là bản chất tổng quát hóa của học máy."
        },
        {
          "id": "c",
          "text": "Học mà không cần dữ liệu",
          "why": "Sai: học máy cần kinh nghiệm E (dữ liệu) để học."
        },
        {
          "id": "d",
          "text": "Phán đoán mà không cần học từ dữ liệu",
          "why": "Sai: không học từ dữ liệu thì không phải hệ thống học máy."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "b"
      ],
      "explanation": "Hệ thống học máy học một hàm ánh xạ từ dữ liệu đã có để đưa ra dự đoán cho dữ liệu mới; không thể học nếu thiếu dữ liệu/kinh nghiệm.",
      "ref": "Câu hỏi trắc nghiệm môn Nhập môn học máy và khai phá dữ liệu.pdf, tr.4"
    },
    {
      "id": "e01-q21",
      "chapter": 4,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-01",
        "decision-tree"
      ],
      "dedupKey": "exam:e01-q21",
      "stem": "Hàm đánh giá nào để chọn thuộc tính kiểm tra là phù hợp nhất đối với các biến (thuộc tính) kiểu định danh có nhiều giá trị?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Entropy",
          "why": "Entropy chỉ đo độ hỗn tạp của một tập, không phạt thuộc tính có nhiều giá trị."
        },
        {
          "id": "b",
          "text": "Gain Ratio",
          "why": "Gain Ratio = Gain(S, A) / SplitInformation(S, A) chia chuẩn hóa cho độ phân nhánh, khắc phục thiên lệch chọn thuộc tính nhiều giá trị của Information Gain."
        },
        {
          "id": "c",
          "text": "Information Gain",
          "why": "Information Gain thiên vị các thuộc tính có nhiều giá trị phân biệt (vd mã ID)."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Information Gain có xu hướng ưu tiên thuộc tính nhiều giá trị; Gain Ratio (dùng trong C4.5) khắc phục bằng cách chia cho SplitInformation.",
      "ref": "Câu hỏi trắc nghiệm môn Nhập môn học máy và khai phá dữ liệu.pdf, tr.4"
    },
    {
      "id": "e01-q22",
      "chapter": 5,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-01",
        "neural-network",
        "overfitting"
      ],
      "dedupKey": "exam:e01-q22",
      "stem": "Minh đang sử dụng một mạng nơ-ron nhiều tầng và nhận thấy rằng lỗi huấn luyện đang giảm và hội tụ tới một cực tiểu cục bộ. Sau đó, khi Minh kiểm tra trên dữ liệu mới, lỗi cao bất thường. Có lẽ điều gì đang xảy ra và chúng ta khuyên Minh nên làm gì?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Sử dụng cùng dữ liệu huấn luyện nhưng thêm nhiều tầng ẩn hơn",
          "why": "Sai: Mô hình đang bị overfitting (lỗi train thấp, lỗi test cao), thêm tầng ẩn càng làm mô hình phức tạp và overfit nặng hơn."
        },
        {
          "id": "b",
          "text": "Kích thước dữ liệu huấn luyện không đủ lớn. Thu thập một tập dữ liệu lớn hơn và huấn luyện lại nó.",
          "why": "Đúng: Tăng dữ liệu huấn luyện là cách hiệu quả để giảm overfitting."
        },
        {
          "id": "c",
          "text": "Sử dụng cách khởi tạo khác và huấn luyện mạng nhiều lần. Sử dụng kết quả dự đoán trung bình của các mạng đã được huấn luyện để đưa ra dự đoán cho dữ liệu kiểm thử.",
          "why": "Đúng: Lấy trung bình nhiều mạng (ensemble) giúp giảm phương sai (variance) và cải thiện lỗi kiểm thử."
        },
        {
          "id": "d",
          "text": "Thử nghiệm với các tốc độ học khác nhau (learning rate) và bổ sung thêm thành phần hiệu chỉnh (regularization) vào hàm mục tiêu.",
          "why": "Đúng: Regularization (L2/L1, weight decay) trực tiếp chống overfitting và chỉnh learning rate giúp tránh cực tiểu cục bộ kém tổng quát."
        }
      ],
      "partial": true,
      "answer": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Lỗi huấn luyện thấp nhưng lỗi kiểm thử cao là overfitting (có thể kèm cực tiểu cục bộ kém tổng quát). Các giải pháp phù hợp là tăng dữ liệu (B), kết hợp nhiều mạng khởi tạo khác nhau (C) và thêm regularization/chỉnh learning rate (D). Thêm tầng ẩn (A) làm nặng thêm overfitting.",
      "ref": "Câu hỏi trắc nghiệm môn Nhập môn học máy và khai phá dữ liệu.pdf, tr.4"
    },
    {
      "id": "e01-q23",
      "chapter": 3,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-01",
        "regularization",
        "ridge"
      ],
      "dedupKey": "exam:e01-q23",
      "stem": "Trong phương pháp hồi quy Ridge, tham số λ gợi ý điều gì?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Khi λ → +∞ hàm học được sẽ có xu hướng bị underfitting",
          "why": "Đúng: λ rất lớn ép các trọng số tiến về 0, làm mô hình quá đơn giản (underfitting)."
        },
        {
          "id": "b",
          "text": "Khi λ → +∞ hàm học được sẽ có xu hướng bị overfitting",
          "why": "Sai: λ lớn phạt mạnh độ lớn trọng số nên giảm độ phức tạp, không gây overfitting."
        },
        {
          "id": "c",
          "text": "Khi λ → 0 hàm học được sẽ có xu hướng bị underfitting",
          "why": "Sai: λ → 0 làm mất điều chuẩn, mô hình tự do khớp sát dữ liệu train (dễ overfitting)."
        },
        {
          "id": "d",
          "text": "λ chẳng liên quan gì đến overfitting hay underfitting",
          "why": "Sai: λ chính là siêu tham số cân bằng bias–variance."
        },
        {
          "id": "e",
          "text": "Khi λ → 0 hàm học được sẽ có xu hướng bị overfitting",
          "why": "Đúng: Khi λ tiến về 0, hồi quy Ridge quay về OLS không điều chuẩn, dễ bị overfitting khi nhiều đặc trưng."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "e"
      ],
      "explanation": "Trong Ridge regression (min ||Xw - y||^{2} + λ||w||^{2}), λ → +∞ ép w → 0 gây underfitting, còn λ → 0 làm mất phạt điều chuẩn nên dễ overfitting.",
      "ref": "Câu hỏi trắc nghiệm môn Nhập môn học máy và khai phá dữ liệu.pdf, tr.4"
    },
    {
      "id": "e01-q24",
      "chapter": 7,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-01",
        "evaluation"
      ],
      "dedupKey": "exam:e01-q24",
      "stem": "Cái gì là nhược điểm của Hold-out, nhưng lại có thể được giải quyết trong lấy mẫu phân tầng (stratified sampling) khi đánh giá hiệu quả?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Ảnh hưởng xấu của sự mất cân bằng giữa các lớp",
          "why": "Lấy mẫu phân tầng giữ nguyên tỉ lệ các lớp giữa tập train và tập test, khắc phục vấn đề mất cân bằng lớp khi chia ngẫu nhiên thuần túy."
        },
        {
          "id": "b",
          "text": "Ảnh hưởng xấu của thời gian đánh giá",
          "why": "Hold-out vốn nhanh nhất; phân tầng không nhằm giảm thời gian."
        },
        {
          "id": "c",
          "text": "Ảnh hưởng xấu của tính ngẫu nhiên lên kết quả đánh giá, do cỡ của tập dữ liệu bé",
          "why": "Vấn đề này được giải quyết bằng lặp lại hold-out hoặc K-fold cross-validation, không chỉ riêng phân tầng."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Stratified sampling đảm bảo tỉ lệ phân bố nhãn lớp trong mỗi tập con giống tập gốc, giúp tránh tình trạng lớp thiểu số bị thiếu hẳn trong tập train hoặc test.",
      "ref": "Câu hỏi trắc nghiệm môn Nhập môn học máy và khai phá dữ liệu.pdf, tr.4-5"
    },
    {
      "id": "e01-q25",
      "chapter": 10,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-01",
        "probabilistic",
        "map"
      ],
      "dedupKey": "exam:e01-q25",
      "stem": "Phát biểu nào sau đây là SAI về Maximum A Posteriori estimation (MAP)?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "MAP cần biết vài tri thức về các (siêu) tham số của mô hình",
          "why": "Phát biểu ĐÚNG (không chọn): MAP yêu cầu phân bố tiên nghiệm P(θ) (có thể kèm siêu tham số)."
        },
        {
          "id": "b",
          "text": "MAP có thể được dùng để học một mô hình từ dữ liệu",
          "why": "Phát biểu ĐÚNG (không chọn): MAP ước lượng tham số θ của mô hình từ tập dữ liệu."
        },
        {
          "id": "c",
          "text": "MAP không cần biết bất kỳ tri thức nào về các (siêu) tham số của mô hình",
          "why": "Phát biểu SAI (chọn): Ngược lại, MAP cần phân bố tiên nghiệm P(θ) về tham số (MLE mới không cần prior)."
        },
        {
          "id": "d",
          "text": "MAP có thể ước lượng phân bố hậu nghiệm đầy đủ từ một tập dữ liệu",
          "why": "Phát biểu SAI (chọn): MAP chỉ cho một ước lượng điểm (point estimate) θ_{MAP} = argmax P(θ | D), không tính toàn bộ phân bố hậu nghiệm."
        },
        {
          "id": "e",
          "text": "MAP có thể thực hiện suy diễn và phán đoán cho các ví dụ (quan sát) cụ thể",
          "why": "Phát biểu ĐÚNG (không chọn): Quy tắc MAP (argmax_{y} P(y | x)) cũng được dùng để suy diễn nhãn cho quan sát x."
        }
      ],
      "partial": true,
      "answer": [
        "c",
        "d"
      ],
      "explanation": "MAP sử dụng phân bố tiên nghiệm (nên C sai) và chỉ tìm điểm cực đại hậu nghiệm chứ không ước lượng toàn bộ phân bố hậu nghiệm (nên D sai).",
      "ref": "Câu hỏi trắc nghiệm môn Nhập môn học máy và khai phá dữ liệu.pdf, tr.5"
    },
    {
      "id": "e01-q26",
      "chapter": 10,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-01",
        "probabilistic",
        "mle"
      ],
      "dedupKey": "exam:e01-q26",
      "stem": "Cực đại hóa khả năng (Maximum Likelihood Estimation) có thể được sử dụng để",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "thực hiện suy diễn hoặc phán đoán cho một ví dụ (quan sát)",
          "why": "MLE là phương pháp ước lượng tham số mô hình, không phải suy diễn trực tiếp cho một mẫu."
        },
        {
          "id": "b",
          "text": "ước lượng khả năng cực đại của một mô hình",
          "why": "Diễn đạt vòng lặp không đúng mục đích cốt lõi của MLE trong học máy."
        },
        {
          "id": "c",
          "text": "suy diễn sự chính xác của một mô hình",
          "why": "MLE không dùng để đánh giá độ chính xác mô hình."
        },
        {
          "id": "d",
          "text": "học một mô hình từ một tập huấn luyện",
          "why": "MLE ước lượng bộ tham số θ = argmax P(D | θ) để học mô hình từ dữ liệu huấn luyện."
        },
        {
          "id": "e",
          "text": "khám phá tri thức của một mô hình đã học",
          "why": "Không phải chức năng của MLE."
        }
      ],
      "answer": [
        "d"
      ],
      "explanation": "Maximum Likelihood Estimation (MLE) là nguyên lý ước lượng tham số nhằm học mô hình xác suất từ tập huấn luyện bằng cách cực đại hóa xác suất sinh ra dữ liệu P(D | θ).",
      "ref": "Câu hỏi trắc nghiệm môn Nhập môn học máy và khai phá dữ liệu.pdf, tr.5"
    },
    {
      "id": "e01-q27",
      "chapter": 4,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-01",
        "decision-tree"
      ],
      "dedupKey": "exam:e01-q27",
      "stem": "Hàm đánh giá Information Gain có xu hướng",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "đẩy các thuộc tính có độ giảm ít hơn về mức độ hỗn tạp về phía gần hơn các nút lá",
          "why": "Đúng: Các thuộc tính giảm entropy ít hơn được chọn muộn hơn, nằm gần các nút lá."
        },
        {
          "id": "b",
          "text": "đẩy các thuộc tính có độ giảm nhiều hơn về mức độ hỗn tạp về phía gần hơn nút gốc",
          "why": "Đúng: ID3 chọn thuộc tính có Information Gain (độ giảm entropy) lớn nhất ở các tầng trên gần gốc."
        },
        {
          "id": "c",
          "text": "đẩy các thuộc tính có độ giảm ít hơn về mức độ hỗn tạp về phía gần hơn nút gốc",
          "why": "Sai: Ngược với tiêu chí chọn Gain lớn nhất của ID3."
        },
        {
          "id": "d",
          "text": "đẩy các thuộc tính có độ giảm nhiều hơn về mức độ hỗn tạp về phía gần hơn các nút lá",
          "why": "Sai: Thuộc tính giảm hỗn tạp nhiều nhất được chọn sớm ở gần nút gốc."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "b"
      ],
      "explanation": "Information Gain đo độ giảm độ hỗn tạp (entropy). ID3 chọn thuộc tính có Gain cao nhất trước nên thuộc tính giảm hỗn tạp nhiều nằm gần gốc (B) và ít hơn nằm gần lá (A).",
      "ref": "Câu hỏi trắc nghiệm môn Nhập môn học máy và khai phá dữ liệu.pdf, tr.5"
    },
    {
      "id": "e01-q28",
      "chapter": 2,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-01",
        "preprocessing"
      ],
      "dedupKey": "exam:e01-q28",
      "stem": "Giảm chiều dữ liệu có thể được sử dụng như một cách tiền xử lý cho các thuật toán học máy như cây quyết định, K-means, mạng nơ-ron, v.v.?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "True",
          "why": "Giảm chiều (PCA, chọn đặc trưng…) là bước tiền xử lý phổ biến giúp giảm nhiễu, giảm chi phí tính toán và tránh lời nguyền số chiều."
        },
        {
          "id": "b",
          "text": "False",
          "why": "Sai: Giảm chiều hoàn toàn dùng được làm bước tiền xử lý cho các thuật toán trên."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Giảm chiều dữ liệu là một kỹ thuật tiền xử lý tiêu chuẩn áp dụng được trước hầu hết các thuật toán học máy (cây quyết định, K-means, SVM, mạng nơ-ron…).",
      "ref": "Câu hỏi trắc nghiệm môn Nhập môn học máy và khai phá dữ liệu.pdf, tr.5"
    },
    {
      "id": "e01-q29",
      "chapter": 6,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-01",
        "svm"
      ],
      "dedupKey": "exam:e01-q29",
      "stem": "Những phát biểu nào sau đây là đúng về bài toán đối ngẫu và SVM?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Chúng ta sử dụng nhân tử Lagrange trong vấn đề tối ưu với ràng buộc bất đẳng thức tuyến tính",
          "why": "Đúng: Bài toán gốc SVM có ràng buộc bất đẳng thức tuyến tính y_{i}(w·x_{i} + b) ≥ 1 (hoặc ≥ 1 - ξ_{i}) và chuyển sang đối ngẫu bằng nhân tử Lagrange."
        },
        {
          "id": "b",
          "text": "Khi giải quyết bài toán đối ngẫu của SVM, chúng ta chỉ cần tích vô hướng của x_{i} và x_{j} cho tất cả i, j và không cần thông tin tường minh của từng x_{i}",
          "why": "Đúng: Dạng đối ngẫu chỉ phụ thuộc vào tích vô hướng ⟨x_{i}, x_{j}⟩, tạo tiền đề cho kernel trick."
        },
        {
          "id": "c",
          "text": "Chúng ta sử dụng nhân tử Lagrange trong vấn đề tối ưu với ràng buộc bất đẳng thức bậc 2",
          "why": "Sai: Ràng buộc của SVM là bất đẳng thức tuyến tính (hàm mục tiêu mới là bậc 2)."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "b"
      ],
      "explanation": "SVM chuyển bài toán tối ưu hàm bậc 2 với ràng buộc bất đẳng thức tuyến tính sang bài toán đối ngẫu nhờ nhân tử Lagrange, trong đó dữ liệu chỉ xuất hiện qua tích vô hướng ⟨x_{i}, x_{j}⟩.",
      "ref": "Câu hỏi trắc nghiệm môn Nhập môn học máy và khai phá dữ liệu.pdf, tr.5"
    },
    {
      "id": "e01-q30",
      "chapter": 5,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-01",
        "neural-network"
      ],
      "dedupKey": "exam:e01-q30",
      "stem": "Tất cả các mạng nơ-ron tính toán các hàm phi tuyến theo bộ tham số của nó?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "True",
          "why": "Sai: Một mạng nơ-ron đơn tầng không có hàm kích hoạt phi tuyến (ví dụ linear unit y = w·x + b) là hàm tuyến tính theo tham số w, b."
        },
        {
          "id": "b",
          "text": "False",
          "why": "Đúng: Không phải mọi mạng nơ-ron đều phi tuyến theo tham số (mạng tuyến tính 1 tầng là hàm tuyến tính theo bộ trọng số)."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Phát biểu 'tất cả' là sai vì một mạng nơ-ron đơn tầng dùng hàm kích hoạt đồng nhất (tuyến tính) tính hàm tuyến tính theo bộ trọng số. (Lưu ý: chú thích trong PDF gốc nhắc ReLU là chưa chính xác vì ReLU là hàm phi tuyến; phản ví dụ đúng là nơ-ron tuyến tính.)",
      "ref": "Câu hỏi trắc nghiệm môn Nhập môn học máy và khai phá dữ liệu.pdf, tr.5"
    },
    {
      "id": "e01-q31",
      "chapter": 7,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-01",
        "evaluation",
        "cross-validation"
      ],
      "dedupKey": "exam:e01-q31",
      "stem": "Hãy chọn các phát biểu đúng về đánh giá chéo (Cross-validation):",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Đánh giá chéo có thể được dùng để đánh giá hiệu quả và lựa chọn tham số cho một mô hình học máy",
          "why": "Đúng: CV vừa ước lượng hiệu năng tổng quát hóa vừa được dùng để chọn siêu tham số/mô hình."
        },
        {
          "id": "b",
          "text": "Đánh giá chéo không tốn kém thời gian",
          "why": "Sai: K-fold CV phải huấn luyện mô hình K lần nên tốn thời gian hơn hold-out."
        },
        {
          "id": "c",
          "text": "Đánh giá chéo có thể tốn thời gian",
          "why": "Đúng: Đặc biệt khi K lớn (như LOO) hoặc mô hình nặng."
        },
        {
          "id": "d",
          "text": "Đánh giá chéo không bị ảnh hưởng xấu từ sự ngẫu nhiên, nghĩa là việc chia tập dữ liệu một cách ngẫu nhiên không làm ảnh hưởng nhiều đến kết quả đánh giá",
          "why": "Đúng theo slide IT3190: nhờ lấy trung bình trên K fold (mỗi mẫu đều được kiểm thử 1 lần), kết quả đánh giá ổn định hơn nhiều so với hold-out đơn lẻ."
        },
        {
          "id": "e",
          "text": "Đánh giá chéo (Cross validation) chỉ được sử dụng để đánh giá hiệu quả của một mô hình học máy",
          "why": "Sai: CV còn dùng để lựa chọn mô hình và tinh chỉnh siêu tham số."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "c",
        "d"
      ],
      "explanation": "Cross-validation được dùng cho cả đánh giá hiệu quả và chọn (siêu) tham số (A), có thể tốn thời gian do huấn luyện lặp K lần (C), nhưng giảm mạnh ảnh hưởng ngẫu nhiên của một lần chia dữ liệu (D).",
      "ref": "Câu hỏi trắc nghiệm môn Nhập môn học máy và khai phá dữ liệu.pdf, tr.5"
    },
    {
      "id": "e01-q32",
      "chapter": 7,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-01",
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
          "why": "Phải xây dựng hàng trăm cây quyết định trên tập dữ liệu lớn."
        },
        {
          "id": "b",
          "text": "K-NN",
          "why": "K-NN là học lười (lazy learning): pha huấn luyện chỉ lưu lại tập dữ liệu nên gần như không tốn thời gian huấn luyện."
        },
        {
          "id": "c",
          "text": "Linear SVM",
          "why": "Phải giải bài toán tối ưu trên toàn bộ tập huấn luyện."
        },
        {
          "id": "d",
          "text": "Neural nets",
          "why": "Phải lặp nhiều epoch lan truyền ngược trên tập dữ liệu lớn."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "K-NN là thuật toán học lười (instance-based / lazy learning): không xây mô hình ở pha train (chỉ lưu dữ liệu) nên thời gian huấn luyện nhỏ nhất, đổi lại tốn thời gian ở pha dự đoán.",
      "ref": "Câu hỏi trắc nghiệm môn Nhập môn học máy và khai phá dữ liệu.pdf, tr.6"
    },
    {
      "id": "e01-q33",
      "chapter": 12,
      "type": "multi",
      "level": 1,
      "tags": [
        "exam-01",
        "apriori",
        "association-rules"
      ],
      "dedupKey": "exam:e01-q33",
      "stem": "Thuật toán Apriori làm những gì?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Sinh ra những luật có confidence lớn hơn (hoặc bằng) ngưỡng minconf",
          "why": "Đúng: Từ các tập mục phổ biến, bước sinh luật giữ lại các luật đạt confidence ≥ minconf."
        },
        {
          "id": "b",
          "text": "Sinh ra những luật có confidence nhỏ hơn ngưỡng minconf",
          "why": "Sai: Các luật có confidence < minconf bị loại bỏ."
        },
        {
          "id": "c",
          "text": "Cắt đi những tập mục/luật có support lớn hơn ngưỡng minsup",
          "why": "Sai: Support ≥ minsup là tập phổ biến cần giữ lại."
        },
        {
          "id": "d",
          "text": "Cắt đi những tập mục/luật có support nhỏ hơn ngưỡng minsup",
          "why": "Đúng: Nguyên lý Apriori loại bỏ mọi ứng viên có support < minsup (và mọi tập cha của nó)."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "d"
      ],
      "explanation": "Khai phá luật kết hợp với Apriori gồm hai pha: (1) cắt tỉa các tập mục có support < minsup để tìm tập phổ biến, và (2) sinh các luật có confidence ≥ minconf.",
      "ref": "Câu hỏi trắc nghiệm môn Nhập môn học máy và khai phá dữ liệu.pdf, tr.6"
    },
    {
      "id": "e01-q34",
      "chapter": 12,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-01",
        "apriori"
      ],
      "dedupKey": "exam:e01-q34",
      "stem": "Giả sử rằng chúng ta có một cơ sở dữ liệu trong đó mỗi giao dịch chứa cả tên và giá của từng item. Thông tin về giá có ảnh hưởng đến chất lượng của thuật toán Apriori không?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "True",
          "why": "Sai: Thuật toán Apriori chuẩn chỉ làm việc trên giao dịch nhị phân (item có xuất hiện hay không), không sử dụng thông tin giá."
        },
        {
          "id": "b",
          "text": "False",
          "why": "Đúng: Apriori chuẩn chỉ tính support và confidence dựa trên sự xuất hiện của item, không dùng giá tiền."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Apriori chuẩn chỉ xét tập hợp các tên item xuất hiện trong mỗi giao dịch để tính support/confidence; thông tin định lượng như giá bán không ảnh hưởng tới kết quả của Apriori chuẩn.",
      "ref": "Câu hỏi trắc nghiệm môn Nhập môn học máy và khai phá dữ liệu.pdf, tr.6"
    },
    {
      "id": "e01-q35",
      "chapter": 5,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-01",
        "neural-network"
      ],
      "dedupKey": "exam:e01-q35",
      "stem": "Một mạng nơ-ron nhân tạo có thể được coi là một hàm phi tuyến. Hàm phi tuyến đó theo gì?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Cả tín hiệu đầu vào và bộ trọng số",
          "why": "Đúng: Với các hàm kích hoạt phi tuyến lồng nhau qua nhiều tầng, đầu ra là hàm phi tuyến theo cả đầu vào x lẫn bộ trọng số w."
        },
        {
          "id": "b",
          "text": "Bộ trọng số",
          "why": "Thiếu: đầu ra cũng là hàm phi tuyến theo tín hiệu đầu vào x."
        },
        {
          "id": "c",
          "text": "Tín hiệu đầu vào x",
          "why": "Thiếu: đầu ra cũng là hàm phi tuyến theo bộ trọng số w."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Do có hàm kích hoạt phi tuyến ở các tầng ẩn/đầu ra và phép hợp nhiều tầng, mạng nơ-ron là hàm phi tuyến theo cả vector đầu vào lẫn các trọng số.",
      "ref": "Câu hỏi trắc nghiệm môn Nhập môn học máy và khai phá dữ liệu.pdf, tr.6"
    },
    {
      "id": "e01-q36",
      "chapter": 1,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-01",
        "intro"
      ],
      "dedupKey": "exam:e01-q03",
      "stem": "Học máy (Machine Learning) cung cấp các phương pháp để phân tích dữ liệu, tạo các phán đoán cho các quan sát trong tương lai",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Đúng",
          "why": "Đúng: Học máy xây dựng mô hình từ dữ liệu để dự đoán cho các quan sát trong tương lai."
        },
        {
          "id": "b",
          "text": "Sai, nó cung cấp các phương pháp tăng tốc tính toán của máy tính",
          "why": "Sai mục đích của học máy."
        },
        {
          "id": "c",
          "text": "Đúng, nó còn cung cấp các phương pháp tăng tốc tính toán của máy tính",
          "why": "Vế sau sai."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Câu này lặp lại Câu 3 trong tài liệu gốc: Học máy tập trung vào việc học từ dữ liệu để đưa ra phán đoán cho quan sát mới, không cung cấp phương pháp tăng tốc tính toán phần cứng.",
      "ref": "Câu hỏi trắc nghiệm môn Nhập môn học máy và khai phá dữ liệu.pdf, tr.6"
    },
    {
      "id": "e01-q37",
      "chapter": 2,
      "type": "multi",
      "level": 1,
      "tags": [
        "exam-01",
        "preprocessing"
      ],
      "dedupKey": "exam:e01-q37",
      "stem": "Which of the following is a solution to cleaning noise data?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Binning",
          "why": "Đúng: Binning (chia giỏ rồi làm mịn bằng trung bình/trung vị/biên giỏ) là kỹ thuật chuẩn để làm sạch dữ liệu nhiễu."
        },
        {
          "id": "b",
          "text": "Outlier detection",
          "why": "Đúng: Phát hiện ngoại lai (bằng phân cụm hoặc kiểm tra kết hợp) giúp phát hiện và xử lý điểm nhiễu."
        },
        {
          "id": "c",
          "text": "Normalization",
          "why": "Normalization là biến đổi dữ liệu (data transformation) đưa về cùng thang đo, không phải làm sạch nhiễu."
        },
        {
          "id": "d",
          "text": "Aggregation",
          "why": "Aggregation là tổng hợp/giảm dữ liệu, không phải kỹ thuật chính để làm sạch nhiễu."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "b"
      ],
      "explanation": "Trong bước làm sạch dữ liệu nhiễu (Bài 2 – Tiền xử lý dữ liệu), các giải pháp chính gồm Binning (làm mịn theo giỏ), Regression và Clustering/Outlier detection.",
      "ref": "Câu hỏi trắc nghiệm môn Nhập môn học máy và khai phá dữ liệu.pdf, tr.6"
    },
    {
      "id": "e01-q38",
      "chapter": 2,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-01",
        "preprocessing"
      ],
      "dedupKey": "exam:e01-q38",
      "stem": "Chuẩn hóa (Normalization) là quá trình",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "thay thế các giá trị bị thiếu",
          "why": "Đây là imputation (xử lý dữ liệu thiếu), không phải chuẩn hóa."
        },
        {
          "id": "b",
          "text": "loại bỏ các ngoại lệ",
          "why": "Đây là outlier removal, không phải chuẩn hóa."
        },
        {
          "id": "c",
          "text": "chuyển đổi dữ liệu từ không gian vectơ này sang không gian vectơ khác",
          "why": "Đây là phép chiếu/biến đổi không gian (như PCA hay kernel feature map)."
        },
        {
          "id": "d",
          "text": "chuyển đổi dữ liệu để nằm trong một phạm vi chung",
          "why": "Chuẩn hóa (vd min-max, z-score) co giãn các thuộc tính về cùng thang đo/phạm vi chung như [0, 1] hoặc [-1, 1]."
        }
      ],
      "answer": [
        "d"
      ],
      "explanation": "Chuẩn hóa đưa giá trị các thuộc tính có đơn vị/độ lớn khác nhau về cùng một phạm vi chung (ví dụ [0, 1]) để các thuật toán nhạy với khoảng cách hoạt động công bằng.",
      "ref": "Câu hỏi trắc nghiệm môn Nhập môn học máy và khai phá dữ liệu.pdf, tr.6"
    },
    {
      "id": "e01-q39",
      "chapter": 7,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-01",
        "evaluation"
      ],
      "dedupKey": "exam:e01-q39",
      "stem": "Phát biểu nào sau đây là sai?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Đánh giá mô hình và lựa chọn mô hình trong học máy là độc lập",
          "why": "Phát biểu SAI (chọn): Đánh giá mô hình (model evaluation) và lựa chọn mô hình (model selection) gắn kết chặt chẽ và thường lồng nhau (như nested CV)."
        },
        {
          "id": "b",
          "text": "Lựa chọn mô hình là điều bắt buộc khi so sánh các mô hình/phương pháp học máy khác nhau",
          "why": "Phát biểu đúng: Muốn so sánh công bằng các họ mô hình phải chọn cấu hình/siêu tham số tốt nhất cho từng họ."
        },
        {
          "id": "c",
          "text": "Đánh giá mô hình thường yêu cầu lựa chọn mô hình như một bước nội bộ",
          "why": "Phát biểu đúng: Trong thực hành (vd nested cross-validation), bước chọn mô hình nằm bên trong vòng đánh giá."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Đánh giá mô hình và lựa chọn mô hình không độc lập với nhau; lựa chọn siêu tham số/mô hình là một bước nội bộ khi đánh giá và so sánh các phương pháp học máy.",
      "ref": "Câu hỏi trắc nghiệm môn Nhập môn học máy và khai phá dữ liệu.pdf, tr.6"
    },
    {
      "id": "e01-q40",
      "chapter": 7,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-01",
        "knn"
      ],
      "dedupKey": "exam:e01-q40",
      "stem": "Which of the following distance measure do we use in case of categorical variables in k-NN?",
      "ext": true,
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Hamming Distance",
          "why": "Đúng: Khoảng cách Hamming đếm số vị trí thuộc tính khác nhau giữa hai mẫu định danh (categorical)."
        },
        {
          "id": "b",
          "text": "Euclidean Distance",
          "why": "Dùng cho biến số liên tục, không phù hợp trực tiếp cho biến định danh."
        },
        {
          "id": "c",
          "text": "Manhattan Distance",
          "why": "Dùng cho biến số (khoảng cách L1), không dùng trực tiếp cho biến định danh."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Với thuộc tính kiểu định danh (categorical), khoảng cách Hamming (bằng 0 nếu giống nhau, 1 nếu khác nhau trên từng thuộc tính) là độ đo phù hợp.",
      "ref": "Câu hỏi trắc nghiệm môn Nhập môn học máy và khai phá dữ liệu.pdf, tr.7"
    },
    {
      "id": "e01-q41",
      "chapter": 7,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-01",
        "knn",
        "bias-variance"
      ],
      "dedupKey": "exam:e01-q41",
      "stem": "Which of the following will be true about k in k-NN?",
      "ext": true,
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "When you increase k, the bias will increase",
          "why": "Đúng: Tăng k làm biên quyết định mượt/đơn giản hơn nên bias tăng (và variance giảm)."
        },
        {
          "id": "b",
          "text": "When you decrease k, the bias will increase",
          "why": "Sai: Giảm k làm mô hình linh hoạt hơn nên bias giảm."
        },
        {
          "id": "c",
          "text": "When you increase k, the variance will increase",
          "why": "Sai: Tăng k lấy trung bình nhiều láng giềng hơn nên variance giảm."
        },
        {
          "id": "d",
          "text": "When you decrease k, the variance will increase",
          "why": "Đúng: Giảm k (vd k = 1) làm mô hình rất nhạy với từng điểm nhiễu nên variance tăng mạnh."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "d"
      ],
      "explanation": "Trong k-NN: tăng k → bias tăng, variance giảm (xu hướng underfitting); giảm k → bias giảm, variance tăng (xu hướng overfitting).",
      "ref": "Câu hỏi trắc nghiệm môn Nhập môn học máy và khai phá dữ liệu.pdf, tr.7"
    },
    {
      "id": "e01-q42",
      "chapter": 7,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-01",
        "knn"
      ],
      "dedupKey": "exam:e01-q42",
      "stem": "What would be the relation between the time taken by 1-NN, 2-NN, 3-NN?",
      "ext": true,
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "1-NN > 2-NN > 3-NN",
          "why": "Sai: Thời gian tính khoảng cách tới toàn bộ tập huấn luyện là như nhau."
        },
        {
          "id": "b",
          "text": "1-NN < 2-NN < 3-NN",
          "why": "Chênh lệch chọn 1, 2 hay 3 phần tử nhỏ nhất không đáng kể so với chi phí tính N khoảng cách."
        },
        {
          "id": "c",
          "text": "1-NN ~ 2-NN ~ 3-NN",
          "why": "Đúng: Phần tốn thời gian nhất là tính khoảng cách từ điểm cần dự đoán tới toàn bộ N điểm huấn luyện (O(Nd)), nên 1-NN, 2-NN, 3-NN mất thời gian xấp xỉ nhau."
        },
        {
          "id": "d",
          "text": "None of these",
          "why": "Sai vì đáp án C đúng."
        }
      ],
      "answer": [
        "c"
      ],
      "explanation": "Chi phí dự đoán của k-NN chủ yếu nằm ở việc tính khoảng cách tới tất cả N điểm huấn luyện, nên khi k nhỏ (1, 2, 3) thời gian chạy xấp xỉ bằng nhau.",
      "ref": "Câu hỏi trắc nghiệm môn Nhập môn học máy và khai phá dữ liệu.pdf, tr.7"
    },
    {
      "id": "e01-q43",
      "chapter": 7,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-01",
        "knn"
      ],
      "dedupKey": "exam:e01-q43",
      "stem": "Sau đây là hai phát biểu được đưa ra cho thuật toán k-NN, những phát biểu nào là đúng?\n1. Chúng ta có thể chọn giá trị tối ưu của k với sự trợ giúp của xác nhận chéo (cross-validation)\n2. Khoảng cách Euclid coi mỗi đặc điểm đều quan trọng như nhau",
      "ext": true,
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "1",
          "why": "Thiếu phát biểu 2 cũng đúng."
        },
        {
          "id": "b",
          "text": "2",
          "why": "Thiếu phát biểu 1 cũng đúng."
        },
        {
          "id": "c",
          "text": "1 và 2",
          "why": "Cả hai phát biểu đều đúng: k là siêu tham số chọn qua cross-validation, và khoảng cách Euclid không gán trọng số riêng nên coi mọi chiều có tầm quan trọng như nhau (vì thế cần chuẩn hóa)."
        },
        {
          "id": "d",
          "text": "Không có cái nào trong số này",
          "why": "Sai vì cả 1 và 2 đều đúng."
        }
      ],
      "answer": [
        "c"
      ],
      "explanation": "(1) Đúng vì k là siêu tham số thường được chọn bằng cross-validation. (2) Đúng vì khoảng cách Euclid tính tổng bình phương hiệu trên từng chiều với trọng số đều bằng 1.",
      "ref": "Câu hỏi trắc nghiệm môn Nhập môn học máy và khai phá dữ liệu.pdf, tr.7"
    },
    {
      "id": "e01-q44",
      "chapter": 5,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-01",
        "neural-network"
      ],
      "dedupKey": "exam:e01-q44",
      "stem": "Điều nào sau đây đúng với mạng nơ-ron (neural networks)?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Tối ưu hóa hàm mục tiêu tuyến tính",
          "why": "Sai: Hàm mục tiêu của mạng nơ-ron nhiều tầng là phi tuyến và không lồi theo trọng số."
        },
        {
          "id": "b",
          "text": "Chỉ có thể được huấn luyện với giảm độ dốc ngẫu nhiên (SGD)",
          "why": "Sai: Có thể dùng Batch GD, Mini-batch GD, Momentum, Adam, RMSProp, L-BFGS…"
        },
        {
          "id": "c",
          "text": "Có thể sử dụng kết hợp nhiều hàm kích hoạt khác nhau",
          "why": "Đúng: Ví dụ dùng ReLU ở các tầng ẩn và Sigmoid/Softmax ở tầng đầu ra."
        },
        {
          "id": "d",
          "text": "Có thể hoạt động tốt ngay cả khi số lượng tham số/trọng số lớn hơn nhiều so với số lượng điểm dữ liệu",
          "why": "Đúng: Các mạng học sâu hiện đại (overparameterized) kết hợp điều chuẩn/SGD vẫn tổng quát hóa rất tốt."
        }
      ],
      "partial": true,
      "answer": [
        "c",
        "d"
      ],
      "explanation": "Mạng nơ-ron có thể kết hợp nhiều hàm kích hoạt khác nhau ở các tầng (C) và trong thực tế vẫn tổng quát hóa tốt ngay cả khi số tham số lớn hơn số mẫu huấn luyện (D).",
      "ref": "Câu hỏi trắc nghiệm môn Nhập môn học máy và khai phá dữ liệu.pdf, tr.7"
    },
    {
      "id": "e01-q45",
      "chapter": 5,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-01",
        "neural-network"
      ],
      "dedupKey": "exam:e01-q45",
      "stem": "Khi huấn luyện mạng nơ-ron, chúng ta đang cố gắng tìm kiếm...",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Một hàm trong họ hàm, ánh xạ từ một ví dụ đến đầu ra",
          "why": "Đúng: Mỗi bộ trọng số xác định một hàm trong họ hàm do kiến trúc mạng định nghĩa."
        },
        {
          "id": "b",
          "text": "Bộ trọng số tốt nhất từ không gian trọng số",
          "why": "Đúng: Quá trình huấn luyện (backpropagation + gradient descent) tối ưu bộ trọng số trên không gian trọng số."
        },
        {
          "id": "c",
          "text": "(Các) siêu tham số mang lại hiệu suất tốt nhất",
          "why": "Siêu tham số được chọn ở bước lựa chọn mô hình (validation), không phải thứ trực tiếp tìm trong pha huấn luyện mạng."
        },
        {
          "id": "d",
          "text": "Ước tính lỗi kiểm tra",
          "why": "Ước tính lỗi kiểm tra thuộc bước đánh giá mô hình, không phải mục tiêu pha huấn luyện."
        },
        {
          "id": "e",
          "text": "Cấu hình kiến trúc mạng",
          "why": "Kiến trúc mạng là siêu tham số được chọn trước khi huấn luyện trọng số."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "b"
      ],
      "explanation": "Khi cố định kiến trúc và siêu tham số, việc huấn luyện mạng nơ-ron là tìm bộ trọng số tối ưu trong không gian trọng số (B), tương đương chọn ra hàm tốt nhất trong họ hàm của mạng (A).",
      "ref": "Câu hỏi trắc nghiệm môn Nhập môn học máy và khai phá dữ liệu.pdf, tr.7"
    },
    {
      "id": "e01-q46",
      "chapter": 4,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-01",
        "random-forest"
      ],
      "dedupKey": "exam:e01-q46",
      "stem": "Trong Rừng ngẫu nhiên (Random Forest), bạn có thể tạo hàng trăm cây (giả sử T_{1}, T_{2}, ..., T_{n}) và sau đó tổng hợp kết quả của những cây này. Điều nào sau đây đúng về cây riêng lẻ (T_{k}) trong Rừng ngẫu nhiên?\n1. Cây riêng lẻ được xây dựng trên một tập hợp con của các tính năng\n2. Cây riêng lẻ được xây dựng trên tất cả các tính năng\n3. Cây riêng lẻ được xây dựng trên một tập hợp con các quan sát\n4. Cây riêng lẻ được xây dựng trên tập hợp đầy đủ các quan sát",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "1 và 3",
          "why": "Đúng: Random Forest kết hợp bagging (lấy mẫu bootstrap các quan sát — ý 3) và chọn ngẫu nhiên tập con đặc trưng tại mỗi nút tách (ý 1)."
        },
        {
          "id": "b",
          "text": "1 và 4",
          "why": "Sai vì mỗi cây dùng tập bootstrap, không dùng nguyên vẹn toàn bộ tập quan sát."
        },
        {
          "id": "c",
          "text": "2 và 3",
          "why": "Đây là Bagging thuần túy, chưa phải Random Forest."
        },
        {
          "id": "d",
          "text": "2 và 4",
          "why": "Nếu dùng tất cả đặc trưng và tất cả quan sát thì mọi cây sẽ giống hệt nhau."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Random Forest tạo sự đa dạng giữa các cây bằng hai nguồn ngẫu nhiên: (1) chọn ngẫu nhiên tập con đặc trưng khi tách nút và (3) lấy mẫu bootstrap từ tập quan sát.",
      "ref": "Câu hỏi trắc nghiệm môn Nhập môn học máy và khai phá dữ liệu.pdf, tr.7-8"
    },
    {
      "id": "e01-q47",
      "chapter": 4,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-01",
        "decision-tree"
      ],
      "dedupKey": "exam:e01-q47",
      "stem": "In which of the following scenario is Gain Ratio preferred over Information Gain?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "When a categorical variable has a very large number of categories",
          "why": "Đúng: Information Gain thiên vị thuộc tính có nhiều giá trị phân biệt; Gain Ratio chuẩn hóa bằng SplitInformation để khắc phục."
        },
        {
          "id": "b",
          "text": "When a categorical variable has a very small number of categories",
          "why": "Thuộc tính ít giá trị không gây thiên lệch mạnh cho Information Gain."
        },
        {
          "id": "c",
          "text": "Number of categories is not the reason",
          "why": "Sai: Số lượng giá trị phân biệt chính là lý do ra đời của Gain Ratio."
        },
        {
          "id": "d",
          "text": "None of these",
          "why": "Sai vì A đúng."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Gain Ratio được ưa dùng hơn Information Gain khi thuộc tính định danh có rất nhiều giá trị phân biệt, giúp tránh chọn nhầm thuộc tính chia vụn dữ liệu (như mã ID).",
      "ref": "Câu hỏi trắc nghiệm môn Nhập môn học máy và khai phá dữ liệu.pdf, tr.8"
    },
    {
      "id": "e01-q48",
      "chapter": 7,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-01",
        "evaluation"
      ],
      "dedupKey": "exam:e01-q48",
      "stem": "Which evaluation metric is commonly used for binary classification problems and measures the proportion of true positive predictions among all positive examples?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Precision",
          "why": "Precision = TP / (TP + FP) là tỉ lệ dự đoán dương đúng trong số các mẫu được dự đoán dương."
        },
        {
          "id": "b",
          "text": "Recall",
          "why": "Đúng: Recall = TP / (TP + FN) đo tỉ lệ mẫu dương được dự đoán đúng trên tổng số mẫu dương thực tế."
        },
        {
          "id": "c",
          "text": "F1-score",
          "why": "F1-score là trung bình điều hòa của Precision và Recall."
        },
        {
          "id": "d",
          "text": "Accuracy",
          "why": "Accuracy = (TP + TN) / N đo tỉ lệ dự đoán đúng trên toàn bộ tập dữ liệu."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Recall (độ phủ / sensitivity) = TP / (TP + FN) là tỉ lệ các ví dụ dương thực sự được mô hình phát hiện đúng.",
      "ref": "Câu hỏi trắc nghiệm môn Nhập môn học máy và khai phá dữ liệu.pdf, tr.8"
    }
  ]
});
