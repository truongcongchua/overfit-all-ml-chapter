/* Kiểm đáp án Bài 4:  node web/tools/check-ch04.js
   Đề và đáp án đọc từ web/data/ch04.js (bảng trong trường code được phân tích lại), không chép tay. */
'use strict';
const ml = require('./ml.js');
const { ok, near, cell, done } = ml.checker();
const Q = ml.lesson('ch04'), q = n => Q['ch04-' + n];
const r4 = x => +x.toFixed(4), uniq = a => [...new Set(a)];

/* ---------- công cụ ---------- */
/* Bảng chữ ngăn bằng khoảng trắng -> mảng đối tượng, khóa là tên cột. */
const table = code => { const [h, ...rs] = code.trim().split('\n').map(l => l.trim().split(/\s+/)); return rs.map(r => { ok(r.length === h.length, 'dòng lệch cột: ' + r); return Object.fromEntries(h.map((k, i) => [k, r[i]])); }); };
/* Entropy viết riêng, không dùng ml.entropy, để có đường kiểm thứ hai. */
const H = (...c) => { const n = c.reduce((a, b) => a + b, 0); let s = 0; c.forEach(x => { if (x) s += x / n * Math.log(n / x) / Math.LN2; }); return s; };
const counts = (rows, a, y) => { const ys = uniq(rows.map(r => r[y])); return uniq(rows.map(r => r[a])).map(v => ys.map(c => rows.filter(r => r[a] === v && r[y] === c).length)); };
/* Từ số đếm từng nhánh: gain đúng, gain làm tròn trung gian, và các hiểu sai S1–S4. */
function gains(parts) {
  const tot = parts[0].map((_, i) => ml.sum(parts.map(p => p[i]))), n = ml.sum(tot), h = H(...tot), w = parts.map(p => ml.sum(p) / n), e = parts.map(p => H(...p));
  const g = h - ml.dot(w, e);
  return { g, rem: h - g, round: r4(h) - ml.sum(w.map((x, i) => r4(x * r4(e[i])))), round2: r4(h) - ml.sum(w.map((x, i) => r4(x) * r4(e[i]))),
    wrong: { 'S1 trung bình cộng': h - ml.mean(e), 'S2 cộng thẳng': h - ml.sum(e), 'S3 ln': g * Math.LN2, 'S4 entropy còn lại': h - g } };
}
/* Bỏ hiểu sai cho đúng kết quả đúng một cách tình cờ; nơi gọi phải nêu rõ tên được phép bỏ. */
function gainCell(qq, k, parts, skip = []) {
  const x = gains(parts), wrong = Object.fromEntries(Object.entries(x.wrong).filter(([n]) => !skip.some(s => n.startsWith(s))));
  near(ml.entropy(parts[0].map((_, i) => ml.sum(parts.map(p => p[i])))) - x.rem, x.g, 1e-9, 'hai cách tính entropy');
  cell(qq, k, [x.g, x.round, x.round2, +x.g.toFixed(3)], wrong); return x.g;
}
const majority = (rows, y) => { const c = Object.entries(ml.count(rows.map(r => r[y]))).sort((a, b) => b[1] - a[1]); return c.length > 1 && c[0][1] === c[1][1] ? 'HÒA' : c[0][0]; };
/* ID3 đúng theo mã giả tr.12. ties gom các nút có hai thuộc tính cùng gain lớn nhất. */
function id3(rows, attrs, y, dom, ties = []) {
  if (uniq(rows.map(r => r[y])).length === 1) return rows[0][y];
  if (!attrs.length) return majority(rows, y);
  const g = attrs.map(a => ml.gain(rows, a, y)), m = Math.max(...g), A = attrs[g.findIndex(x => x > m - 1e-12)];
  if (g.filter(x => x > m - 1e-9).length > 1) ties.push(attrs.join());
  return { A, kids: Object.fromEntries(dom[A].map(v => { const s = rows.filter(r => r[A] === v); return [v, s.length ? id3(s, attrs.filter(a => a !== A), y, dom, ties) : majority(rows, y)]; })) };
}
const predict = (t, x) => typeof t === 'string' ? t : predict(t.kids[x[t.A]], x);
const nodes = t => typeof t === 'string' ? 0 : 1 + ml.sum(Object.values(t.kids).map(nodes));
const domain = (rows, attrs) => Object.fromEntries(attrs.map(a => [a, uniq(rows.map(r => r[a]))]));
const opt = (qq, id) => qq.options.find(o => o.id === id).text;
const combos = d => Object.entries(d).reduce((l, [k, vs]) => l.flatMap(x => vs.map(v => ({ ...x, [k]: v }))), [{}]);

