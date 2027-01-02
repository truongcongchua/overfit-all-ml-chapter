/* Kiểm đề cũ:  node web/tools/check-exams.js
   1) file sinh ra khớp với quiz-json; 2) tính lại đáp án các câu tính toán từ số liệu trong đề. */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
global.window = global;
const load = f => vm.runInThisContext(fs.readFileSync(path.join(root, f), 'utf8'), { filename: f });
load('data/_registry.js');
fs.readdirSync(path.join(root, 'data/exams')).sort().forEach(f => load('data/exams/' + f));
let n = 0; const errs = [];
const ok = (c, m) => { n++; if (!c) errs.push(m); };
const Q = id => DATA.byId(id);
const right = q => q.options.filter(o => q.answer.includes(o.id)).map(o => o.text).join(' | ');
const near = (a, b, t) => Math.abs(a - b) <= (t || 1e-9);

/* 1. Đủ câu, đúng đáp án so với nguồn; mọi đề đều được nạp trong index.html */
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8'), SRC = path.join(root, '../quiz-json');
fs.readdirSync(SRC).filter(f => f.endsWith('.json')).forEach(f => {
  const s = JSON.parse(fs.readFileSync(path.join(SRC, f), 'utf8')), ex = DATA.exams[s.id];
  ok(ex && ex.questions.length === s.total_questions && s.questions.length === s.total_questions, f + ': thiếu câu');
  ok(html.includes('data/exams/' + f.replace('.json', '.js') + '"'), f + ': chưa nạp trong index.html');
  s.questions.forEach(x => { const q = Q(x.id); ok(q && JSON.stringify(q.answer) === JSON.stringify(x.answer), x.id + ': đáp án khác nguồn'); });
});

/* 2a. kNN, khoảng cách Euclid, điểm hỏi (1, 1) */
const P = [[-1, 1, 2], [0, 1, 1], [0, 2, 2], [1, -1, 2], [1, 0, 1], [1, 2, 1], [2, 2, 2], [2, 3, 1]];
const D = P.map(([x, y, c]) => ({ d: Math.hypot(x - 1, y - 1), c })).sort((a, b) => a.d - b.d);
const knn = k => { ok(D[k - 1].d < D[k].d, 'kNN hòa ở biên k=' + k); const one = D.slice(0, k).filter(p => p.c === 1).length; return one * 2 > k ? '1' : '2'; };
[['e03-q17', 7], ['e08-q31', 7], ['e09-q020', 7], ['e06-q21', 7], ['e09-q103', 7], ['e09-q017', 3]].forEach(([id, k]) => {
  ok(new RegExp('\\b' + k + ' (láng giềng|nearest)').test(Q(id).stem), id + ': k trong đề khác ' + k);
  ok(right(Q(id)).replace(/[{}_c]/g, '') === knn(k), id + ': nhãn kNN');
});

/* 2b. K-means */
let C = [[0, 2], [0, 1]]; const pts = [[0, 2], [0, 1], [1, 0]];
for (let i = 0; i < 20; i++) {
  const g = [[], []]; pts.forEach(p => g[Math.hypot(p[0] - C[0][0], p[1] - C[0][1]) <= Math.hypot(p[0] - C[1][0], p[1] - C[1][1]) ? 0 : 1].push(p));
  C = g.map(a => [0, 1].map(j => a.reduce((s, p) => s + p[j], 0) / a.length));
}
ok(C.flat().join() === '0,2,0.5,0.5', 'K-means: tâm hội tụ ' + C);
['e03-q01', 'e08-q24', 'e09-q059', 'e06-q34', 'e09-q116'].forEach(id => ok(/^A (và trung điểm|and the midpoint of) (của )?BC\.?$/.test(right(Q(id))), id + ': ' + right(Q(id))));
const mean = a => '(' + [0, 1].map(j => a.reduce((s, p) => s + p[j], 0) / a.length).join() + ')';
const cen = 'C1:' + mean([[0, 6], [6, 0]]) + ',C2:' + mean([[2, 2], [4, 4], [6, 6]]) + ',C3:' + mean([[5, 5], [7, 7]]);
['e06-q35', 'e09-q117'].forEach(id => ok(right(Q(id)).replace(/\s/g, '') === cen, id + ': tâm ' + cen));

