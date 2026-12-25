/* Kiểm đáp án Bài 12:  node web/tools/check-ch12.js
   Đề và đáp án đọc từ web/data/ch12.js, không chép tay. Câu q20 chạy thêm bằng Python nếu máy có. */
'use strict';
const ml = require('./ml.js');
const { ok, near, cell, done } = ml.checker();
const Engine = require('../js/quiz-engine.js');
const Q = ml.lesson('ch12'), q = n => Q['ch12-' + n];
const r4 = x => +x.toFixed(4), uniq = a => [...new Set(a)];

/* ---------- công cụ. Itemset là chuỗi chữ cái đã sắp xếp, vd 'ABC'; giỏ là mảng mục ---------- */
const key = a => uniq([...a]).sort().join('');
const subs = s => { const r = []; for (let m = 1; m < 1 << s.length; m++) r.push([...s].filter((_, i) => m >> i & 1).join('')); return r; };
const cnt = (tx, s) => tx.filter(t => [...s].every(i => t.includes(i))).length;
const tokens = s => String(s).split(/[,\s]+/).filter(x => x && x !== '∅');
const same = (qq, k, list, m) => ok(Engine.cellOk(qq, k, list.join(', ') || '∅'), m + ': tính được ' + list + ', đáp án ' + qq.answer[k]);
const differ = (qq, k, list, m) => ok(!Engine.cellOk(qq, k, list.join(', ')), m + ' mà vẫn được chấm đúng');
/* Mọi token trong đáp án phải viết theo thứ tự chữ cái, đúng cách nhập ghi trong đề. */
const alpha = (qq, k) => tokens(qq.answer[k]).forEach(t => ok(t === key(t), qq.id + ' tập viết sai thứ tự: ' + t));
/* "1  A, B, C   4  B, D" -> các giỏ, kể cả hai cột */
const baskets = code => [...code.matchAll(/(\d)  ((?:[A-Z], )+[A-Z])/g)].sort((a, b) => a[1] - b[1]).map(m => m[2].split(', '));
const join = L => { const k = L[0] ? L[0].length : 0, r = []; L.forEach((a, i) => L.slice(i + 1).forEach(b => { const u = key(a + b); if (u.length === k + 1) r.push(u); })); return uniq(r).sort(); };
const missing = (c, L) => [...c].map(x => c.replace(x, '')).filter(s => !L.includes(s));
const prune = (J, L) => J.filter(c => !missing(c, L).length);
/* Apriori theo tr.26–28. Trả từng vòng {J: sau khi ghép, C: sau khi tỉa, L}. */
function apriori(tx, min) {
  let C = uniq(tx.flat()).sort(), J = C, out = [];
  while (C.length) { const L = C.filter(c => cnt(tx, c) >= min); out.push({ J, C, L }); J = join(L); C = prune(J, L); }
  return out;
}
/* Đường kiểm thứ hai: vét cạn mọi itemset. */
const brute = (tx, min) => subs(uniq(tx.flat()).sort().join('')).filter(s => cnt(tx, s) >= min).sort();
function run(name, tx, min) { const o = apriori(tx, min); ok(o.flatMap(v => v.L).sort().join() === brute(tx, min).join(), name + ' Apriori khác vét cạn'); return o; }
/* Dựng CSDL có đúng n, σ(X), σ(Y), σ(XY) rồi dùng ml.rule. */
const build = (n, x, y, xy) => { ok(xy <= Math.min(x, y) && x + y - xy <= n, 'số đếm mâu thuẫn ' + [n, x, y, xy]); return [...Array(xy).fill(['X', 'Y']), ...Array(x - xy).fill(['X']), ...Array(y - xy).fill(['Y']), ...Array(n - x - y + xy).fill([])]; };
const R = (n, x, y, xy) => ml.rule(build(n, x, y, xy), ['X'], ['Y']);
let seed = 12; const rnd = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
const randTx = (n, items, p = .5) => Array.from({ length: n }, () => [...items].filter(() => rnd() < p));
const nums = (s, re) => s.match(re).slice(1).map(Number);

