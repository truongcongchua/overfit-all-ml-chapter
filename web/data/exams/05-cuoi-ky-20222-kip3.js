/* Sinh tự động từ quiz-json/05-cuoi-ky-20222-kip3.json bằng web/tools/build-exams.js, không sửa tay. */
DATA.addExam({
  "id": "exam-05",
  "title": "Đề thi cuối kỳ 2022-2 Kíp thi 3 – Nhập môn học máy và khai phá dữ liệu (26/35 câu đầy đủ)",
  "sourceFile": "ml.pdf",
  "description": "Nguồn: ml.pdf. Đề gốc có 35 câu (bảng số 1..35 ở trang 1), nhưng 9 câu bị thanh tiêu đề cố định che mất đề hoặc phương án khi in PDF từ trình duyệt nên không thể xuất đầy đủ: Câu 5 (tr.2-3, Random Forest), Câu 9 (tr.3-4, K-means), Câu 12 (tr.5, ARM), Câu 15 (tr.5-6, cleaning), Câu 19 (tr.7, Neural Networks), Câu 22 (tr.7-8, Introduction), Câu 25 (tr.8-9, Random Forest), Câu 28 (tr.9-10, Missing value), Câu 35 (tr.12, Backpropagation). File này gồm toàn bộ 26 câu đầy đủ đề và phương án.",
  "questions": [
    {
      "id": "e05-q01",
      "chapter": 4,
      "type": "multi",
      "level": 1,
      "tags": [
        "exam-05",
        "decision-tree",
        "id3",
        "random-forest"
      ],
      "dedupKey": "exam:e05-q01",
      "stem": "Khẳng định nào là ĐÚNG về việc lựa chọn các thuộc tính đối với tách dữ liệu trong khi phát triển cây?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Trong phương pháp ID3, thuộc tính với information gain cao nhất sẽ được chọn.",
          "why": "Đúng: ID3 là thuật toán tham lam xác định, tại mỗi nút luôn chọn thuộc tính có Information Gain lớn nhất để phân tách."
        },
        {
          "id": "b",
          "text": "Trong phương pháp ID3, thuộc tính với information gain cao hơn sẽ được chọn với xác suất cao hơn.",
          "why": "Sai: ID3 không chọn thuộc tính theo xác suất mà chọn tất định thuộc tính có Information Gain cao nhất."
        },
        {
          "id": "c",
          "text": "Trong phương pháp Random Forest, thuộc tính với information gain cao hơn sẽ được chọn với xác suất cao hơn.",
          "why": "Sai: Random Forest chọn ngẫu nhiên một tập con các thuộc tính (feature subsampling) rồi chọn thuộc tính tốt nhất trong tập con đó, không chọn theo xác suất tỷ lệ với Information Gain."
        },
        {
          "id": "d",
          "text": "Trong phương pháp Random Forest, thuộc tính sẽ được chọn một cách ngẫu nhiên.",
          "why": "Sai: Random Forest chỉ lấy mẫu ngẫu nhiên một tập con thuộc tính ứng viên tại mỗi nút, sau đó vẫn chọn thuộc tính tối ưu (theo Gini/Entropy) trong tập con đó chứ không chọn bừa một thuộc tính."
        }
      ],
      "partial": true,
      "answer": [
        "a"
      ],
      "explanation": "Thuật toán ID3 luôn chọn thuộc tính đạt Information Gain lớn nhất tại mỗi nút phân tách. Ngược lại, Random Forest chọn ngẫu nhiên một tập con các thuộc tính rồi chọn thuộc tính tách tốt nhất trong tập con đó (không chọn theo xác suất tỷ lệ IG và cũng không chọn hoàn toàn ngẫu nhiên một thuộc tính).",
      "ref": "ml.pdf, tr.1"
    },
    {
      "id": "e05-q02",
      "chapter": 1,
      "type": "multi",
      "level": 1,
      "tags": [
        "exam-05",
        "intro",
        "no-free-lunch"
      ],
      "dedupKey": "exam:e05-q02",
      "stem": "Định lý No-free-lunch đang nói về gì?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Nếu một giải thuật mà làm việc tốt với một tập bài toán nào đó thì nó sẽ làm việc tồi hơn với một tập các bài toán khác",
          "why": "Đúng: Theo định lý No-Free-Lunch (NFL), tính trung bình trên mọi bài toán có thể thì hiệu năng các giải thuật như nhau, nên làm tốt hơn ở lớp bài toán này đồng nghĩa làm kém hơn ở lớp bài toán khác."
        },
        {
          "id": "b",
          "text": "Một giải thuật có thể đánh bại một giải thuật khác trên tất cả các miền bài toán",
          "why": "Sai: Đây là phát biểu trái ngược trực tiếp với định lý No-Free-Lunch."
        },
        {
          "id": "c",
          "text": "Một giải thuật có thể đánh bại một giải thuật khác trên vài miền bài toán",
          "why": "Không phải nội dung cốt lõi của định lý NFL: NFL nhấn mạnh không có thuật toán nào vượt trội trên mọi miền và phải đánh đổi hiệu năng giữa các tập bài toán."
        },
        {
          "id": "d",
          "text": "Không có giải thuật có thể đánh bại một giải thuật khác trên tất cả các miền bài toán",
          "why": "Đúng: Đây là phát biểu chuẩn của định lý No-Free-Lunch — không tồn tại thuật toán học máy nào tốt nhất cho mọi bài toán."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "d"
      ],
      "explanation": "Định lý No-Free-Lunch khẳng định không có thuật toán nào vượt trội hơn các thuật toán khác trên tất cả các miền bài toán (d); hiệu năng tốt hơn trên một tập bài toán nhất định luôn phải đánh đổi bằng hiệu năng kém hơn trên một tập bài toán khác (a).",
      "ref": "ml.pdf, tr.1"
    },
    {
      "id": "e05-q03",
      "chapter": 12,
      "type": "single",
      "level": 3,
      "tags": [
        "exam-05",
        "association-rules",
        "apriori"
      ],
      "dedupKey": "exam:e05-q03",
      "stem": "Cho bảng tần suất (support count) của các tập mục 2-itemset như sau:\n```\n2-itemset | Support count\n----------|--------------\n{i1, i2}  | 6\n{i1, i3}  | 7\n{i1, i4}  | 4\n{i2, i3}  | 6\n{i2, i4}  | 9\n{i3, i4}  | 6\n```\nNếu ngưỡng của support count là 6, theo thuật toán Apriori, tập mục 3-itemset nào sau đây **không** phải là tập mục thường xuyên?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "{i1, i2, i3}",
          "why": "Tất cả các tập con 2-itemset của {i1, i2, i3} là {i1, i2} (6), {i1, i3} (7), {i2, i3} (6) đều >= 6 nên có thể là tập mục thường xuyên."
        },
        {
          "id": "b",
          "text": "{i2, i3, i4}",
          "why": "Tất cả các tập con 2-itemset của {i2, i3, i4} là {i2, i3} (6), {i2, i4} (9), {i3, i4} (6) đều >= 6 nên có thể là tập mục thường xuyên."
        },
        {
          "id": "c",
          "text": "tất cả các tập mục kích thước 3 (3-itemsets)",
          "why": "Sai: {i1, i2, i3} và {i2, i3, i4} vẫn thỏa mãn điều kiện cần của Apriori để trở thành ứng viên thường xuyên."
        },
        {
          "id": "d",
          "text": "{i1, i2, i4}",
          "why": "Đúng: {i1, i2, i4} chứa tập con {i1, i4} có support count = 4 < 6. Theo tính chất Apriori (phản đơn điệu), support({i1, i2, i4}) <= support({i1, i4}) = 4 < 6 nên chắc chắn không thường xuyên."
        }
      ],
      "answer": [
        "d"
      ],
      "explanation": "Với ngưỡng support count = 6, tập con {i1, i4} có support count = 4 < 6 (không thường xuyên). Theo nguyên lý Apriori, mọi tập cha chứa {i1, i4} đều có support count <= 4 < 6. Do đó {i1, i2, i4} chắc chắn không phải là tập mục thường xuyên.",
      "ref": "ml.pdf, tr.1-2"
    },
    {
      "id": "e05-q04",
      "chapter": 6,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-05",
        "svm",
        "overfitting"
      ],
      "dedupKey": "exam:e05-q04",
      "stem": "Bạn đang huấn luyện một \"soft-margin SVM\" cho phân loại nhị phân và thấy rằng độ chính xác huấn luyện của mô hình của bạn rất cao, trong khi độ chính xác xác thực rất thấp. Điều nào sau đây có khả năng cải thiện hiệu suất của mô hình trên dữ liệu xác thực (validation data)?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Huấn luyện mô hình của bạn trên nhiều dữ liệu hơn",
          "why": "Đúng: Mô hình đang bị quá khớp (overfitting); tăng kích thước dữ liệu huấn luyện giúp giảm phương sai và cải thiện khả năng tổng quát hóa."
        },
        {
          "id": "b",
          "text": "Giảm siêu tham số C",
          "why": "Đúng: Trong soft-margin SVM, giảm C làm giảm phạt lên biến bù ξᵢ, giúp lề rộng hơn (tăng điều chuẩn), từ đó giảm overfitting."
        },
        {
          "id": "c",
          "text": "Tăng siêu tham số C",
          "why": "Sai: Tăng C phạt nặng hơn các điểm vi phạm lề, làm lề hẹp hơn và khiến overfitting nặng hơn."
        },
        {
          "id": "d",
          "text": "Thêm đặc trưng bậc hai cho mỗi mẫu dữ liệu",
          "why": "Sai: Thêm đặc trưng bậc hai làm tăng độ phức tạp mô hình, càng dễ gây overfitting hơn."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "b"
      ],
      "explanation": "Độ chính xác huấn luyện rất cao nhưng độ chính xác xác thực rất thấp là dấu hiệu điển hình của quá khớp (overfitting). Để khắc phục trong soft-margin SVM, ta có thể bổ sung thêm dữ liệu huấn luyện (a) hoặc giảm siêu tham số C để tăng mức điều chuẩn và mở rộng lề (b).",
      "ref": "ml.pdf, tr.2"
    },
    {
      "id": "e05-q05",
      "chapter": 7,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-05",
        "evaluation"
      ],
      "dedupKey": "exam:e05-q05",
      "stem": "Độ chính xác phân loại (Classification accuracy) là",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Độ đo để đo đạc chất lượng của một mô hình phân loại",
          "why": "Đúng: Classification accuracy (tỷ lệ dự đoán đúng trên tổng số mẫu) là độ đo đánh giá chất lượng mô hình phân loại nói chung (trên tập kiểm thử, xác thực hoặc huấn luyện)."
        },
        {
          "id": "b",
          "text": "Một nhiệm vụ gán nhãn lớp cho một tập dữ liệu",
          "why": "Sai: Đó là định nghĩa của bài toán phân loại (classification), không phải độ đo accuracy."
        },
        {
          "id": "c",
          "text": "Một phép chia nhỏ một tập dữ liệu vào một tập các lớp",
          "why": "Sai: Đây là mô tả quá trình phân hoạch/phân loại, không phải độ đo chất lượng."
        },
        {
          "id": "d",
          "text": "Độ đo để đo đạc chất lượng của một mô hình phân loại đối với tập huấn luyện",
          "why": "Sai: Quá hẹp — accuracy không chỉ đo trên tập huấn luyện mà chủ yếu dùng để đánh giá trên tập xác thực/kiểm thử."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Độ chính xác phân loại (Classification accuracy) là độ đo dùng để đánh giá chất lượng của một mô hình phân loại nói chung (tỷ lệ mẫu được dự đoán đúng nhãn), không bị giới hạn riêng cho tập huấn luyện.",
      "ref": "ml.pdf, tr.3"
    },
    {
      "id": "e05-q06",
      "chapter": 3,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-05",
        "linear-regression"
      ],
      "dedupKey": "exam:e05-q06",
      "stem": "Mô tả nào dưới đây phù hợp nhất về hồi quy tuyến tính?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Một thuật toán phân loại",
          "why": "Sai: Hồi quy tuyến tính dùng cho bài toán hồi quy (đầu ra liên tục), không phải phân loại."
        },
        {
          "id": "b",
          "text": "Một kỹ thuật học không giám sát",
          "why": "Sai: Hồi quy tuyến tính là kỹ thuật học có giám sát (cần nhãn giá trị thực y)."
        },
        {
          "id": "c",
          "text": "Một bài toán tuyến tính",
          "why": "Không đầy đủ/chưa mô tả bản chất đầu ra dự đoán của hồi quy tuyến tính."
        },
        {
          "id": "d",
          "text": "Có thể phán đoán các giá trị số thực",
          "why": "Đúng: Bản chất của hồi quy tuyến tính là mô hình học có giám sát dự đoán các giá trị đầu ra liên tục (số thực)."
        }
      ],
      "answer": [
        "d"
      ],
      "explanation": "Hồi quy tuyến tính (Linear Regression) là mô hình học có giám sát nhằm học mối quan hệ tuyến tính giữa đặc trưng đầu vào và biến mục tiêu để dự đoán các giá trị số thực liên tục.",
      "ref": "ml.pdf, tr.3"
    },
    {
      "id": "e05-q07",
      "chapter": 12,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-05",
        "association-rules"
      ],
      "dedupKey": "exam:e05-q07",
      "stem": "Đếm tần suất của một tập mục (itemset) luôn là đắt.",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Không luôn luôn. Nó là một bước dễ đối với các tập giao dịch nhỏ.",
          "why": "Đúng: Đếm tần suất chỉ tốn kém khi cơ sở dữ liệu giao dịch rất lớn hoặc số tập mục ứng viên khổng lồ; với tập giao dịch nhỏ thì bước này rất đơn giản và nhanh."
        },
        {
          "id": "b",
          "text": "Sai. Nó là một bước dễ.",
          "why": "Sai: Khi dữ liệu giao dịch rất lớn, việc duyệt cơ sở dữ liệu và đếm tần suất có thể rất tốn kém (đắt)."
        },
        {
          "id": "c",
          "text": "Đúng.",
          "why": "Sai: Khẳng định 'luôn là đắt' là quá mức, vì chi phí phụ thuộc vào kích thước tập giao dịch và số ứng viên."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Chi phí đếm tần suất (support counting) phụ thuộc vào kích thước tập giao dịch và số tập mục ứng viên: nó tốn kém trên dữ liệu lớn nhưng dễ dàng với các tập giao dịch nhỏ, nên khẳng định 'luôn là đắt' là không chính xác. (Lưu ý: Trong ảnh đề gốc có dấu tích đỏ ở phương án c 'Đúng.' — dấu tích này sai.)",
      "ref": "ml.pdf, tr.3"
    },
    {
      "id": "e05-q08",
      "chapter": 2,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-05",
        "data-preprocessing",
        "missing-value"
      ],
      "dedupKey": "exam:e05-q08",
      "stem": "Phương pháp nào **không thể** được sử dụng để điền các giá trị còn thiếu cho dữ liệu trong bảng sau?\n```\nA1    | A2    | y\n------|-------|---\n1.234 | 3.683 | B\n2.345 | 3.096 | B\n3.456 | ?     | A\n2.887 | 3.870 | C\n2.731 | 3.945 | D\n```",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Sử dụng giá trị trung bình của các mẫu khác thuộc cùng lớp đó",
          "why": "Đúng (không thể dùng): Mẫu bị khuyết A2 thuộc lớp y = A, và trong bảng không có bất kỳ mẫu nào khác thuộc lớp A nên không thể tính trung bình cùng lớp."
        },
        {
          "id": "b",
          "text": "Gán cho giá trị nhãn đặc biệt hay ngoài khoảng biểu diễn",
          "why": "Có thể dùng: Luôn có thể gán một hằng số đặc biệt (ví dụ -1 hoặc 'Unknown') cho giá trị khuyết."
        },
        {
          "id": "c",
          "text": "Sử dụng giá trị trung bình",
          "why": "Có thể dùng: Có thể tính trung bình cột A2 trên 4 mẫu còn lại: (3.683 + 3.096 + 3.870 + 3.945) / 4 = 3.6485."
        },
        {
          "id": "d",
          "text": "Tự điền giá trị còn thiếu (bằng tay)",
          "why": "Có thể dùng: Với tập dữ liệu nhỏ, chuyên gia vẫn có thể điền thủ công."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Ô bị khuyết nằm ở cột A2 của mẫu thuộc lớp y = A. Trong toàn bộ bảng chỉ có duy nhất 1 mẫu thuộc lớp A, không tồn tại mẫu nào khác cùng lớp để tính giá trị trung bình cùng lớp, nên phương pháp (a) không thể áp dụng.",
      "ref": "ml.pdf, tr.4"
    },
    {
      "id": "e05-q09",
      "chapter": 7,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-05",
        "evaluation",
        "imbalanced-data"
      ],
      "dedupKey": "exam:e05-q09",
      "stem": "Công việc của bạn yêu cầu xây dựng một bộ phân loại mà có thể phán đoán một email cho trước là thường hay rác. Tuy nhiên bạn chỉ có thể thu thập được một tập dữ liệu rất mất cân đối, trong đó có 99.9% là email rác. Độ đo nào sau đây bạn nên dùng để đánh giá hiệu quả của bộ phân loại?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Accuracy",
          "why": "Sai: Với 99.9% email rác, một mô hình tầm thường đoán tất cả là rác vẫn đạt Accuracy = 99.9% nên Accuracy gây hiểu lầm."
        },
        {
          "id": "b",
          "text": "Precision cho từng lớp",
          "why": "Đúng: Precision cho từng lớp (đặc biệt lớp thiểu số là email thường) phản ánh độ tin cậy của dự đoán trên từng lớp."
        },
        {
          "id": "c",
          "text": "Recall cho từng lớp",
          "why": "Đúng: Recall cho từng lớp cho biết mô hình phát hiện được bao nhiêu phần trăm mẫu thực sự thuộc mỗi lớp, rất quan trọng với dữ liệu mất cân đối."
        },
        {
          "id": "d",
          "text": "Trung bình bình phương lỗi (Mean squared error)",
          "why": "Sai: MSE là độ đo dành cho bài toán hồi quy, không phải phân loại nhị phân."
        }
      ],
      "partial": true,
      "answer": [
        "b",
        "c"
      ],
      "explanation": "Trên dữ liệu mất cân đối nghiêm trọng (99.9% vs 0.1%), Accuracy bị chi phối bởi lớp đa số còn MSE dùng cho hồi quy. Do đó nên sử dụng Precision và Recall (hoặc F1-score) tính riêng cho từng lớp.",
      "ref": "ml.pdf, tr.4"
    },
    {
      "id": "e05-q10",
      "chapter": 6,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-05",
        "svm",
        "perceptron",
        "knn",
        "kmeans"
      ],
      "dedupKey": "exam:e05-q10",
      "stem": "Phương pháp nào sau đây có thể đạt được lỗi huấn luyện bằng 0 trên bất kỳ tập dữ liệu có thể phân tách tuyến tính nào?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "SVM",
          "why": "Đúng: Hard-margin SVM tìm siêu phẳng phân tách với lề cực đại, đảm bảo phân loại đúng 100% tập huấn luyện (lỗi = 0) khi dữ liệu phân tách tuyến tính."
        },
        {
          "id": "b",
          "text": "Perceptron",
          "why": "Đúng: Theo định lý hội tụ Perceptron (Novikoff), thuật toán Perceptron chắc chắn hội tụ sau hữu hạn bước về một siêu phẳng phân tách với lỗi huấn luyện bằng 0."
        },
        {
          "id": "c",
          "text": "K-hàng xóm gần nhất với K=2",
          "why": "Sai: Với K = 2, ngoài chính mẫu đang xét (khoảng cách 0), láng giềng thứ 2 có thể thuộc lớp đối diện (gần biên phân tách) gây hòa hoặc gán sai nhãn, không đảm bảo lỗi huấn luyện bằng 0."
        },
        {
          "id": "d",
          "text": "K-means",
          "why": "Sai: K-means là thuật toán phân cụm không giám sát, không dùng nhãn lớp và không đảm bảo tách đúng theo nhãn phân tách tuyến tính."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "b"
      ],
      "explanation": "Với mọi tập dữ liệu phân tách tuyến tính, cả SVM (hard-margin) và Perceptron đều đảm bảo tìm được siêu phẳng phân tách cho lỗi huấn luyện bằng 0. k-NN với K = 2 có thể bị hòa/sai ở vùng biên, còn K-means là phân cụm không giám sát.",
      "ref": "ml.pdf, tr.5"
    },
    {
      "id": "e05-q11",
      "chapter": 10.1,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-05",
        "gmm",
        "em",
        "clustering"
      ],
      "dedupKey": "exam:e05-q11",
      "stem": "Phát biểu nào sau đây là SAI?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Các mô hình hỗn hợp (Mixture models) cung cấp các giải pháp cho phân cụm",
          "why": "Phát biểu ĐÚNG (không chọn): Mô hình hỗn hợp (như GMM) là phương pháp phân cụm dựa trên xác suất rất phổ biến."
        },
        {
          "id": "b",
          "text": "Các mô hình hỗn hợp chỉ cung cấp giải pháp cho phân loại",
          "why": "Phát biểu SAI (chọn): Mô hình hỗn hợp chủ yếu dùng cho phân cụm mềm và ước lượng mật độ, không phải chỉ dùng cho phân loại."
        },
        {
          "id": "c",
          "text": "Thuật toán EM có thể học một mô hình hỗn hợp từ một tập dữ liệu",
          "why": "Phát biểu ĐÚNG (không chọn): EM (Expectation-Maximization) là thuật toán chuẩn để ước lượng tham số cho mô hình hỗn hợp."
        },
        {
          "id": "d",
          "text": "Thuật toán EM có thể học một mô hình bất kỳ từ một tập dữ liệu",
          "why": "Phát biểu SAI (chọn): EM là thuật toán ước lượng hợp lý cực đại (MLE/MAP) cho các mô hình xác suất có biến ẩn hoặc dữ liệu khuyết, không thể học mọi loại mô hình bất kỳ."
        },
        {
          "id": "e",
          "text": "Một mô hình hỗn hợp có thể tạo ra một phân hoạch mềm cho không gian dữ liệu",
          "why": "Phát biểu ĐÚNG (không chọn): Mô hình hỗn hợp gán xác suất hậu nghiệm thuộc từng thành phần/cụm cho mỗi điểm (soft clustering)."
        },
        {
          "id": "f",
          "text": "Một mô hình hỗn hợp có thể chứa nhiều phân bố đơn lẻ",
          "why": "Phát biểu ĐÚNG (không chọn): Mô hình hỗn hợp là tổ hợp lồi có trọng số của nhiều phân bố xác suất thành phần."
        }
      ],
      "partial": true,
      "answer": [
        "b",
        "d"
      ],
      "explanation": "Hai phát biểu sai là (b) vì mô hình hỗn hợp dùng cho phân cụm và ước lượng mật độ chứ không chỉ phân loại, và (d) vì thuật toán EM chỉ áp dụng cho các mô hình xác suất có biến ẩn/dữ liệu khuyết chứ không học được mọi mô hình bất kỳ. (Lưu ý: Trong ảnh đề gốc câu này chưa được đánh dấu.)",
      "ref": "ml.pdf, tr.5"
    },
    {
      "id": "e05-q12",
      "chapter": 4,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-05",
        "decision-tree",
        "id3"
      ],
      "dedupKey": "exam:e05-q12",
      "stem": "Khi luyện một cây quyết định bởi thuật toán ID3, mỗi thuộc tính phải là",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Nominal hoặc categorical",
          "why": "Đúng: Thuật toán ID3 nguyên bản yêu cầu các thuộc tính phải rời rạc (nominal/categorical); thuộc tính liên tục phải rời rạc hóa trước hoặc dùng C4.5/CART."
        },
        {
          "id": "b",
          "text": "Numeric",
          "why": "Sai: ID3 nguyên bản không xử lý trực tiếp thuộc tính số liên tục."
        },
        {
          "id": "c",
          "text": "thuộc một dạng nào đó",
          "why": "Sai: ID3 có ràng buộc rõ ràng là thuộc tính rời rạc/định danh."
        },
        {
          "id": "d",
          "text": "Continuous",
          "why": "Sai: Thuộc tính liên tục cần rời rạc hóa trước khi đưa vào ID3."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Thuật toán ID3 nguyên bản chỉ làm việc với các thuộc tính rời rạc dạng định danh/phân loại (nominal hoặc categorical). Nếu dữ liệu có thuộc tính liên tục thì phải rời rạc hóa trước hoặc sử dụng phiên bản mở rộng như C4.5.",
      "ref": "ml.pdf, tr.6"
    },
    {
      "id": "e05-q13",
      "chapter": 8,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-05",
        "kmeans",
        "clustering"
      ],
      "dedupKey": "exam:e05-q13",
      "stem": "Các công việc nào sau đây được yêu cầu đối với thuật toán K-means (lựa chọn đáp án đúng nhất)?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Khởi tạo các tâm cụm",
          "why": "Đúng nhưng chưa đủ: K-means còn cần xác định số cụm K và độ đo khoảng cách."
        },
        {
          "id": "b",
          "text": "Định nghĩa độ đo khoảng cách",
          "why": "Đúng nhưng chưa đủ: K-means còn cần số cụm K và khởi tạo tâm cụm."
        },
        {
          "id": "c",
          "text": "Xác định số các cụm",
          "why": "Đúng nhưng chưa đủ: K-means còn cần độ đo khoảng cách và khởi tạo tâm cụm."
        },
        {
          "id": "d",
          "text": "Tất cả các lựa chọn khác",
          "why": "Đúng: Để chạy K-means bắt buộc phải xác định số cụm K, chọn độ đo khoảng cách (thường là Euclid) và khởi tạo K tâm cụm ban đầu."
        }
      ],
      "answer": [
        "d"
      ],
      "explanation": "Thuật toán K-means yêu cầu đầy đủ cả ba bước thiết lập: xác định trước số cụm K, định nghĩa độ đo khoảng cách và khởi tạo các tâm cụm ban đầu.",
      "ref": "ml.pdf, tr.6"
    },
    {
      "id": "e05-q14",
      "chapter": 6,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-05",
        "svm"
      ],
      "dedupKey": "exam:e01-q13",
      "stem": "Với soft-margin SVM, những mẫu nào sẽ có giá trị ξᵢ khác 0",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Tất cả các mẫu bị sai lớp",
          "why": "Đúng: Mẫu bị phân loại sai thỏa mãn yᵢ(wᵀxᵢ + b) < 0 nên có biến bù ξᵢ > 1 (khác 0)."
        },
        {
          "id": "b",
          "text": "Tất cả các mẫu nằm bên trong lề",
          "why": "Đúng: Mẫu nằm bên trong lề (0 <= yᵢ(wᵀxᵢ + b) < 1) có biến bù 0 < ξᵢ <= 1 (khác 0)."
        },
        {
          "id": "c",
          "text": "Tất cả các mẫu nằm trên siêu phẳng lề",
          "why": "Sai: Mẫu nằm đúng trên siêu phẳng lề thỏa mãn yᵢ(wᵀxᵢ + b) = 1 nên ξᵢ = 0."
        },
        {
          "id": "d",
          "text": "Tất cả các mẫu nằm ngoài lề",
          "why": "Sai: Mẫu phân loại đúng và nằm ngoài lề thỏa mãn yᵢ(wᵀxᵢ + b) > 1 nên ξᵢ = 0."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "b"
      ],
      "explanation": "Trong soft-margin SVM với ràng buộc yᵢ(wᵀxᵢ + b) >= 1 - ξᵢ (ξᵢ >= 0): các mẫu nằm trên hoặc ngoài lề (phân loại đúng) có ξᵢ = 0; các mẫu nằm bên trong lề có 0 < ξᵢ <= 1; các mẫu bị phân loại sai có ξᵢ > 1. Do đó (a) và (b) đều có ξᵢ > 0.",
      "ref": "ml.pdf, tr.6"
    },
    {
      "id": "e05-q15",
      "chapter": 5,
      "type": "multi",
      "level": 1,
      "tags": [
        "exam-05",
        "neural-network",
        "backpropagation"
      ],
      "dedupKey": "exam:e05-q15",
      "stem": "Các kỹ thuật nào sau đây được sử dụng phổ biến trong huấn luyện mạng nơ-ron?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "lập trình tuyến tính (linear programming)",
          "why": "Sai: Hàm mất mát của mạng nơ-ron là phi tuyến và không lồi nên không thể giải bằng quy hoạch tuyến tính."
        },
        {
          "id": "b",
          "text": "phương pháp tối ưu Newton",
          "why": "Sai: Phương pháp Newton đòi hỏi tính và nghịch đảo ma trận Hessian O(p³), không khả thi và không phổ biến với mạng nơ-ron nhiều tham số."
        },
        {
          "id": "c",
          "text": "lan truyền ngược (backpropagation)",
          "why": "Đúng: Backpropagation là thuật toán cốt lõi và phổ biến nhất để tính gradient theo các trọng số khi huấn luyện mạng nơ-ron."
        },
        {
          "id": "d",
          "text": "cross-validation",
          "why": "Sai: Cross-validation là kỹ thuật đánh giá/chọn siêu tham số mô hình, không phải thuật toán tối ưu huấn luyện trọng số mạng nơ-ron."
        }
      ],
      "partial": true,
      "answer": [
        "c"
      ],
      "explanation": "Lan truyền ngược (backpropagation) kết hợp với các phương pháp tối ưu bậc nhất (SGD, Adam...) là kỹ thuật tiêu chuẩn dùng trong huấn luyện mạng nơ-ron. Quy hoạch tuyến tính và phương pháp Newton không phù hợp/không phổ biến, còn cross-validation là kỹ thuật đánh giá mô hình.",
      "ref": "ml.pdf, tr.7"
    },
    {
      "id": "e05-q16",
      "chapter": 3,
      "type": "single",
      "level": 3,
      "tags": [
        "exam-05",
        "linear-regression",
        "ridge"
      ],
      "dedupKey": "exam:e05-q16",
      "stem": "Giả sử bạn cần huấn luyện một mô hình tuyến tính f(x) = w₀ + w₁x₁ + w₂x₂ từ một tập học D = {(1, 2, 4); (2, 4, 6)}, chứa các mẫu dữ liệu có dạng (x₁, x₂, y). Điều gì có thể xảy ra với phương pháp hồi quy Ridge khi bạn chọn hệ số phạt λ > 10⁶?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Ridge có nghiệm duy nhất là (w₀, w₁, w₂) = (4, 1, 0)",
          "why": "Sai: Khi λ > 10⁶, thành phần phạt rất lớn kéo các trọng số w₁, w₂ về rất gần 0 (xấp xỉ 10⁻⁶), không thể bằng (4, 1, 0)."
        },
        {
          "id": "b",
          "text": "Ridge không có nghiệm",
          "why": "Sai: Hàm mục tiêu Ridge là hàm lồi chặt (ma trận XᵀX + λI xác định dương với mọi λ > 0) nên luôn có nghiệm duy nhất."
        },
        {
          "id": "c",
          "text": "Ridge có nhiều nghiệm",
          "why": "Sai: Hồi quy tuyến tính thường (OLS) mới có vô số nghiệm do XᵀX suy biến; thêm thành phần phạt L2 (λ > 0) làm nghiệm trở nên duy nhất."
        },
        {
          "id": "d",
          "text": "Ridge có nghiệm duy nhất",
          "why": "Đúng: Với mọi λ > 0 (dù phạt cả w₀ hay không phạt w₀), ma trận hệ số của phương trình chuẩn đều xác định dương và khả nghịch nên Ridge luôn có nghiệm duy nhất."
        }
      ],
      "answer": [
        "d"
      ],
      "explanation": "Dù ma trận XᵀX bị suy biến (chỉ có 2 mẫu cho 3 tham số và x₂ = 2x₁), việc cộng thêm thành phần điều chuẩn L2 với λ > 0 đảm bảo ma trận hệ số (XᵀX + λI nếu phạt w₀, hoặc XᵀX + λ·diag(0,1,1) nếu không phạt w₀) luôn xác định dương và khả nghịch. Do đó Ridge luôn có nghiệm duy nhất (và với λ > 10⁶, w₁, w₂ ≈ 0 nên không phải (4, 1, 0)). (Lưu ý: Trong ảnh đề gốc, radio xanh chọn đúng d nhưng có vòng tròn đỏ vẽ sai quanh b.)",
      "ref": "ml.pdf, tr.7"
    },
    {
      "id": "e05-q17",
      "chapter": 8,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-05",
        "kmeans",
        "clustering"
      ],
      "dedupKey": "exam:e05-q17",
      "stem": "Kết quả của thuật toán K-means trên 1 tập dữ liệu D với số cụm k và số lần lặp nhỏ r có thể phụ thuộc vào (lựa chọn đáp án đúng nhất):",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Không phải các lựa chọn khác",
          "why": "Sai: Kết quả K-means phụ thuộc rõ rệt vào cả độ đo khoảng cách lẫn tâm cụm khởi tạo."
        },
        {
          "id": "b",
          "text": "Độ đo khoảng cách được định nghĩa",
          "why": "Đúng một phần nhưng chưa đầy đủ vì còn phụ thuộc vào các tâm cụm khởi tạo."
        },
        {
          "id": "c",
          "text": "Các tâm cụm khởi tạo",
          "why": "Đúng một phần nhưng chưa đầy đủ vì còn phụ thuộc vào độ đo khoảng cách."
        },
        {
          "id": "d",
          "text": "Độ đo khoảng cách được định nghĩa và các tâm cụm khởi tạo",
          "why": "Đúng: K-means chỉ hội tụ về cực tiểu địa phương nên nhạy cảm với tâm cụm khởi tạo (đặc biệt khi số vòng lặp r nhỏ), đồng thời cách gán cụm phụ thuộc trực tiếp vào độ đo khoảng cách."
        }
      ],
      "answer": [
        "d"
      ],
      "explanation": "Kết quả phân cụm của K-means phụ thuộc vào cả hai yếu tố: độ đo khoảng cách dùng để gán điểm về tâm gần nhất và vị trí các tâm cụm khởi tạo (vì thuật toán chỉ hội tụ cực tiểu địa phương, nhất là khi số vòng lặp r nhỏ).",
      "ref": "ml.pdf, tr.8"
    },
    {
      "id": "e05-q18",
      "chapter": 5,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-05",
        "neural-network",
        "gradient-descent"
      ],
      "dedupKey": "exam:e05-q18",
      "stem": "Phát biểu nào sau đây là đúng khi đã có một tham số học tối ưu?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Batch GD (gradient descent) luôn đảm bảo để hội tụ tới giá trị tối ưu toàn cục của hàm mục tiêu.",
          "why": "Sai: Với hàm mục tiêu không lồi (như mạng nơ-ron nhiều lớp), Batch GD chỉ hội tụ về cực tiểu địa phương hoặc điểm yên ngựa."
        },
        {
          "id": "b",
          "text": "Với các hàm mục tiêu lồi, batch GD đảm bảo để hội tụ tới giá trị tối ưu toàn cục của hàm mục tiêu.",
          "why": "Đúng: Hàm mục tiêu lồi không có cực tiểu địa phương nào khác ngoài cực tiểu toàn cục, nên với tốc độ học phù hợp, Batch GD đảm bảo hội tụ tới tối ưu toàn cục."
        },
        {
          "id": "c",
          "text": "Với các hàm mục tiêu lồi, stochastic GD đảm bảo để hội tụ tới giá trị tối ưu toàn cục của hàm mục tiêu, trong khi đó batch GD thì không có điều này.",
          "why": "Sai: Ngược lại, với hàm lồi và learning rate phù hợp, Batch GD đảm bảo hội tụ toàn cục, còn SGD với learning rate cố định thường dao động quanh điểm cực tiểu."
        },
        {
          "id": "d",
          "text": "Stochastic GD (gradient descent) luôn đảm bảo hội tụ tới giá trị tối ưu toàn cục của hàm mục tiêu.",
          "why": "Sai: SGD không đảm bảo hội tụ toàn cục trên hàm không lồi, và ngay cả trên hàm lồi cũng cần lịch giảm learning rate phù hợp."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Đối với các hàm mục tiêu lồi (mọi cực tiểu địa phương đều là cực tiểu toàn cục), Batch Gradient Descent với tham số học (learning rate) phù hợp được đảm bảo hội tụ về giá trị tối ưu toàn cục. Trên hàm không lồi thì cả Batch GD lẫn SGD đều không đảm bảo điều này. (Lưu ý: Trong ảnh đề gốc có vòng tròn đỏ khoanh sai vào phương án c.)",
      "ref": "ml.pdf, tr.8"
    },
    {
      "id": "e05-q19",
      "chapter": 7,
      "type": "multi",
      "level": 1,
      "tags": [
        "exam-05",
        "evaluation",
        "confusion-matrix"
      ],
      "dedupKey": "exam:e05-q19",
      "stem": "Những phát biểu nào sau đây là chính xác?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "TP (true positive) để chỉ mô hình dự đoán một mẫu vào lớp positive và mô hình dự đoán đúng so với nhãn thực tế",
          "why": "Đúng: TP = thực tế Positive, dự đoán Positive (dự đoán đúng)."
        },
        {
          "id": "b",
          "text": "FN (false negative) để chỉ mô hình học máy dự đoán một mẫu vào lớp negative và mô hình dự đoán sai so với nhãn thực tế",
          "why": "Đúng: FN = thực tế Positive, dự đoán Negative (dự đoán sai)."
        },
        {
          "id": "c",
          "text": "TN (true negative) để chỉ mô hình dự đoán sai một mẫu thực tế có lớp là negative và mô hình dự đoán không đúng so với thực tế",
          "why": "Sai: TN là mô hình dự đoán ĐÚNG mẫu có nhãn thực tế negative vào lớp negative."
        },
        {
          "id": "d",
          "text": "FP (false positive) để chỉ mô hình dự đoán một mẫu vào lớp positive và mô hình dự đoán sai so với nhãn thực tế",
          "why": "Đúng: FP = thực tế Negative, dự đoán Positive (dự đoán sai)."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "b",
        "d"
      ],
      "explanation": "Trong ma trận nhầm lẫn: TP là dự đoán positive và đúng (a); FN là dự đoán negative và sai (b); FP là dự đoán positive và sai (d). Còn TN phải là dự đoán negative và ĐÚNG, nên (c) sai.",
      "ref": "ml.pdf, tr.9"
    },
    {
      "id": "e05-q20",
      "chapter": 7,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-05",
        "knn"
      ],
      "dedupKey": "exam:e05-q20",
      "stem": "Phát biểu nào sau đây là **KHÔNG ĐÚNG** về k-NN?",
      "ext": true,
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Trọng số thuộc tính của tập dữ liệu là một giải pháp để giảm tác động của các thuộc tính không liên quan đến dự đoán lớp",
          "why": "Phát biểu ĐÚNG (không chọn): Gán trọng số nhỏ cho thuộc tính ít/không liên quan giúp giảm ảnh hưởng của chúng trong phép tính khoảng cách."
        },
        {
          "id": "b",
          "text": "Trọng số theo khoảng cách trong tập k-láng giềng gần nhất là giải pháp giảm tác động của giá trị k và độ thưa của tập dữ liệu",
          "why": "Phát biểu ĐÚNG (không chọn): Gán trọng số nghịch đảo theo khoảng cách (ví dụ 1/d²) giúp các láng giềng gần chi phối hơn láng giềng xa, giảm nhạy cảm với k và vùng dữ liệu thưa."
        },
        {
          "id": "c",
          "text": "Trọng số theo khoảng cách trong tập k-láng giềng gần nhất là một giải pháp giúp giảm thời gian tính toán cho dự đoán lớp",
          "why": "Phát biểu KHÔNG ĐÚNG (chọn): Trọng số khoảng cách không làm giảm thời gian dự đoán; ta vẫn phải tính khoảng cách tới tập huấn luyện và tìm k láng giềng gần nhất, thậm chí tốn thêm bước nhân trọng số."
        },
        {
          "id": "d",
          "text": "Trọng số thuộc tính của tập dữ liệu là một giải pháp để xử lý các mẫu nhiễu trong tập dữ liệu",
          "why": "Phát biểu KHÔNG ĐÚNG (chọn): Trọng số thuộc tính dùng để điều chỉnh mức độ quan trọng của các đặc trưng (thuộc tính), không phải để loại bỏ hay xử lý các mẫu (bản ghi) nhiễu."
        }
      ],
      "partial": true,
      "answer": [
        "c",
        "d"
      ],
      "explanation": "Hai phát biểu sai về k-NN là (c) vì trọng số khoảng cách không giúp giảm thời gian tính toán khi dự đoán, và (d) vì trọng số thuộc tính xử lý mức độ quan trọng của đặc trưng chứ không xử lý các mẫu nhiễu.",
      "ref": "ml.pdf, tr.9"
    },
    {
      "id": "e05-q21",
      "chapter": 7,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-05",
        "knn"
      ],
      "dedupKey": "exam:e05-q21",
      "stem": "Tên nào sau đây là SAI về KNN?",
      "ext": true,
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Lazy learning (Phương pháp học lười biếng chỉ đơn giản là lưu trữ dữ liệu và khái quát hóa những dữ liệu này chỉ thực hiện khi dự đoán dữ liệu mới)",
          "why": "Đúng về k-NN (không chọn): k-NN là ví dụ điển hình của lazy learning."
        },
        {
          "id": "b",
          "text": "Instance-based learning",
          "why": "Đúng về k-NN (không chọn): k-NN là phương pháp học dựa trên mẫu (instance-based learning)."
        },
        {
          "id": "c",
          "text": "Memory-based learning",
          "why": "Đúng về k-NN (không chọn): k-NN lưu trữ tập mẫu huấn luyện trong bộ nhớ nên còn gọi là memory-based learning."
        },
        {
          "id": "d",
          "text": "Eager learning (Các thuật toán \"eager learning\" cố gắng xây dựng một mô hình ngay khi chúng được cung cấp dữ liệu huấn luyện)",
          "why": "SAI về k-NN (chọn): k-NN không xây dựng mô hình tổng quát ở pha huấn luyện, nên không phải eager learning."
        }
      ],
      "answer": [
        "d"
      ],
      "explanation": "k-NN thuộc nhóm học lười biếng (lazy learning), học dựa trên mẫu (instance-based learning) và học dựa trên bộ nhớ (memory-based learning). Nó KHÔNG phải là eager learning (như cây quyết định, SVM, mạng nơ-ron).",
      "ref": "ml.pdf, tr.10"
    },
    {
      "id": "e05-q22",
      "chapter": 10,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-05",
        "bayes",
        "mle",
        "map"
      ],
      "dedupKey": "exam:e05-q22",
      "stem": "Phát biểu nào **không đúng** về MLE và MAP?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Khi MAP được sử dụng trong Naive Bayes, chúng ta không cần sử dụng phân phối tiên nghiệm của các lớp.",
          "why": "KHÔNG ĐÚNG (chọn): MAP cực đại hóa xác suất hậu nghiệm P(y|x) ∝ P(x|y)·P(y), nên bắt buộc sử dụng xác suất tiên nghiệm P(y) của các lớp."
        },
        {
          "id": "b",
          "text": "MAP được sử dụng để tìm giá trị tham số mà cực đại hóa xác suất hậu nghiệm khi đưa ra các dữ liệu và phân phối tiên nghiệm.",
          "why": "Phát biểu đúng (không chọn): Đây chính là định nghĩa của ước lượng Maximum A Posteriori (MAP)."
        },
        {
          "id": "c",
          "text": "MLE là trường hợp đặc biệt của MAP khi sử dụng giả thiết về phân phối tiên nghiệm là phân phối đều.",
          "why": "Phát biểu đúng (không chọn): Khi tiên nghiệm P(θ) là hằng số (phân phối đều), argmax P(D|θ)P(θ) = argmax P(D|θ) chính là MLE."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Ước lượng MAP (Maximum A Posteriori) kết hợp hàm hợp lý với phân phối tiên nghiệm để cực đại hóa xác suất hậu nghiệm. Do đó khẳng định MAP trong Naive Bayes không cần phân phối tiên nghiệm của các lớp (a) là sai.",
      "ref": "ml.pdf, tr.10"
    },
    {
      "id": "e05-q23",
      "chapter": 1,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-05",
        "intro",
        "methodology"
      ],
      "dedupKey": "exam:e05-q23",
      "stem": "Bước “Analytic approach” trong quy trình hướng sản phẩm yêu cầu chúng ta ...",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Chọn một phương pháp học máy để phân tích một tập dữ liệu",
          "why": "Sai: Đây chưa phản ánh đúng bản chất chuyển đổi bài toán nghiệp vụ sang bài toán học máy."
        },
        {
          "id": "b",
          "text": "Chọn một mô hình học máy để giải quyết bài toán của chúng ta",
          "why": "Sai: Việc chọn mô hình cụ thể thuộc bước Modeling sau đó."
        },
        {
          "id": "c",
          "text": "Biến đổi (hoặc phát biểu) một bài toán thực tế, cần được giải quyết, về một bài toán giải tích",
          "why": "Sai: 'Analytic approach' trong khoa học dữ liệu không phải là đưa về bài toán giải tích toán học."
        },
        {
          "id": "d",
          "text": "Biến đổi (hoặc phát biểu) một bài toán thực tế, cần được giải quyết, về một bài toán học máy phù hợp",
          "why": "Đúng: Bước Analytic approach (tiếp cận phân tích) chuyển bài toán thực tế/nghiệp vụ sang dạng bài toán học máy phù hợp (phân loại, hồi quy, phân cụm...)."
        }
      ],
      "answer": [
        "d"
      ],
      "explanation": "Trong quy trình khoa học dữ liệu / học máy hướng sản phẩm (Bài 1), sau khi hiểu bài toán nghiệp vụ (Business understanding), bước Analytic approach yêu cầu phát biểu lại bài toán thực tế thành bài toán học máy phù hợp (ví dụ phân lớp, hồi quy, phân cụm).",
      "ref": "ml.pdf, tr.10"
    },
    {
      "id": "e05-q24",
      "chapter": 7,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-05",
        "knn"
      ],
      "dedupKey": "exam:e05-q24",
      "stem": "Trọng số các thuộc tính trong k-NN được thực hiện bằng:",
      "ext": true,
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Một ma trận trọng số được sử dụng để tính toán các hàng xóm",
          "why": "Sai: Trọng số thuộc tính cơ bản gán một trọng số vô hướng wⱼ cho mỗi thuộc tính trong phép tính khoảng cách, không nhất thiết là ma trận trọng số chung cho các hàng xóm."
        },
        {
          "id": "b",
          "text": "Điều chỉnh phép tính khoảng cách bằng cách nhân từng thuộc tính với trọng số",
          "why": "Đúng: Đánh trọng số thuộc tính trong k-NN được thực hiện bằng cách nhân từng chiều thuộc tính (hoặc sai khác từng chiều) với trọng số tương ứng wⱼ trong công thức tính khoảng cách."
        },
        {
          "id": "c",
          "text": "Thuộc tính quan trọng hơn được thêm vào bởi trọng số lớn hơn",
          "why": "Sai: Trọng số thuộc tính được nhân vào trong phép tính khoảng cách chứ không phải 'thêm vào' (cộng thêm)."
        },
        {
          "id": "d",
          "text": "Cập nhật giá trị thuộc tính của mẫu dữ liệu theo các trọng số khác nhau",
          "why": "Sai: Phương pháp này điều chỉnh độ đo khoảng cách chứ không thay đổi bản thân dữ liệu gốc lưu trữ."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Trong k-NN, đánh trọng số thuộc tính (attribute weighting) điều chỉnh hàm khoảng cách (ví dụ khoảng cách Euclid có trọng số d(x, y) = √(Σ wⱼ(xⱼ - yⱼ)²)) bằng cách nhân từng thuộc tính với trọng số tương ứng. (Lưu ý: Trong ảnh đề gốc có vòng tròn đỏ khoanh sai vào phương án c.)",
      "ref": "ml.pdf, tr.11"
    },
    {
      "id": "e05-q25",
      "chapter": 10,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-05",
        "bayes"
      ],
      "dedupKey": "exam:e01-q01",
      "stem": "Phân loại Bayes là",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Một lớp các thuật toán mà sử dụng information gain",
          "why": "Sai: Information gain là tiêu chí của cây quyết định (ID3), không phải phân loại Bayes."
        },
        {
          "id": "b",
          "text": "Một lớp các thuật toán mà sử dụng các tính toán về xác suất hậu nghiệm",
          "why": "Đúng: Phân loại Bayes áp dụng định lý Bayes để tính xác suất hậu nghiệm P(y | x) và chọn lớp cực đại hóa xác suất này."
        },
        {
          "id": "c",
          "text": "Một lớp các thuật toán mà sử dụng tính toán về tần suất xuất hiện của các giá trị thuộc tính trong tập huấn luyện",
          "why": "Sai: Tần suất chỉ là cách ước lượng xác suất thành phần, không phải định nghĩa bản chất của phân loại Bayes."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Phân loại Bayes (Bayesian classification) là lớp thuật toán dựa trên định lý Bayes để tính xác suất hậu nghiệm P(y | x) cho từng lớp và dự đoán lớp có xác suất hậu nghiệm cao nhất. (Lưu ý: Trong ảnh đề gốc cả radio xanh lẫn vòng tròn đỏ đều chọn sai phương án c.)",
      "ref": "ml.pdf, tr.11"
    },
    {
      "id": "e05-q26",
      "chapter": 3,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-05",
        "linear-regression",
        "ridge",
        "regularization"
      ],
      "dedupKey": "exam:e05-q26",
      "stem": "Hồi quy Ridge sẽ tìm w* = argmin_{w} Σ_{i=1}^{M} (yᵢ - w₀ - w₁x_{i1} - ... - wₙx_{in})² + λ‖w‖₂² khi cần học một hàm từ một tập học {(x₁, y₁), ..., (x_{M}, y_{M})}. Tham số λ gợi ý điều gì?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Khi λ → 0, hàm học được sẽ có xu hướng bị overfitting",
          "why": "Đúng: Khi λ → 0, điều chuẩn biến mất và Ridge trở về hồi quy bình phương tối thiểu thường (OLS), dễ khớp cả nhiễu nên có xu hướng overfitting."
        },
        {
          "id": "b",
          "text": "Khi λ → 0, hàm học được sẽ có xu hướng bị underfitting",
          "why": "Sai: Giảm λ làm tăng độ tự do của trọng số nên dẫn tới overfitting chứ không phải underfitting."
        },
        {
          "id": "c",
          "text": "Khi λ → +∞, hàm học được sẽ có xu hướng bị overfitting",
          "why": "Sai: Khi λ → +∞, trọng số bị ép về 0 khiến mô hình quá đơn giản (underfitting)."
        },
        {
          "id": "d",
          "text": "Khi λ → +∞, hàm học được sẽ có xu hướng bị underfitting",
          "why": "Đúng: Khi λ → +∞, thành phần phạt λ‖w‖₂² áp đảo, ép các trọng số tiến về 0 khiến mô hình quá đơn giản và bị underfitting."
        },
        {
          "id": "e",
          "text": "λ chẳng liên quan gì đến overfitting hay underfitting",
          "why": "Sai: λ là siêu tham số điều khiển trực tiếp sự đánh đổi giữa bias (underfitting) và variance (overfitting)."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "d"
      ],
      "explanation": "Trong hồi quy Ridge, λ điều khiển mức độ điều chuẩn L2: khi λ → 0 mô hình ít bị ràng buộc nên có xu hướng overfitting (a); khi λ → +∞ trọng số bị co về 0 nên mô hình quá đơn giản và có xu hướng underfitting (d).",
      "ref": "ml.pdf, tr.11"
    }
  ]
});