/* ---------- số liệu trong thẻ kiến thức, và ID3 trên ví dụ của slide ---------- */
[[[1, 3], .8113], [[1, 2], .9183], [[2, 3], .971], [[9, 5], .9403]].forEach(([c, v]) => near(H(...c), v, 5e-5, 'thẻ entropy ' + c));
{
  const T = table(`O T H W P
Sunny Hot High Weak No
Sunny Hot High Strong No
Overcast Hot High Weak Yes
Rain Mild High Weak Yes
Rain Cool Normal Weak Yes
Rain Cool Normal Strong No
Overcast Cool Normal Strong Yes
Sunny Mild High Weak No
Sunny Cool Normal Weak Yes
Rain Mild Normal Weak Yes
Sunny Mild Normal Strong Yes
Overcast Mild High Strong Yes
Overcast Hot Normal Weak Yes
Rain Mild High Strong No`), at = ['O', 'T', 'H', 'W'];
  [.247, .029, .152, .048].forEach((v, i) => near(ml.gain(T, at[i], 'P'), v, 5e-4, 'thẻ 3 gain ' + at[i]));
  const s = T.filter(r => r.O === 'Sunny'); [['H', .971], ['T', .571], ['W', .020]].forEach(([a, v]) => near(ml.gain(s, a, 'P'), v, 5e-4, 'thẻ 4 gain Sunny ' + a));
  const t = id3(T, at, 'P', domain(T, at));
  ok(t.A === 'O' && t.kids.Sunny.A === 'H' && t.kids.Rain.A === 'W' && t.kids.Overcast === 'Yes' && nodes(t) === 3, 'ID3 tái tạo cây slide tr.22 (trái)');
  // tr.22: cây bên phải cũng khớp mọi mẫu
  const right = { A: 'O', kids: { Sunny: { A: 'T', kids: { Hot: 'No', Cool: 'Yes', Mild: { A: 'H', kids: { High: 'No', Normal: 'Yes' } } } }, Overcast: 'Yes', Rain: { A: 'W', kids: { Strong: 'No', Weak: 'Yes' } } } };
  ok(T.every(r => predict(right, r) === r.P), 'tr.22 cây phải khớp dữ liệu');
}

/* ---------- đọc cây ---------- */
const doc = s => s.has('sport') ? s.has('player') : s.has('Music') || s.has('My God');
q('q02').options.forEach(o => ok(doc(new Set(o.text.replace(/[{}]/g, '').split(',').map(x => x.trim()))) === q('q02').answer.includes(o.id), 'q02 ' + o.text));
{
  const D = combos({ tn: ['Cao', 'TB', 'Thap'], no: [0, 1], bl: [0, 1] });
  const tree = x => x.tn === 'Cao' ? 1 : x.tn === 'TB' ? +!x.no : x.bl ? +!x.no : 0;
  // dịch chính chữ của phương án thành hàm
  const fn = t => new Function('x', 'return +!!(' + t.replace(/Trung bình/g, 'x.tn==="TB"').replace(/Cao/g, 'x.tn==="Cao"').replace(/Thấp/g, 'x.tn==="Thap"').replace(/BL/g, 'x.bl').replace(/Nợ/g, 'x.no').replace(/¬/g, '!').replace(/∧/g, '&&').replace(/∨/g, '||') + ')');
  q('q03').options.forEach(o => ok(D.every(x => fn(o.text)(x) === tree(x)) === q('q03').answer.includes(o.id), 'q03 ' + o.text));
}

