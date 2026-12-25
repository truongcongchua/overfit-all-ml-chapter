/* Bài 11 – Tổng quan khai phá dữ liệu. Blueprint: design/ch11.md, design/ch11-nang-cao.md · Kiểm đáp án: node web/tools/check-ch11.js
   Câu hỏi do AI soạn từ slide L11; ref ghi số trang PDF. q16–q21, tl2 là phần nâng cao. */
DATA.add({
  id: 11, title: 'Tổng quan khai phá dữ liệu',
  summary: 'Dữ liệu – thông tin – tri thức, quy trình KDD, nhiệm vụ dự đoán và mô tả, ngoại lai, 4V, số chiều cao.',
  notes: [
    { title: '1. Khai phá dữ liệu là gì',
      body: `Khai phá dữ liệu là **tự động** trích ra **tri thức ẩn**, không hiển nhiên, từ dữ liệu **lớn** (tr.8).

Ba chữ cần giữ:
• **Tự động:** máy tìm, không phải người đọc từng dòng.
• **Ẩn, không hiển nhiên:** chưa biết trước khi tìm.
• **Tri thức:** dùng được để hiểu hoặc để quyết định.

**Để làm gì (tr.5–7):** dự báo (dịch bệnh từ lượt tìm kiếm), khám phá (kênh nào hấp dẫn người xem).

**Ví dụ:** “Liệt kê khách ở Hà Nội” là **truy vấn**, câu trả lời đã nằm sẵn trong bảng. “Khách mua tã thường mua thêm gì” là khai phá.

Tóm tắt: hỏi điều đã ghi sẵn là truy vấn; tìm quy luật chưa ai ghi là khai phá.`,
      pitfalls: ['Mọi việc làm với dữ liệu đều là khai phá. Lọc, sắp xếp, tính tổng để làm báo cáo thì không.'] },
    { title: '2. Từ dữ liệu tới tri thức',
      body: `Bốn tầng, đi từ dưới lên (tr.9–13):

• **Dữ liệu:** giá trị thô đo được. “Nhiệt độ ngoài trời là 5°C.”
• **Thông tin:** dữ liệu đã có ý nghĩa. “Ngoài trời lạnh quá.”
• **Tri thức:** thông tin tổng hợp thành quan hệ, dùng để hành động. “Nếu trời lạnh thì nên mặc áo ấm khi ra ngoài.”
• **Siêu tri thức:** tri thức về tri thức: khi nào, dùng thế nào. “Quy tắc trên không áp dụng cho người đang chạy bộ.”

Càng lên cao thì khối lượng càng **nhỏ**, giá trị càng **lớn**.

**Dấu hiệu nhận biết:** con số trần → dữ liệu; lời diễn giải → thông tin; “nếu… thì…” → tri thức; “quy tắc này dùng khi…” → siêu tri thức.

Tóm tắt: khai phá là leo tháp này.`,
      pitfalls: ['Một bảng triệu dòng số đo vẫn chỉ là dữ liệu. Nhiều không biến nó thành thông tin.'] },
    { title: '3. Quy trình KDD',
      body: `KDD (knowledge discovery in databases) là **cả quá trình** tìm tri thức. Khai phá dữ liệu là **một bước** trong đó (tr.22).
\`\`\`
1. Chọn dữ liệu    (selection)       dữ liệu gốc        -> tập đích
2. Tiền xử lý      (preprocessing)   tập đích           -> dữ liệu sạch
3. Biến đổi        (transformation)  dữ liệu sạch       -> dạng dùng được
4. Khai phá        (data mining)     dạng dùng được     -> mẫu, quy luật
5. Diễn giải       (interpretation)  mẫu, quy luật      -> tri thức
\`\`\`
Từ bất kỳ bước nào cũng có thể **quay lại** bước trước. Theo slide, 70–90% công sức nằm ở các bước chuẩn bị dữ liệu.

**Phân biệt bước 2 với bước 3:** bước 2 sửa cái hỏng (trùng, thiếu, sai); bước 3 đổi dạng cái đã sạch (ngày → thứ trong tuần).

Tóm tắt: chọn → sạch → đổi dạng → khai phá → hiểu.`,
      pitfalls: ['Nói KDD và khai phá dữ liệu là một. Trong bài này, khai phá chỉ là bước 4.',
        'Hình tr.22 ghi “Target **Date**”; đúng là Target **Data**.'] },
    { title: '4. Các nhiệm vụ khai phá',
      body: `**Dự đoán** (predictive): đoán điều chưa biết.
• **Phân lớp:** x thuộc lớp nào? Bình luận khen hay chê.
• **Hồi quy:** x ứng với số nào?
• **Phát hiện ngoại lai:** x có bất thường không? Slide xếp vào nhóm này.

**Mô tả** (descriptive): nêu đặc trưng của dữ liệu đang có.
• **Phân cụm:** nhóm người cùng thích nhảy.
• **Tóm tắt:** trung bình, độ lệch chuẩn; rút gọn bài báo.
• **Mô hình phụ thuộc:** biến nào phụ thuộc biến nào (mức **cấu trúc**), mạnh đến đâu bằng con số (mức **định lượng**).
• **Luật kết hợp:** món nào hay được mua cùng nhau (Bài 12).

Tóm tắt: có một ô trống cần điền cho đối tượng mới → dự đoán; muốn hiểu cả tập → mô tả.`,
      pitfalls: ['Phân cụm là phân lớp. Phân cụm không có nhãn cho trước và thuộc nhóm mô tả.',
        'Việc xếp ngoại lai vào nhóm dự đoán là theo slide; nhiều cách tìm ngoại lai không cần nhãn.'] },
    { title: '5. Ngoại lai, nhiễu và dạng dữ liệu',
      body: `**Ngoại lai** (outlier): đối tượng khác hẳn phần còn lại, **như thể sinh ra từ một cơ chế khác** (tr.16). Ví dụ: giao dịch thẻ bị đánh cắp, tấn công mạng.
**Nhiễu** (noise): sai lệch ngẫu nhiên khi đo. Ví dụ: cân rung nhẹ.

Khác nhau ở cách đối xử: nhiễu thì muốn khử, ngoại lai thì muốn **tìm hiểu**.

**Dạng dữ liệu (tr.20–21):**
• **Có giám sát:** mỗi quan sát có nhãn đầu ra.
• **Không giám sát:** không có nhãn.
• **Siêu dữ liệu** (meta-data): lượt thích, liên kết, thẻ… giúp khám phá thêm nhưng không phải nhãn của bài toán.
• **Có cấu trúc:** dạng bảng. **Phi cấu trúc:** văn bản, ảnh, âm thanh.

Tóm tắt: ngoại lai có thể là thứ đáng tiền nhất trong dữ liệu.`,
      pitfalls: ['Ngoại lai là nhiễu nên cứ xóa. Xóa đi thì mất luôn vụ gian lận cần tìm.'] },
    { title: '6. Thách thức: 4V và số chiều cao',
      body: `**4V (tr.24–27):**
• **Volume:** khối lượng lớn.
• **Variety:** nhiều dạng khác nhau.
• **Velocity:** đến nhanh, phải xử lý kịp.
• **Veracity:** độ tin cậy, dữ liệu có đúng không.

**Tương tác ẩn (tr.29):** d thuộc tính có d(d − 1)/2 cặp; số quan hệ cần xét tăng rất nhanh.

**Số chiều cao (tr.30):** ảnh xám 1024 × 1024 có 1 048 576 chiều, mỗi điểm ảnh là một chiều. Ảnh màu RGB thì gấp 3.

**Lời nguyền số chiều:** chia mỗi chiều thành 10 khoảng thì có 10^{d} ô. d = 2 là 100 ô, d = 6 đã là 1 triệu ô. Dữ liệu trở nên cực thưa.

Tóm tắt: số ô tăng theo **lũy thừa** của số chiều, số mẫu thì không.`,
      pitfalls: ['Ảnh là hình phẳng nên có 2 chiều. Số chiều là số **giá trị** cần để mô tả một mẫu.',
        'Slide tr.24 viết “volumn”; đúng là volume.'] },
    { title: '7. Đọc số liệu cẩn thận',
      body: `Hai đại lượng dễ lẫn khi đọc biểu đồ tăng trưởng:
\`\`\`
Số lần tăng = giá trị cuối / giá trị đầu
Tỉ trọng    = phần của nó / tổng cùng năm
\`\`\`
Một loại có thể tăng rất nhanh mà tỉ trọng không đổi, nếu các loại khác cũng tăng nhanh tương đương.

**Ví dụ:** A từ 10 lên 100, B từ 5 lên 60. A tăng 10 lần nhưng tỉ trọng giảm từ 66.7% xuống 62.5%, vì B tăng 12 lần.

**Dự báo từ quá khứ (tr.5, 7):** đường khớp đẹp với số cũ chưa chứng minh nó đoán đúng tương lai. Phải kiểm trên dữ liệu chưa dùng để khớp.

Tóm tắt: hỏi “so với cái gì” trước khi kết luận.`,
      pitfalls: ['Slide tr.28 viết dữ liệu phi cấu trúc tăng cực nhanh. Đúng về lượng, nhưng theo số trên chính hình đó thì tỉ trọng của nó không tăng (câu 15).'] }
  ],
  questions: [
    { id: 'ch11-q01', type: 'single', level: 1, tags: ['kdd'],
      stem: 'Theo slide, khai phá dữ liệu là gì?',
      options: [
        { id: 'a', text: 'Tự động trích ra tri thức ẩn, không hiển nhiên từ khối dữ liệu lớn', why: 'Đúng định nghĩa ở tr.8.' },
        { id: 'b', text: 'Tổ chức dữ liệu lớn sao cho lưu và truy vấn được nhanh', why: 'Đó là việc của cơ sở dữ liệu; truy vấn trả lại điều đã ghi sẵn.' },
        { id: 'c', text: 'Thu gom dữ liệu từ nhiều nguồn vào một kho chung', why: 'Đó là thu thập và tích hợp, bước chuẩn bị.' },
        { id: 'd', text: 'Vẽ biểu đồ để trình bày dữ liệu cho dễ nhìn', why: 'Trực quan hóa hỗ trợ con người xem, bản thân nó không tự trích ra tri thức.' }
      ], answer: ['a'],
      explanation: 'Từ khóa: **tự động**, **ẩn**, **tri thức**, **dữ liệu lớn**.', ref: 'Bài 11 tr.8' },

    { id: 'ch11-q02', type: 'table', level: 2, tags: ['tri-thuc'],
      stem: 'Một đồng hồ đo nhịp tim. Mỗi phát biểu thuộc tầng nào?\n**D** = dữ liệu · **I** = thông tin · **K** = tri thức · **M** = siêu tri thức',
      corner: '', rows: ['“Nhịp tim đang cao hơn bình thường của người này”', '“118”', '“Nếu nhịp tim lúc nghỉ trên 100 kéo dài thì nên đi khám”', '“Không dùng quy tắc đi khám ở trên cho người vừa tập thể thao xong”', 'Bảng 10 000 số đo nhịp tim, chưa xử lý'], cols: ['Mã'],
      mode: 'text', answer: { '0|0': 'I', '1|0': 'D', '2|0': 'K', '3|0': 'M', '4|0': 'D' },
      explanation: 'Số đo trần là dữ liệu, dù chỉ một số hay 10 000 số. Gắn ý nghĩa “cao hơn bình thường” thì thành thông tin. Quy tắc “nếu… thì…” dẫn tới hành động là tri thức. Biết **khi nào** được dùng quy tắc là siêu tri thức.', ref: 'Bài 11 tr.9–13' },

    { id: 'ch11-q03', type: 'single', level: 2, tags: ['tri-thuc'],
      stem: 'Đi từ dữ liệu lên thông tin rồi tri thức, khối lượng và giá trị thay đổi thế nào?',
      options: [
        { id: 'a', text: 'Khối lượng giảm, giá trị tăng', why: 'Triệu số đo cô đọng thành vài quy tắc dùng được.' },
        { id: 'b', text: 'Khối lượng tăng, giá trị tăng', why: 'Mỗi tầng lọc bớt và cô đọng tầng dưới nên khối lượng không tăng.' },
        { id: 'c', text: 'Khối lượng giảm, giá trị giảm', why: 'Tri thức giúp ra quyết định nên giá trị cao hơn dữ liệu thô.' },
        { id: 'd', text: 'Khối lượng không đổi, giá trị tăng', why: 'Khối lượng giảm rõ rệt; hình tháp ở tr.12 nhỏ dần về đỉnh.' }
      ], answer: ['a'],
      explanation: 'Đáy tháp: khối lượng lớn, giá trị thấp, thường không có ngữ cảnh. Đỉnh tháp: khối lượng nhỏ, giá trị cao, có ngữ cảnh và ý nghĩa.', ref: 'Bài 11 tr.12–13' },

    { id: 'ch11-q04', type: 'order', level: 2, tags: ['kdd'],
      stem: 'Sắp xếp năm bước của quy trình KDD.',
      items: [
        { id: 'se', text: 'Chọn dữ liệu (selection)' }, { id: 'pr', text: 'Tiền xử lý (preprocessing)' }, { id: 'tr', text: 'Biến đổi (transformation)' },
        { id: 'dm', text: 'Khai phá (data mining)' }, { id: 'ie', text: 'Diễn giải, đánh giá (interpretation / evaluation)' }
      ], answerOrder: ['se', 'pr', 'tr', 'dm', 'ie'],
      explanation: 'Làm sạch trước rồi mới biến đổi: tính đặc trưng mới từ dữ liệu còn sai thì đặc trưng cũng sai. Thực tế thường phải quay lại các bước trước nhiều lần.', ref: 'Bài 11 tr.22' },

    { id: 'ch11-q05', type: 'table', level: 3, tags: ['kdd'],
      stem: 'Một sàn bán hàng phân tích đơn hàng. Mỗi việc thuộc bước nào của KDD?\n**SE** = chọn dữ liệu · **PR** = tiền xử lý (sửa lỗi) · **TR** = biến đổi (tạo dạng mới từ dữ liệu sạch) · **DM** = khai phá · **IE** = diễn giải, đánh giá',
      corner: '', rows: ['Xóa các đơn bị ghi trùng', 'Chỉ lấy đơn năm 2025 ở miền Bắc để phân tích', 'Bỏ các luật hiển nhiên, trình bày luật còn lại cho phòng kinh doanh', 'Chạy thuật toán Apriori', 'Từ ngày đặt hàng đã đúng, tạo cột “thứ trong tuần”', 'Điền các ô thiếu ở cột phí giao hàng'], cols: ['Mã'],
      mode: 'text', answer: { '0|0': 'PR', '1|0': 'SE', '2|0': 'IE', '3|0': 'DM', '4|0': 'TR', '5|0': 'PR' },
      explanation: 'Trùng và thiếu là lỗi cần sửa (PR). Tạo cột mới từ dữ liệu đã đúng là đổi dạng (TR). Kết quả của Apriori mới là **mẫu**; phải qua bước diễn giải mới thành tri thức.', ref: 'Bài 11 tr.22' },

    { id: 'ch11-q06', type: 'single', level: 2, tags: ['kdd'],
      stem: 'Theo sơ đồ quy trình KDD trong slide, KDD và bước “data mining” quan hệ thế nào?',
      options: [
        { id: 'a', text: 'Khai phá dữ liệu là một bước trong cả quá trình KDD', why: 'Đó là bước 4, dùng các phương pháp để tìm mẫu từ dữ liệu đã chuẩn bị.' },
        { id: 'b', text: 'Hai tên gọi của cùng một thứ', why: 'Ngoài đời hay dùng lẫn, nhưng trong sơ đồ này KDD còn có chọn, làm sạch, biến đổi, diễn giải.' },
        { id: 'c', text: 'KDD là một bước nằm trong khai phá dữ liệu', why: 'Ngược chiều.' },
        { id: 'd', text: 'Hai quy trình tách rời: KDD cho cơ sở dữ liệu, khai phá cho văn bản, ảnh', why: 'Sơ đồ không chia theo loại dữ liệu.' }
      ], answer: ['a'],
      explanation: 'Slide ghi khoảng 70–90% công sức nằm ở phần chuẩn bị dữ liệu. Chạy thuật toán chỉ là phần nhỏ.', ref: 'Bài 11 tr.22' },

    { id: 'ch11-q07', type: 'table', level: 3, tags: ['nhiem-vu-khai-pha'],
      stem: 'Mỗi yêu cầu ứng với nhiệm vụ nào?\n**PL** = phân lớp · **HQ** = hồi quy · **NL** = phát hiện ngoại lai · **PC** = phân cụm · **LK** = luật kết hợp · **TT** = tóm tắt',
      corner: '', rows: ['Tìm những món hay được mua chung trong một hóa đơn', 'Báo cáo trung bình và độ lệch chuẩn của thời gian giao hàng', 'Tìm những lần quẹt thẻ khác hẳn thói quen của chủ thẻ', 'Cho biết một bình luận là khen hay chê, học từ các bình luận đã gắn nhãn', 'Đoán số km xe còn chạy được từ mức pin và tốc độ', 'Chia người nghe nhạc thành các nhóm có sở thích giống nhau, chưa biết trước có nhóm nào', 'Rút một bài báo dài còn 5 câu'], cols: ['Mã'],
      mode: 'text', answer: { '0|0': 'LK', '1|0': 'TT', '2|0': 'NL', '3|0': 'PL', '4|0': 'HQ', '5|0': 'PC', '6|0': 'TT' },
      explanation: 'Hỏi đầu ra là gì: một nhãn cho trước (PL), một số (HQ), dấu hiệu bất thường (NL), các nhóm chưa có tên (PC), quan hệ “đi cùng nhau” (LK), bản mô tả ngắn (TT).', ref: 'Bài 11 tr.14–18' },

    { id: 'ch11-q08', type: 'multi', level: 1, partial: true, tags: ['nhiem-vu-khai-pha'],
      stem: 'Theo cách chia của slide, những nhiệm vụ nào thuộc nhóm **mô tả** (descriptive)?',
      options: [
        { id: 'a', text: 'Phân cụm', why: 'Tr.17: tìm các nhóm có sẵn trong dữ liệu.' },
        { id: 'b', text: 'Tóm tắt', why: 'Tr.18: tìm mô tả gọn cho một phần dữ liệu.' },
        { id: 'c', text: 'Mô hình phụ thuộc giữa các biến', why: 'Tr.19 xếp dependency modeling vào nhóm mô tả.' },
        { id: 'd', text: 'Khai phá luật kết hợp', why: 'Tr.14 liệt kê dưới nhóm mô tả.' },
        { id: 'e', text: 'Phân lớp', why: 'Đoán nhãn cho đối tượng mới: nhóm **dự đoán**.' },
        { id: 'f', text: 'Hồi quy', why: 'Đoán một số cho đối tượng mới: nhóm **dự đoán**.' }
      ], answer: ['a', 'b', 'c', 'd'],
      explanation: 'Mô tả nói về dữ liệu **đang có**; dự đoán nói về điều **chưa biết**.', ref: 'Bài 11 tr.14–19' },

    { id: 'ch11-q09', type: 'single', level: 2, tags: ['nhiem-vu-khai-pha'],
      stem: 'Mô hình phụ thuộc có hai mức: **cấu trúc** và **định lượng**. Phát biểu nào thuộc mức định lượng?',
      options: [
        { id: 'a', text: 'Hệ số tương quan giữa số giờ học và điểm thi là 0.7', why: 'Cho biết phụ thuộc **mạnh đến đâu** bằng một con số.' },
        { id: 'b', text: 'Điểm thi phụ thuộc vào số giờ học, không phụ thuộc vào màu áo', why: 'Chỉ nói **biến nào** phụ thuộc biến nào: mức cấu trúc.' },
        { id: 'c', text: 'Sinh viên chia thành ba nhóm theo cách học', why: 'Đây là kết quả phân cụm.' },
        { id: 'd', text: 'Sinh viên này được đoán là sẽ đỗ', why: 'Đây là phân lớp, đoán cho một đối tượng.' }
      ], answer: ['a'],
      explanation: 'Mức cấu trúc trả lời “có liên quan không”, mức định lượng trả lời “liên quan mạnh bao nhiêu”.', ref: 'Bài 11 tr.19' },

    { id: 'ch11-q10', type: 'table', level: 2, tags: ['ngoai-lai'],
      stem: 'Xếp mỗi quan sát.\n**NL** = ngoại lai, có vẻ do cơ chế khác, đáng tìm hiểu · **NH** = nhiễu đo ngẫu nhiên · **BT** = bình thường',
      corner: '', rows: ['Cân cùng một vật nhiều lần, kết quả xê dịch ±0.1 g', 'Thẻ của một sinh viên mua hàng 90 triệu lúc 3 giờ sáng ở nước ngoài', 'Bản ghi âm có tiếng xì nhẹ đều đều của micro', 'Một máy chủ bỗng gửi dữ liệu gấp 500 lần mọi ngày', 'Một khách mua 5 món, trong khi khách khác thường mua 1 đến 8 món'], cols: ['Mã'],
      mode: 'text', answer: { '0|0': 'NH', '1|0': 'NL', '2|0': 'NH', '3|0': 'NL', '4|0': 'BT' },
      explanation: 'Ngoại lai lệch **rất xa** và gợi ý một cơ chế khác: thẻ bị đánh cắp, máy bị tấn công. Nhiễu là sai lệch nhỏ, ngẫu nhiên, không mang thông tin. Slide ghi rõ hai khái niệm này khác nhau.', ref: 'Bài 11 tr.16' },

    { id: 'ch11-q11', type: 'table', level: 2, tags: ['du-lieu-lon'],
      stem: 'Mỗi tình huống thể hiện rõ nhất thách thức nào?\n**VO** = volume (khối lượng) · **VA** = variety (đa dạng) · **VE** = velocity (tốc độ) · **VR** = veracity (độ tin cậy)',
      corner: '', rows: ['Một triệu bản ghi đến mỗi giây, phải phản hồi ngay', '30% địa chỉ email khách khai là sai', 'Kho lưu trữ 40 petabyte, không máy đơn nào chứa nổi', 'Phải kết hợp video, văn bản và nhật ký máy chủ', 'Hai cảm biến cùng loại, cùng định dạng, cho hai nhiệt độ khác nhau tại cùng một chỗ'], cols: ['Mã'],
      mode: 'text', answer: { '0|0': 'VE', '1|0': 'VR', '2|0': 'VO', '3|0': 'VA', '4|0': 'VR' },
      explanation: 'Hai cảm biến cùng định dạng nên không phải variety; vấn đề là không biết tin số nào, tức veracity. Volume là lượng đang có, velocity là tốc độ dữ liệu đến.', ref: 'Bài 11 tr.23–27' },

    { id: 'ch11-q12', type: 'table', level: 2, tags: ['so-chieu'],
      stem: 'Đưa ảnh vào mô hình bằng cách xếp mọi giá trị điểm ảnh thành một vectơ. Ảnh xám có 1 giá trị mỗi điểm, ảnh RGB có 3. Vectơ có bao nhiêu chiều? (nhập số nguyên, không dùng dấu ngăn nghìn)',
      corner: 'Ảnh', rows: ['28 × 28, xám', '1024 × 1024, xám', '1024 × 1024, RGB'], cols: ['Số chiều'],
      mode: 'num', tol: 0, answer: { '0|0': 784, '1|0': 1048576, '2|0': 3145728 },
      explanation: `\`\`\`math
28 · 28 = 784
1024 · 1024 = 1048576
1024 · 1024 · 3 = 3145728
\`\`\`
Con số “khoảng 1 triệu chiều” ở slide ứng với ảnh xám. Mỗi điểm ảnh là một thuộc tính, dù ảnh trông “phẳng”.`, ref: 'Bài 11 tr.30' },

    { id: 'ch11-q13', type: 'table', level: 3, tags: ['so-chieu'],
      stem: 'Chia mỗi chiều thành **10 khoảng** thì không gian được chia thành các ô. Có **10^{6}** mẫu, mỗi mẫu rơi vào một ô. Tính các đại lượng sau. (Có thể nhập dạng 1e5; tỉ lệ nhập số trong khoảng 0–1.)',
      corner: '', rows: ['Số ô khi d = 3', 'Số ô khi d = 8', 'Khi d = 8: tỉ lệ ô có ít nhất một mẫu, nhiều nhất là'], cols: ['Giá trị'],
      mode: 'num', tol: 0, tols: { '2|0': 0.0005 }, answer: { '0|0': 1000, '1|0': 100000000, '2|0': 0.01 },
      explanation: `\`\`\`math
d = 3: 10^{3} = 1000 ô, trung bình 1000 mẫu mỗi ô
d = 8: 10^{8} ô
Nhiều nhất 10^{6} ô có mẫu: 10^{6} / 10^{8} = 0.01
\`\`\`
Cùng một triệu mẫu: ở 3 chiều là dày đặc, ở 8 chiều thì ít nhất 99% số ô trống. Đó là lời nguyền số chiều.`, ref: 'Bài 11 tr.30' },

    { id: 'ch11-q14', type: 'single', level: 2, tags: ['nhiem-vu-khai-pha'],
      stem: 'Có 2 triệu bài đăng kèm số lượt thích và liên kết, **không** có nhãn chủ đề. Cần tìm những chủ đề đang nổi. Phát biểu nào đúng?',
      options: [
        { id: 'a', text: 'Đây là bài toán không giám sát; lượt thích chỉ là thông tin hỗ trợ', why: 'Không có đầu ra mong muốn cho từng bài. Lượt thích, liên kết là siêu dữ liệu, có thể giúp tìm tốt hơn.' },
        { id: 'b', text: 'Đây là bài toán có giám sát, vì lượt thích chính là nhãn', why: 'Nhãn phải là đầu ra của bài toán, ở đây là chủ đề. Lượt thích không cho biết chủ đề.' },
        { id: 'c', text: 'Không làm được gì cho tới khi có người gắn nhãn chủ đề cho cả 2 triệu bài', why: 'Phân cụm, tìm xu hướng làm được mà không cần nhãn.' },
        { id: 'd', text: 'Nên bỏ lượt thích và liên kết vì chúng là nhiễu', why: 'Slide nói siêu dữ liệu có thể giúp khám phá thêm tri thức.' }
      ], answer: ['a'],
      explanation: 'Có giám sát hay không phụ thuộc vào việc dữ liệu có **đầu ra cần đoán** hay không, chứ không phải có thêm cột thông tin hay không. Nếu bài toán là đoán lượt thích thì lượt thích mới là nhãn.', ref: 'Bài 11 tr.20' },

    { id: 'ch11-q15', type: 'scenario', level: 3, tags: ['du-lieu-lon'],
      stem: 'Slide có biểu đồ dung lượng lưu trữ theo loại dữ liệu (đơn vị petabyte) và viết “dữ liệu phi cấu trúc tăng cực nhanh”. Hãy kiểm lại bằng số của năm đầu và năm cuối, coi tổng chỉ gồm ba loại này.',
      lang: 'none',
      code: `Loại             2008      2015
Phi cấu trúc    11430    226716
Cơ sở dữ liệu    1952     32188
Email            1652     44091`,
      parts: [
        { type: 'table', stem: 'Tỉ trọng của dữ liệu phi cấu trúc trong tổng (nhập số trong khoảng 0–1, 3 chữ số).', corner: '', rows: ['Năm 2008', 'Năm 2015'], cols: ['Tỉ trọng'],
          mode: 'num', tol: 0.002, answer: { '0|0': 0.76, '1|0': 0.748 },
          explanation: `\`\`\`math
2008: 11430 / 15034 = 0.760
2015: 226716 / 302995 = 0.748
\`\`\`` },
        { type: 'table', stem: 'Dung lượng năm 2015 gấp mấy lần năm 2008? (1 chữ số thập phân)', corner: 'Loại', rows: ['Phi cấu trúc', 'Cơ sở dữ liệu', 'Email'], cols: ['Số lần'],
          mode: 'num', tol: 0.06, answer: { '0|0': 19.8, '1|0': 16.5, '2|0': 26.7 },
          explanation: '226716/11430 = 19.8; 32188/1952 = 16.5; 44091/1652 = 26.7.' },
        { type: 'single', stem: 'Kết luận nào đúng với bảng số?', options: [
          { id: 'a', text: 'Phi cấu trúc tăng rất nhanh về lượng, không tăng về tỉ trọng', why: 'Tăng gần 20 lần, còn tỉ trọng từ 76.0% xuống 74.8%.' },
          { id: 'b', text: 'Dữ liệu phi cấu trúc chiếm phần ngày càng lớn trong tổng dung lượng', why: 'Tỉ trọng giảm nhẹ.' },
          { id: 'c', text: 'Dữ liệu phi cấu trúc là loại tăng nhanh nhất', why: 'Email tăng 26.7 lần, nhanh hơn 19.8 lần.' },
          { id: 'd', text: 'Dữ liệu có cấu trúc gần như không tăng', why: 'Cơ sở dữ liệu tăng 16.5 lần.' }
        ], answer: ['a'], explanation: 'Mọi loại đều tăng hơn chục lần nên tỉ trọng ít thay đổi.' }
      ],
      explanation: 'Câu trên slide không sai, nhưng dễ bị hiểu thành “chiếm phần ngày càng lớn”. Khi đọc biểu đồ, phân biệt **số lần tăng** với **tỉ trọng**.', ref: 'Bài 11 tr.28' },

    /* ---------- nâng cao ---------- */
    { id: 'ch11-q16', type: 'table', level: 3, tags: ['nhiem-vu-khai-pha', 'kdd'],
      stem: '**Nâng cao.** Một ngân hàng nhận sáu yêu cầu. Việc nào là khai phá dữ liệu?\n**TV** = không phải khai phá: truy vấn hoặc tính toán thường · **DD** = khai phá, dạng dự đoán (gồm cả phát hiện bất thường, theo slide) · **MT** = khai phá, dạng mô tả',
      corner: '', rows: ['Liệt kê khách hàng ở Hà Nội có số dư trên 1 tỉ', 'Tính lợi nhuận của từng khách theo công thức kế toán, rồi đánh dấu khách có lợi nhuận âm', 'Đoán lợi nhuận mà một khách **mới** sẽ mang lại, dựa vào khách cũ', 'Tìm các nhóm khách có thói quen chi tiêu giống nhau', 'Cảnh báo những giao dịch khác thường so với lịch sử của thẻ', 'Sắp xếp danh sách nhân viên theo mã số'], cols: ['Mã'],
      mode: 'text', answer: { '0|0': 'TV', '1|0': 'TV', '2|0': 'DD', '3|0': 'MT', '4|0': 'DD', '5|0': 'TV' },
      explanation: 'Hàng 2 và hàng 3 cùng nói về lợi nhuận nhưng khác hẳn: một bên áp công thức có sẵn lên số có sẵn, một bên phải tìm quy luật để đoán điều chưa biết. Ngưỡng “âm” do người đặt, máy không tìm ra điều gì mới. Theo dạng bài 1.1 của sách Tan–Steinbach–Kumar; tình huống do Claude soạn.', ref: 'Bài 11 tr.8, 14–17' },

    { id: 'ch11-q17', type: 'scenario', level: 4, tags: ['ngoai-lai'],
      stem: '**Nâng cao.** Cửa hàng ghi số đơn của 10 ngày: **chín ngày, mỗi ngày 10 đơn; một ngày 100 đơn**. Hệ thống báo ngoại lai khi |z| **lớn hơn 3**, với z = (x − x̄)/s; x̄ và s tính trên cả 10 ngày, s chia cho **n − 1**.',
      parts: [
        { type: 'table', stem: 'Tính cho ngày có 100 đơn, làm tròn 2 chữ số.', corner: '', rows: ['x̄', 's', 'z của ngày 100 đơn'], cols: ['Giá trị'],
          mode: 'num', tol: 0.02, answer: { '0|0': 19, '1|0': 28.46, '2|0': 2.85 },
          explanation: `\`\`\`math
x̄ = (9 · 10 + 100)/10 = 19
s^{2} = (9 · 9^{2} + 81^{2})/9 = 7290/9 = 810, s = 28.46
z = 81/28.46 = 2.85
\`\`\`` },
        { type: 'single', stem: 'Hệ thống không báo gì. Vì sao?', options: [
          { id: 'a', text: 'Ngày đó tự kéo x̄ lên và làm s phình ra', why: 'Không có ngày đó thì x̄ = 10, s = 0. Nó che chính nó.' },
          { id: 'b', text: 'Vì 100 đơn vẫn là mức bình thường của cửa hàng', why: 'Gấp 10 lần mọi ngày còn lại, khác biệt rất rõ.' },
          { id: 'c', text: 'Vì số đơn chưa được chuẩn hóa về [0, 1]', why: 'z không đổi khi nhân hoặc cộng hằng số vào dữ liệu.' },
          { id: 'd', text: 'Vì ngày đó chưa đủ lớn; 1000 đơn thì sẽ báo', why: 'Thử lại: z vẫn bằng 2.85. Với 10 mẫu, z không thể vượt 9/√10 ≈ 2.85.' }
        ], answer: ['a'], explanation: 'Cách sửa: so với các ngày **khác** (tính x̄, s không kể ngày đang xét), hoặc dùng thống kê ít bị kéo như trung vị. Trung vị ở đây là 10, thấy ngay 100 lệch xa.' }
      ],
      explanation: 'Ngưỡng 3 quen dùng không có tác dụng với mẫu nhỏ. Một luật tìm ngoại lai cần được thử trên ví dụ đã biết đáp án. Dạng phân biệt nhiễu – ngoại lai lấy từ sách Tan–Steinbach–Kumar chương 2; bài tính do Claude soạn, là mở rộng ngoài slide.', ref: 'Bài 11 tr.16' },

    { id: 'ch11-q18', type: 'single', level: 4, tags: ['kdd'],
      stem: '**Nâng cao.** Một nhóm có số lượt tìm kiếm hằng năm của một mạng xã hội trong 8 năm. Họ chọn đường cong khớp gần như hoàn hảo với cả 8 năm, kéo dài thêm 8 năm nữa và kết luận: “mạng này sẽ mất gần hết người dùng”. Nhận xét nào xác đáng nhất?',
      options: [
        { id: 'a', text: 'Nên khớp bằng các năm đầu rồi kiểm trên những năm cuối', why: 'Khớp quá khứ chưa chứng minh đoán đúng tương lai; giữ lại vài năm cuối để kiểm là cách rẻ nhất.' },
        { id: 'b', text: 'Kết luận đáng tin vì sai số trên 8 năm gần bằng 0', why: 'Sai số trên dữ liệu đã dùng để khớp luôn lạc quan. Nhiều đường cong khác nhau cùng khớp 8 điểm nhưng đi về các hướng rất khác nhau.' },
        { id: 'c', text: 'Cần thêm tham số cho đường cong để khớp sát hơn nữa', why: 'Khớp sát hơn không giúp dự báo tốt hơn, còn dễ overfitting.' },
        { id: 'd', text: 'Mọi dự báo từ dữ liệu quá khứ đều vô ích nên không cần làm', why: 'Nhiều dự báo có ích; điều cần là kiểm chứng và nêu giới hạn.' }
      ], answer: ['a'],
      explanation: 'Dự báo xa bằng đúng độ dài dữ liệu là ngoại suy rất mạnh, và lượt **tìm kiếm** cũng không phải là số người dùng. Slide tr.7 đặt cạnh nhau hai đường tìm kiếm MySpace và Facebook; thực tế về sau Facebook không sụt như đường ngoại suy (kiến thức ngoài slide). Bài do Claude soạn.', ref: 'Bài 11 tr.5, 7' },

    { id: 'ch11-q19', type: 'scenario', level: 4, tags: ['du-lieu-lon', 'so-chieu'],
      stem: '**Nâng cao.** Bộ dữ liệu có **1000** thuộc tính. Một nhóm kiểm **mọi cặp** thuộc tính khác nhau (không kể thứ tự) xem có liên quan không. Phép kiểm báo nhầm **1%** số cặp vốn không liên quan.',
      parts: [
        { type: 'table', stem: 'Giả sử thật ra **không** cặp nào liên quan.', corner: '', rows: ['Số cặp phải kiểm', 'Số cặp bị báo là “có liên quan” (kỳ vọng)'], cols: ['Giá trị'],
          mode: 'num', tol: 0, answer: { '0|0': 499500, '1|0': 4995 },
          explanation: '1000 · 999 / 2 = 499500. Lấy 1%: 4995 cặp.' },
        { type: 'single', stem: 'Trên dữ liệu thật, nhóm tìm được **5200** cặp “có liên quan”. Nên nghĩ gì?', options: [
          { id: 'a', text: 'Phần lớn có thể là ngẫu nhiên; kiểm lại trên dữ liệu mới', why: 'Riêng báo nhầm đã có thể tạo ra gần 5000 cặp. Cặp thật thì sẽ còn xuất hiện trên dữ liệu mới.' },
          { id: 'b', text: '99% số cặp này là thật vì phép kiểm chỉ nhầm 1%', why: '1% tính trên các cặp **không liên quan**, không tính trên các cặp được báo.' },
          { id: 'c', text: 'Cả 5200 cặp đều sai nên bỏ hết', why: 'Có thể có vài trăm cặp thật lẫn bên trong.' },
          { id: 'd', text: 'Nên thêm thuộc tính vào bộ dữ liệu để có thêm nhiều phát hiện hơn', why: 'Số cặp tăng theo bình phương nên số báo nhầm càng nhiều.' }
        ], answer: ['a'], explanation: 'Tìm trong càng nhiều khả năng thì càng dễ gặp trùng hợp.' }
      ],
      explanation: 'Slide tr.29 nói các tương tác ẩn trong dữ liệu có thể rất nhiều. Mặt trái là các tương tác **giả** cũng rất nhiều. Bước đánh giá của KDD phải lọc chúng. Bài do Claude soạn, phần báo nhầm là mở rộng ngoài slide.', ref: 'Bài 11 tr.22, 29' },

    { id: 'ch11-q20', type: 'scenario', level: 4, tags: ['so-chieu'],
      stem: '**Nâng cao.** Tìm láng giềng gần nhất của điểm Q giữa P1 và P2. Có **một** thuộc tính thật sự có ích và **20** thuộc tính nhiễu, đều đã chuẩn hóa. Chênh lệch so với Q như bảng dưới. Khoảng cách Euclid.',
      lang: 'none',
      code: `Điểm   Chênh ở thuộc tính có ích   Tổng bình phương chênh ở 20 thuộc tính nhiễu
P1              0.1                                 1.0
P2              0.6                                 0.4`,
      parts: [
        { type: 'table', stem: 'Tính khoảng cách tới Q (3 chữ số). Hàng cuối ghi `P1` hoặc `P2`.', corner: '', rows: ['Q – P1', 'Q – P2', 'Láng giềng gần nhất'], cols: ['Chỉ thuộc tính có ích', 'Cả 21 thuộc tính'],
          mode: 'num', tol: 0.003, modes: { '2|0': 'text', '2|1': 'text' }, answer: { '0|0': 0.1, '0|1': 1.005, '1|0': 0.6, '1|1': 0.872, '2|0': 'P1', '2|1': 'P2' },
          explanation: `\`\`\`math
Q–P1 = √(0.1^{2} + 1.0) = √1.01 = 1.005
Q–P2 = √(0.6^{2} + 0.4) = √0.76 = 0.872
\`\`\`` },
        { type: 'single', stem: 'Cách xử lý nào nhắm đúng nguyên nhân?', options: [
          { id: 'a', text: 'Chọn thuộc tính hoặc giảm chiều trước khi tính khoảng cách', why: 'Bỏ 20 thuộc tính nhiễu thì P1 lại là láng giềng gần nhất.' },
          { id: 'b', text: 'Thêm nhiều thuộc tính nữa để khoảng cách được tính chính xác hơn', why: 'Thêm thuộc tính nhiễu thì thuộc tính có ích càng bị lấn át.' },
          { id: 'c', text: 'Nhân mọi thuộc tính với 10', why: 'Mọi khoảng cách cùng gấp 10, thứ tự không đổi.' },
          { id: 'd', text: 'Xóa P2 khỏi dữ liệu', why: 'P2 không sai; với điểm Q khác lỗi sẽ lặp lại.' }
        ], answer: ['a'], explanation: 'Mỗi thuộc tính nhiễu góp một chút, 20 cái cộng lại lớn hơn hẳn thuộc tính có ích.' }
      ],
      explanation: 'Đây là một mặt của lời nguyền số chiều: nhiều chiều vô ích làm khoảng cách mất ý nghĩa. Bài do Claude soạn.', ref: 'Bài 11 tr.30' },

    { id: 'ch11-q21', type: 'single', level: 4, tags: ['kdd'],
      stem: '**Nâng cao.** Phân tích hồ sơ bảo hiểm, thuật toán tìm ra luật mạnh nhất: “có quyền lợi **thai sản** → giới tính **nữ**”, đúng trong 100% trường hợp. Theo quy trình KDD, nên làm gì tiếp?',
      options: [
        { id: 'a', text: 'Mẫu đúng nhưng hiển nhiên; quay lại chọn dữ liệu rồi khai phá lại', why: 'Tri thức phải **mới** và hữu dụng. KDD cho phép quay lại các bước trước.' },
        { id: 'b', text: 'Báo cáo đây là phát hiện quan trọng nhất vì có độ tin cậy cao nhất trong mọi luật', why: 'Ai cũng biết điều này; không giúp ra quyết định nào.' },
        { id: 'c', text: 'Tăng ngưỡng confidence để loại các luật kiểu này', why: 'Luật này có confidence 100%, ngưỡng nào cũng qua. Tăng ngưỡng lại làm mất các luật đáng quan tâm.' },
        { id: 'd', text: 'Kết luận thuật toán chạy sai vì không thể có luật đúng 100%', why: 'Luật đúng 100% là có thể, thường phản ánh định nghĩa hoặc quy định sẵn có.' }
      ], answer: ['a'],
      explanation: 'Độ đo cao không đồng nghĩa với đáng quan tâm. Bước diễn giải, đánh giá là nơi con người lọc ra điều mới, và có thể bỏ cột giới tính hoặc chỉ xét nhóm khác ở vòng sau. Theo một câu trong đề mẫu CISC4631 của Fordham; tình huống do Claude soạn.', ref: 'Bài 11 tr.8, 22' },

    /* ---------- tự luận ---------- */
    { id: 'ch11-tl1', type: 'scenario', essay: true, level: 3, tags: ['kdd', 'nhiem-vu-khai-pha'],
      stem: '**Tự luận.** Chuỗi cà phê muốn biết thói quen mua ở cửa hàng **Hà Nội (HN)**. Đi trọn quy trình KDD trên nhật ký dưới đây, theo đúng thứ tự:\n1) **Chọn:** chỉ lấy cửa hàng HN.\n2) **Tiền xử lý:** bỏ dòng trùng (cùng mã đơn); số tiền tính bằng **nghìn đồng**, sửa dòng ghi nhầm bằng đồng; ô `?` điền bằng trung bình các giá trị biết được **sau khi đã sửa**.\n3) **Khai phá:** tóm tắt số tiền; xét luật Cafe → Bánh với confidence = P(Cafe và Bánh)/P(Cafe), interest = confidence/P(Bánh).\n4) **Diễn giải.**',
      lang: 'none',
      code: `Mã   Thứ   Cửa hàng   Món           Số tiền
1    T2    HN         Cafe, Bánh    60
2    T2    HN         Cafe          35
2    T2    HN         Cafe          35
3    T3    SG         Trà           30
4    T3    HN         Cafe, Bánh    65
5    T4    HN         Trà, Bánh     ?
6    T5    HN         Cafe, Bánh    60000
7    T6    HN         Cafe          40
8    T7    HN         Cafe, Bánh    55`,
      parts: [
        { type: 'table', stem: 'Bước 1 và 2.', corner: '', rows: ['Số dòng sau khi chọn HN', 'Số dòng sau khi bỏ trùng', 'Giá trị điền cho đơn 5 (nghìn đồng)'], cols: ['Giá trị'],
          mode: 'num', tol: 0, tols: { '2|0': 0.01 }, answer: { '0|0': 8, '1|0': 7, '2|0': 52.5 },
          explanation: `\`\`\`math
60000 đồng = 60 nghìn đồng
(60 + 35 + 65 + 60 + 40 + 55)/6 = 315/6 = 52.5
\`\`\`
Để nguyên 60000 thì ra 10042.5; quên bỏ dòng trùng thì ra 50.` },
        { type: 'table', stem: 'Bước 3: luật Cafe → Bánh trên các đơn còn lại (3 chữ số).', corner: '', rows: ['Confidence', 'P(Bánh)', 'Interest'], cols: ['Giá trị'],
          mode: 'num', tol: 0.005, answer: { '0|0': 0.667, '1|0': 0.714, '2|0': 0.933 },
          explanation: `Còn 7 đơn: 1, 2, 4, 5, 6, 7, 8.
\`\`\`math
Có Cafe: 6 đơn; có Cafe và Bánh: 4 đơn; có Bánh: 5 đơn
confidence = 4/6 = 0.667
P(Bánh) = 5/7 = 0.714
interest = 0.667/0.714 = 0.933
\`\`\`` },
        { type: 'single', stem: 'Bước 4: nói gì với chủ cửa hàng về luật này?', options: [
          { id: 'a', text: 'Chưa nên dùng: không hơn mức chung, lại chỉ có 7 đơn', why: '0.667 < 0.714. Nêu thêm hạn chế về cỡ mẫu là cần thiết.' },
          { id: 'b', text: 'Nên làm combo Cafe + Bánh vì 2/3 khách mua Cafe mua thêm Bánh', why: 'Mức chung là 71%. Mua Cafe không làm tăng khả năng mua Bánh.' },
          { id: 'c', text: 'Nên ngừng bán Bánh cho khách mua Cafe', why: 'Interest hơi dưới 1 trên 7 đơn không đủ căn cứ cho kết luận mạnh như vậy.' },
          { id: 'd', text: 'Luật đúng vì cả hai món đều hay xuất hiện', why: 'Hai món phổ biến thì tự nhiên hay đi cùng, đó không phải là quan hệ.' }
        ], answer: ['a'], explanation: 'Một mẫu tìm được chỉ thành tri thức khi đã so với mức chung và đủ dữ liệu.' }
      ],
      explanation: `**Bài làm mẫu.** Chọn HN còn 8 dòng → bỏ trùng còn 7 đơn → 60000 đồng thành 60 → đơn 5 điền 52.5 → trung bình mỗi đơn 52.5 nghìn → luật Cafe → Bánh có interest 0.933, không hữu ích. Bước tiếp theo: lấy nhật ký nhiều tháng rồi làm lại.

**Thang điểm gợi ý (10):** chọn và làm sạch 3; tóm tắt 2; khai phá 3; diễn giải 2. Điền thiếu bằng trung vị vẫn được điểm nếu ghi rõ.

**Hay sai:** tính trung bình khi chưa sửa đơn vị; đếm cả dòng trùng; dừng ở confidence. Bài do Claude soạn; độ đo luật học kỹ ở Bài 12.`, ref: 'Bài 11 tr.18, 22' },

    { id: 'ch11-tl2', type: 'scenario', essay: true, level: 4, tags: ['kdd', 'du-lieu-lon'],
      stem: '**Tự luận (nâng cao).** Một hệ thống đoán số ca cúm mỗi tuần (nghìn ca) từ **lượt tìm kiếm** trên mạng. Từ tuần 5, báo chí đưa tin nhiều về dịch cúm.\nDùng sai số tuyệt đối trung bình MAE = trung bình của |đoán − thực tế|. **Cách đơn giản** để so sánh: đoán tuần này bằng số **thực tế** của tuần ngay trước.',
      lang: 'none',
      code: `Tuần          1    2    3    4    5    6    7
Hệ thống     10   12   15   11   20   24   30
Thực tế      10   13   14   11   10   12   15`,
      parts: [
        { type: 'table', stem: 'Tính MAE, làm tròn 2 chữ số.', corner: '', rows: ['Hệ thống, tuần 1–4', 'Hệ thống, tuần 5–7', 'Cách đơn giản, tuần 5–7'], cols: ['MAE'],
          mode: 'num', tol: 0.01, answer: { '0|0': 0.5, '1|0': 12.33, '2|0': 2 },
          explanation: `\`\`\`math
Tuần 1–4: (0 + 1 + 1 + 0)/4 = 0.5
Tuần 5–7: (10 + 12 + 15)/3 = 12.33
Cách đơn giản: (|11 − 10| + |10 − 12| + |12 − 15|)/3 = 6/3 = 2
\`\`\`` },
        { type: 'single', stem: 'Giải thích nào hợp lý nhất cho sự thay đổi từ tuần 5?', options: [
          { id: 'a', text: 'Tin tức làm cả người khỏe cũng tìm kiếm nhiều', why: 'Quan hệ giữa lượt tìm và số ca đã đổi: hệ thống đoán gấp đúng hai lần thực tế ở cả ba tuần.' },
          { id: 'b', text: 'Lượng dữ liệu tìm kiếm quá ít nên kết quả dao động', why: 'Sai số không dao động hai phía mà luôn cao hơn. Lượt tìm kiếm còn tăng lên.' },
          { id: 'c', text: 'Số ca thực tế bị đo sai từ tuần 5', why: 'Không có dấu hiệu nào; số thực tế vẫn thay đổi từ từ như trước.' },
          { id: 'd', text: 'Hệ thống tốt lên vì đoán trước được đỉnh dịch', why: 'Thực tế tuần 5–7 chỉ là 10, 12, 15, không có đỉnh 20–30.' }
        ], answer: ['a'], explanation: 'Dữ liệu nhiều không bảo đảm nó còn đo đúng điều ta cần: đây là vấn đề veracity.' },
        { type: 'single', stem: 'Nên vận hành hệ thống như thế nào?', options: [
          { id: 'a', text: 'So với số thực tế mỗi tuần, học lại khi sai số tăng', why: 'Phát hiện sớm lúc quan hệ thay đổi. Nên kết hợp thêm số liệu y tế để không dựa vào một nguồn duy nhất.' },
          { id: 'b', text: 'Tin MAE 0.5 đã đo lúc đầu, vì hệ thống đã được kiểm chứng', why: 'Đo một lần không bảo đảm mãi mãi: tuần 5–7 sai số gấp hơn 24 lần.' },
          { id: 'c', text: 'Chỉ báo MAE gộp cả 7 tuần cho gọn', why: 'MAE gộp là 5.57, che mất việc hệ thống hỏng từ tuần 5.' },
          { id: 'd', text: 'Chia đôi mọi dự đoán từ nay về sau', why: 'Hết đợt tin tức, tỉ lệ này lại đổi và dự đoán sẽ quá thấp.' }
        ], answer: ['a'], explanation: 'KDD là một vòng lặp, không phải làm một lần rồi thôi.' }
      ],
      explanation: `**Bài làm mẫu.** Tuần 1–4 MAE 0.5, rất tốt. Tuần 5–7 MAE 12.33, kém xa cách đơn giản (2). Hệ thống đoán gấp đôi thực tế, hợp với giả thuyết người khỏe cũng tìm kiếm. Cần theo dõi liên tục, học lại và thêm nguồn số liệu y tế.

**Thang điểm gợi ý (10):** ba MAE 4; so với cách đơn giản 2; nguyên nhân 2; đề xuất 2. Dùng RMSE vẫn được điểm nếu nhất quán.

**Hay sai:** chỉ báo MAE gộp. Ý tưởng từ ví dụ Google Flu Trends ở tr.5; hệ thống đó về sau từng báo cao hơn thực tế nhiều (kiến thức ngoài slide). Số liệu trong bài do Claude soạn.`, ref: 'Bài 11 tr.5, 22, 27' }
  ]
});
