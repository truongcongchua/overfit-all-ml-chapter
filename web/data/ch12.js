/* Bài 12 – Luật kết hợp và Apriori. Blueprint: design/ch12.md, design/ch12-nang-cao.md · Kiểm đáp án: node web/tools/check-ch12.js
   Câu hỏi do AI soạn từ slide L12; ref ghi số trang PDF. q23–q32, tl2, tl3 là phần nâng cao. */
DATA.add({
  id: 12, title: 'Luật kết hợp và Apriori',
  summary: 'Support, confidence, tính phản đơn điệu, Apriori, sinh luật, interest (lift) và các độ đo khác, code Python.',
  notes: [
    { title: '1. Giỏ hàng, itemset và support',
      body: `Siêu thị muốn biết những món nào hay được mua **cùng nhau**. Mỗi lần mua là một **giỏ** (basket, transaction); cơ sở dữ liệu là danh sách các giỏ.

**Itemset** là một tập mục. Giỏ t chứa X khi X ⊆ t, tức có **đủ mọi** mục của X.
\`\`\`math
σ(X) = số giỏ chứa X        supp(X) = σ(X) / n
\`\`\`
**Tập phổ biến** (frequent itemset): supp(X) ≥ minSupp. Đúng bằng ngưỡng vẫn đạt.

**Ví dụ (tr.9):**
\`\`\`
1  Bread, Coke, Milk
2  Beer, Coke
3  Beer, Coke, Diaper, Milk
4  Beer, Bread, Diaper, Milk
5  Bread, Diaper, Milk
\`\`\`
supp({Milk}) = 4/5 = 80%; supp({Milk, Bread}) = 3/5 = 60%; supp({Milk, Bread, Coke}) = 1/5 = 20%.

Tóm tắt: support trả lời “tập này xuất hiện thường xuyên không”.`,
      pitfalls: ['P(X ∪ Y) trong bài này là hợp của hai **tập mục**: giỏ phải có cả X **và** Y. Đừng đọc thành “X hoặc Y”.',
        'Mỗi giỏ chỉ đếm một lần: mua 3 hộp sữa trong một giỏ vẫn tính là 1.',
        'Đổi minSupp ra số giỏ thì làm tròn **lên**: 8 giỏ, 40% là 3.2 nên cần ít nhất 4 giỏ.'] },
    { title: '2. Luật kết hợp và confidence',
      body: `Luật R: X → Y nói rằng giỏ có X thì thường có Y. X và Y khác rỗng, không có mục chung.
\`\`\`math
supp(R) = P(X ∪ Y)
conf(R) = P(X ∪ Y) / P(X) = σ(X ∪ Y) / σ(X)
\`\`\`
• **Support:** luật được quan sát thường xuyên đến đâu.
• **Confidence:** trong các giỏ có X, bao nhiêu phần có thêm Y.

**Ví dụ (tr.11):** Milk → Bread có conf = 3/4 = 75%; Bread → Milk có conf = 3/3 = 100%. Hai luật cùng support 60%.

**Bài toán khai phá luật kết hợp:** tìm **mọi** luật có supp ≥ minSupp và conf ≥ minConf. Làm hai bước: tìm tập phổ biến, rồi sinh luật từ các tập đó.

Tóm tắt: support đối xứng, confidence **không** đối xứng.`,
      pitfalls: ['Chia cho σ của vế phải. Mẫu số luôn là **vế trái**.',
        'Chia cho n: đó là support của luật, không phải confidence.',
        'Coi luật là quan hệ nhân quả. Luật chỉ nói các mục hay đi cùng nhau.'] },
    { title: '3. Tính phản đơn điệu của support',
      body: `Thêm điều kiện thì số giỏ thỏa mãn chỉ có thể giữ nguyên hoặc giảm.
\`\`\`math
X ⊆ Y  ⇒  supp(Y) ≤ supp(X)
\`\`\`
**Hai hệ quả dùng được:**
• X không phổ biến → **mọi tập cha** của X không phổ biến, bỏ luôn không cần đếm.
• X phổ biến → **mọi tập con** của X phổ biến.

**Ví dụ (tr.16):** 5 mục a–e, {a, b} không phổ biến thì bỏ được 7 tập cha: abc, abd, abe, abcd, abce, abde, abcde.

**Vì sao cần:** d mục có 2^{d} tập; 100 mục là khoảng 10^{30} tập, không thể đếm hết.

Tóm tắt: hiếm thì lan **lên**, phổ biến thì lan **xuống**.`,
      pitfalls: ['Mọi tập con đều phổ biến **không** suy ra tập đó phổ biến. Nó chỉ là **ứng viên**, vẫn phải đếm.',
        'Tập không phổ biến **không** suy ra có tập con không phổ biến.'] },
    { title: '4. Thuật toán Apriori',
      body: `C_{k} là tập **ứng viên** cỡ k, L_{k} là tập **phổ biến** cỡ k.

1) C_{1} = mọi mục.
2) Đếm support của C_{k} bằng một lần quét dữ liệu, giữ các tập đạt ngưỡng làm L_{k}.
3) **Ghép:** hai tập trong L_{k} chỉ khác nhau một mục thì hợp lại thành tập cỡ k+1.
4) **Tỉa:** bỏ ứng viên có một tập con cỡ k không thuộc L_{k}.
5) Lặp tới khi tập ứng viên rỗng. Kết quả là hợp của mọi L_{k}.

**Ví dụ (tr.29–32):** e không phổ biến → L_{1} = {a, b, c, d} → 6 cặp ứng viên. Riêng ab không đạt → L_{2} = ac, ad, bc, bd, cd → C_{3} = acd, bcd (abc và abd bị tỉa vì chứa ab). Đếm thấy chỉ acd đạt → L_{3} = acd → C_{4} rỗng, dừng.

Tóm tắt: **ghép → tỉa → đếm**. Tỉa dựa vào L_{k}, đếm dựa vào dữ liệu.`,
      pitfalls: ['Quên bước tỉa: kết quả cuối vẫn đúng nhưng đếm thừa, và C_{k} ghi trong bài là sai.',
        'Tỉa xong ghi luôn thành L_{k}. Ứng viên qua tỉa vẫn phải đếm.',
        'Slide tr.28 viết C₂ ghép từ C₁. Phải là từ **L₁**, đúng như chú thích “frequent items” và tr.30.',
        'Slide tr.27 viết c ∈ basket. Hiểu là c ⊆ basket.'] },
    { title: '5. Sinh luật từ tập phổ biến',
      body: `Với mỗi tập phổ biến I, lấy mọi tập con A khác rỗng, khác I, tạo luật A → I \\ A.

**Số luật:** tập k mục cho 2^{k} − 2 luật; 10 mục là 1022 luật.

**Chỉ cần kiểm confidence:** supp(A → I \\ A) = supp(I), đã đạt ngưỡng sẵn. Confidence lấy từ các số đếm đã lưu, không phải quét lại dữ liệu:
\`\`\`math
conf(A → I \\ A) = σ(I) / σ(A)
\`\`\`
**Tỉa luật:** cùng một I, chuyển mục từ vế trái sang vế phải thì σ(A) tăng hoặc giữ nguyên, nên confidence giảm hoặc giữ nguyên.
\`\`\`math
conf(ABC → D) ≥ conf(AB → CD) ≥ conf(A → BCD)
\`\`\`
Vì vậy ABC → D không đạt thì mọi luật có vế trái là **tập con** của ABC cũng không đạt.

Tóm tắt: luật hỏng thì hỏng lây sang các vế trái **nhỏ hơn**.`,
      pitfalls: ['Slide tr.17 ghi cần kiểm supp(A → I\\A) ≥ minSupp. Điều cần kiểm là **conf** ≥ minConf, như tr.33.',
        'Slide tr.18 ghi “A ⊆ A′ thì conf(A → I\\A) ≥ …”. Chiều đúng là **≤**: vế trái nhỏ hơn thì confidence không lớn hơn. Ví dụ ABC → D và AB → CD ngay dưới thì đúng.',
        'Tính chất này chỉ dùng cho các luật sinh từ **cùng một** tập I.'] },
    { title: '6. Hai ngưỡng ảnh hưởng tới đâu',
      body: `**minSupp** quyết định bước 1. Tăng lên thì ít tập phổ biến hơn, chạy nhanh hơn, nhưng mất các luật hiếm. Giảm xuống thì số ứng viên có thể tăng rất nhanh.

**minConf** chỉ quyết định bước 2. Đổi minConf không làm thay đổi tập phổ biến nào, cũng không đổi số lần quét dữ liệu.

**Ví dụ (tr.42):** với minSupp = 1%, số luật giảm từ khoảng 600 về gần 0 khi ngưỡng confidence tăng từ 0 lên khoảng 0.6.

Support và confidence của từng luật là thuộc tính của **dữ liệu**; đổi ngưỡng chỉ đổi việc giữ hay bỏ luật.

Tóm tắt: minSupp là cái sàng cho tập, minConf là cái sàng cho luật.`,
      pitfalls: ['Muốn thấy luật hiếm mà lại giảm minConf: luật đã bị loại từ bước 1.'] },
    { title: '7. Khi confidence đánh lừa: interest và các độ đo khác',
      body: `Confidence không so với việc **không biết gì** về X. Ví dụ tr.20: Bread → Milk và Coke → Milk đều có conf 50%. Ở siêu thị chỉ 3% giỏ có Milk nên 50% là rất cao; ở cửa hàng đồ uống 80% giỏ có Milk nên 50% là thấp.
\`\`\`math
interest(R)    = P(X ∧ Y) / (P(X) · P(Y)) = conf(R) / P(Y)
conviction(R)  = P(X) · P(¬Y) / P(X ∧ ¬Y) = (1 − P(Y)) / (1 − conf(R))
reliability(R) = conf(R) − P(Y)
CF(R)          = (conf(R) − P(Y)) / (1 − P(Y))
\`\`\`
**Mốc so sánh khi X và Y độc lập:** interest = 1, conviction = 1, reliability = 0, CF = 0. Lớn hơn mốc là X làm Y dễ xảy ra hơn; nhỏ hơn mốc là khó hơn.

**Ví dụ:** Coke → Milk có interest = 0.5/0.8 = 0.625. Bread → Milk có interest = 0.5/0.03 ≈ 16.7.

Interest còn gọi là **lift**; nó đối xứng, còn conviction thì không.

Tóm tắt: luôn so confidence với P(Y).`,
      pitfalls: ['Confidence cao vẫn có thể có interest < 1 nếu Y vốn đã rất phổ biến.',
        'Slide tr.20 ghi Milk có trong 2% giao dịch; tính từ bảng là 30/1000 = 3%.',
        'Slide tr.21 viết CF với conf(**X**). Phải là conf(**R**).',
        'conf = 1 thì conviction có mẫu số 0, quy ước là vô hạn.'] },
    { title: '8. Tìm luật bằng Python',
      body: `**Với mlxtend (tr.41)**, đúng hai bước của lý thuyết:
\`\`\`python
te = TransactionEncoder()                       # giỏ -> bảng True/False
df = pd.DataFrame(te.fit(data).transform(data), columns=te.columns_)
f_sets = apriori(df, min_support=0.01, use_colnames=True)
rules = association_rules(f_sets, metric="confidence", min_threshold=0.40)
\`\`\`
**Bản cài tay (tr.44–46)** có ba hàm chính: \`getUnion\` ghép, \`pruning\` tỉa, \`getAboveMinSup\` đếm và lọc.

Itemset dùng \`frozenset\` vì cần làm khóa của \`dict\` và phần tử của \`set\`; \`set\` thường không làm được.

Tóm tắt: tập phổ biến trước, luật sau; mỗi bước một ngưỡng.`,
      pitfalls: ['Bảng From/To ở slide tr.39 bị ngược: “whole milk → beef, confidence 0.405” thật ra là beef → whole milk. `frozenset` không có thứ tự, nên không được lấy phần tử thứ nhất làm vế trái.',
        'apyori trả cả các “luật” có vế trái rỗng (tr.38): confidence của chúng chính là support, lift bằng 1.'] }
  ],
  questions: [
    { id: 'ch12-q01', type: 'single', level: 1, tags: ['itemset'],
      stem: 'Support của itemset X, supp(X), là gì?',
      options: [
        { id: 'a', text: 'Tỉ lệ số giỏ chứa mọi mục của X', why: 'supp(X) = σ(X)/n, với σ(X) là số giỏ t thỏa X ⊆ t.' },
        { id: 'b', text: 'Tỉ lệ số giỏ chứa ít nhất một mục của X', why: 'Giỏ chỉ được đếm khi có **đủ** các mục của X.' },
        { id: 'c', text: 'Tỉ lệ số mục của X trên tổng số mục được bán', why: 'Support đếm giỏ, không đếm mục.' },
        { id: 'd', text: 'Tỉ lệ giỏ có thêm Y trong số các giỏ chứa X', why: 'Đó là confidence của luật X → Y.' }
      ], answer: ['a'],
      explanation: 'Support của X là tỉ lệ (hay xác suất) giỏ chứa X. X là tập phổ biến khi supp(X) ≥ minSupp.', ref: 'Bài 12 tr.8' },

    { id: 'ch12-q02', type: 'table', level: 2, tags: ['itemset'],
      stem: 'Tính support của các itemset trên cơ sở dữ liệu sau (nhập 0.4, 2/5 hoặc 40% đều được).',
      lang: 'none',
      code: `1  Bread, Coke, Milk
2  Beer, Coke
3  Beer, Coke, Diaper, Milk
4  Beer, Bread, Diaper, Milk
5  Bread, Diaper, Milk`,
      corner: 'Itemset', rows: ['{Coke}', '{Diaper, Milk}', '{Beer, Coke}'], cols: ['Support'],
      mode: 'num', tol: 0.01, answer: { '0|0': 0.6, '1|0': 0.6, '2|0': 0.4 },
      explanation: '{Coke}: giỏ 1, 2, 3 → 3/5. {Diaper, Milk}: giỏ 3, 4, 5 → 3/5. {Beer, Coke}: giỏ 2, 3 → 2/5. Ra 0.8 là do đếm giỏ có **ít nhất một** mục. Giỏ 3 có thêm mục khác vẫn được tính là chứa {Beer, Coke}.', ref: 'Bài 12 tr.9' },

    { id: 'ch12-q03', type: 'table', level: 2, tags: ['luat'],
      stem: 'Tính confidence của ba luật trên cơ sở dữ liệu sau, làm tròn **3 chữ số** thập phân.',
      lang: 'none',
      code: `1  Bread, Coke, Milk
2  Beer, Coke
3  Beer, Coke, Diaper, Milk
4  Beer, Bread, Diaper, Milk
5  Bread, Diaper, Milk`,
      corner: 'Luật', rows: ['Coke → Milk', 'Milk → Coke', '{Beer, Milk} → Diaper'], cols: ['Confidence'],
      mode: 'num', tol: 0.005, answer: { '0|0': 0.667, '1|0': 0.5, '2|0': 1 },
      explanation: `Lấy số giỏ có cả hai vế chia cho số giỏ có **vế trái**:
\`\`\`math
Coke → Milk: 2/3 = 0.667
Milk → Coke: 2/4 = 0.5
{Beer, Milk} → Diaper: 2/2 = 1
\`\`\`
Cả ba luật có cùng support 2/5 = 0.4 nhưng confidence khác nhau. Confidence không đối xứng.`, ref: 'Bài 12 tr.10–11' },

    { id: 'ch12-q04', type: 'single', level: 2, tags: ['luat', 'itemset'],
      stem: 'Với luật {Bread} → {Milk}, slide viết supp(R) = P(X ∪ Y), trong đó X = {Bread}, Y = {Milk}. P(X ∪ Y) là tỉ lệ của những giỏ nào?',
      options: [
        { id: 'a', text: 'Giỏ có cả Bread và Milk, có thể kèm món khác', why: 'X ∪ Y = {Bread, Milk} là một itemset; giỏ phải chứa cả tập này.' },
        { id: 'b', text: 'Giỏ có Bread hoặc Milk, hoặc có cả hai', why: 'Đây là hợp của hai **biến cố**. Ở đây dấu ∪ là hợp của hai **tập mục**.' },
        { id: 'c', text: 'Giỏ có đúng hai món Bread và Milk', why: 'Chứa X nghĩa là X ⊆ giỏ, giỏ được phép có thêm món.' },
        { id: 'd', text: 'Giỏ có Milk, trong số các giỏ đã có Bread', why: 'Đó là confidence, mẫu số là số giỏ có Bread.' }
      ], answer: ['a'],
      explanation: 'Hợp hai tập mục làm điều kiện **chặt hơn**, nên P(X ∪ Y) ≤ P(X). Slide tr.21 viết cùng đại lượng này là P[X ∧ Y].', ref: 'Bài 12 tr.10, 21' },

    { id: 'ch12-q05', type: 'multi', level: 2, partial: true, tags: ['itemset', 'apriori'],
      stem: 'Dựa vào tính phản đơn điệu của support, những suy luận nào **luôn đúng**?',
      options: [
        { id: 'a', text: '{A, B} không phổ biến ⇒ {A, B, C} không phổ biến', why: 'Tập cha có support không lớn hơn tập con.' },
        { id: 'b', text: '{A, B, C} phổ biến ⇒ {B, C} phổ biến', why: 'Mọi giỏ chứa {A, B, C} đều chứa {B, C}.' },
        { id: 'c', text: 'supp({A, B, C}) không vượt quá giá trị nhỏ nhất trong supp({A}), supp({B}), supp({C})', why: 'Áp dụng tính chất cho từng tập con một mục.' },
        { id: 'd', text: '{A, B, C} không phổ biến ⇒ có ít nhất một cặp con không phổ biến', why: 'Suy ngược chiều. Cả ba cặp có thể phổ biến mà bộ ba vẫn hiếm.' },
        { id: 'e', text: '{A} và {B} phổ biến ⇒ {A, B} phổ biến', why: 'A và B có thể hiếm khi nằm chung giỏ. Lúc này {A, B} mới chỉ là ứng viên.' }
      ], answer: ['a', 'b', 'c'],
      explanation: 'Không phổ biến lan lên tập cha; phổ biến lan xuống tập con. Hai chiều ngược lại không đúng, vì vậy Apriori phải **đếm** các ứng viên còn lại sau khi tỉa.', ref: 'Bài 12 tr.15, 25' },

    { id: 'ch12-q06', type: 'table', level: 3, tags: ['itemset', 'apriori'],
      stem: 'Cửa hàng có 6 mục A, B, C, D, E, F, tức 2^{6} = 64 tập kể cả tập rỗng. Biết {C} và {A, B} **không** phổ biến; chưa đếm gì thêm. Chỉ dùng tính phản đơn điệu, hãy đếm số tập.',
      corner: '', rows: ['Tập chắc chắn không phổ biến (kể cả {C} và {A, B})', 'Tập khác rỗng còn có thể phổ biến'], cols: ['Số tập'],
      mode: 'num', tol: 0, answer: { '0|0': 40, '1|0': 23 },
      explanation: `\`\`\`math
Tập chứa C: 2^{5} = 32
Tập chứa cả A và B: 2^{4} = 16
Tập chứa cả A, B, C: 2^{3} = 8, đã đếm hai lần
Bị loại: 32 + 16 − 8 = 40
Còn lại: 64 − 40 − 1 (tập rỗng) = 23
\`\`\`
Ra 48 là do không trừ phần giao. Chỉ hai tập hiếm đã loại được hơn một nửa không gian tìm kiếm.`, ref: 'Bài 12 tr.15–16, 24' },

    { id: 'ch12-q07', type: 'cloze', level: 2, tags: ['apriori'],
      stem: 'Điền vào mã giả của Apriori. `C[k]` là các ứng viên cỡ k, `L[k]` là các tập phổ biến cỡ k.',
      code: `k ← 1;  C[1] ← mọi mục
trong khi {{b1}}:
    quét dữ liệu, đếm support của từng tập trong C[k]
    L[k] ← các tập trong C[k] có số đếm {{b2}} minSuppCount
    C[k+1] ← hợp của các cặp tập trong L[k] {{b3}}
    xóa khỏi C[k+1] mọi tập có {{b4}}
    k ← k + 1
trả về {{b5}}`,
      blanks: [
        { id: 'b1', choices: ['C[k] khác rỗng', 'k ≤ số giỏ', 'L[k] có đúng một tập'], answer: 'C[k] khác rỗng' },
        { id: 'b2', choices: ['≥', '>', '≤'], answer: '≥' },
        { id: 'b3', choices: ['chỉ khác nhau một mục', 'không có mục chung', 'có cùng support'], answer: 'chỉ khác nhau một mục' },
        { id: 'b4', choices: ['một tập con cỡ k không thuộc L[k]', 'mọi tập con cỡ k đều thuộc L[k]', 'một tập cha không phổ biến'], answer: 'một tập con cỡ k không thuộc L[k]' },
        { id: 'b5', choices: ['hợp của mọi L[k]', 'L[k] cuối cùng', 'hợp của mọi C[k]'], answer: 'hợp của mọi L[k]' }
      ],
      explanation: 'Mỗi vòng gồm đếm [1]–[2], ghép [3] và tỉa [4]. Chỉ cần **một** tập con không phổ biến là đủ loại ứng viên. Kết quả [5] là tập phổ biến ở mọi cỡ, không chỉ cỡ lớn nhất.', ref: 'Bài 12 tr.26–28' },

    { id: 'ch12-q08', type: 'table', level: 3, tags: ['apriori', 'itemset'],
      stem: 'Chạy Apriori với ngưỡng số đếm **≥ 3**. C_{3} là tập ứng viên **sau khi tỉa**, trước khi đếm.\nCách nhập: viết liền các mục theo thứ tự chữ cái, ngăn các tập bằng dấu phẩy, vd `AB, AC`; danh sách rỗng gõ `∅`.',
      lang: 'none',
      code: `1  B, C, E
2  B, C, D, E
3  B, D, E
4  A, B, D
5  C, D, E
6  A, B, C, E`,
      corner: '', rows: ['L_{1}', 'L_{2}', 'C_{3}', 'L_{3}'], cols: ['Các tập'],
      mode: 'set', answer: { '0|0': 'B, C, D, E', '1|0': 'BC, BD, BE, CE, DE', '2|0': 'BCE, BDE', '3|0': 'BCE' },
      placeholder: { '0|0': 'vd A, B', '1|0': 'vd AB, AC', '2|0': 'vd ABC, ABD', '3|0': 'vd ABC' },
      explanation: `\`\`\`
1 mục:  A 2   B 5   C 4   D 4   E 5          -> bỏ A
2 mục:  BC 3  BD 3  BE 4  CD 2  CE 4  DE 3   -> bỏ CD
Ghép:   BCD, BCE, BDE, CDE
Tỉa:    BCD, CDE chứa CD                     -> còn BCE, BDE
Đếm:    BCE 3   BDE 2                        -> L3 = BCE
\`\`\`
BDE có cả ba cặp con phổ biến nhưng chỉ nằm trong giỏ 2 và 3, nên vẫn không đạt. BD, BC, DE có đúng 3 giỏ: bằng ngưỡng là đạt.`, ref: 'Bài 12 tr.26–32' },

    { id: 'ch12-q09', type: 'table', level: 3, tags: ['apriori'],
      stem: 'Sau vòng k = 2, Apriori có **L_{2} = AB, AC, AD, BC, BD, CE**. Sinh ứng viên cỡ 3: ghép mọi cặp tập chỉ khác nhau một mục, rồi tỉa.\nCách nhập: viết liền các mục theo thứ tự chữ cái, ngăn bằng dấu phẩy.',
      corner: 'C_{3}', rows: ['Sau khi ghép, chưa tỉa', 'Sau khi tỉa'], cols: ['Các tập'],
      mode: 'set', answer: { '0|0': 'ABC, ABD, ACD, ACE, BCD, BCE', '1|0': 'ABC, ABD' }, placeholder: { '0|0': 'vd ABC, ABD', '1|0': 'vd ABC, ABD' },
      explanation: `Kiểm đủ ba cặp con của từng ứng viên:
\`\`\`
ABC: AB AC BC  đủ        ABD: AB AD BD  đủ
ACD: thiếu CD            ACE: thiếu AE
BCD: thiếu CD            BCE: thiếu BE
\`\`\`
Ghép hai tập chỉ bảo đảm **hai** cặp con phổ biến; cặp thứ ba phải kiểm riêng. C_{3} chưa phải L_{3}: ABC, ABD còn phải đếm.`, ref: 'Bài 12 tr.28' },

    { id: 'ch12-q10', type: 'single', level: 2, tags: ['apriori'],
      stem: 'Có 5 mục a, b, c, d, e. Sau khi đếm C_{1}, chỉ có e không phổ biến. Apriori tạo bao nhiêu ứng viên cỡ 2?',
      options: [
        { id: 'a', text: '6', why: 'Ghép từ 4 mục phổ biến: 4·3/2 = 6 cặp.' },
        { id: 'b', text: '10', why: 'Ghép từ cả 5 mục của C₁. Bốn cặp chứa e chắc chắn không phổ biến nên không cần tạo.' },
        { id: 'c', text: '4', why: 'Đây là số mục phổ biến, chưa ghép.' },
        { id: 'd', text: '16', why: '2⁴ đếm mọi tập con của 4 mục, không riêng tập cỡ 2.' }
      ], answer: ['a'],
      explanation: 'Ứng viên cỡ 2 ghép từ **L_{1}**. Công thức ở tr.28 ghi c_{i}, c_{j} ∈ C_{1}, nhưng chú thích ngay trên và hình tr.30 đều dùng các mục phổ biến.', ref: 'Bài 12 tr.28, 30' },

    { id: 'ch12-q11', type: 'single', level: 3, tags: ['apriori'],
      stem: 'Dữ liệu có 6 mục A–F. Apriori tìm được **L_{2} = AB, AE, CD, CF**. Mỗi lần đếm một tập C_{k} khác rỗng cần **một lần quét** dữ liệu. Tính cả hai lần quét cho C_{1} và C_{2}, thuật toán quét tổng cộng mấy lần?',
      options: [
        { id: 'a', text: '2 lần', why: 'ABE thiếu BE, CDF thiếu DF nên C₃ rỗng sau khi tỉa; không còn gì để đếm.' },
        { id: 'b', text: '3 lần', why: 'Quên tỉa nên quét thêm một lần để đếm ABE và CDF.' },
        { id: 'c', text: '1 lần', why: 'C₂ chỉ biết được sau khi có L₁, nên hai cỡ cần hai lần quét.' },
        { id: 'd', text: '6 lần', why: 'Thuật toán dừng khi hết ứng viên, không chạy tới hết số mục.' }
      ], answer: ['a'],
      explanation: 'AB + AE ghép thành ABE, cần BE ∈ L_{2}; CD + CF ghép thành CDF, cần DF ∈ L_{2}. Cả hai bị tỉa, C_{3} = ∅ và vòng lặp dừng. Tỉa chỉ nhìn L_{2}, không cần quét dữ liệu; đó là lợi ích của nó.', ref: 'Bài 12 tr.26–28' },

    { id: 'ch12-q12', type: 'single', level: 2, tags: ['luat'],
      stem: 'Từ **một** tập phổ biến gồm 4 mục, có thể tạo bao nhiêu luật A → I \\ A với hai vế đều khác rỗng?',
      options: [
        { id: 'a', text: '14', why: '2⁴ − 2: mỗi tập con khác rỗng và khác I cho một luật.' },
        { id: 'b', text: '16', why: 'Tính cả vế trái rỗng và vế phải rỗng.' },
        { id: 'c', text: '4', why: 'Mới đếm các luật có vế phải một mục.' },
        { id: 'd', text: '12', why: '4·3 là số luật giữa hai mục đơn, chưa dùng hết 4 mục của tập.' }
      ], answer: ['a'],
      explanation: 'Mỗi mục nằm ở vế trái hoặc vế phải: 2^{4} cách, trừ hai cách có một vế rỗng. Với 10 mục: 2^{10} − 2 = 1022, như slide.', ref: 'Bài 12 tr.17' },

    { id: 'ch12-q13', type: 'table', level: 3, tags: ['luat'],
      stem: 'I = {A, B, C} là tập phổ biến trong 20 giỏ, với các số đếm bên dưới. Tính confidence của mọi luật sinh từ I (**3 chữ số**), rồi liệt kê **vế trái** của các luật đạt minConf = 60%.\nHàng cuối: viết liền các mục, ngăn bằng dấu phẩy, vd `A, BC`.',
      lang: 'none',
      code: `σ(A) = 10    σ(AB) = 6    σ(ABC) = 4
σ(B) =  9    σ(AC) = 8
σ(C) = 12    σ(BC) = 5`,
      corner: 'Luật', rows: ['AB → C', 'AC → B', 'BC → A', 'A → BC', 'B → AC', 'C → AB', 'Vế trái của các luật đạt'], cols: ['Confidence'],
      mode: 'num', tol: 0.005, modes: { '6|0': 'set' },
      answer: { '0|0': 0.667, '1|0': 0.5, '2|0': 0.8, '3|0': 0.4, '4|0': 0.444, '5|0': 0.333, '6|0': 'AB, BC' }, placeholder: { '6|0': 'vd A, BC' },
      explanation: `Tử số luôn là σ(ABC) = 4, mẫu số là σ của vế trái:
\`\`\`math
AB → C: 4/6 = 0.667     A → BC: 4/10 = 0.4
AC → B: 4/8 = 0.5       B → AC: 4/9 = 0.444
BC → A: 4/5 = 0.8       C → AB: 4/12 = 0.333
\`\`\`
Đạt: **AB → C** và **BC → A**. Mọi số đếm đã có sẵn từ Apriori nên không phải quét lại dữ liệu. AC → B hỏng nên A → BC và C → AB chắc chắn hỏng, có thể bỏ qua không tính.`, ref: 'Bài 12 tr.17–18, 33' },

    { id: 'ch12-q14', type: 'table', level: 3, tags: ['luat'],
      stem: 'Sinh luật từ tập phổ biến I = {A, B, C, D}. Luật **ABD → C** không đạt minConf. Chỉ dựa vào điều này, những luật nào khác sinh từ I **chắc chắn** cũng không đạt? Nhập **vế trái** của chúng.\nCách nhập: viết liền các mục theo thứ tự chữ cái, ngăn bằng dấu phẩy.',
      corner: '', rows: ['Các luật bị tỉa theo'], cols: ['Vế trái'],
      mode: 'set', answer: { '0|0': 'AB, AD, BD, A, B, D' }, placeholder: { '0|0': 'vd AC, CD, C' },
      explanation: `Vế trái là tập con của ABD thì σ lớn hơn hoặc bằng σ(ABD), nên confidence không lớn hơn:
\`\`\`
AB -> CD    AD -> BC    BD -> AC
A  -> BCD   B  -> ACD   D  -> ABC
\`\`\`
Các luật có C ở vế trái (AC → BD, C → ABD…) không so sánh được với ABD → C, vẫn phải tính. Hình tr.34 là trường hợp tương tự, bắt đầu từ bcd → a.`, ref: 'Bài 12 tr.18–19, 34' },

    { id: 'ch12-q15', type: 'single', level: 2, tags: ['luat'],
      stem: 'Khi sinh luật A → I \\ A từ một tập phổ biến I, vì sao **không** cần kiểm lại điều kiện support?',
      options: [
        { id: 'a', text: 'Vì support của luật bằng support của I, đã đạt minSupp', why: 'Hai vế gộp lại đúng bằng I, nên supp(R) = supp(A ∪ (I \\ A)) = supp(I).' },
        { id: 'b', text: 'Vì A là tập con của I nên A phổ biến', why: 'Đúng là A phổ biến, nhưng support của luật tính trên cả hai vế, không phải trên A.' },
        { id: 'c', text: 'Vì luật có confidence cao thì support cũng cao', why: 'Confidence không cho biết support: luật có thể chắc 100% mà chỉ xuất hiện 1 lần.' },
        { id: 'd', text: 'Vì minConf thường được đặt lớn hơn minSupp', why: 'Hai ngưỡng áp cho hai đại lượng khác nhau, không thay nhau được.' }
      ], answer: ['a'],
      explanation: 'Chỉ còn phải kiểm confidence. Slide tr.17 ghi “need to check if supp(…) ≥ minSupp”; tr.33 mới nói đúng: kiểm conf(R) ≥ minConf, còn support đã đạt.', ref: 'Bài 12 tr.17, 33' },

    { id: 'ch12-q16', type: 'single', level: 2, tags: ['do-do-luat'],
      stem: 'Ở cửa hàng đồ uống trẻ em có 1000 giao dịch: Milk 800, Coke 200, cả hai 100. Luật Coke → Milk có confidence 50%. Nhận xét nào đúng?',
      options: [
        { id: 'a', text: 'Người mua Coke ít mua Milk hơn mức chung, vì interest = 0.625 < 1', why: 'Mức chung là 80%, trong nhóm mua Coke chỉ còn 50%: 0.5/0.8 = 0.625.' },
        { id: 'b', text: 'Người mua Coke hay mua Milk hơn mức chung, vì interest = 1.6 > 1', why: 'Đảo tỉ số: interest = conf/P(Y) = 0.5/0.8, không phải 0.8/0.5.' },
        { id: 'c', text: 'Coke và Milk độc lập với nhau, vì confidence đúng bằng 50%', why: 'Độc lập là khi confidence bằng P(Milk) = 80%. Mốc 50% không có ý nghĩa gì riêng.' },
        { id: 'd', text: 'Luật này có giá trị ngang mọi luật khác cùng có confidence 50%', why: 'Phải so với P(Y). Bread → Milk ở siêu thị cũng 50% nhưng P(Milk) chỉ 3%, nên đáng chú ý hơn nhiều.' }
      ], answer: ['a'],
      explanation: 'Confidence bỏ qua độ phổ biến sẵn có của vế phải. Interest (lift) sửa điều đó bằng cách chia cho P(Y): bằng 1 là độc lập, nhỏ hơn 1 là hai bên kỵ nhau.', ref: 'Bài 12 tr.20–21' },

    { id: 'ch12-q17', type: 'table', level: 3, tags: ['do-do-luat'],
      stem: 'Trong 200 đơn hàng có 40 đơn chứa X, 100 đơn chứa Y, 30 đơn chứa cả hai. Tính các độ đo của luật R: X → Y.\n`reliability = conf(R) − P(Y)`; `CF = (conf(R) − P(Y)) / (1 − P(Y))`; `conviction = P(X)·P(¬Y) / P(X ∧ ¬Y)`.',
      corner: 'Độ đo', rows: ['Interest (lift)', 'Conviction', 'Reliability', 'Certainty factor'], cols: ['Giá trị'],
      mode: 'num', tol: 0.01, answer: { '0|0': 1.5, '1|0': 2, '2|0': 0.25, '3|0': 0.5 },
      explanation: `\`\`\`math
conf = 30/40 = 0.75;  P(Y) = 100/200 = 0.5
Interest = 0.75 / 0.5 = 1.5
Conviction = (40/200) · 0.5 / (10/200) = 2
Reliability = 0.75 − 0.5 = 0.25
CF = 0.25 / 0.5 = 0.5
\`\`\`
Cả bốn đều nằm phía “X làm Y dễ xảy ra hơn” (mốc độc lập là 1, 1, 0, 0). Conviction = 2: số đơn có X mà thiếu Y chỉ bằng một nửa so với khi độc lập. Slide tr.21 viết conf(X) trong CF, đúng ra là conf(R).`, ref: 'Bài 12 tr.21' },

    { id: 'ch12-q18', type: 'single', level: 3, tags: ['do-do-luat', 'luat'],
      stem: 'Bốn luật đều đạt minSupp và minConf = 40%. Xếp theo **interest** thì luật nào đứng đầu?',
      lang: 'none',
      code: `Luật        conf    P(vế phải)
R1: A -> B   0.80      0.85
R2: C -> D   0.60      0.30
R3: E -> F   0.42      0.15
R4: G -> H   0.55      0.50`,
      options: [
        { id: 'a', text: 'R3', why: '0.42/0.15 = 2.8, cao nhất.' },
        { id: 'b', text: 'R1', why: 'Confidence cao nhất nhưng interest = 0.94 < 1: có A thì B còn ít gặp hơn mức chung.' },
        { id: 'c', text: 'R2', why: 'Đứng đầu theo reliability (0.30), nhưng interest = 2.0 vẫn thua R3.' },
        { id: 'd', text: 'R4', why: 'Interest = 1.1, gần như độc lập.' }
      ], answer: ['a'],
      explanation: 'Interest = conf/P(Y): R1 0.94, R2 2.0, R3 2.8, R4 1.1. Interest là **tỉ số** nên ưu ái vế phải hiếm; reliability là **hiệu** nên R2 (0.30) lại hơn R3 (0.27). Chọn độ đo khác thì thứ tự có thể khác.', ref: 'Bài 12 tr.20–21' },

    { id: 'ch12-q19', type: 'cloze', level: 2, tags: ['apriori', 'luat'],
      stem: '`data` là danh sách các giỏ, mỗi giỏ là một danh sách tên hàng. Điền code để lấy các luật có support ≥ 1% và confidence ≥ 40% bằng mlxtend.',
      code: `te = {{b1}}
te_ary = te.fit(data).transform(data)
df = pd.DataFrame(te_ary, columns=te.columns_)

f_sets = apriori(df, {{b2}}, use_colnames=True)
rules = association_rules({{b3}}, metric={{b4}}, min_threshold={{b5}})`,
      blanks: [
        { id: 'b1', choices: ['TransactionEncoder()', 'StandardScaler()', 'defaultdict(int)'], answer: 'TransactionEncoder()' },
        { id: 'b2', choices: ['min_support=0.01', 'min_confidence=0.01', 'min_support=0.40'], answer: 'min_support=0.01' },
        { id: 'b3', choices: ['f_sets', 'df', 'data'], answer: 'f_sets' },
        { id: 'b4', choices: ['"confidence"', '"support"', '"lift"'], answer: '"confidence"' },
        { id: 'b5', choices: ['0.40', '0.01', '40'], answer: '0.40' }
      ],
      explanation: 'Hai bước của lý thuyết thành hai hàm: `apriori` tìm tập phổ biến với minSupp [2]; `association_rules` sinh luật từ **tập phổ biến** [3], không từ dữ liệu gốc, với minConf [4]–[5]. `TransactionEncoder` đổi giỏ hàng thành bảng True/False.', ref: 'Bài 12 tr.41' },

    { id: 'ch12-q20', type: 'cloze', level: 3, tags: ['apriori'],
      stem: 'Hoàn thiện ba hàm của bản cài Apriori bằng Python. Mỗi itemset và mỗi giỏ là một `frozenset`. Trong `getUnion`, `length` là cỡ của ứng viên cần tạo; trong `pruning`, `length` là cỡ của các tập trong `prevFreqSet`.',
      code: `def getUnion(itemSet, length):
    return set([{{b1}} for i in itemSet for j in itemSet
                if len(i.union(j)) == {{b2}}])

def pruning(candidateSet, prevFreqSet, length):
    temp = candidateSet.copy()
    for candidate in candidateSet:
        for subset in combinations(candidate, length):
            if frozenset(subset) {{b3}} prevFreqSet:
                temp.remove(candidate)
                break
    return temp

def getAboveMinSup(candidateSet, itemSetList, minSup):
    freq, count = set(), defaultdict(int)
    for candidate in candidateSet:
        for itemSet in itemSetList:
            if {{b4}}:
                count[candidate] += 1
    for item, c in count.items():
        if c / {{b5}} >= minSup:
            freq.add(item)
    return freq`,
      blanks: [
        { id: 'b1', choices: ['i.union(j)', 'i.intersection(j)', 'i.difference(j)'], answer: 'i.union(j)' },
        { id: 'b2', choices: ['length', 'length - 1', 'length + 1'], answer: 'length' },
        { id: 'b3', choices: ['not in', 'in', '=='], answer: 'not in' },
        { id: 'b4', choices: ['candidate.issubset(itemSet)', 'itemSet.issubset(candidate)', 'candidate == itemSet'], answer: 'candidate.issubset(itemSet)' },
        { id: 'b5', choices: ['len(itemSetList)', 'len(candidateSet)', 'len(count)'], answer: 'len(itemSetList)' }
      ],
      explanation: 'Hai tập cỡ k có hợp cỡ k+1 đúng khi chúng khác nhau một mục, nên điều kiện độ dài [2] chính là điều kiện ghép. Chỉ một tập con **không** thuộc tập phổ biến trước [3] là loại, rồi `break`. Giỏ chứa ứng viên là ứng viên ⊆ giỏ [4]. Support chia cho số giỏ [5].', ref: 'Bài 12 tr.44–46' },

    { id: 'ch12-q21', type: 'multi', level: 3, partial: true, tags: ['apriori', 'luat'],
      stem: 'Chạy lại khai phá luật trên **cùng một** dữ liệu nhưng đổi ngưỡng. Những phát biểu nào luôn đúng?',
      options: [
        { id: 'a', text: 'Tăng minSupp, giữ minConf: mọi luật tìm được lần sau đều đã có ở lần trước', why: 'Luật còn lại vẫn thỏa cả hai điều kiện cũ.' },
        { id: 'b', text: 'Giảm minConf, giữ minSupp: Apriori vẫn đếm đúng những ứng viên như trước', why: 'minConf chỉ dùng ở bước sinh luật.' },
        { id: 'c', text: 'Giảm minSupp: số tập phổ biến không giảm', why: 'Tập đã đạt ngưỡng cao thì đạt ngưỡng thấp.' },
        { id: 'd', text: 'Tăng minSupp: confidence của các luật còn lại tăng lên', why: 'Confidence tính từ dữ liệu, không phụ thuộc ngưỡng.' },
        { id: 'e', text: 'Giảm minConf đủ thấp thì tìm được cả các luật có support dưới minSupp', why: 'Các tập đó đã bị loại ở bước 1, không bao giờ tới bước sinh luật.' }
      ], answer: ['a', 'b', 'c'],
      explanation: 'minSupp lọc **tập** ở bước 1, minConf lọc **luật** ở bước 2. Ngưỡng chỉ quyết định giữ hay bỏ, không làm đổi support và confidence.', ref: 'Bài 12 tr.12, 23' },

    { id: 'ch12-q22', type: 'table', level: 2, tags: ['itemset'],
      stem: 'Một itemset phải có mặt trong **ít nhất bao nhiêu giỏ** thì phổ biến? Điều kiện là supp(X) ≥ minSupp.',
      corner: 'Dữ liệu', rows: ['8 giỏ, minSupp = 40%', '10 giỏ, minSupp = 30%', '25 giỏ, minSupp = 10%'], cols: ['Số giỏ tối thiểu'],
      mode: 'num', tol: 0, answer: { '0|0': 4, '1|0': 3, '2|0': 3 },
      explanation: '8 · 0.4 = 3.2 → 4 (3 giỏ mới được 37.5%). 10 · 0.3 = 3 → 3, đúng bằng ngưỡng là đạt. 25 · 0.1 = 2.5 → 3. Quy tắc: nhân rồi làm tròn **lên**.', ref: 'Bài 12 tr.8, 15, 27' },

    { id: 'ch12-q23', type: 'scenario', level: 4, tags: ['apriori', 'itemset'],
      stem: 'Một sinh viên chạy Apriori với ngưỡng số đếm **≥ 3** như dưới đây. Bài giải có **đúng một** bước sai.',
      lang: 'none',
      code: `1  A, B, C, E        4  B, C, D
2  A, B, D           5  A, B, C
3  A, B, C, D        6  C, D, E

Bước 1.  L1 = A, B, C, D.   E bị loại vì chỉ có 2 giỏ.
Bước 2.  Đếm 6 cặp, AD chỉ có 2 giỏ nên  L2 = AB, AC, BC, BD, CD.
Bước 3.  Ghép được ABC, ABD, ACD, BCD.  ABD và ACD chứa AD nên bị tỉa.
Bước 4.  ABC và BCD có mọi cặp con đều phổ biến nên  L3 = ABC, BCD.
Bước 5.  Ghép ABC với BCD được ABCD, chứa AD nên bị tỉa.  Dừng.`,
      parts: [
        { type: 'single', stem: 'Bước nào sai?', options: [
          { id: 'a', text: 'Bước 1: E có mặt trong 2 giỏ nên vẫn phải giữ lại để ghép', why: 'E dưới ngưỡng, mọi tập chứa E đều không phổ biến.' },
          { id: 'b', text: 'Bước 2: CD chỉ có 2 giỏ nên không thuộc L2', why: 'CD có trong giỏ 3, 4, 6: đủ 3.' },
          { id: 'c', text: 'Bước 3: ABD và ACD phải được giữ lại để đếm', why: 'Cả hai chứa AD không phổ biến, tỉa là đúng.' },
          { id: 'd', text: 'Bước 4: ABC và BCD mới là ứng viên, còn phải đếm', why: 'Mọi tập con phổ biến là điều kiện cần, không phải điều kiện đủ.' }
        ], answer: ['d'], explanation: 'Sinh viên suy ngược chiều tính phản đơn điệu, nên bỏ mất lần quét thứ ba.' },
        { type: 'table', stem: 'Sửa bước 4: điền số giỏ chứa mỗi ứng viên và L_{3} đúng (viết liền, ngăn bằng dấu phẩy).', corner: '', rows: ['σ(ABC)', 'σ(BCD)', 'L_{3}'], cols: ['Giá trị'],
          mode: 'num', tol: 0, modes: { '2|0': 'set' }, answer: { '0|0': 3, '1|0': 2, '2|0': 'ABC' }, placeholder: { '2|0': 'vd ABD, ACD' },
          explanation: 'ABC: giỏ 1, 3, 5. BCD: giỏ 3, 4.' }
      ],
      explanation: 'Hậu quả không chỉ là thừa một tập: các luật sinh từ BCD (như BD → C) sẽ được báo cáo dù support dưới ngưỡng, và bước sinh luật không kiểm lại support nên lỗi không bị phát hiện. Dạng “tìm bước sai” do Claude soạn.', ref: 'Bài 12 tr.25–28' },

    { id: 'ch12-q24', type: 'table', level: 3, tags: ['apriori'],
      stem: '**L_{3} = ABC, ABD, ABE, ACD, ADE, BCD, BDE, CDF.** Sinh ứng viên cỡ 4 theo cách của slide: ghép **mọi** cặp tập chỉ khác nhau một mục (không đòi cùng tiền tố), rồi tỉa.\nCách nhập: viết liền các mục theo thứ tự chữ cái, ngăn bằng dấu phẩy.',
      corner: 'C_{4}', rows: ['Sau khi ghép, chưa tỉa', 'Sau khi tỉa'], cols: ['Các tập'],
      mode: 'set', answer: { '0|0': 'ABCD, ABCE, ABDE, ACDE, ACDF, BCDE, BCDF', '1|0': 'ABCD, ABDE' }, placeholder: { '0|0': 'vd ABCD, ABCE', '1|0': 'vd ABCD, ABCE' },
      explanation: `Ứng viên cỡ 4 có **bốn** tập con cỡ 3 phải kiểm:
\`\`\`
ABCD: ABC ABD ACD BCD   đủ
ABDE: ABD ABE ADE BDE   đủ
ABCE: thiếu ACE, BCE
ACDE: thiếu ACE, CDE
BCDE: thiếu BCE, CDE
ACDF: thiếu ACF, ADF
BCDF: thiếu BCF, BDF
\`\`\`
Nhiều sách chỉ ghép hai tập có chung k−1 mục đầu nên danh sách trước khi tỉa ngắn hơn; sau khi tỉa kết quả như nhau. Theo dạng bài 7, chương 6, Tan–Steinbach–Kumar; dữ liệu do Claude soạn.`, ref: 'Bài 12 tr.28' },

    { id: 'ch12-q25', type: 'multi', level: 4, partial: true, tags: ['luat'],
      stem: 'Cho ba mục p, q, r; mọi luật dưới đây đều có vế trái xuất hiện ít nhất một lần. Những khẳng định nào đúng với **mọi** cơ sở dữ liệu?',
      options: [
        { id: 'a', text: 'conf(p → q) ≥ conf(p → {q, r})', why: 'Cùng mẫu số σ(p); tử số σ(pq) ≥ σ(pqr).' },
        { id: 'b', text: 'conf({p, r} → q) ≥ conf(p → {q, r})', why: 'Cùng tử số σ(pqr); mẫu số σ(pr) ≤ σ(p).' },
        { id: 'c', text: 'conf({p, r} → q) ≥ conf(p → q)', why: 'Cả tử và mẫu đều đổi. Nếu r hay đi với p nhưng kỵ q thì confidence giảm.' },
        { id: 'd', text: 'Nếu σ({p, q}) = σ({p, q, r}) thì conf({p, r} → q) ≥ conf(p → q)', why: 'Khi đó tử số bằng nhau, chỉ còn so mẫu số σ(pr) ≤ σ(p).' },
        { id: 'e', text: 'conf(p → q) = conf(q → p), vì hai luật có cùng support', why: 'Tử số giống nhau nhưng mẫu số là σ(p) và σ(q).' }
      ], answer: ['a', 'b', 'd'],
      explanation: 'Cách làm: viết mỗi confidence thành phân số của các σ, rồi xem tử hay mẫu đổi. p → {q, r} luôn có confidence nhỏ nhất trong ba luật p → q, p → {q, r}, {p, r} → q. Thêm điều kiện vào vế trái có thể làm confidence tăng **hoặc** giảm. Theo dạng bài 3, chương 6, Tan–Steinbach–Kumar.', ref: 'Bài 12 tr.10, 18' },

    { id: 'ch12-q26', type: 'single', level: 4, tags: ['luat'],
      stem: 'Một người nói: “A → B và B → C đều có confidence ≥ 60%, vậy A → C cũng phải ≥ 60%.” Cơ sở dữ liệu nào **bác bỏ** được câu này? Mỗi cặp ngoặc nhọn là một giỏ.',
      options: [
        { id: 'a', text: '{A, B}, {B, C}, {B, C}, {B, C}', why: 'A → B: 1/1; B → C: 3/4; A → C: 0/1. Giả thiết đúng, kết luận sai.' },
        { id: 'b', text: '{A, B, C}, {A, B, C}, {B, C}, {A}', why: 'A → B: 2/3; B → C: 3/3; A → C: 2/3 vẫn đạt, nên không bác bỏ được.' },
        { id: 'c', text: '{A}, {A, B}, {B, C}, {B, C}', why: 'A → C = 0 nhưng A → B chỉ 1/2, giả thiết không thỏa nên không phải phản ví dụ.' },
        { id: 'd', text: '{A, B}, {A, B}, {B, C}, {C}', why: 'A → C = 0 nhưng B → C chỉ 1/3, giả thiết không thỏa.' }
      ], answer: ['a'],
      explanation: 'Phản ví dụ phải thỏa **mọi** giả thiết mà kết luận vẫn sai. Ở phương án đúng, phần lớn giỏ có B không có A; các giỏ làm B → C mạnh lại chẳng liên quan tới A. Confidence không bắc cầu. Theo dạng bài 3d, chương 6, Tan–Steinbach–Kumar.', ref: 'Bài 12 tr.10, 12' },

    { id: 'ch12-q27', type: 'scenario', level: 4, tags: ['itemset', 'luat'],
      stem: 'Sau lần quét thứ nhất, ta biết supp({A}) = 0.7 và supp({B}) = 0.6; chưa đếm cặp nào. minSupp = 0.25. Không giả định gì về quan hệ giữa A và B.',
      parts: [
        { type: 'table', stem: 'Tìm giá trị nhỏ nhất và lớn nhất **có thể có**, làm tròn 3 chữ số.', corner: '', rows: ['supp({A, B})', 'conf(A → B)'], cols: ['Nhỏ nhất', 'Lớn nhất'],
          mode: 'num', tol: 0.005, answer: { '0|0': 0.3, '0|1': 0.6, '1|0': 0.429, '1|1': 0.857 },
          explanation: `\`\`\`math
Lớn nhất: min(0.7, 0.6) = 0.6, khi mọi giỏ có B đều có A
Nhỏ nhất: 0.7 + 0.6 − 1 = 0.3, vì hai nhóm giỏ không thể nằm rời nhau
conf(A → B): từ 0.3/0.7 = 0.429 đến 0.6/0.7 = 0.857
\`\`\`
0.42 = 0.7 · 0.6 chỉ đúng khi A, B độc lập.` },
        { type: 'single', stem: 'Trước lần quét thứ hai, có thể kết luận gì về {A, B}? Chọn câu có **cả kết luận và lý do** đúng.', options: [
          { id: 'a', text: 'Chắc chắn phổ biến, vì support nhỏ nhất có thể là 0.3 ≥ 0.25', why: 'Chặn dưới đã vượt ngưỡng. Vẫn phải đếm nếu cần confidence.' },
          { id: 'b', text: 'Chắc chắn phổ biến, vì cả {A} và {B} đều phổ biến', why: 'Kết luận tình cờ đúng, lý do sai: nếu supp là 0.4 và 0.3 thì cặp có thể không xuất hiện lần nào.' },
          { id: 'c', text: 'Chưa biết, vì tính phản đơn điệu chỉ cho chặn trên', why: 'Đúng là phản đơn điệu chỉ cho chặn trên, nhưng đếm phần giao còn cho chặn dưới.' },
          { id: 'd', text: 'Chưa biết, vì phải giả định A và B độc lập mới tính được', why: 'Không cần giả định: chặn dưới 0.3 đúng với mọi dữ liệu.' }
        ], answer: ['a'], explanation: 'Lý do đúng phải dùng được cho mọi cách A và B nằm chung giỏ.' }
      ],
      explanation: 'Chặn trên đến từ tính phản đơn điệu. Chặn dưới supp(A) + supp(B) − 1 là phần **mở rộng ngoài slide**, suy từ việc tổng số giỏ không vượt quá 100%. Câu do Claude soạn.', ref: 'Bài 12 tr.10, 15' },

    { id: 'ch12-q28', type: 'table', level: 3, tags: ['itemset', 'luat'],
      stem: 'Bốn khách có 8 hóa đơn. Tính hai đại lượng theo hai cách định nghĩa “giỏ”: mỗi **hóa đơn** là một giỏ, hoặc gộp mọi hóa đơn của một **khách** thành một giỏ (mục mua nhiều lần tính một). Làm tròn **3 chữ số**.',
      lang: 'none',
      code: `Khách  Hóa đơn 1   Hóa đơn 2
K1     A, B        A, C
K2     A           B
K3     B           C
K4     A, C        A`,
      corner: 'Đại lượng', rows: ['supp({A, B})', 'conf(A → B)'], cols: ['Giỏ = hóa đơn', 'Giỏ = khách'],
      mode: 'num', tol: 0.005, answer: { '0|0': 0.125, '0|1': 0.5, '1|0': 0.2, '1|1': 0.667 },
      explanation: `\`\`\`
Hóa đơn: n = 8, A có 5, AB có 1           -> 1/8 = 0.125;  1/5 = 0.2
Khách:   K1 {A,B,C}  K2 {A,B}  K3 {B,C}  K4 {A,C}
         n = 4, A có 3, AB có 2           -> 2/4 = 0.5;    2/3 = 0.667
\`\`\`
Theo hóa đơn, luật trả lời “hay mua **trong một lần**”; theo khách, “cùng một người có mua cả hai”. Muốn xếp hàng cạnh nhau thì dùng cách đầu, muốn gửi gợi ý sau mua thì dùng cách sau. Theo dạng bài 2, chương 6, Tan–Steinbach–Kumar.`, ref: 'Bài 12 tr.7–10' },

    { id: 'ch12-q29', type: 'scenario', level: 4, tags: ['do-do-luat', 'luat'],
      stem: 'Một ứng dụng giao đồ ăn có 1000 đơn: 200 đơn có **X** (trà sữa), 800 đơn có **Y** (đồ ăn vặt), 140 đơn có cả hai. Nhóm marketing đề xuất: “X → Y có confidence 70%, vượt minConf 60%, nên hiện quảng cáo trà sữa để **tăng tỉ lệ** khách mua đồ ăn vặt.” Ký hiệu ¬Y là đơn không có Y.',
      parts: [
        { type: 'table', stem: 'Tính các độ đo, làm tròn 3 chữ số.', corner: '', rows: ['interest(X → Y)', 'conviction(X → Y)', 'conf(X → ¬Y)', 'interest(X → ¬Y)'], cols: ['Giá trị'],
          mode: 'num', tol: 0.005, answer: { '0|0': 0.875, '1|0': 0.667, '2|0': 0.3, '3|0': 1.5 },
          explanation: `\`\`\`math
interest(X → Y) = 0.7 / 0.8 = 0.875
conviction(X → Y) = 0.2 · 0.2 / 0.06 = 0.667
conf(X → ¬Y) = 60/200 = 0.3
interest(X → ¬Y) = 0.3 / 0.2 = 1.5
\`\`\`` },
        { type: 'single', stem: 'Nhận xét nào về đề xuất là hợp lý nhất?', options: [
          { id: 'a', text: 'Không có cơ sở: đơn có trà sữa mua đồ ăn vặt ít hơn mức chung 80%', why: 'Interest < 1 và conviction < 1 cùng cho thấy X đi với việc **thiếu** Y nhiều hơn.' },
          { id: 'b', text: 'Có cơ sở: confidence 70% vượt minConf nên X làm tăng khả năng mua Y', why: 'Vượt ngưỡng chỉ nói 70% là cao, không nói là cao hơn mức chung.' },
          { id: 'c', text: 'Có cơ sở: conf(X → ¬Y) chỉ 30%, nhỏ hơn conf(X → Y)', why: '30% là cao so với mức chung 20% của ¬Y. So hai confidence với nhau thay vì so với mốc là sai.' },
          { id: 'd', text: 'Không có cơ sở: support 14% quá thấp để kết luận bất cứ điều gì', why: '140 đơn là không ít, và đề không nói minSupp. Vấn đề nằm ở mốc so sánh.' }
        ], answer: ['a'], explanation: 'Phải so 70% với 80%, không phải với 60%.' }
      ],
      explanation: 'X → Y vượt minConf mà interest < 1 thì luật ngược X → ¬Y lại có interest > 1. Thêm nữa, luật kết hợp chỉ mô tả việc xuất hiện cùng nhau; muốn biết quảng cáo có tác dụng không thì phải thử nghiệm. Câu do Claude soạn.', ref: 'Bài 12 tr.20–21' },

    { id: 'ch12-q30', type: 'single', level: 4, tags: ['luat', 'do-do-luat'],
      stem: 'Dùng apyori rồi in bảng bằng đoạn code dưới (giống slide tr.39), ta được một dòng kết quả. Biết supp({Trà}) = 0.10 và supp({Đường}) = 0.40. Kết luận nào đúng?\nTrong apyori, `rule[0]` là một `frozenset` các mục; `rule[2][0]` là một luật cụ thể có `items_base` (vế trái), `items_add` (vế phải), `confidence`, `lift`.',
      code: `{'From': list(rule[0])[0], 'To': list(rule[0])[1],
 'Support': rule[1],
 'Confidence': rule[2][0][2], 'Interest': rule[2][0][3]}

#   From    To    Support  Confidence  Interest
# 0 Đường   Trà      0.05        0.50      1.25`,
      options: [
        { id: 'a', text: '0.50 là confidence của Trà → Đường; hai cột From, To phải lấy từ `items_base`, `items_add`', why: '0.05/0.10 = 0.5, còn Đường → Trà chỉ có 0.05/0.40 = 0.125. frozenset không có thứ tự nên không cho biết vế nào.' },
        { id: 'b', text: '0.50 là confidence của Đường → Trà, bảng đúng; code không cần sửa', why: 'Đường → Trà có confidence 0.05/0.40 = 0.125.' },
        { id: 'c', text: 'Cả Confidence và Interest đều sai chiều; phải đổi chỗ hai cột From, To rồi tính lại cả hai số', why: 'Interest đối xứng: 0.05/(0.1·0.4) = 1.25 theo chiều nào cũng vậy. Hai số đều đúng, chỉ nhãn sai.' },
        { id: 'd', text: 'Không xác định được chiều của luật nếu không có dữ liệu gốc', why: 'Có đủ support để thử cả hai chiều: chỉ Trà → Đường khớp 0.50.' }
      ], answer: ['a'],
      explanation: 'Cách kiểm: lấy Support chia cho support của từng mục xem chiều nào khớp. Bảng ở slide tr.39 bị đúng lỗi này: dòng “whole milk → beef, 0.405” có support 0.021251, mà supp(whole milk) = 0.255516 (tr.42) nên confidence chiều đó chỉ là 0.083; 0.405 là của beef → whole milk. Câu do Claude soạn.', ref: 'Bài 12 tr.38–39, 42' },

    { id: 'ch12-q31', type: 'table', level: 4, tags: ['do-do-luat', 'luat'],
      stem: 'Một cơ sở dữ liệu có luật X → Y với 0 < conf < 1. Ta thêm vào 5 giỏ **không chứa mục nào của X và Y**. Mỗi đại lượng của luật thay đổi thế nào?\nMã trả lời: `T` = tăng, `G` = giảm, `K` = không đổi.',
      corner: 'Đại lượng', rows: ['Support', 'Confidence', 'Interest', 'Reliability', 'Conviction'], cols: ['Thay đổi'],
      mode: 'text', answer: { '0|0': 'G', '1|0': 'K', '2|0': 'T', '3|0': 'T', '4|0': 'T' },
      explanation: `σ(X), σ(Y), σ(XY) giữ nguyên, chỉ n tăng.
\`\`\`math
Support = σ(XY)/n: giảm
Confidence = σ(XY)/σ(X): không chứa n, giữ nguyên
P(Y) = σ(Y)/n giảm, nên:
  Interest = conf/P(Y): tăng
  Reliability = conf − P(Y): tăng
  Conviction = (1 − P(Y))/(1 − conf): tăng
\`\`\`
Hệ quả: thêm các giỏ không liên quan có thể đẩy interest từ dưới 1 lên trên 1. Khi so interest giữa hai cửa hàng, cần chú ý cách mỗi bên chọn giỏ để đưa vào dữ liệu. Câu do Claude soạn.`, ref: 'Bài 12 tr.10, 21' },

    { id: 'ch12-q32', type: 'single', level: 4, tags: ['apriori', 'luat'],
      stem: 'Một nhà thuốc có 5000 hóa đơn, chạy Apriori với minSupp = 1%, minConf = 50%. Dược sĩ biết có 15 hóa đơn chứa thuốc hiếm A, trong đó 12 hóa đơn mua kèm dụng cụ B, nhưng luật A → B không có trong kết quả. Thay đổi nào làm luật này **xuất hiện**?',
      options: [
        { id: 'a', text: 'Giảm minSupp còn 0.2%, chấp nhận số ứng viên tăng', why: '0.2% là 10 hóa đơn; A có 15, {A, B} có 12, đều đạt. Confidence 80% đã đạt sẵn.' },
        { id: 'b', text: 'Giảm minConf còn 30%, giữ minSupp để chạy nhanh', why: 'Luật đã có confidence 80%. Nó mất vì {A} bị loại ngay ở L₁.' },
        { id: 'c', text: 'Giảm minSupp còn 0.5%, để số ứng viên không tăng quá nhiều', why: '0.5% là 25 hóa đơn, vẫn lớn hơn 15 và 12.' },
        { id: 'd', text: 'Giữ hai ngưỡng, xếp lại kết quả theo interest', why: 'Xếp lại chỉ đổi thứ tự các luật đã tìm được; luật này không nằm trong đó.' }
      ], answer: ['a'],
      explanation: 'Bước 1: tìm ngưỡng nào đang chặn. conf = 12/15 = 80% đạt; supp = 12/5000 = 0.24% không đạt. Bước 2: hạ minSupp xuống không quá 0.24%. Cái giá: nhiều mục và cặp hiếm khác cũng thành phổ biến, chạy chậm hơn và sinh nhiều luật dựa trên rất ít hóa đơn. Theo ý bài 1d, chương 6, Tan–Steinbach–Kumar (luật hiếm mà chắc thường đáng chú ý).', ref: 'Bài 12 tr.12, 23–24' },

    { id: 'ch12-tl1', type: 'scenario', essay: true, level: 3, tags: ['apriori', 'luat', 'do-do-luat'],
      stem: '**Tự luận.** Khai phá luật kết hợp trên 6 giỏ dưới đây với ngưỡng số đếm **≥ 2** và minConf = **70%**. Làm trọn bài ra giấy, ghi số đếm của từng tập, rồi nhập các điểm kiểm tra.\nTập viết liền theo thứ tự chữ cái, ngăn bằng dấu phẩy.',
      lang: 'none',
      code: `1  A, B, E
2  A, C, D, E
3  B, C, D
4  B, D, E
5  A, D, E
6  A, D, E`,
      parts: [
        { type: 'table', stem: 'Cả 5 mục đều phổ biến. C_{3} là ứng viên **sau khi tỉa**, trước khi đếm.', corner: '', rows: ['L_{2}', 'C_{3}', 'L_{3}'], cols: ['Các tập'],
          mode: 'set', answer: { '0|0': 'AD, AE, BD, BE, CD, DE', '1|0': 'ADE, BDE', '2|0': 'ADE' }, placeholder: { '0|0': 'vd AB, AC', '1|0': 'vd ABC, ABD', '2|0': 'vd ABC' },
          explanation: `\`\`\`
1 mục:  A 4   B 3   C 2   D 5   E 5
2 mục:  AB 1  AC 1  AD 3  AE 4  BC 1
        BD 2  BE 2  CD 2  CE 1  DE 4
Ghép:   ABD, ABE, ACD, ADE, BCD, BDE, CDE
Tỉa:    còn ADE (AD AE DE) và BDE (BD BE DE)
Đếm:    ADE 3   BDE 1
\`\`\`` },
        { type: 'table', stem: 'Tính confidence của mọi luật sinh từ tập phổ biến {A, D, E} (3 chữ số).', corner: 'Luật', rows: ['AD → E', 'AE → D', 'DE → A', 'A → DE', 'D → AE', 'E → AD'], cols: ['Confidence'],
          mode: 'num', tol: 0.005, answer: { '0|0': 1, '1|0': 0.75, '2|0': 0.75, '3|0': 0.75, '4|0': 0.6, '5|0': 0.6 },
          explanation: 'σ(ADE) = 3 chia lần lượt cho 3, 4, 4, 4, 5, 5. Bốn luật đầu đạt 70%.' },
        { type: 'table', stem: 'Tính interest của bốn luật đạt minConf (3 chữ số).', corner: 'Luật', rows: ['AD → E', 'AE → D', 'DE → A', 'A → DE'], cols: ['Interest'],
          mode: 'num', tol: 0.005, answer: { '0|0': 1.2, '1|0': 0.9, '2|0': 1.125, '3|0': 1.125 },
          explanation: `\`\`\`math
AD → E: 1 / (5/6) = 1.2
AE → D: 0.75 / (5/6) = 0.9
DE → A: 0.75 / (4/6) = 1.125
A → DE: 0.75 / (4/6) = 1.125
\`\`\`` },
        { type: 'single', stem: 'Trong bốn luật đạt minConf, luật nào nên bỏ và vì sao?', options: [
          { id: 'a', text: 'AE → D, vì D có sẵn trong 83% số giỏ, nhiều hơn 75%', why: 'Interest 0.9 < 1: biết giỏ có A và E không làm tăng khả năng có D.' },
          { id: 'b', text: 'A → DE, vì vế phải có hai mục nên khó dùng', why: 'Vế phải nhiều mục không làm luật kém đi; interest 1.125 > 1.' },
          { id: 'c', text: 'DE → A, vì A ít phổ biến hơn D và E', why: 'Vế phải hiếm hơn làm interest cao hơn, không phải lý do bỏ.' },
          { id: 'd', text: 'Không luật nào, vì cả bốn đều vượt minConf', why: 'Vượt minConf chưa đủ: phải so với P(vế phải).' }
        ], answer: ['a'], explanation: 'Ba luật cùng có confidence 75% nhưng interest khác nhau vì vế phải khác nhau.' }
      ],
      explanation: `**Kết quả:** tập phổ biến gồm A, B, C, D, E; AD, AE, BD, BE, CD, DE; ADE. Bài chỉ hỏi luật từ ADE; làm đầy đủ thì còn sinh luật từ sáu cặp phổ biến.

**Thang điểm gợi ý (10):** L_{1}, L_{2} kèm số đếm 3; C_{3} có giải thích tỉa 2; L_{3} 1; sáu luật và chọn luật đạt 2; interest và nhận xét 2. Ghép theo tiền tố chung hoặc ghi support dạng tỉ lệ đều được.

**Hay sai:** quên tỉa nên C_{3} có bảy tập; ghi BDE vào L_{3} mà không đếm.`, ref: 'Bài 12 tr.21, 26–34' },

    { id: 'ch12-tl2', type: 'scenario', essay: true, level: 3, tags: ['luat'],
      stem: '**Tự luận (nâng cao).** Sinh luật từ tập phổ biến I = {A, B, C, D} với **minConf = 60%**, dùng số đếm cho sẵn từ Apriori (50 giỏ). Đi theo tầng: tầng 1 có vế trái 3 mục, tầng 2 có 2 mục, tầng 3 có 1 mục. Ở mỗi tầng, **bỏ qua không tính** những luật chắc chắn hỏng do một luật ở tầng trên đã hỏng.',
      lang: 'none',
      code: `A 30   AB 20   ABC 15   ABCD 12
B 32   AC 18   ABD 16
C 30   AD 24   ACD 14
D 36   BC 27   BCD 24
       BD 28
       CD 26`,
      parts: [
        { type: 'table', stem: 'Tầng 1: confidence, làm tròn 3 chữ số.', corner: 'Luật', rows: ['ABC → D', 'ABD → C', 'ACD → B', 'BCD → A'], cols: ['Confidence'],
          mode: 'num', tol: 0.005, answer: { '0|0': 0.8, '1|0': 0.75, '2|0': 0.857, '3|0': 0.5 },
          explanation: '12/15, 12/16, 12/14, 12/24. BCD → A không đạt.' },
        { type: 'table', stem: 'Tầng 2: những vế trái 2 mục nào còn phải tính, và những vế trái nào cho luật **đạt**? (viết liền, ngăn bằng dấu phẩy)', corner: '', rows: ['Còn phải tính', 'Đạt 60%'], cols: ['Vế trái'],
          mode: 'set', answer: { '0|0': 'AB, AC, AD', '1|0': 'AB, AC' }, placeholder: { '0|0': 'vd BC, BD', '1|0': 'vd BC, BD' },
          explanation: 'BC, BD, CD là tập con của BCD nên bị tỉa. AB → CD: 12/20 = 0.6, **đúng bằng** ngưỡng nên đạt. AC → BD: 12/18 = 0.667 đạt. AD → BC: 12/24 = 0.5 hỏng.' },
        { type: 'table', stem: 'Tổng kết.', corner: '', rows: ['Số luật phải tính ở tầng 3', 'Tổng số luật phải tính confidence', 'Tổng số luật đạt'], cols: ['Số luật'],
          mode: 'num', tol: 0, answer: { '0|0': 0, '1|0': 7, '2|0': 5 },
          explanation: 'B, C, D bị tỉa do BCD → A; A bị tỉa do AD → BC (A ⊂ AD). Tính 4 + 3 = 7 trong 14 luật. Đạt: ba luật tầng 1 và hai luật tầng 2.' }
      ],
      explanation: `**Luật đạt:** ABC → D (0.8), ABD → C (0.75), ACD → B (0.857), AB → CD (0.6), AC → BD (0.667).

Vì sao tỉa được: các luật cùng sinh từ I có tử số chung σ(I) = 12; vế trái nhỏ đi thì σ(vế trái) không giảm nên confidence không tăng.

**Thang điểm gợi ý (10):** tầng 1 3; chọn đúng luật còn phải xét ở tầng 2 3; confidence tầng 2 và xử lý đúng ngưỡng 2; tầng 3 và tổng kết 2. Tính đủ 14 luật vẫn được điểm nếu chỉ ra luật nào bỏ qua được.

**Hay sai:** loại AB → CD vì bằng ngưỡng; vẫn tính A → BCD vì chỉ nhìn BCD → A mà quên AD → BC. Tham khảo dạng bài sinh luật của Linköping 732A75; dữ liệu do Claude soạn.`, ref: 'Bài 12 tr.18–19, 33–34' },

    { id: 'ch12-tl3', type: 'scenario', essay: true, level: 4, tags: ['do-do-luat', 'luat'],
      stem: '**Tự luận (nâng cao).** Cửa hàng khảo sát 500 giỏ và muốn chọn **một** luật X → Y để đặt Y cạnh X, với mong muốn khách mua X **dễ mua Y hơn mức bình thường**. Ngưỡng: minSupp = 4%, minConf = 60%. Hãy đánh giá ba luật và viết khuyến nghị ngắn.',
      lang: 'none',
      code: `Luật              σ(X)   σ(Y)   σ(X và Y)
R1: Trà -> Bánh    100    300       66
R2: Nến -> Hoa      40     50       24
R3: Sữa -> Kẹo     200    350      130`,
      parts: [
        { type: 'table', stem: 'Tính ba độ đo của mỗi luật, làm tròn 3 chữ số.', corner: 'Luật', rows: ['R1: Trà → Bánh', 'R2: Nến → Hoa', 'R3: Sữa → Kẹo'], cols: ['Support', 'Confidence', 'Interest'],
          mode: 'num', tol: 0.002, answer: { '0|0': 0.132, '0|1': 0.66, '0|2': 1.1, '1|0': 0.048, '1|1': 0.6, '1|2': 6, '2|0': 0.26, '2|1': 0.65, '2|2': 0.929 },
          explanation: 'Interest = confidence / P(Y), với P(Bánh) = 0.6, P(Hoa) = 0.1, P(Kẹo) = 0.7. Cả ba luật đều đạt hai ngưỡng (R2 có confidence đúng bằng 60%).' },
        { type: 'table', stem: 'Xét riêng R2.', corner: '', rows: ['Số giỏ có cả Nến và Hoa nếu hai mục độc lập', 'Conviction của R2'], cols: ['Giá trị'],
          mode: 'num', tol: 0.01, answer: { '0|0': 4, '1|0': 2.25 },
          explanation: '500 · (40/500) · (50/500) = 4 giỏ, thực tế 24 giỏ, gấp 6 lần: đó chính là interest. Conviction = (1 − 0.1)/(1 − 0.6) = 2.25.' },
        { type: 'single', stem: 'Khuyến nghị nào phù hợp với mục tiêu của cửa hàng?', options: [
          { id: 'a', text: 'R2: khách mua Nến mua Hoa gấp 6 lần mức chung, dù số giỏ còn ít', why: 'Interest lớn hơn hẳn, đạt cả hai ngưỡng. Nên nêu rõ hạn chế là chỉ có 24 giỏ.' },
          { id: 'b', text: 'R1: confidence cao nhất nên khách mua Trà chắc mua Bánh nhất', why: '60% số giỏ vốn đã có Bánh; mua Trà chỉ nâng lên 66%.' },
          { id: 'c', text: 'R3: support cao nhất nên ảnh hưởng tới nhiều khách nhất', why: 'Interest < 1: khách mua Sữa mua Kẹo ít hơn mức chung (65% so với 70%).' },
          { id: 'd', text: 'R3: confidence 65% cao hơn R2 và support gấp hơn 5 lần', why: 'Hơn ở cả support lẫn confidence nhưng thua mốc 70%, trái với mục tiêu đề ra.' }
        ], answer: ['a'], explanation: 'Mục tiêu nói “dễ mua hơn mức bình thường”, nên tiêu chí là so với P(Y).' }
      ],
      explanation: `**Khuyến nghị mẫu:** chọn R2. Luật đạt hai ngưỡng; interest 6, conviction 2.25 cho thấy Nến và Hoa đi cùng nhau nhiều hơn hẳn mức ngẫu nhiên. R1 gần như độc lập (1.1). R3 bị loại vì interest < 1. Hạn chế: R2 chỉ dựa trên 24 giỏ, nên theo dõi thêm; luật cũng không chứng minh rằng đặt cạnh nhau sẽ làm tăng doanh số.

**Thang điểm gợi ý (10):** kiểm hai ngưỡng 2; confidence và interest 3; so với trường hợp độc lập và conviction 2; quyết định kèm lý do và hạn chế 3. Dùng reliability hay CF thay interest cũng được: thứ tự vẫn là R2, R1, R3.

**Hay sai:** chọn theo confidence (R1) hoặc support (R3). Bài do Claude soạn.`, ref: 'Bài 12 tr.12, 20–21' }
  ]
});