/* ---------- tập và luật trên CSDL slide ---------- */
{
  const T = q('q02').code.split('\n').map(l => l.slice(1).split(',').map(x => x.trim())), n = T.length; ok(n === 5, 'q02 5 giỏ'); ok(q('q02').code === q('q03').code, 'q02, q03 cùng CSDL');
  const items = s => s.replace(/[{}]/g, '').split(',').map(x => x.trim());
  q('q02').rows.forEach((r, i) => { const I = items(r), any = T.filter(t => I.some(x => t.includes(x))).length / n; cell(q('q02'), i + '|0', [T.filter(t => I.every(x => t.includes(x))).length / n], I.length > 1 ? { 'M1 ít nhất một': any, 'đúng bằng tập': T.filter(t => t.length === I.length && I.every(x => t.includes(x))).length / n } : {}); });
  q('q03').rows.forEach((r, i) => { const [X, Y] = r.split('→').map(items), a = ml.rule(T, X, Y), b = ml.rule(T, Y, X); near(a.supp, .4, 1e-9, 'q03 support chung'); cell(q('q03'), i + '|0', [a.conf, r4(a.conf)], { 'M2 đảo chiều': b.conf, 'M3 chia n': a.supp }); });
}

/* ---------- tính chất: câu đúng không có phản ví dụ, câu sai phải có ---------- */
{
  const F = { q05: {}, q25: {}, q21: {} }, bad = (g, id) => { F[g][id] = (F[g][id] || 0) + 1; };
  for (let t = 0; t < 4000; t++) {
    const T = randTx(8, 'ABC', .3 + .5 * rnd()), m = 1 + Math.floor(rnd() * 6), f = s => cnt(T, s) >= m, c = s => cnt(T, s);
    if (!f('AB') && f('ABC')) bad('q05', 'a'); if (f('ABC') && !f('BC')) bad('q05', 'b'); if (c('ABC') > Math.min(c('A'), c('B'), c('C'))) bad('q05', 'c');
    if (!f('ABC') && f('AB') && f('AC') && f('BC')) bad('q05', 'd'); if (f('A') && f('B') && !f('AB')) bad('q05', 'e');
    if (c('AC') && c('B')) { // p, q, r = A, B, C
      const pq = c('AB') / c('A'), pqr = c('ABC') / c('A'), prq = c('ABC') / c('AC'), e = 1e-12;
      if (pq < pqr - e) bad('q25', 'a'); if (prq < pqr - e) bad('q25', 'b'); if (prq < pq - e) bad('q25', 'c');
      if (c('AB') === c('ABC') && prq < pq - e) bad('q25', 'd'); if (Math.abs(pq - c('AB') / c('B')) > e) bad('q25', 'e');
    }
    if (t < 400) {
      const all = (ms, mc) => { const L = brute(T, ms), o = {}; L.forEach(I => subs(I).filter(A => A !== I).forEach(A => { const v = c(I) / c(A); if (v >= mc) o[A + '>' + I] = [v, c(I)]; })); return { L, o }; };
      const lo = all(m, .5), hi = all(m + 1, .5), low = all(m, .2);
      if (Object.keys(hi.o).some(k => !(k in lo.o))) bad('q21', 'a'); if (low.L.join() !== lo.L.join()) bad('q21', 'b'); if (lo.L.length < hi.L.length) bad('q21', 'c');
      if (Object.keys(hi.o).some(k => hi.o[k][0] === lo.o[k][0])) bad('q21', 'd'); if (Object.values(low.o).every(v => v[1] >= m)) bad('q21', 'e');
    }
  }
  Object.keys(F).forEach(g => q(g).options.forEach(o => ok(!F[g][o.id] === q(g).answer.includes(o.id), g + ' ' + o.id + ': số phản ví dụ ' + (F[g][o.id] || 0))));
}

