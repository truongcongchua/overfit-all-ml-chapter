/* Sinh tự động từ quiz-json/09-ml-test-121p.json bằng web/tools/build-exams.js, không sửa tay. */
DATA.addExam({
  "id": "exam-09",
  "title": "Tổng hợp đề thi và giải thích ML_test (121 trang, đã khử câu copy-paste trùng trong file)",
  "sourceFile": "Machine Learning and Data Mining - 3/ML_test.pdf",
  "description": "Nguồn: Machine Learning and Data Mining - 3/ML_test.pdf.",
  "questions": [
    {
      "id": "e09-q001",
      "chapter": 1,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "ml-overview"
      ],
      "dedupKey": "exam:e09-q001",
      "stem": "Chuỗi hành động nào sau đây là phù hợp nhất khi bạn muốn xây dựng một sản phẩm dựa trên Học máy?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Thu thập dữ liệu, tiền xử lý dữ liệu, đánh giá kết quả, mô hình hoá",
          "why": "Không thể đánh giá kết quả trước khi xây dựng mô hình (mô hình hoá)."
        },
        {
          "id": "b",
          "text": "Mô hình hoá, thu thập dữ liệu, tiền xử lý dữ liệu, đánh giá kết quả",
          "why": "Không thể mô hình hoá trước khi có dữ liệu và tiền xử lý dữ liệu."
        },
        {
          "id": "c",
          "text": "Thu thập dữ liệu, tiền xử lý dữ liệu, mô hình hoá, đánh giá kết quả",
          "why": "Đúng trình tự chuẩn của một quy trình xây dựng hệ thống Học máy."
        }
      ],
      "answer": [
        "c"
      ],
      "explanation": "Quy trình chuẩn khi xây dựng sản phẩm Học máy gồm: thu thập dữ liệu → tiền xử lý dữ liệu → mô hình hoá (huấn luyện mô hình) → đánh giá kết quả.",
      "ref": "ML_test.pdf, tr.1"
    },
    {
      "id": "e09-q002",
      "chapter": 1,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "ml-overview"
      ],
      "dedupKey": "exam:e01-q03",
      "stem": "Học máy (Machine Learning) cung cấp các phương pháp để phân tích dữ liệu, tạo các phán đoán cho các quan sát trong tương lai",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Đúng, nó còn cung cấp các phương pháp tăng tốc tính toán của máy tính",
          "why": "Sai: tăng tốc tính toán của máy tính không phải mục tiêu/nội dung của Học máy."
        },
        {
          "id": "b",
          "text": "Đúng",
          "why": "Đúng: mục đích chính của Học máy là học từ dữ liệu để dự đoán kết quả cho các quan sát trong tương lai."
        },
        {
          "id": "c",
          "text": "Sai, nó cung cấp các phương pháp tăng tốc tính toán của máy tính",
          "why": "Sai hoàn toàn về bản chất của Học máy."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Học máy tập trung vào việc học từ dữ liệu để tạo ra các phán đoán cho các quan sát mới trong tương lai, không phải cung cấp phương pháp tăng tốc tính toán phần cứng.",
      "ref": "ML_test.pdf, tr.1"
    },
    {
      "id": "e09-q003",
      "chapter": 13,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "overfitting"
      ],
      "dedupKey": "exam:e03-q07",
      "stem": "Hãy chọn phát biểu đúng về Quá khớp (Overfitting)",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Một hàm được gọi là bị quá khớp so với hàm khác nếu nó xấp xỉ kém chính xác hơn trên tập dữ liệu huấn luyện, nhưng chính xác hơn khi phán đoán các dữ liệu trong tương lai",
          "why": "Sai: đây là trường hợp ngược lại với quá khớp."
        },
        {
          "id": "b",
          "text": "Tất cả các lựa chọn khác là sai",
          "why": "Sai vì lựa chọn d đúng."
        },
        {
          "id": "c",
          "text": "Một hàm được gọi là bị quá khớp so với hàm khác nếu nó xấp xỉ kém chính xác hơn trên tập dữ liệu huấn luyện và phán đoán các dữ liệu trong tương lai kém chính xác hơn",
          "why": "Sai: đây là định nghĩa của kém khớp (underfitting)."
        },
        {
          "id": "d",
          "text": "Một hàm được gọi là bị quá khớp so với hàm khác nếu nó xấp xỉ chính xác hơn trên tập dữ liệu huấn luyện, nhưng kém chính xác hơn khi phán đoán các dữ liệu trong tương lai",
          "why": "Đúng định nghĩa quá khớp: khớp rất tốt trên tập huấn luyện nhưng tổng quát kém trên dữ liệu mới."
        }
      ],
      "answer": [
        "d"
      ],
      "explanation": "Quá khớp (overfitting) xảy ra khi một mô hình đạt độ chính xác cao hơn trên tập huấn luyện (học cả nhiễu) nhưng lại dự đoán kém chính xác hơn trên dữ liệu mới so với một mô hình khác.",
      "ref": "ML_test.pdf, tr.1"
    },
    {
      "id": "e09-q004",
      "chapter": 13,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "overfitting",
        "regularization"
      ],
      "dedupKey": "exam:e09-q004",
      "stem": "Kỹ thuật nào dưới đây có thể giúp giảm Overfitting?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Sử dụng Hiệu chỉnh (regularization), nhằm giới hạn lại không gian tìm kiếm của hàm cần học",
          "why": "Đúng: regularization thêm thành phần phạt độ phức tạp của mô hình để tránh quá khớp."
        },
        {
          "id": "b",
          "text": "Bỏ bớt dữ liệu nếu nó có kích cỡ quá lớn",
          "why": "Sai: bỏ bớt dữ liệu huấn luyện thường làm quá khớp nặng hơn."
        },
        {
          "id": "c",
          "text": "Thay đổi mô hình mới hoặc phương pháp học mới",
          "why": "Không phải kỹ thuật đặc trưng để giảm overfitting (đổi mô hình mới thậm chí có thể làm overfit nặng hơn nếu phức tạp hơn)."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Hiệu chỉnh (regularization) giới hạn độ phức tạp / không gian tìm kiếm của hàm cần học (như Ridge, Lasso), là kỹ thuật kinh điển giúp giảm overfitting.",
      "ref": "ML_test.pdf, tr.2"
    },
    {
      "id": "e09-q005",
      "chapter": 8,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "clustering",
        "k-means"
      ],
      "dedupKey": "exam:e09-q005",
      "stem": "K-means là",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "một thuật toán không giám sát làm việc trên dữ liệu không có nhãn",
          "why": "Đúng: K-means là thuật toán phân cụm thuộc học không giám sát, đầu vào là dữ liệu không có nhãn."
        },
        {
          "id": "b",
          "text": "một thuật toán giám sát làm việc trên dữ liệu có nhãn",
          "why": "Sai: K-means không phải học có giám sát."
        },
        {
          "id": "c",
          "text": "một thuật toán giám sát làm việc trên dữ liệu không có nhãn",
          "why": "Sai: học có giám sát cần dữ liệu có nhãn, và K-means là học không giám sát."
        },
        {
          "id": "d",
          "text": "một thuật toán không giám sát làm việc trên dữ liệu có nhãn",
          "why": "Sai: K-means không sử dụng nhãn lớp."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "K-means là thuật toán phân cụm (clustering) thuộc nhóm học không giám sát, hoạt động trên tập dữ liệu không có nhãn để gom các điểm tương đồng vào K cụm.",
      "ref": "ML_test.pdf, tr.2"
    },
    {
      "id": "e09-q006",
      "chapter": 8,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-09",
        "clustering",
        "k-means"
      ],
      "dedupKey": "exam:e01-q07",
      "stem": "Những phát biểu nào sau đây SAI về thuật toán K-means",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Hiệu năng của thuật toán K-means có thể thay đổi khi chạy các lần khác nhau với các khởi tạo tâm cụm khác nhau",
          "why": "Đúng (không chọn): K-means chỉ đảm bảo hội tụ về cực tiểu địa phương nên phụ thuộc vào khởi tạo tâm cụm."
        },
        {
          "id": "b",
          "text": "Hiệu năng của thuật toán K-means có thể phụ thuộc vào chọn độ đo khoảng cách giữa 2 điểm",
          "why": "Đúng (không chọn): độ đo khoảng cách ảnh hưởng trực tiếp đến việc gán cụm."
        },
        {
          "id": "c",
          "text": "K-means có thể chịu kết quả học tồi (underfitting) khi tăng số lượng cụm",
          "why": "SAI (chọn): tăng số lượng cụm K làm mô hình phức tạp hơn và có xu hướng overfitting, không phải underfitting."
        },
        {
          "id": "d",
          "text": "Khi số lượng cụm tăng, lỗi huấn luyện sẽ có thể giảm",
          "why": "Đúng (không chọn): tăng K giúp các điểm gần tâm cụm hơn nên tổng bình phương khoảng cách (lỗi huấn luyện) giảm."
        },
        {
          "id": "e",
          "text": "K-means không thể bị quá khớp (overfitting) do không có hàm lỗi nào được sử dụng cho huấn luyện",
          "why": "SAI (chọn): K-means tối ưu hàm lỗi tổng bình phương khoảng cách đến tâm cụm và có thể bị quá khớp khi K quá lớn (ví dụ K = N thì lỗi = 0)."
        }
      ],
      "partial": true,
      "answer": [
        "c",
        "e"
      ],
      "explanation": "Các phát biểu sai là c và e: tăng K trong K-means làm giảm lỗi huấn luyện nhưng tăng nguy cơ overfitting (không phải underfitting), và K-means có hàm mục tiêu rõ ràng (tổng bình phương khoảng cách đến tâm cụm). Lưu ý: ô chọn trên Moodle trong ảnh tích nhầm d, e; ghi chú đỏ bên dưới đã sửa đúng thành c, e.",
      "ref": "ML_test.pdf, tr.2"
    },
    {
      "id": "e09-q007",
      "chapter": 8,
      "type": "multi",
      "level": 1,
      "tags": [
        "exam-09",
        "clustering"
      ],
      "dedupKey": "exam:e01-q19",
      "stem": "Những công việc nào dưới đây mà sử dụng phân cụm có thể là cách tiếp cận phù hợp?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Cho trước cơ sở dữ liệu về người dùng, tự động nhóm họ thành các phân khúc thị trường khác nhau.",
          "why": "Đúng: phân khúc khách hàng không có nhãn trước là bài toán phân cụm điển hình."
        },
        {
          "id": "b",
          "text": "Cho trước dữ liệu bán hàng từ một số lượng lớn sản phẩm trong siêu thị, hãy dự đoán doanh số bán hàng trong tương lai cho từng sản phẩm này.",
          "why": "Sai: dự đoán giá trị liên tục (doanh số) là bài toán hồi quy (học có giám sát)."
        },
        {
          "id": "c",
          "text": "Cho trước dữ liệu lịch sử thời tiết, hãy dự đoán xem thời tiết ngày mai là nắng hay mưa.",
          "why": "Sai: dự đoán nhãn rời rạc nắng/mưa là bài toán phân loại (học có giám sát)."
        },
        {
          "id": "d",
          "text": "Từ các kiểu sử dụng của người dùng trên một trang web, hãy xác định các nhóm người dùng khác nhau.",
          "why": "Đúng: tìm các nhóm hành vi người dùng tương đồng là bài toán phân cụm."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "d"
      ],
      "explanation": "Phân cụm (clustering) phù hợp với các bài toán tự động gom nhóm đối tượng tương đồng khi chưa có nhãn (a và d). Bài toán b là hồi quy, bài toán c là phân loại.",
      "ref": "ML_test.pdf, tr.3"
    },
    {
      "id": "e09-q008",
      "chapter": 8,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "clustering",
        "k-means"
      ],
      "dedupKey": "exam:e09-q008",
      "stem": "K-means điều chỉnh số lượng cụm một cách tự động?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "True",
          "why": "Sai: K-means không tự động tìm số lượng cụm."
        },
        {
          "id": "b",
          "text": "False",
          "why": "Đúng: số lượng cụm K là siêu tham số phải được chỉ định trước khi chạy K-means."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Trong thuật toán K-means chuẩn, người dùng phải xác định trước số lượng cụm K; thuật toán không tự động điều chỉnh K.",
      "ref": "ML_test.pdf, tr.3"
    },
    {
      "id": "e09-q009",
      "chapter": 3,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-09",
        "linear-regression"
      ],
      "dedupKey": "exam:e03-q11",
      "stem": "Trong hồi quy tuyến tính, ta thường muốn tìm một hàm f(x; w) = w_{0} + w_{1} x_{1} + ... + w_{n} x_{n} từ không gian hàm F, trong đó w = (w_{0}, w_{1}, ..., w_{n}) thuộc một không gian tham số W. Ta có thể nói gì về F và W?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Chúng là một",
          "why": "Sai: F chứa các hàm số còn W chứa các vector tham số thực, là hai tập hợp khác bản chất."
        },
        {
          "id": "b",
          "text": "Chúng có thể giao nhau",
          "why": "Sai: một hàm số f: ℝ^{n} → ℝ không phải là một vector trong ℝ^{n+1}."
        },
        {
          "id": "c",
          "text": "Chúng không giao nhau",
          "why": "Đúng: tuy có tương ứng 1-1 giữa hàm tuyến tính và vector tham số, không gian hàm F và không gian tham số W là hai tập hợp rời nhau (không giao nhau)."
        },
        {
          "id": "d",
          "text": "Ta không thể nói chúng giao nhau hay không giao nhau",
          "why": "Sai: ta biết rõ bản chất phần tử của hai không gian nên biết chúng không giao nhau."
        }
      ],
      "answer": [
        "c"
      ],
      "explanation": "Không gian hàm F gồm các ánh xạ f(x; w) còn không gian tham số W ⊆ ℝ^{n+1} gồm các vector trọng số w. Dù tồn tại song ánh giữa chúng, hai tập hợp này không có phần tử chung nên không giao nhau. Lưu ý: ô chọn trên Moodle trong ảnh chọn nhầm a; dấu tích đỏ sửa đúng thành c.",
      "ref": "ML_test.pdf, tr.3"
    },
    {
      "id": "e09-q010",
      "chapter": 3,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-09",
        "linear-regression"
      ],
      "dedupKey": "exam:e09-q010",
      "stem": "Phát biểu nào dưới đây về hồi quy tuyến tính là ĐÚNG?\nA. Một mô hình hồi quy tuyến tính được học bằng cách lấy trung bình sai khác giữa hàm hồi quy và dữ liệu huấn luyện\nB. Một mô hình hồi quy tuyến tính có thể được học bằng cách cực tiểu hoá sự sai khác giữa hàm hồi quy và dữ liệu huấn luyện\nC. Hồi quy tuyến tính có thể được dùng cho các bài toán hồi quy và phân loại\nD. Hồi quy tuyến tính chỉ được dùng cho bài toán phân loại\nE. Hồi quy tuyến tính chỉ được dùng cho bài toán hồi quy",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "A và C",
          "why": "Sai vì A sai (không học bằng cách lấy trung bình sai khác có dấu)."
        },
        {
          "id": "b",
          "text": "A, B, C, D và E",
          "why": "Sai vì C, D, E mâu thuẫn nhau."
        },
        {
          "id": "c",
          "text": "B và C",
          "why": "Đúng: hồi quy tuyến tính được học bằng cực tiểu hoá sai khác (như RSS/MSE) và có thể dùng cho cả hồi quy lẫn phân loại (đặt ngưỡng trên đầu ra tuyến tính)."
        },
        {
          "id": "d",
          "text": "A và E",
          "why": "Sai vì cả A và E đều sai."
        },
        {
          "id": "e",
          "text": "B và E",
          "why": "Sai vì E sai: hồi quy tuyến tính vẫn có thể áp dụng cho bài toán phân loại (ví dụ phân loại nhị phân dùng ngưỡng)."
        },
        {
          "id": "f",
          "text": "A, B và C",
          "why": "Sai vì A sai."
        }
      ],
      "answer": [
        "c"
      ],
      "explanation": "B đúng vì phương pháp bình phương tối thiểu (OLS) cực tiểu hoá tổng bình phương sai khác (RSS). C đúng vì hồi quy tuyến tính có thể dùng cho cả hồi quy và phân loại (mã hoá nhãn lớp thành số và áp ngưỡng). Lưu ý: ô chọn trên Moodle trong ảnh chọn nhầm e; ghi chú đỏ đã sửa đúng thành c.",
      "ref": "ML_test.pdf, tr.4"
    },
    {
      "id": "e09-q011",
      "chapter": 3,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "linear-regression",
        "ols"
      ],
      "dedupKey": "exam:e09-q011",
      "stem": "Phương pháp bình phương tối thiểu học một hàm f(x) = w_{0} + w_{1} x_{1} + ... + w_{n} x_{n} từ một tập học có cỡ M bằng cách tìm véctơ w^{*} = (w_{0}^{*}, w_{1}^{*}, ..., w_{n}^{*}), trong đó",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "w^{*} = arg min_{w} Σ_{i=1}^{M} (y_{i} - w_{0} - w_{1} x_{i1} - ... - w_{n} x_{in})^{2}",
          "why": "Đúng công thức phương pháp bình phương tối thiểu (Ordinary Least Squares - OLS)."
        },
        {
          "id": "b",
          "text": "w^{*} = arg min_{w} Σ_{i=1}^{M} (y_{i} - w_{0} - w_{1} x_{i1} - ... - w_{n} x_{in})",
          "why": "Sai: thiếu bình phương nên sai số dương và âm triệt tiêu nhau và không bị chặn dưới."
        },
        {
          "id": "c",
          "text": "w^{*} = arg min_{w} Σ_{i=1}^{M} (y_{i} - w_{0} - w_{1} x_{i1} - ... - w_{n} x_{in})^{2} + λ ‖w‖_{2}^{2}",
          "why": "Sai: đây là hàm mục tiêu của hồi quy Ridge (có thành phần hiệu chỉnh L2)."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Phương pháp bình phương tối thiểu (OLS) tìm vector trọng số w^{*} cực tiểu hoá tổng bình phương phần dư (RSS) Σ_{i=1}^{M} (y_{i} - f(x_{i}))^{2}.",
      "ref": "ML_test.pdf, tr.4"
    },
    {
      "id": "e09-q012",
      "chapter": 3,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-09",
        "linear-regression",
        "ridge",
        "regularization"
      ],
      "dedupKey": "exam:e09-q012",
      "stem": "Hồi quy Ridge sẽ tìm w^{*} = arg min_{w} Σ_{i=1}^{M} (y_{i} - w_{0} - w_{1} x_{i1} - ... - w_{n} x_{in})^{2} + λ ‖w‖_{2}^{2} khi cần học một hàm từ một tập học {(x_{1}, y_{1}), ..., (x_{M}, y_{M})}. Tham số λ gợi ý điều gì?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "λ chẳng liên quan gì đến overfitting hay underfitting",
          "why": "Sai: λ điều khiển mức độ hiệu chỉnh, ảnh hưởng trực tiếp tới đánh đổi bias-variance."
        },
        {
          "id": "b",
          "text": "Khi λ → 0, hàm học được sẽ có xu hướng bị overfitting",
          "why": "Đúng: khi λ → 0, thành phần phạt biến mất, hồi quy Ridge trở về OLS không hiệu chỉnh nên dễ bị overfitting."
        },
        {
          "id": "c",
          "text": "Khi λ → +∞, hàm học được sẽ có xu hướng bị underfitting",
          "why": "Đúng: khi λ → +∞, trọng số bị ép tiến về 0 làm mô hình quá đơn giản nên bị underfitting."
        },
        {
          "id": "d",
          "text": "Khi λ → 0, hàm học được sẽ có xu hướng bị underfitting",
          "why": "Sai: ngược với bản chất của regularization."
        },
        {
          "id": "e",
          "text": "Khi λ → +∞, hàm học được sẽ có xu hướng bị overfitting",
          "why": "Sai: ngược với bản chất của regularization."
        }
      ],
      "partial": true,
      "answer": [
        "b",
        "c"
      ],
      "explanation": "Trong hồi quy Ridge, λ là hệ số phạt L2: λ → 0 làm mất hiệu chỉnh (dễ overfitting), còn λ → +∞ ép w → 0 (dễ underfitting). Lưu ý: ô chọn trên Moodle trong ảnh tích nhầm d, e; ghi chú đỏ đã sửa đúng thành b, c.",
      "ref": "ML_test.pdf, tr.5"
    },
    {
      "id": "e09-q013",
      "chapter": 7,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "model-selection"
      ],
      "dedupKey": "exam:e03-q43",
      "stem": "Phát biểu nào sau đây là phù hợp nhất về lựa chọn mô hình (model selection)?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Lựa chọn mô hình quan tâm đến việc tìm thiết đặt tốt nhất về bộ (siêu) tham số trong một mô hình khi huấn luyện nó từ một tập dữ liệu. Đôi khi nó cũng nói đến việc lựa chọn một trong số các mô hình đang có.",
          "why": "Đúng: model selection bao gồm chọn siêu tham số tối ưu cho một mô hình và/hoặc chọn mô hình tốt nhất giữa các ứng viên."
        },
        {
          "id": "b",
          "text": "Lựa chọn mô hình chỉ quan tâm đến việc lựa chọn một mô hình tốt nhất từ một tập đang có.",
          "why": "Sai vì quá hẹp: bỏ qua việc tinh chỉnh siêu tham số."
        },
        {
          "id": "c",
          "text": "Các phát biểu khác đều sai.",
          "why": "Sai vì a đúng."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Lựa chọn mô hình (model selection) bao gồm cả việc chọn bộ siêu tham số tốt nhất cho một họ mô hình lẫn việc so sánh, chọn ra mô hình tốt nhất trong nhiều mô hình ứng viên.",
      "ref": "ML_test.pdf, tr.5"
    },
    {
      "id": "e09-q014",
      "chapter": 7,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "model-evaluation"
      ],
      "dedupKey": "exam:e03-q20",
      "stem": "Đánh giá mô hình là",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "việc khám phá của chúng ta về một mô hình đã được học để tìm ra tri thức mới",
          "why": "Sai: đây là diễn giải mô hình / khám phá tri thức, không phải đánh giá hiệu quả mô hình."
        },
        {
          "id": "b",
          "text": "việc đánh giá hiệu quả (chất lượng) của một mô hình hoặc phương pháp phân tích dữ liệu, chỉ bằng cách sử dụng các kịch bản thực tế",
          "why": "Sai ở từ 'chỉ': có thể đánh giá trên cả dữ liệu thực tế lẫn dữ liệu mô phỏng."
        },
        {
          "id": "c",
          "text": "việc đánh giá hiệu quả (chất lượng) của một mô hình hoặc phương pháp phân tích dữ liệu, bằng cách sử dụng một hoặc nhiều tập dữ liệu",
          "why": "Đúng định nghĩa đánh giá mô hình trong môn học."
        }
      ],
      "answer": [
        "c"
      ],
      "explanation": "Đánh giá mô hình (model evaluation) là quá trình đo lường chất lượng/hiệu quả của một mô hình hoặc phương pháp phân tích dữ liệu trên một hoặc nhiều tập dữ liệu (thực tế hoặc mô phỏng).",
      "ref": "ML_test.pdf, tr.5"
    },
    {
      "id": "e09-q015",
      "chapter": 7,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-09",
        "model-evaluation",
        "imbalanced-data"
      ],
      "dedupKey": "exam:e05-q09",
      "stem": "Công việc của bạn yêu cầu xây dựng một bộ phân loại mà có thể phán đoán một email cho trước là thường hay rác. Tuy nhiên bạn chỉ có thể thu thập được một tập dữ liệu rất mất cân đối, trong đó có 99.9% là email rác. Độ đo nào sau đây bạn nên dùng để đánh giá hiệu quả của bộ phân loại?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Accuracy",
          "why": "Sai: với dữ liệu 99.9% email rác, mô hình luôn đoán 'rác' cũng đạt 99.9% accuracy nhưng vô dụng."
        },
        {
          "id": "b",
          "text": "Precision cho từng lớp",
          "why": "Đúng: Precision phản ánh độ chính xác trên các dự đoán của từng lớp, không bị đánh lừa bởi mất cân bằng."
        },
        {
          "id": "c",
          "text": "Trung bình bình phương lỗi (Mean squared error)",
          "why": "Sai: MSE là độ đo dành cho bài toán hồi quy, không phù hợp đánh giá phân loại mất cân bằng."
        },
        {
          "id": "d",
          "text": "Recall cho từng lớp",
          "why": "Đúng: Recall đo tỷ lệ phát hiện đúng của từng lớp (đặc biệt lớp thiểu số 0.1% email thường)."
        }
      ],
      "partial": true,
      "answer": [
        "b",
        "d"
      ],
      "explanation": "Khi tập dữ liệu phân loại rất mất cân bằng (99.9% lớp rác), Accuracy gây hiểu nhầm nghiêm trọng, còn MSE dùng cho hồi quy. Cần dùng Precision và Recall (hoặc F1) cho từng lớp.",
      "ref": "ML_test.pdf, tr.5"
    },
    {
      "id": "e09-q016",
      "chapter": 13,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-09",
        "overfitting",
        "model-selection"
      ],
      "dedupKey": "exam:e01-q14",
      "stem": "Giả sử bạn huấn luyện một mô hình phân loại trên một tập huấn luyện gồm 10,000 điểm và thu được độ chính xác trên tập đó là 99%. Tuy nhiên, khi bạn gửi nó lên Kaggle thì thu được độ chính xác là 67%. Cách làm nào sau đây có khả năng giúp bạn tăng hiệu quả trên Kaggle?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Dùng bước tối ưu/lựa chọn tham số",
          "why": "Đúng: lựa chọn siêu tham số (ví dụ qua cross-validation) giúp kiểm soát độ phức tạp và giảm overfitting."
        },
        {
          "id": "b",
          "text": "Đặt hệ số hiệu chỉnh (nếu có) bằng 0",
          "why": "Sai: tắt hiệu chỉnh sẽ làm overfitting nặng hơn."
        },
        {
          "id": "c",
          "text": "Huấn luyện trên nhiều dữ liệu hơn",
          "why": "Đúng: bổ sung thêm dữ liệu huấn luyện giúp mô hình tổng quát tốt hơn và giảm overfitting."
        },
        {
          "id": "d",
          "text": "Bỏ bớt dữ liệu một cách ngẫu nhiên khi huấn luyện",
          "why": "Sai: giảm dữ liệu huấn luyện khiến overfitting trầm trọng hơn."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "c"
      ],
      "explanation": "Độ chính xác train 99% nhưng test (Kaggle) chỉ 67% là dấu hiệu rõ rệt của overfitting. Các biện pháp hiệu quả là tối ưu/lựa chọn siêu tham số (a) và thu thập thêm dữ liệu huấn luyện (c). Lưu ý: ô chọn trên Moodle trong ảnh chỉ tích a; ghi chú đỏ sửa đúng thành a, c.",
      "ref": "ML_test.pdf, tr.6"
    },
    {
      "id": "e09-q017",
      "chapter": 7,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-09",
        "knn",
        "calculation"
      ],
      "dedupKey": "exam:e09-q017",
      "stem": "Xét tập học sau đây, trong đó x_{1} và x_{2} là các biến (thuộc tính) đầu vào và c_{1} và c_{2} là các nhãn lớp:\n| x_{1} | x_{2} | Class |\n|---|---|---|\n| -1 | 1 | c_{2} |\n| 0 | 1 | c_{1} |\n| 0 | 2 | c_{2} |\n| 1 | -1 | c_{2} |\n| 1 | 0 | c_{1} |\n| 1 | 2 | c_{1} |\n| 2 | 2 | c_{2} |\n| 2 | 3 | c_{1} |\n\nÁp dụng giải thuật học láng giềng gần nhất và hàm khoảng cách Euclid và sử dụng 3 láng giềng gần nhất, hãy xác định nhãn lớp cho ví dụ (x_{1} = 1, x_{2} = 1)?",
      "ext": true,
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Không xác định",
          "why": "Sai: 3 láng giềng gần nhất có khoảng cách bằng nhau (= 1) và đều thuộc lớp c_{1}, không có sự hoà."
        },
        {
          "id": "b",
          "text": "c_{2}",
          "why": "Sai: không có điểm nào trong 3 láng giềng gần nhất thuộc c_{2}."
        },
        {
          "id": "c",
          "text": "c_{1}",
          "why": "Đúng: cả 3 điểm gần nhất là (0,1), (1,0), (1,2) đều có khoảng cách bằng 1 và mang nhãn c_{1}."
        }
      ],
      "answer": [
        "c"
      ],
      "explanation": "Khoảng cách Euclid từ (1,1) tới 8 điểm lần lượt là: (-1,1): 2, (0,1): 1 (c_{1}), (0,2): √2 (c_{2}), (1,-1): 2 (c_{2}), (1,0): 1 (c_{1}), (1,2): 1 (c_{1}), (2,2): √2 (c_{2}), (2,3): √5 (c_{1}). Với k=3, 3 láng giềng gần nhất đều ở khoảng cách 1 và có nhãn c_{1} (3 phiếu c_{1}, 0 phiếu c_{2}) → nhãn dự đoán là c_{1}.",
      "ref": "ML_test.pdf, tr.6"
    },
    {
      "id": "e09-q018",
      "chapter": 6,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-09",
        "knn",
        "svm"
      ],
      "dedupKey": "exam:e09-q018",
      "stem": "Các ưu điểm của giải thuật học láng giềng gần nhất so với giải thuật máy vectơ hỗ trợ là ...",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Giải thuật học láng giềng gần nhất đòi hỏi ít thời gian tính toán hơn giải thuật máy vectơ hỗ trợ",
          "why": "Sai: khi dự đoán, k-NN phải tính khoảng cách tới toàn bộ tập huấn luyện nên tốn thời gian hơn nhiều so với SVM."
        },
        {
          "id": "b",
          "text": "Giải thuật học láng giềng gần nhất không tốn chi phí xây dựng (học) mô hình trong giai đoạn huấn luyện",
          "why": "Đúng: k-NN là thuật toán học lười (lazy learning), giai đoạn huấn luyện chỉ cần lưu trữ dữ liệu."
        },
        {
          "id": "c",
          "text": "Giải thuật học láng giềng gần nhất có thể là tối ưu Bayes với các điều kiện phù hợp",
          "why": "Đúng: khi số mẫu N → ∞, k → ∞ và k/N → 0, bộ phân loại k-NN hội tụ về độ lỗi tối ưu Bayes."
        },
        {
          "id": "d",
          "text": "Giải thuật học láng giềng gần nhất tốn ít chi phí hơn cho việc đưa ra dự đoán",
          "why": "Sai: chi phí dự đoán của k-NN rất cao (O(Nd)), tốn hơn SVM."
        },
        {
          "id": "e",
          "text": "Giải thuật học láng giềng gần nhất có độ chính xác cao hơn giải thuật máy vectơ hỗ trợ tuyến tính (linear SVM) trong thực tế",
          "why": "Sai: không có đảm bảo tổng quát này; trong thực tế SVM thường vượt trội k-NN ở dữ liệu nhiều chiều."
        }
      ],
      "partial": true,
      "answer": [
        "b",
        "c"
      ],
      "explanation": "Ưu điểm của k-NN so với SVM là không tốn chi phí huấn luyện (b) và có thể tiệm cận tối ưu Bayes trong điều kiện phù hợp (c). Lưu ý: ô chọn trên Moodle trong ảnh tích nhầm a, c; ghi chú đỏ ở trang 7 sửa đúng thành b, c.",
      "ref": "ML_test.pdf, tr.6"
    },
    {
      "id": "e09-q019",
      "chapter": 7,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-09",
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
          "why": "Sai: quá khớp xảy ra khi k quá nhỏ (ví dụ k=1), không phải khi k rất lớn."
        },
        {
          "id": "b",
          "text": "Kết quả dự đoán sẽ có xu hướng trở nên chính xác hơn",
          "why": "Sai: k quá lớn làm biên quyết định quá trơn, bỏ qua cấu trúc cục bộ và giảm độ chính xác."
        },
        {
          "id": "c",
          "text": "Kết quả dự đoán sẽ có xu hướng là hiển nhiên (trivial)",
          "why": "Đúng: khi k tiệm cận cỡ tập dữ liệu, mọi điểm đều bị gán về lớp đa số (hoặc giá trị trung bình toàn cục) — một dự đoán hiển nhiên."
        },
        {
          "id": "d",
          "text": "Giải thuật học láng giềng gần nhất sẽ có xu hướng học chưa khớp (underfitting)",
          "why": "Đúng: k quá lớn làm tăng độ lệch (bias) và dẫn đến học chưa khớp (underfitting)."
        }
      ],
      "partial": true,
      "answer": [
        "c",
        "d"
      ],
      "explanation": "Khi k rất lớn trong k-NN, tập láng giềng bao trùm gần hết dữ liệu nên mô hình có xu hướng dự đoán hiển nhiên theo lớp chiếm đa số (c) và bị học chưa khớp / underfitting (d). Lưu ý: ghi chú đỏ ở trang 7 chỉ ghi thiếu 'Đáp án: d' (bỏ sót c), trong khi ảnh ở trang 25 và 32 đánh dấu đủ cả c và d.",
      "ref": "ML_test.pdf, tr.7"
    },
    {
      "id": "e09-q020",
      "chapter": 7,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-09",
        "knn",
        "calculation"
      ],
      "dedupKey": "exam:e03-q17",
      "stem": "Xét tập học sau đây, trong đó x_{1} và x_{2} là các biến (thuộc tính) đầu vào và c_{1} và c_{2} là các nhãn lớp:\n| x_{1} | x_{2} | Class |\n|---|---|---|\n| -1 | 1 | c_{2} |\n| 0 | 1 | c_{1} |\n| 0 | 2 | c_{2} |\n| 1 | -1 | c_{2} |\n| 1 | 0 | c_{1} |\n| 1 | 2 | c_{1} |\n| 2 | 2 | c_{2} |\n| 2 | 3 | c_{1} |\n\nÁp dụng giải thuật học láng giềng gần nhất và hàm khoảng cách Euclid và sử dụng 7 láng giềng gần nhất, hãy xác định nhãn lớp cho ví dụ (x_{1} = 1, x_{2} = 1)?",
      "ext": true,
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "c_{1}",
          "why": "Sai: trong 7 láng giềng gần nhất chỉ có 3 điểm thuộc c_{1}."
        },
        {
          "id": "b",
          "text": "Không xác định",
          "why": "Sai: số phiếu giữa c_{2} (4) và c_{1} (3) không hoà nhau."
        },
        {
          "id": "c",
          "text": "c_{2}",
          "why": "Đúng: 7 điểm gần nhất loại điểm xa nhất (2,3) ở khoảng cách √5, còn lại 4 điểm c_{2} và 3 điểm c_{1}."
        }
      ],
      "answer": [
        "c"
      ],
      "explanation": "Sắp xếp 8 điểm theo khoảng cách Euclid tới (1,1): 3 điểm cách 1 (c_{1}, c_{1}, c_{1}), 2 điểm cách √2 (c_{2}, c_{2}), 2 điểm cách 2 (c_{2}, c_{2}), và điểm xa nhất (2,3) cách √5 (c_{1}). Với k=7, ta lấy 7 điểm đầu gồm 4 nhãn c_{2} và 3 nhãn c_{1} → dự đoán c_{2}.",
      "ref": "ML_test.pdf, tr.7"
    },
    {
      "id": "e09-q021",
      "chapter": 2,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "data-preprocessing",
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
          "why": "Sai: đây là mean."
        },
        {
          "id": "c",
          "text": "độ phân tách dữ liệu",
          "why": "Sai: đây là độ đo độ phân tán (variance, std, range)."
        },
        {
          "id": "d",
          "text": "giá trị nằm ở giữa",
          "why": "Sai: đây là median (trung vị)."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Trong thống kê mô tả, mode là giá trị xuất hiện nhiều lần nhất trong tập dữ liệu.",
      "ref": "ML_test.pdf, tr.8"
    },
    {
      "id": "e09-q022",
      "chapter": 2,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "data-preprocessing"
      ],
      "dedupKey": "exam:e07-q25",
      "stem": "Tiền xử lý dữ liệu có thể xem như",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "là quá trình quyết định định dạng về dữ liệu và thu thập dữ liệu",
          "why": "Sai: thu thập dữ liệu là bước đứng trước tiền xử lý."
        },
        {
          "id": "b",
          "text": "là quá trình biến đổi dữ liệu thô tới một dạng thích hợp để cho bước phân tích",
          "why": "Đúng định nghĩa tiền xử lý dữ liệu (data preprocessing)."
        },
        {
          "id": "c",
          "text": "phân tích một số tính chất chính của tập dữ liệu",
          "why": "Sai: đây là phân tích khám phá dữ liệu (EDA)."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Tiền xử lý dữ liệu là quá trình làm sạch, biến đổi, chuẩn hoá dữ liệu thô sang dạng phù hợp cho các bước phân tích và mô hình hoá phía sau.",
      "ref": "ML_test.pdf, tr.8"
    },
    {
      "id": "e09-q023",
      "chapter": 2,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-09",
        "data-preprocessing"
      ],
      "dedupKey": "exam:e09-q023",
      "stem": "Phát biểu nào sau đây sai?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Tiền xử lý giữ toàn bộ thông tin từ tập dữ liệu gốc",
          "why": "SAI (chọn): các bước như rời rạc hoá, giảm chiều, lấy mẫu hay loại ngoại lai thường làm mất một phần thông tin từ dữ liệu gốc."
        },
        {
          "id": "b",
          "text": "Tiền xử lý thường được yêu cầu trước bất kỳ một bước phân tích sâu hơn trên một tập dữ liệu cho trước",
          "why": "Đúng (không chọn): dữ liệu thô thường có nhiễu/thiếu nên cần tiền xử lý trước khi phân tích sâu."
        },
        {
          "id": "c",
          "text": "Tiền xử lý thường dẫn đến một số mất mát thông tin trên một tập dữ liệu cho trước",
          "why": "Đúng (không chọn): tiền xử lý thường đánh đổi một phần thông tin để dữ liệu sạch và gọn hơn."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Phát biểu a sai (nguyên văn ảnh viết 'dữ' thay vì 'giữ'): tiền xử lý dữ liệu thường dẫn đến một số mất mát thông tin (như khi giảm chiều, rời rạc hoá, làm mượt), chứ không giữ nguyên toàn bộ thông tin gốc. Lưu ý: cả ô chọn Moodle (c) và ghi chú đỏ (b) trong ảnh đều sai; đáp án đúng là a.",
      "ref": "ML_test.pdf, tr.8"
    },
    {
      "id": "e09-q024",
      "chapter": 10,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "probability",
        "uncertainty"
      ],
      "dedupKey": "exam:e09-q024",
      "stem": "Khi mô hình hoá dữ liệu, sự không chắc chắn có thể xuất hiện trong",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "những nơi đã được liệt kê trong các lựa chọn khác",
          "why": "Đúng: sự không chắc chắn xuất hiện ở cả dữ liệu thu thập (D), bộ tham số (Θ) và lớp mô hình (H)."
        },
        {
          "id": "b",
          "text": "bộ tham số của một mô hình (hàm) đã học được",
          "why": "Chưa đủ vì sự không chắc chắn còn xuất hiện ở lớp mô hình và dữ liệu."
        },
        {
          "id": "c",
          "text": "lớp mô hình (lớp hàm) đang dùng",
          "why": "Chưa đủ vì sự không chắc chắn còn xuất hiện ở tham số và dữ liệu."
        },
        {
          "id": "d",
          "text": "tập dữ liệu thu thập được",
          "why": "Chưa đủ vì sự không chắc chắn còn xuất hiện ở tham số và lớp mô hình."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Theo slide 'Sự không chắc chắn' (đính kèm ngay dưới câu hỏi), sự không chắc chắn có thể xuất hiện ở bất kỳ bước nào: do đo đạc/dữ liệu (D), tham số (Θ), và độ chính xác của lớp mô hình (H). Do câu hỏi chọn một đáp án nên đáp án đúng là a. Lưu ý: ô Moodle chọn nhầm c và ghi chú đỏ dưới cùng ghi nhầm 'b, c'.",
      "ref": "ML_test.pdf, tr.8"
    },
    {
      "id": "e09-q025",
      "chapter": 10,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "bayes",
        "probability"
      ],
      "dedupKey": "exam:e09-q025",
      "stem": "Xác suất hậu nghiệm (Posterior probability) nói đến",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "xác suất để một quan sát (sự kiện) xuất hiện khi biết trước một mô hình hoặc giả thuyết",
          "why": "Sai: đây là khả năng / hợp lý (likelihood) P(D | θ)."
        },
        {
          "id": "b",
          "text": "tri thức của một mô hình",
          "why": "Sai: không phải định nghĩa xác suất hậu nghiệm."
        },
        {
          "id": "c",
          "text": "xác suất của một mô hình hoặc giả thuyết khi cho trước (một tập) dữ liệu",
          "why": "Đúng: xác suất hậu nghiệm là P(θ | D)."
        }
      ],
      "answer": [
        "c"
      ],
      "explanation": "Theo định lý Bayes P(θ | D) = [P(D | θ)P(θ)]/[P(D)], xác suất hậu nghiệm P(θ | D) là xác suất của mô hình/giả thuyết θ khi đã quan sát được dữ liệu D. Lưu ý: ô Moodle chọn nhầm a; ghi chú đỏ đã sửa đúng thành c.",
      "ref": "ML_test.pdf, tr.9"
    },
    {
      "id": "e09-q026",
      "chapter": 10,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "bayes"
      ],
      "dedupKey": "exam:e01-q01",
      "stem": "Phân loại Bayes là",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Một lớp các thuật toán mà sử dụng information gain",
          "why": "Sai: Information Gain là tiêu chí của cây quyết định (ID3)."
        },
        {
          "id": "b",
          "text": "Một lớp các thuật toán mà sử dụng các tính toán về xác suất hậu nghiệm",
          "why": "Đúng: phân loại Bayes chọn lớp có xác suất hậu nghiệm P(c | x) lớn nhất."
        },
        {
          "id": "c",
          "text": "Một lớp các thuật toán mà sử dụng tính toán về tần suất xuất hiện của các giá trị thuộc tính trong tập huấn luyện",
          "why": "Sai: tần suất chỉ là một cách ước lượng thành phần likelihood/prior, không phải bản chất tổng quát của phân loại Bayes."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Phân loại Bayes sử dụng định lý Bayes để tính xác suất hậu nghiệm P(c | x) và chọn lớp cực đại hoá xác suất hậu nghiệm đó. Lưu ý: ô Moodle chọn nhầm c; ghi chú đỏ đã sửa đúng thành b.",
      "ref": "ML_test.pdf, tr.9"
    },
    {
      "id": "e09-q027",
      "chapter": 6,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-09",
        "svm"
      ],
      "dedupKey": "exam:e01-q29",
      "stem": "Những phát biểu nào sau đây là đúng về bài toán đối ngẫu và SVM?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Chúng ta sử dụng nhân tử Lagrange trong vấn đề tối ưu với ràng buộc bất đẳng thức tuyến tính",
          "why": "Đúng: bài toán gốc của SVM có hàm mục tiêu bậc 2 với các ràng buộc bất đẳng thức tuyến tính y_{i}(w^{T} x_{i} + b) ≥ 1 (hoặc ≥ 1 - ξ_{i})."
        },
        {
          "id": "b",
          "text": "Chúng ta sử dụng nhân tử Lagrange trong vấn đề tối ưu với ràng buộc bất đẳng thức bậc 2",
          "why": "Sai: ràng buộc của SVM là bất đẳng thức tuyến tính, không phải bậc 2."
        },
        {
          "id": "c",
          "text": "Khi giải quyết bài toán đối ngẫu của SVM, chúng ta chỉ cần tích vô hướng của x_{i} và x_{j} cho tất cả i, j, và không cần thông tin của x_{i}.",
          "why": "Đúng: bài toán đối ngẫu chỉ phụ thuộc vào ma trận tích vô hướng x_{i} · x_{j}, là cơ sở của kỹ thuật kernel."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "c"
      ],
      "explanation": "Bài toán gốc của SVM có ràng buộc bất đẳng thức tuyến tính (a đúng, b sai). Bài toán đối ngẫu chỉ cần các tích vô hướng x_{i} · x_{j} (c đúng). Lưu ý: ô Moodle trong ảnh tích nhầm b, c; ghi chú đỏ sửa đúng thành a, c.",
      "ref": "ML_test.pdf, tr.10"
    },
    {
      "id": "e09-q028",
      "chapter": 6,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-09",
        "svm",
        "overfitting"
      ],
      "dedupKey": "exam:e09-q028",
      "stem": "Nhắc lại hàm mục tiêu của soft-margin SVM có dạng ‖w‖^{2} + C Σ_{i} ξ_{i}. Giá trị nào của C rất có thể dẫn đến quá khớp (overfitting)?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "C = 100",
          "why": "Đúng: C càng lớn thì hình phạt cho các điểm vi phạm lề càng nặng, lề bị thu hẹp để cố khớp dữ liệu huấn luyện nên dễ overfitting."
        },
        {
          "id": "b",
          "text": "C = 0.001",
          "why": "Sai: C rất nhỏ ưu tiên lề rộng, dễ dẫn đến underfitting."
        },
        {
          "id": "c",
          "text": "C = 0.01",
          "why": "Sai: C nhỏ cho phép nhiều vi phạm lề hơn nên ít bị overfitting."
        },
        {
          "id": "d",
          "text": "C = 1",
          "why": "Sai: nhỏ hơn nhiều so với C = 100."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Trong soft-margin SVM, C càng lớn càng phạt nặng sai số huấn luyện ξ_{i}, khiến mô hình tiến gần hard-margin SVM, lề hẹp và nhạy cảm với nhiễu → dễ quá khớp nhất ở C = 100. Lưu ý: ô Moodle chọn nhầm b; ghi chú đỏ sửa đúng thành a.",
      "ref": "ML_test.pdf, tr.10"
    },
    {
      "id": "e09-q029",
      "chapter": 6,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "svm"
      ],
      "dedupKey": "exam:e09-q029",
      "stem": "SVM trực tiếp mang lại xác suất hậu nghiệm P(y = 1 | x) và P(y = 0 | x)",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "True",
          "why": "Sai: SVM chuẩn chỉ đưa ra khoảng cách có dấu tới siêu phẳng phân tách, không trực tiếp cho xác suất hậu nghiệm."
        },
        {
          "id": "b",
          "text": "False",
          "why": "Đúng: để có xác suất từ SVM cần bước hiệu chỉnh bổ sung như Platt scaling."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "SVM là mô hình phân biệt dựa trên lề (margin-based), chỉ trực tiếp tính hàm quyết định w^{T} x + b để phân lớp chứ không trực tiếp xuất ra xác suất hậu nghiệm P(y | x).",
      "ref": "ML_test.pdf, tr.10"
    },
    {
      "id": "e09-q030",
      "chapter": 6,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-09",
        "svm"
      ],
      "dedupKey": "exam:e09-q030",
      "stem": "Những phát biểu nào sau đây đúng về SVM?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Tăng tham số C hướng tới giảm lỗi huấn luyện",
          "why": "Đúng: C lớn phạt nặng các biến bù ξ_{i} nên ép giảm lỗi trên tập huấn luyện."
        },
        {
          "id": "b",
          "text": "Tăng tham số C hướng tới giảm lề",
          "why": "Đúng: ưu tiên giảm Σ ξ_{i} hơn giảm ‖w‖^{2} nên lề 2/‖w‖ có xu hướng thu hẹp."
        },
        {
          "id": "c",
          "text": "Hard-margin SVM là một trường hợp đặc biệt của soft-margin SVM khi C được cho bằng 0",
          "why": "Sai: Hard-margin SVM tương ứng với C → +∞ (không cho phép bất kỳ ξ_{i} > 0 nào), KHÔNG phải C = 0."
        },
        {
          "id": "d",
          "text": "Tăng tham số C hướng tới giảm nhạy cảm với (outliers)",
          "why": "Sai: tăng C làm mô hình nhạy cảm HƠN với ngoại lai (outliers)."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "b"
      ],
      "explanation": "Tăng C giúp giảm lỗi huấn luyện (a) và làm hẹp lề (b), đồng thời tăng nhạy cảm với outliers (d sai). Hard-margin SVM là giới hạn khi C → +∞, không phải C = 0 (c sai). Lưu ý: cả ô Moodle (a, c) và ghi chú đỏ (a, b, c) trong ảnh đều sai vì nhầm c là đúng.",
      "ref": "ML_test.pdf, tr.10"
    },
    {
      "id": "e09-q031",
      "chapter": 4,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "decision-tree"
      ],
      "dedupKey": "exam:e03-q27",
      "stem": "Với một cây quyết định học được, thì nhãn phân loại đối với 1 ví dụ mới được xác định bởi việc duyệt (đi theo) ...",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "đường đi có độ sâu lớn nhất trong cây",
          "why": "Sai: không chọn đường theo độ sâu."
        },
        {
          "id": "b",
          "text": "đường đi có độ sâu nhỏ nhất trong cây",
          "why": "Sai: không chọn đường theo độ sâu."
        },
        {
          "id": "c",
          "text": "một đường đi duy nhất trong cây",
          "why": "Đúng: bắt đầu từ nút gốc, tại mỗi nút trong mẫu rẽ theo đúng một nhánh tương ứng giá trị thuộc tính cho đến một nút lá duy nhất."
        },
        {
          "id": "d",
          "text": "tất cả các đường đi trong cây",
          "why": "Sai: mỗi ví dụ chỉ đi theo một đường duy nhất từ gốc đến lá."
        }
      ],
      "answer": [
        "c"
      ],
      "explanation": "Khi dự đoán cho một mẫu mới bằng cây quyết định, mẫu đi theo đúng một đường đi duy nhất từ nút gốc xuống một nút lá dựa trên các điều kiện kiểm tra thuộc tính. Lưu ý: ô Moodle chọn nhầm b; ghi chú đỏ sửa đúng thành c.",
      "ref": "ML_test.pdf, tr.11"
    },
    {
      "id": "e09-q032",
      "chapter": 4,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "decision-tree"
      ],
      "dedupKey": "exam:e09-q032",
      "stem": "Trong quá trình phát triển cây quyết định cho bài toán phân loại, độ phân biệt (discriminativeness) được dùng để lựa chọn thuộc tính kiểm tra cho 1 nút trung gian. Một thuộc tính có độ phân biệt cao ...",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "nhằm giảm độ hỗn tạp của tập học khi được phân chia vào các nhánh mới.",
          "why": "Đúng: thuộc tính có độ phân biệt cao (như Information Gain cao) làm giảm mạnh độ hỗn tạp (Entropy/Gini) ở các nút con."
        },
        {
          "id": "b",
          "text": "nhằm tăng độ hỗn tạp của tập học khi được phân chia vào các nhánh mới.",
          "why": "Sai: ngược mục tiêu xây dựng cây quyết định."
        },
        {
          "id": "c",
          "text": "nhằm giảm độ phân biệt (discriminativeness) của tập học khi được phân chia vào các nhánh mới.",
          "why": "Sai: phát biểu vô nghĩa/ngược bản chất."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Thuộc tính kiểm tra tốt (độ phân biệt cao) sẽ phân chia tập dữ liệu tại nút thành các tập con thuần nhất hơn, tức làm giảm độ hỗn tạp (impurity/entropy).",
      "ref": "ML_test.pdf, tr.11"
    },
    {
      "id": "e09-q033",
      "chapter": 4,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-09",
        "decision-tree",
        "overfitting"
      ],
      "dedupKey": "exam:e01-q18",
      "stem": "Vấn đề học quá khớp trong phương pháp học cây quyết định có thể được xử lý bằng cách ...",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "ngừng sớm đối với quá trình phát triển cây quyết định",
          "why": "Đúng: cắt tỉa trước (pre-pruning) bằng cách dừng chia nhánh sớm giúp tránh cây quá sâu."
        },
        {
          "id": "b",
          "text": "phát triển hoàn chỉnh (đầy đủ) cây quyết định",
          "why": "Sai: phát triển cây đầy đủ chính là nguyên nhân gây quá khớp."
        },
        {
          "id": "c",
          "text": "giảm số lượng các ví dụ huấn luyện",
          "why": "Sai: ít dữ liệu huấn luyện càng dễ bị quá khớp."
        },
        {
          "id": "d",
          "text": "giảm số lượng các thuộc tính đầu vào",
          "why": "Không phải hai kỹ thuật xử lý quá khớp tiêu chuẩn của cây quyết định được dạy trong bài (pre-pruning và post-pruning/rule pruning)."
        },
        {
          "id": "e",
          "text": "chuyển đổi cây quyết định thành một tập các luật, rồi tiến hành cắt tỉa các luật đó",
          "why": "Đúng: đây là kỹ thuật cắt tỉa luật sau (rule post-pruning)."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "e"
      ],
      "explanation": "Hai hướng xử lý quá khớp kinh điển cho cây quyết định là ngừng sớm quá trình phát triển cây (pre-pruning, a) và cắt tỉa sau, trong đó có chuyển cây thành tập luật rồi cắt tỉa luật (rule post-pruning, e).",
      "ref": "ML_test.pdf, tr.11"
    },
    {
      "id": "e09-q034",
      "chapter": 13.1,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-09",
        "random-forest",
        "ensemble"
      ],
      "dedupKey": "exam:e09-q034",
      "stem": "Những phát biểu nào sau đây là SAI?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Để đạt độ chính xác cao hơn, rừng ngẫu nhiên cần thực hiện việc cắt tỉa (pruning) đối với các cây để giảm bớt vấn đề học quá khớp",
          "why": "SAI (chọn): Random Forest cố ý phát triển các cây đầy đủ mà KHÔNG cắt tỉa, sau đó lấy trung bình/bỏ phiếu để giảm phương sai."
        },
        {
          "id": "b",
          "text": "Các cây quyết định riêng lẻ có thể không tốt trong dự đoán, nhưng sự kết hợp đơn giản của chúng có thể mạnh hơn nhiều",
          "why": "Đúng (không chọn): đây là nguyên lý cốt lõi của học kết hợp (ensemble/Random Forest)."
        },
        {
          "id": "c",
          "text": "Rừng ngẫu nhiên (Random forest) kết hợp các cây học quá khớp khác nhau để xử lý vấn đề học quá khớp",
          "why": "Đúng (không chọn): mỗi cây không cắt tỉa có phương sai cao (quá khớp trên mẫu bootstrap của nó), nhưng kết hợp nhiều cây ít tương quan giúp giảm mạnh phương sai và khắc phục quá khớp."
        },
        {
          "id": "d",
          "text": "Rừng ngẫu nhiên kết hợp các cây học quá khớp khác nhau để xử lý vấn đề học chưa khớp (underfitting)",
          "why": "SAI (chọn): Random Forest (bagging) chủ yếu giảm phương sai (overfitting), không phải để xử lý underfitting."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "d"
      ],
      "explanation": "Phát biểu a sai vì Random Forest không cắt tỉa các cây thành phần; phát biểu d sai vì Random Forest giải quyết vấn đề quá khớp (variance), không phải chưa khớp (underfitting). Lưu ý: ghi chú đỏ trong ảnh đánh dấu sai cả c ('Đáp án: a, c, d'), thực tế c là phát biểu ĐÚNG nên chỉ chọn a, d.",
      "ref": "ML_test.pdf, tr.11"
    },
    {
      "id": "e09-q035",
      "chapter": 8,
      "type": "multi",
      "level": 1,
      "tags": [
        "exam-09",
        "clustering",
        "k-means"
      ],
      "dedupKey": "exam:e03-q37",
      "stem": "Thuật toán K-means",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "có thể hội tụ tới các nghiệm khác nhau, phụ thuộc vào cách khởi tạo tâm cụm",
          "why": "Đúng: K-means tìm cực tiểu địa phương nên kết quả phụ thuộc khởi tạo."
        },
        {
          "id": "b",
          "text": "luôn hội tụ tới một cách phân cụm duy nhất",
          "why": "Sai: mâu thuẫn với a."
        },
        {
          "id": "c",
          "text": "nhạy cảm với dữ liệu ngoại lai (outliers)",
          "why": "Đúng: tâm cụm tính bằng trung bình cộng nên bị kéo lệch mạnh bởi ngoại lai."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "c"
      ],
      "explanation": "K-means phụ thuộc vào khởi tạo tâm cụm (a) và nhạy cảm với ngoại lai vì sử dụng trung bình cộng và khoảng cách bình phương (c). Lưu ý: ô Moodle trong ảnh tích nhầm b, c; ghi chú đỏ sửa đúng thành a, c.",
      "ref": "ML_test.pdf, tr.12"
    },
    {
      "id": "e09-q036",
      "chapter": 1,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "ml-overview"
      ],
      "dedupKey": "exam:e09-q036",
      "stem": "Sự khác nhau giữa học có giám sát và không giám sát ở đâu?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Ở mục tiêu của thuật toán học, vì học không giám sát thường không thực hiện phán đoán nào cả",
          "why": "Sai: học không giám sát vẫn có thể gán cụm/phát hiện bất thường cho dữ liệu mới."
        },
        {
          "id": "b",
          "text": "Ở cách chúng ta huấn luyện một mô hình, học có giám sát đòi hỏi chúng ta phải cung cấp hướng dẫn chi tiết tại mỗi bước để máy có thể học",
          "why": "Sai: học có giám sát không yêu cầu hướng dẫn từng bước mà cung cấp cặp (đầu vào, nhãn)."
        },
        {
          "id": "c",
          "text": "Ở tập dữ liệu huấn luyện, học có giám sát thường yêu cầu biết nhãn hoặc đầu ra cho mỗi quan sát cho giai đoạn huấn luyện",
          "why": "Đúng: điểm khác biệt cốt lõi là dữ liệu huấn luyện có nhãn (có giám sát) hay không có nhãn (không giám sát)."
        },
        {
          "id": "d",
          "text": "Ở kiểu đầu ra, vì nó thường là các số thực trong học có giám sát",
          "why": "Sai: học có giám sát gồm cả phân loại (nhãn rời rạc) và hồi quy (số thực)."
        }
      ],
      "answer": [
        "c"
      ],
      "explanation": "Khác biệt cơ bản giữa học có giám sát và không giám sát nằm ở tập dữ liệu huấn luyện: học có giám sát cần biết nhãn/đầu ra cho từng mẫu huấn luyện, còn học không giám sát thì không.",
      "ref": "ML_test.pdf, tr.12"
    },
    {
      "id": "e09-q037",
      "chapter": 3,
      "type": "multi",
      "level": 3,
      "tags": [
        "exam-09",
        "linear-regression",
        "overfitting"
      ],
      "dedupKey": "exam:e09-q037",
      "stem": "Xét một mô hình hồi quy tuyến tính. Sau khi cực tiểu hoá hàm lỗi thực nghiệm, ta sẽ thu được một hàm f^{*}(x) mà có lỗi thực nghiệm là 0. Phát biểu nào sau đây là SAI?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "f^{*}(x) có thể bị underfitting",
          "why": "SAI (chọn): lỗi thực nghiệm bằng 0 nghĩa là mô hình khớp hoàn hảo tập huấn luyện, không thể gọi là kém khớp (underfitting)."
        },
        {
          "id": "b",
          "text": "f^{*}(x) có thể bị overfitting",
          "why": "Đúng (không chọn): nếu số tham số lớn so với số mẫu, lỗi train = 0 rất dễ là do quá khớp."
        },
        {
          "id": "c",
          "text": "f^{*}(x) có thể có khả năng tổng quát hoá cao",
          "why": "Đúng (không chọn): nếu dữ liệu thật tuân theo đúng quan hệ tuyến tính không nhiễu thì f^{*}(x) tổng quát rất tốt."
        },
        {
          "id": "d",
          "text": "f^{*}(x) có khả năng tổng quát cao nhất trong lớp hàm dạng tuyến tính",
          "why": "SAI (chọn): lỗi thực nghiệm bằng 0 không đảm bảo lỗi tổng quát nhỏ nhất (một hàm tuyến tính khác có hiệu chỉnh có thể tổng quát tốt hơn khi dữ liệu có nhiễu)."
        },
        {
          "id": "e",
          "text": "f^{*}(x) có thể có khả năng tổng quát hoá tệ",
          "why": "Đúng (không chọn): nếu bị overfitting thì khả năng tổng quát hoá sẽ rất tệ."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "d"
      ],
      "explanation": "Lỗi thực nghiệm bằng 0 loại trừ khả năng underfitting (a sai), đồng thời không đảm bảo khả năng tổng quát cao nhất trong lớp hàm tuyến tính (d sai). Mô hình vẫn có thể tổng quát tốt (nếu dữ liệu thật tuyến tính sạch) hoặc overfit/tổng quát tệ (nếu nhiều nhiễu/ít mẫu). Lưu ý: ô Moodle trong ảnh tích nhầm a, c, d (c là phát biểu ĐÚNG, không chọn).",
      "ref": "ML_test.pdf, tr.12"
    },
    {
      "id": "e09-q038",
      "chapter": 7,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "model-evaluation",
        "model-selection"
      ],
      "dedupKey": "exam:e01-q39",
      "stem": "Phát biểu nào sau đây là SAI?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Đánh giá mô hình và lựa chọn mô hình trong Học máy là hai thứ độc lập với nhau",
          "why": "SAI (chọn): lựa chọn mô hình phải dựa trên đánh giá hiệu quả của các mô hình/siêu tham số ứng viên, nên hai bước này gắn chặt với nhau."
        },
        {
          "id": "b",
          "text": "Lựa chọn mô hình là một bước bắt buộc khi muốn so sánh nhiều mô hình (hoặc phương pháp) học máy khác nhau",
          "why": "Đúng (không chọn): khi so sánh nhiều mô hình cần có bước lựa chọn mô hình (chọn siêu tham số phù hợp cho từng mô hình)."
        },
        {
          "id": "c",
          "text": "Đánh giá mô hình thường yêu cầu thực hiện bước lựa chọn mô hình",
          "why": "Đúng (không chọn): trước khi đánh giá cuối cùng trên tập test thường cần thực hiện lựa chọn mô hình/siêu tham số."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Đánh giá mô hình và lựa chọn mô hình có mối liên hệ chặt chẽ (lựa chọn mô hình dựa vào kết quả đánh giá trên tập validation/CV), không phải hai thứ độc lập nhau.",
      "ref": "ML_test.pdf, tr.12"
    },
    {
      "id": "e09-q039",
      "chapter": 7,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "knn"
      ],
      "dedupKey": "exam:e09-q039",
      "stem": "Trong 2 giai đoạn huấn luyện và dự đoán, thì giải thuật học láng giềng gần nhất tốn chi phí tính toán nhiều hơn cho giai đoạn nào?",
      "ext": true,
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Cho giai đoạn dự đoán",
          "why": "Đúng: k-NN hầu như không tính toán khi huấn luyện (chỉ lưu dữ liệu), toàn bộ chi phí tính khoảng cách và tìm k láng giềng nằm ở giai đoạn dự đoán."
        },
        {
          "id": "b",
          "text": "Cho giai đoạn huấn luyện",
          "why": "Sai: k-NN là thuật toán học lười (lazy learning)."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "k-NN không xây dựng mô hình tham số trong lúc huấn luyện mà chỉ lưu trữ tập huấn luyện; chi phí tính toán tập trung ở giai đoạn dự đoán. Lưu ý: ô Moodle chọn nhầm b; ghi chú đỏ sửa đúng thành a.",
      "ref": "ML_test.pdf, tr.13"
    },
    {
      "id": "e09-q040",
      "chapter": 3,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "linear-regression"
      ],
      "dedupKey": "exam:e07-q21",
      "stem": "Trong mô hình hồi quy tuyến tính, hàm f(x) cần tìm là hàm tuyến tính theo đầu vào x",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Đúng",
          "why": "Sai: Có thể dùng hàm cơ sở phi tuyến φ(x) (vd hồi quy đa thức) mà vẫn là mô hình hồi quy tuyến tính (tuyến tính theo trọng số w)."
        },
        {
          "id": "b",
          "text": "Sai",
          "why": "Đúng: Hồi quy tuyến tính chỉ yêu cầu hàm tuyến tính theo bộ tham số w, không bắt buộc tuyến tính theo đầu vào x (có thể dùng đặc trưng phi tuyến φ(x) như đa thức)."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Mô hình hồi quy tuyến tính (linear regression) tuyến tính theo các tham số w, không nhất thiết tuyến tính theo biến đầu vào x (ví dụ hồi quy đa thức w_{0} + w_{1}x + w_{2}x^{2} vẫn là mô hình tuyến tính). Do đó phát biểu là Sai.",
      "ref": "ML_test.pdf, tr.14"
    },
    {
      "id": "e09-q041",
      "chapter": 2,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "data-preprocessing"
      ],
      "dedupKey": "exam:e03-q31",
      "stem": "Rời rạc hoá dữ liệu (Data discretization) là",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "chuyển đổi từ liên tục thành rời rạc",
          "why": "Đúng: rời rạc hoá chia miền giá trị liên tục thành các khoảng/nhãn rời rạc."
        },
        {
          "id": "b",
          "text": "chuyển đổi dữ liệu từ rời rạc thành liên tục",
          "why": "Sai: ngược với khái niệm rời rạc hoá."
        },
        {
          "id": "c",
          "text": "tìm loại lai (outliers)",
          "why": "Sai: đây là phát hiện ngoại lai."
        },
        {
          "id": "d",
          "text": "mở rộng dữ liệu (scale up data)",
          "why": "Sai: không phải định nghĩa rời rạc hoá."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Rời rạc hoá dữ liệu (data discretization) là quá trình chuyển đổi các thuộc tính liên tục sang dạng rời rạc (theo các khoảng giá trị).",
      "ref": "ML_test.pdf, tr.14"
    },
    {
      "id": "e09-q042",
      "chapter": 4,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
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
          "why": "Sai: ID3 dùng Entropy và Information Gain nên không dùng cho bài toán hồi quy."
        },
        {
          "id": "b",
          "text": "có thể dùng cho bài toán phân loại",
          "why": "Đúng: ID3 được thiết kế riêng cho bài toán phân loại với thuộc tính rời rạc."
        },
        {
          "id": "c",
          "text": "có thể dùng cho cả bài toán phân loại và bài toán hồi quy",
          "why": "Sai: CART mới dùng cho cả phân loại và hồi quy, còn ID3 chỉ dùng cho phân loại."
        },
        {
          "id": "d",
          "text": "không thể dùng cho cả bài toán phân loại cũng như bài toán hồi quy",
          "why": "Sai vì ID3 dùng cho phân loại."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Giải thuật ID3 sử dụng Entropy và Information Gain để chọn thuộc tính chia nhánh, chỉ áp dụng cho bài toán phân loại (classification). Lưu ý: ảnh tô vàng nhầm a và gạch đỏ nhầm c; đáp án đúng là b.",
      "ref": "ML_test.pdf, tr.15"
    },
    {
      "id": "e09-q043",
      "chapter": 12,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "association-rules",
        "apriori"
      ],
      "dedupKey": "exam:e01-q34",
      "stem": "Giả sử rằng chúng ta có một cơ sở dữ liệu, trong đó mỗi giao dịch chứa cả tên và giá của từng item. Thông tin về giá có ảnh hưởng đến chất lượng của thuật toán Apriori không?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "True",
          "why": "Sai: thuật toán Apriori chuẩn không sử dụng giá tiền của item."
        },
        {
          "id": "b",
          "text": "False",
          "why": "Đúng: Apriori chỉ dựa trên sự có mặt hay không của các item trong giao dịch để đếm support và tính confidence."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Thuật toán Apriori khai phá tập phổ biến và luật kết hợp dựa trên tần suất xuất hiện (support/confidence) của tên item trong các giao dịch, không xét thuộc tính giá của item. Lưu ý: ảnh tô vàng nhầm True; gạch đỏ sửa đúng thành False.",
      "ref": "ML_test.pdf, tr.15"
    },
    {
      "id": "e09-q044",
      "chapter": 7,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "model-evaluation",
        "confusion-matrix",
        "calculation"
      ],
      "dedupKey": "exam:e07-q29",
      "stem": "Giả sử có ma trận nhầm lẫn dưới đây. Độ chính xác của bộ phân loại là bao nhiêu nếu nó phán đoán một người có mua máy tính hay không?\n| | Buy_computer = yes | Buy_computer = no | Total |\n|---|---|---|---|\n| Buy_computer = yes | 6954 | 46 | 7000 |\n| Buy_computer = no | 412 | 2588 | 3000 |\n| Total | 7366 | 2634 | 10000 |",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "(6954 + 46)/10000",
          "why": "Sai: đây chỉ là tỷ lệ tổng hàng 1 (7000/10000)."
        },
        {
          "id": "b",
          "text": "(6954 + 412)/10000",
          "why": "Sai: đây chỉ là tỷ lệ tổng cột 1 (7366/10000)."
        },
        {
          "id": "c",
          "text": "(6954 + 2588)/10000",
          "why": "Đúng: Accuracy = (TP + TN) / Total = (6954 + 2588) / 10000 = 0.9542."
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
      "explanation": "Độ chính xác (Accuracy) bằng tổng các phần tử trên đường chéo chính (dự đoán đúng: TP = 6954, TN = 2588) chia cho tổng số mẫu (10000): (6954 + 2588)/10000 = 95.42%.",
      "ref": "ML_test.pdf, tr.16"
    },
    {
      "id": "e09-q045",
      "chapter": 10,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "probability"
      ],
      "dedupKey": "exam:e03-q04",
      "stem": "Một biến quan sát được có thể biểu diễn",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "bất kể thứ gì",
          "why": "Sai: biến quan sát được không biểu diễn những biến ẩn không thể quan sát."
        },
        {
          "id": "b",
          "text": "một sự kiện mà có thể quan sát được hoặc không",
          "why": "Sai: biến quan sát được phải quan sát/đo lường được trong thực tế."
        },
        {
          "id": "c",
          "text": "một sự kiện mà không thể quan sát được",
          "why": "Sai: đây là biến ẩn (hidden/latent variable)."
        },
        {
          "id": "d",
          "text": "một sự kiện mà có thể quan sát được trong thực tế",
          "why": "Đúng định nghĩa biến quan sát được (observable variable)."
        }
      ],
      "answer": [
        "d"
      ],
      "explanation": "Biến quan sát được (observable variable) dùng để biểu diễn một sự kiện hoặc đại lượng có thể quan sát, đo đạc trực tiếp trong thực tế.",
      "ref": "ML_test.pdf, tr.16"
    },
    {
      "id": "e09-q046",
      "chapter": 4,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "decision-tree"
      ],
      "dedupKey": "exam:e03-q03",
      "stem": "Cây quyết định ...",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "là một phương pháp học có giám sát",
          "why": "Đúng: học cây quyết định cần dữ liệu huấn luyện có nhãn (phân loại hoặc hồi quy)."
        },
        {
          "id": "b",
          "text": "không phải là phương pháp học có giám sát và cũng không phải phương pháp học không giám sát",
          "why": "Sai: cây quyết định thuộc học có giám sát."
        },
        {
          "id": "c",
          "text": "là một phương pháp học không giám sát",
          "why": "Sai: cây quyết định cần nhãn đầu ra để tính độ hỗn tạp/lỗi."
        },
        {
          "id": "d",
          "text": "là phương pháp học có giám sát và cũng là phương pháp học không giám sát",
          "why": "Sai: cây quyết định chuẩn là phương pháp học có giám sát."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Cây quyết định (Decision Tree) là phương pháp học có giám sát, sử dụng nhãn mục tiêu để chọn thuộc tính phân nhánh. Lưu ý: ảnh tô vàng nhầm b; dấu tích xanh/đỏ đã sửa đúng thành a.",
      "ref": "ML_test.pdf, tr.16"
    },
    {
      "id": "e09-q047",
      "chapter": 6,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "svm"
      ],
      "dedupKey": "exam:e01-q05",
      "stem": "Trong hard-margin SVM cho dữ liệu phân tách tuyến tính, các vector hỗ trợ nằm",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "nằm ở vùng giữa đường phân tách âm hoặc đường phân tách dương",
          "why": "Sai: trong hard-margin SVM không có điểm nào nằm bên trong vùng lề."
        },
        {
          "id": "b",
          "text": "trên đường phân tách âm",
          "why": "Chưa đủ: vector hỗ trợ tồn tại trên cả hai biên âm và dương."
        },
        {
          "id": "c",
          "text": "trên đường phân tách dương",
          "why": "Chưa đủ: vector hỗ trợ tồn tại trên cả hai biên âm và dương."
        },
        {
          "id": "d",
          "text": "trên đường phân tách âm hoặc đường phân tách dương",
          "why": "Đúng: các vector hỗ trợ thoả mãn y_{i}(w^{T} x_{i} + b) = 1, tức nằm trên siêu phẳng biên âm (-1) hoặc biên dương (+1)."
        }
      ],
      "answer": [
        "d"
      ],
      "explanation": "Trong hard-margin SVM, tất cả các điểm dữ liệu thoả mãn y_{i}(w^{T} x_{i} + b) ≥ 1, và các vector hỗ trợ là những điểm đạt dấu bằng — nằm trên đường/siêu phẳng biên âm hoặc biên dương.",
      "ref": "ML_test.pdf, tr.17"
    },
    {
      "id": "e09-q048",
      "chapter": 5,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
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
          "why": "Sai: nếu dữ liệu không phân tách tuyến tính thì Perceptron sẽ lặp vô hạn."
        },
        {
          "id": "b",
          "text": "dù cho dữ liệu không phân tách tuyến tính",
          "why": "Sai: Perceptron không hội tụ trên dữ liệu không phân tách tuyến tính (như bài toán XOR)."
        },
        {
          "id": "c",
          "text": "nếu dữ liệu phân tách tuyến tính",
          "why": "Đúng: theo định lý hội tụ Perceptron (Novikoff), thuật toán hội tụ sau hữu hạn bước nếu dữ liệu phân tách tuyến tính."
        },
        {
          "id": "d",
          "text": "nếu chúng ta khởi tạo tất cả các tham số mạng bằng 0",
          "why": "Sai: khởi tạo bằng 0 không đảm bảo hội tụ nếu dữ liệu không phân tách tuyến tính."
        }
      ],
      "answer": [
        "c"
      ],
      "explanation": "Định lý hội tụ Perceptron khẳng định thuật toán học Perceptron chắc chắn hội tụ sau hữu hạn bước cập nhật nếu và chỉ nếu tập dữ liệu huấn luyện phân tách tuyến tính. Lưu ý: ảnh tô vàng nhầm d; gạch đỏ sửa đúng thành c.",
      "ref": "ML_test.pdf, tr.17"
    },
    {
      "id": "e09-q049",
      "chapter": 4,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-09",
        "decision-tree",
        "id3",
        "calculation"
      ],
      "dedupKey": "exam:e07-q14",
      "stem": "Xét tập huấn luyện như sau ghi lại các trường hợp khách hàng có hay không mua máy tính. Mỗi ví dụ huấn luyện được biểu diễn bởi 3 thuộc tính:\n- Age: mức độ tuổi của khách hàng.\n- Income: mức độ thu nhập của khách hàng.\n- Buy a computer: khách hàng mua hay không mua máy tính.\n\n| Age | Income | Buy a computer |\n|---|---|---|\n| Young | Low | No |\n| Young | High | Yes |\n| Medium | Low | Yes |\n| Old | Low | No |\n| Old | High | Yes |\n| Old | High | Yes |\n| Medium | High | Yes |\n| Young | Low | No |\n| Young | High | Yes |\n| Old | Low | No |\n\nÁp dụng giải thuật học cây quyết định ID3, hãy xác định thuộc tính kiểm tra cho nút gốc của cây quyết định học được?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Age",
          "why": "Sai: IG(Age) ≈ 0.1710 nhỏ hơn nhiều so với IG(Income)."
        },
        {
          "id": "b",
          "text": "Income",
          "why": "Đúng: IG(Income) ≈ 0.6100 > IG(Age) ≈ 0.1710 nên ID3 chọn Income làm nút gốc."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Tập gồm 10 mẫu (6 Yes, 4 No) có H(S) ≈ 0.9710. Với Age: Young (2 Yes, 2 No, H=1), Medium (2 Yes, 0 No, H=0), Old (2 Yes, 2 No, H=1) → H(S| Age) = 0.8, IG(Age) ≈ 0.1710. Với Income: High (5 Yes, 0 No, H=0), Low (1 Yes, 4 No, H≈ 0.7219) → H(S| Income) ≈ 0.3610, IG(Income) ≈ 0.6100. Vì IG(Income) > IG(Age), nút gốc là Income. Lưu ý: ô Moodle chọn nhầm a; gạch đỏ sửa đúng thành b.",
      "ref": "ML_test.pdf, tr.18"
    },
    {
      "id": "e09-q050",
      "chapter": 2,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "data-preprocessing",
        "dimensionality-reduction"
      ],
      "dedupKey": "exam:e01-q28",
      "stem": "Giảm chiều dữ liệu có thể được sử dụng như một cách tiền xử lý cho các thuật toán học máy như cây quyết định, K-means, mạng nơ-ron, etc?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "True",
          "why": "Đúng: giảm chiều (PCA, chọn đặc trưng...) là bước tiền xử lý phổ biến giúp giảm nhiễu, tăng tốc và tránh lời nguyền số chiều cho nhiều thuật toán học máy."
        },
        {
          "id": "b",
          "text": "False",
          "why": "Sai."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Giảm chiều dữ liệu là một kỹ thuật tiền xử lý quan trọng, có thể áp dụng trước các thuật toán như cây quyết định, K-means, mạng nơ-ron để giảm chi phí tính toán và tránh quá khớp.",
      "ref": "ML_test.pdf, tr.19"
    },
    {
      "id": "e09-q051",
      "chapter": 12,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-09",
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
          "why": "Không giải thích tại sao bước này khó nhất về mặt tài nguyên."
        },
        {
          "id": "b",
          "text": "Với một xác suất cao, nó yêu cầu bộ nhớ lớn nhất so với các loại tập thường xuyên kích thước khác.",
          "why": "Đúng: số lượng ứng viên 2-itemset C_{2} = C(|L_{1}|, 2) tăng bậc hai theo số item phổ biến L_{1}, thường là bước tốn bộ nhớ lớn nhất trong Apriori."
        },
        {
          "id": "c",
          "text": "Lý do chính là thời gian tính toán lớn",
          "why": "Sai: nút thắt cổ chai chính ở bước 2-itemsets là không gian bộ nhớ lưu trữ bảng đếm các cặp ứng viên C_{2}."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Trong thuật toán Apriori, khi số mục phổ biến cỡ 1 (|L_{1}|) lớn, số ứng viên cỡ 2 là C(|L_{1}|, 2) ≈ |L_{1}|^{2}/2 rất lớn (thường lớn hơn nhiều so với C_{3}, C_{4}, ...), nên bước tìm 2-itemsets thường yêu cầu bộ nhớ lớn nhất.",
      "ref": "ML_test.pdf, tr.19"
    },
    {
      "id": "e09-q052",
      "chapter": 12,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "association-rules"
      ],
      "dedupKey": "exam:e04-q05",
      "stem": "Trong khai phá luật kết hợp, tổng số hỗ trợ (support count) của tập mục (itemset) A được định nghĩa là gì?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Tỷ lệ tổng số giao dịch chứa A và tổng số tất cả giao dịch",
          "why": "Sai: đây là độ hỗ trợ tương đối (support), không phải support count."
        },
        {
          "id": "b",
          "text": "Tổng số lượng giao dịch chứa A",
          "why": "Đúng: support count σ(A) là số lượng tuyệt đối các giao dịch có chứa tập mục A."
        },
        {
          "id": "c",
          "text": "Tỷ lệ tổng số giao dịch không chứa A và tổng số tất cả giao dịch",
          "why": "Sai."
        },
        {
          "id": "d",
          "text": "Tổng số giao dịch không chứa A",
          "why": "Sai."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Support count (tổng số hỗ trợ) của tập mục A là tổng số giao dịch chứa A, còn support (độ hỗ trợ) mới là tỷ lệ support count chia cho tổng số giao dịch. Lưu ý: ảnh tô vàng nhầm a; gạch đỏ sửa đúng thành b.",
      "ref": "ML_test.pdf, tr.20"
    },
    {
      "id": "e09-q053",
      "chapter": 5,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-09",
        "neural-network"
      ],
      "dedupKey": "exam:e01-q30",
      "stem": "Tất cả các mạng nơ-ron tính toán các hàm phi tuyến theo bộ tham số của nó?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "True",
          "why": "Sai: ví dụ một mạng nơ-ron một tầng không có tầng ẩn với hàm kích hoạt tuyến tính f(x) = w^{T} x + b là hàm tuyến tính theo bộ tham số w, b."
        },
        {
          "id": "b",
          "text": "False",
          "why": "Đúng: không phải TẤT CẢ các mạng nơ-ron đều phi tuyến theo tham số (mạng tuyến tính 1 tầng là ngoại lệ)."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Phát biểu 'Tất cả' là sai: một mạng nơ-ron đơn tầng dùng hàm kích hoạt đồng nhất (tuyến tính) tính một hàm tuyến tính theo bộ tham số của nó.",
      "ref": "ML_test.pdf, tr.21"
    },
    {
      "id": "e09-q054",
      "chapter": 7,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-09",
        "knn"
      ],
      "dedupKey": "exam:e09-q054",
      "stem": "Những phát biểu nào sau đây là đúng về giải thuật học láng giềng gần nhất?\n1. Nếu số lượng các láng giềng gần nhất là rất lớn, giải thuật học láng giềng gần nhất sẽ dễ đưa các ví dụ có nhãn lớp khác nhau vào trong tập láng giềng gần nhất.\n2. Nếu số lượng các láng giềng gần nhất là rất nhỏ, giải thuật học láng giềng gần nhất rất dễ mắc lỗi dự đoán vì các ví dụ nhiễu (lỗi).",
      "ext": true,
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "1 và 2",
          "why": "Đúng: k quá lớn kéo theo nhiều điểm thuộc các lớp khác vào lân cận (tăng bias/underfit), còn k quá nhỏ rất nhạy cảm với điểm nhiễu (tăng variance/overfit)."
        },
        {
          "id": "b",
          "text": "Không phải 1, cũng không phải 2",
          "why": "Sai vì cả 1 và 2 đều đúng."
        },
        {
          "id": "c",
          "text": "2",
          "why": "Chưa đủ vì 1 cũng đúng."
        },
        {
          "id": "d",
          "text": "1",
          "why": "Chưa đủ vì 2 cũng đúng."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Cả hai phát biểu đều phản ánh đúng đánh đổi khi chọn k trong k-NN: k quá lớn sẽ gộp nhiều mẫu từ các lớp khác nhau (gây underfitting), còn k quá nhỏ (như k=1) dễ bị nhiễu làm sai lệch dự đoán (gây overfitting).",
      "ref": "ML_test.pdf, tr.22"
    },
    {
      "id": "e09-q055",
      "chapter": 5,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-09",
        "neural-network"
      ],
      "dedupKey": "exam:e04-q02",
      "stem": "Dưới đây là một số lựa chọn để có thể thực hiện khi huấn luyện mạng nơ-ron. Chọn tất cả các trường hợp sẽ khiến mạng của bạn KHÓ đạt được độ chính xác cao trong tương lai.",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Chuẩn hóa dữ liệu huấn luyện nhưng không thay đổi dữ liệu kiểm thử",
          "why": "Đúng (chọn): dữ liệu kiểm thử ở thang đo khác với dữ liệu huấn luyện sẽ khiến mô hình dự đoán sai lệch nghiêm trọng."
        },
        {
          "id": "b",
          "text": "Khởi tạo tất cả bộ tham số bằng 0",
          "why": "Đúng (chọn): khởi tạo mọi trọng số bằng 0 gây mất phá vỡ đối xứng (symmetry breaking), khiến các nơ-ron trong cùng tầng ẩn học giống hệt nhau."
        },
        {
          "id": "c",
          "text": "Sử dụng momentum",
          "why": "Sai (không chọn): momentum giúp tối ưu hội tụ nhanh và ổn định hơn."
        },
        {
          "id": "d",
          "text": "Đảo ngẫu nhiên lại dữ liệu khi bắt đầu mỗi epoch",
          "why": "Sai (không chọn): xáo trộn (shuffling) dữ liệu mỗi epoch là thực hành tốt giúp SGD tránh chu kỳ và hội tụ tốt hơn."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "b"
      ],
      "explanation": "Hai lỗi nghiêm trọng làm mạng nơ-ron khó đạt độ chính xác cao là: chuẩn hoá không nhất quán giữa train và test (a) và khởi tạo tất cả trọng số bằng 0 (b). Momentum (c) và xáo trộn dữ liệu mỗi epoch (d) đều có lợi.",
      "ref": "ML_test.pdf, tr.23"
    },
    {
      "id": "e09-q056",
      "chapter": 1,
      "type": "multi",
      "level": 1,
      "tags": [
        "exam-09",
        "ml-overview"
      ],
      "dedupKey": "exam:e01-q20",
      "stem": "Một máy học có thể",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Học từ một tập dữ liệu cho trước và sau đó tạo ra các phán đoán cho dữ liệu trong tương lai",
          "why": "Đúng: đây là chức năng cốt lõi của hệ thống học máy."
        },
        {
          "id": "b",
          "text": "Học một hàm mà có thể ánh xạ từ một vào tới một đầu ra",
          "why": "Đúng: học máy có giám sát thường tìm hàm ánh xạ f: X → Y."
        },
        {
          "id": "c",
          "text": "Phán đoán mà không cần học từ dữ liệu",
          "why": "Sai: học máy đòi hỏi quá trình học từ dữ liệu."
        },
        {
          "id": "d",
          "text": "Học mà không cần dữ liệu",
          "why": "Sai: dữ liệu là đầu vào bắt buộc của học máy."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "b"
      ],
      "explanation": "Hệ thống học máy học từ tập dữ liệu cho trước (chẳng hạn học một hàm ánh xạ từ đầu vào tới đầu ra) để đưa ra phán đoán cho dữ liệu trong tương lai.",
      "ref": "ML_test.pdf, tr.25"
    },
    {
      "id": "e09-q057",
      "chapter": 10,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-09",
        "mle",
        "probability"
      ],
      "dedupKey": "exam:e01-q26",
      "stem": "Cực đại hoá khả năng (Maximum Likelihood estimation) có thể được sử dụng để",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "suy diễn sự chính xác của một mô hình",
          "why": "Sai: đánh giá độ chính xác thuộc về model evaluation, không phải MLE."
        },
        {
          "id": "b",
          "text": "ước lượng khả năng cực đại của một mô hình",
          "why": "Sai: MLE ước lượng bộ tham số tối đa hoá khả năng (likelihood) của dữ liệu, không phải 'ước lượng khả năng cực đại của một mô hình'."
        },
        {
          "id": "c",
          "text": "thực hiện suy diễn hoặc phán đoán cho một ví dụ (quan sát)",
          "why": "Sai: MLE là phương pháp ước lượng tham số mô hình từ dữ liệu huấn luyện, không phải quy tắc suy diễn/phán đoán trực tiếp cho một mẫu."
        },
        {
          "id": "d",
          "text": "khám phá tri thức của một mô hình đã học",
          "why": "Sai: không phải chức năng của MLE."
        },
        {
          "id": "e",
          "text": "học một mô hình từ một tập huấn luyện",
          "why": "Đúng: MLE ước lượng bộ tham số θ = argmax P(D | θ) để học mô hình từ tập huấn luyện."
        }
      ],
      "partial": true,
      "answer": [
        "e"
      ],
      "explanation": "Maximum Likelihood Estimation (MLE) được dùng để ước lượng tham số (học mô hình) từ tập huấn luyện bằng cách cực đại hóa hàm khả năng P(D | θ), không dùng để suy diễn trực tiếp cho một ví dụ hay khám phá tri thức.",
      "ref": "ML_test.pdf, tr.26"
    },
    {
      "id": "e09-q058",
      "chapter": 12,
      "type": "multi",
      "level": 1,
      "tags": [
        "exam-09",
        "association-rules",
        "apriori"
      ],
      "dedupKey": "exam:e01-q33",
      "stem": "Thuật toán Apriori làm những gì?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Sinh ra những luật có confidence nhỏ hơn ngưỡng minconf",
          "why": "Sai: chỉ giữ lại luật có confidence ≥ minconf."
        },
        {
          "id": "b",
          "text": "Sinh ra những luật có confidence lớn hơn ngưỡng minconf",
          "why": "Đúng: bước sinh luật giữ lại các luật thoả mãn ngưỡng độ tin cậy tối thiểu minconf."
        },
        {
          "id": "c",
          "text": "Cắt đi những luật có support lớn hơn ngưỡng minsup",
          "why": "Sai: các tập mục/luật có support ≥ minsup được giữ lại."
        },
        {
          "id": "d",
          "text": "Cắt đi những luật có support nhỏ hơn ngưỡng minsup",
          "why": "Đúng: nguyên lý Apriori cắt tỉa các tập mục (và luật tương ứng) không đạt ngưỡng minsup."
        }
      ],
      "partial": true,
      "answer": [
        "b",
        "d"
      ],
      "explanation": "Apriori cắt bỏ các tập mục/luật có độ hỗ trợ nhỏ hơn ngưỡng minsup (d) và sinh ra các luật kết hợp có độ tin cậy đạt ngưỡng minconf trở lên (b).",
      "ref": "ML_test.pdf, tr.26"
    },
    {
      "id": "e09-q059",
      "chapter": 8,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-09",
        "clustering",
        "k-means",
        "calculation"
      ],
      "dedupKey": "exam:e03-q01",
      "stem": "Cho tập dữ liệu gồm các điểm dữ liệu sau: A = (0; 2), B = (0; 1) và C = (1; 0). Thuật toán K-means (với khoảng cách Euclid) với 2 cụm và tâm cụm được khởi tạo tại A và B. Khi hội tụ, tâm cụm sẽ là",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "A và C",
          "why": "Sai: B gần B hơn A ở bước 1 và khoảng cách từ B tới A là 1, tới trung điểm BC là √2/2 ≈ 0.707 < 1."
        },
        {
          "id": "b",
          "text": "A và trung điểm BC",
          "why": "Đúng: bước 1 gán A vào cụm 1, B, C vào cụm 2 → tâm mới là A(0,2) và trung điểm BC(0.5, 0.5); bước 2 không đổi cụm nên hội tụ."
        },
        {
          "id": "c",
          "text": "C và trung điểm AB",
          "why": "Sai: với khởi tạo A, B, C luôn thuộc cụm của B ngay từ bước 1."
        },
        {
          "id": "d",
          "text": "A và B",
          "why": "Sai: tâm cụm 2 dịch chuyển về trung điểm của B và C."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Khởi tạo m_{1} = A(0,2), m_{2} = B(0,1). Khoảng cách tới C(1,0): d(C, A) = √5 ≈ 2.24 > d(C, B) = √2 ≈ 1.41, nên cụm 1 = {A}, cụm 2 = {B, C}. Cập nhật tâm: m_{1} = (0,2) = A, m_{2} = (0.5, 0.5) (trung điểm BC). Kiểm tra lại: d(B, m_{2}) = √0.5 ≈ 0.71 < d(B, m_{1}) = 1, d(A, m_{1}) = 0, d(C, m_{2}) = 0.71 < d(C, m_{1}) = 2.24. Phân cụm giữ nguyên → hội tụ tại A và trung điểm BC.",
      "ref": "ML_test.pdf, tr.27"
    },
    {
      "id": "e09-q060",
      "chapter": 5,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-09",
        "neural-network"
      ],
      "dedupKey": "exam:e01-q02",
      "stem": "Trong mạng nơ-ron, đâu là lợi ích của hàm kích hoạt ReLU so với hàm kích hoạt Sigmoid?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "ReLUs chấp nhận tính toán lan truyền ngược gradient nhanh hơn",
          "why": "Đúng: đạo hàm của ReLU đơn giản (0 hoặc 1) và không bị bão hoà ở miền dương, giúp tránh tiêu biến gradient và lan truyền ngược nhanh hơn Sigmoid."
        },
        {
          "id": "b",
          "text": "ReLUs có thể sử dụng cho tầng đầu ra, trong khi hàm sigmoid thì không thể",
          "why": "Sai: Sigmoid được dùng rất phổ biến ở tầng đầu ra cho phân loại nhị phân."
        },
        {
          "id": "c",
          "text": "ReLUs chấp nhận mô hình học một đường quyết định phi tuyến",
          "why": "Sai: cả Sigmoid và ReLU đều là hàm kích hoạt phi tuyến."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Hàm ReLU(z) = max(0, z) có đạo hàm rất gọn (bằng 1 với z > 0) và không bị bão hoà ở miền dương như Sigmoid, nhờ đó tính toán lan truyền ngược gradient nhanh hơn và hạn chế vanishing gradient.",
      "ref": "ML_test.pdf, tr.27"
    },
    {
      "id": "e09-q061",
      "chapter": 4,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "decision-tree"
      ],
      "dedupKey": "exam:e01-q21",
      "stem": "Hàm đánh giá nào để chọn thuộc tính kiểm tra là phù hợp nhất đối với các biến (thuộc tính) kiểu định danh có nhiều giá trị?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Entropy",
          "why": "Sai: Entropy chỉ đo độ hỗn tạp của một tập, không tự hiệu chỉnh theo số nhánh."
        },
        {
          "id": "b",
          "text": "Gain Ratio",
          "why": "Đúng: Gain Ratio chia Information Gain cho Split Information để phạt các thuộc tính có quá nhiều giá trị rời rạc."
        },
        {
          "id": "c",
          "text": "Information Gain",
          "why": "Sai: Information Gain bị thiên vị mạnh về phía các thuộc tính có nhiều giá trị (như mã ID)."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Information Gain có xu hướng ưu tiên các thuộc tính định danh có rất nhiều giá trị riêng biệt; Gain Ratio (dùng trong C4.5) chuẩn hoá bằng SplitInfo để khắc phục nhược điểm này.",
      "ref": "ML_test.pdf, tr.27"
    },
    {
      "id": "e09-q062",
      "chapter": 8,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-09",
        "clustering",
        "k-means"
      ],
      "dedupKey": "exam:e03-q06",
      "stem": "Cho trước tập dữ liệu không có nhãn gồm N điểm dữ liệu: {x_{1}, x_{2}, ..., x_{N}}. Chúng ta chạy K-means với 50 lần khởi tạo ngẫu nhiên tâm cụm khác nhau (luôn với cùng số lượng tâm cụm K) và thu được 50 bộ tâm cụm khác nhau. Đâu là cách được gợi ý cho việc chọn 1 kết quả từ 50 kết quả trên để sử dụng?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Chỉ có cách duy nhất để chọn là yêu cầu dữ liệu phải có nhãn y_{i}",
          "why": "Sai: K-means là học không giám sát và có hàm mục tiêu nội tại để so sánh các lần chạy."
        },
        {
          "id": "b",
          "text": "Chọn kết quả mà 1/N Σ_{i=1}^{N} ‖x_{i} - m_{z_{i}}‖^{2} đạt giá trị nhỏ nhất trong 50 lần, với m_{z_{i}} là tâm cụm mà x_{i} được gán vào.",
          "why": "Đúng: chọn lần chạy đạt giá trị hàm mất mát (distortion/WCSS) nhỏ nhất."
        },
        {
          "id": "c",
          "text": "Luôn chọn lần cuối cùng (thứ 50), vì lần này có khả năng đã hội tụ thành một giải pháp tốt",
          "why": "Sai: các lần khởi tạo ngẫu nhiên là độc lập nhau, lần thứ 50 không có ưu thế gì hơn các lần trước."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Vì K-means chỉ hội tụ về cực tiểu địa phương phụ thuộc khởi tạo, cách làm chuẩn là chạy nhiều lần với các khởi tạo ngẫu nhiên khác nhau rồi chọn kết quả có giá trị hàm mục tiêu 1/N Σ_{i=1}^{N} ‖x_{i} - m_{z_{i}}‖^{2} nhỏ nhất.",
      "ref": "ML_test.pdf, tr.27"
    },
    {
      "id": "e09-q063",
      "chapter": 3,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "linear-regression",
        "ols"
      ],
      "dedupKey": "exam:e03-q08",
      "stem": "Phương pháp bình phương tối thiểu chỉ có thể áp dụng được khi hàm hồi quy có độ lệch (slope/bias) dương?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "True",
          "why": "Sai: OLS không yêu cầu hệ số góc hay độ lệch phải dương."
        },
        {
          "id": "b",
          "text": "False",
          "why": "Đúng: OLS áp dụng được cho mọi giá trị thực (dương, âm hoặc bằng 0) của các hệ số hồi quy."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Phương pháp bình phương tối thiểu (OLS) tìm các hệ số hồi quy trên toàn bộ không gian thực ℝ^{n+1}, không giới hạn độ dốc hay hệ số chặn phải dương.",
      "ref": "ML_test.pdf, tr.28"
    },
    {
      "id": "e09-q064",
      "chapter": 6,
      "type": "multi",
      "level": 3,
      "tags": [
        "exam-09",
        "svm"
      ],
      "dedupKey": "exam:e01-q08",
      "stem": "Những phát biểu nào sau đây là SAI khi huấn luyện bộ phân loại SVM tuyến tính từ một tập huấn luyện kích thước m?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Có thể không có vector hỗ trợ",
          "why": "SAI (chọn): với tập huấn luyện gồm 2 lớp, SVM luôn cần ít nhất 2 vector hỗ trợ để xác định siêu phẳng phân tách (w = Σ α_{i} y_{i} x_{i} ≠ 0)."
        },
        {
          "id": "b",
          "text": "Số lượng vector hỗ trợ phụ thuộc vào chọn hằng số phạt C",
          "why": "Đúng (không chọn): C nhỏ cho phép nhiều điểm nằm trong/vi phạm lề nên thường tăng số vector hỗ trợ."
        },
        {
          "id": "c",
          "text": "Số lượng vector hỗ trợ phụ thuộc vào m",
          "why": "Đúng (không chọn): số vector hỗ trợ phụ thuộc vào dữ liệu huấn luyện và bị chặn trên bởi m."
        },
        {
          "id": "d",
          "text": "Bộ phân loại học được có thể đưa ra dự đoán sai cho tất cả tập dữ liệu huấn luyện",
          "why": "SAI (chọn): siêu phẳng tối ưu của SVM tuyến tính không thể dự đoán sai 100% tập huấn luyện (bởi chỉ cần chọn w=0 và b theo lớp đa số đã đạt lỗi ≤ 50%)."
        },
        {
          "id": "e",
          "text": "Số lượng vector hỗ trợ độc lập với m",
          "why": "SAI (chọn): mâu thuẫn với c, số lượng vector hỗ trợ phụ thuộc vào kích thước và phân bố của tập huấn luyện."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "d",
        "e"
      ],
      "explanation": "Trong SVM tuyến tính: luôn phải có vector hỗ trợ (a sai), bộ phân loại tối ưu không thể dự đoán sai toàn bộ tập huấn luyện (d sai), và số lượng vector hỗ trợ phụ thuộc vào tập huấn luyện cỡ m cũng như hằng số C (b, c đúng; e sai).",
      "ref": "ML_test.pdf, tr.28"
    },
    {
      "id": "e09-q065",
      "chapter": 6,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-09",
        "svm"
      ],
      "dedupKey": "exam:e01-q13",
      "stem": "Với soft-margin SVM, những mẫu nào sẽ có giá trị ξ_{i} khác 0",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Tất cả các mẫu nằm trên siêu phẳng lề",
          "why": "Sai: mẫu nằm đúng trên siêu phẳng lề có y_{i}(w^{T} x_{i} + b) = 1 ⇒ ξ_{i} = 0."
        },
        {
          "id": "b",
          "text": "Tất cả các mẫu nằm ngoài lề",
          "why": "Sai: mẫu nằm ngoài lề về phía đúng có y_{i}(w^{T} x_{i} + b) > 1 ⇒ ξ_{i} = 0."
        },
        {
          "id": "c",
          "text": "Tất cả các mẫu bị sai lớp",
          "why": "Đúng: mẫu bị phân loại sai có y_{i}(w^{T} x_{i} + b) < 0 ⇒ ξ_{i} > 1 > 0."
        },
        {
          "id": "d",
          "text": "Tất cả các mẫu nằm bên trong lề",
          "why": "Đúng: mẫu nằm bên trong vùng lề (dù đúng hay sai phía siêu phẳng phân tách) có y_{i}(w^{T} x_{i} + b) < 1 ⇒ ξ_{i} > 0."
        }
      ],
      "partial": true,
      "answer": [
        "c",
        "d"
      ],
      "explanation": "Biến bù ξ_{i} = max(0, 1 - y_{i}(w^{T} x_{i} + b)) chỉ khác 0 khi y_{i}(w^{T} x_{i} + b) < 1, tức là các mẫu nằm bên trong vùng lề (0 < ξ_{i} ≤ 1) và các mẫu bị phân loại sai (ξ_{i} > 1).",
      "ref": "ML_test.pdf, tr.28"
    },
    {
      "id": "e09-q066",
      "chapter": 3,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "linear-regression"
      ],
      "dedupKey": "exam:e03-q12",
      "stem": "Mô hình hồi quy sau đây thuộc lớp nào? f(x) = w_{0} + w_{1} x_{1} + ... + w_{n} x_{n} trong đó w_{0}, w_{1}, ..., w_{n} là các hệ số hồi quy",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Mô hình tuyến tính",
          "why": "Đúng: f(x) là tổ hợp tuyến tính của các đặc trưng x_{1}, ..., x_{n} và tham số w_{0}, ..., w_{n}."
        },
        {
          "id": "b",
          "text": "Mô hình phi tuyến",
          "why": "Sai: không có thành phần phi tuyến."
        },
        {
          "id": "c",
          "text": "Mô hình phi tham số",
          "why": "Sai: mô hình có số lượng tham số cố định là n+1 nên là mô hình tham số."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Hàm f(x) = w_{0} + w_{1} x_{1} + ... + w_{n} x_{n} là biểu thức chuẩn của mô hình hồi quy tuyến tính (thuộc lớp mô hình tuyến tính có tham số).",
      "ref": "ML_test.pdf, tr.28"
    },
    {
      "id": "e09-q067",
      "chapter": 5,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-09",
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
          "why": "Sai: tăng số tầng ẩn khi đang bị quá khớp sẽ làm mô hình phức tạp hơn và quá khớp nặng hơn."
        },
        {
          "id": "b",
          "text": "Kích thước dữ liệu huấn luyện không đủ lớn. Thu thập một dữ liệu lớn hơn và huấn luyện lại nó.",
          "why": "Đúng: thêm dữ liệu huấn luyện giúp giảm quá khớp và cải thiện tổng quát hoá."
        },
        {
          "id": "c",
          "text": "Sử dụng cách khởi tạo khác và huấn luyện mạng nhiều lần. Sử dụng kết quả dự đoán trung bình của các mạng đã được huấn luyện để đưa ra dự đoán cho dữ liệu kiểm thử",
          "why": "Đúng: kết hợp (ensemble) nhiều mạng khởi tạo khác nhau giúp tránh cực tiểu cục bộ kém và giảm phương sai (overfitting)."
        },
        {
          "id": "d",
          "text": "Thử nghiệm với các tốc độ học khác nhau (learning rate) và bổ sung thêm thành phần hiệu chỉnh (regularization) vào hàm mục tiêu",
          "why": "Đúng: điều chỉnh learning rate và thêm regularization giúp tránh cực tiểu cục bộ xấu và giảm quá khớp."
        }
      ],
      "partial": true,
      "answer": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Lỗi huấn luyện thấp nhưng lỗi kiểm thử cao bất thường cho thấy mạng đang bị quá khớp (hoặc rơi vào cực tiểu cục bộ tổng quát kém). Các giải pháp phù hợp gồm: thu thập thêm dữ liệu (b), huấn luyện nhiều lần với khởi tạo khác nhau rồi lấy trung bình dự đoán / ensemble (c), và thử nghiệm tốc độ học kết hợp regularization (d). Lưu ý: ảnh trang 29 chỉ đánh dấu b, d (bỏ sót c).",
      "ref": "ML_test.pdf, tr.29"
    },
    {
      "id": "e09-q068",
      "chapter": 7,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-09",
        "model-evaluation"
      ],
      "dedupKey": "exam:e01-q24",
      "stem": "Cái gì là nhược điểm của Hold-out, nhưng lại có thể được giải quyết trong lấy mẫu phân tầng (stratified sampling) khi đánh giá hiệu quả?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Ảnh hưởng xấu của sự mất cân bằng giữa các lớp",
          "why": "Đúng: lấy mẫu phân tầng giữ nguyên tỷ lệ các lớp trong tập huấn luyện và tập kiểm thử như tập gốc, khắc phục lệch phân bố lớp của hold-out ngẫu nhiên."
        },
        {
          "id": "b",
          "text": "Ảnh hưởng xấu của thời gian đánh giá",
          "why": "Sai: hold-out vốn đã rất nhanh."
        },
        {
          "id": "c",
          "text": "Ảnh hưởng xấu của tính ngẫu nhiên lên kết quả đánh giá, do cỡ của tập dữ liệu bé",
          "why": "Sai: nhược điểm này được giải quyết bằng Cross-validation (lặp lại trên nhiều fold), không phải chỉ bằng phân tầng."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Lấy mẫu phân tầng (stratified sampling) đảm bảo tỷ lệ các lớp trong tập train và test giống với tập ban đầu, giải quyết nhược điểm lệch tỷ lệ lớp của phương pháp chia Hold-out ngẫu nhiên.",
      "ref": "ML_test.pdf, tr.29"
    },
    {
      "id": "e09-q069",
      "chapter": 7,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-09",
        "knn",
        "data-preprocessing"
      ],
      "dedupKey": "exam:e03-q18",
      "stem": "Phát biểu nào sau đây là đúng về giải thuật học láng giềng gần nhất?",
      "ext": true,
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Khi số lượng các thuộc tính kiểu số là ít, giải thuật học láng giềng gần nhất đạt độ chính xác cao hơn nếu các thuộc tính kiểu số đó có cùng khoảng giá trị.",
          "why": "Chưa đủ tổng quát: điều này đúng bất kể số lượng thuộc tính kiểu số là ít hay nhiều."
        },
        {
          "id": "b",
          "text": "Bất kể số lượng các thuộc tính kiểu số, giải thuật học láng giềng gần nhất đạt độ chính xác cao hơn nếu các thuộc tính kiểu số đó có cùng khoảng giá trị.",
          "why": "Đúng: vì k-NN dựa trên khoảng cách, việc chuẩn hoá các thuộc tính số về cùng khoảng giá trị giúp tránh một thuộc tính miền lớn lấn át các thuộc tính khác."
        },
        {
          "id": "c",
          "text": "Khi số lượng các thuộc tính kiểu số là nhiều, giải thuật học láng giềng gần nhất đạt độ chính xác cao hơn nếu các thuộc tính kiểu số đó có cùng khoảng giá trị.",
          "why": "Chưa đủ tổng quát vì cũng đúng khi số lượng thuộc tính ít."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "k-NN tính khoảng cách trực tiếp trên các thuộc tính số. Nếu các thuộc tính có thang đo chênh lệch lớn, thuộc tính có miền rộng sẽ chi phối khoảng cách; do đó chuẩn hoá về cùng khoảng giá trị giúp cải thiện hiệu quả bất kể số lượng thuộc tính.",
      "ref": "ML_test.pdf, tr.30"
    },
    {
      "id": "e09-q070",
      "chapter": 10,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-09",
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
          "why": "Đúng (không chọn): MAP sử dụng phân bố tiên nghiệm P(θ) biểu diễn tri thức trước về tham số."
        },
        {
          "id": "b",
          "text": "MAP có thể được dùng để học một mô hình từ dữ liệu",
          "why": "Đúng (không chọn): MAP ước lượng bộ tham số θ̂_{MAP} = arg max_{θ} P(D|θ)P(θ)."
        },
        {
          "id": "c",
          "text": "MAP không cần biết bất kỳ tri thức nào về các (siêu) tham số của mô hình",
          "why": "SAI (chọn): đây là đặc điểm của MLE, còn MAP bắt buộc phải có phân bố tiên nghiệm (prior)."
        },
        {
          "id": "d",
          "text": "MAP có thể ước lượng phân bố hậu nghiệm đầy đủ từ một tập dữ liệu",
          "why": "SAI (chọn): MAP chỉ là ước lượng điểm (point estimate) tìm mode của phân bố hậu nghiệm, không tính toàn bộ phân bố hậu nghiệm."
        },
        {
          "id": "e",
          "text": "MAP có thể thực hiện suy diễn và phán đoán cho các ví dụ (quan sát) cụ thể",
          "why": "Đúng (không chọn): quy tắc phân loại MAP chọn nhãn cực đại hoá xác suất hậu nghiệm P(c | x)."
        }
      ],
      "partial": true,
      "answer": [
        "c",
        "d"
      ],
      "explanation": "MAP đòi hỏi tri thức tiên nghiệm (prior) về tham số (nên c sai) và chỉ tìm một giá trị điểm cực đại hậu nghiệm chứ không ước lượng toàn bộ phân bố hậu nghiệm (nên d sai).",
      "ref": "ML_test.pdf, tr.30"
    },
    {
      "id": "e09-q071",
      "chapter": 7,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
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
          "why": "Sai: cần xây dựng nhiều cây quyết định trên các mẫu bootstrap."
        },
        {
          "id": "b",
          "text": "K-NN",
          "why": "Đúng: K-NN là thuật toán học lười (lazy learning), giai đoạn huấn luyện chỉ cần lưu dữ liệu nên thời gian huấn luyện nhỏ nhất."
        },
        {
          "id": "c",
          "text": "linear SVM",
          "why": "Sai: phải giải bài toán tối ưu bậc hai trên tập dữ liệu lớn."
        },
        {
          "id": "d",
          "text": "Neural nets",
          "why": "Sai: phải lan truyền xuôi/ngược qua nhiều epoch nên huấn luyện rất tốn thời gian."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "K-NN không cần tối ưu tham số trong pha huấn luyện mà chỉ lưu trữ tập dữ liệu, nên có thời gian huấn luyện nhỏ nhất trong 4 thuật toán.",
      "ref": "ML_test.pdf, tr.30"
    },
    {
      "id": "e09-q072",
      "chapter": 13,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "underfitting"
      ],
      "dedupKey": "exam:e03-q22",
      "stem": "Hãy chọn phát biểu đúng về Kém khớp (Underfitting)",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Một hàm được gọi là bị kém khớp so với hàm khác nếu nó xấp xỉ chính xác hơn trên tập dữ liệu huấn luyện, nhưng kém chính xác hơn khi phán đoán các dữ liệu trong tương lai",
          "why": "Sai: đây là định nghĩa quá khớp (overfitting)."
        },
        {
          "id": "b",
          "text": "Một hàm được gọi là bị kém khớp so với hàm khác nếu nó xấp xỉ kém chính xác hơn trên tập dữ liệu huấn luyện và phán đoán các dữ liệu trong tương lai kém chính xác hơn",
          "why": "Đúng định nghĩa kém khớp (underfitting): mô hình quá đơn giản nên kém cả trên tập huấn luyện lẫn dữ liệu tương lai."
        },
        {
          "id": "c",
          "text": "Tất cả các lựa chọn khác là sai",
          "why": "Sai vì b đúng."
        },
        {
          "id": "d",
          "text": "Một hàm được gọi là bị kém khớp so với hàm khác nếu nó xấp xỉ kém chính xác hơn trên tập dữ liệu huấn luyện, nhưng chính xác hơn khi phán đoán các dữ liệu trong tương lai",
          "why": "Sai: đây là hàm tổng quát tốt hơn (ít bị overfit hơn)."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Kém khớp (underfitting) xảy ra khi mô hình chưa đủ năng lực biểu diễn nên đạt độ chính xác kém trên cả tập huấn luyện lẫn tập kiểm thử/dữ liệu tương lai.",
      "ref": "ML_test.pdf, tr.30"
    },
    {
      "id": "e09-q073",
      "chapter": 8,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "distance-metrics"
      ],
      "dedupKey": "exam:e03-q25",
      "stem": "Phát biểu nào sau đây là đúng về hàm khoảng cách Manhattan?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Hàm khoảng cách Manhattan được dùng cho các biến kiểu định danh",
          "why": "Sai: biến định danh không có phép trừ có nghĩa về độ lớn."
        },
        {
          "id": "b",
          "text": "Hàm khoảng cách Manhattan được dùng cho các biến (thuộc tính) kiểu liên tục",
          "why": "Đúng: khoảng cách Manhattan d(x, y) = Σ_{j} |x_{j} - y_{j}| được định nghĩa cho các thuộc tính số liên tục."
        },
        {
          "id": "c",
          "text": "Hàm khoảng cách Manhattan không dùng được cho các biến kiểu liên tục hoặc kiểu định danh",
          "why": "Sai vì nó dùng được cho biến liên tục."
        },
        {
          "id": "d",
          "text": "Hàm khoảng cách Manhattan được dùng cho các biến kiểu liên tục hoặc kiểu định danh",
          "why": "Sai vì không dùng cho biến định danh."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Khoảng cách Manhattan (chuẩn L_{1}: Σ_{j} |x_{j} - y_{j}|) yêu cầu phép tính hiệu và trị tuyệt đối nên dùng cho các thuộc tính số liên tục, không dùng trực tiếp cho biến định danh (nominal).",
      "ref": "ML_test.pdf, tr.31"
    },
    {
      "id": "e09-q074",
      "chapter": 8,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "clustering"
      ],
      "dedupKey": "exam:e03-q26",
      "stem": "Một cụm là",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "phép toán làm việc trên cơ sở dữ liệu để biến đổi hoặc đơn giản hóa dữ liệu nhằm chuẩn bị cho thuật toán máy học hoặc khai phá dữ liệu",
          "why": "Sai: đây là tiền xử lý dữ liệu."
        },
        {
          "id": "b",
          "text": "là nhóm các đối tượng giống và khác nhau",
          "why": "Sai: các đối tượng trong cùng một cụm phải giống nhau."
        },
        {
          "id": "c",
          "text": "biểu diễn tượng trưng về các sự kiện hoặc ý tưởng mà từ đó thông tin có thể được trích xuất",
          "why": "Sai: đây là khái niệm dữ liệu (data)."
        },
        {
          "id": "d",
          "text": "là một nhóm các đối tượng giống nhau và chúng khác biệt lớn với các đối tượng của nhóm khác",
          "why": "Đúng định nghĩa cụm (cluster): tương đồng cao trong cụm và khác biệt lớn giữa các cụm."
        }
      ],
      "answer": [
        "d"
      ],
      "explanation": "Một cụm (cluster) là tập hợp các đối tượng có độ tương đồng cao với nhau và có sự khác biệt lớn so với các đối tượng thuộc các cụm khác.",
      "ref": "ML_test.pdf, tr.31"
    },
    {
      "id": "e09-q075",
      "chapter": 4,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-09",
        "decision-tree"
      ],
      "dedupKey": "exam:e01-q27",
      "stem": "Hàm đánh giá Information Gain có xu hướng ...",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "đẩy các thuộc tính có độ giảm ít hơn về mức độ hỗn tạp về phía gần hơn các nút lá",
          "why": "Đúng: thuộc tính giảm độ hỗn tạp ít hơn có IG thấp hơn nên chỉ được chọn ở các tầng sâu hơn (gần nút lá)."
        },
        {
          "id": "b",
          "text": "đẩy các thuộc tính có độ giảm nhiều hơn về mức độ hỗn tạp về phía gần hơn nút gốc",
          "why": "Đúng: thuật toán tham lam chọn thuộc tính có IG cao nhất (giảm hỗn tạp nhiều nhất) ngay từ nút gốc và các tầng trên."
        },
        {
          "id": "c",
          "text": "đẩy các thuộc tính có độ giảm ít hơn về mức độ hỗn tạp về phía gần hơn nút gốc",
          "why": "Sai: ngược với nguyên lý chọn IG cực đại."
        },
        {
          "id": "d",
          "text": "đẩy các thuộc tính có độ giảm nhiều hơn về mức độ hỗn tạp về phía gần hơn các nút lá",
          "why": "Sai: ngược với nguyên lý chọn IG cực đại."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "b"
      ],
      "explanation": "Cây quyết định dùng Information Gain chọn thuộc tính giảm độ hỗn tạp nhiều nhất tại mỗi bước, do đó đưa các thuộc tính giảm hỗn tạp nhiều lên gần nút gốc (b) và các thuộc tính giảm hỗn tạp ít xuống gần nút lá (a).",
      "ref": "ML_test.pdf, tr.31"
    },
    {
      "id": "e09-q076",
      "chapter": 12,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-09",
        "association-rules",
        "apriori",
        "calculation"
      ],
      "dedupKey": "exam:e03-q32",
      "stem": "Cho trước các tập mục kích thước là 2 (2-itemsets) và tổng số hỗ trợ (support count) của chúng như trong bảng sau đây:\n| 2-itemset | Count |\n|---|---|\n| {i1, i2} | 6 |\n| {i1, i3} | 7 |\n| {i1, i4} | 4 |\n| {i2, i3} | 6 |\n| {i2, i4} | 9 |\n| {i3, i4} | 6 |\n\nNếu ngưỡng của support count là 6, theo thuật toán Apriori, tập mục 3-itemset nào sau đây không phải là tập mục thường xuyên?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "{i2, i3, i4}",
          "why": "Sai: cả 3 tập con cỡ 2 là {i2,i3}=6, {i2,i4}=9, {i3,i4}=6 đều ≥ 6 nên vẫn là ứng viên hợp lệ."
        },
        {
          "id": "b",
          "text": "{i1, i2, i4}",
          "why": "Đúng: chứa tập con {i1, i4} có support count = 4 < 6, nên theo nguyên lý Apriori chắc chắn không phải tập mục thường xuyên."
        },
        {
          "id": "c",
          "text": "tất cả các tập mục kích thước 3 (3-itemsets)",
          "why": "Sai: {i1, i2, i3} và {i2, i3, i4} không bị cắt tỉa theo điều kiện tập con cỡ 2."
        },
        {
          "id": "d",
          "text": "{i1, i2, i3}",
          "why": "Sai: cả 3 tập con cỡ 2 là {i1,i2}=6, {i1,i3}=7, {i2,i3}=6 đều ≥ 6."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Theo tính chất phản đơn điệu của Apriori, mọi tập con của một tập mục thường xuyên phải là tập mục thường xuyên. Vì {i1, i4} có support count = 4 < 6 (không thường xuyên), tập cha {i1, i2, i4} chắc chắn không phải tập mục thường xuyên.",
      "ref": "ML_test.pdf, tr.32"
    },
    {
      "id": "e09-q077",
      "chapter": 5,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "neural-network"
      ],
      "dedupKey": "exam:e01-q35",
      "stem": "Một mạng nơ-ron nhân tạo có thể được coi là một hàm phi tuyến. Hàm phi tuyến đó theo gì?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Cả tín hiệu vào x và bộ trọng số",
          "why": "Đúng: khi có tầng ẩn và hàm kích hoạt phi tuyến, đầu ra mạng là hàm hợp phi tuyến theo cả đầu vào x lẫn bộ trọng số."
        },
        {
          "id": "b",
          "text": "Bộ trọng số",
          "why": "Chưa đủ vì cũng phi tuyến theo tín hiệu vào x."
        },
        {
          "id": "c",
          "text": "Tín hiệu đầu vào x",
          "why": "Chưa đủ vì cũng phi tuyến theo bộ trọng số."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Mạng nơ-ron nhân tạo nhiều tầng với hàm kích hoạt phi tuyến (như Sigmoid, ReLU, Tanh) biểu diễn một hàm phi tuyến theo cả tín hiệu đầu vào x và bộ trọng số của mạng.",
      "ref": "ML_test.pdf, tr.32"
    },
    {
      "id": "e09-q078",
      "chapter": 6,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-09",
        "svm"
      ],
      "dedupKey": "exam:e01-q12",
      "stem": "Nhắc lại hàm mục tiêu của soft-margin SVM có dạng ‖w‖^{2} + C Σ_{i} ξ_{i}. Giảm giá trị của C có thể dẫn đến",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "tăng khả năng overfitting",
          "why": "Sai: tăng C mới tăng khả năng overfitting."
        },
        {
          "id": "b",
          "text": "giảm khả năng overfitting",
          "why": "Đúng: giảm C giúp tăng độ rộng lề và giảm phạt các điểm vi phạm, từ đó giảm khả năng overfitting."
        },
        {
          "id": "c",
          "text": "ít nhạy cảm với ngoại lai (outliers)",
          "why": "Cũng là hệ quả đúng về mặt lý thuyết khi giảm C, nhưng trong câu chọn một này đáp án chuẩn của ngân hàng đề là b (đối xứng với câu tăng C gây overfitting)."
        },
        {
          "id": "d",
          "text": "lề nhỏ hơn",
          "why": "Sai: giảm C dẫn tới lề lớn hơn."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Giảm C trong soft-margin SVM làm giảm trọng số phạt sai số ξ_{i} và ưu tiên cực tiểu hoá ‖w‖^{2} (tăng độ rộng lề), nhờ đó giảm khả năng overfitting (b). Lưu ý: phương án c ('ít nhạy cảm với ngoại lai') cũng đúng về bản chất kỹ thuật, nhưng câu hỏi ở dạng chọn một và đánh dấu chuẩn là b.",
      "ref": "ML_test.pdf, tr.32"
    },
    {
      "id": "e09-q079",
      "chapter": 7,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-09",
        "model-evaluation",
        "cross-validation"
      ],
      "dedupKey": "exam:e03-q44",
      "stem": "Hãy chọn các phát biểu đúng",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Đánh giá chéo có thể được dùng để đánh giá hiệu quả và lựa chọn tham số cho một mô hình học máy",
          "why": "Đúng: Cross-validation được dùng phổ biến cho cả đánh giá hiệu quả lẫn chọn siêu tham số."
        },
        {
          "id": "b",
          "text": "Đánh giá chéo không tốn kém thời gian",
          "why": "Sai: k-fold CV phải huấn luyện mô hình k lần nên tốn thời gian hơn Hold-out."
        },
        {
          "id": "c",
          "text": "Đánh giá chéo có thể tốn thời gian",
          "why": "Đúng: phải lặp lại quá trình huấn luyện và kiểm thử k lần."
        },
        {
          "id": "d",
          "text": "Đánh giá chéo không bị ảnh hưởng xấu từ sự ngẫu nhiên, nghĩa là việc chia tập dữ liệu một cách ngẫu nhiên không làm ảnh hưởng nhiều đến kết quả đánh giá",
          "why": "Đúng: nhờ lấy trung bình trên k fold mà mọi mẫu đều được kiểm thử đúng 1 lần, CV giảm mạnh phương sai do chia ngẫu nhiên so với Hold-out."
        },
        {
          "id": "e",
          "text": "Đánh giá chéo (Cross-validation) chỉ được sử dụng để đánh giá hiệu quả của một mô hình học máy",
          "why": "Sai ở từ 'chỉ': CV còn dùng để lựa chọn siêu tham số/mô hình."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "c",
        "d"
      ],
      "explanation": "Đánh giá chéo (Cross-validation) dùng được cho cả đánh giá mô hình và chọn siêu tham số (a), có thể tốn thời gian vì huấn luyện nhiều lần (c), và giúp giảm mạnh ảnh hưởng xấu của tính ngẫu nhiên khi chia dữ liệu so với Hold-out (d). Lưu ý: ảnh trang 33 chỉ gạch đỏ a, c (bỏ sót d).",
      "ref": "ML_test.pdf, tr.33"
    },
    {
      "id": "e09-q080",
      "chapter": 6,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-09",
        "svm",
        "overfitting"
      ],
      "dedupKey": "exam:e09-q028",
      "stem": "Nhắc lại hàm mục tiêu của soft-margin SVM có dạng ||w||^{2} + C * Σ_{i}(ξ_{i}). Giá trị nào của C rất có thể dẫn đến quá khớp (overfitting)?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "C = 100",
          "why": "Đúng: C càng lớn thì phạt càng nặng các vi phạm lề ξ_{i}, ép mô hình phân loại đúng mọi điểm huấn luyện với lề hẹp, dễ dẫn đến quá khớp."
        },
        {
          "id": "b",
          "text": "C = 0.001",
          "why": "C rất nhỏ ưu tiên lề rộng và chấp nhận nhiều lỗi huấn luyện, dễ gây chưa khớp (underfitting)."
        },
        {
          "id": "c",
          "text": "C = 0.01",
          "why": "C nhỏ ưu tiên lề rộng hơn là khớp sát dữ liệu huấn luyện."
        },
        {
          "id": "d",
          "text": "C = 1",
          "why": "Giá trị trung bình, ít nguy cơ quá khớp hơn C = 100."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Trong soft-margin SVM, tham số C càng lớn thì hình phạt cho sai số huấn luyện càng cao, lề thu hẹp và mô hình nhạy cảm hơn với nhiễu nên dễ bị overfitting nhất ở C = 100. Lưu ý: ảnh gốc chọn nhầm b (ghi chú đỏ đã sửa đúng thành a).",
      "ref": "ML_test.pdf, tr.43"
    },
    {
      "id": "e09-q081",
      "chapter": 6,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "svm"
      ],
      "dedupKey": "exam:e09-q029",
      "stem": "SVM trực tiếp mang lại xác suất hậu nghiệm P(y = 1 | x) và P(y = 0 | x)",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "True",
          "why": "Sai: SVM chuẩn chỉ tìm siêu phẳng phân tách cực đại hóa lề và cho đầu ra là dấu của w^{T} x + b, không trực tiếp tính xác suất hậu nghiệm."
        },
        {
          "id": "b",
          "text": "False",
          "why": "Đúng: muốn có xác suất từ SVM phải dùng bước hiệu chuẩn bổ sung như Platt scaling."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "SVM là mô hình phân biệt dựa trên siêu phẳng cực đại lề, không trực tiếp đưa ra xác suất hậu nghiệm P(y | x).",
      "ref": "ML_test.pdf, tr.43"
    },
    {
      "id": "e09-q082",
      "chapter": 1,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "intro"
      ],
      "dedupKey": "exam:e09-q036",
      "stem": "Sự khác nhau giữa học có giám sát và không giám sát ở đâu?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Ở mục tiêu của thuật toán, vì học không giám sát thường không thực hiện phán đoán nào cả",
          "why": "Sai: học không giám sát vẫn có thể gán cụm hoặc ước lượng mật độ cho dữ liệu mới."
        },
        {
          "id": "b",
          "text": "Ở cách chúng ta huấn luyện một mô hình, học có giám sát đòi hỏi chúng ta phải cung cấp hướng dẫn chi tiết tại mỗi bước để máy có thể học",
          "why": "Sai: học có giám sát chỉ cung cấp cặp (đầu vào, nhãn), không cung cấp hướng dẫn thuật toán từng bước."
        },
        {
          "id": "c",
          "text": "Ở tập dữ liệu huấn luyện, học có giám sát thường yêu cầu biết nhãn hoặc đầu ra cho mỗi quan sát cho giai đoạn huấn luyện",
          "why": "Đúng: khác biệt cốt lõi là dữ liệu huấn luyện có nhãn (supervised) hay không có nhãn (unsupervised)."
        },
        {
          "id": "d",
          "text": "Ở kiểu đầu ra, vì nó thường là các số thực trong học có giám sát",
          "why": "Sai: học có giám sát gồm cả phân loại (nhãn rời rạc) và hồi quy (số thực)."
        }
      ],
      "answer": [
        "c"
      ],
      "explanation": "Điểm khác biệt cơ bản giữa học có giám sát và không giám sát nằm ở tập dữ liệu huấn luyện: học có giám sát có nhãn/đầu ra cho từng mẫu huấn luyện, còn học không giám sát thì không.",
      "ref": "ML_test.pdf, tr.45"
    },
    {
      "id": "e09-q083",
      "chapter": 13,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "overfitting"
      ],
      "dedupKey": "exam:e06-q01",
      "stem": "Choose the most appropriate statement about overfitting",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "A function is said to overfit relative to another one if it is less accurate in fitting known data, but more accurate in predicting unseen data",
          "why": "Sai: đây là trường hợp tổng quát hóa tốt hơn, không phải overfitting."
        },
        {
          "id": "b",
          "text": "A function is said to overfit relative to another one if it is less accurate in both fitting known data and predicting unseen data",
          "why": "Sai: đây là mô tả của underfitting."
        },
        {
          "id": "c",
          "text": "A function is said to overfit relative to another one if it is more accurate in fitting known data, but less accurate in predicting unseen data",
          "why": "Đúng định nghĩa overfitting: khớp dữ liệu huấn luyện tốt hơn nhưng dự đoán dữ liệu mới kém hơn."
        },
        {
          "id": "d",
          "text": "All the above mentioned statements are wrong",
          "why": "Sai vì phương án c đúng."
        }
      ],
      "answer": [
        "c"
      ],
      "explanation": "Một mô hình bị coi là quá khớp (overfit) so với mô hình khác khi nó đạt độ chính xác cao hơn trên dữ liệu đã biết (tập huấn luyện) nhưng kém hơn trên dữ liệu chưa thấy.",
      "ref": "ML_test.pdf, tr.47"
    },
    {
      "id": "e09-q084",
      "chapter": 1,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "intro"
      ],
      "dedupKey": "exam:e06-q02",
      "stem": "Where is the difference between supervised learning and unsupervised learning?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "From the way we train a model, supervised learning means that we have to provide detailed steps for a machine to learn",
          "why": "Sai: học có giám sát không yêu cầu lập trình từng bước giải thuật cho máy."
        },
        {
          "id": "b",
          "text": "From the training data for which supervised learning often requires labels/responses for the training phase",
          "why": "Đúng: điểm khác biệt cốt lõi là dữ liệu huấn luyện có nhãn/đầu ra trong học có giám sát."
        },
        {
          "id": "c",
          "text": "From the aim of the algorithm, unsupervised learning often does not do prediction",
          "why": "Sai: học không giám sát vẫn có thể dự đoán cụm hoặc mật độ cho điểm mới."
        },
        {
          "id": "d",
          "text": "From the type of the output which is often a real number in supervised learning",
          "why": "Sai: đầu ra trong học có giám sát có thể là nhãn rời rạc (phân loại) hoặc số thực (hồi quy)."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Sự khác biệt chính giữa học có giám sát và học không giám sát nằm ở dữ liệu huấn luyện: học có giám sát yêu cầu nhãn (labels/responses) cho giai đoạn huấn luyện.",
      "ref": "ML_test.pdf, tr.47"
    },
    {
      "id": "e09-q085",
      "chapter": 11,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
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
          "why": "Đúng: Khám phá tri thức (KDD - Knowledge Discovery in Databases) là quá trình tạo/trích rút tri thức hữu ích từ tập dữ liệu."
        },
        {
          "id": "b",
          "text": "the process of grouping objects in such a way that objects in the same group are more similar than those in the other groups",
          "why": "Đây là định nghĩa phân cụm (clustering)."
        },
        {
          "id": "c",
          "text": "the process of converting data from one format (or structure) into a different type of format (or structure)",
          "why": "Đây là biến đổi dữ liệu (data transformation)."
        },
        {
          "id": "d",
          "text": "the process of finding in a dataset those data points that do not have values for the input variables",
          "why": "Đây là phát hiện giá trị bị thiếu (missing values)."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Knowledge Discovery (khám phá tri thức) là toàn bộ quy trình biến đổi dữ liệu thành tri thức hữu ích.",
      "ref": "ML_test.pdf, tr.48"
    },
    {
      "id": "e09-q086",
      "chapter": 2,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-09",
        "data-preprocessing"
      ],
      "dedupKey": "exam:e01-q37",
      "stem": "Which of the following is a solution to cleaning noise data?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Binning",
          "why": "Đúng: chia giỏ (binning/smoothing) là kỹ thuật kinh điển để làm trơn và giảm nhiễu dữ liệu."
        },
        {
          "id": "b",
          "text": "Outlier detection",
          "why": "Đúng: phát hiện ngoại lai (bằng phân cụm/thống kê) giúp nhận diện và xử lý các điểm nhiễu."
        },
        {
          "id": "c",
          "text": "Normalization",
          "why": "Sai: chuẩn hóa dùng để đưa các thuộc tính về cùng miền giá trị (data transformation), không nhằm làm sạch nhiễu."
        },
        {
          "id": "d",
          "text": "Aggregation",
          "why": "Sai: tổng hợp là kỹ thuật giảm dữ liệu/biến đổi, không phải phương pháp chính để làm sạch nhiễu."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "b"
      ],
      "explanation": "Hai giải pháp phổ biến để xử lý dữ liệu nhiễu (noisy data) trong tiền xử lý là làm trơn bằng binning và phát hiện ngoại lai (outlier detection). Lưu ý: ảnh gốc chỉ gạch đỏ mỗi Outlier detection (thiếu Binning).",
      "ref": "ML_test.pdf, tr.48"
    },
    {
      "id": "e09-q087",
      "chapter": 2,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "data-preprocessing"
      ],
      "dedupKey": "exam:e06-q05",
      "stem": "Data discretization is",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "to convert discrete attributes to continuous ones",
          "why": "Ngược lại với rời rạc hóa."
        },
        {
          "id": "b",
          "text": "to find outliers",
          "why": "Đây là phát hiện ngoại lai."
        },
        {
          "id": "c",
          "text": "to convert continuous attributes to discrete ones",
          "why": "Đúng: rời rạc hóa dữ liệu (data discretization) chuyển thuộc tính liên tục sang các khoảng/giá trị rời rạc."
        },
        {
          "id": "d",
          "text": "to scale up data",
          "why": "Không phải định nghĩa rời rạc hóa."
        }
      ],
      "answer": [
        "c"
      ],
      "explanation": "Rời rạc hóa dữ liệu (Data discretization) là quá trình chuyển đổi các thuộc tính liên tục thành các thuộc tính rời rạc.",
      "ref": "ML_test.pdf, tr.48"
    },
    {
      "id": "e09-q088",
      "chapter": 2,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "data-preprocessing"
      ],
      "dedupKey": "exam:e06-q06",
      "stem": "Data preprocessing may refer to",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "deciding the data format and collecting data then",
          "why": "Thu thập dữ liệu là bước trước tiền xử lý."
        },
        {
          "id": "b",
          "text": "process of transforming a raw dataset into a suitable form for analysis",
          "why": "Đúng: tiền xử lý dữ liệu biến đổi tập dữ liệu thô thành dạng thích hợp cho phân tích."
        },
        {
          "id": "c",
          "text": "analyzing some main properties of the dataset",
          "why": "Đây là khám phá dữ liệu (data exploration)."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Tiền xử lý dữ liệu là quá trình biến đổi dữ liệu thô sang dạng phù hợp cho bước phân tích và học máy.",
      "ref": "ML_test.pdf, tr.49"
    },
    {
      "id": "e09-q089",
      "chapter": 2,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "data-preprocessing",
        "statistics"
      ],
      "dedupKey": "exam:e06-q07",
      "stem": "What does \"mode\" mean?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Variation",
          "why": "Độ biến thiên là variance/std."
        },
        {
          "id": "b",
          "text": "Repeats the most",
          "why": "Đúng: mode là giá trị lặp lại nhiều nhất."
        },
        {
          "id": "c",
          "text": "Middle",
          "why": "Giá trị ở giữa là median."
        },
        {
          "id": "d",
          "text": "Average",
          "why": "Giá trị trung bình là mean."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Mode là giá trị xuất hiện thường xuyên nhất (repeats the most) trong tập dữ liệu.",
      "ref": "ML_test.pdf, tr.49"
    },
    {
      "id": "e09-q090",
      "chapter": 2,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "data-preprocessing"
      ],
      "dedupKey": "exam:e06-q08",
      "stem": "Normalization is the process of",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "replacing missing values",
          "why": "Đây là điền khuyết (imputation)."
        },
        {
          "id": "b",
          "text": "removing outliers",
          "why": "Đây là loại bỏ ngoại lai."
        },
        {
          "id": "c",
          "text": "transforming the data from one vector space to another one",
          "why": "Quá chung, thường nói về phép chiếu/nhúng đặc trưng."
        },
        {
          "id": "d",
          "text": "transforming the data to fall within a common range",
          "why": "Đúng: chuẩn hóa (normalization) đưa các giá trị thuộc tính về cùng một miền chung (ví dụ [0, 1] hoặc [-1, 1])."
        }
      ],
      "answer": [
        "d"
      ],
      "explanation": "Normalization là quá trình biến đổi dữ liệu sao cho các thuộc tính rơi vào cùng một khoảng giá trị chung (như min-max scaling hoặc z-score).",
      "ref": "ML_test.pdf, tr.49"
    },
    {
      "id": "e09-q091",
      "chapter": 1,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "intro",
        "optimization"
      ],
      "dedupKey": "exam:e06-q09",
      "stem": "What is the role of an loss/error function in machine learning?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "No role in the machine learning process",
          "why": "Sai: hàm mất mát giữ vai trò trung tâm trong huấn luyện."
        },
        {
          "id": "b",
          "text": "To measure the error in some senses and to often play as the objective function for training a model",
          "why": "Đúng: hàm mất mát đo lường sai số dự đoán và thường đóng vai trò hàm mục tiêu để tối ưu khi huấn luyện."
        },
        {
          "id": "c",
          "text": "To measure the loss/error when making future prediction",
          "why": "Sai: trên dữ liệu tương lai không biết nhãn thật nên không tính trực tiếp được loss để dự đoán."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Hàm mất mát (loss/error function) định lượng sai số của mô hình và thường làm hàm mục tiêu (objective function) để cực tiểu hóa trong quá trình huấn luyện.",
      "ref": "ML_test.pdf, tr.49"
    },
    {
      "id": "e09-q092",
      "chapter": 7,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-09",
        "evaluation"
      ],
      "dedupKey": "exam:e06-q10",
      "stem": "What is the wrong statement in the followings?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Model assessment and model selection in machine learning are independent",
          "why": "SAI: đánh giá mô hình và lựa chọn mô hình liên quan chặt chẽ, không độc lập."
        },
        {
          "id": "b",
          "text": "Model selection is a must when comparing different machine learning models/methods",
          "why": "Đúng."
        },
        {
          "id": "c",
          "text": "Model assessment often requires model selection as an internal step",
          "why": "Đúng: khi đánh giá một phương pháp học máy thường cần bước lựa chọn siêu tham số bên trong."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Đánh giá mô hình (model assessment) và lựa chọn mô hình (model selection) không độc lập với nhau, nên phát biểu a là sai.",
      "ref": "ML_test.pdf, tr.50"
    },
    {
      "id": "e09-q093",
      "chapter": 7,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-09",
        "evaluation"
      ],
      "dedupKey": "exam:e06-q11",
      "stem": "What is the drawback of Hold-out, but can be overcome by stratified sampling for evaluation?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "The bad effect of randomness on evaluation results, due to small data size",
          "why": "Vấn đề này thường khắc phục bằng k-fold cross-validation hoặc lặp lại nhiều lần (repeated hold-out)."
        },
        {
          "id": "b",
          "text": "The bad effect of the imbalance between classes",
          "why": "Đúng: lấy mẫu phân tầng (stratified sampling) giữ nguyên tỷ lệ các lớp trong tập train và test, khắc phục ảnh hưởng của mất cân bằng lớp."
        },
        {
          "id": "c",
          "text": "The bad effect of evaluation time",
          "why": "Hold-out vốn đã rất nhanh về thời gian đánh giá."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Khi dữ liệu mất cân bằng lớp, chia hold-out ngẫu nhiên có thể làm một lớp xuất hiện quá ít ở tập train hoặc test; lấy mẫu phân tầng (stratified sampling) giải quyết trực tiếp nhược điểm này.",
      "ref": "ML_test.pdf, tr.50"
    },
    {
      "id": "e09-q094",
      "chapter": 7,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "evaluation"
      ],
      "dedupKey": "exam:e06-q12",
      "stem": "Is Hold-out a method for data pre-processing and understanding?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "No, it is a strategy for model assessment and selection",
          "why": "Đúng: Hold-out là chiến lược chia dữ liệu (train/validation/test) để đánh giá và lựa chọn mô hình."
        },
        {
          "id": "b",
          "text": "Yes, of course",
          "why": "Sai: Hold-out không phải phương pháp tiền xử lý dữ liệu."
        },
        {
          "id": "c",
          "text": "No, it is a method for training a model from a given dataset",
          "why": "Sai: Hold-out là chiến lược đánh giá, không phải thuật toán huấn luyện."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Hold-out là chiến lược phân chia tập dữ liệu phục vụ đánh giá và lựa chọn mô hình (model assessment and selection).",
      "ref": "ML_test.pdf, tr.50"
    },
    {
      "id": "e09-q095",
      "chapter": 3,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-09",
        "linear-regression",
        "regularization"
      ],
      "dedupKey": "exam:e06-q13",
      "stem": "The ordinary least squares (OLS) method learns a function f(x) = w_{0} + w_{1} x_{1} + ... + w_{n} x_{n} from a dataset of size M by minimizing the loss L = Σ_{i=1}^{M} (y_{i} - w_{0} - w_{1} x_{i1} - ... - w_{n} x_{in})^{2}. Consider the regularized loss L_{lambda} = Σ_{i=1}^{M} (y_{i} - w_{0} - w_{1} x_{i1} - ... - w_{n} x_{in})^{2} + λ ||w||_{2}^{2}, where lambda is a non-negative constant. Which of the following statement is WRONG?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "lambda can preserve the goodness of the solution of OLS",
          "why": "SAI: với lambda > 0, hạng tử điều chuẩn L2 co các trọng số về 0 làm tăng sai số huấn luyện (thêm bias) nên không giữ nguyên độ khớp nghiệm OLS gốc."
        },
        {
          "id": "b",
          "text": "lambda can help to reducing overfitting",
          "why": "Đúng: điều chuẩn L2 (Ridge) giúp giảm phương sai và hạn chế overfitting."
        },
        {
          "id": "c",
          "text": "lambda plays as the central role on the generalization of f(x)",
          "why": "Đúng: chọn lambda điều tiết sự đánh đổi bias-variance và khả năng tổng quát hóa."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Thêm điều chuẩn L2 (Ridge) với lambda > 0 sẽ làm thay đổi nghiệm so với OLS để đổi lấy khả năng giảm overfitting và cải thiện tổng quát hóa, chứ không bảo toàn độ khớp của nghiệm OLS gốc.",
      "ref": "ML_test.pdf, tr.51"
    },
    {
      "id": "e09-q096",
      "chapter": 3,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "linear-regression"
      ],
      "dedupKey": "exam:e06-q14",
      "stem": "What kind of models does the following regression model belong to? f(x) = w_{0} + w_{1} x_{1} + ... + w_{n} x_{n} where w_{0}, w_{1}, ..., w_{n} are the regression coefficients",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "A non-linear model",
          "why": "Sai: hàm tuyến tính theo cả tham số w và biến x."
        },
        {
          "id": "b",
          "text": "A non-parametric model",
          "why": "Sai: mô hình có số lượng tham số hữu hạn cố định (n + 1) nên là mô hình tham số (parametric)."
        },
        {
          "id": "c",
          "text": "A linear model",
          "why": "Đúng: đây là mô hình hồi quy tuyến tính."
        }
      ],
      "answer": [
        "c"
      ],
      "explanation": "Biểu thức f(x) = w_{0} + w_{1} x_{1} + ... + w_{n} x_{n} là một mô hình tuyến tính (linear model).",
      "ref": "ML_test.pdf, tr.51"
    },
    {
      "id": "e09-q097",
      "chapter": 3,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "linear-regression"
      ],
      "dedupKey": "exam:e06-q15",
      "stem": "The least-square linear regression method is applicable only in situations where the estimated regression line has a positive slope/bias.",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "No",
          "why": "Đúng: hồi quy tuyến tính bình phương tối thiểu áp dụng cho mọi hệ số góc và hệ số chặn (âm, dương hoặc bằng 0)."
        },
        {
          "id": "b",
          "text": "Yes",
          "why": "Sai: không có ràng buộc hệ số góc/chặn phải dương."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Phương pháp hồi quy tuyến tính bình phương tối thiểu không hề yêu cầu hệ số góc hay hệ số chặn phải dương.",
      "ref": "ML_test.pdf, tr.51"
    },
    {
      "id": "e09-q098",
      "chapter": 7,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-09",
        "knn",
        "underfitting"
      ],
      "dedupKey": "exam:e06-q16",
      "stem": "What can happen when we use an extremely large number of nearest neighbors for prediction in k-NN?",
      "ext": true,
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "The prediction will be prone to trivial",
          "why": "Đúng: khi k rất lớn (tiến gần số mẫu N), dự đoán có xu hướng luôn trả về lớp đa số hoặc giá trị trung bình toàn cục (tầm thường)."
        },
        {
          "id": "b",
          "text": "The prediction will tend to be more accurate",
          "why": "Sai: k quá lớn làm mất cấu trúc cục bộ và giảm độ chính xác."
        },
        {
          "id": "c",
          "text": "k-NN will tend to get under-fitting",
          "why": "Đúng: k quá lớn tạo biên quyết định quá trơn, độ chệch (bias) cao dẫn đến underfitting."
        },
        {
          "id": "d",
          "text": "k-NN will tend to get over-fitting",
          "why": "Sai: k quá nhỏ (như k = 1) mới dễ gây overfitting."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "c"
      ],
      "explanation": "Trong k-NN, khi k cực lớn, mô hình có độ chệch cao (underfitting) và dự đoán trở nên tầm thường (luôn nghiêng về lớp đa số/trung bình toàn tập).",
      "ref": "ML_test.pdf, tr.52"
    },
    {
      "id": "e09-q099",
      "chapter": 7,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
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
          "why": "Đúng: k-NN dùng bỏ phiếu đa số cho phân loại và lấy trung bình cho hồi quy."
        },
        {
          "id": "b",
          "text": "It can be used for regression only",
          "why": "Sai: k-NN dùng rất phổ biến cho phân loại."
        },
        {
          "id": "c",
          "text": "It can be used for classification only",
          "why": "Sai: k-NN cũng dùng được cho hồi quy."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Thuật toán k-NN có thể sử dụng cho cả bài toán phân loại (bỏ phiếu theo k láng giềng) và bài toán hồi quy (tính trung bình giá trị của k láng giềng).",
      "ref": "ML_test.pdf, tr.52"
    },
    {
      "id": "e09-q100",
      "chapter": 8,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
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
          "why": "Đúng: khoảng cách Manhattan sum |x_{i} - y_{i}| định nghĩa trên các biến số/liên tục."
        },
        {
          "id": "b",
          "text": "It can be used for nominal variables",
          "why": "Sai: biến định danh (nominal) không có phép trừ đại số có nghĩa."
        },
        {
          "id": "c",
          "text": "It can be used for neither continuous nor nominal variables",
          "why": "Sai: nó dùng cho biến liên tục."
        },
        {
          "id": "d",
          "text": "It can be used for both continuous and nominal variables",
          "why": "Sai: không áp dụng trực tiếp cho biến định danh."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Khoảng cách Manhattan (chuẩn L1) được định nghĩa dựa trên hiệu trị tuyệt đối giữa các tọa độ nên áp dụng cho biến liên tục/số, không áp dụng trực tiếp cho biến định danh (nominal).",
      "ref": "ML_test.pdf, tr.52"
    },
    {
      "id": "e09-q101",
      "chapter": 8,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-09",
        "knn",
        "distance",
        "calculation"
      ],
      "dedupKey": "exam:e06-q19",
      "stem": "Which of the following values is the Euclidean distance between the two data points X(1,7) and Y(4,3)?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "3",
          "why": "Sai: 3 chỉ là |1 - 4|."
        },
        {
          "id": "b",
          "text": "1",
          "why": "Sai."
        },
        {
          "id": "c",
          "text": "9",
          "why": "Sai: 9 = (1 - 4)^{2}."
        },
        {
          "id": "d",
          "text": "7",
          "why": "Sai: 7 = |1 - 4| + |7 - 3| là khoảng cách Manhattan."
        },
        {
          "id": "e",
          "text": "5",
          "why": "Đúng: sqrt((1 - 4)^{2} + (7 - 3)^{2}) = sqrt(9 + 16) = sqrt(25) = 5."
        }
      ],
      "answer": [
        "e"
      ],
      "explanation": "Khoảng cách Euclid giữa X(1, 7) và Y(4, 3) là sqrt((1 - 4)^{2} + (7 - 3)^{2}) = sqrt(9 + 16) = 5.",
      "ref": "ML_test.pdf, tr.53"
    },
    {
      "id": "e09-q102",
      "chapter": 7,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-09",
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
          "why": "Đúng: cả A và B đều mô tả chính xác ảnh hưởng của việc chọn k quá lớn hoặc quá nhỏ trong k-NN."
        },
        {
          "id": "b",
          "text": "A",
          "why": "Thiếu B."
        },
        {
          "id": "c",
          "text": "Neither A nor B",
          "why": "Sai vì cả hai phát biểu đều đúng."
        },
        {
          "id": "d",
          "text": "B",
          "why": "Thiếu A."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Trong k-NN, k quá lớn sẽ kéo theo nhiều điểm thuộc lớp khác vào lân cận (dễ underfit), còn k quá nhỏ (như k = 1) sẽ rất nhạy cảm với nhiễu (dễ overfit). Cả A và B đều đúng.",
      "ref": "ML_test.pdf, tr.53"
    },
    {
      "id": "e09-q103",
      "chapter": 7,
      "type": "single",
      "level": 3,
      "tags": [
        "exam-09",
        "knn",
        "calculation"
      ],
      "dedupKey": "exam:e06-q21",
      "stem": "Given the dataset (x1, x2, Class): (-1, 1, c2), (0, 1, c1), (0, 2, c2), (1, -1, c2), (1, 0, c1), (1, 2, c1), (2, 2, c2), (2, 3, c1). Using the Nearest Neighbor-based Learning (k-NN) algorithm and Euclidean distance and 7 nearest neighbors, which class does the data point (x1 = 1, x2 = 1) belong to?",
      "ext": true,
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "c2",
          "why": "Đúng: trong 7 láng giềng gần nhất có 4 điểm lớp c2 và 3 điểm lớp c1 nên chọn c2."
        },
        {
          "id": "b",
          "text": "Undefined",
          "why": "Sai: không có hòa phiếu (4 vs 3) và không có hòa khoảng cách ở ranh giới điểm thứ 7 (d_{7} = 2 < d_{8} = sqrt(5))."
        },
        {
          "id": "c",
          "text": "c1",
          "why": "Sai: c1 chỉ có 3/7 phiếu (điểm (2, 3) lớp c1 ở xa nhất với d = sqrt(5) ≈ 2.236 bị loại)."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Khoảng cách Euclid từ (1, 1) đến 8 điểm: (0,1,c1) d=1; (1,0,c1) d=1; (1,2,c1) d=1; (0,2,c2) d=sqrt(2)≈1.414; (2,2,c2) d=sqrt(2)≈1.414; (-1,1,c2) d=2; (1,-1,c2) d=2; (2,3,c1) d=sqrt(5)≈2.236. Lấy 7 điểm gần nhất gồm 3 điểm c1 và 4 điểm c2 -> dự đoán lớp c2.",
      "ref": "ML_test.pdf, tr.53-54"
    },
    {
      "id": "e09-q104",
      "chapter": 10,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-09",
        "bayes",
        "mle"
      ],
      "dedupKey": "exam:e06-q22",
      "stem": "Maximum likelihood estimation can be used to",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "make inference/prediction for a new example/observation",
          "why": "Sai: MLE là phương pháp ước lượng tham số khi huấn luyện, không phải bước suy luận cho mẫu mới."
        },
        {
          "id": "b",
          "text": "explore the knowledge in a learned model",
          "why": "Sai: MLE không nhằm khai phá tri thức từ mô hình đã học."
        },
        {
          "id": "c",
          "text": "estimate the maximum likelihood of a model",
          "why": "Sai về mặt khái niệm: MLE ước lượng bộ tham số tối ưu cực đại hóa hàm hợp lý, không phải 'ước lượng hợp lý cực đại của mô hình'."
        },
        {
          "id": "d",
          "text": "learn a model from a given training dataset",
          "why": "Đúng: MLE được dùng để học/ước lượng tham số của mô hình từ tập dữ liệu huấn luyện."
        },
        {
          "id": "e",
          "text": "infer the correctness of a given model",
          "why": "Sai: MLE không suy luận tính đúng đắn của mô hình."
        }
      ],
      "partial": true,
      "answer": [
        "d"
      ],
      "explanation": "Ước lượng hợp lý cực đại (MLE) tìm bộ tham số cực đại hóa xác suất quan sát được tập dữ liệu huấn luyện P(D | θ), tức là dùng để học một mô hình từ tập dữ liệu huấn luyện. Lưu ý: ảnh gốc gạch chân xanh nhầm phương án a.",
      "ref": "ML_test.pdf, tr.54"
    },
    {
      "id": "e09-q105",
      "chapter": 10,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "bayes"
      ],
      "dedupKey": "exam:e06-q23",
      "stem": "Posterior probability may refer to",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "the knowledge of our model",
          "why": "Sai."
        },
        {
          "id": "b",
          "text": "probability of an observation given a model/hypothesis",
          "why": "Đây là likelihood P(D | θ)."
        },
        {
          "id": "c",
          "text": "probability of a model/hypothesis given observed data",
          "why": "Đúng: xác suất hậu nghiệm là P(θ | D)."
        }
      ],
      "answer": [
        "c"
      ],
      "explanation": "Xác suất hậu nghiệm (Posterior probability) là xác suất của mô hình/giả thuyết khi đã cho trước dữ liệu quan sát được.",
      "ref": "ML_test.pdf, tr.54"
    },
    {
      "id": "e09-q106",
      "chapter": 10,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-09",
        "bayes",
        "map"
      ],
      "dedupKey": "exam:e06-q24",
      "stem": "What are wrong about Maximum A Posteriori (MAP) estimation?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "MAP needs not to know any knowledge about the parameters of a model",
          "why": "SAI: MAP cần phân phối tiên nghiệm (prior) biểu diễn tri thức ban đầu về tham số mô hình."
        },
        {
          "id": "b",
          "text": "MAP needs to know some knowledge about the parameters of a model",
          "why": "Đúng: MAP sử dụng phân phối tiên nghiệm P(θ)."
        },
        {
          "id": "c",
          "text": "MAP can estimate the full posterior distribution from a training dataset",
          "why": "SAI: MAP chỉ tìm ước lượng điểm (điểm mode cực đại hóa hậu nghiệm), không ước lượng toàn bộ phân phối hậu nghiệm."
        },
        {
          "id": "d",
          "text": "MAP can be used to learn a model from a training dataset",
          "why": "Đúng: MAP ước lượng tham số mô hình từ tập dữ liệu huấn luyện."
        },
        {
          "id": "e",
          "text": "MAP can make inference or prediction for new examples",
          "why": "Đúng: trong phân loại Bayes (MAP), ta chọn nhãn lớp cực đại hóa xác suất hậu nghiệm cho mẫu mới."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "c"
      ],
      "explanation": "Hai phát biểu sai về MAP là: (a) MAP không cần tri thức về tham số (thực tế MAP cần prior P(θ)), và (c) MAP ước lượng toàn bộ phân phối hậu nghiệm (thực tế MAP chỉ trả về một ước lượng điểm là mode của hậu nghiệm).",
      "ref": "ML_test.pdf, tr.55"
    },
    {
      "id": "e09-q107",
      "chapter": 4,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "decision-tree"
      ],
      "dedupKey": "exam:e06-q25",
      "stem": "The ID3 decision tree learning algorithm can be used for ...",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "regression",
          "why": "Sai: ID3 dùng Entropy / Information Gain cho nhãn phân loại rời rạc."
        },
        {
          "id": "b",
          "text": "both classification and regression",
          "why": "Sai: CART dùng cho cả phân loại và hồi quy, còn ID3 chỉ dùng cho phân loại."
        },
        {
          "id": "c",
          "text": "neither classification nor regression",
          "why": "Sai."
        },
        {
          "id": "d",
          "text": "classification",
          "why": "Đúng: ID3 là thuật toán học cây quyết định cho bài toán phân loại."
        }
      ],
      "answer": [
        "d"
      ],
      "explanation": "Thuật toán ID3 sử dụng tiêu chí Entropy và Information Gain nên chỉ áp dụng cho bài toán phân loại (classification). Lưu ý: ảnh gốc gạch đỏ nhầm phương án b ('both classification and regression').",
      "ref": "ML_test.pdf, tr.55"
    },
    {
      "id": "e09-q108",
      "chapter": 4,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "decision-tree"
      ],
      "dedupKey": "exam:e06-q26",
      "stem": "Decision tree is ... algorithm.",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "a supervised learning",
          "why": "Đúng: cây quyết định là phương pháp học có giám sát."
        },
        {
          "id": "b",
          "text": "both a supervised and an unsupervised learning",
          "why": "Sai."
        },
        {
          "id": "c",
          "text": "neither a supervised nor an unsupervised learning",
          "why": "Sai."
        },
        {
          "id": "d",
          "text": "an unsupervised learning",
          "why": "Sai."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Cây quyết định (Decision Tree) cần nhãn mục tiêu khi huấn luyện nên thuộc nhóm học có giám sát (supervised learning).",
      "ref": "ML_test.pdf, tr.55"
    },
    {
      "id": "e09-q109",
      "chapter": 4,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-09",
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
          "why": "Sai: không phải kỹ thuật cắt tỉa chuẩn xử lý overfitting trong bài giảng cây quyết định."
        },
        {
          "id": "b",
          "text": "Reducing the number of training examples",
          "why": "Sai: giảm dữ liệu huấn luyện làm tăng nguy cơ quá khớp."
        },
        {
          "id": "c",
          "text": "Stopping the growing of the decision tree earlier",
          "why": "Đúng: tiền cắt tỉa (pre-pruning / early stopping)."
        },
        {
          "id": "d",
          "text": "Translating to a set of rules and pruning the rules",
          "why": "Đúng: hậu cắt tỉa theo luật (rule post-pruning)."
        },
        {
          "id": "e",
          "text": "Growing a complete tree",
          "why": "Sai: mọc cây đầy đủ không cắt tỉa dễ gây quá khớp."
        }
      ],
      "partial": true,
      "answer": [
        "c",
        "d"
      ],
      "explanation": "Quá khớp trong cây quyết định được xử lý bằng cách dừng phát triển cây sớm (pre-pruning) hoặc chuyển sang tập luật rồi cắt tỉa luật (rule post-pruning).",
      "ref": "ML_test.pdf, tr.56"
    },
    {
      "id": "e09-q110",
      "chapter": 4,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-09",
        "decision-tree"
      ],
      "dedupKey": "exam:e06-q28",
      "stem": "Which of the following are true about decision trees?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "They can be used only for regression.",
          "why": "Sai: cây quyết định dùng cho cả phân loại và hồi quy."
        },
        {
          "id": "b",
          "text": "Pruning usually achieves better test accuracy than stopping early.",
          "why": "Đúng: hậu cắt tỉa (post-pruning) tránh được hiệu ứng đường chân trời của dừng sớm nên thường cho độ chính xác kiểm thử tốt hơn."
        },
        {
          "id": "c",
          "text": "All data instances in each leaf must have the same class.",
          "why": "Sai: sau cắt tỉa hoặc khi dữ liệu nhiễu/trùng thuộc tính khác nhãn, nút lá có thể chứa nhiều lớp."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Hậu cắt tỉa (post-pruning) cho phép cây phát triển đầy đủ rồi mới tỉa bỏ các nhánh không cải thiện tổng quát hóa, nên thường đạt độ chính xác trên tập kiểm thử tốt hơn dừng sớm.",
      "ref": "ML_test.pdf, tr.56"
    },
    {
      "id": "e09-q111",
      "chapter": 5,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-09",
        "neural-network"
      ],
      "dedupKey": "exam:e06-q29",
      "stem": "Which of the following are true of neural networks?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Optimize a linear objective function",
          "why": "Sai: hàm mục tiêu của mạng nơ-ron nhiều tầng là phi tuyến và không lồi theo trọng số."
        },
        {
          "id": "b",
          "text": "Can only be trained with stochastic gradient descent",
          "why": "Sai: có thể huấn luyện bằng nhiều thuật toán tối ưu khác (Batch GD, Mini-batch GD, Adam, RMSprop, L-BFGS...)."
        },
        {
          "id": "c",
          "text": "Can use a mix of different activation functions",
          "why": "Đúng: các tầng khác nhau có thể dùng các hàm kích hoạt khác nhau (ví dụ ReLU ở tầng ẩn, Sigmoid/Softmax ở tầng ra)."
        },
        {
          "id": "d",
          "text": "Can be made to perform well even when the number of parameters/weights is much greater than the number of data points",
          "why": "Đúng: nhờ điều chuẩn (weight decay, dropout, early stopping) và tính chất tối ưu, mạng nơ-ron dư tham số vẫn có thể tổng quát tốt."
        }
      ],
      "partial": true,
      "answer": [
        "c",
        "d"
      ],
      "explanation": "Mạng nơ-ron có thể kết hợp nhiều hàm kích hoạt khác nhau giữa các tầng và vẫn có thể đạt hiệu năng tốt ngay cả khi số tham số lớn hơn nhiều so với số mẫu dữ liệu (khi có điều chuẩn thích hợp).",
      "ref": "ML_test.pdf, tr.56"
    },
    {
      "id": "e09-q112",
      "chapter": 5,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "neural-network"
      ],
      "dedupKey": "exam:e06-q30",
      "stem": "What is activation function?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "It computes the output of the neural network",
          "why": "Sai: nó tác động lên từng nơ-ron, không phải trực tiếp toàn bộ mạng."
        },
        {
          "id": "b",
          "text": "It computes weighted sum of a neuron's input signals",
          "why": "Đây là phép tính tổng trọng số (net input z = w^{T} x + b)."
        },
        {
          "id": "c",
          "text": "It computes the output of a neuron given its net input",
          "why": "Đúng: hàm kích hoạt nhận đầu vào tổng hợp (net input z) và tính đầu ra của nơ-ron a = g(z)."
        },
        {
          "id": "d",
          "text": "It computes the output of a neuron given its input signals",
          "why": "Chưa chính xác bằng c: hàm kích hoạt nhận net input sau khi đã lấy tổng có trọng số."
        }
      ],
      "answer": [
        "c"
      ],
      "explanation": "Hàm kích hoạt (activation function) tính đầu ra của một nơ-ron dựa trên đầu vào tổng hợp (net input) của nơ-ron đó.",
      "ref": "ML_test.pdf, tr.57"
    },
    {
      "id": "e09-q113",
      "chapter": 5,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-09",
        "neural-network"
      ],
      "dedupKey": "exam:e06-q31",
      "stem": "A neural network can be seen as a non-linear function. Which is/are that function non-linear in?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Both input signal x and weights",
          "why": "Đúng: do có các hàm kích hoạt phi tuyến lồng nhau qua các tầng, đầu ra của mạng nơ-ron phi tuyến theo cả tín hiệu đầu vào x và các trọng số w."
        },
        {
          "id": "b",
          "text": "The weights",
          "why": "Chưa đủ vì cũng phi tuyến theo x."
        },
        {
          "id": "c",
          "text": "Input signal x",
          "why": "Chưa đủ vì cũng phi tuyến theo trọng số."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Vì hàm kích hoạt phi tuyến tác động lên tổ hợp tuyến tính của x và w qua nhiều tầng, mạng nơ-ron là một hàm phi tuyến theo cả đầu vào x lẫn các trọng số.",
      "ref": "ML_test.pdf, tr.57"
    },
    {
      "id": "e09-q114",
      "chapter": 5,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-09",
        "neural-network"
      ],
      "dedupKey": "exam:e06-q32",
      "stem": "When training a neural network, we are trying to search for ...",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "A function in the function family, which maps from an example to an output",
          "why": "Đúng: huấn luyện mạng nơ-ron là tìm một hàm ánh xạ tốt nhất trong họ hàm do kiến trúc mạng định nghĩa."
        },
        {
          "id": "b",
          "text": "The best weights from the weight space",
          "why": "Đúng: về mặt tham số, huấn luyện là tìm bộ trọng số tối ưu trong không gian trọng số."
        },
        {
          "id": "c",
          "text": "The hyper-parameter(s) that give best performance",
          "why": "Sai: siêu tham số được chọn ở bước model selection/validation, không phải trong quá trình huấn luyện trọng số."
        },
        {
          "id": "d",
          "text": "An estimate of the testing error",
          "why": "Sai: đây là mục tiêu của đánh giá mô hình."
        },
        {
          "id": "e",
          "text": "A configuration of the network architecture",
          "why": "Sai: cấu hình kiến trúc mạng là siêu tham số được cố định trước khi huấn luyện trọng số."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "b"
      ],
      "explanation": "Huấn luyện một mạng nơ-ron là tìm bộ trọng số tốt nhất trong không gian trọng số, tương ứng với tìm một hàm ánh xạ từ đầu vào sang đầu ra trong họ hàm của mạng. Lưu ý: ảnh gốc gạch đỏ thêm c và e là không chính xác (đó là bước lựa chọn mô hình/siêu tham số).",
      "ref": "ML_test.pdf, tr.57"
    },
    {
      "id": "e09-q115",
      "chapter": 8,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "clustering"
      ],
      "dedupKey": "exam:e06-q33",
      "stem": "A cluster is",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "A group of similar objects that differ significantly from other objects in a different group",
          "why": "Đúng định nghĩa cụm (cluster): các đối tượng trong cùng cụm tương đồng nhau và khác biệt với đối tượng ở cụm khác."
        },
        {
          "id": "b",
          "text": "Symbolic representation of facts or ideas from which information can potentially be extracted",
          "why": "Đây là mô tả dữ liệu/tri thức, không phải cụm."
        },
        {
          "id": "c",
          "text": "A group of similar or different objects",
          "why": "Sai: cụm phải gồm các đối tượng tương đồng nhau."
        },
        {
          "id": "d",
          "text": "Operation on a database to transform or simplify data in order to prepare it for a machine learning or data mining algorithm",
          "why": "Đây là tiền xử lý dữ liệu."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Cụm (cluster) là một nhóm các đối tượng có độ tương đồng cao với nhau và khác biệt đáng kể so với các đối tượng thuộc cụm khác.",
      "ref": "ML_test.pdf, tr.58"
    },
    {
      "id": "e09-q116",
      "chapter": 8,
      "type": "single",
      "level": 3,
      "tags": [
        "exam-09",
        "clustering",
        "k-means",
        "calculation"
      ],
      "dedupKey": "exam:e06-q34",
      "stem": "Consider the following dataset: A = (0; 2), B = (0; 1) and C = (1; 0). The K-means algorithm (with the Euclidean distance) is initialized with centers at A and B. Upon convergence, the two centers will be at",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "C and the midpoint of AB",
          "why": "Sai: ở bước gán đầu tiên, C gần B hơn A nên không đứng riêng thành 1 cụm."
        },
        {
          "id": "b",
          "text": "A and B",
          "why": "Sai: sau khi gán C vào cụm của B, tâm cụm thứ hai dịch chuyển về trung điểm BC."
        },
        {
          "id": "c",
          "text": "A and C",
          "why": "Sai: B và C gộp chung cụm nên tâm không ở C."
        },
        {
          "id": "d",
          "text": "A and the midpoint of BC",
          "why": "Đúng: vòng 1 gán A vào cụm 1, B và C vào cụm 2 (vì d(C,B)=sqrt(2) < d(C,A)=sqrt(5)); cập nhật tâm thành A=(0,2) và trung điểm BC=(0.5,0.5), vòng 2 giữ nguyên nên hội tụ."
        }
      ],
      "answer": [
        "d"
      ],
      "explanation": "Khởi tạo m1 = A(0,2), m2 = B(0,1). Vòng 1: d(C, m1) = sqrt(5) ≈ 2.236 > d(C, m2) = sqrt(2) ≈ 1.414 nên cụm 1 = {A}, cụm 2 = {B, C}. Tâm mới: m1 = A = (0, 2), m2 = (0.5, 0.5) (trung điểm BC). Vòng 2: d(B, m2) = sqrt(0.5) < d(B, m1) = 1 nên phân cụm không đổi -> hội tụ tại A và trung điểm của BC.",
      "ref": "ML_test.pdf, tr.58"
    },
    {
      "id": "e09-q117",
      "chapter": 8,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-09",
        "clustering",
        "k-means",
        "calculation"
      ],
      "dedupKey": "exam:e06-q35",
      "stem": "You want to cluster 7 points into 3 clusters using the k-Means clustering algorithm (with the Euclidean distance). Suppose after the first iteration, clusters C1, C2 and C3 contain the following two-dimensional points: C1 contains the 2 points {(0,6), (6,0)}, C2 contains the 3 points {(2,2), (4,4), (6,6)}, and C3 contains the 2 points {(5,5), (7,7)}. What are the cluster centers computed for these 3 clusters?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "C1: (3,3), C2: (4,4), C3: (6,6)",
          "why": "Đúng: trung bình tọa độ của C1 là (3,3), C2 là (4,4), C3 là (6,6)."
        },
        {
          "id": "b",
          "text": "C1: (6,6), C2: (12,12), C3: (12,12)",
          "why": "Sai: đây là tổng tọa độ, quên chia cho số điểm trong mỗi cụm."
        },
        {
          "id": "c",
          "text": "C1: (0,0), C2: (48,48), C3: (35,35)",
          "why": "Sai: đây là tích tọa độ."
        },
        {
          "id": "d",
          "text": "C1: (3,3), C2: (6,6), C3: (12,12)",
          "why": "Sai ở C2 và C3."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Tâm mỗi cụm là trung bình cộng các điểm trong cụm: C1 = ((0+6)/2, (6+0)/2) = (3, 3); C2 = ((2+4+6)/3, (2+4+6)/3) = (4, 4); C3 = ((5+7)/2, (5+7)/2) = (6, 6).",
      "ref": "ML_test.pdf, tr.59"
    },
    {
      "id": "e09-q118",
      "chapter": 12,
      "type": "multi",
      "level": 1,
      "tags": [
        "exam-09",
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
          "why": "Đúng: Apriori cắt tỉa các tập mục/luật có độ hỗ trợ nhỏ hơn ngưỡng minsup."
        },
        {
          "id": "b",
          "text": "prune rules whose sup are higher than minimum support (minsup)",
          "why": "Sai: các tập mục có support >= minsup mới được giữ lại."
        },
        {
          "id": "c",
          "text": "generate rules whose confidence are lower than minimum confidence (minconf)",
          "why": "Sai: luật yếu dưới minconf bị loại."
        },
        {
          "id": "d",
          "text": "generate rules whose confidence are higher than minimum confidence (minconf)",
          "why": "Đúng: từ các tập mục thường xuyên, sinh các luật kết hợp mạnh có confidence >= minconf."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "d"
      ],
      "explanation": "Thuật toán Apriori loại bỏ các tập mục/luật không đạt ngưỡng hỗ trợ tối thiểu (minsup) và sinh ra các luật kết hợp đạt ngưỡng tin cậy tối thiểu (minconf).",
      "ref": "ML_test.pdf, tr.59"
    },
    {
      "id": "e09-q119",
      "chapter": 12,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "association-rules"
      ],
      "dedupKey": "exam:e06-q37",
      "stem": "What does it mean by support count of itemset A?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Total number of transactions not containing A",
          "why": "Sai: phải đếm giao dịch chứa A."
        },
        {
          "id": "b",
          "text": "Number of transactions not containing A / Total number of transactions",
          "why": "Sai."
        },
        {
          "id": "c",
          "text": "Number of transactions containing A / Total number of transactions",
          "why": "Sai: đây là độ hỗ trợ tương đối (support), không phải support count."
        },
        {
          "id": "d",
          "text": "Total number of transactions containing A",
          "why": "Đúng: support count (số đếm hỗ trợ) là tổng số giao dịch chứa tập mục A."
        }
      ],
      "answer": [
        "d"
      ],
      "explanation": "Support count của tập mục A là tổng số giao dịch trong cơ sở dữ liệu có chứa A (còn support là tỷ lệ support_count / tổng số giao dịch).",
      "ref": "ML_test.pdf, tr.59"
    },
    {
      "id": "e09-q120",
      "chapter": 13.1,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-09",
        "ensemble"
      ],
      "dedupKey": "exam:e09-q120",
      "stem": "In an election, N candidates are competing against each other and people are voting for either of the candidates. Voters don't communicate with each other while casting their votes. Which of the ensemble methods, Bagging or Boosting, work similar to above-mentioned election procedure?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Neither Bagging nor Boosting",
          "why": "Sai: cơ chế bỏ phiếu độc lập rất giống Bagging."
        },
        {
          "id": "b",
          "text": "Boosting",
          "why": "Sai: Boosting huấn luyện tuần tự, mô hình sau phụ thuộc vào lỗi của mô hình trước."
        },
        {
          "id": "c",
          "text": "Bagging",
          "why": "Đúng: trong Bagging, các mô hình cơ sở được huấn luyện độc lập song song trên các tập bootstrap rồi tổng hợp bằng bỏ phiếu đa số."
        },
        {
          "id": "d",
          "text": "Bagging and Boosting",
          "why": "Sai vì Boosting không độc lập."
        }
      ],
      "answer": [
        "c"
      ],
      "explanation": "Cử tri bỏ phiếu độc lập không trao đổi với nhau tương tự Bagging (các mô hình thành phần học độc lập và bỏ phiếu/lấy trung bình), khác với Boosting là học tuần tự có phụ thuộc vào lỗi của các mô hình trước.",
      "ref": "ML_test.pdf, tr.61"
    },
    {
      "id": "e09-q121",
      "chapter": 6,
      "type": "multi",
      "level": 3,
      "tags": [
        "exam-09",
        "svm"
      ],
      "dedupKey": "exam:e09-q121",
      "stem": "Let S_{1} and S_{2} be the set of support vectors and w_{1} and w_{2} be the learnt weight vectors for a linearly separable problem using hard and soft margin linear SVMs respectively. Which of the followings are correct?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "S_{1} subset S_{2}",
          "why": "Sai: khi siêu phẳng thay đổi ở soft-margin SVM (C nhỏ), một số vector hỗ trợ cũ của hard-margin có thể không còn là vector hỗ trợ nữa."
        },
        {
          "id": "b",
          "text": "w_{1} = w_{2}",
          "why": "Sai: với C đủ nhỏ, soft-margin SVM có thể chấp nhận vi phạm lề để mở rộng lề hơn nên w_{2} khác w_{1}."
        },
        {
          "id": "c",
          "text": "w_{1} may not be equal to w_{2}.",
          "why": "Đúng: ngay cả khi dữ liệu khả phân tuyến tính, soft-margin SVM với C nhỏ có thể cho nghiệm w_{2} khác w_{1}."
        },
        {
          "id": "d",
          "text": "S_{1} may not be a subset of S_{2}",
          "why": "Đúng: do siêu phẳng có thể xoay/dịch khi C hữu hạn, S_{1} không nhất thiết là tập con của S_{2}."
        }
      ],
      "partial": true,
      "answer": [
        "c",
        "d"
      ],
      "explanation": "Ngay cả trên tập dữ liệu khả phân tuyến tính, với tham số C đủ nhỏ, soft-margin SVM có thể đánh đổi một số vi phạm lề để giảm ||w||^{2}, khiến siêu phẳng đổi hướng/vị trí: do đó w_{1} có thể khác w_{2} và S_{1} có thể không là tập con của S_{2}.",
      "ref": "ML_test.pdf, tr.62"
    },
    {
      "id": "e09-q122",
      "chapter": 6,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-09",
        "svm"
      ],
      "dedupKey": "exam:e09-q122",
      "stem": "What can happen when we use non-linear SVM?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "We are working in the input (original) space",
          "why": "Sai: SVM phi tuyến ánh xạ dữ liệu sang một không gian đặc trưng mới (thường nhiều chiều hơn)."
        },
        {
          "id": "b",
          "text": "A non-linear SVM will be trained in a new feature space",
          "why": "Đúng: dữ liệu được ánh xạ sang không gian đặc trưng mới để huấn luyện SVM."
        },
        {
          "id": "c",
          "text": "a non-linear classifier is used",
          "why": "Đúng: biên quyết định thu được trong không gian đầu vào gốc là một bộ phân lớp phi tuyến."
        },
        {
          "id": "d",
          "text": "We are working in a space which is different from the input space",
          "why": "Đúng: thông qua hàm ánh xạ phi tuyến / kernel, ta làm việc trong không gian đặc trưng khác với không gian đầu vào."
        },
        {
          "id": "e",
          "text": "A non-linear SVM will be trained in the input (original) space",
          "why": "Sai: SVM phi tuyến huấn luyện trong không gian đặc trưng mới (ẩn qua kernel)."
        }
      ],
      "partial": true,
      "answer": [
        "b",
        "c",
        "d"
      ],
      "explanation": "Khi dùng SVM phi tuyến, ta ánh xạ dữ liệu sang không gian đặc trưng mới khác với không gian đầu vào gốc (d), huấn luyện SVM trong không gian mới đó (b), và thu được một bộ phân lớp phi tuyến trong không gian ban đầu (c). Lưu ý: ảnh gốc chỉ đánh dấu b và d (bỏ sót c).",
      "ref": "ML_test.pdf, tr.63"
    },
    {
      "id": "e09-q123",
      "chapter": 5,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-09",
        "neural-network"
      ],
      "dedupKey": "exam:e09-q123",
      "stem": "Below are some choices you might make while training a neural network. Select all of the options that will generally make it more difficult for your network to achieve high accuracy on the test data.",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Normalizing the training data but leaving the test data unchanged",
          "why": "Đúng: gây lệch phân phối/thang đo giữa tập huấn luyện và tập kiểm thử, làm giảm mạnh độ chính xác trên tập test."
        },
        {
          "id": "b",
          "text": "Using momentum",
          "why": "Sai: momentum giúp tăng tốc và ổn định hội tụ của gradient descent."
        },
        {
          "id": "c",
          "text": "Initializing the weights to all zeros",
          "why": "Đúng: khởi tạo mọi trọng số bằng 0 gây hiện tượng đối xứng (symmetry), các nơ-ron trong cùng tầng ẩn học giống hệt nhau nên mạng không học được biểu diễn phong phú."
        },
        {
          "id": "d",
          "text": "Reshuffling the training data at the beginning of each epoch",
          "why": "Sai: xáo trộn dữ liệu mỗi epoch giúp SGD hội tụ tốt hơn."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "c"
      ],
      "explanation": "Chuẩn hóa tập train mà không chuẩn hóa tập test (a) làm sai lệch đầu vào lúc kiểm thử; khởi tạo toàn bộ trọng số bằng 0 (c) không phá vỡ được tính đối xứng giữa các nơ-ron. Cả hai đều khiến mạng khó đạt độ chính xác cao trên tập test.",
      "ref": "ML_test.pdf, tr.64"
    },
    {
      "id": "e09-q124",
      "chapter": 8,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-09",
        "clustering",
        "k-means"
      ],
      "dedupKey": "exam:e09-q124",
      "stem": "Which of the followings are wrong about K-means for clustering?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "The performance of K-means may depend on the chosen distance to measure proximity between two points.",
          "why": "Đúng: hiệu năng phân cụm phụ thuộc độ đo khoảng cách."
        },
        {
          "id": "b",
          "text": "The performance of K-means may vary for different runs with random initialization of the means.",
          "why": "Đúng: khởi tạo ngẫu nhiên khác nhau có thể cho kết quả khác nhau."
        },
        {
          "id": "c",
          "text": "K-means cannot get overfitting since no loss function is used for training",
          "why": "SAI: K-means có hàm mất mát (tổng bình phương khoảng cách nội cụm SSE) và có thể bị quá khớp khi số cụm K quá lớn."
        },
        {
          "id": "d",
          "text": "K-means will be prone to underfitting when increasing the number of clusters",
          "why": "SAI: tăng số cụm K làm mô hình phức tạp hơn và dễ overfitting, không phải underfitting."
        },
        {
          "id": "e",
          "text": "As the number of clusters increases, the training loss will likely decreases",
          "why": "Đúng: tăng K nhìn chung làm giảm SSE trên tập huấn luyện (bằng 0 khi K = N)."
        }
      ],
      "partial": true,
      "answer": [
        "c",
        "d"
      ],
      "explanation": "K-means tối ưu hàm mất mát SSE (nên c sai) và tăng số cụm K làm mô hình phức tạp hơn, dễ overfitting chứ không phải underfitting (nên d sai).",
      "ref": "ML_test.pdf, tr.66"
    },
    {
      "id": "e09-q125",
      "chapter": 5,
      "type": "multi",
      "level": 3,
      "tags": [
        "exam-09",
        "neural-network",
        "calculation"
      ],
      "dedupKey": "exam:e09-q125",
      "stem": "Suppose our input is two-dimensional sample points, with ten non-exclusive classes those points may belong to (i.e., a point can belong to more than one class). To train a classifier, we build a fully-connected neural network (with bias terms) that has a single hidden layer of twenty units and an output layer of ten units (one for each class). Which statements apply?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "For the hidden units, ReLU activations are more appropriate than linear activations",
          "why": "Đúng: nếu tầng ẩn dùng hàm tuyến tính thì toàn mạng suy biến thành mô hình tuyến tính; ReLU giúp học quan hệ phi tuyến."
        },
        {
          "id": "b",
          "text": "This network will have 240 trainable parameters",
          "why": "Sai: 2*20 + 20*10 = 240 là thiếu các hệ số bias (20 + 10 = 30)."
        },
        {
          "id": "c",
          "text": "For the output units, softmax activations are more appropriate than sigmoid activations",
          "why": "Sai: các lớp KHÔNG loại trừ lẫn nhau (non-exclusive / multi-label), nên cần dùng sigmoid độc lập cho từng đầu ra thay vì softmax (vốn ép tổng xác suất bằng 1)."
        },
        {
          "id": "d",
          "text": "This network will have 270 trainable parameters",
          "why": "Đúng: tầng ẩn có (2 + 1)*20 = 60 tham số, tầng ra có (20 + 1)*10 = 210 tham số, tổng cộng 270 tham số."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "d"
      ],
      "explanation": "1) Tầng ẩn cần hàm phi tuyến như ReLU (a đúng). 2) Vì 10 lớp là non-exclusive (phân loại đa nhãn), đầu ra phải dùng sigmoid độc lập chứ không dùng softmax (c sai). 3) Tổng số tham số có bias: (2 + 1)*20 + (20 + 1)*10 = 60 + 210 = 270 (d đúng). Lưu ý: ảnh gốc gạch đỏ nhầm thêm phương án c.",
      "ref": "ML_test.pdf, tr.67"
    },
    {
      "id": "e09-q126",
      "chapter": 13.1,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-09",
        "ensemble"
      ],
      "dedupKey": "exam:e09-q126",
      "stem": "Which of the following statements about Ensemble Learning (EL) are true?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "EL aims at finding in the combined predictive models the best accurate one",
          "why": "Sai: EL kết hợp dự đoán của nhiều mô hình chứ không nhằm chọn ra một mô hình đơn lẻ tốt nhất."
        },
        {
          "id": "b",
          "text": "EL seeks better predictive accuracy by combining the predictions from multiple models",
          "why": "Đúng: mục tiêu cốt lõi của học kết hợp là tổng hợp dự đoán từ nhiều mô hình để tăng độ chính xác."
        },
        {
          "id": "c",
          "text": "EL reduces variance of single predictive models",
          "why": "Đúng: kết hợp nhiều mô hình (như Bagging/Random Forest) giúp giảm phương sai so với mô hình đơn lẻ."
        },
        {
          "id": "d",
          "text": "EL tries to maximize the predictive accuracy of each of the combined predictive models",
          "why": "Sai: EL chú trọng sự đa dạng của các mô hình cơ sở (có thể là weak learners), không đòi hỏi tối đa hóa từng mô hình riêng lẻ."
        }
      ],
      "partial": true,
      "answer": [
        "b",
        "c"
      ],
      "explanation": "Ensemble Learning kết hợp dự đoán của nhiều mô hình để đạt độ chính xác cao hơn (b) và giúp giảm phương sai của các mô hình dự đoán đơn lẻ (c).",
      "ref": "ML_test.pdf, tr.68"
    },
    {
      "id": "e09-q127",
      "chapter": 7,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "evaluation"
      ],
      "dedupKey": "exam:e07-q01",
      "stem": "Hold-out có phải là một phương pháp để tiền xử lý và hiểu dữ liệu?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Không, nó là một phương pháp để huấn luyện một mô hình từ một tập dữ liệu cho trước",
          "why": "Sai: Hold-out không phải thuật toán huấn luyện."
        },
        {
          "id": "b",
          "text": "Đúng, tất nhiên rồi",
          "why": "Sai."
        },
        {
          "id": "c",
          "text": "Không, nó là một chiến lược để đánh giá một mô hình",
          "why": "Đúng: Hold-out là chiến lược chia tập dữ liệu để đánh giá mô hình."
        }
      ],
      "answer": [
        "c"
      ],
      "explanation": "Hold-out là chiến lược chia dữ liệu (thường thành train/test) phục vụ đánh giá mô hình, không phải phương pháp tiền xử lý dữ liệu.",
      "ref": "ML_test.pdf, tr.69"
    },
    {
      "id": "e09-q128",
      "chapter": 4,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "decision-tree"
      ],
      "dedupKey": "exam:e03-q03",
      "stem": "Cây quyết định ...",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "không phải là phương pháp học có giám sát và cũng không phải là phương pháp học không giám sát",
          "why": "Sai."
        },
        {
          "id": "b",
          "text": "là một phương pháp học có giám sát",
          "why": "Đúng: cây quyết định sử dụng dữ liệu có nhãn để học luật phân tách."
        },
        {
          "id": "c",
          "text": "là một phương pháp học không giám sát",
          "why": "Sai."
        },
        {
          "id": "d",
          "text": "là một phương pháp học có giám sát và cũng là một phương pháp học không giám sát",
          "why": "Sai."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Cây quyết định là một phương pháp học có giám sát (supervised learning).",
      "ref": "ML_test.pdf, tr.70"
    },
    {
      "id": "e09-q129",
      "chapter": 12,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-09",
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
          "why": "Đúng: việc sinh lượng rất lớn các tập mục ứng viên (candidate generation) và quét cơ sở dữ liệu nhiều lần là nút thắt cổ chai kinh điển của Apriori."
        },
        {
          "id": "b",
          "text": "tìm các tập mục thường xuyên",
          "why": "Đây là mục tiêu của thuật toán, không phải tên nút thắt cổ chai cụ thể theo giáo trình."
        },
        {
          "id": "c",
          "text": "số vòng lặp",
          "why": "Số vòng lặp tỷ lệ với kích thước tập mục thường xuyên lớn nhất, nhưng nút thắt nghiêm trọng nhất là bùng nổ sinh ứng viên."
        },
        {
          "id": "d",
          "text": "cắt tỉa",
          "why": "Cắt tỉa là cơ chế giúp tăng tốc, không phải nút thắt cổ chai."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Nút thắt cổ chai nghiêm trọng của Apriori là bước sinh ứng viên (candidate generation) có thể tạo ra số lượng ứng viên khổng lồ (bùng nổ tổ hợp) và đòi hỏi quét dữ liệu nhiều lần. Lưu ý: ảnh gốc tích nhầm b.",
      "ref": "ML_test.pdf, tr.71"
    },
    {
      "id": "e09-q130",
      "chapter": 8,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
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
          "why": "Đúng: hàm mục tiêu SSE giảm đơn điệu (không tăng) sau mỗi bước và số cách phân hoạch là hữu hạn nên K-means đảm bảo hội tụ về một cực tiểu địa phương/điểm dừng."
        },
        {
          "id": "b",
          "text": "False",
          "why": "Sai: K-means luôn hội tụ sau hữu hạn bước (chỉ không đảm bảo cực tiểu toàn cục)."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Vì hàm mục tiêu SSE không tăng sau mỗi vòng lặp và tập các cách gán cụm là hữu hạn, K-means luôn đảm bảo hội tụ tới một cực trị địa phương hoặc điểm dừng.",
      "ref": "ML_test.pdf, tr.74"
    },
    {
      "id": "e09-q131",
      "chapter": 12,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-09",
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
          "why": "Sai: ngược lại, số vòng lặp sẽ tăng."
        },
        {
          "id": "b",
          "text": "tăng theo kích thước của dữ liệu",
          "why": "Sai: kích thước dữ liệu làm tăng chi phí mỗi lần quét, còn số vòng lặp phụ thuộc độ dài tập mục thường xuyên lớn nhất."
        },
        {
          "id": "c",
          "text": "tăng theo kích thước của tập mục thường xuyên lớn nhất",
          "why": "Đúng: mỗi vòng lặp k tìm các tập mục thường xuyên cỡ k, nên tổng số vòng lặp tỷ lệ với kích thước k_{max} của tập mục thường xuyên lớn nhất."
        }
      ],
      "answer": [
        "c"
      ],
      "explanation": "Thuật toán Apriori duyệt theo từng mức kích thước 1, 2, ..., k nên số vòng lặp tăng theo kích thước của tập mục thường xuyên lớn nhất.",
      "ref": "ML_test.pdf, tr.75"
    },
    {
      "id": "e09-q132",
      "chapter": 11,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "data-mining",
        "data-preprocessing"
      ],
      "dedupKey": "exam:e07-q09",
      "stem": "Lựa chọn nào sau đây không là một bài toán của Khai phá dữ liệu?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Khám phá dữ liệu (Data exploration)",
          "why": "Là một phần của quá trình khai phá dữ liệu."
        },
        {
          "id": "b",
          "text": "Phân cụm (Cluster analysis)",
          "why": "Là một bài toán cốt lõi của khai phá dữ liệu."
        },
        {
          "id": "c",
          "text": "Biến đổi dữ liệu (Data Transformation)",
          "why": "Đúng: biến đổi dữ liệu là một bước trong giai đoạn tiền xử lý dữ liệu, không phải một bài toán khai phá dữ liệu."
        },
        {
          "id": "d",
          "text": "Trích rút tri thức (Knowledge extraction)",
          "why": "Là mục tiêu/nhiệm vụ của khai phá dữ liệu."
        }
      ],
      "answer": [
        "c"
      ],
      "explanation": "Biến đổi dữ liệu (Data Transformation) thuộc giai đoạn tiền xử lý dữ liệu trước khi khai phá, không phải là một bài toán của Khai phá dữ liệu.",
      "ref": "ML_test.pdf, tr.77"
    },
    {
      "id": "e09-q133",
      "chapter": 4,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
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
          "why": "ID3 dùng Entropy và Information Gain cho nhãn rời rạc nên không dùng cho hồi quy (CART mới dùng được cho hồi quy)."
        },
        {
          "id": "b",
          "text": "có thể dùng cho bài toán phân loại",
          "why": "ID3 được thiết kế cho bài toán phân loại với biến mục tiêu rời rạc dựa trên Entropy / Information Gain."
        },
        {
          "id": "c",
          "text": "có thể dùng cho cả bài toán phân loại và bài toán hồi quy",
          "why": "Đây là đặc điểm của CART, không phải ID3."
        },
        {
          "id": "d",
          "text": "không thể dùng cho bài toán phân loại cũng như bài toán hồi quy",
          "why": "Sai vì ID3 là thuật toán phân loại kinh điển."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "ID3 (Iterative Dichotomiser 3) sử dụng độ đo Entropy và Information Gain trên các nhãn lớp rời rạc nên được dùng cho bài toán phân loại. (Lưu ý: nút radio trong ảnh chọn nhầm a, dấu tích đen đã sửa đúng thành b).",
      "ref": "ML_test.pdf, tr.90"
    },
    {
      "id": "e09-q134",
      "chapter": 8,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "knn",
        "distance"
      ],
      "dedupKey": "exam:e07-q23",
      "stem": "Những hàm khoảng cách nào sau đây có thể được dùng trong giải thuật học láng giềng gần nhất đối với các biến (thuộc tính) kiểu định danh?\n1. Hàm khoảng cách Hamming\n2. Hàm khoảng cách Manhattan\n3. Hàm khoảng cách Euclidean",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "1, 2 and 3",
          "why": "Manhattan và Euclidean yêu cầu dữ liệu kiểu số/liên tục, không áp dụng trực tiếp cho biến định danh."
        },
        {
          "id": "b",
          "text": "1",
          "why": "Khoảng cách Hamming đếm số thuộc tính khác nhau giữa hai mẫu, phù hợp cho biến định danh (nominal/categorical)."
        },
        {
          "id": "c",
          "text": "3",
          "why": "Euclidean dùng cho thuộc tính số liên tục."
        },
        {
          "id": "d",
          "text": "2",
          "why": "Manhattan dùng cho thuộc tính số liên tục."
        },
        {
          "id": "e",
          "text": "1 and 2",
          "why": "Manhattan không dùng trực tiếp cho biến định danh."
        },
        {
          "id": "f",
          "text": "2 and 3",
          "why": "Cả Manhattan và Euclidean đều dùng cho biến số liên tục."
        },
        {
          "id": "g",
          "text": "1 and 3",
          "why": "Euclidean không dùng trực tiếp cho biến định danh."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Biến kiểu định danh (nominal) chỉ có quan hệ bằng/khác nhau chứ không có thứ tự hay độ lớn số học, nên dùng khoảng cách Hamming (1). Khoảng cách Manhattan (2) và Euclidean (3) dùng cho biến số liên tục.",
      "ref": "ML_test.pdf, tr.94"
    },
    {
      "id": "e09-q135",
      "chapter": 6,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-09",
        "svm"
      ],
      "dedupKey": "exam:e01-q12",
      "stem": "Nhắc lại hàm mục tiêu của soft-margin SVM có dạng ||w||^{2} + C * sum(ξ_{i}). Giảm giá trị của C có thể dẫn đến",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "giảm khả năng overfitting",
          "why": "Giảm C làm giảm phạt vi phạm lề, tăng độ rộng lề (tăng hiệu chỉnh), giúp mô hình tổng quát hơn và giảm khả năng overfitting."
        },
        {
          "id": "b",
          "text": "ít nhạy cảm với ngoại lai (outliers)",
          "why": "Về bản chất giảm C cũng làm mô hình ít nhạy cảm với ngoại lai hơn; tuy nhiên trong đề chọn 1 đáp án, phương án a (giảm overfitting) thường được chọn làm đáp án chính (xem ghi chú giải thích)."
        },
        {
          "id": "c",
          "text": "lề nhỏ hơn",
          "why": "Sai: giảm C làm ưu tiên giảm ||w||^{2} nên lề (2/||w||) sẽ lớn hơn."
        },
        {
          "id": "d",
          "text": "tăng khả năng overfitting",
          "why": "Sai: tăng C mới dễ gây overfitting, giảm C làm giảm overfitting."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "Trong soft-margin SVM, hằng số phạt C kiểm soát đánh đổi giữa độ rộng lề và lỗi vi phạm lề. Khi giảm C, mô hình phạt nhẹ các biến bù ξ_{i} hơn, cho phép lề rộng hơn nên giảm khả năng overfitting (đồng thời cũng ít nhạy cảm hơn với ngoại lai — đây là điểm hơi mơ hồ của câu hỏi chọn 1 phương án; dấu sửa đỏ trong ảnh chọn a).",
      "ref": "ML_test.pdf, tr.107"
    },
    {
      "id": "e09-q136",
      "chapter": 13,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-09",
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
          "why": "Giảm dữ liệu huấn luyện làm mô hình càng dễ bị overfitting hơn."
        },
        {
          "id": "b",
          "text": "Dùng bước tối ưu tham số",
          "why": "Tối ưu siêu tham số (hyperparameter tuning, ví dụ qua cross-validation) giúp chọn độ phức tạp và mức hiệu chỉnh phù hợp để giảm overfitting."
        },
        {
          "id": "c",
          "text": "Đặt hệ số hiệu chỉnh (nếu có) bằng 0",
          "why": "Bỏ hiệu chỉnh (regularization = 0) sẽ làm tăng overfitting."
        },
        {
          "id": "d",
          "text": "Huấn luyện trên nhiều dữ liệu hơn",
          "why": "Thêm dữ liệu huấn luyện giúp giảm phương sai (variance) và khắc phục overfitting hiệu quả."
        }
      ],
      "partial": true,
      "answer": [
        "b",
        "d"
      ],
      "explanation": "Độ chính xác tập huấn luyện rất cao (99%) nhưng trên tập kiểm tra Kaggle rất thấp (67%) là dấu hiệu rõ ràng của quá khớp (overfitting). Để giảm overfitting, ta có thể tối ưu siêu tham số (b) và huấn luyện trên nhiều dữ liệu hơn (d).",
      "ref": "ML_test.pdf, tr.110"
    },
    {
      "id": "e09-q137",
      "chapter": 1,
      "type": "multi",
      "level": 1,
      "tags": [
        "exam-09",
        "basics"
      ],
      "dedupKey": "exam:e01-q20",
      "stem": "Một máy học có thể",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Học một hàm mà có thể ánh xạ từ một đầu vào tới một đầu ra",
          "why": "Đây là bản chất của học có giám sát: học hàm ánh xạ f: X -> Y."
        },
        {
          "id": "b",
          "text": "Học từ một tập dữ liệu cho trước và sau đó tạo ra các phán đoán cho dữ liệu trong tương lai",
          "why": "Mục tiêu cốt lõi của học máy là học từ dữ liệu huấn luyện để khái quát hóa và dự đoán dữ liệu mới."
        },
        {
          "id": "c",
          "text": "Học mà không cần dữ liệu",
          "why": "Sai, học máy bắt buộc cần dữ liệu (hoặc tương tác môi trường tạo dữ liệu)."
        },
        {
          "id": "d",
          "text": "Phán đoán mà không cần học từ dữ liệu",
          "why": "Sai, hệ thống phải học từ dữ liệu mới đưa ra phán đoán học máy."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "b"
      ],
      "explanation": "Hệ thống học máy học từ tập dữ liệu cho trước (chẳng hạn học hàm ánh xạ từ đầu vào đến đầu ra) để đưa ra dự đoán/phán đoán cho dữ liệu mới trong tương lai. Không thể học máy mà không có dữ liệu.",
      "ref": "ML_test.pdf, tr.114"
    },
    {
      "id": "e09-q138",
      "chapter": 8,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-09",
        "clustering",
        "k-means"
      ],
      "dedupKey": "exam:e03-q06",
      "stem": "Cho trước tập dữ liệu không có nhãn gồm N điểm dữ liệu: {x_{1}, x_{2}, ..., x_{N}}. Chúng ta chạy K-means với 50 lần khởi tạo ngẫu nhiên tâm cụm khác nhau (luôn với cùng số lượng tâm cụm K) và thu được 50 bộ tâm cụm khác nhau. Đâu là cách được gợi ý cho việc chọn 1 kết quả từ 50 kết quả trên để sử dụng?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Chỉ có cách duy nhất để chọn là yêu cầu dữ liệu phải có nhãn y_{i}",
          "why": "K-means là học không giám sát, không cần nhãn y_{i} để chọn lần chạy tốt nhất."
        },
        {
          "id": "b",
          "text": "Chọn kết quả mà (1/N) * Σ_{i=1}^{N} ||x_{i} - m_{z_{i}}||^{2} đạt giá trị nhỏ nhất trong 50 lần, với m_{z_{i}} là tâm cụm mà x_{i} được gán vào.",
          "why": "Đây chính là hàm mục tiêu (distortion / MSE) của K-means; lần chạy cho giá trị nhỏ nhất là cực tiểu địa phương tốt nhất tìm được."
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
      "explanation": "Khi chạy K-means nhiều lần với các khởi tạo ngẫu nhiên khác nhau để tránh cực tiểu địa phương xấu, ta chọn bộ tâm cụm làm cực tiểu hóa hàm mục tiêu méo dạng (distortion) J = (1/N) * sum ||x_{i} - m_{z_{i}}||^{2}.",
      "ref": "ML_test.pdf, tr.115"
    },
    {
      "id": "e09-q139",
      "chapter": 3,
      "type": "single",
      "level": 2,
      "tags": [
        "exam-09",
        "linear-regression"
      ],
      "dedupKey": "exam:e03-q11",
      "stem": "Trong hồi quy tuyến tính, ta thường muốn tìm một hàm f(x; w) = w_{0} + w_{1} x_{1} + ... + w_{n} x_{n} từ không gian hàm F, trong đó w = (w_{0}, w_{1}, ..., w_{n}) thuộc một không gian tham số W. Ta có thể nói gì về F và W?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Chúng có thể giao nhau",
          "why": "Phần tử của F là các hàm số ánh xạ R^{n} -> R, còn phần tử của W là các véc-tơ số thực thuộc R^{(n+1)}; hai loại đối tượng này khác bản chất nên không giao nhau."
        },
        {
          "id": "b",
          "text": "Chúng không giao nhau",
          "why": "Đúng: F là tập các hàm số, W là tập các véc-tơ tham số trong R^{(n+1)}; dù có song ánh (tương ứng 1-1) giữa chúng nhưng với tư cách tập hợp thì F và W không giao nhau."
        },
        {
          "id": "c",
          "text": "Chúng là một",
          "why": "Sai, hàm số và véc-tơ tham số là hai đối tượng toán học khác nhau."
        },
        {
          "id": "d",
          "text": "Ta không thể nói chúng giao nhau hay không giao nhau",
          "why": "Sai vì ta biết rõ bản chất phần tử của F (hàm số) và W (véc-tơ tham số) nên khẳng định được chúng không giao nhau."
        }
      ],
      "answer": [
        "b"
      ],
      "explanation": "Không gian hàm F chứa các hàm số f: R^{n} -> R, trong khi không gian tham số W = R^{(n+1)} chứa các véc-tơ số thực w. Tuy có tương ứng 1-1 giữa mỗi véc-tơ w và mỗi hàm f(x; w), nhưng phần tử của hai tập hợp thuộc hai kiểu khác nhau nên F ∩ W = ∅ (chúng không giao nhau). (Lưu ý: ảnh gốc tích nhầm d và đã bị đánh dấu X).",
      "ref": "ML_test.pdf, tr.116"
    },
    {
      "id": "e09-q140",
      "chapter": 3,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "linear-regression"
      ],
      "dedupKey": "exam:e03-q12",
      "stem": "Mô hình hồi quy sau đây thuộc lớp nào? f(x) = w_{0} + w_{1} x_{1} + ... + w_{n} x_{n} trong đó w_{0}, w_{1}, ..., w_{n} là các hệ số hồi quy",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Mô hình tuyến tính",
          "why": "Hàm f(x) là tổ hợp tuyến tính của các tham số w_{0}, ..., w_{n} (và cả các biến x_{1}, ..., x_{n}) nên thuộc lớp mô hình tuyến tính."
        },
        {
          "id": "b",
          "text": "Mô hình phi tuyến",
          "why": "Sai, không có thành phần phi tuyến nào theo tham số w."
        },
        {
          "id": "c",
          "text": "Mô hình phi tham số",
          "why": "Sai, mô hình có số lượng tham số hữu hạn cố định (n+1 tham số) nên là mô hình có tham số (parametric)."
        }
      ],
      "answer": [
        "a"
      ],
      "explanation": "f(x) = w_{0} + w_{1} x_{1} + ... + w_{n} x_{n} là mô hình hồi quy tuyến tính (mô hình có tham số, tuyến tính theo các hệ số hồi quy w).",
      "ref": "ML_test.pdf, tr.116"
    },
    {
      "id": "e09-q141",
      "chapter": 3,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-09",
        "linear-regression",
        "regularization"
      ],
      "dedupKey": "exam:e09-q012",
      "stem": "Hồi quy Ridge sẽ tìm w* = arg min_{w} Σ_{i=1}^{M} (y_{i} - w_{0} - w_{1} x_{i1} - ... - w_{n} x_{in})^{2} + λ ||w||_{2}^{2} khi cần học một hàm từ một tập học {(x_{1}, y_{1}), ..., (x_{M}, y_{M})}. Tham số lambda gợi ý điều gì?",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "Khi lambda -> +oo, hàm học được sẽ có xu hướng bị underfitting",
          "why": "Khi lambda rất lớn, thành phần phạt ép w -> 0 khiến mô hình quá đơn giản (underfitting)."
        },
        {
          "id": "b",
          "text": "Khi lambda -> +oo, hàm học được sẽ có xu hướng bị overfitting",
          "why": "Sai, lambda lớn làm giảm độ phức tạp mô hình nên gây underfitting."
        },
        {
          "id": "c",
          "text": "Khi lambda -> 0, hàm học được sẽ có xu hướng bị underfitting",
          "why": "Sai, khi lambda -> 0 hiệu chỉnh biến mất nên mô hình dễ bị overfitting."
        },
        {
          "id": "d",
          "text": "lambda chẳng liên quan gì đến overfitting hay underfitting",
          "why": "Sai, lambda kiểm soát trực tiếp đánh đổi bias-variance."
        },
        {
          "id": "e",
          "text": "Khi lambda -> 0, hàm học được sẽ có xu hướng bị overfitting",
          "why": "Khi lambda tiến về 0, hồi quy Ridge quay về OLS không hiệu chỉnh nên dễ bị overfitting nếu mô hình phức tạp hoặc có đa cộng tuyến."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "e"
      ],
      "explanation": "Trong hồi quy Ridge, tham số hiệu chỉnh lambda điều khiển mức phạt độ lớn trọng số ||w||_{2}^{2}: khi lambda -> +∞ thì w -> 0 dẫn tới underfitting (a); khi lambda -> 0 thì không còn hiệu chỉnh, mô hình dễ bị overfitting (e).",
      "ref": "ML_test.pdf, tr.117"
    },
    {
      "id": "e09-q142",
      "chapter": 3,
      "type": "single",
      "level": 1,
      "tags": [
        "exam-09",
        "linear-regression"
      ],
      "dedupKey": "exam:e09-q011",
      "stem": "Phương pháp bình phương tối thiểu học một hàm f(x) = w_{0} + w_{1} x_{1} + ... + w_{n} x_{n} từ một tập học có cỡ M bằng cách tìm véc-tơ w* = (w*_{0}, w*_{1}, ..., w*_{n}), trong đó",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "w* = arg min_{w} Σ_{i=1}^{M} (y_{i} - w_{0} - w_{1} x_{i1} - ... - w_{n} x_{in})^{2} + λ ||w||_{2}^{2}",
          "why": "Đây là hồi quy Ridge (có thành phần hiệu chỉnh L2), không phải bình phương tối thiểu chuẩn (OLS)."
        },
        {
          "id": "b",
          "text": "w* = arg min_{w} Σ_{i=1}^{M} (y_{i} - w_{0} - w_{1} x_{i1} - ... - w_{n} x_{in})",
          "why": "Thiếu bình phương sai số; tổng sai số không bình phương có thể triệt tiêu nhau hoặc tiến về -∞."
        },
        {
          "id": "c",
          "text": "w* = arg min_{w} Σ_{i=1}^{M} (y_{i} - w_{0} - w_{1} x_{i1} - ... - w_{n} x_{in})^{2}",
          "why": "Phương pháp bình phương tối thiểu cực tiểu hóa tổng bình phương phần dư (RSS) trên M mẫu huấn luyện."
        }
      ],
      "answer": [
        "c"
      ],
      "explanation": "Phương pháp bình phương tối thiểu (OLS) tìm bộ tham số w* làm cực tiểu hóa tổng bình phương sai số giữa giá trị thực y_{i} và giá trị dự đoán f(x_{i}): Σ_{i=1}^{M} (y_{i} - f(x_{i}))^{2}.",
      "ref": "ML_test.pdf, tr.120"
    },
    {
      "id": "e09-q143",
      "chapter": 8,
      "type": "multi",
      "level": 1,
      "tags": [
        "exam-09",
        "clustering",
        "k-means"
      ],
      "dedupKey": "exam:e03-q37",
      "stem": "Thuật toán K-means",
      "fixedOrder": true,
      "options": [
        {
          "id": "a",
          "text": "có thể hội tụ tới các cụm khác nhau, phụ thuộc vào cách khởi tạo tâm cụm",
          "why": "Đúng: vì hàm mục tiêu không lồi, K-means chỉ hội tụ về cực tiểu địa phương phụ thuộc khởi tạo."
        },
        {
          "id": "b",
          "text": "luôn hội tụ tới một cách phân cụm duy nhất",
          "why": "Sai: kết quả phân cụm phụ thuộc vào vị trí tâm khởi tạo."
        },
        {
          "id": "c",
          "text": "nhạy cảm với dữ liệu ngoại lai (outliers)",
          "why": "Đúng: vì tâm cụm là trung bình cộng (mean) và hàm lỗi dùng bình phương khoảng cách, điểm ngoại lai kéo lệch tâm cụm mạnh."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "c"
      ],
      "explanation": "Hai đặc điểm quan trọng của K-means là: kết quả phụ thuộc vào khởi tạo tâm cụm (a) và rất nhạy cảm với ngoại lai do dùng giá trị trung bình và khoảng cách bình phương (c).",
      "ref": "ML_test.pdf, tr.120"
    },
    {
      "id": "e09-q144",
      "chapter": 7,
      "type": "multi",
      "level": 2,
      "tags": [
        "exam-09",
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
          "why": "Đúng: k-fold cross-validation dùng cho cả model evaluation và model/hyperparameter selection."
        },
        {
          "id": "b",
          "text": "Đánh giá chéo không tốn kém thời gian",
          "why": "Sai: vì phải huấn luyện lại mô hình k lần nên tốn thời gian hơn nhiều so với hold-out."
        },
        {
          "id": "c",
          "text": "Đánh giá chéo có thể tốn thời gian",
          "why": "Đúng: k-fold CV đòi hỏi huấn luyện k mô hình (nhất là khi k lớn hoặc dữ liệu lớn)."
        },
        {
          "id": "d",
          "text": "Đánh giá chéo không bị ảnh hưởng xấu từ sự ngẫu nhiên, nghĩa là việc chia tập dữ liệu một cách ngẫu nhiên không làm ảnh hưởng nhiều đến kết quả đánh giá",
          "why": "Đúng: lấy trung bình qua k fold giúp giảm mạnh phương sai do cách chia ngẫu nhiên so với hold-out đơn lẻ."
        },
        {
          "id": "e",
          "text": "Đánh giá chéo (Cross validation) chỉ được sử dụng để đánh giá hiệu quả của một mô hình học máy",
          "why": "Sai ở từ 'chỉ': nó còn được dùng rộng rãi để chọn siêu tham số / lựa chọn mô hình."
        }
      ],
      "partial": true,
      "answer": [
        "a",
        "c",
        "d"
      ],
      "explanation": "Đánh giá chéo (cross-validation) dùng cho cả đánh giá hiệu quả và lựa chọn siêu tham số (a), có thể tốn thời gian vì phải huấn luyện lại nhiều lần (c), nhưng giảm mạnh ảnh hưởng ngẫu nhiên của việc chia dữ liệu (d).",
      "ref": "ML_test.pdf, tr.121"
    }
  ]
});