/* ---------- entropy và gain ---------- */
near(H(7, 2), H(2, 7), 1e-12, 'q04 b'); near(H(1, 1, 1, 1), 2, 1e-12, 'q04 c'); near(H(6, 2), H(3, 1), 1e-12, 'q04 e');
[[6, 0], [4, 4], [6, 2], [2, 1, 1]].forEach((c, i) => { const h = H(...c); cell(q('q05'), i + '|0', [h, r4(h)], h ? { ln: h * Math.LN2 } : {}); });
{
  const L = [...q('q06').code.matchAll(/A(.) = v\d+: c1\s+(\d+), c2\s+(\d+)\s+entropy ([\d.]+)/g)].map(m => [m[1], [+m[2], +m[3]], +m[4]]); ok(L.length === 5, 'q06 đọc đủ 5 nhánh');
  L.forEach(([, c, e]) => near(H(...c), e, 5e-5, 'q06 entropy cho sẵn ' + c)); near(H(35, 25), .9799, 5e-5, 'q06 Entropy(S)');
  ['₁', '₂'].forEach((s, i) => {
    const R = L.filter(l => l[0] === s), x = gains(R.map(l => l[1])), giv = ml.sum(R.map(l => ml.sum(l[1]) / 60 * l[2])), avg = ml.mean(R.map(l => l[2]));
    cell(q('q06'), i + '|0', [x.rem, giv], { 'S1': avg, 'S2': ml.sum(R.map(l => l[2])) }); cell(q('q06'), i + '|1', [x.g, .9799 - giv], { 'S1': .9799 - avg, 'S4': giv });
  });
}
{
  const T = table(q('q09').code), at = ['Gói', 'Khiếu_nại', 'Khuyến_mãi']; ok(T.length === 8, 'q09 8 dòng');
  const g = at.map((a, i) => gainCell(q('q09'), i + '|0', counts(T, a, 'Gia_hạn'))), avg = at.map(a => gains(counts(T, a, 'Gia_hạn')).wrong['S1 trung bình cộng']);
  const top = a => a.indexOf(Math.max(...a)); ok(top(g) === 0 && top(avg) === 2, 'q09: trung bình cộng đổi thuộc tính được chọn');
  [.315, .134, .454].forEach((v, i) => near(avg[i], v, 5e-4, 'q09 số nhiễu trong lời giải')); ok(uniq(g.map(r4)).length === 3, 'q09 không hòa');
}
{ // q19
  const P = { 0: Array.from({ length: 8 }, (_, i) => i < 4 ? [1, 0] : [0, 1]), 1: [[4, 1], [0, 3]] };
  [0, 1].forEach(i => {
    const n = P[i].map(ml.sum), g = gainCell(q('q19'), i + '|0', P[i], i ? [] : ['S1', 'S2']), sp = H(...n); // Mã đơn: mọi nhánh thuần nên S1, S2 không đổi kết quả
    cell(q('q19'), i + '|1', [sp, r4(sp)], { ln: sp * Math.LN2 }); cell(q('q19'), i + '|2', [g / sp, r4(g) / r4(sp)], { 'đảo tỉ số': sp / g, 'nhân thay chia': g * sp });
  });
  const a = q('q19').answer; ok(a['0|0'] > a['1|0'] && a['0|2'] < a['1|2'], 'q19: gain và gain ratio chọn khác nhau');
}
{ // q21
  const [t, y] = q('q21').code.split('\n').map(l => l.split(':')[1].trim().split(/\s+/)), R = t.map((v, i) => ({ t: +v, y: y[i] })); ok(R.length === 8, 'q21 8 mẫu');
  [v => v < 19, v => v < 26, v => v < 19 ? 0 : v < 26 ? 1 : 2].forEach((f, i) => gainCell(q('q21'), i + '|0', counts(R.map(r => ({ k: String(f(r.t)), y: r.y })), 'k', 'y')));
}
{ // q27
  const c = [...q('q27').code.matchAll(/[AB] = [ab]\d: (\d)\+, (\d)-/g)].map(m => [+m[1], +m[2]]), A = [c[0], c[2]], B = [c[1], c[3]];
  gainCell(q('q27').parts[1], '0|0', A); gainCell(q('q27').parts[1], '1|0', B, ['S1']); // B: hai nhánh bằng nhau nên S1 trùng, lời giải có nói
  near(gains(A).wrong['S1 trung bình cộng'], .504, 6e-4, 'q27 số sai in trong đề'); ok(gains(A).g < gains(B).g, 'q27 lựa chọn đảo lại');
}