/* ---------- đếm tập, đếm luật ---------- */
{
  const S = subs('ABCDEF'), out = S.filter(s => s.includes('C') || (s.includes('A') && s.includes('B')));
  cell(q('q06'), '0|0', [out.length], { 'M5 không trừ giao': 48, 'không tính chính nó': out.length - 2 }); cell(q('q06'), '1|0', [S.length - out.length], { 'M5': 64 - 48 - 1, 'tính tập rỗng': S.length + 1 - out.length });
  const text = (n, v) => ok(q(n).options.find(o => o.id === q(n).answer[0]).text.startsWith(String(v)), n + ' đáp án ' + v);
  text('q12', subs('ABCD').length - 1); text('q10', join([...'abcd']).length); ok(join([...'abcde']).length === 10, 'q10 nhiễu ghép từ C1');
  q('q22').rows.forEach((r, i) => { const [n, p] = nums(r, /(\d+) giỏ, minSupp = (\d+)%/); let k = 0; while (k * 100 < n * p) k++; const w = { 'cắt đuôi': Math.floor(n * p / 100), '>': Math.floor(n * p / 100) + 1 }; Object.keys(w).forEach(x => { if (w[x] === k) delete w[x]; }); cell(q('q22'), i + '|0', [k], w); });
}

/* ---------- Apriori ---------- */
{ // q08
  const T = baskets(q('q08').code), o = run('q08', T, 3), a = q('q08'); ok(T.length === 6 && o.length === 3, 'q08 6 giỏ, 3 vòng');
  same(a, '0|0', o[0].L, 'q08 L1'); same(a, '1|0', o[1].L, 'q08 L2'); same(a, '2|0', o[2].C, 'q08 C3'); same(a, '3|0', o[2].L, 'q08 L3');
  differ(a, '2|0', o[2].J, 'q08 M7 quên tỉa'); differ(a, '3|0', o[2].C, 'q08 M8 không đếm'); Object.keys(a.answer).forEach(k => alpha(a, k));
  a.explanation.match(/\b[A-E]{1,3} \d/g).forEach(s => { const [I, c] = s.split(' '); near(cnt(T, I), +c, 0, 'q08 lời giải ' + I); });
}
['q09', 'q24'].forEach(n => {
  const a = q(n), L = tokens(a.stem.match(/= ([A-Z, ]+)\.?\*\*/)[1]), J = join(L), C = prune(J, L);
  same(a, '0|0', J, n + ' ghép'); same(a, '1|0', C, n + ' tỉa'); differ(a, '1|0', J, n + ' M7'); alpha(a, '0|0'); alpha(a, '1|0');
  J.forEach(c => { const m = missing(c, L), line = a.explanation.match(new RegExp(c + ':([^\\n]*?)(?=\\s{3,}[A-Z]{3}|\\n)'))[1]; ok(m.length ? line.includes('thiếu ' + m.sort().join(', ')) : line.includes('đủ'), n + ' lời giải ' + c + ' thiếu ' + m + ' | ' + line); });
});
{ // q11
  const L = tokens(q('q11').stem.match(/= ([A-Z, ]+)\*\*/)[1]); ok(join(L).join() === 'ABE,CDF' && !prune(join(L), L).length && q('q11').answer[0] === 'a', 'q11 C3 rỗng');
}
{ // q23
  const T = baskets(q('q23').code), o = run('q23', T, 3), p = q('q23').parts[1]; ok(T.length === 6, 'q23 6 giỏ');
  ok(o[0].L.join() === 'A,B,C,D' && cnt(T, 'E') === 2 && cnt(T, 'AD') === 2 && cnt(T, 'CD') === 3, 'q23 bước 1, 2'); ok(o[1].L.join() === 'AB,AC,BC,BD,CD', 'q23 L2'); ok(o[2].J.join() === 'ABC,ABD,ACD,BCD' && o[2].C.join() === 'ABC,BCD', 'q23 bước 3');
  cell(p, '0|0', [cnt(T, 'ABC')]); cell(p, '1|0', [cnt(T, 'BCD')], { 'M8': 3 }); same(p, '2|0', o[2].L, 'q23 L3'); differ(p, '2|0', o[2].C, 'q23 M8'); ok(q('q23').parts[0].answer[0] === 'd', 'q23 bước sai');
}

