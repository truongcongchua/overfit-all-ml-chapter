/* Bài 4 – Cây quyết định và rừng ngẫu nhiên. Blueprint: design/ch04.md · Kiểm đáp án: node web/tools/check-ch04.js
   Câu hỏi do AI soạn từ slide L4; ref ghi số trang PDF. */
DATA.add({
  id: 4, title: 'Cây quyết định và rừng ngẫu nhiên',
  summary: 'Đọc cây, entropy, information gain, ID3, overfitting và tỉa cây, gain ratio, rừng ngẫu nhiên.',
  notes: [
    { title: '1. Cây quyết định là một tập luật',
      body: `Cây quyết định (decision tree) phân loại bằng một chuỗi câu hỏi, câu sau tùy vào câu trả lời trước.

**Thành phần:** mỗi **nút trong** kiểm tra một thuộc tính; mỗi **nhánh** ứng với một giá trị của thuộc tính đó; mỗi **lá** mang một nhãn lớp.

\`\`\`
Outlook = Sunny
|   Humidity = High    -> No
|   Humidity = Normal  -> Yes
Outlook = Overcast     -> Yes
Outlook = Rain
|   Wind = Strong      -> No
|   Wind = Weak        -> Yes
\`\`\`
**Dự đoán:** đi từ gốc xuống lá theo giá trị của mẫu mới. (Rain, Mild, High, Strong) đi theo Rain → Strong → **No**; Temperature và Humidity không được hỏi tới.

**Đổi sang luật:** mỗi đường từ gốc tới lá là một phép **AND**; các đường cùng dẫn tới một nhãn nối nhau bằng **OR**.
\`\`\`math
Yes ⇔ (Sunny ∧ Normal) ∨ Overcast ∨ (Rain ∧ Weak)
\`\`\`
Tóm tắt: cây = tập luật IF-THEN, mỗi lá một luật.`,
      pitfalls: ['Bỏ sót một phép thử trên đường đi: luật phải có **mọi** nút từ gốc tới lá.',
        'Slide tr.5 viết gọn (…, “My God”, …) → Interested. Điều này chỉ đúng khi văn bản không có “sport”, hoặc có cả “player”: từ “sport” được hỏi trước.'] },
    { title: '2. Entropy: độ lẫn lộn của nhãn',
      body: `Tập chỉ có một nhãn thì không còn gì để đoán; tập chia đều các nhãn thì khó đoán nhất. Entropy đo mức khó đoán đó.
\`\`\`math
Entropy(S) = − Σ_{i} p_{i} · log_{2} p_{i}      (quy ước 0 · log_{2} 0 = 0)
\`\`\`
p_{i} là tỉ lệ mẫu của lớp i trong S. Đơn vị là bit.

**Giá trị cần nhớ với 2 lớp:**
\`\`\`
Tỉ lệ     Entropy
thuần     0
1 : 3     0.8113
1 : 2     0.9183
2 : 3     0.9710
1 : 1     1
\`\`\`
**Ví dụ:** 9 mẫu Yes, 5 mẫu No: −(9/14)·log_{2}(9/14) − (5/14)·log_{2}(5/14) ≈ 0.940.

Tóm tắt: thuần → 0; đều nhau → lớn nhất, bằng log_{2} c với c lớp.`,
      pitfalls: ['Bấm ln thay cho log₂: kết quả nhỏ đi 0.693 lần. Đổi bằng log₂ x = ln x / ln 2.',
        'Tưởng entropy luôn ≤ 1. Slide tr.15 nói vậy cho **hai lớp**; bốn lớp đều nhau cho entropy bằng 2.'] },
    { title: '3. Information gain: chia xong bớt lẫn bao nhiêu',
      body: `Muốn biết thuộc tính A có ích không, so độ lẫn lộn trước và sau khi chia S theo A.
\`\`\`math
Gain(S, A) = Entropy(S) − Σ_{v} (|S_{v}| / |S|) · Entropy(S_{v})
\`\`\`
S_{v} là các mẫu có A = v. Số hạng thứ hai là entropy **còn lại**, lấy trung bình **có trọng số** theo cỡ nhánh.

**Ví dụ (tr.18):** S có 9+/5−; Wind = Weak có 6+/2−, Wind = Strong có 3+/3−.
\`\`\`math
Gain(S, Wind) = 0.940 − (8/14) · 0.811 − (6/14) · 1 = 0.048
\`\`\`
Tính cả bốn thuộc tính: Outlook 0.247, Humidity 0.152, Wind 0.048, Temperature 0.029. ID3 chọn Outlook.

Tóm tắt: chọn thuộc tính có gain **lớn nhất**, tức entropy còn lại nhỏ nhất.`,
      pitfalls: ['Lấy trung bình cộng các nhánh. Nhánh 1 mẫu thuần khi đó kéo gain lên rất cao một cách giả tạo.',
        'Slide tr.16 gọi gain là lượng thông tin “bị mất”. Nên hiểu là mức **giảm entropy**.',
        'Slide tr.19 ghi 0.246 và 0.151 vì cắt đuôi số; làm tròn đúng là 0.247 và 0.152.'] },
    { title: '4. Thuật toán ID3',
      body: `ID3 dựng cây từ trên xuống: chọn thuộc tính tốt nhất, chia dữ liệu, rồi lặp lại ở từng nhánh.

**Ba trường hợp tạo lá:**
1) Mọi mẫu tại nút cùng một lớp → lá mang lớp đó.
2) Hết thuộc tính để hỏi → lá mang nhãn **đa số** của các mẫu tại nút.
3) Một giá trị của A không có mẫu nào (nhánh rỗng) → lá mang nhãn **đa số** của các mẫu tại **nút đang chia**.

**Còn lại:** chọn A có gain lớn nhất trên các mẫu **tại nút**, chia theo mọi giá trị của A, gọi đệ quy với A đã bị loại khỏi danh sách.

**Ví dụ (tr.19–20):** gốc là Outlook. Nhánh Overcast {4+, 0−} thuần → Yes. Nhánh Sunny {2+, 3−} tính lại trên 5 mẫu: Humidity 0.971, Temperature 0.571, Wind 0.020 → chọn Humidity.

Tóm tắt: gain phải tính lại ở mỗi nút, chỉ với mẫu và thuộc tính còn lại của nút đó.`,
      pitfalls: ['Nhánh rỗng lấy nhãn đa số của **toàn bộ** dữ liệu. Trong mã giả, Training_Set là tập tại nút của lần gọi hiện tại.',
        'Dùng lại gain đã tính ở gốc cho nút con.',
        'Tưởng mỗi thuộc tính chỉ dùng một lần trong cả cây. Giới hạn là một lần trên mỗi **đường đi**; hai nhánh khác nhau vẫn dùng chung được.'] },
    { title: '5. ID3 tìm kiếm tham lam',
      body: `Một tập dữ liệu có thể có nhiều cây cùng khớp (tr.22). ID3 không so sánh các cây đó: nó giữ **một** cây và mỗi bước chọn thuộc tính tốt nhất ngay lúc đó.

**Không quay lui:** đã chọn thì không xét lại, nên cây có thể chỉ tối ưu **cục bộ**.

**Thiên hướng:** gain cao nằm gần gốc, thường cho cây đơn giản. “Thường” không có nghĩa là cây nhỏ nhất.

**Ví dụ phản chứng:** nhãn = A XOR B. Riêng A hay riêng B đều có gain 0, dù dùng cả hai thì phân loại đúng hết. Một thuộc tính C chỉ hơi liên quan tới nhãn sẽ chen lên gốc.

Tóm tắt: nhanh, đơn giản, không đảm bảo tối ưu.`,
      pitfalls: ['Nói “ID3 tìm cây nhỏ nhất”. Nó chỉ có xu hướng cho cây gọn.',
        'Kết luận thuộc tính có gain 0 là vô dụng: nó có thể có ích khi kết hợp với thuộc tính khác.'] },
    { title: '6. Overfitting và tỉa cây',
      body: `Cây mọc tới khi khớp mọi mẫu sẽ học luôn cả nhiễu. Dấu hiệu (tr.26): số nút tăng thì accuracy huấn luyện tăng mãi, còn accuracy trên dữ liệu mới tăng rồi giảm.

**Hai cách xử lý:**
• **Dừng sớm:** ngừng chia trước khi khớp hoàn toàn. Khó biết nên dừng lúc nào.
• **Tỉa sau (post-pruning):** dựng cây đầy đủ rồi cắt bớt; theo slide, thực nghiệm thường cho kết quả tốt hơn.

**Reduced-error pruning** (slide chỉ nêu tên, đây là mô tả bổ sung): thử thay một nút trong bằng lá mang nhãn đa số của mẫu huấn luyện tại nút; nếu số lỗi trên tập **validation** không tăng thì tỉa.

Tóm tắt: huấn luyện để dựng cây, validation để chọn cỡ cây, kiểm tra để báo kết quả cuối.`,
      pitfalls: ['Quyết định tỉa bằng lỗi huấn luyện: tỉa không bao giờ làm lỗi này giảm và thường làm nó tăng, nên gần như sẽ không tỉa gì.',
        'Tỉa bằng tập kiểm tra rồi báo accuracy trên chính tập đó: kết quả bị lạc quan.'] },
    { title: '7. Thuộc tính nhiều giá trị, số thực, giá trị thiếu',
      body: `**Nhiều giá trị.** Gain thiên vị thuộc tính có nhiều giá trị. Mã khách hàng chia mỗi người một nhánh, nhánh nào cũng thuần, gain đạt tối đa nhưng không đoán được khách mới. Gain ratio phạt việc chia vụn:
\`\`\`math
GainRatio(S, A) = Gain(S, A) / SplitInformation(S, A)
SplitInformation(S, A) = − Σ_{v} (|S_{v}| / |S|) · log_{2}(|S_{v}| / |S|)
\`\`\`
Ví dụ: chia 8 mẫu thành 8 nhánh có SplitInformation = log_{2} 8 = 3; chia đôi 4/4 chỉ là 1.

**Số thực.** Rời rạc hóa thành các khoảng, vd [0, 1] → [0, 0.25), [0.25, 0.5), [0.5, 0.75), [0.75, 1].

**Giá trị thiếu** của thuộc tính A ở mẫu x:
• Cách 1: điền giá trị phổ biến nhất của A trong tập huấn luyện.
• Cách 2: điền giá trị phổ biến nhất của A trong các mẫu **cùng lớp** với x.`,
      pitfalls: ['SplitInformation tính theo **cỡ nhánh**, không dùng nhãn lớp. Đừng nhầm với entropy còn lại.',
        'Cách 2 cần biết nhãn của x, nên chỉ dùng được cho mẫu huấn luyện, không dùng cho mẫu cần dự đoán.',
        'Khoảng đóng/mở: 0.5 thuộc [0.5, 0.75), không thuộc [0.25, 0.5).'] },
    { title: '8. Rừng ngẫu nhiên',
      body: `Một cây dễ bị dữ liệu làm lệch; nhiều cây **khác nhau** cùng dự đoán thì lỗi riêng của từng cây bù trừ bớt.

**Ba thành phần (tr.32):**
• **Bagging:** cây thứ i học từ D_{i}, lấy mẫu **có hoàn lại** từ D.
• **Ngẫu nhiên hóa, không tỉa:** tại **mỗi nút**, rút ngẫu nhiên một tập con thuộc tính S, chọn thuộc tính tốt nhất **trong S**; cây mọc tới cỡ lớn nhất.
• **Kết hợp:** lấy trung bình dự đoán của mọi cây.

**Ví dụ:** 5 cây hồi quy đoán 2, 4, 3, 5, 6 → rừng đoán 4. Với phân lớp, coi mỗi phiếu là 0 hoặc 1 thì trung bình chính là tỉ lệ phiếu, nên lấy trung bình tương đương biểu quyết đa số.

**Siêu tham số:** K lớn làm dự đoán ổn định hơn nhưng tốn thời gian; |S| nhỏ làm các cây khác nhau hơn nhưng từng cây yếu hơn.

Tóm tắt: mẫu ngẫu nhiên + thuộc tính ngẫu nhiên → cây khác nhau → lấy trung bình mới có lợi. Lý do sâu hơn ở Bài 13.1.`,
      pitfalls: ['Rút S một lần cho cả cây. Slide ghi rõ: tại **mỗi nút**.',
        'Slide tr.33 viết “chia nút theo S”. Hiểu là chọn **một** thuộc tính tốt nhất trong S.',
        'Slide tr.31 nói “without overfitting”. Nên hiểu là ít bị hơn một cây đơn, không phải không bao giờ bị.'] }
  ],
  questions: [
    { id: 'ch04-q01', type: 'single', level: 1, tags: ['cay-quyet-dinh'],
      stem: 'Trong một cây quyết định, **nút trong**, **nhánh** và **lá** lần lượt biểu diễn gì?',
      options: [
        { id: 'a', text: 'Thuộc tính được kiểm tra; một giá trị của thuộc tính đó; nhãn lớp', why: 'Đi từ gốc xuống là lần lượt hỏi thuộc tính, rẽ theo giá trị và nhận nhãn ở lá.' },
        { id: 'b', text: 'Nhãn lớp; thuộc tính được kiểm tra; một giá trị của thuộc tính', why: 'Đảo vai trò: nhãn nằm ở lá, không nằm ở nút trong.' },
        { id: 'c', text: 'Một mẫu huấn luyện; khoảng cách giữa hai mẫu; cụm của mẫu', why: 'Đây gần với cây phân cấp trong phân cụm (Bài 8-9), không phải cây quyết định.' },
        { id: 'd', text: 'Một giá trị thuộc tính; nhãn lớp; thuộc tính chưa dùng tới', why: 'Giá trị thuộc tính nằm trên nhánh; lá không chứa thuộc tính.' }
      ], answer: ['a'],
      explanation: 'Nút trong kiểm tra một thuộc tính, mỗi nhánh ứng với một giá trị, mỗi lá mang một nhãn lớp.', ref: 'Bài 4 tr.8' },

    { id: 'ch04-q02', type: 'multi', level: 2, partial: true, tags: ['cay-quyet-dinh'],
      stem: 'Cây dưới đây đoán người đọc có quan tâm tới một văn bản không, dựa vào các từ có mặt. Mỗi phương án là tập **tất cả** các từ liên quan có trong văn bản. Văn bản nào được đoán **Interested**?',
      lang: 'none',
      code: `"sport"?
|-- có:    "player"?
|          |-- có:    Interested
|          |-- không: Uninterested
|-- không: "Music"?
           |-- có:    Interested
           |-- không: "My God"?
                      |-- có:    Interested
                      |-- không: Uninterested`,
      options: [
        { id: 'a', text: '{Music}', why: 'Không có “sport”, có “Music” → Interested.' },
        { id: 'b', text: '{sport, My God}', why: 'Có “sport” nên cây hỏi “player”; không có → Uninterested. Nút “My God” không bao giờ được hỏi tới.' },
        { id: 'c', text: '{player, My God}', why: 'Không “sport”, không “Music”, có “My God” → Interested. Từ “player” không được hỏi.' },
        { id: 'd', text: '{player}', why: '“player” chỉ được hỏi khi có “sport”. Ở đây đi theo không–không–không → Uninterested.' },
        { id: 'e', text: '{sport, player, Music}', why: 'Có “sport”, có “player” → Interested.' }
      ], answer: ['a', 'c', 'e'],
      explanation: 'Luôn bắt đầu từ gốc và chỉ dùng thuộc tính nằm trên đường đi. Slide tr.5 viết gọn (…, “My God”, …) → Interested; cách viết đó ngầm hiểu văn bản không có “sport”.', ref: 'Bài 4 tr.5, 10' },

    { id: 'ch04-q03', type: 'single', level: 3, tags: ['cay-quyet-dinh'],
      stem: 'Cây duyệt vay dưới đây tương đương với biểu thức nào cho nhãn **Duyệt**?\nKý hiệu: `Nợ` là có nợ xấu, `BL` là có bảo lãnh, ¬ là phủ định.',
      lang: 'none',
      code: `Thu nhập?
|-- Cao:        Duyệt
|-- Trung bình: Nợ xấu?
|               |-- Có:    Từ chối
|               |-- Không: Duyệt
|-- Thấp:       Bảo lãnh?
                |-- Không: Từ chối
                |-- Có:    Nợ xấu?
                           |-- Có:    Từ chối
                           |-- Không: Duyệt`,
      options: [
        { id: 'a', text: 'Cao ∨ (Trung bình ∧ ¬Nợ) ∨ (Thấp ∧ BL ∧ ¬Nợ)', why: 'Ba lá Duyệt cho ba phép AND, nối bằng OR.' },
        { id: 'b', text: 'Cao ∨ (Trung bình ∧ ¬Nợ) ∨ (Thấp ∧ BL)', why: 'Thiếu phép thử Nợ xấu ở đường cuối: (Thấp, có bảo lãnh, có nợ xấu) bị từ chối trên cây.' },
        { id: 'c', text: '¬Nợ ∧ (Cao ∨ Trung bình ∨ (Thấp ∧ BL))', why: 'Đòi không nợ xấu cho cả nhánh Cao, trong khi cây duyệt mọi hồ sơ thu nhập cao.' },
        { id: 'd', text: '(Trung bình ∧ ¬Nợ) ∨ (Thấp ∧ BL ∧ ¬Nợ)', why: 'Bỏ sót lá Duyệt của nhánh Cao.' }
      ], answer: ['a'],
      explanation: 'Mỗi đường từ gốc tới lá là một phép AND của **mọi** phép thử trên đường; cây là phép OR của các đường dẫn tới cùng nhãn.', ref: 'Bài 4 tr.9–10' },

    { id: 'ch04-q04', type: 'multi', level: 2, partial: true, tags: ['entropy'],
      stem: 'Những phát biểu nào **đúng** về Entropy(S) = − Σ p_{i} · log_{2} p_{i}?',
      options: [
        { id: 'a', text: 'Mọi mẫu của S cùng một lớp thì entropy bằng 0', why: 'p = 1 nên 1·log₂ 1 = 0, các lớp khác dùng quy ước 0·log₂ 0 = 0.' },
        { id: 'b', text: 'S có 7+/2− và S′ có 2+/7− thì hai entropy bằng nhau', why: 'Công thức chỉ phụ thuộc các tỉ lệ, không phụ thuộc lớp nào tên gì.' },
        { id: 'c', text: 'S có 4 lớp với số mẫu bằng nhau thì entropy bằng 2', why: '−4 · (1/4) · log₂(1/4) = 2.' },
        { id: 'd', text: 'Entropy không bao giờ lớn hơn 1, dù S có bao nhiêu lớp', why: 'Chỉ đúng với 2 lớp. Với c lớp, giá trị lớn nhất là log₂ c.' },
        { id: 'e', text: 'Nhân đôi mọi mẫu trong S thì entropy tăng gấp đôi', why: 'Các tỉ lệ p giữ nguyên nên entropy không đổi.' }
      ], answer: ['a', 'b', 'c'],
      explanation: 'Entropy là số bit trung bình cần để mã hóa nhãn của một mẫu lấy từ S, chỉ phụ thuộc phân bố nhãn. Slide tr.15 nói entropy thuộc [0, 1] cho trường hợp hai lớp.', ref: 'Bài 4 tr.14–15' },

    { id: 'ch04-q05', type: 'table', level: 2, tags: ['entropy'],
      stem: 'Tính entropy (log cơ số 2) của từng tập, làm tròn **3 chữ số** thập phân. Số trong ngoặc là số mẫu mỗi lớp.',
      corner: 'Tập', rows: ['S_{1} = {6+, 0−}', 'S_{2} = {4+, 4−}', 'S_{3} = {6+, 2−}', 'S_{4}: ba lớp {2, 1, 1}'], cols: ['Entropy'],
      mode: 'num', tol: 0.002, answer: { '0|0': 0, '1|0': 1, '2|0': 0.811, '3|0': 1.5 },
      explanation: `\`\`\`math
S_{1}: tập thuần → 0
S_{2}: hai lớp bằng nhau → 1
S_{3}: −0.75 · log_{2} 0.75 − 0.25 · log_{2} 0.25 = 0.3113 + 0.5 = 0.811
S_{4}: −0.5 · log_{2} 0.5 − 2 · 0.25 · log_{2} 0.25 = 0.5 + 1 = 1.5
\`\`\`
Ra 0.562 ở S_{3} là do bấm ln thay cho log_{2}. S_{4} vượt 1 vì có ba lớp.`, ref: 'Bài 4 tr.14–15, 18' },

    { id: 'ch04-q06', type: 'table', level: 2, tags: ['gain', 'entropy'],
      stem: 'S có 35 mẫu lớp c_{1} và 25 mẫu lớp c_{2}, Entropy(S) = 0.9799. Entropy từng nhánh khi chia theo A_{1} hoặc A_{2} đã cho sẵn bên dưới. Tính **entropy còn lại** sau khi chia và **gain**, làm tròn 3 chữ số.',
      lang: 'none',
      code: `A₁ = v11: c1 21, c2  9   entropy 0.8813
A₁ = v12: c1  5, c2  5   entropy 1.0000
A₁ = v13: c1  9, c2 11   entropy 0.9928

A₂ = v21: c1 27, c2  6   entropy 0.6840
A₂ = v22: c1  8, c2 19   entropy 0.8767`,
      corner: 'Thuộc tính', rows: ['A_{1}', 'A_{2}'], cols: ['Entropy còn lại', 'Gain'],
      mode: 'num', tol: 0.002, answer: { '0|0': 0.938, '0|1': 0.042, '1|0': 0.771, '1|1': 0.209 },
      explanation: `Entropy còn lại là trung bình **có trọng số** theo cỡ nhánh:
\`\`\`math
A_{1}: (30/60) · 0.8813 + (10/60) · 1 + (20/60) · 0.9928 = 0.938 → Gain = 0.042
A_{2}: (33/60) · 0.6840 + (27/60) · 0.8767 = 0.771 → Gain = 0.209
\`\`\`
Gain của A_{2} lớn hơn nên chọn A_{2}, dù A_{1} có nhiều nhánh hơn. Ra 0.958 hoặc 0.780 là do lấy trung bình cộng các nhánh.`, ref: 'Bài 4 tr.13, 16' },

    { id: 'ch04-q07', type: 'single', level: 1, tags: ['gain'],
      stem: 'Gain(S, A) đo điều gì?',
      options: [
        { id: 'a', text: 'Mức giảm entropy của nhãn khi chia S theo A', why: 'Bằng Entropy(S) trừ entropy còn lại sau khi chia.' },
        { id: 'b', text: 'Entropy trung bình còn lại sau khi chia S theo A', why: 'Đó chỉ là số hạng thứ hai trong công thức; đại lượng này càng **nhỏ** càng tốt.' },
        { id: 'c', text: 'Số mẫu được phân loại đúng thêm nhờ chia theo A', why: 'Gain tính từ entropy, không đếm mẫu đúng. Gain dương vẫn có thể không làm thay đổi số mẫu đúng.' },
        { id: 'd', text: 'Entropy của phân bố các giá trị của A trong S', why: 'Đó là SplitInformation, mẫu số của gain ratio.' }
      ], answer: ['a'],
      explanation: 'Gain(S, A) = Entropy(S) − Σ (|S_{v}|/|S|) · Entropy(S_{v}). Slide tr.16 có câu “lượng thông tin bị mất khi chia”; nên hiểu là mức giảm entropy như ý đầu của cùng trang.', ref: 'Bài 4 tr.16' },

    { id: 'ch04-q08', type: 'cloze', level: 2, tags: ['cay-quyet-dinh'],
      stem: 'Điền vào mã giả của ID3. `T` là tập mẫu và `Attrs` là danh sách thuộc tính của **lần gọi hiện tại**.',
      code: `ID3(T, Attrs):
  tạo nút Root
  nếu {{b1}}: trả về Root là lá mang lớp đó
  nếu Attrs rỗng: trả về Root là lá mang {{b2}}
  A ← thuộc tính trong Attrs có {{b3}}
  với mỗi giá trị v của A:
      Tv ← các mẫu của T có A = v
      nếu {{b4}}: gắn một lá mang nhãn đa số của T
      ngược lại: gắn cây con ID3(Tv, {{b5}})
  trả về Root`,
      blanks: [
        { id: 'b1', choices: ['mọi mẫu của T cùng một lớp', 'T có ít hơn hai thuộc tính', 'mọi thuộc tính có gain dương'], answer: 'mọi mẫu của T cùng một lớp' },
        { id: 'b2', choices: ['nhãn đa số của T', 'nhãn của mẫu đầu tiên', 'nhãn “không xác định”'], answer: 'nhãn đa số của T' },
        { id: 'b3', choices: ['gain lớn nhất trên T', 'gain nhỏ nhất trên T', 'entropy còn lại lớn nhất trên T', 'nhiều giá trị nhất trong T'], answer: 'gain lớn nhất trên T' },
        { id: 'b4', choices: ['Tv rỗng', 'Tv thuần một lớp', 'Tv bằng T'], answer: 'Tv rỗng' },
        { id: 'b5', choices: ['Attrs \\ {A}', 'Attrs', '{A}'], answer: 'Attrs \\ {A}' }
      ],
      explanation: 'Có ba trường hợp tạo lá: tập thuần, hết thuộc tính, nhánh rỗng. Tv thuần **không** cần xử lý riêng ở chỗ [4]: lần gọi đệ quy sẽ gặp điều kiện ở chỗ [1]. Bỏ A khỏi danh sách nên mỗi thuộc tính xuất hiện tối đa một lần trên mỗi đường đi.', ref: 'Bài 4 tr.11–12' },

    { id: 'ch04-q09', type: 'table', level: 3, tags: ['gain', 'cay-quyet-dinh'],
      stem: 'Dữ liệu 8 khách hàng, nhãn là **Gia hạn**. Tính gain của từng thuộc tính tại nút gốc (log cơ số 2, số trung gian giữ ít nhất 4 chữ số), làm tròn **3 chữ số**.',
      lang: 'none',
      code: `KH  Gói      Khiếu_nại  Khuyến_mãi  Gia_hạn
1   CaoCấp   Có         Không       +
2   CơBản    Không      Có          -
3   CơBản    Có         Không       -
4   CaoCấp   Không      Không       +
5   Chuẩn    Có         Không       -
6   CơBản    Có         Không       -
7   Chuẩn    Không      Không       +
8   CaoCấp   Có         Có          -`,
      corner: 'Thuộc tính', rows: ['Gói', 'Khiếu nại', 'Khuyến mãi'], cols: ['Gain'],
      mode: 'num', tol: 0.002, answer: { '0|0': 0.360, '1|0': 0.159, '2|0': 0.204 },
      explanation: `S có 3+/5−, Entropy(S) = 0.9544.
\`\`\`math
Gói: CaoCấp 2+/1−, Chuẩn 1+/1−, CơBản 0+/3−
  0.9544 − (3/8) · 0.9183 − (2/8) · 1 − (3/8) · 0 = 0.360
Khiếu nại: Có 1+/4−, Không 2+/1−
  0.9544 − (5/8) · 0.7219 − (3/8) · 0.9183 = 0.159
Khuyến mãi: Có 0+/2−, Không 3+/3−
  0.9544 − (2/8) · 0 − (6/8) · 1 = 0.204
\`\`\`
ID3 chọn **Gói**. Nếu lấy trung bình cộng các nhánh sẽ ra 0.315, 0.134, 0.454 và chọn nhầm Khuyến mãi: nhánh thuần chỉ có 2 mẫu bị tính ngang với nhánh 6 mẫu.`, ref: 'Bài 4 tr.16–19' },

    { id: 'ch04-q10', type: 'single', level: 3, tags: ['cay-quyet-dinh'],
      stem: 'Tập huấn luyện có 20 mẫu: 12 Có, 8 Không. Tại một nút sâu trong cây còn 6 mẫu: **2 Có, 4 Không**. ID3 chọn chia nút này theo Màu ∈ {Đỏ, Xanh, Vàng}; trong 6 mẫu **không có** mẫu nào màu Vàng. Theo mã giả của slide, nhánh Vàng trở thành gì?',
      options: [
        { id: 'a', text: 'Lá mang nhãn Không', why: 'Nhãn đa số của tập mẫu tại nút đang chia: 4 Không so với 2 Có.' },
        { id: 'b', text: 'Lá mang nhãn Có', why: 'Đây là đa số của toàn bộ 20 mẫu. Trong lần gọi đệ quy, Training_Set chỉ là 6 mẫu tại nút.' },
        { id: 'c', text: 'Không tạo nhánh, vì không có dữ liệu', why: 'Thuật toán tạo nhánh cho **mỗi** giá trị của thuộc tính, để mẫu mới màu Vàng vẫn có đường đi.' },
        { id: 'd', text: 'Nút con được chia tiếp bằng thuộc tính còn lại', why: 'Không có mẫu thì không tính được gain; mã giả tạo lá ngay.' }
      ], answer: ['a'],
      explanation: 'Nhánh rỗng → lá mang nhãn đa số của Training_Set **tại nút cha của nhánh đó**. Các mẫu này đã thỏa mọi điều kiện từ gốc xuống nên đại diện tốt hơn toàn bộ dữ liệu.', ref: 'Bài 4 tr.12' },

    { id: 'ch04-q11', type: 'single', level: 3, tags: ['cay-quyet-dinh'],
      stem: 'Tập huấn luyện 10 mẫu chỉ có hai thuộc tính P và Q. ID3 mọc cây tới khi lá thuần hoặc hết thuộc tính, không tỉa. Accuracy của cây trên **chính tập huấn luyện** là bao nhiêu?',
      lang: 'none',
      code: `P  Q   số mẫu +   số mẫu -
a  c       3          1
a  d       0          2
b  c       2          0
b  d       1          1`,
      options: [
        { id: 'a', text: '80%', why: 'Nhóm (a, c) sai 1 mẫu, nhóm (b, d) hòa nên chọn nhãn nào cũng sai 1 mẫu: đúng 8/10.' },
        { id: 'b', text: '100%', why: 'Chỉ đạt được khi không có hai mẫu giống hệt thuộc tính mà khác nhãn. Ở đây có hai nhóm như vậy.' },
        { id: 'c', text: '90%', why: 'Bỏ sót một trong hai nhóm mâu thuẫn: cả (a, c) và (b, d) đều có 1 mẫu sai.' },
        { id: 'd', text: '40%', why: 'Chỉ đếm 4 mẫu ở lá thuần. Lá lẫn vẫn đoán đúng các mẫu thuộc nhãn đa số.' }
      ], answer: ['a'],
      explanation: 'Các mẫu trùng cả P và Q luôn rơi vào cùng một lá, dù cây hỏi P hay Q trước. Khi hết thuộc tính, lá lấy nhãn đa số nên mỗi nhóm sai đúng số mẫu thiểu số: 1 + 0 + 0 + 1 = 2. ID3 không phải lúc nào cũng khớp hoàn toàn tập huấn luyện.', ref: 'Bài 4 tr.11–12' },

    { id: 'ch04-q12', type: 'single', level: 4, tags: ['gain', 'cay-quyet-dinh'],
      stem: 'Chạy ID3 (chọn gain lớn nhất, chia tới khi lá thuần) trên 8 mẫu dưới đây. Kết luận nào đúng? “Nút trong” không tính lá.',
      lang: 'none',
      code: `#  A  B  C  Nhãn
1  0  0  1  -
2  0  0  0  -
3  0  1  1  +
4  0  1  1  +
5  1  0  1  +
6  1  0  0  +
7  1  1  0  -
8  1  1  0  -`,
      options: [
        { id: 'a', text: 'Gốc là C, cây có 5 nút trong, dù có cây 3 nút trong cũng đúng cả 8 mẫu', why: 'A và B riêng lẻ có gain 0, C có gain 0.189 nên lên gốc; sau đó vẫn phải hỏi cả A và B ở mỗi nhánh.' },
        { id: 'b', text: 'Gốc là C, cây có 5 nút trong, và không có cây nào ít nút trong hơn mà đúng cả 8 mẫu', why: 'Hỏi A rồi hỏi B ở cả hai nhánh là cây 3 nút trong, đúng cả 8 mẫu.' },
        { id: 'c', text: 'Gốc là A, cây có 3 nút trong, vì nhãn phụ thuộc hoàn toàn vào A và B', why: 'Đúng là nhãn = A XOR B, nhưng ID3 chỉ nhìn từng thuộc tính một: Gain(S, A) = 0.' },
        { id: 'd', text: 'ID3 dừng ngay ở gốc, vì A và B đều có gain bằng 0', why: 'C vẫn có gain dương. Hơn nữa mã giả không dừng khi gain bằng 0, chỉ dừng khi thuần hoặc hết thuộc tính.' }
      ], answer: ['a'],
      explanation: `Nhãn là A XOR B. S có 4+/4−.
\`\`\`math
Gain(S, A) = Gain(S, B) = 1 − 1 = 0
C = 1: 3+/1−;  C = 0: 1+/3− → Gain(S, C) = 1 − 0.8113 = 0.189
\`\`\`
Ở mỗi nhánh của C, ID3 chọn B (0.311) rồi A: tổng 1 + 2 + 2 = 5 nút trong. Cây hỏi A ở gốc rồi B ở hai nhánh chỉ cần 3. Đây là hậu quả của việc chọn tham lam, không quay lui: ID3 có thể dừng ở nghiệm chỉ tối ưu cục bộ.`, ref: 'Bài 4 tr.21–23' },

    { id: 'ch04-q13', type: 'multi', level: 2, partial: true, tags: ['cay-quyet-dinh'],
      stem: 'Những phát biểu nào **đúng** về cách ID3 tìm kiếm cây?',
      options: [
        { id: 'a', text: 'Tại mọi thời điểm ID3 chỉ giữ và phát triển một cây', why: 'Slide: “ID3 just searches for only one tree”.' },
        { id: 'b', text: 'Cây nhận được có thể chỉ là tối ưu cục bộ', why: 'Hậu quả của việc không quay lui.' },
        { id: 'c', text: 'Tại mỗi nút, thuộc tính được chọn là thuộc tính có gain lớn nhất trên các mẫu của nút đó', why: 'Gain quyết định hướng tìm kiếm, nên gain cao được đặt gần gốc.' },
        { id: 'd', text: 'Nếu nhánh dưới phân loại kém, ID3 quay lên đổi thuộc tính ở nút trên', why: 'ID3 không bao giờ xét lại lựa chọn đã làm.' },
        { id: 'e', text: 'ID3 so sánh mọi cây khớp dữ liệu rồi trả về cây ít nút nhất', why: 'ID3 lấy cây khớp đầu tiên nó dựng được. Nó thiên về cây đơn giản nhưng không đảm bảo nhỏ nhất.' }
      ], answer: ['a', 'b', 'c'],
      explanation: 'ID3 là tìm kiếm tham lam từ trên xuống: một cây, chọn theo gain, không quay lui.', ref: 'Bài 4 tr.21–23' },

    { id: 'ch04-q14', type: 'single', level: 3, tags: ['cay-quyet-dinh'],
      stem: 'Một cây ID3 có lá “Độ ẩm = Thấp” ứng với 5 mẫu, tất cả nhãn +. Bổ sung một mẫu cũng rơi vào lá này nhưng bị **ghi nhầm** nhãn −; mẫu này khác 5 mẫu kia ở các thuộc tính chưa dùng trên đường đi (Gió, Nhiệt độ). Dựng lại cây, giả sử các nút phía trên không đổi. Điều gì xảy ra tại vị trí này?',
      options: [
        { id: 'a', text: 'Nút không còn thuần nên ID3 chia tiếp, tạo thêm nút để tách riêng mẫu ghi nhầm', why: 'Còn thuộc tính và tập chưa thuần thì ID3 vẫn mọc tiếp.' },
        { id: 'b', text: 'Vẫn là lá +, vì 5 trong 6 mẫu có nhãn + và nút lẫn thì lấy nhãn đa số', why: 'ID3 chỉ lấy nhãn đa số khi **hết** thuộc tính hoặc nhánh rỗng. Giữ lá kiểu này là kết quả của dừng sớm hoặc tỉa.' },
        { id: 'c', text: 'Vẫn là lá +, vì ID3 nhận ra mẫu trái nhãn với các mẫu khác và loại nó ra', why: 'ID3 không có bước phát hiện nhiễu; nó coi mọi mẫu là đúng.' },
        { id: 'd', text: 'Trở thành lá không xác định, vì các mẫu mâu thuẫn nhau', why: 'Mẫu mới khác 5 mẫu kia ở Gió, Nhiệt độ nên vẫn tách được, không phải mâu thuẫn.' }
      ], answer: ['a'],
      explanation: 'Một nhãn sai đủ làm cây phức tạp hơn: accuracy huấn luyện vẫn cao nhưng phần cây mới chỉ mô tả nhiễu. Đây là một con đường dẫn tới overfitting.', ref: 'Bài 4 tr.25' },

    { id: 'ch04-q15', type: 'single', level: 3, tags: ['cay-quyet-dinh'],
      stem: 'Từ một cây đầy đủ, người ta tỉa dần được 5 cây con. Nên chọn cây nào để dùng cho dữ liệu mới?',
      lang: 'none',
      code: `Số nút   Accuracy huấn luyện   Accuracy validation
   5            0.74                  0.72
  11            0.80                  0.77
  21            0.85                  0.79
  41            0.94                  0.76
  81            0.98                  0.70`,
      options: [
        { id: 'a', text: '21 nút', why: 'Accuracy trên validation cao nhất, là ước lượng tốt nhất hiện có cho dữ liệu mới.' },
        { id: 'b', text: '81 nút', why: 'Accuracy huấn luyện cao nhất nhưng validation thấp nhất: overfitting.' },
        { id: 'c', text: '41 nút', why: 'Trung bình cộng hai cột cao nhất (0.85), nhưng accuracy huấn luyện không nói lên khả năng tổng quát hóa.' },
        { id: 'd', text: '5 nút', why: 'Hai cột gần nhau nên không overfit, nhưng cả hai đều thấp: cây quá đơn giản.' }
      ], answer: ['a'],
      explanation: 'Accuracy huấn luyện tăng đều theo số nút, còn validation tăng rồi giảm. Điểm bắt đầu giảm cho biết cây bắt đầu học nhiễu. Muốn báo cáo kết quả cuối thì cần thêm một tập kiểm tra chưa dùng.', ref: 'Bài 4 tr.26–27' },

    { id: 'ch04-q16', type: 'single', level: 3, tags: ['cay-quyet-dinh'],
      stem: 'Áp dụng reduced-error pruning, xét riêng từng nút N1, N2 (mỗi nút có hai lá con). Quy tắc: thay nút bằng một lá mang nhãn **đa số của mẫu huấn luyện** tại nút; **tỉa nếu số lỗi trên tập validation không tăng**, ngược lại thì giữ. Kết quả là gì?',
      lang: 'none',
      code: `               mẫu huấn luyện   mẫu validation
N1  lá trái (+)     5+  1-           3+  2-
    lá phải (-)     1+  3-           3+  1-
N2  lá trái (+)     3+  1-           3+  1-
    lá phải (-)     0+  6-           1+  4-`,
      options: [
        { id: 'a', text: 'Tỉa N1, giữ N2', why: 'N1: lỗi validation giảm từ 5 xuống 3. N2: tăng từ 2 lên 4.' },
        { id: 'b', text: 'Giữ N1, giữ N2', why: 'Đếm lỗi trên mẫu huấn luyện: N1 từ 2 lên 4, N2 từ 1 lên 3. Tỉa theo lỗi huấn luyện thì gần như không bao giờ tỉa.' },
        { id: 'c', text: 'Giữ N1, tỉa N2', why: 'Đảo tiêu chí: tỉa ở nơi lỗi validation tăng.' },
        { id: 'd', text: 'Tỉa N1, tỉa N2', why: 'N2 đang có ích: tỉa đi thì 4 mẫu + trong validation bị đoán −.' }
      ], answer: ['a'],
      explanation: `\`\`\`math
N1 trước: lá + sai 2, lá − sai 3 → 5.  Huấn luyện 6+/4− → lá +, sai 2 + 1 = 3 ≤ 5 → tỉa
N2 trước: lá + sai 1, lá − sai 1 → 2.  Huấn luyện 3+/7− → lá −, sai 3 + 1 = 4 > 2 → giữ
\`\`\`
Slide chỉ nêu tên phương pháp; quy tắc chi tiết ghi trong đề là phần bổ sung.`, ref: 'Bài 4 tr.27' },

    { id: 'ch04-q17', type: 'single', level: 4, tags: ['cay-quyet-dinh', 'do-do'],
      stem: 'Một nhóm chia 1000 mẫu thành 700 huấn luyện và 300 kiểm tra. Họ dựng cây đầy đủ trên 700 mẫu, tỉa dần và giữ phiên bản có accuracy cao nhất trên 300 mẫu kiểm tra, rồi báo cáo: “accuracy trên dữ liệu mới ước lượng là 88%”, đo trên chính 300 mẫu đó. Nhận xét nào đúng nhất?',
      options: [
        { id: 'a', text: 'Con số có xu hướng lạc quan; nên tách tập validation để tỉa và chỉ đo tập kiểm tra một lần ở cuối', why: 'Tập kiểm tra đã tham gia chọn mô hình nên không còn là dữ liệu mới.' },
        { id: 'b', text: 'Con số không bị lệch, vì 300 mẫu kiểm tra không được dùng để tính gain khi dựng cây', why: 'Chọn phiên bản tỉa cũng là học từ dữ liệu; việc này dùng tới 300 mẫu.' },
        { id: 'c', text: 'Con số có xu hướng bi quan; nên tỉa theo accuracy trên 700 mẫu huấn luyện để tận dụng dữ liệu', why: 'Lấy giá trị cao nhất trong nhiều lần đo thì lệch lên, không lệch xuống. Tỉa theo huấn luyện sẽ giữ cây đầy đủ.' },
        { id: 'd', text: 'Con số không dùng được, vì cây đã tỉa thì không so sánh được với cây đầy đủ', why: 'Hai cây vẫn so sánh được trên cùng một tập; vấn đề là tập đó đã dùng để chọn.' }
      ], answer: ['a'],
      explanation: 'Bước 1: tỉa là một bước chọn mô hình, dữ liệu dùng để tỉa đã ảnh hưởng tới cây. Bước 2: giữ bản cao nhất trong nhiều bản nên con số thường cao hơn thực tế. Cách làm đúng: huấn luyện (dựng cây) – validation (tỉa) – kiểm tra (báo cáo). Xem thêm Bài 7.', ref: 'Bài 4 tr.27' },

    { id: 'ch04-q18', type: 'single', level: 2, tags: ['gain'],
      stem: 'Tập khách hàng có thuộc tính “Mã khách hàng”, mỗi người một mã. Vì sao ID3 dùng information gain lại dễ chọn thuộc tính này ở gốc, dù nó vô ích khi dự đoán?',
      options: [
        { id: 'a', text: 'Mỗi nhánh chỉ có một mẫu nên thuần, entropy còn lại bằng 0; nhưng khách mới có mã chưa từng gặp', why: 'Gain đạt giá trị lớn nhất có thể là Entropy(S), trong khi cây không học được quy luật nào.' },
        { id: 'b', text: 'Mã khách hàng có entropy nhãn cao nhất, mà ID3 ưu tiên nhánh có entropy cao; nhưng cây khi đó quá sâu', why: 'Ngược lại: entropy của mọi nhánh bằng 0, và cây chỉ sâu một tầng.' },
        { id: 'c', text: 'Mã khách hàng là số nên được tính khoảng cách; nhưng khoảng cách giữa hai mã không có ý nghĩa', why: 'ID3 không dùng khoảng cách, chỉ so giá trị bằng nhau hay không.' },
        { id: 'd', text: 'Gain bỏ qua cỡ nhánh nên lợi cho nhánh nhỏ; nhưng nhánh nhỏ cho dự đoán kém ổn định', why: 'Gain có trọng số |Sᵥ|/|S|. Thiên vị vẫn xảy ra vì mọi nhánh đều thuần.' }
      ], answer: ['a'],
      explanation: 'Information gain thiên về thuộc tính nhiều giá trị. Cách giảm: dùng độ đo khác như gain ratio, hoặc bỏ cột mã trước khi học. Đây là xu hướng, không phải thuộc tính nhiều giá trị nào cũng được chọn.', ref: 'Bài 4 tr.28' },

    { id: 'ch04-q19', type: 'table', level: 3, tags: ['gain'],
      stem: 'S có 8 mẫu, 4+/4−. **Mã đơn** có 8 giá trị khác nhau, mỗi giá trị một mẫu. **Kênh** có hai giá trị: Web {4+, 1−} và Điện thoại {0+, 3−}. Tính theo log cơ số 2, số trung gian giữ ít nhất 4 chữ số, làm tròn **3 chữ số**.',
      corner: 'Thuộc tính', rows: ['Mã đơn', 'Kênh'], cols: ['Gain', 'SplitInformation', 'GainRatio'],
      mode: 'num', tol: 0.002, answer: { '0|0': 1, '0|1': 3, '0|2': 0.333, '1|0': 0.549, '1|1': 0.954, '1|2': 0.575 },
      explanation: `\`\`\`math
Mã đơn: Gain = 1 − 0 = 1;  Split = −8 · (1/8) · log_{2}(1/8) = 3;  tỉ số = 0.333
Kênh: Gain = 1 − (5/8) · 0.7219 − (3/8) · 0 = 0.549
      Split = −(5/8) · log_{2}(5/8) − (3/8) · log_{2}(3/8) = 0.954;  tỉ số = 0.575
\`\`\`
Theo gain thì chọn Mã đơn; theo gain ratio thì chọn **Kênh**. SplitInformation chỉ nhìn cỡ nhánh, không nhìn nhãn.`, ref: 'Bài 4 tr.28' },

    { id: 'ch04-q20', type: 'table', level: 3, tags: ['tien-xu-ly'],
      stem: 'Thuộc tính Màu bị thiếu ở hai mẫu huấn luyện: x_{1} có nhãn **Có**, x_{2} có nhãn **Không**. Bảng đếm dưới đây lấy từ các mẫu **không** thiếu. Điền giá trị được gán theo từng cách của slide.\nMã trả lời: `X` = Xanh, `V` = Vàng, `D` = Đỏ.',
      lang: 'none',
      code: `Nhãn     Xanh   Vàng   Đỏ
Có         2      3     0
Không      3      0     4`,
      corner: 'Mẫu', rows: ['x_{1} (nhãn Có)', 'x_{2} (nhãn Không)'], cols: ['Cách 1: phổ biến nhất trong toàn tập', 'Cách 2: phổ biến nhất trong cùng lớp'],
      mode: 'text', answer: { '0|0': 'X', '1|0': 'X', '0|1': 'V', '1|1': 'D' },
      explanation: 'Toàn tập: Xanh 5, Đỏ 4, Vàng 3 → cách 1 điền Xanh cho cả hai. Trong lớp Có: Vàng 3 > Xanh 2 → x_{1} nhận Vàng. Trong lớp Không: Đỏ 4 > Xanh 3 → x_{2} nhận Đỏ. Cách 2 cần biết nhãn nên không dùng được cho mẫu mới cần dự đoán.', ref: 'Bài 4 tr.29' },

    { id: 'ch04-q21', type: 'table', level: 3, tags: ['gain', 'tien-xu-ly'],
      stem: 'Nhiệt độ là thuộc tính số thực. Tính gain cho ba cách rời rạc hóa (log cơ số 2, số trung gian giữ ít nhất 4 chữ số), làm tròn **3 chữ số**.',
      lang: 'none',
      code: `Nhiệt độ:  15  18  20  22  25  27  28  31
Nhãn:       -   -   +   +   +   -   +   -`,
      corner: 'Cách chia', rows: ['Hai khoảng: t < 19 và t ≥ 19', 'Hai khoảng: t < 26 và t ≥ 26', 'Ba khoảng: t < 19, 19 ≤ t < 26, t ≥ 26'], cols: ['Gain'],
      mode: 'num', tol: 0.002, answer: { '0|0': 0.311, '1|0': 0.049, '2|0': 0.656 },
      explanation: `S có 4+/4−, Entropy(S) = 1.
\`\`\`math
Ngưỡng 19: {0+, 2−}, {4+, 2−} → 1 − (6/8) · 0.9183 = 0.311
Ngưỡng 26: {3+, 2−}, {1+, 2−} → 1 − (5/8) · 0.9710 − (3/8) · 0.9183 = 0.049
Ba khoảng: {0+, 2−}, {3+, 0−}, {1+, 2−} → 1 − (3/8) · 0.9183 = 0.656
\`\`\`
Nếu chỉ dùng một ngưỡng thì 19 tốt hơn 26. Ba khoảng có gain cao nhất, nhưng chia nhỏ thêm không bao giờ làm gain giảm, nên gain cao chưa chứng tỏ cách chia đó tổng quát hóa tốt.`, ref: 'Bài 4 tr.29' },

    { id: 'ch04-q22', type: 'cloze', level: 2, tags: ['rung-ngau-nhien', 'bagging'],
      stem: 'Điền vào mã giả của rừng ngẫu nhiên.',
      code: `Đầu vào: dữ liệu D, số cây K
với i = 1..K:
    D[i] ← lấy mẫu {{b1}} từ D
    dựng cây thứ i từ D[i]:
        {{b2}}: rút ngẫu nhiên tập con thuộc tính S
        chia nút theo {{b3}}
        mọc cây {{b4}}
dự đoán cho mẫu mới: {{b5}}`,
      blanks: [
        { id: 'b1', choices: ['có hoàn lại', 'không hoàn lại', 'chỉ gồm các mẫu cây trước đoán sai'], answer: 'có hoàn lại' },
        { id: 'b2', choices: ['tại mỗi nút', 'một lần cho cả cây', 'một lần cho cả rừng'], answer: 'tại mỗi nút' },
        { id: 'b3', choices: ['thuộc tính tốt nhất trong S', 'thuộc tính tốt nhất trong mọi thuộc tính', 'tất cả thuộc tính của S cùng lúc'], answer: 'thuộc tính tốt nhất trong S' },
        { id: 'b4', choices: ['tới cỡ lớn nhất, không tỉa', 'rồi tỉa bằng tập validation', 'tới độ sâu 1 rồi dừng'], answer: 'tới cỡ lớn nhất, không tỉa' },
        { id: 'b5', choices: ['lấy trung bình dự đoán của K cây', 'dùng cây có accuracy cao nhất', 'dùng cây cuối cùng'], answer: 'lấy trung bình dự đoán của K cây' }
      ],
      explanation: 'Ba thành phần của rừng: bagging [1], ngẫu nhiên hóa và không tỉa [2]–[4], kết hợp bằng trung bình [5]. Chọn mẫu theo lỗi của cây trước là ý tưởng của boosting (Bài 13.1), không phải của rừng.', ref: 'Bài 4 tr.32–33' },

    { id: 'ch04-q23', type: 'single', level: 2, tags: ['rung-ngau-nhien'],
      stem: 'Một người cài rừng K = 100 cây nhưng **bỏ cả hai** nguồn ngẫu nhiên: mọi cây học trên toàn bộ D, và mỗi nút xét mọi thuộc tính (hòa thì luôn chọn thuộc tính đứng trước). Kết quả thế nào?',
      options: [
        { id: 'a', text: '100 cây giống hệt nhau, nên rừng dự đoán y như một cây', why: 'Cùng dữ liệu, cùng quy tắc tất định thì ra cùng một cây; trung bình của các dự đoán giống nhau là chính nó.' },
        { id: 'b', text: '100 cây khác nhau, vì mỗi lần chạy ID3 cho một cây khác', why: 'ID3 là tất định khi đã có quy tắc xử lý hòa.' },
        { id: 'c', text: 'Rừng chính xác hơn, vì mỗi cây đều được học trên nhiều dữ liệu hơn', why: 'Từng cây có thể tốt hơn, nhưng gộp các bản sao không thêm được gì so với một cây.' },
        { id: 'd', text: 'Rừng ít overfit hơn, vì lấy trung bình 100 cây luôn làm giảm sai số', why: 'Trung bình chỉ có ích khi các cây sai khác nhau. Ở đây mọi cây sai giống nhau.' }
      ], answer: ['a'],
      explanation: 'Lợi ích của việc lấy trung bình đến từ sự **khác nhau** giữa các cây. Lấy mẫu có hoàn lại và chọn S ngẫu nhiên là để tạo ra sự khác nhau đó.', ref: 'Bài 4 tr.30, 32' },

    { id: 'ch04-q24', type: 'single', level: 3, tags: ['rung-ngau-nhien', 'gain'],
      stem: 'Khi dựng một cây trong rừng ngẫu nhiên, tại một nút ta có gain tính trên các mẫu của nút: A 0.42; B 0.31; C 0.28; D 0.05. Tập con rút ngẫu nhiên tại nút này là S = {B, D}. Nút được chia thế nào?',
      options: [
        { id: 'a', text: 'Theo B', why: 'B có gain lớn nhất trong S.' },
        { id: 'b', text: 'Theo A', why: 'A tốt nhất trong mọi thuộc tính nhưng không thuộc S. Làm vậy là ID3 thường.' },
        { id: 'c', text: 'Theo cả B và D, mỗi cặp giá trị một nhánh', why: 'Cách nói “split according to S” ở tr.33 dễ gây hiểu vậy; tr.32 ghi là tìm phép chia **tốt nhất**.' },
        { id: 'd', text: 'Rút lại S, vì S không chứa A', why: 'Không có bước này. Bỏ lỡ thuộc tính mạnh ở một số nút chính là cách làm các cây khác nhau.' }
      ], answer: ['a'],
      explanation: 'Tại mỗi nút, chỉ các thuộc tính trong S được so sánh; chọn cái tốt nhất trong đó. Nút khác sẽ rút S khác, nên A vẫn có cơ hội được dùng.', ref: 'Bài 4 tr.32–33' },

    { id: 'ch04-q25', type: 'table', level: 2, tags: ['rung-ngau-nhien'],
      stem: 'Hai rừng, mỗi rừng 5 cây. Gộp dự đoán của các cây theo đúng cách của rừng ngẫu nhiên:\n• **Hồi quy:** các cây đoán 12, 15, 11, 14, 20.\n• **Phân lớp:** các cây đoán Có, Không, Có, Có, Không. Mã hóa Có = 1, Không = 0.',
      corner: 'Rừng', rows: ['Hồi quy', 'Phân lớp'], cols: ['Giá trị trung bình'],
      mode: 'num', tol: 0.01, answer: { '0|0': 14.4, '1|0': 0.6 },
      explanation: 'Hồi quy: (12 + 15 + 11 + 14 + 20) / 5 = 14.4 (14 là trung vị, không phải trung bình). Phân lớp: 3/5 = 0.6 > 0.5 nên rừng đoán **Có**; với nhãn mã hóa 0/1, lấy trung bình rồi so với 0.5 chính là biểu quyết đa số.', ref: 'Bài 4 tr.30, 33' },

    { id: 'ch04-q26', type: 'single', level: 4, tags: ['rung-ngau-nhien'],
      stem: 'Dữ liệu có 12 thuộc tính, trong đó một thuộc tính mạnh hơn hẳn. Rừng 300 cây hiện đặt |S| = 12. Kiểm tra thấy hầu hết các cây có cùng gốc và dự đoán gần như giống nhau; tăng từ 100 lên 300 cây không cải thiện. Thay đổi nào nhắm **đúng nguyên nhân**?',
      options: [
        { id: 'a', text: 'Giảm |S|, chẳng hạn còn 3 hoặc 4', why: 'Nhiều nút sẽ không thấy thuộc tính mạnh, buộc phải dùng thuộc tính khác, nên các cây khác nhau hơn.' },
        { id: 'b', text: 'Tăng K lên 3000 để trung bình ổn định hơn', why: 'Đề đã cho thấy tăng K không giúp: thêm cây gần giống nhau hầu như không thêm thông tin.' },
        { id: 'c', text: 'Bỏ lấy mẫu có hoàn lại để mỗi cây đủ dữ liệu', why: 'Đây là nguồn ngẫu nhiên duy nhất còn lại; bỏ đi thì mọi cây giống hệt nhau.' },
        { id: 'd', text: 'Tỉa từng cây để cây đơn giản và ổn định hơn', why: 'Cây tỉa còn ít nút, chủ yếu giữ phần gốc, vốn là phần giống nhau nhất. Rừng theo slide cũng không tỉa.' }
      ], answer: ['a'],
      explanation: 'Chẩn đoán: |S| = 12 nghĩa là nút nào cũng xét mọi thuộc tính, nên thuộc tính mạnh luôn lên gốc. Cách sửa: giảm |S|. Đánh đổi: |S| quá nhỏ thì từng cây yếu đi, nên |S| cần được chọn bằng validation. Phần lý thuyết ở Bài 13.1.', ref: 'Bài 4 tr.30–33' },

    { id: 'ch04-q27', type: 'scenario', level: 4, tags: ['gain'],
      stem: 'S có 10 mẫu, 5+/5−. Một sinh viên chọn thuộc tính cho nút gốc như sau. Bài giải có **đúng một** bước sai về phương pháp; các bước sau chỉ sai theo.',
      lang: 'none',
      code: `Dữ liệu:  A = a1: 1+, 0-      B = b1: 4+, 1-
          A = a2: 4+, 5-      B = b2: 1+, 4-

Bước 1.  Entropy(S) = 1
Bước 2.  Entropy các nhánh:  a1: 0      a2: 0.9911
                             b1: 0.7219  b2: 0.7219
Bước 3.  Entropy còn lại:  A: (0 + 0.9911)/2 = 0.4955
                           B: (0.7219 + 0.7219)/2 = 0.7219
Bước 4.  Gain:  A = 1 - 0.4955 = 0.504     B = 1 - 0.7219 = 0.278
Bước 5.  Gain của A lớn hơn, chọn A.`,
      parts: [
        { type: 'single', stem: 'Bước nào sai?', options: [
          { id: 'a', text: 'Bước 2: entropy của a1 phải là 1, vì nhánh chỉ có một mẫu', why: 'Một mẫu thì thuần, entropy bằng 0.' },
          { id: 'b', text: 'Bước 3: phải lấy trung bình có trọng số theo số mẫu của nhánh', why: 'a1 có 1 mẫu, a2 có 9 mẫu, không thể tính ngang nhau.' },
          { id: 'c', text: 'Bước 4: gain phải là entropy còn lại trừ Entropy(S)', why: 'Như vậy gain thành số âm.' },
          { id: 'd', text: 'Bước 5: phải chọn thuộc tính có gain nhỏ hơn', why: 'ID3 chọn gain lớn nhất.' }
        ], answer: ['b'], explanation: 'Với B hai nhánh bằng nhau (5 và 5) nên trung bình cộng tình cờ vẫn đúng; lỗi chỉ lộ ra ở A.' },
        { type: 'table', stem: 'Tính lại gain đúng, làm tròn 3 chữ số.', corner: 'Thuộc tính', rows: ['A', 'B'], cols: ['Gain đúng'],
          mode: 'num', tol: 0.002, answer: { '0|0': 0.108, '1|0': 0.278 },
          explanation: 'A: 1 − (1/10) · 0 − (9/10) · 0.9911 = 0.108. B: 1 − (5/10) · 0.7219 − (5/10) · 0.7219 = 0.278.' }
      ],
      explanation: 'Kết luận đảo lại: phải chọn **B**. Bỏ trọng số làm nhánh thuần chỉ có 1 mẫu trông có giá trị như nhánh 9 mẫu, nên thuộc tính tách ra vài mẫu lẻ bị đánh giá quá cao.', ref: 'Bài 4 tr.16, 19' },

    { id: 'ch04-tl1', type: 'scenario', essay: true, level: 3, tags: ['gain', 'cay-quyet-dinh'],
      stem: '**Tự luận.** Dựng cây ID3 cho dữ liệu tuyển dụng dưới đây; nhãn là **Nhận** (+ / −). Log cơ số 2, số trung gian giữ ít nhất 4 chữ số, đáp án làm tròn 3 chữ số. Phỏng vấn có ba giá trị Thấp, TB, Cao. Làm trọn bài ra giấy rồi nhập các điểm kiểm tra.',
      lang: 'none',
      code: `#   Kinh_nghiệm  Chứng_chỉ  Phỏng_vấn  Nhận
1   Vừa          Không      Cao        +
2   Vừa          Có         Cao        +
3   Vừa          Có         Thấp       -
4   Ít           Không      TB         -
5   Ít           Có         TB         -
6   Nhiều        Có         Thấp       +
7   Ít           Có         Thấp       -
8   Ít           Không      Cao        -
9   Nhiều        Không      Thấp       -
10  Nhiều        Có         Cao        +`,
      parts: [
        { type: 'table', stem: 'Gain tại **gốc**.', corner: 'Thuộc tính', rows: ['Kinh nghiệm', 'Chứng chỉ', 'Phỏng vấn'], cols: ['Gain'],
          mode: 'num', tol: 0.002, answer: { '0|0': 0.420, '1|0': 0.046, '2|0': 0.322 },
          explanation: `Entropy(S) với 4+/6− là 0.9710.
\`\`\`math
Kinh nghiệm: Ít 0+/4−, Vừa 2+/1−, Nhiều 2+/1−
  0.9710 − (3/10) · 0.9183 − (3/10) · 0.9183 = 0.420
Chứng chỉ: Có 3+/3−, Không 1+/3−
  0.9710 − (6/10) · 1 − (4/10) · 0.8113 = 0.046
Phỏng vấn: Thấp 1+/3−, TB 0+/2−, Cao 3+/1−
  0.9710 − (4/10) · 0.8113 − (4/10) · 0.8113 = 0.322
\`\`\`` },
        { type: 'table', stem: 'Gốc là Kinh nghiệm. Tính gain tại nhánh **Vừa** (3 mẫu: 1, 2, 3).', corner: 'Thuộc tính', rows: ['Chứng chỉ', 'Phỏng vấn'], cols: ['Gain'],
          mode: 'num', tol: 0.002, answer: { '0|0': 0.252, '1|0': 0.918 },
          explanation: 'Entropy của 2+/1− là 0.9183. Chứng chỉ: 0.9183 − (2/3) · 1 = 0.252. Phỏng vấn tách hoàn toàn: gain 0.918 → chọn Phỏng vấn.' },
        { type: 'single', stem: 'Tại nhánh Vừa, sau khi chia theo Phỏng vấn, giá trị **TB** không có mẫu nào. Lá đó mang nhãn gì?', options: [
          { id: 'a', text: 'Nhận (+)', why: 'Đa số tại nút Vừa là 2+/1−.' },
          { id: 'b', text: 'Không nhận (−)', why: 'Đây là đa số của toàn bộ 10 mẫu (6−), không phải của nút.' },
          { id: 'c', text: 'Không có lá, mẫu như vậy không được phân loại', why: 'Mã giả tạo nhánh cho mọi giá trị của thuộc tính.' }
        ], answer: ['a'], explanation: 'Nhánh rỗng lấy nhãn đa số của tập mẫu tại nút đang chia: 2+/1− → Nhận.' },
        { type: 'single', stem: 'Cây hoàn chỉnh dự đoán gì cho ba hồ sơ, theo thứ tự?\nh1 = (Vừa, Có, TB); h2 = (Nhiều, Không, Cao); h3 = (Ít, Có, Cao)', options: [
          { id: 'a', text: '+, −, −', why: 'h1 vào nhánh rỗng; h2 theo Chứng chỉ = Không; h3 theo lá thuần Ít.' },
          { id: 'b', text: '−, −, −', why: 'h1 sai: nhánh rỗng lấy đa số tại nút Vừa.' },
          { id: 'c', text: '+, +, −', why: 'h2 sai: ở nhánh Nhiều cây hỏi Chứng chỉ, không hỏi Phỏng vấn.' },
          { id: 'd', text: '+, −, +', why: 'h3 sai: nhánh Ít đã thuần −, không hỏi Phỏng vấn nữa.' }
        ], answer: ['a'], explanation: 'Ở nhánh Nhiều (mẫu 6, 9, 10): Gain Chứng chỉ 0.918, Phỏng vấn 0.252 → chọn Chứng chỉ.' }
      ],
      explanation: `**Cây hoàn chỉnh:**
\`\`\`
Kinh nghiệm = Ít     -> Không nhận
Kinh nghiệm = Vừa
|   Phỏng vấn = Thấp -> Không nhận
|   Phỏng vấn = TB   -> Nhận   (nhánh rỗng, đa số tại nút)
|   Phỏng vấn = Cao  -> Nhận
Kinh nghiệm = Nhiều
|   Chứng chỉ = Có    -> Nhận
|   Chứng chỉ = Không -> Không nhận
\`\`\`
**Thang điểm gợi ý (10):** gain ở gốc 3; gain và lựa chọn ở hai nút con 3; nhãn nhánh rỗng kèm lý do 2; vẽ cây và dự đoán 2. Viết cây dưới dạng luật cũng được.`, ref: 'Bài 4 tr.11–12, 16–20' },

    { id: 'ch04-tl2', type: 'scenario', essay: true, level: 3, tags: ['rung-ngau-nhien', 'gain', 'bagging'],
      stem: '**Tự luận.** Dựng **cây thứ nhất** của một rừng ngẫu nhiên. Lấy mẫu có hoàn lại từ D (8 mẫu) được các chỉ số **1, 1, 2, 3, 3, 4, 7, 8**; mẫu rút hai lần được tính hai lần. Tập con thuộc tính: ở gốc S = {A, C}; ở nút tiếp theo cần chia S = {B, C}. Log cơ số 2, làm tròn 3 chữ số.',
      lang: 'none',
      code: `#  A  B  C  Nhãn
1  0  0  1  +
2  1  1  2  -
3  1  1  1  -
4  1  0  0  +
5  1  0  1  -
6  1  0  0  +
7  1  1  0  -
8  0  0  0  +`,
      parts: [
        { type: 'table', stem: 'Những mẫu nào của D **không** xuất hiện trong tập huấn luyện của cây này? Nhập các chỉ số, ngăn bằng dấu phẩy.', corner: '', rows: ['Cây 1'], cols: ['Mẫu không được chọn'],
          mode: 'set', answer: { '0|0': '{5, 6}' }, placeholder: { '0|0': 'vd {1, 2}' },
          explanation: 'Các chỉ số 1, 2, 3, 4, 7, 8 có mặt; thiếu 5 và 6.' },
        { type: 'table', stem: 'Gain của hai thuộc tính trong S tại gốc, tính trên 8 mẫu đã rút.', corner: 'Thuộc tính', rows: ['A', 'C'], cols: ['Gain'],
          mode: 'num', tol: 0.002, answer: { '0|0': 0.549, '1|0': 0.156 },
          explanation: `Tập đã rút có 4+ (1, 1, 4, 8) và 4− (2, 3, 3, 7), entropy bằng 1.
\`\`\`math
A = 0: {1, 1, 8} 3+/0−;  A = 1: {2, 3, 3, 4, 7} 1+/4−
  Gain = 1 − (5/8) · 0.7219 = 0.549
C = 0: {4, 7, 8} 2+/1−;  C = 1: {1, 1, 3, 3} 2+/2−;  C = 2: {2} 0+/1−
  Gain = 1 − (3/8) · 0.9183 − (4/8) · 1 = 0.156
\`\`\`
Ra 0.459 cho A là do bỏ các mẫu lặp.` },
        { type: 'single', stem: 'Trên 8 mẫu đã rút, B có gain bằng 1. Gốc của cây này là gì?', options: [
          { id: 'a', text: 'A, vì gốc chỉ được chọn trong S = {A, C}', why: 'A có gain lớn nhất trong S.' },
          { id: 'b', text: 'B, vì B có gain lớn nhất trong ba thuộc tính', why: 'B không thuộc S ở gốc. Chọn B là làm như ID3 thường.' },
          { id: 'c', text: 'C, vì C có nhiều giá trị nhất', why: 'Số giá trị không phải tiêu chí chọn.' }
        ], answer: ['a'], explanation: 'Thuộc tính mạnh B bị bỏ qua ở gốc của cây này; ở cây khác nó có thể được chọn. Đó là cách rừng tạo ra các cây khác nhau.' },
        { type: 'single', stem: 'Nhánh A = 0 đã thuần +. Ở nhánh A = 1, chọn trong S = {B, C} rồi mọc tới khi thuần. Cây 1 đoán gì cho x = (A = 1, B = 0, C = 1)?', options: [
          { id: 'a', text: '+', why: 'Ở nhánh A = 1, B tách hoàn toàn: B = 0 chỉ có mẫu 4 (+).' },
          { id: 'b', text: '−', why: 'Đây là nhãn đa số của nhánh A = 1 (1+/4−), nhưng nhánh còn chia tiếp được.' },
          { id: 'c', text: 'Không đoán được, vì tập đã rút không có mẫu giống x', why: 'Cây chỉ cần đi theo A rồi B, không cần mẫu trùng khớp.' }
        ], answer: ['a'], explanation: 'Nhánh A = 1 có 1+/4−, entropy 0.7219. Gain B = 0.722 (tách hết), gain C = 0.7219 − (2/5) · 1 = 0.322 → chọn B. B = 1 → −, B = 0 → +.' },
        { type: 'table', stem: 'Bốn cây còn lại đoán cho x lần lượt: −, −, +, −. Tính tỉ lệ phiếu **+** của cả rừng 5 cây.', corner: '', rows: ['Rừng'], cols: ['Tỉ lệ phiếu +'],
          mode: 'num', tol: 0.01, answer: { '0|0': 0.4 },
          explanation: '2 phiếu + trên 5 cây = 0.4 < 0.5 → rừng đoán **−**.' }
      ],
      explanation: `**Cây 1:** A = 0 → +; A = 1 → hỏi B: B = 0 → +, B = 1 → −. Cả hai nhánh đều thuần nên cây đã mọc hết cỡ, không tỉa.

**Nhận xét:** x trùng mẫu số 5 của D, có nhãn −. Cây 1 không được học mẫu này và đoán sai, nhưng cả rừng đoán đúng.

**Thang điểm gợi ý (10):** mẫu không được chọn 1; hai gain và chọn gốc trong S 4; dựng nốt cây và dự đoán 3; gộp phiếu và kết luận 2. Với phân lớp, nói “biểu quyết đa số” thay cho “lấy trung bình” đều được.`, ref: 'Bài 4 tr.32–33' }
  ]
});