/* ---------- ID3: nhánh rỗng, hết thuộc tính, tham lam, tỉa ---------- */
{ // q11
  const G = q('q11').code.split('\n').slice(1).map(l => l.trim().split(/\s+/)).map(([P, Qv, p, n]) => ({ P, Q: Qv, p: +p, n: +n }));
  const R = G.flatMap(g => [...Array(g.p).fill('+'), ...Array(g.n).fill('-')].map(y => ({ P: g.P, Q: g.Q, y })));
  ok(R.length === 10, 'q11 10 mẫu'); const acc = ml.sum(G.map(g => Math.max(g.p, g.n))) / 10;
  ok(opt(q('q11'), q('q11').answer[0]) === acc * 100 + '%', 'q11 accuracy ' + acc);
  const t = id3(R, ['P', 'Q'], 'y', domain(R, ['P', 'Q'])); // cây thật: lá hòa đoán gì cũng sai 1
  near(R.filter(r => predict(t, r) === r.y).length + 1, acc * 10, 0, 'q11 chạy ID3 (lá hòa cộng 1)');
}
{ // q12: vét cạn số nút trong nhỏ nhất
  const T = table(q('q12').code), at = ['A', 'B', 'C'], ties = [], t = id3(T, at, 'Nhãn', domain(T, at), ties);
  ok(t.A === 'C' && nodes(t) === 5 && T.every(r => predict(t, r) === r['Nhãn']), 'q12 cây ID3'); ok(!ties.length, 'q12 không hòa ở gain lớn nhất: ' + ties);
  near(ml.gain(T, 'A', 'Nhãn'), 0, 1e-12, 'q12 gain A'); near(ml.gain(T, 'B', 'Nhãn'), 0, 1e-12, 'q12 gain B'); near(ml.gain(T, 'C', 'Nhãn'), .189, 5e-4, 'q12 gain C');
  const min = (rs, as) => uniq(rs.map(r => r['Nhãn'])).length === 1 ? 0 : Math.min(Infinity, ...as.map(a => 1 + ml.sum(uniq(rs.map(r => r[a])).map(v => min(rs.filter(r => r[a] === v), as.filter(x => x !== a))))));
  ok(min(T, at) === 3, 'q12 cây nhỏ nhất: ' + min(T, at));
}
{ // q15
  const R = q('q15').code.split('\n').slice(1).map(l => l.trim().split(/\s+/).map(Number)), by = f => R.slice().sort((a, b) => f(b) - f(a))[0][0];
  ok(opt(q('q15'), q('q15').answer[0]) === by(r => r[2]) + ' nút', 'q15 đáp án'); ok(by(r => r[1]) === 81 && by(r => r[1] + r[2]) === 41, 'q15 hai nhiễu đúng lý do');
}
{ // q16
  const N = [...q('q16').code.matchAll(/\(([+-])\)\s+(\d)\+\s+(\d)-\s+(\d)\+\s+(\d)-/g)].map(m => ({ y: m[1], tr: [+m[2], +m[3]], va: [+m[4], +m[5]] })); ok(N.length === 4, 'q16 đọc đủ 4 lá');
  const run = key => [0, 2].map(i => { const L = N.slice(i, i + 2), before = ml.sum(L.map(l => l[key][l.y === '+' ? 1 : 0])), tr = [0, 1].map(j => L[0].tr[j] + L[1].tr[j]), after = ml.sum(L.map(l => l[key][tr[0] > tr[1] ? 1 : 0])); return [before, after]; });
  const say = r => r.map(([b, a], i) => (a <= b ? 'tỉa' : 'giữ') + ' N' + (i + 1)).join(', ');
  ok(run('va').join() === '5,3,2,4', 'q16 lỗi validation ' + run('va')); ok(run('tr').join() === '2,4,1,3', 'q16 lỗi huấn luyện ' + run('tr'));
  ok(opt(q('q16'), q('q16').answer[0]).toLowerCase() === say(run('va')).toLowerCase(), 'q16 đáp án');
}
{ // q20
  const [, a, b] = q('q20').code.split('\n').map(l => l.trim().split(/\s+/).slice(1).map(Number)), code = ['X', 'V', 'D'], top = c => { const m = Math.max(...c); ok(c.filter(x => x === m).length === 1, 'q20 hòa'); return code[c.indexOf(m)]; };
  const all = top(a.map((x, i) => x + b[i])), A = q('q20').answer; ok(A['0|0'] === all && A['1|0'] === all && A['0|1'] === top(a) && A['1|1'] === top(b), 'q20 đáp án');
}