/* ---------- sinh luật ---------- */
const sigma = code => Object.fromEntries([...code.matchAll(/σ\(([A-D]+)\) =\s+(\d+)|\b([A-D]+) (\d+)/g)].map(m => [m[1] || m[3], +(m[2] || m[4])]));
/* Số đếm có khả thi không: số giỏ chứa ĐÚNG tập s (bao hàm – loại trừ) phải không âm. */
function feasible(name, S, I, n) { const all = subs(I), ex = all.map(s => ml.sum(all.filter(t => [...s].every(x => t.includes(x))).map(t => (-1) ** (t.length - s.length) * S[t]))); ok(ex.every(x => x >= 0) && ml.sum(ex) <= n, name + ' số đếm mâu thuẫn ' + ex); }
{ // q13
  const a = q('q13'), S = sigma(a.code); feasible('q13', S, 'ABC', 20); const pass = [];
  a.rows.slice(0, 6).forEach((r, i) => { const [X, Y] = r.split(' → '), c = S.ABC / S[X]; if (c >= .6) pass.push(X); cell(a, i + '|0', [c, +c.toFixed(3)], { 'M2': S.ABC / S[Y], 'M3': S.ABC / 20 }); });
  same(a, '6|0', pass, 'q13 luật đạt');
}
{ // q14: thử trên CSDL ngẫu nhiên: vế trái bị tỉa không bao giờ hơn ABD, vế trái khác thì có lúc hơn
  const a = q('q14'), ans = tokens(a.answer['0|0']), over = {}; alpha(a, '0|0');
  for (let t = 0; t < 1500; t++) { const T = [...randTx(12, 'ABCD', .6), [...'ABCD']]; subs('ABCD').forEach(s => { if (s !== 'ABCD' && s !== 'ABD' && cnt(T, s) < cnt(T, 'ABD')) over[s] = 1; }); }
  same(a, '0|0', subs('ABCD').filter(s => s !== 'ABCD' && s !== 'ABD' && !over[s]), 'q14'); differ(a, '0|0', ans.filter(s => s.length === 2), 'q14 chỉ tầng dưới'); differ(a, '0|0', ['AC', 'BC', 'CD', 'C'], 'q14 M10');
}
{ // tl2
  const S = sigma(q('tl2').code), P = q('tl2').parts, I = 'ABCD', c = s => S.ABCD / S[s]; ok(Object.keys(S).length === 15, 'tl2 15 số đếm'); feasible('tl2', S, I, 50);
  P[0].rows.forEach((r, i) => cell(P[0], i + '|0', [c(r.split(' →')[0]), +c(r.split(' →')[0]).toFixed(3)], { 'M3': S.ABCD / 50 }));
  const inside = (s, t) => [...s].every(x => t.includes(x)), lev = k => subs(I).filter(s => s.length === k); let failed = [], done_ = [], good = [], todo = {};
  [3, 2, 1].forEach(k => { todo[k] = lev(k).filter(s => !failed.some(f => inside(s, f))).sort(); todo[k].forEach(s => { done_.push(s); (c(s) >= .6 ? good : failed).push(s); }); });
  same(P[1], '0|0', todo[2], 'tl2 tầng 2'); same(P[1], '1|0', good.filter(s => s.length === 2), 'tl2 đạt'); differ(P[1], '1|0', ['AC'], 'tl2 M20');
  cell(P[2], '0|0', [todo[3 - 2].length], { 'quên AD → BC': 1 }); cell(P[2], '1|0', [done_.length], { 'tính hết': 14 }); cell(P[2], '2|0', [good.length], { 'M20': 4 });
  ok(subs(I).filter(s => s !== I && c(s) >= .6).sort().join() === good.sort().join(), 'tl2 tỉa không làm mất luật'); ok(c('AB') === .6, 'tl2 đúng ngưỡng');
}