/* 2c. ID3: dữ liệu đọc thẳng từ đề */
const H = a => { const m = {}; a.forEach(x => m[x] = (m[x] || 0) + 1); return -Object.values(m).reduce((s, v) => s + v / a.length * Math.log2(v / a.length), 0); };
['e01-q06', 'e07-q14', 'e09-q049'].forEach(id => {
  const rows = [...Q(id).stem.matchAll(/(Young|Medium|Old)\s*\|\s*(Low|High)\s*\|\s*(Yes|No)/g)].map(m => m.slice(1));
  ok(rows.length === 10, id + ': số mẫu ' + rows.length);
  const gain = j => H(rows.map(r => r[2])) - [...new Set(rows.map(r => r[j]))].reduce((s, v) => { const t = rows.filter(r => r[j] === v).map(r => r[2]); return s + t.length / 10 * H(t); }, 0);
  ok(near(gain(0), 0.171, 5e-4) && near(gain(1), 0.610, 5e-4), id + ': gain ' + gain(0) + ', ' + gain(1));
  ok(right(Q(id)).startsWith('Income'), id + ': gốc phải là Income');
});

/* 2d. Ma trận nhầm lẫn */
const [TP, FN, FP, TN] = [6954, 46, 412, 2588], p1 = TP / (TP + FP), p0 = TN / (TN + FN), r1 = TP / (TP + FN), r0 = TN / (TN + FP);
[(TP + TN) / 10000, p1, p0, (p1 + p0) / 2, r1, r0, (r1 + r0) / 2].forEach((v, i) => ok(near(Q('e01-q10').answer[i + '|0'], v, 1e-4), 'e01-q10 hàng ' + i + ': ' + v));
['e07-q29', 'e09-q044'].forEach(id => ok(right(Q(id)) === '(6954 + 2588)/10000', id));

/* 2e. Apriori: tập cỡ 3 có tập con cỡ 2 dưới ngưỡng 6 */
const S2 = { '1,2': 6, '1,3': 7, '1,4': 4, '2,3': 6, '2,4': 9, '3,4': 6 };
const bad = ['1,2,3', '1,2,4', '1,3,4', '2,3,4'].filter(t => { const [a, b, c] = t.split(','); return [a + ',' + b, a + ',' + c, b + ',' + c].some(k => S2[k] < 6); });
['e03-q32', 'e08-q37', 'e09-q076', 'e05-q03'].forEach(id => {
  const inBad = o => bad.includes((o.text.match(/\d/g) || []).join());
  const hit = Q(id).options.filter(o => /^\{/.test(o.text) && inBad(o));
  ok(hit.length === 1 && Q(id).answer.join() === hit[0].id, id + ': tập không phổ biến');
});

/* 2f. Khoảng cách Euclid, số tham số mạng 2–20–10, Ridge không suy biến */
['e04-q08', 'e06-q19', 'e09-q101'].forEach(id => ok(Number(right(Q(id))) === Math.hypot(3, 4), id + ': ' + right(Q(id))));
const par = (2 + 1) * 20 + (20 + 1) * 10;
ok(par === 270 && right(Q('e09-q125')).includes('270') && !right(Q('e09-q125')).includes('240'), 'e09-q125: ' + par + ' tham số');
[1e6 + 1, 1e9].forEach(l => {                          // phạt cả w0: A = XᵀX + λI xác định dương nên nghiệm duy nhất
  const X = [[1, 1, 2], [1, 2, 4]], A = [0, 1, 2].map(i => [0, 1, 2].map(j => X[0][i] * X[0][j] + X[1][i] * X[1][j] + (i === j ? l : 0)));
  const det = A[0][0] * (A[1][1] * A[2][2] - A[1][2] * A[2][1]) - A[0][1] * (A[1][0] * A[2][2] - A[1][2] * A[2][0]) + A[0][2] * (A[1][0] * A[2][1] - A[1][1] * A[2][0]);
  ok(det > 0, 'e05-q16: định thức');
});
ok(right(Q('e05-q16')) === 'Ridge có nghiệm duy nhất', 'e05-q16');

/* 3. Câu lặp giữa các đề phải cùng dạng chấm và cùng đáp án: MLE và "giảm C" từng lệch nhau */
['e03-q24', 'e08-q22', 'e09-q057', 'e06-q22', 'e09-q104', 'e01-q26'].forEach(id => ok(Q(id).answer.length === 1 && /^(học một mô hình từ|learn a model from)/i.test(right(Q(id))), id + ': MLE'));
['e01-q12', 'e03-q36', 'e07-q32', 'e08-q30', 'e09-q078', 'e09-q135'].forEach(id => ok(Q(id).type === 'multi' && Q(id).answer.length === 2 && /giảm khả năng overfitting/i.test(right(Q(id))) && /ít nhạy cảm/.test(right(Q(id))), id + ': giảm C'));

if (errs.length) { console.error('LỖI (' + errs.length + '):\n- ' + errs.join('\n- ')); process.exit(1); }
console.log('ALL CHECKS PASSED. (' + n + ' phép kiểm)');
