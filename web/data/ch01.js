/* Bài 1 – Giới thiệu học máy và khai phá dữ liệu. Blueprint: design/ch01.md, design/ch01-nang-cao.md · Kiểm đáp án: node web/tools/check-ch01.js
   Câu hỏi do AI soạn từ slide L1; ref ghi số trang PDF. q17–q22, tl2 là phần nâng cao. */
DATA.add({
  id: 1, title: 'Giới thiệu học máy và khai phá dữ liệu',
  summary: 'ML và DM, bộ ba (T, P, E), các loại bài toán, thiết kế hệ thống học, no-free-lunch, tổng quát hóa, overfitting.',
  notes: [
    { title: '1. Học máy, khai phá dữ liệu và hai quy trình',
      body: `**Học máy** (machine learning, ML): xây hệ thống **tự cải thiện** nhờ học từ dữ liệu. Là một nhánh của trí tuệ nhân tạo.
**Khai phá dữ liệu** (data mining, DM): **tìm tri thức** mới và hữu dụng từ tập dữ liệu lớn.

Hai lĩnh vực dùng chung nhiều thuật toán, khác nhau ở mục đích: ML cần một hệ thống làm việc tốt, DM cần một hiểu biết.

**Hai quy trình làm việc:**
• **Hướng insight (tr.18):** thu thập → xử lý → trực quan hóa → phân tích, kiểm định → hiểu biết để ra chính sách, quyết định.
• **Hướng sản phẩm (tr.19):** hiểu nghiệp vụ → cách tiếp cận → yêu cầu dữ liệu → thu thập → chuẩn bị → mô hình → đánh giá → triển khai, rồi nhận phản hồi và lặp lại.

Tóm tắt: hỏi “cuối cùng giao ra cái gì”: một quyết định hay một hệ thống đang chạy.`,
      pitfalls: ['Coi ML và DM là hai tên của cùng một thứ. Cùng thuật toán phân cụm có thể phục vụ cả hai mục đích.'] },
    { title: '2. Khi nào nói máy “học”: bộ ba (T, P, E)',
      body: `Máy **học** nếu nó cải thiện một cách đáng tin cậy **hiệu năng P** khi làm **nhiệm vụ T**, nhờ **kinh nghiệm E** (tr.22).

**Ví dụ lọc thư rác (tr.23):**
• **T:** đoán thư nào là thư rác.
• **P:** tỉ lệ thư được phân đúng.
• **E:** các thư cũ, mỗi thư có nhãn rác / thường.

**Cách kiểm tra nhanh:** thêm E thì P có tăng không? Không có E, hoặc P không đổi, thì không phải học.

P có khi khó định nghĩa. Với bài đặt chú thích cho ảnh, slide để dấu hỏi ở P: một ảnh có nhiều câu mô tả đều đúng.

Tóm tắt: T là làm gì, P là đo thế nào, E là học từ đâu.`,
      pitfalls: ['Đo P trên chính dữ liệu đã học: nhớ hết là được điểm tối đa.', 'Chạy nhanh hơn nhờ máy mới không phải là học.'] },
    { title: '3. Máy học cái gì: hàm, mô hình, tham số',
      body: `Máy học một **ánh xạ** f từ quan sát x tới đầu ra y (tr.25). Ta giả sử có hàm thật y* nhưng không biết, và tìm f gần với y*.

Ba thứ hay bị lẫn:
• **Dữ liệu:** các cặp (x_{i}, y_{i}) đã thu thập.
• **Mô hình:** dạng của f, ví dụ đường thẳng, cây quyết định, mạng nơ-ron. Học mô hình là tìm **tham số** của nó.
• **Thuật toán học:** cách tìm ra f, ví dụ bình phương tối thiểu, ID3, lan truyền ngược.

**Ví dụ:** f(x) = w_{0} + w_{1}x là mô hình; bình phương tối thiểu là thuật toán tìm w_{0}, w_{1}.

Tóm tắt: thuật toán học nhận dữ liệu, trả ra mô hình.`,
      pitfalls: ['Gọi ID3 là mô hình. ID3 là thuật toán, **cây quyết định** mới là mô hình.',
        'Slide tr.26 đánh số x tới N, y tới M. Trong học có giám sát mỗi x có một y nên M = N, như tr.27.'] },
    { title: '4. Các loại bài toán',
      body: `Nhìn vào **y** để biết loại bài toán:

• **Phân lớp** (classification): y thuộc một tập rời rạc, mỗi x có **một** nhãn.
• **Đa nhãn** (multilabel): y là một **tập con** của các nhãn.
• **Hồi quy** (regression): y là số thực.
• **Không giám sát** (unsupervised): không có y. Tìm cụm, cấu trúc ẩn, xu hướng.

**Ví dụ:** thư rác / thường → phân lớp. Ảnh gắn thẻ {chim, tổ, cây} → đa nhãn. Đoán chỉ số chứng khoán → hồi quy. Tìm cộng đồng trên mạng xã hội → không giám sát.

**Đếm đầu ra:** có L nhãn thì phân lớp có L đầu ra, đa nhãn có 2^{L} (kể cả tập rỗng).

Tóm tắt: có nhãn không → một hay nhiều nhãn → nhãn rời rạc hay số thực.`,
      pitfalls: ['Nhãn viết bằng số thì là hồi quy. Mã quận 1–12 chỉ là tên; quận 6 không phải “gấp đôi” quận 3.',
        'Phân cụm là phân lớp. Phân cụm không có nhãn cho trước.',
        'Slide tr.28 xếp sentiment analysis vào đa nhãn, Bài 11 tr.15 lại coi là hai lớp. Cả hai đều được, tùy cách gán nhãn.'] },
    { title: '5. Thiết kế một hệ thống học',
      body: `Bốn quyết định, theo thứ tự (tr.33–34):

1) **Loại hàm cần học:** X → {0, 1}, X → tập nhãn, hay X → R.
2) **Tập học:** có nhãn không? Có **đại diện** cho cả không gian dữ liệu không?
3) **Dạng mô hình f:** tuyến tính, cây, mạng nơ-ron…
4) **Thuật toán** để học f: bình phương tối thiểu, Ridge, ID3, lan truyền ngược…

Tập học giữ vai trò then chốt: mô hình không thể biết điều chưa từng xuất hiện trong dữ liệu.

**Ví dụ:** đoán giá nhà → X → R; tập học là các căn đã bán ở **mọi** quận; mô hình tuyến tính; thuật toán bình phương tối thiểu.

Tóm tắt: bài toán → dữ liệu → mô hình → thuật toán.`,
      pitfalls: ['Chọn thuật toán trước rồi mới tìm bài toán cho nó.'] },
    { title: '6. No-free-lunch và tổng quát hóa',
      body: `**No-free-lunch (tr.35):** không thuật toán nào thắng mọi thuật toán khác trên **mọi** miền bài toán. Tốt ở nhóm này thì phải trả giá ở nhóm khác.

Hệ quả: phải thử và so sánh trên bài toán của mình. Hiểu biết về bài toán giúp chọn đúng loại mô hình.

**Tổng quát hóa** (generalization): đoán tốt trên quan sát **mới**, không chỉ trên tập học. Đây mới là mục tiêu của học máy.

**Ví dụ:** một bảng tra cứu nhớ hết 1000 thư cũ đúng 100% trên tập học nhưng không nói được gì về thư thứ 1001.

Tóm tắt: học là để dùng cho cái chưa thấy.`,
      pitfalls: ['Hiểu định lý thành “thuật toán nào cũng như nhau”. Trên **một** bài toán cụ thể, có thuật toán tốt hơn hẳn.'] },
    { title: '7. Overfitting',
      body: `Học vẹt: thuộc hết bài cũ, gặp bài mới thì sai.

**Định nghĩa (Mitchell):** h bị **overfitting** nếu có hàm g khác mà
\`\`\`
lỗi trên tập học:      h nhỏ hơn g
lỗi trên dữ liệu mới:  h lớn hơn g
\`\`\`
**Underfitting:** mô hình quá đơn giản, lỗi cao ở **cả hai** nơi.

**Ba nguyên nhân (tr.38):** mô hình quá phức tạp; dữ liệu học có nhiễu; tập học quá nhỏ, không đại diện.

**Ví dụ (tr.40):** cây quyết định càng to thì accuracy trên tập học càng tăng, nhưng accuracy trên tập kiểm tra tăng một đoạn rồi giảm.

**Chính quy hóa** (regularization) là cách hay dùng để hạn chế, xem Bài 13.

Tóm tắt: lỗi học thấp chưa nói lên điều gì; phải nhìn lỗi trên dữ liệu mới.`,
      pitfalls: ['Lỗi trên dữ liệu mới cao thì kết luận ngay là overfitting. Phải xem lỗi học: nếu cũng cao thì là underfitting.',
        'Slide tr.38 viết g “**might be** worse” trên tập học. Định nghĩa gốc cần g **kém hơn** thật; nếu không, một hàm tệ ở cả hai nơi cũng bị gọi là overfitting.'] }
  ],
  questions: [
    { id: 'ch01-q01', type: 'single', level: 1, tags: ['gioi-thieu'],
      stem: 'Theo slide, **mục đích** của khai phá dữ liệu là gì?',
      options: [
        { id: 'a', text: 'Tìm tri thức mới và hữu dụng từ các tập dữ liệu', why: 'Đúng định nghĩa ở tr.16.' },
        { id: 'b', text: 'Xây hệ thống tự cải thiện nhờ học từ dữ liệu', why: 'Đây là mục đích của **học máy**.' },
        { id: 'c', text: 'Lưu trữ dữ liệu sao cho truy vấn được nhanh', why: 'Đây là việc của hệ quản trị cơ sở dữ liệu.' },
        { id: 'd', text: 'Thu thập dữ liệu từ nhiều nguồn khác nhau', why: 'Thu thập là bước chuẩn bị, chưa tạo ra tri thức.' }
      ], answer: ['a'],
      explanation: 'ML hướng tới một hệ thống làm việc tốt; DM hướng tới tri thức cho con người dùng. Hai bên dùng chung nhiều thuật toán.', ref: 'Bài 1 tr.16' },

    { id: 'ch01-q02', type: 'single', level: 1, tags: ['tpe'],
      stem: 'Theo định nghĩa trong slide, khi nào ta nói một máy **học**?',
      options: [
        { id: 'a', text: 'Khi hiệu năng P ở nhiệm vụ T được cải thiện nhờ kinh nghiệm E', why: 'Đủ ba thành phần T, P, E và có sự **cải thiện**.' },
        { id: 'b', text: 'Khi máy lưu lại được toàn bộ kinh nghiệm E', why: 'Lưu dữ liệu là nhớ, chưa chắc làm nhiệm vụ tốt hơn.' },
        { id: 'c', text: 'Khi máy làm nhiệm vụ T ngày càng nhanh', why: 'Nhanh hơn có thể do phần cứng, không do kinh nghiệm.' },
        { id: 'd', text: 'Khi máy làm nhiệm vụ T đúng theo mọi quy tắc mà chuyên gia đã viết sẵn', why: 'Không có kinh nghiệm E nào ở đây; quy tắc cố định thì P không đổi.' }
      ], answer: ['a'],
      explanation: 'Một bài toán học được mô tả bằng bộ ba (T, P, E). Muốn biết có học hay không, hãy hỏi: thêm E thì P có tăng không?', ref: 'Bài 1 tr.22' },

    { id: 'ch01-q03', type: 'table', level: 2, tags: ['tpe'],
      stem: 'Hệ thống nhận dạng chữ số viết tay cho bưu điện. Mỗi mô tả dưới đây là thành phần nào của bài toán học?\n**T** = nhiệm vụ · **P** = thước đo hiệu năng · **E** = kinh nghiệm · **N** = không thuộc bộ ba',
      corner: '', rows: ['Đọc ảnh một chữ số và cho biết đó là số nào', 'Tỉ lệ ảnh **mới** được đọc đúng', '60 000 ảnh đã có đáp số đi kèm', 'Máy chủ có một GPU'], cols: ['Mã'],
      mode: 'text', answer: { '0|0': 'T', '1|0': 'P', '2|0': 'E', '3|0': 'N' },
      explanation: 'T là việc phải làm, P là cách chấm điểm việc đó, E là nguồn để học. Phần cứng ảnh hưởng tốc độ nhưng không định nghĩa bài toán.', ref: 'Bài 1 tr.22–23' },

    { id: 'ch01-q04', type: 'table', level: 3, tags: ['loai-bai-toan'],
      stem: 'Xếp mỗi tình huống vào một loại bài toán.\n**PL** = phân lớp (mỗi mẫu đúng một nhãn, hai hay nhiều lớp) · **DN** = phân loại đa nhãn · **HQ** = hồi quy · **KGS** = không giám sát',
      corner: '', rows: ['Từ doanh thu các ngày trước, đoán **số tiền** bán được ngày mai', 'Xếp mỗi bài hát vào đúng một trong 8 thể loại, có sẵn bài hát đã gắn thể loại', 'Gán cho mỗi phim **mọi** chủ đề phù hợp trong 20 chủ đề, có sẵn phim đã gán', 'Tìm các nhóm bạn thân trên mạng xã hội, chỉ biết ai kết bạn với ai', 'Đoán một đơn hàng có bị hoàn trả hay không, từ các đơn cũ đã biết kết quả', 'Tìm chủ đề đang nổi lên từ hàng triệu bài đăng không có nhãn', 'Đoán nhiệt độ cao nhất ngày mai từ số liệu nhiều năm'], cols: ['Mã'],
      mode: 'text', answer: { '0|0': 'HQ', '1|0': 'PL', '2|0': 'DN', '3|0': 'KGS', '4|0': 'PL', '5|0': 'KGS', '6|0': 'HQ' },
      explanation: 'Hỏi lần lượt: có y cho trước không? Không có → KGS (nhóm bạn, chủ đề nổi). Có thì y là số thực → HQ (tiền, nhiệt độ); y là một nhãn → PL (thể loại, hoàn hay không); y là một tập nhãn → DN (chủ đề phim).', ref: 'Bài 1 tr.27–32' },

    { id: 'ch01-q05', type: 'single', level: 2, tags: ['loai-bai-toan'],
      stem: 'Một công ty giao hàng muốn đoán **mã quận** (1, 2, …, 12) từ dòng địa chỉ khách gõ. Có 50 000 địa chỉ cũ đã biết mã quận. Đây là bài toán gì?',
      options: [
        { id: 'a', text: 'Phân lớp với 12 lớp', why: 'Mã quận là tên gọi thuộc một tập rời rạc cho trước, mỗi địa chỉ có đúng một mã.' },
        { id: 'b', text: 'Hồi quy, vì đầu ra là một số', why: 'Số ở đây chỉ là tên. Đoán 6.5, hay coi nhầm 3 thành 4 là “sai ít”, đều vô nghĩa.' },
        { id: 'c', text: 'Phân loại đa nhãn, vì có nhiều hơn hai nhãn', why: 'Đa nhãn là **một mẫu có nhiều nhãn cùng lúc**, không phải có nhiều nhãn để chọn.' },
        { id: 'd', text: 'Không giám sát, vì địa chỉ là văn bản tự do', why: 'Dạng của x không quyết định; dữ liệu cũ đã có nhãn nên là có giám sát.' }
      ], answer: ['a'],
      explanation: 'Phép thử: trung bình của hai nhãn có nghĩa không? Trung bình quận 2 và quận 10 không phải quận 6. Không có nghĩa thì là phân lớp.', ref: 'Bài 1 tr.27–28' },

    { id: 'ch01-q06', type: 'table', level: 2, tags: ['loai-bai-toan'],
      stem: 'Có 4 nhãn: chim, tổ, cây, người. Với **một** bức ảnh, có bao nhiêu đầu ra khác nhau có thể xảy ra? Với đa nhãn, tính cả trường hợp ảnh không có nhãn nào.',
      corner: '', rows: ['Phân lớp nhiều lớp (multiclass)', 'Phân loại đa nhãn (multilabel)'], cols: ['Số đầu ra'],
      mode: 'num', tol: 0, answer: { '0|0': 4, '1|0': 16 },
      explanation: 'Nhiều lớp: chọn đúng một trong 4 nhãn. Đa nhãn: mỗi nhãn có hoặc không, 2^{4} = 16 tập con. Số đầu ra của đa nhãn tăng rất nhanh: 20 nhãn đã là hơn một triệu.', ref: 'Bài 1 tr.28' },

    { id: 'ch01-q07', type: 'single', level: 2, tags: ['tpe'],
      stem: 'Với bài lọc thư rác, slide ghi rõ P. Với bài đặt chú thích cho ảnh, slide ghi “**P: ?**”. Vì sao P của bài thứ hai khó xác định hơn?',
      options: [
        { id: 'a', text: 'Một ảnh có nhiều câu mô tả đều đúng', why: '“Bé gái ôm mèo” và “cô bé đang âu yếm con mèo” khác chữ nhưng cùng đúng.' },
        { id: 'b', text: 'Không thu thập được ảnh có kèm mô tả', why: 'Thu thập được: E ở tr.24 chính là tập ảnh có mô tả ngắn.' },
        { id: 'c', text: 'Đây là bài toán không giám sát nên không có P', why: 'Mỗi ảnh học có mô tả kèm theo, tức có y. Và bài toán học nào cũng cần P.' },
        { id: 'd', text: 'Ảnh có nhiều điểm ảnh nên tính P rất chậm', why: 'P chấm câu mô tả, không chấm từng điểm ảnh.' }
      ], answer: ['a'],
      explanation: 'Thư rác chỉ có hai đáp án nên đếm đúng sai là đủ. Đầu ra là câu văn thì cần thước đo mềm hơn, hoặc nhờ người chấm. Chọn P là một phần quan trọng khi phát biểu bài toán.', ref: 'Bài 1 tr.23–24' },

    { id: 'ch01-q08', type: 'order', level: 2, tags: ['quy-trinh'],
      stem: 'Sắp xếp các bước của quy trình **hướng sản phẩm** (product-driven), tính cho một vòng.',
      items: [
        { id: 'bu', text: 'Hiểu nghiệp vụ (business understanding)' }, { id: 'aa', text: 'Chọn cách tiếp cận phân tích (analytic approach)' },
        { id: 'dr', text: 'Xác định yêu cầu dữ liệu (data requirements)' }, { id: 'dc', text: 'Thu thập dữ liệu (data collection)' },
        { id: 'dp', text: 'Chuẩn bị dữ liệu (data preparation)' }, { id: 'mo', text: 'Xây mô hình (modeling)' },
        { id: 'ev', text: 'Đánh giá (evaluation)' }, { id: 'de', text: 'Triển khai (deployment)' }
      ], answerOrder: ['bu', 'aa', 'dr', 'dc', 'dp', 'mo', 'ev', 'de'],
      explanation: 'Phải biết cần giải bài toán gì thì mới biết cần dữ liệu nào. Slide còn có bước hiểu dữ liệu (data understanding) nằm giữa thu thập và chuẩn bị. Sau triển khai là phản hồi, và cả vòng lặp lại.', ref: 'Bài 1 tr.19' },

    { id: 'ch01-q09', type: 'single', level: 2, tags: ['gioi-thieu', 'quy-trinh'],
      stem: 'Dự án nào đi theo quy trình **hướng insight** (kết quả là hiểu biết để ra quyết định), không phải hướng sản phẩm?',
      options: [
        { id: 'a', text: 'Phân tích 5 năm dữ liệu xem yếu tố nào đi cùng việc bỏ học, để sửa quy chế học bổng', why: 'Kết quả giao ra là hiểu biết cho người làm chính sách.' },
        { id: 'b', text: 'Xây bộ lọc chạy trong ứng dụng thư, tự động chuyển các thư bị nghi là thư rác vào một mục riêng', why: 'Kết quả là một hệ thống được triển khai và chạy tự động.' },
        { id: 'c', text: 'Làm chức năng gợi ý phim, cập nhật theo lượt xem mỗi ngày', why: 'Có triển khai và vòng phản hồi: hướng sản phẩm.' },
        { id: 'd', text: 'Gắn camera nhận dạng biển số để tự mở cổng', why: 'Hệ thống thay người ra quyết định từng lần, là một sản phẩm.' }
      ], answer: ['a'],
      explanation: 'Hỏi “cuối cùng giao ra cái gì”. Hướng insight kết thúc ở hiểu biết, chính sách, quyết định (tr.18). Hướng sản phẩm kết thúc ở triển khai và phản hồi (tr.19).', ref: 'Bài 1 tr.18–19' },

    { id: 'ch01-q10', type: 'cloze', level: 2, tags: ['quy-trinh', 'loai-bai-toan'],
      stem: 'Hoàn thành bản ghi chú thiết kế hệ thống học.',
      code: `1. Loại hàm cần học
   đơn hàng có bị hoàn hay không       y*: X -> {{b1}}
   gán các thẻ cho một bức ảnh         y*: X -> {{b2}}
   đoán giá nhà                        y*: X -> {{b3}}
2. Tập học
   các quan sát phải {{b4}}
3. Chọn {{b5}}, ví dụ: tuyến tính, cây quyết định, mạng nơ-ron
4. Chọn {{b6}}, ví dụ: bình phương tối thiểu, ID3, lan truyền ngược`,
      blanks: [
        { id: 'b1', choices: ['{0, 1}', 'tập các nhãn', 'R'], answer: '{0, 1}' },
        { id: 'b2', choices: ['tập các nhãn', '{0, 1}', 'R'], answer: 'tập các nhãn' },
        { id: 'b3', choices: ['R', '{0, 1}', 'tập các nhãn'], answer: 'R' },
        { id: 'b4', choices: ['đại diện cho cả không gian dữ liệu', 'giống nhau càng nhiều càng tốt', 'được mô hình đoán đúng sẵn'], answer: 'đại diện cho cả không gian dữ liệu' },
        { id: 'b5', choices: ['dạng mô hình f', 'thuật toán học f', 'thước đo P'], answer: 'dạng mô hình f' },
        { id: 'b6', choices: ['thuật toán học f', 'dạng mô hình f', 'tập kiểm tra'], answer: 'thuật toán học f' }
      ],
      explanation: 'Quyết định đi từ bài toán tới thuật toán. Mô hình trả lời “f có dạng gì”, thuật toán trả lời “tìm f bằng cách nào”.', ref: 'Bài 1 tr.33–34' },

    { id: 'ch01-q11', type: 'table', level: 2, tags: ['quy-trinh'],
      stem: 'Mỗi thứ sau là gì?\n**M** = dạng mô hình · **A** = thuật toán học · **D** = dữ liệu học',
      corner: '', rows: ['Cây quyết định', 'ID3', 'Bình phương tối thiểu (OLS)', 'Hàm tuyến tính w_{0} + w_{1}x', '5000 thư cũ, mỗi thư có nhãn rác / thường', 'Lan truyền ngược (back-propagation)'], cols: ['Mã'],
      mode: 'text', answer: { '0|0': 'M', '1|0': 'A', '2|0': 'A', '3|0': 'M', '4|0': 'D', '5|0': 'A' },
      explanation: 'Các cặp đi với nhau: ID3 học ra cây quyết định; OLS học ra hàm tuyến tính; lan truyền ngược học ra trọng số của mạng nơ-ron. Thuật toán nhận dữ liệu và trả ra mô hình.', ref: 'Bài 1 tr.25–26, 34' },

    { id: 'ch01-q12', type: 'single', level: 2, tags: ['no-free-lunch'],
      stem: 'Định lý **no-free-lunch** khuyên ta điều gì khi chọn thuật toán?',
      options: [
        { id: 'a', text: 'Phải thử và so sánh các thuật toán trên bài toán của mình', why: 'Không thuật toán nào tốt nhất trên mọi miền: tốt ở một nhóm bài toán thì trả giá ở các nhóm còn lại.' },
        { id: 'b', text: 'Trên bài toán của mình, chọn thuật toán nào cũng cho kết quả như nhau', why: 'Định lý nói về **mọi** bài toán gộp lại. Trên một bài cụ thể vẫn có hơn kém rõ rệt.' },
        { id: 'c', text: 'Cứ có đủ dữ liệu thì thuật toán nào cũng đạt kết quả tối đa', why: 'Định lý không nói về lượng dữ liệu; mô hình quá đơn giản thì thêm dữ liệu cũng không đủ.' },
        { id: 'd', text: 'Nên luôn chọn mô hình đơn giản nhất', why: 'Đơn giản nhất cũng chỉ hợp với một số bài toán; có thể gây underfitting.' }
      ], answer: ['a'],
      explanation: 'Vì vậy môn học dạy nhiều thuật toán, và Bài 7 dạy cách so sánh chúng một cách công bằng.', ref: 'Bài 1 tr.35' },

    { id: 'ch01-q13', type: 'multi', level: 2, partial: true, tags: ['overfitting'],
      stem: 'Những yếu tố nào **dễ gây** overfitting theo slide?',
      options: [
        { id: 'a', text: 'Mô hình quá phức tạp, có quá nhiều tham số', why: 'Đủ linh hoạt để khớp cả những chi tiết ngẫu nhiên.' },
        { id: 'b', text: 'Dữ liệu học có nhiễu hoặc sai nhãn', why: 'Mô hình học luôn cả phần sai.' },
        { id: 'c', text: 'Tập học quá nhỏ, không đại diện cho cả không gian', why: 'Quy luật tình cờ của vài mẫu bị coi là quy luật chung.' },
        { id: 'd', text: 'Mô hình quá đơn giản so với quy luật thật', why: 'Gây **underfitting**: lỗi cao ngay trên tập học.' },
        { id: 'e', text: 'Tập học rất lớn và đa dạng', why: 'Điều này giúp **giảm** overfitting.' }
      ], answer: ['a', 'b', 'c'],
      explanation: 'Ba nguyên nhân thường đi cùng nhau: mô hình càng phức tạp thì càng cần nhiều dữ liệu sạch.', ref: 'Bài 1 tr.38' },

    { id: 'ch01-q14', type: 'multi', level: 3, tags: ['overfitting'],
      stem: 'Hàm h bị **overfitting** nếu có một hàm g khác mà h có lỗi **nhỏ hơn** g trên tập học nhưng **lớn hơn** g trên dữ liệu mới. Chỉ xét bốn hàm dưới đây với nhau. Những hàm nào bị overfitting?',
      lang: 'none',
      code: `Hàm   Lỗi tập học (%)   Lỗi dữ liệu mới (%)
h1           2                  18
h2           6                   9
h3           8                   8
h4          20                  21`,
      options: [
        { id: 'h1', text: 'h1', why: 'So với h2: lỗi học 2 < 6 nhưng lỗi mới 18 > 9.' },
        { id: 'h2', text: 'h2', why: 'So với h3: lỗi học 6 < 8 nhưng lỗi mới 9 > 8. Chênh ít vẫn đúng định nghĩa.' },
        { id: 'h3', text: 'h3', why: 'Không hàm nào có lỗi mới thấp hơn 8.' },
        { id: 'h4', text: 'h4', why: 'Lỗi học đã cao nhất, không có g nào kém hơn nó trên tập học. Đây là underfitting.' }
      ], answer: ['h1', 'h2'],
      explanation: 'Định nghĩa của Mitchell là **so sánh hai hàm**, không phải nhìn khoảng cách giữa hai lỗi của một hàm. Trong thực tế, h2 kém h3 rất ít nên thường được chấp nhận.', ref: 'Bài 1 tr.38' },

    { id: 'ch01-q15', type: 'single', level: 2, tags: ['overfitting'],
      stem: 'Đồ thị ở slide vẽ accuracy của cây quyết định theo số nút. Trên tập học, accuracy tăng dần tới gần 0.87. Trên tập kiểm tra, accuracy đạt đỉnh khoảng 0.75 khi cây còn nhỏ (dưới 20 nút) rồi **giảm dần**. Kết luận nào đúng?',
      options: [
        { id: 'a', text: 'Qua một cỡ khá nhỏ, cây càng to càng đoán kém trên dữ liệu mới', why: 'Hai đường tách nhau là dấu hiệu overfitting.' },
        { id: 'b', text: 'Nên dùng cây to nhất, vì khi đó accuracy trên tập học đạt mức cao nhất', why: 'Accuracy trên tập học không cho biết khả năng đoán dữ liệu mới.' },
        { id: 'c', text: 'Cây nhỏ bị overfitting vì accuracy trên tập học thấp', why: 'Accuracy học thấp là dấu hiệu của underfitting.' },
        { id: 'd', text: 'Tập kiểm tra bị lỗi, vì hai đường phải cùng tăng', why: 'Hai đường tách nhau là hiện tượng bình thường khi mô hình ngày càng phức tạp.' }
      ], answer: ['a'],
      explanation: 'Các nút thêm về sau được dựng từ rất ít mẫu, nên bám theo nhiễu. Bài 4 dùng cắt tỉa để dừng ở cỡ vừa phải.', ref: 'Bài 1 tr.40' },

    { id: 'ch01-q16', type: 'table', level: 3, tags: ['overfitting'],
      stem: 'Bài toán này có mức lỗi thấp nhất đạt được khoảng 10%. Chẩn đoán bốn mô hình theo quy tắc:\n• Lỗi học trên 20% → **UF** (underfitting)\n• Lỗi học không quá 20% và lỗi mới cao hơn lỗi học trên 10 điểm phần trăm → **OF** (overfitting)\n• Còn lại → **OK**',
      lang: 'none',
      code: `Mô hình   Lỗi tập học (%)   Lỗi dữ liệu mới (%)
M1              30                  31
M2              12                  14
M3               2                  19
M4              29                  30`,
      corner: '', rows: ['M1', 'M2', 'M3', 'M4'], cols: ['Mã'],
      mode: 'text', answer: { '0|0': 'UF', '1|0': 'OK', '2|0': 'OF', '3|0': 'UF' },
      explanation: 'M1, M4: hai lỗi gần nhau nhưng đều cao, mô hình chưa nắm được quy luật. M3: lỗi học 2% **thấp hơn** cả mức 10% có thể đạt, tức là đã học theo nhiễu. Khoảng cách nhỏ giữa hai lỗi không đủ để kết luận mô hình tốt.', ref: 'Bài 1 tr.39' },

    /* ---------- nâng cao ---------- */
    { id: 'ch01-q17', type: 'table', level: 3, tags: ['tpe', 'overfitting'],
      stem: '**Nâng cao.** Theo định nghĩa (T, P, E), mỗi hệ thống dưới đây thuộc loại nào?\n**H** = có học: làm tốt hơn trên trường hợp **mới** nhờ kinh nghiệm\n**N** = chỉ nhớ: tốt hơn trên trường hợp **đã gặp**, không hơn trên trường hợp mới\n**K** = hiệu năng không cải thiện nhờ kinh nghiệm',
      corner: '', rows: ['Bộ lọc thư: học 1000 thư thì đúng 80% thư mới, học 10 000 thư thì đúng 91% thư mới', 'Chương trình cờ dùng bộ luật do người viết, đánh 5000 ván mà cách đi không đổi', 'Bộ lọc thư: đúng 99% trên các thư đã học, trên thư mới vẫn 60% như trước khi học', 'Chương trình xếp lịch chạy nhanh gấp ba sau khi thay máy chủ, lịch xếp ra y như cũ', 'Máy bán vé: càng nhiều lượt khách, tỉ lệ nghe đúng tên ga của khách mới càng cao', 'Trò đoán chữ: lưu mọi câu đố đã gặp cùng đáp án; gặp câu đố lạ thì đoán bừa như ngày đầu'], cols: ['Mã'],
      mode: 'text', answer: { '0|0': 'H', '1|0': 'K', '2|0': 'N', '3|0': 'K', '4|0': 'H', '5|0': 'N' },
      explanation: 'Hỏi hai câu: có kinh nghiệm nào làm P tăng không (không → K), và P tăng trên trường hợp mới hay chỉ trên trường hợp cũ (chỉ cũ → N). Máy chạy nhanh hơn là do phần cứng, không do E. Bài do Claude soạn.', ref: 'Bài 1 tr.22, 37' },

    { id: 'ch01-q18', type: 'scenario', level: 4, tags: ['no-free-lunch'],
      stem: '**Nâng cao.** Kiểm chứng no-free-lunch trên một thế giới rất nhỏ. X chỉ có 4 điểm, nhãn là 0 hoặc 1. Tập học cho biết x_{1} và x_{2} đều có nhãn **1**. Còn x_{3}, x_{4} chưa biết.\n• Thuật toán **A**: đoán theo nhãn đa số → (1, 1).\n• Thuật toán **B**: đoán ngược đa số → (0, 0).\nBốn khả năng của (y_{3}, y_{4}) là (0,0), (0,1), (1,0), (1,1).',
      parts: [
        { type: 'table', stem: 'Tính số điểm đoán đúng (trong hai điểm x_{3}, x_{4}).', corner: '', rows: ['Trung bình trên cả bốn khả năng, coi như nhau', 'Nếu biết thêm: hàm đích gán cùng một nhãn cho mọi điểm'], cols: ['A', 'B'],
          mode: 'num', tol: 0, answer: { '0|0': 1, '0|1': 1, '1|0': 2, '1|1': 0 },
          explanation: `\`\`\`
(y3, y4)    A đúng    B đúng
(0, 0)         0         2
(0, 1)         1         1
(1, 0)         1         1
(1, 1)         2         0
trung bình     1         1
\`\`\`
Nếu mọi điểm cùng nhãn thì nhãn đó là 1, chỉ còn khả năng (1, 1).` },
        { type: 'single', stem: 'Rút ra điều gì?', options: [
          { id: 'a', text: 'A chỉ hơn B khi giả định của A đúng với bài toán', why: 'Hàng 1 bằng nhau, hàng 2 khác nhau, và khác biệt đến từ giả định.' },
          { id: 'b', text: 'A luôn hơn B vì đoán theo đa số hợp lý hơn', why: '“Hợp lý” chính là một giả định: điểm mới giống điểm cũ. Với (0, 0) thì B thắng.' },
          { id: 'c', text: 'A và B luôn như nhau trên mọi bài toán', why: 'Chỉ bằng nhau khi lấy trung bình; từng bài toán vẫn khác, như hàng 2.' },
          { id: 'd', text: 'Cần mô hình nhiều tham số hơn thì mới thắng được cả hai', why: 'Mọi cách đoán (y₃, y₄) đều có trung bình đúng 1 điểm.' }
        ], answer: ['a'], explanation: 'Mỗi thuật toán mang sẵn một giả định về dữ liệu. Chọn thuật toán là chọn giả định hợp với bài toán.' }
      ],
      explanation: 'Dữ liệu thật hiếm khi “mọi khả năng như nhau”: điểm gần nhau thường có nhãn giống nhau. Nhờ vậy học máy mới có ích. Bài do Claude soạn; slide chỉ phát biểu định lý, phần liệt kê là mở rộng ngoài slide.', ref: 'Bài 1 tr.35' },

    { id: 'ch01-q19', type: 'single', level: 4, tags: ['overfitting', 'quy-trinh'],
      stem: '**Nâng cao.** Nhóm làm ứng dụng nhận giọng nói thu âm toàn bộ dữ liệu ở **một tỉnh**, rồi chia ngẫu nhiên thành tập học và tập kiểm tra. Kết quả: đúng 95% trên tập học, 94% trên tập kiểm tra. Khi phát hành **toàn quốc**, chỉ đúng 70%. Việc nào nên làm trước?',
      options: [
        { id: 'a', text: 'Thu thêm giọng nói của các vùng khác, đưa vào cả tập học lẫn tập kiểm tra', why: 'Cả hai tập đều chỉ đại diện cho một tỉnh. Sửa tập học để mô hình biết, sửa tập kiểm tra để con số đáng tin.' },
        { id: 'b', text: 'Giảm độ phức tạp của mô hình vì nó đang overfitting trên tập học', why: '95% và 94% gần bằng nhau: trên giọng của tỉnh này, mô hình tổng quát hóa tốt.' },
        { id: 'c', text: 'Học thêm nhiều vòng trên dữ liệu cũ để vượt 95%', why: 'Dữ liệu cũ không chứa giọng vùng khác, học thêm cũng không biết được.' },
        { id: 'd', text: 'Không cần làm gì, vì tập kiểm tra đã cho 94%', why: 'Tập kiểm tra không giống nơi sử dụng nên 94% không nói về toàn quốc.' }
      ], answer: ['a'],
      explanation: 'Slide tr.33: các quan sát học phải đặc trưng cho **cả không gian dữ liệu**. Chia ngẫu nhiên chỉ bảo đảm hai tập giống **nhau**, không bảo đảm chúng giống thực tế. Bài do Claude soạn.', ref: 'Bài 1 tr.33, 38' },

    { id: 'ch01-q20', type: 'multi', level: 4, partial: true, tags: ['overfitting'],
      stem: '**Nâng cao.** Hai mô hình g (đơn giản) và h (phức tạp) được học trên tập cỡ N tăng dần. Bảng ghi lỗi % dạng **học / mới**. Dùng định nghĩa overfitting của slide (so h với g). Những nhận xét nào **đúng**?',
      lang: 'none',
      code: `N         g (đơn giản)     h (phức tạp)
50          12 / 17           0 / 30
500         14 / 16           4 / 14
50000       15 / 15           7 / 8`,
      options: [
        { id: 'a', text: 'Ở N = 50, h bị overfitting so với g', why: 'Lỗi học 0 < 12 nhưng lỗi mới 30 > 17.' },
        { id: 'b', text: 'Mô hình nên chọn thay đổi theo N: N = 50 chọn g, N = 50000 chọn h', why: 'So lỗi mới: 17 < 30 ở N = 50; 8 < 15 ở N = 50000.' },
        { id: 'c', text: 'Ở N = 500, h vẫn bị overfitting so với g vì lỗi học thấp hơn nhiều', why: 'Lỗi mới của h là 14, đã **thấp hơn** 16 của g, nên không thỏa định nghĩa.' },
        { id: 'd', text: 'h học ngày càng kém vì lỗi học tăng từ 0 lên 7', why: 'Nhiều mẫu hơn thì khó nhớ hết. Lỗi mới giảm từ 30 xuống 8 mới là điều cần nhìn.' },
        { id: 'e', text: 'Thêm dữ liệu có lợi cho hai mô hình như nhau', why: 'Lỗi mới của g chỉ giảm 2 điểm, của h giảm 22 điểm.' }
      ], answer: ['a', 'b'],
      explanation: 'Độ phức tạp “vừa đủ” không cố định mà phụ thuộc lượng dữ liệu. g bị chặn ở khoảng 15% vì quá đơn giản: thêm dữ liệu không chữa được underfitting. Theo dạng câu về yếu tố gây overfitting của CMU 10-601; số liệu do Claude soạn.', ref: 'Bài 1 tr.36, 38–39' },

    { id: 'ch01-q21', type: 'single', level: 4, tags: ['tpe', 'loai-bai-toan'],
      stem: '**Nâng cao.** Ứng dụng gọi xe muốn **nhắc tài xế ngay lúc khách đặt** nếu chuyến có nguy cơ bị khách hủy. Cách phát biểu bài toán học nào dùng được?',
      options: [
        { id: 'a', text: 'T: đoán hủy / không hủy từ thông tin có **lúc đặt**. P: tỉ lệ chuyến sắp hủy được báo và tỉ lệ báo đúng, đo trên chuyến **mới**. E: các chuyến cũ kèm kết quả', why: 'Đầu vào có sẵn khi cần đoán, thước đo đúng mục đích, có nhãn để học.' },
        { id: 'b', text: 'T: đoán hủy / không hủy từ thông tin lúc đặt và **phí hủy đã thu**. P: tỉ lệ chuyến sắp hủy được báo và tỉ lệ báo đúng, đo trên chuyến mới. E: các chuyến cũ kèm kết quả', why: 'Phí hủy chỉ có **sau khi** khách đã hủy. Lúc đặt không có thông tin này.' },
        { id: 'c', text: 'T: đoán hủy / không hủy từ thông tin lúc đặt. P: accuracy đo trên **chính các chuyến đã học**. E: các chuyến cũ kèm kết quả', why: 'Bảng tra nhớ hết chuyến cũ cũng đạt điểm tối đa mà không đoán được chuyến mới.' },
        { id: 'd', text: 'T: chia các chuyến thành những cụm giống nhau. P: số cụm tìm được. E: các chuyến cũ, bỏ cột kết quả', why: 'Bỏ mất nhãn đang có, và số cụm không cho biết chuyến nào sắp bị hủy.' }
      ], answer: ['a'],
      explanation: 'Ba điều cần kiểm: x có sẵn **vào lúc dự đoán** không, P có đo đúng điều mình muốn trên dữ liệu mới không, E có chứa y không. Theo dạng câu chọn kiểu học của Đại học Oslo IN3050; tình huống do Claude soạn.', ref: 'Bài 1 tr.22, 27, 33' },

    { id: 'ch01-q22', type: 'table', level: 3, tags: ['overfitting', 'tpe'],
      stem: '**Nâng cao.** Một “mô hình” chỉ là bảng tra: gặp x đã học thì trả lại đúng nhãn, gặp x lạ thì **đoán ngẫu nhiên** một trong hai lớp (mỗi lớp xác suất 1/2). Mỗi x gồm **10 thuộc tính nhị phân**, nhãn không có nhiễu. Bảng đã lưu **256** x khác nhau. Tính các đại lượng sau (accuracy nhập số trong khoảng 0–1, làm tròn 3 chữ số).',
      corner: '', rows: ['Số x khác nhau có thể có', 'Accuracy trên 256 x đã học', 'Accuracy kỳ vọng trên các x lạ', 'Accuracy kỳ vọng nếu lấy x đều trên toàn không gian'], cols: ['Giá trị'],
      mode: 'num', tol: 0.005, tols: { '0|0': 0 }, answer: { '0|0': 1024, '1|0': 1, '2|0': 0.5, '3|0': 0.625 },
      explanation: `\`\`\`math
Số x: 2^{10} = 1024
Đã học: 256/1024 = 0.25
Toàn không gian: 0.25 · 1 + 0.75 · 0.5 = 0.625
\`\`\`
Đúng 100% trên tập học mà không tổng quát hóa chút nào. Với 30 thuộc tính, bảng tra cần hơn một tỉ dòng; muốn đoán được x lạ thì phải có **giả định** về hàm cần học. Bài do Claude soạn.`, ref: 'Bài 1 tr.37–38' },

    /* ---------- tự luận ---------- */
    { id: 'ch01-tl1', type: 'scenario', essay: true, level: 3, tags: ['tpe', 'loai-bai-toan', 'quy-trinh'],
      stem: '**Tự luận.** Một khoa muốn cảnh báo sớm, vào **giữa kỳ**, những sinh viên có nguy cơ trượt môn. Khoa có dữ liệu 1200 sinh viên các khóa trước, trong đó 96 người trượt. Hãy phát biểu bài toán học (T, P, E) và thiết kế hệ thống ra giấy, rồi trả lời các câu dưới.',
      parts: [
        { type: 'table', stem: 'Cùng dữ liệu, mỗi cách chọn đầu ra cho một loại bài toán nào? **PL** = phân lớp · **DN** = đa nhãn · **HQ** = hồi quy · **KGS** = không giám sát', corner: '', rows: ['Trượt / không trượt', 'Điểm cuối kỳ trên thang 10, có thể lẻ', 'Tập các chương mà sinh viên sẽ làm sai, trong 6 chương', 'Không có đầu ra; tìm các nhóm sinh viên có cách học giống nhau'], cols: ['Mã'],
          mode: 'text', answer: { '0|0': 'PL', '1|0': 'HQ', '2|0': 'DN', '3|0': 'KGS' },
          explanation: 'Loại bài toán do **đầu ra** quyết định, không do dữ liệu đầu vào. Với mục tiêu cảnh báo, cách 1 trực tiếp nhất; cách 2 dùng được nếu đặt thêm ngưỡng.' },
        { type: 'table', stem: 'Xét “mô hình” luôn đoán **không trượt** cho mọi người, chấm trên 1200 sinh viên này. (Accuracy nhập số trong khoảng 0–1.)', corner: '', rows: ['Accuracy', 'Số sinh viên trượt được cảnh báo'], cols: ['Giá trị'],
          mode: 'num', tol: 0.005, tols: { '1|0': 0 }, answer: { '0|0': 0.92, '1|0': 0 },
          explanation: '(1200 − 96)/1200 = 1104/1200 = 0.92. Accuracy cao nhưng vô dụng với mục tiêu cảnh báo.' },
        { type: 'single', stem: 'Nên dùng thông tin nào làm **đầu vào**?', options: [
          { id: 'a', text: 'Điểm quá trình, chuyên cần tới giữa kỳ, ở nhiều khóa', why: 'Có sẵn vào lúc cảnh báo, và tập học đại diện cho nhiều nhóm sinh viên.' },
          { id: 'b', text: 'Điểm quá trình, chuyên cần và điểm thi cuối kỳ', why: 'Giữa kỳ chưa có điểm cuối kỳ, mà điểm này gần như chính là đáp án.' },
          { id: 'c', text: 'Điểm quá trình của riêng lớp có nhiều người trượt nhất', why: 'Một lớp không đại diện cho cả khoa.' },
          { id: 'd', text: 'Mã số sinh viên, vì mỗi người có một mã duy nhất', why: 'Mã duy nhất giúp nhớ từng người cũ, không giúp đoán người mới.' }
        ], answer: ['a'], explanation: 'Hai điều kiện: có sẵn lúc dự đoán, và đại diện cho nơi sẽ dùng.' },
        { type: 'single', stem: 'Thước đo P nào hợp với mục tiêu?', options: [
          { id: 'a', text: 'Tỉ lệ người trượt được báo và tỉ lệ báo đúng, trên khóa mới', why: 'Nhìn thẳng vào nhóm cần giúp, và đo trên dữ liệu mới.' },
          { id: 'b', text: 'Accuracy trên khóa chưa dùng để học', why: 'Mô hình luôn đoán “không trượt” đã đạt khoảng 0.92.' },
          { id: 'c', text: 'Tỉ lệ sinh viên trượt được cảnh báo, đo trên chính dữ liệu đã học', why: 'Đo trên dữ liệu đã học thì học vẹt cũng đạt điểm cao.' },
          { id: 'd', text: 'Số sinh viên được cảnh báo, càng nhiều càng tốt', why: 'Cảnh báo tất cả mọi người thì đạt tối đa mà không ai tin nữa.' }
        ], answer: ['a'], explanation: 'Hai tỉ lệ này là recall và precision ở Bài 7.' }
      ],
      explanation: `**Bài làm mẫu.** T: giữa kỳ, đoán mỗi sinh viên có trượt hay không. P: tỉ lệ người trượt được cảnh báo và tỉ lệ cảnh báo đúng, đo trên khóa mới. E: 1200 sinh viên cũ, đầu vào là điểm quá trình và chuyên cần tới giữa kỳ, nhãn là kết quả cuối kỳ. Đây là phân lớp hai lớp; có thể bắt đầu với cây quyết định vì dễ giải thích cho giảng viên.

**Thang điểm gợi ý (10):** loại bài toán 3; chỉ ra accuracy đánh lừa 2; chọn E 2; chọn P 2; viết gọn (T, P, E) 1. P khác vẫn được điểm nếu có tính tới người trượt bị bỏ sót.

**Hay sai:** lấy điểm cuối kỳ làm đầu vào; chỉ báo accuracy. Bài do Claude soạn.`, ref: 'Bài 1 tr.22–24, 27–34' },

    { id: 'ch01-tl2', type: 'scenario', essay: true, level: 4, tags: ['overfitting'],
      stem: '**Tự luận (nâng cao).** Tập học có bốn điểm (x, y): **(0, 1), (1, 3), (2, 2), (3, 4)**. So sánh ba hàm:\n• h(x) = x^{3} − 4.5x^{2} + 5.5x + 1\n• g(x) = 0.8x + 1.3\n• c(x) = 2.5\nSau đó có thêm hai điểm **mới**: **(2.5, 3)** và **(4, 4.5)**. Dùng tổng bình phương sai số RSS = Σ(y − f(x))^{2}.',
      parts: [
        { type: 'table', stem: 'RSS trên tập học.', corner: 'Hàm', rows: ['h', 'g', 'c'], cols: ['RSS'],
          mode: 'num', tol: 0.01, answer: { '0|0': 0, '1|0': 1.8, '2|0': 5 },
          explanation: `\`\`\`math
h đi qua cả bốn điểm: 0
g: đoán 1.3, 2.1, 2.9, 3.7 → 0.09 + 0.81 + 0.81 + 0.09 = 1.8
c: 1.5^{2} + 0.5^{2} + 0.5^{2} + 1.5^{2} = 5
\`\`\`` },
        { type: 'table', stem: 'Dự đoán và RSS trên hai điểm mới (làm tròn 2 chữ số).', corner: 'Hàm', rows: ['h', 'g', 'c'], cols: ['f(2.5)', 'f(4)', 'RSS mới'],
          mode: 'num', tol: 0.01, given: { '2|0': '2.5', '2|1': '2.5' }, answer: { '0|0': 2.25, '0|1': 15, '0|2': 110.81, '1|0': 3.3, '1|1': 4.5, '1|2': 0.09, '2|2': 4.25 },
          explanation: `\`\`\`math
h(2.5) = 15.625 − 28.125 + 13.75 + 1 = 2.25
h(4) = 64 − 72 + 22 + 1 = 15
h: 0.75^{2} + 10.5^{2} = 110.81
g: 0.3^{2} + 0^{2} = 0.09
c: 0.5^{2} + 2^{2} = 4.25
\`\`\`` },
        { type: 'single', stem: 'Kết luận nào đúng theo định nghĩa của slide?', options: [
          { id: 'a', text: 'h bị overfitting so với g; c bị underfitting', why: 'h hơn g trên tập học (0 < 1.8) nhưng thua xa trên điểm mới. c kém g ở **cả hai** nơi.' },
          { id: 'b', text: 'h tốt nhất vì RSS trên tập học bằng 0', why: 'RSS mới của h là 110.81, tệ nhất trong ba hàm.' },
          { id: 'c', text: 'c bị overfitting so với g vì RSS mới của nó cao hơn', why: 'Muốn gọi là overfitting thì c phải **hơn** g trên tập học, mà 5 > 1.8.' },
          { id: 'd', text: 'h không overfitting, vì ở x = 2.5 nó đoán gần đúng', why: 'Phải nhìn cả dữ liệu mới. Ở x = 4, h đoán 15 trong khi thực tế là 4.5.' }
        ], answer: ['a'], explanation: 'Hàm bậc ba có 4 tham số, vừa đủ để đi qua đúng 4 điểm: nó khớp luôn cả nhiễu.' }
      ],
      explanation: `**Bài làm mẫu.** RSS học: h 0, g 1.8, c 5. RSS mới: h 110.81, g 0.09, c 4.25. h quá phức tạp so với bốn điểm nên overfitting; c quá đơn giản nên underfitting; chọn g.

**Cách giảm overfitting:** thu thêm dữ liệu, dùng mô hình đơn giản hơn, hoặc chính quy hóa (Bài 13).

**Thang điểm gợi ý (10):** lỗi học 3; dự đoán và lỗi mới 3; kết luận bám đúng định nghĩa 3; nêu một cách giảm 1. Dùng lỗi trung bình thay RSS vẫn được điểm.

**Hay sai:** chọn h vì lỗi học bằng 0. Hai điểm mới là rất ít, bài thật cần tập kiểm tra lớn hơn. Bài do Claude soạn.`, ref: 'Bài 1 tr.38–39, 41' }
  ]
});