/* ---------- độ đo ---------- */
{ // q16, q17, q18
  near(R(1000, 200, 800, 100).lift, .625, 1e-9, 'q16'); near(R(1000, 20, 30, 10).lift, 16.67, .01, 'thẻ 7 Bread → Milk');
  const [n, x, y, xy] = nums(q('q17').stem, /Trong (\d+) đơn hàng có (\d+) đơn chứa X, (\d+) đơn chứa Y, (\d+) đơn/), a = R(n, x, y, xy), b = R(n, y, x, xy), cf = r => r.reliability / (1 - y / n);
  near(x / n * (1 - y / n) / ((x - xy) / n), a.conviction, 1e-9, 'q17 hai công thức conviction');
  cell(q('q17'), '0|0', [a.lift], { 'chia P(X)': a.conf / (x / n) }); cell(q('q17'), '1|0', [a.conviction], { 'M15': 1 / a.conviction, 'M2': b.conviction }); cell(q('q17'), '2|0', [a.reliability], { 'M2': b.conf - y / n, 'CF': cf(a) }); cell(q('q17'), '3|0', [cf(a)], { 'reliability': a.reliability });
  const L = [...q('q18').code.matchAll(/(R\d):.*?(0\.\d+)\s+(0\.\d+)/g)].map(m => [m[1], +m[2], +m[3]]), top = f => { const v = L.map(f), m = Math.max(...v); ok(v.filter(z => m - z < 1e-9).length === 1, 'q18 hòa'); return L[v.indexOf(m)][0]; };
  ok(q('q18').options.find(o => o.id === q('q18').answer[0]).text === top(r => r[1] / r[2]), 'q18'); ok(top(r => r[1]) === 'R1' && top(r => r[1] - r[2]) === 'R2' && L.every(r => r[1] >= .4), 'q18 nhiễu đúng lý do');
}
{ // q29
  const p = q('q29').parts[0], a = R(1000, 200, 800, 140), b = R(1000, 200, 200, 60); ok(/1000 đơn: 200 đơn có \*\*X\*\*.*800 đơn có \*\*Y\*\*.*140 đơn/.test(q('q29').stem), 'q29 số trong đề');
  cell(p, '0|0', [a.lift], { 'đảo': 1 / a.lift, 'conf': .7 }); cell(p, '1|0', [a.conviction, r4(a.conviction)], { 'M15': 1 / a.conviction }); cell(p, '2|0', [b.conf], { 'conf(X→Y)': .7 }); cell(p, '3|0', [b.lift], { 'chia P(Y)': .3 / .8 });
}
{ // q30, và lỗi của chính bảng tr.39 (support từng mục ở tr.42)
  const [t, d] = nums(q('q30').stem, /Trà\}\) = (\d\.\d+).*Đường\}\) = (\d\.\d+)/), [s, c, i] = nums(q('q30').code, /Đường\s+Trà\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)/);
  near(s / t, c, 1e-9, 'q30 Trà → Đường'); near(s / d, .125, 1e-9, 'q30 Đường → Trà'); near(s / (t * d), i, 1e-9, 'q30 interest');
  const beef = .021251 / .405039; [['whole milk', .021251, .405039, .255516], ['other vegetables', .019725, .375969, .193493], ['rolls/buns', .013625, .25969, .183935], ['yogurt', .011693, .222868, .139502]].forEach(([n, sp, cf, p]) => { near(sp / cf, beef, 1e-4, 'tr.39 mẫu số chung là supp(beef), dòng ' + n); ok(Math.abs(sp / p - cf) > .1, 'tr.39 nhãn ngược, dòng ' + n); });
  near(.021251 / .255516, .083, 5e-4, 'q30 số trong lời giải');
}
{ // q31
  const a = q('q31'), f = r => [r.supp, r.conf, r.lift, r.reliability, r.conviction];
  for (let t = 0; t < 500; t++) { const xy = 1 + Math.floor(rnd() * 5), x = xy + 1 + Math.floor(rnd() * 5), y = xy + Math.floor(rnd() * 5), n = x + y - xy + Math.floor(rnd() * 5), u = f(R(n, x, y, xy)), v = f(R(n + 5, x, y, xy)); u.forEach((z, i) => ok((v[i] > z + 1e-12 ? 'T' : v[i] < z - 1e-12 ? 'G' : 'K') === a.answer[i + '|0'], 'q31 hàng ' + i)); }
}
{ // tl3
  const P = q('tl3').parts, L = [...q('tl3').code.matchAll(/R\d:.*?(\d+)\s+(\d+)\s+(\d+)/g)].map(m => m.slice(1).map(Number)); ok(L.length === 3, 'tl3 3 luật');
  const M = L.map(l => R(500, ...l)); M.forEach((r, i) => { cell(P[0], i + '|0', [r.supp]); cell(P[0], i + '|1', [r.conf], { 'M2': L[i][2] / L[i][1] }); cell(P[0], i + '|2', [r.lift, +r.lift.toFixed(3)], { 'chia P(X)': r.conf / (L[i][0] / 500) }); ok(r.supp >= .04 && r.conf >= .6, 'tl3 đạt ngưỡng'); });
  cell(P[1], '0|0', [500 * (L[1][0] / 500) * (L[1][1] / 500)], { 'thực tế': 24 }); cell(P[1], '1|0', [M[1].conviction], { 'M15': 1 / M[1].conviction });
  const cf = (r, l) => r.reliability / (1 - l[1] / 500); ok(M[1].lift > M[0].lift && M[0].lift > M[2].lift && M[1].reliability > M[0].reliability && M[0].reliability > M[2].reliability && cf(M[1], L[1]) > cf(M[0], L[0]), 'tl3 thứ tự không đổi theo độ đo');
}

