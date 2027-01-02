/* Sinh tự động từ quiz-json/02-it3190-final-exam.json bằng web/tools/build-exams.js, không sửa tay. */
DATA.addExam({
  "id": "exam-02",
  "title": "Đề thi cuối kỳ IT3190 (5 câu trích chụp)",
  "sourceFile": "IT3190-final-exam.pdf",
  "description": "Nguồn: IT3190-final-exam.pdf.",
  "questions": [
    {
      "id": "e02-q01",
      "chapter": 13,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-02",
        "overfitting",
        "regularization"
      ],
      "dedupKey": "exam:e01-q14",
      "stem": "Giả sử bạn huấn luyện một mô hình phân loại trên một tập huấn luyện gồm 10,000 điểm và thu được độ chính xác trên tập đó là 99%. Tuy nhiên, khi bạn gửi nó lên Kaggle thì thu được độ chính xác là 67%. Cách làm nào sau đây có khả năng giúp bạn tăng hiệu quả trên Kaggle?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Bỏ bớt dữ liệu một cách ngẫu nhiên khi huấn luyện",
          "why": "Sai: Mô hình đang bị học quá khớp (overfitting); bỏ bớt dữ liệu huấn luyện làm giảm cỡ mẫu và khiến overfitting nặng hơn."
        },
        {
          "id": "b",
          "text": "Dừng bước tối ưu tham số",
          "why": "Đúng (chọn): Dừng sớm quá trình tối ưu tham số (early stopping) giúp ngăn mô hình tiếp tục khớp theo nhiễu của tập huấn luyện và cải thiện khả năng tổng quát hóa."
        },
        {
          "id": "c",
          "text": "Đặt hệ số hiệu chỉnh (nếu có) bằng 0",
          "why": "Sai: Đặt hệ số hiệu chỉnh (regularization) λ = 0 sẽ tắt điều chuẩn, làm tăng độ phức tạp mô hình và khiến overfitting nghiêm trọng hơn."
        },
        {
          "id": "d",
          "text": "Huấn luyện trên nhiều dữ liệu hơn",
          "why": "Đúng (chọn): Bổ sung thêm dữ liệu huấn luyện là một trong những cách hiệu quả nhất để giảm phương sai (variance) và khắc phục overfitting."
        }
      ],
      "partial": true,
      "answer": [
        "b",
        "d"
      ],
      "explanation": "Độ chính xác trên tập huấn luyện rất cao (99%) nhưng trên tập kiểm tra Kaggle lại thấp (67%) là dấu hiệu điển hình của học quá khớp (overfitting / phương sai cao). Để cải thiện kết quả trên tập kiểm tra, ta có thể dừng sớm bước tối ưu tham số (early stopping, B) và huấn luyện trên nhiều dữ liệu hơn (D). Ngược lại, bỏ bớt dữ liệu (A) hay tắt điều chuẩn λ = 0 (C) đều làm overfitting tệ hơn.",
      "ref": "IT3190-final-exam.pdf, tr.1"
    },
    {
      "id": "e02-q02",
      "chapter": 7,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-02",
        "knn",
        "underfitting"
      ],
      "dedupKey": "exam:e01-q15",
      "stem": "Đối với giải thuật học láng giềng gần nhất, điều gì xảy ra nếu sử dụng một số lượng rất lớn các láng giềng gần nhất để đưa ra dự đoán?",
      "ext": true,
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Giải thuật học láng giềng gần nhất sẽ có xu hướng học quá khớp (overfitting)",
          "why": "Sai: k-NN chỉ có xu hướng quá khớp khi số láng giềng k rất nhỏ (ví dụ k = 1), không phải khi k rất lớn."
        },
        {
          "id": "b",
          "text": "Kết quả dự đoán sẽ có xu hướng trở nên chính xác hơn",
          "why": "Sai: Khi k quá lớn, biên quyết định bị làm mượt quá mức nên độ chính xác giảm mạnh do học chưa khớp."
        },
        {
          "id": "c",
          "text": "Kết quả dự đoán sẽ có xu hướng là hiển nhiên (trivial)",
          "why": "Đúng (chọn): Khi k tiến gần tới tổng số mẫu huấn luyện N, mô hình luôn dự đoán lớp chiếm đa số (phân lớp) hoặc giá trị trung bình toàn tập (hồi quy) cho mọi điểm đầu vào — một dự đoán hiển nhiên (hằng số)."
        },
        {
          "id": "d",
          "text": "Giải thuật học láng giềng gần nhất sẽ có xu hướng học chưa khớp (underfitting)",
          "why": "Đúng (chọn): Sử dụng k rất lớn làm tăng mạnh độ chệch (bias) và khiến mô hình quá đơn giản, dẫn đến học chưa khớp (underfitting)."
        }
      ],
      "partial": true,
      "answer": [
        "c",
        "d"
      ],
      "explanation": "Trong giải thuật k-NN, tăng số láng giềng k làm mô hình đơn giản hơn (bias tăng, variance giảm). Khi k rất lớn (gần bằng kích thước tập huấn luyện N), mô hình sẽ bị học chưa khớp (underfitting, D) và dự đoán trở nên hiển nhiên/tầm thường (trivial, C) vì hầu như luôn trả về lớp đa số (hoặc giá trị trung bình toàn cục) bất kể đầu vào.",
      "ref": "IT3190-final-exam.pdf, tr.2"
    },
    {
      "id": "e02-q03",
      "chapter": 4,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-02",
        "decision-tree",
        "overfitting"
      ],
      "dedupKey": "exam:e01-q18",
      "stem": "Vấn đề học quá khớp trong phương pháp học cây quyết định có thể được xử lý bằng cách ...",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "giảm số lượng các ví dụ huấn luyện",
          "why": "Sai: Giảm số ví dụ huấn luyện làm cây quyết định càng dễ khớp theo nhiễu và quá khớp nặng hơn."
        },
        {
          "id": "b",
          "text": "phát triển hoàn chỉnh (đầy đủ) cây quyết định",
          "why": "Sai: Phát triển đầy đủ cây mà không kèm bước cắt tỉa chính là nguyên nhân gây overfitting (hậu cắt tỉa chỉ hiệu quả khi có bước cắt tỉa sau đó)."
        },
        {
          "id": "c",
          "text": "ngừng sớm đối với quá trình phát triển cây quyết định",
          "why": "Đúng (chọn): Tiền cắt tỉa (pre-pruning / ngừng sớm) dừng mở rộng cây trước khi cây phân loại hoàn hảo dữ liệu huấn luyện để tránh khớp nhiễu."
        },
        {
          "id": "d",
          "text": "giảm số lượng các thuộc tính đầu vào",
          "why": "Sai (không phải kỹ thuật cắt tỉa đặc thù của cây quyết định): Giáo trình cây quyết định xử lý overfitting bằng ngừng sớm và hậu cắt tỉa (cây/luật); việc giảm tùy tiện số thuộc tính đầu vào có thể làm mất đặc trưng quan trọng."
        },
        {
          "id": "e",
          "text": "chuyển đổi cây quyết định thành một tập các luật, rồi tiến hành cắt tỉa các luật đó",
          "why": "Đúng (chọn): Hậu cắt tỉa luật (rule post-pruning) là một trong hai hướng cắt tỉa chuẩn cho cây quyết định để giảm overfitting."
        }
      ],
      "partial": true,
      "answer": [
        "c",
        "e"
      ],
      "explanation": "Theo bài giảng Cây quyết định (IT3190 / Tom Mitchell), hai nhóm phương pháp chính để tránh học quá khớp là: (1) ngừng sớm quá trình phát triển cây (pre-pruning, C), và (2) phát triển cây đầy đủ rồi hậu cắt tỉa (post-pruning), bao gồm cắt tỉa giảm lỗi trên cây hoặc chuyển cây thành tập luật rồi cắt tỉa các luật đó (rule post-pruning, E).",
      "ref": "IT3190-final-exam.pdf, tr.3"
    },
    {
      "id": "e02-q04",
      "chapter": 8,
      "type": "multi",
      "level": 1,
      "tags": [
        "exam-02",
        "clustering",
        "unsupervised"
      ],
      "dedupKey": "exam:e01-q19",
      "stem": "Những công việc nào dưới đây mà sử dụng phân cụm có thể là cách tiếp cận phù hợp?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Từ các kiểu sử dụng của người dùng trên một trang web, hãy xác định các nhóm người dùng khác nhau.",
          "why": "Đúng (chọn): Khám phá các nhóm người dùng tương đồng từ dữ liệu không gán nhãn là bài toán phân cụm (học không giám sát)."
        },
        {
          "id": "b",
          "text": "Cho trước dữ liệu lịch sử thời tiết, hãy dự đoán xem thời tiết ngày mai là nắng hay mưa.",
          "why": "Sai: Dự đoán nhãn rời rạc (nắng/mưa) từ dữ liệu lịch sử là bài toán phân lớp (học có giám sát), không phải phân cụm."
        },
        {
          "id": "c",
          "text": "Cho trước dữ liệu bán hàng từ một số lượng lớn sản phẩm trong siêu thị, hãy dự đoán doanh số bán hàng trong tương lai cho từng sản phẩm này.",
          "why": "Sai: Dự đoán giá trị số liên tục (doanh số) là bài toán hồi quy (học có giám sát), không phải phân cụm."
        },
        {
          "id": "d",
          "text": "Cho trước cơ sở dữ liệu về người dùng, tự động nhóm họ thành các phân khúc thị trường khác nhau.",
          "why": "Đúng (chọn): Tự động phân nhóm khách hàng thành các phân khúc thị trường là ứng dụng kinh điển của phân cụm."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "d"
      ],
      "explanation": "Phân cụm (clustering) thuộc học không giám sát, phù hợp khi cần tự động gom nhóm các đối tượng tương đồng mà chưa có nhãn định trước — như xác định nhóm người dùng web (A) và phân khúc thị trường (D). Dự đoán nắng/mưa (B) là bài toán phân lớp, còn dự đoán doanh số (C) là bài toán hồi quy.",
      "ref": "IT3190-final-exam.pdf, tr.4"
    },
    {
      "id": "e02-q05",
      "chapter": 1,
      "type": "multi",
      "level": 1,
      "tags": [
        "exam-02",
        "intro"
      ],
      "dedupKey": "exam:e01-q20",
      "stem": "Một máy học có thể",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Học một hàm mà có thể ánh xạ từ một vào tới một đầu ra",
          "why": "Đúng (chọn): Trong học có giám sát, mô hình học máy học một hàm ánh xạ từ không gian đầu vào X tới không gian đầu ra Y (nguyên văn đề ghi 'một vào')."
        },
        {
          "id": "b",
          "text": "Học từ một tập dữ liệu cho trước và sau đó tạo ra các phán đoán cho dữ liệu trong tương lai",
          "why": "Đúng (chọn): Đây là bản chất cốt lõi của học máy — học từ dữ liệu huấn luyện để tổng quát hóa và đưa ra phán đoán cho các quan sát mới."
        },
        {
          "id": "c",
          "text": "Học mà không cần dữ liệu",
          "why": "Sai: Học máy luôn cần dữ liệu (hoặc kinh nghiệm tương tác) để học mô hình."
        },
        {
          "id": "d",
          "text": "Phán đoán mà không cần học từ dữ liệu",
          "why": "Sai: Mô hình học máy phải học từ dữ liệu trước khi đưa ra dự đoán/phán đoán."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "b"
      ],
      "explanation": "Học máy xây dựng mô hình từ tập dữ liệu cho trước để học hàm ánh xạ đầu vào–đầu ra (A) và đưa ra phán đoán cho dữ liệu mới trong tương lai (B). Học máy không thể học hoặc đưa ra phán đoán có căn cứ mà không dựa trên dữ liệu (C, D sai).",
      "ref": "IT3190-final-exam.pdf, tr.5"
    }
  ]
});