/* ---------- rừng ---------- */
{
  const g = Object.fromEntries([...q('q24').stem.matchAll(/([A-D]) (0\.\d+)/g)].map(m => [m[1], +m[2]])), S = q('q24').stem.match(/S = \{(.*?)\}/)[1].split(', ');
  ok(opt(q('q24'), q('q24').answer[0]) === 'Theo ' + S.sort((a, b) => g[b] - g[a])[0], 'q24');
  const v = q('q25').stem.match(/đoán ([\d, ]+)\./)[1].split(', ').map(Number); cell(q('q25'), '0|0', [ml.mean(v)], { 'trung vị': v.slice().sort((a, b) => a - b)[2] }); cell(q('q25'), '1|0', [3 / 5], { 'nhãn đa số': 1, 'tỉ lệ Không': .4 });
}

/* ---------- tự luận ---------- */
{ // tl1
  const T = table(q('tl1').code), at = ['Kinh_nghiệm', 'Chứng_chỉ', 'Phỏng_vấn'], y = 'Nhận', P = q('tl1').parts, dom = domain(T, at), ties = [], t = id3(T, at, y, dom, ties); ok(T.length === 10, 'tl1 10 dòng');
  at.forEach((a, i) => gainCell(P[0], i + '|0', counts(T, a, y)));
  const vua = T.filter(r => r.Kinh_nghiệm === 'Vừa'); gainCell(P[1], '0|0', counts(vua, at[1], y)); gainCell(P[1], '1|0', counts(vua, at[2], y), ['S1', 'S2']); // mọi nhánh thuần
  ok(!ties.length && t.A === at[0] && t.kids.Vừa.A === at[2] && t.kids.Nhiều.A === at[1] && t.kids.Ít === '-', 'tl1 cây: ' + JSON.stringify(t));
  ok(!vua.some(r => r[at[2]] === 'TB') && majority(vua, y) === '+' && majority(T, y) === '-', 'tl1 nhánh rỗng: đa số tại nút khác đa số toàn tập');
  const X = [...P[3].stem.matchAll(/\((.*?)\)/g)].map(m => Object.fromEntries(m[1].split(', ').map((v, i) => [at[i], v])));
  P[3].options.forEach(o => ok((o.text.replace(/−/g, '-') === X.map(x => predict(t, x)).join(', ')) === P[3].answer.includes(o.id), 'tl1 dự đoán ' + o.text));
}
{ // tl2
  const D = table(q('tl2').code), P = q('tl2').parts, I = q('tl2').stem.match(/chỉ số \*\*([\d, ]+)\*\*/)[1].split(', ').map(Number), B = I.map(i => D[i - 1]); ok(B.length === 8, 'tl2 8 mẫu');
  ok('{' + D.map(r => +r['#']).filter(i => !I.includes(i)).join(', ') + '}' === P[0].answer['0|0'], 'tl2 mẫu không được chọn');
  ['A', 'C'].forEach((a, i) => gainCell(P[1], i + '|0', counts(B, a, 'Nhãn')));
  const once = uniq(I).map(i => D[i - 1]); cell(P[1], '0|0', [], { 'bỏ mẫu lặp': ml.gain(once, 'A', 'Nhãn') }); near(ml.gain(once, 'A', 'Nhãn'), .459, 5e-4, 'tl2 số sai trong lời giải'); near(ml.gain(B, 'B', 'Nhãn'), 1, 1e-9, 'tl2 gain B');
  const a1 = B.filter(r => r.A === '1'); near(ml.gain(a1, 'B', 'Nhãn'), .722, 5e-4, 'tl2 nút 2 B'); near(ml.gain(a1, 'C', 'Nhãn'), .322, 5e-4, 'tl2 nút 2 C');
  ok(uniq(B.filter(r => r.A === '0').map(r => r.Nhãn)).join() === '+', 'tl2 A=0 thuần'); ok(uniq(a1.filter(r => r.B === '0').map(r => r.Nhãn)).join() === '+' && uniq(a1.filter(r => r.B === '1').map(r => r.Nhãn)).join() === '-', 'tl2 cây 1');
  ok(opt(P[3], P[3].answer[0]) === '+' && D[4].A + D[4].B + D[4].C === '101' && D[4].Nhãn === '-', 'tl2 dự đoán, x trùng mẫu 5'); cell(P[4], '0|0', [2 / 5], { 'quên cây 1': 1 / 4, 'tỉ lệ phiếu −': 3 / 5 });
}
done();