/* ---------- lập luận nâng cao ---------- */
{ // q26
  q('q26').options.forEach(o => { const T = [...o.text.matchAll(/\{(.*?)\}/g)].map(m => m[1].split(', ')), c = (x, y) => cnt(T, x + y) / cnt(T, x), v = c('A', 'B') >= .6 && c('B', 'C') >= .6 && c('A', 'C') < .6; ok(v === q('q26').answer.includes(o.id), 'q26 ' + o.id); });
}
{ // q27: duyệt mọi số giỏ chung có thể với n = 10
  const p = q('q27').parts[0], v = []; for (let k = 0; k <= 10; k++) if (k <= 6 && 7 + 6 - k <= 10) v.push(k / 10); const lo = Math.min(...v), hi = Math.max(...v);
  cell(p, '0|0', [lo], { 'M16': .42, 'chặn 0': 0 }); cell(p, '0|1', [hi], { 'M16': .42, 'max': .7 }); cell(p, '1|0', [lo / .7, r4(lo / .7)], { 'chia supp(B)': lo / .6 }); cell(p, '1|1', [hi / .7, r4(hi / .7)], { 'chia supp(B)': 1 }); ok(lo >= .25, 'q27 vượt minSupp');
}
{ // q28
  const K = q('q28').code.split('\n').slice(1).map(l => l.trim().split(/\s{2,}/).slice(1).map(s => s.split(', '))), bill = K.flat(), cust = K.map(k => uniq(k.flat())); ok(bill.length === 8 && cust.length === 4, 'q28 8 hóa đơn, 4 khách');
  [bill, cust].forEach((T, j) => { const r = ml.rule(T, ['A'], ['B']), b = ml.rule([cust, bill][j], ['A'], ['B']); cell(q('q28'), '0|' + j, [r.supp], { 'M21': b.supp, 'conf': r.conf }); cell(q('q28'), '1|' + j, [r.conf, r4(r.conf)], { 'M21': b.conf, 'supp': r.supp }); });
}
{ // q32
  const n = 5000, a = 15, ab = 12, pass = (s, c) => ab >= n * s - 1e-9 && ab / a >= c; ok(pass(.002, .5) && !pass(.01, .3) && !pass(.005, .5) && !pass(.01, .5), 'q32 chỉ hạ xuống 0.2% mới được'); ok(a < n * .01, 'q32 A bị loại ở L1');
}

