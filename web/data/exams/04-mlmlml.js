/* Sinh tự động từ quiz-json/04-mlmlml.json bằng web/tools/build-exams.js, không sửa tay. */
DATA.addExam({
  "id": "exam-04",
  "title": "Đề thi trắc nghiệm Học máy và khai phá dữ liệu (mlmlml, 10 câu)",
  "sourceFile": "mlmlml.pdf",
  "description": "Nguồn: mlmlml.pdf.",
  "questions": [
    {
      "id": "e04-q01",
      "chapter": 1,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-04",
        "intro"
      ],
      "dedupKey": "exam:e01-q03",
      "stem": "Học máy (Machine Learning) cung cấp các phương pháp để phân tích dữ liệu, tạo các phán đoán cho các quan sát trong tương lai",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Đúng",
          "why": "Trọng tâm của học máy là học từ dữ liệu để phân tích và đưa ra phán đoán/dự đoán cho các quan sát mới trong tương lai."
        },
        {
          "id": "b",
          "text": "Đúng, nó còn cung cấp các phương pháp tăng tốc tính toán của máy tính",
          "why": "Vế sau sai: học máy không nhằm cung cấp phương pháp tăng tốc tính toán của máy tính (lưu ý: ảnh đề gốc đánh dấu radio nhầm vào phương án này)."
        },
        {
          "id": "c",
          "text": "Sai, nó cung cấp các phương pháp tăng tốc tính toán của máy tính",
          "why": "Cả hai vế đều sai: học máy nhằm phân tích dữ liệu và dự đoán quan sát mới, không phải để tăng tốc tính toán phần cứng/máy tính."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Theo định nghĩa trong Bài 1, học máy (Machine Learning) xây dựng các mô hình từ dữ liệu để phân tích và dự đoán cho các quan sát mới trong tương lai, không cung cấp phương pháp tăng tốc tính toán của máy tính. Lưu ý: trong ảnh đề gốc (`mlmlml.pdf`, tr.1), dấu radio đang chọn nhầm phương án b; đáp án đúng là a.",
      "ref": "mlmlml.pdf, tr.1"
    },
    {
      "id": "e04-q02",
      "chapter": 5,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-04",
        "neural-network",
        "training"
      ],
      "dedupKey": "exam:e04-q02",
      "stem": "Dưới đây là một số lựa chọn để có thể thực hiện khi huấn luyện mạng nơ-ron. Chọn tất cả các trường hợp sẽ khiến mạng của bạn KHÓ đạt được độ chính xác cao trong tương lai.",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Đảo ngẫu nhiên lại dữ liệu khi bắt đầu mỗi epoch",
          "why": "Không chọn: xáo trộn dữ liệu (shuffling) mỗi epoch là thực hành tốt giúp SGD/mini-batch tránh chu kỳ theo thứ tự mẫu và hội tụ tốt hơn."
        },
        {
          "id": "b",
          "text": "Chuẩn hóa dữ liệu huấn luyện nhưng không thay đổi dữ liệu kiểm thử",
          "why": "Chọn: chuẩn hóa tập train nhưng không áp dụng cùng phép biến đổi lên tập test gây lệch thang đo và phân phối đầu vào, khiến mô hình dự đoán sai lệch nghiêm trọng trên dữ liệu mới."
        },
        {
          "id": "c",
          "text": "Khởi tạo tất cả bộ tham số bằng 0",
          "why": "Chọn: khởi tạo toàn bộ trọng số bằng 0 gây vấn đề phá vỡ đối xứng (symmetry problem), khiến mọi nơ-ron trong cùng tầng ẩn học cùng một hàm và không trích xuất được các đặc trưng khác nhau."
        },
        {
          "id": "d",
          "text": "Sử dụng momentum",
          "why": "Không chọn: momentum là kỹ thuật tối ưu tốt giúp tăng tốc độ hội tụ và giảm dao động của gradient descent."
        }
      ],
      "partial": true,
      "answer": [
        "b",
        "c"
      ],
      "explanation": "Hai thực hành sai lầm làm mạng nơ-ron khó đạt độ chính xác cao là: (b) chuẩn hóa tập huấn luyện nhưng bỏ qua tập kiểm thử (gây lệch phân phối đầu vào khi suy luận) và (c) khởi tạo mọi trọng số bằng 0 (gây hiện tượng đối xứng khiến các nơ-ron cùng tầng cập nhật giống hệt nhau). Ngược lại, xáo trộn dữ liệu mỗi epoch (a) và dùng momentum (d) đều giúp quá trình huấn luyện hiệu quả hơn.",
      "ref": "mlmlml.pdf, tr.2"
    },
    {
      "id": "e04-q03",
      "chapter": 7,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-04",
        "evaluation",
        "cross-validation"
      ],
      "dedupKey": "exam:e03-q44",
      "stem": "Hãy chọn các phát biểu đúng",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Đánh giá chéo (Cross validation) chỉ được sử dụng để đánh giá hiệu quả của một mô hình học máy",
          "why": "Sai (không chọn): ngoài đánh giá hiệu quả mô hình, cross-validation còn được dùng rộng rãi để lựa chọn mô hình và tinh chỉnh siêu tham số."
        },
        {
          "id": "b",
          "text": "Đánh giá chéo không bị ảnh hưởng xấu từ sự ngẫu nhiên, nghĩa là việc chia tập dữ liệu một cách ngẫu nhiên không làm ảnh hưởng nhiều đến kết quả đánh giá",
          "why": "Đúng (chọn): vì kết quả được lấy trung bình qua nhiều lần chia (k-fold), đánh giá chéo giảm phương sai và ít chịu ảnh hưởng xấu từ một lần chia ngẫu nhiên như hold-out."
        },
        {
          "id": "c",
          "text": "Đánh giá chéo không tốn kém thời gian",
          "why": "Sai (không chọn): phải huấn luyện và kiểm thử mô hình k lần nên tốn thời gian hơn nhiều so với chia train/test một lần."
        },
        {
          "id": "d",
          "text": "Đánh giá chéo có thể được dùng để đánh giá hiệu quả và lựa chọn tham số cho một mô hình học máy",
          "why": "Đúng (chọn): đây là hai công dụng chính của cross-validation (đánh giá năng lực tổng quát hóa và chọn siêu tham số/mô hình)."
        },
        {
          "id": "e",
          "text": "Đánh giá chéo có thể tốn thời gian",
          "why": "Đúng (chọn): k-fold cross-validation đòi hỏi huấn luyện mô hình k lần, có thể rất tốn kém thời gian với dữ liệu lớn hoặc mô hình phức tạp."
        }
      ],
      "partial": true,
      "answer": [
        "b",
        "d",
        "e"
      ],
      "explanation": "Đánh giá chéo (k-fold cross-validation) vừa dùng để ước lượng hiệu quả tổng quát hóa vừa dùng để lựa chọn siêu tham số (d), giảm ảnh hưởng xấu từ tính ngẫu nhiên của một lần chia dữ liệu (b), nhưng có nhược điểm là tốn thời gian tính toán vì phải huấn luyện mô hình nhiều lần (e). (Ghi chú: ảnh trang 3 bị cắt mép trái chỉ thấy chữ số cuối `1`, xác định là Question 21 nhờ nút Previous page và mốc thời gian 0:49:53 ngay trước Question 22 ở 0:49:45.)",
      "ref": "mlmlml.pdf, tr.3"
    },
    {
      "id": "e04-q04",
      "chapter": 2,
      "type": "multi",
      "level": 1,
      "tags": [
        "exam-04",
        "preprocessing",
        "missing-value"
      ],
      "dedupKey": "exam:e04-q04",
      "stem": "Những cách nào sau đây được xem là giải pháp cho khuyết dữ liệu (missing value)?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Điền thủ công những ô thiếu dữ liệu",
          "why": "Đúng (chọn): điền thủ công (manual imputation) là một giải pháp xử lý giá trị bị khuyết, phù hợp khi lượng dữ liệu thiếu nhỏ."
        },
        {
          "id": "b",
          "text": "Sử dụng giá trị trung bình (mean) và trung vị (median) cho các điểm thuộc cùng lớp",
          "why": "Đúng (chọn): thay thế giá trị thiếu bằng mean hoặc median của các mẫu cùng lớp là phương pháp điền khuyết thống kê phổ biến trong tiền xử lý dữ liệu."
        },
        {
          "id": "c",
          "text": "Chuẩn hóa dữ liệu (Normalization)",
          "why": "Sai (không chọn): chuẩn hóa dữ liệu chỉ biến đổi thang đo của các thuộc tính đã có giá trị, không giải quyết vấn đề ô dữ liệu bị khuyết."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "b"
      ],
      "explanation": "Theo Bài 2 (Tiền xử lý dữ liệu), các cách xử lý dữ liệu bị khuyết gồm bỏ mẫu, điền thủ công (a), điền bằng hằng số toàn cục hoặc điền bằng giá trị trung bình/trung vị của toàn tập hay của các điểm thuộc cùng lớp (b), hoặc dùng mô hình dự đoán giá trị thiếu. Chuẩn hóa dữ liệu (c) là bước co giãn miền giá trị thuộc tính, không phải giải pháp xử lý missing value.",
      "ref": "mlmlml.pdf, tr.4"
    },
    {
      "id": "e04-q05",
      "chapter": 12,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-04",
        "association-rules",
        "apriori"
      ],
      "dedupKey": "exam:e04-q05",
      "stem": "Trong khai phá luật kết hợp, tổng số hỗ trợ (support count) của tập mục (itemset) A được định nghĩa là gì?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Tỷ lệ tổng số giao dịch không chứa A và tổng số tất cả giao dịch",
          "why": "Sai: support count đếm các giao dịch chứa A, không phải tỷ lệ giao dịch không chứa A."
        },
        {
          "id": "b",
          "text": "Tổng số lượng giao dịch chứa A",
          "why": "Đúng: tổng số hỗ trợ (support count, ký hiệu σ(A)) là số lượng giao dịch trong cơ sở dữ liệu có chứa tập mục A."
        },
        {
          "id": "c",
          "text": "Tổng số giao dịch không chứa A",
          "why": "Sai: phải là số giao dịch chứa A, không phải không chứa A."
        },
        {
          "id": "d",
          "text": "Tỷ lệ tổng số giao dịch chứa A và tổng số tất cả giao dịch",
          "why": "Sai: tỷ lệ này là định nghĩa của độ hỗ trợ (support), không phải tổng số hỗ trợ (support count)."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Trong khai phá luật kết hợp, với tập giao dịch D và tập mục A:\n```math\nsupport_count(A) = |{t ∈ D | A ⊆ t}|\n```\ntức là tổng số lượng giao dịch chứa A. Còn tỷ lệ giữa số giao dịch chứa A và tổng số giao dịch `|D|` mới là độ hỗ trợ (support).",
      "ref": "mlmlml.pdf, tr.5"
    },
    {
      "id": "e04-q06",
      "chapter": 11,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-04",
        "intro",
        "kdd"
      ],
      "dedupKey": "exam:e04-q06",
      "stem": "Chuỗi hành động nào sau đây là phù hợp nhất khi bạn muốn khám phá tri thức mới từ dữ liệu?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Mô hình hoá, thu thập dữ liệu, tiền xử lý dữ liệu, đánh giá kết quả",
          "why": "Sai thứ tự: không thể mô hình hóa trước khi thu thập và tiền xử lý dữ liệu."
        },
        {
          "id": "b",
          "text": "Thu thập dữ liệu, tiền xử lý dữ liệu, đánh giá kết quả, mô hình hoá, phân tích",
          "why": "Sai thứ tự: đánh giá kết quả chỉ thực hiện được sau khi đã xây dựng mô hình."
        },
        {
          "id": "c",
          "text": "Thu thập dữ liệu, tiền xử lý dữ liệu, mô hình hoá, đánh giá kết quả",
          "why": "Đúng: đây là quy trình chuẩn khi xây dựng hệ thống học máy và khám phá tri thức từ dữ liệu (KDD)."
        }
      ],
      "answer": [
        "c"
      ],
      "explanation": "Quy trình chuẩn để khám phá tri thức từ dữ liệu (KDD / ML pipeline) gồm các bước theo đúng trình tự: Thu thập dữ liệu → Tiền xử lý dữ liệu → Mô hình hóa → Đánh giá kết quả.",
      "ref": "mlmlml.pdf, tr.6"
    },
    {
      "id": "e04-q07",
      "chapter": 4,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-04",
        "decision-tree"
      ],
      "dedupKey": "exam:e04-q07",
      "stem": "Những khía cạnh nào sau đây là các ưu điểm của cây quyết định?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Không giờ gặp phải vấn đề học quá khớp",
          "why": "Sai (không chọn): cây quyết định rất dễ bị quá khớp (overfitting) nếu phát triển quá sâu mà không cắt tỉa (pruning)."
        },
        {
          "id": "b",
          "text": "Có thể làm việc rất tốt đối với các bài toán phân loại trong đó các ví dụ được biểu diễn bởi rất nhiều các thuộc tính",
          "why": "Sai (không chọn): với dữ liệu rất nhiều chiều/thuộc tính, cây quyết định dễ bị phân mảnh dữ liệu, quá khớp và kém hiệu quả hơn các mô hình tuyến tính hay SVM."
        },
        {
          "id": "c",
          "text": "Dễ dàng giải thích cho các dự đoán được đưa ra",
          "why": "Đúng (chọn): cây quyết định là mô hình hộp trắng, có thể biểu diễn trực tiếp thành tập luật if-then rất dễ hiểu và giải thích."
        },
        {
          "id": "d",
          "text": "Có thể sử dụng được với 1 tập huấn luyện chứa các ví dụ thiếu giá trị",
          "why": "Đúng (chọn): các thuật toán cây quyết định có thể xử lý dữ liệu thiếu giá trị thuộc tính (qua phân bổ xác suất, giá trị phổ biến hoặc surrogate splits)."
        },
        {
          "id": "e",
          "text": "Một giải thuật học rất ổn định (stable)",
          "why": "Sai (không chọn): cây quyết định có phương sai cao và không ổn định — thay đổi nhỏ trong tập huấn luyện có thể tạo ra một cây hoàn toàn khác."
        }
      ],
      "partial": true,
      "answer": [
        "c",
        "d"
      ],
      "explanation": "Hai ưu điểm nổi bật của cây quyết định là dễ diễn giải/giải thích dự đoán (c) và có khả năng làm việc với tập huấn luyện chứa giá trị bị khuyết (d). Ngược lại, cây quyết định dễ bị overfitting (a sai), không ổn định trước nhiễu/thay đổi nhỏ của dữ liệu (e sai) và thường kém hiệu quả khi số lượng thuộc tính rất lớn (b sai).",
      "ref": "mlmlml.pdf, tr.7"
    },
    {
      "id": "e04-q08",
      "chapter": 8,
      "type": "single",
      "level": 3,
      "tags": [
        "exam-04",
        "distance",
        "knn"
      ],
      "dedupKey": "exam:e04-q08",
      "stem": "Giá trị trả về của hàm khoảng cách Euclidean giữa 2 điểm dữ liệu X(1,7) và Y(4,3) là bao nhiêu?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "1",
          "why": "Sai: tính đúng ra √((1 - 4)^{2} + (7 - 3)^{2}) = 5, không phải 1."
        },
        {
          "id": "b",
          "text": "5",
          "why": "Đúng: d(X, Y) = √((1 - 4)^{2} + (7 - 3)^{2}) = √(9 + 16) = √25 = 5."
        },
        {
          "id": "c",
          "text": "3",
          "why": "Sai: 3 chỉ là hiệu tọa độ theo trục thứ nhất |1 - 4|, chưa tính trục thứ hai."
        },
        {
          "id": "d",
          "text": "9",
          "why": "Sai: 9 là bình phương hiệu tọa độ thứ nhất (1 - 4)^{2}, không phải khoảng cách Euclidean."
        },
        {
          "id": "e",
          "text": "7",
          "why": "Sai: 7 = |1 - 4| + |7 - 3| = 3 + 4 là khoảng cách Manhattan (L_{1}), không phải khoảng cách Euclidean (L_{2})."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Áp dụng công thức khoảng cách Euclidean giữa hai điểm X(x_{1}, x_{2}) = (1, 7) và Y(y_{1}, y_{2}) = (4, 3):\n```math\nd(X, Y) = √((x_{1} - y_{1})^{2} + (x_{2} - y_{2})^{2}) = √((1 - 4)^{2} + (7 - 3)^{2}) = √(9 + 16) = √25 = 5\n```\nVậy đáp án đúng là 5 (phương án b).",
      "ref": "mlmlml.pdf, tr.8"
    },
    {
      "id": "e04-q09",
      "chapter": 8,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-04",
        "kmeans",
        "clustering"
      ],
      "dedupKey": "exam:e01-q07",
      "stem": "Những phát biểu nào sau đây SAI về thuật toán K-means",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "K-means không thể bị quá khớp (overfitting) do không có hàm lỗi nào được sử dụng cho huấn luyện",
          "why": "Phát biểu SAI (chọn): K-means tối thiểu hóa hàm lỗi SSE (distortion) và hoàn toàn có thể bị overfitting khi chọn số cụm K quá lớn (ví dụ K = N thì SSE = 0)."
        },
        {
          "id": "b",
          "text": "K-means có thể chịu kết quả học tồi (underfitting) khi tăng số lượng cụm",
          "why": "Phát biểu SAI (chọn): tăng số lượng cụm K làm mô hình phức tạp hơn (xu hướng overfitting), còn underfitting xảy ra khi K quá nhỏ."
        },
        {
          "id": "c",
          "text": "Khi số lượng cụm tăng, lỗi huấn luyện sẽ có thể giảm",
          "why": "Phát biểu ĐÚNG (không chọn): tăng K làm giá trị tối ưu của SSE trên tập huấn luyện giảm hoặc giữ nguyên."
        },
        {
          "id": "d",
          "text": "Hiệu năng của thuật toán K-means có thể thay đổi khi chạy các lần khác nhau với các khởi tạo tâm cụm khác nhau",
          "why": "Phát biểu ĐÚNG (không chọn): K-means chỉ hội tụ về cực tiểu địa phương nên kết quả phụ thuộc vào khởi tạo tâm cụm ban đầu."
        },
        {
          "id": "e",
          "text": "Hiệu năng của thuật toán K-means có thể phụ thuộc vào chọn độ đo khoảng cách giữa 2 điểm",
          "why": "Phát biểu ĐÚNG (không chọn): việc chọn độ đo khoảng cách ảnh hưởng trực tiếp tới hình dạng cụm và chất lượng phân cụm."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "b"
      ],
      "explanation": "K-means thực chất tối thiểu hóa hàm mục tiêu SSE (tổng bình phương khoảng cách từ các điểm tới tâm cụm) và khi tăng số cụm K thì lỗi huấn luyện giảm (xu hướng overfitting chứ không phải underfitting). Vì đề hỏi các phát biểu SAI, đáp án đúng là a và b.",
      "ref": "mlmlml.pdf, tr.9"
    },
    {
      "id": "e04-q10",
      "chapter": 5,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-04",
        "neural-network",
        "activation"
      ],
      "dedupKey": "exam:e01-q02",
      "stem": "Trong mạng nơ-ron, đâu là lợi ích của hàm kích hoạt ReLU so với hàm kích hoạt Sigmoid?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "ReLUs có thể sử dụng cho tầng đầu ra, trong khi hàm sigmoid thì không thể",
          "why": "Sai: hàm Sigmoid vẫn được dùng rất phổ biến ở tầng đầu ra cho bài toán phân lớp nhị phân."
        },
        {
          "id": "b",
          "text": "ReLUs chấp nhận tính toán lan truyền ngược gradient nhanh hơn",
          "why": "Đúng: đạo hàm của ReLU rất đơn giản (bằng 1 khi z > 0 và 0 khi z < 0), không bị bão hòa ở miền dương nên giảm tiêu biến đạo hàm và lan truyền ngược nhanh hơn Sigmoid."
        },
        {
          "id": "c",
          "text": "ReLUs chấp nhận mô hình học một đường quyết định phi tuyến",
          "why": "Sai: cả ReLU và Sigmoid đều là hàm kích hoạt phi tuyến nên đây không phải lợi ích riêng của ReLU so với Sigmoid."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Hàm ReLU(z) = max(0, z) có đạo hàm đơn giản (0 hoặc 1) và không bị bão hòa ở miền dương như Sigmoid, nhờ đó tránh được hiện tượng tiêu biến đạo hàm (vanishing gradient) và giúp tính toán lan truyền ngược (backpropagation) nhanh hơn.",
      "ref": "mlmlml.pdf, tr.10"
    }
  ]
});