/* ---------- tl1 ---------- */
{
  const T = baskets(q('tl1').code), o = run('tl1', T, 2), P = q('tl1').parts, conf = {}; ok(T.length === 6 && o[0].L.length === 5, 'tl1 6 giỏ, 5 mục phổ biến');
  same(P[0], '0|0', o[1].L, 'tl1 L2'); same(P[0], '1|0', o[2].C, 'tl1 C3'); same(P[0], '2|0', o[2].L, 'tl1 L3'); differ(P[0], '1|0', o[2].J, 'tl1 M7'); differ(P[0], '2|0', o[2].C, 'tl1 M8');
  const rl = r => { const [X, Y] = r.split(' → ').map(s => [...s]); return [ml.rule(T, X, Y), ml.rule(T, Y, X)]; };
  P[1].rows.forEach((r, i) => { const [a, b] = rl(r); conf[r] = a.conf; near(a.conf, cnt(T, 'ADE') / cnt(T, r.split(' →')[0]), 1e-9, 'tl1 hai cách'); cell(P[1], i + '|0', [a.conf], { ...(/^(DE → A|A → DE)$/.test(r) ? {} : { 'M2': b.conf }), 'M3': a.supp }); }); // σ(A) = σ(DE) nên hai chiều trùng nhau; bốn luật kia bắt được M2
  ok(P[1].rows.filter(r => conf[r] >= .7).join() === P[2].rows.join(), 'tl1 bốn luật đạt'); P[2].rows.forEach((r, i) => { const [a] = rl(r); cell(P[2], i + '|0', [a.lift], { 'conf': a.conf, 'đảo': 1 / a.lift }); ok(a.lift < 1 === (r === 'AE → D'), 'tl1 chỉ AE → D có interest < 1'); });
  P[0].explanation.match(/\b[A-E]{1,3} \d/g).forEach(s => { const [I, c] = s.split(' '); near(cnt(T, I), +c, 0, 'tl1 lời giải ' + I); });
}

/* ---------- q20: điền đáp án vào code rồi chạy Python trên CSDL của q08 ---------- */
{
  const a = q('q20'), fill = pick => a.code.replace(/\{\{(\w+)\}\}/g, (_, id) => pick(a.blanks.find(b => b.id === id)));
  const main = `\nD = [frozenset(t) for t in ${JSON.stringify(baskets(q('q08').code))}]\ncur = getAboveMinSup({frozenset([i]) for t in D for i in t}, D, 0.5)\nk, out, cand = 2, [], []\nshow = lambda a: ','.join(sorted(''.join(sorted(s)) for s in a))\nwhile cur and k < 9:\n    out += cur\n    c = pruning(getUnion(cur, k), cur, k - 1)\n    cand += c\n    cur = getAboveMinSup(c, D, 0.5)\n    k += 1\nprint(show(out) + '|' + show(cand))\n`;
  const py = src => require('child_process').spawnSync('python', ['-c', 'from itertools import combinations\nfrom collections import defaultdict\n' + src + main], { encoding: 'utf8', timeout: 20000 });
  const r = py(fill(b => b.answer)), T = baskets(q('q08').code), want = brute(T, 3).join() + '|' + apriori(T, 3).slice(1).flatMap(v => v.C).sort().join(); // tập phổ biến | ứng viên đã tỉa
  if (r.error) console.log('Không chạy được Python: bỏ qua phép kiểm q20'); else {
    ok(r.stdout.trim() === want, 'q20 code đã điền ra ' + r.stdout + r.stderr);
    // so cả ứng viên: bỏ tỉa thì tập phổ biến vẫn đúng, chỉ đếm thừa
    a.blanks.forEach(b => b.choices.filter(c => c !== b.answer).forEach(c => { const s = py(fill(x => x === b ? c : x.answer)); ok(s.stdout.trim() !== want, 'q20 lỗ ' + b.id + ' chọn "' + c + '" vẫn ra kết quả đúng'); }));
  }
}
/* Slide tr.18: bất đẳng thức confidence in trên slide bị ngược. */
{ const S = sigma(q('tl2').code); ok(S.ABCD / S.AB < S.ABCD / S.ABC, 'tr.18: AB ⊂ ABC thì conf nhỏ hơn'); }
done();
