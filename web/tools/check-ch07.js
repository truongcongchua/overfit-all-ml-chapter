/* Kiểm đáp án Bài 7:  node web/tools/check-ch07.js
   Đề và đáp án đọc từ web/data/ch07.js (bảng trong trường code được phân tích lại), không chép tay. */
'use strict';
const ml = require('./ml.js');
const { ok, near, cell, done } = ml.checker();
const Q = ml.lesson('ch07'), q = n => Q['ch07-' + n];
const r3 = x => +x.toFixed(3), r4 = x => +x.toFixed(4), uniq = a => [...new Set(a)];
const opt = (qq, id) => qq.options.find(o => o.id === id).text;
const range = n => Array.from({ length: n }, (_, i) => i);
const lines = c => c.trim().split('\n').slice(1).map(l => l.trim().split(/\s+/));
const F = (p, r) => p + r ? 2 * p * r / (p + r) : 0;
const div = (a, b) => b ? a / b : 0;
const num = (qq, k, v, wrong) => cell(qq, k, [v, r3(v), r4(v)], wrong);

/* Đếm từng cặp (thật, đoán): đường kiểm thứ hai, không dùng ml.metrics. */
function perClass(M) {
  const pairs = M.flatMap((r, i) => r.flatMap((n, j) => Array(n).fill([i, j])));
  return M.map((_, c) => { let tp = 0, fp = 0, fn = 0; pairs.forEach(([t, o]) => { if (t === c && o === c) tp++; else if (o === c) fp++; else if (t === c) fn++; }); return { tp, fp, fn, P: div(tp, tp + fp), R: div(tp, tp + fn), F: F(div(tp, tp + fp), div(tp, tp + fn)) }; });
}
function prfCells(qq, M, row0 = 0) {
  const m = ml.metrics(M);
  perClass(M).forEach((c, i) => {
    ok(c.tp === m.tp[i] && c.fp === m.fp[i] && c.fn === m.fn[i], qq.id + ' hai cách đếm lớp ' + i);
    const diff = Math.abs(c.P - c.R) > .003;
    num(qq, (i + row0) + '|0', c.P, diff ? { 'S1 đảo P với R': c.R } : {}); num(qq, (i + row0) + '|1', c.R, diff ? { 'S1 đảo P với R': c.P } : {});
    cell(qq, (i + row0) + '|2', [c.F, F(r3(c.P), r3(c.R)), F(r4(c.P), r4(c.R))], {});
  });
  return m;
}
/* Mô phỏng cách chia: trả về [cỡ học, cỡ kiểm tra] từng lượt. */
const kfold = (n, K) => range(K).map(f => { const te = range(n).filter(i => i % K === f); return { tr: range(n).filter(i => i % K !== f), te }; });

/* ---------- số trong thẻ kiến thức ---------- */
near((4 / 5) ** 5, 1 - .672, 5e-4, 'thẻ 4 n = 5'); near(F(.75, .6), .667, 5e-4, 'thẻ 6 F1'); near((1 + .2) / 2, .6, 1e-9, 'thẻ 7'); near(3 * 5 + 1, 16, 0, 'thẻ 5');

/* ---------- chia dữ liệu ---------- */
{ // q06
  const n = [...q('q06').stem.matchAll(/lớp [ABC] (\d+)/g)].map(m => +m[1]); ok(ml.sum(n) === 240, 'q06 tổng');
  n.forEach((c, i) => { const f = kfold(c, 5); ok(f.every(x => x.te.length === f[0].te.length), 'q06 chia hết'); cell(q('q06'), i + '|0', [f[0].te.length], { 'chia đều các lớp': 16, '1/3': c / 3 }); cell(q('q06'), i + '|1', [f[0].tr.length], { 'học trên một phần': c / 5, '2/3': 2 * c / 3 }); });
}
{ // q07
  const n = 600, set = (r, a, w) => a.forEach((v, c) => cell(q('q07'), r + '|' + c, [v], w[c]));
  const k = kfold(n, 5), l = kfold(n, n);
  set(0, [k.length, k[0].tr.length, k[0].te.length], [{}, { 'học trên một phần': 120 }, { 'đảo': 480 }]);
  set(1, [l.length, l[0].tr.length, l[0].te.length], [{ 'n − 1 lượt': 599 }, { 'n': 600 }, {}]);
  set(2, [8, n * 2 / 3, n / 3], [{}, { 'đảo': 200 }, { 'chia theo số lần': 75 }]);
}
{ // q09
  const d = q('q09').stem.match(/\*\*([\d, ]+)\*\*/)[1].split(',').map(Number), u = uniq(d); ok(d.length === 10, 'q09 rút 10 lần');
  cell(q('q09'), '0|0', [d.length], { 'S9 bỏ mẫu lặp': u.length }); cell(q('q09'), '0|1', [u.length], { 'đếm cả lặp': 10 });
  ok('{' + range(10).map(i => i + 1).filter(i => !d.includes(i)).join(', ') + '}' === q('q09').answer['0|2'], 'q09 Dtest');
}
[2, 5, 1000].forEach((n, i) => { let p = 1; for (let k = 0; k < n; k++) p *= 1 - 1 / n; near(p, (1 - 1 / n) ** n, 1e-9, 'q10 hai cách'); num(q('q10'), i + '|0', p, { 'S10': 1 - 1 / n, 'xác suất được rút': 1 - p, '1/n': 1 / n, ...(n < 1000 ? { '1/e cho mọi n': Math.exp(-1) } : {}) }); });
{ // q13: đếm bằng vòng lặp
  const count = runs => { let c = 0; range(4).forEach(() => range(3).forEach(() => { c += runs; })); return c + 1; };
  [1, 10, 200].forEach((r, i) => cell(q('q13'), i + '|0', [count(r)], { 'quên học lại': 12 * r, 'cộng 4 + 3': 7 * r + 1, ...(r > 1 ? { 'quên nhân K': 13 } : {}) }));
}
/* Bộ đoán lớp đa số, chạy thật qua từng lượt; hòa thì báo lỗi. */
function majorityCV(y, folds) {
  let hit = 0; folds.forEach(({ tr, te }) => { const c = Object.entries(ml.count(tr.map(i => y[i]))).sort((a, b) => b[1] - a[1]); ok(c.length < 2 || c[0][1] !== c[1][1] || !te.some(i => c.slice(0, 2).some(x => x[0] === y[i])), 'đa số bị hòa'); te.forEach(i => { hit += y[i] === c[0][0]; }); }); return hit / y.length;
}
{ // q14: lớp kiểm tra không có trong tập học
  const y = [...Array(30).fill('A'), ...Array(30).fill('B'), ...Array(30).fill('C')], f = range(3).map(k => ({ te: range(90).filter(i => Math.floor(i / 30) === k), tr: range(90).filter(i => Math.floor(i / 30) !== k) }));
  ok(f.every(({ tr, te }) => te.every(i => !tr.some(j => y[j] === y[i]))), 'q14 lớp kiểm tra vắng mặt'); near(majorityCV(y, f), 0, 0, 'q14 accuracy'); ok(opt(q('q14'), q('q14').answer[0]).startsWith('0%'), 'q14 đáp án');
}
q('q31').rows.forEach((r, i) => { const [p, n] = r.match(/\d+/g).map(Number), y = [...Array(p).fill('+'), ...Array(n).fill('-')], a = majorityCV(y, kfold(p + n, p + n)); num(q('q31'), i + '|0', a, { 'luôn 0.5': .5, ...(i ? { 'cũng 0': 0 } : {}) }); });

/* ---------- chọn mô hình ---------- */
{ // q12: cực đại ba cột khác nhau
  const R = lines(q('q12').code), best = c => R.slice().sort((a, b) => b[c] - a[c])[0]; ok(R.length === 4, 'q12 4 dòng');
  ok(best(1)[0] === '0.01' && best(2)[0] === '0.1' && best(3)[0] === '1' && best(2)[2] === '0.86' && best(3)[3] === '0.87', 'q12 cực đại');
  ok(opt(q('q12'), 'a').startsWith('λ = ' + best(2)[0] + ';') && q('q12').answer[0] === 'a', 'q12 đáp án'); [1, 2, 3].forEach(c => ok(uniq(R.map(r => r[c])).length === 4, 'q12 hòa cột ' + c));
}
{ // tl2
  const R = lines(q('tl2').code), P = q('tl2').parts, avg = R.map(r => ml.mean(r.slice(1).map(Number)));
  avg.forEach((v, i) => cell(P[0], i + '|0', [v], { 'phần cao nhất': Math.max(...R[i].slice(1).map(Number)) })); ok(R.every(r => r.slice(1).every(v => +v % 2 === 0)), 'tl2: 50 mẫu thì accuracy là bội của 2%');
  const top = R[avg.indexOf(Math.max(...avg))][0]; ok(opt(P[1], P[1].answer[0]).startsWith('C = ' + top + ','), 'tl2 chọn C');
  ok(Math.max(...R[2].slice(1).map(Number)) === 90 && Math.min(...R.flatMap(r => r.slice(1).map(Number))) === 74, 'tl2 nhiễu C = 10');
  const f = kfold(250, 5); cell(P[2], '0|0', [f[0].tr.length], { 'tính từ 300': 240 }); cell(P[2], '0|1', [250], { 'cả D': 300 }); cell(P[2], '0|2', [3 * f.length + 1], { 'S7': 15 }); near(41 / 50, .82, 1e-9, 'tl2 82%'); near((82 + 83.2) / 2, 82.6, 1e-9, 'tl2 nhiễu');
}

/* ---------- độ đo ---------- */
{ // q15
  const M = lines(q('q15').code).map(r => r.slice(1).map(Number)); ok(M.length === 10 && M.every(r => r.length === 10), 'q15 cỡ 10 × 10'); near(ml.sum(M.flat()), 268, 0, 'q15 tổng số mẫu đọc từ ảnh tr.20');
  [1, 2].forEach((c, i) => { const x = perClass(M)[c], m = ml.metrics(M); ok(m.fp[c] === x.fp && m.fn[c] === x.fn, 'q15 hai cách'); cell(q('q15'), i + '|0', [x.tp], {}); cell(q('q15'), i + '|1', [x.fp], { 'S1': x.fn }); cell(q('q15'), i + '|2', [x.fn], { 'S1': x.fp }); });
}
{ // q16
  const M = lines(q('q16').code).map(r => r.slice(1).map(Number)); prfCells(q('q16'), M);
  perClass(M).forEach((c, i) => { const am = (c.P + c.R) / 2; if (i) cell(q('q16'), i + '|2', [], { 'S2 trung bình cộng': am }); }); near((7 / 12 + 7 / 20) / 2, .467, 5e-4, 'q16 số sai trong lời giải');
}
{ // q17: số đếm phải ứng với một ma trận có thật (vét cạn)
  const R = lines(q('q17').code).map(r => r.slice(1).map(Number)); let found = 0;
  for (let a = 0; a <= R[0][2]; a++) for (let b = 0; b <= R[1][2]; b++) for (let c = 0; c <= R[2][2]; c++) { const M = [[R[0][0], a, R[0][2] - a], [b, R[1][0], R[1][2] - b], [c, R[2][2] - c, R[2][0]]]; if (perClass(M).every((x, i) => x.fp === R[i][1] && x.fn === R[i][2])) { found = M; } }
  ok(found, 'q17 có ma trận ứng với số đếm'); const m = ml.metrics(found), maP = ml.mean(R.map(r => r[0] / (r[0] + r[1]))), maR = ml.mean(R.map(r => r[0] / (r[0] + r[2])));
  near(m.macroP, maP, 1e-12, 'q17 macro-P'); near(m.macroR, maR, 1e-12, 'q17 macro-R'); near(m.microP, m.accuracy, 1e-12, 'q17 micro = accuracy');
  num(q('q17'), '0|0', m.microP, { S3: maP }); num(q('q17'), '0|1', m.microR, { S3: maR }); num(q('q17'), '1|0', maP, { S3: m.microP, 'đảo P/R': maR }); num(q('q17'), '1|1', maR, { S3: m.microR, 'đảo P/R': maP });
}
{ // q18: thử lưới
  const g = range(100).map(i => (i + 1) / 100); let b = true, c = true; g.forEach(p => g.forEach(r => { const f = F(p, r); if (f > (p + r) / 2 + 1e-12) b = false; if (f >= .95 && Math.min(p, r) <= .9) c = false; if (Math.abs(f - Math.min(p, r)) > Math.abs(f - Math.max(p, r)) + 1e-12) b = false; }));
  ok(b, 'q18 a, b'); ok(c, 'q18 c'); near(.95 / 1.05, .905, 5e-4, 'q18 c biên'); near(F(1, .1), .182, 5e-4, 'q18 d');
}
{ // q19
  const R = q('q19').code.split('\n').map(l => l.replace(/^(y \(thật\)|Mô hình \d)/, '').trim().split(/\s+/).map(Number)), y = R[0]; ok(R.length === 3 && R.every(r => r.length === 5), 'q19 cỡ');
  [1, 2].forEach(i => { const e = R[i].map((o, k) => o - y[k]); cell(q('q19'), (i - 1) + '|0', [ml.mean(e.map(Math.abs))], { 'S13 có dấu': ml.mean(e), 'MSE': ml.mean(e.map(x => x * x)), 'quên chia': ml.sum(e.map(Math.abs)) }); }); near(ml.mean(R[1].map((o, k) => o - y[k])), -.4, 1e-9, 'q19 −0.4');
}
{ const m = ml.metrics([[16, 4], [46, 934]]); near(m.accuracy, .95, 1e-9, 'q20 B'); near(m.R[0], .8, 1e-9, 'q20 recall'); near(m.P[0], .258, 5e-4, 'q20 precision'); ok(980 / 1000 > m.accuracy, 'q20 A cao hơn'); }
{ const R = lines(q('q22').code.replace('Số mẫu học', 'n')).map(r => r.slice(1).map(Number)); ok(R[0].map((v, i) => v > R[1][i]).join() === 'true,true,true,false' && R[0][3] === R[0][2] && r3(R[1][3] - R[1][2]) === .08, 'q22 thứ hạng'); }

/* ---------- nâng cao ---------- */
{ const e = q('q24').code.split('\n')[1].match(/0\.\d+/g).map(Number); num(q('q24').parts[0], '0|0', ml.mean(e), { 'bỏ phần 1': ml.mean(e.slice(1)), 'trung vị': e.slice().sort()[2], '(K−1)/K kiểu đáp án CMU': 1 - ml.mean(e) }); near(ml.mean(e.slice(1)), .05, 1e-9, 'q24 c'); near(e.slice().sort((a, b) => a - b)[2], .05, 1e-9, 'q24 d'); }
{ // q26: vét cạn mọi ma trận 50/150
  const s = []; for (let tp = 0; tp <= 50; tp++) for (let fp = 0; fp <= 150; fp++) if (tp + fp && Math.abs(tp / 50 - .8) < 1e-9 && Math.abs(tp / (tp + fp) - .5) < 1e-9) s.push([tp, fp]); ok(s.length === 1, 'q26 nghiệm duy nhất');
  const [tp, fp] = s[0], v = [tp, fp, 50 - tp, 150 - fp, (tp + 150 - fp) / 200, F(.5, .8)]; v.forEach((x, i) => num(q('q26'), '0|' + i, x, i === 1 ? { 'đảo FN': 10 } : i === 2 ? { 'đảo FP': 40 } : i === 5 ? { S2: .65 } : {}));
}
{ // q27
  const [s, y] = q('q27').code.split('\n').map(l => l.replace(/^(Điểm|Nhãn thật)/, '').trim().split(/\s+/)), S = s.map(Number), P = q('q27').parts[0], at = t => { const d = S.map(v => v >= t), tp = d.filter((v, i) => v && y[i] === '+').length; return [tp / d.filter(Boolean).length, tp / y.filter(v => v === '+').length]; }; ok(S.length === 10 && y.length === 10, 'q27 10 mẫu');
  const v = P.rows.map((r, i) => { const t = +r.match(/[\d.]+$/)[0]; ok(!S.includes(t), 'q27 điểm trùng ngưỡng'); const [p, r2] = at(t); num(P, i + '|0', p, p === r2 ? {} : { S1: r2 }); num(P, i + '|1', r2, p === r2 ? {} : { S1: p }); cell(P, i + '|2', [F(p, r2), F(r3(p), r3(r2))], i === 1 ? {} : { S2: (p + r2) / 2 }); return [p, r2, F(p, r2)]; });
  ok(v[2][0] > v[1][0] && v[1][0] < v[0][0] && v[1][1] === v[0][1] && v[1][2] < v[0][2], 'q27 phản ví dụ cho b, c');
  const all = S.map(at); ok(all.every((x, i) => !i || x[1] >= all[i - 1][1]), 'q27 recall không giảm');
}
q('q28').parts[0].rows.map(Number).forEach((n, i) => { const tp = .9 * n, fp = .1 * (1000 - n), P = q('q28').parts[0]; num(P, i + '|0', tp / (tp + fp), i ? { 'N3': .9 } : {}); num(P, i + '|1', (tp + .9 * (1000 - n)) / 1000, {}); });
{ // tl1
  const [t, o] = q('tl1').code.split('\n').slice(1).map(l => l.replace(/^Nhãn (thật|đoán)/, '').trim().split(/\s+/)), L = ['T', 'K', 'G'], P = q('tl1').parts, M = L.map(a => L.map(b => t.filter((x, i) => x === a && o[i] === b).length)); ok(t.length === 12 && o.length === 12, 'tl1 12 bài');
  M.forEach((r, i) => r.forEach((v, j) => cell(P[0], i + '|' + j, [v], {}))); const c = perClass(M); c.forEach((x, i) => { num(P[1], i + '|0', x.P, i ? {} : { S1: x.R }); num(P[1], i + '|1', x.R, i ? {} : { S1: x.P }); num(P[1], i + '|2', x.F, i ? {} : { S2: (x.P + x.R) / 2 }); });
  const mp = ml.mean(c.map(x => x.P)), mr = ml.mean(c.map(x => x.R)); num(P[2], '0|0', mp, { S12: (c[0].P + c[1].P) / 2 }); num(P[2], '0|1', mr, { S12: (c[0].R + c[1].R) / 2 }); num(P[2], '0|2', 7 / 12, { S3: mp }); ok(M[0][0] + M[1][1] + M[2][2] === 7, 'tl1 đúng 7'); near((c[0].P + c[1].P) / 2, .563, 6e-4, 'tl1 0.563'); near((c[0].R + c[1].R) / 2, .667, 5e-4, 'tl1 0.667');
}
{ // tl3
  const [x, y] = q('tl3').code.split('\n').map(l => l.trim().split(/\s+/).slice(1).map(Number)), P = q('tl3').parts, n = x.length;
  const nn = (i, pool) => { const d = pool.map(j => Math.abs(x[j] - x[i])), m = Math.min(...d); ok(d.filter(v => v === m).length === 1, 'tl3 hòa khoảng cách'); return y[pool[d.indexOf(m)]]; }, all = range(n), rest = i => all.filter(j => j !== i);
  const trA = ml.mean(y.map(v => Math.abs(v - ml.mean(y)))), trB = ml.mean(all.map(i => Math.abs(y[i] - nn(i, all)))); cell(P[0], '0|0', [trA], {}); cell(P[0], '1|0', [trB], {});
  const A = all.map(i => Math.abs(y[i] - ml.mean(rest(i).map(j => y[j])))), B = all.map(i => Math.abs(y[i] - nn(i, rest(i)))); all.forEach(i => { cell(P[1], i + '|0', [A[i]], { 'giữ trung bình 4.5': Math.abs(y[i] - 4.5) }); cell(P[1], i + '|1', [B[i]], { 'MAE huấn luyện': 0 }); });
  cell(P[1], '4|0', [ml.mean(A)], { 'giữ trung bình': trA }); cell(P[1], '4|1', [ml.mean(B)], { 'MAE huấn luyện': 0 }); ok(trB < trA && ml.mean(A) < ml.mean(B), 'tl3 thứ hạng đảo'); near((trB + ml.mean(B)) / 2, 3.375, 1e-9, 'tl3 c'); near((trA + ml.mean(A)) / 2, 3.5, 1e-9, 'tl3 c');
}
{ // tl4
  const P = q('tl4').parts, te = 50 * .2; cell(P[0], '0|0', [te], { 'chia ngẫu nhiên theo cỡ': 50 }); cell(P[0], '0|1', [(50 - te) / 10], { 'tính cả Ttest': 5 }); cell(P[0], '0|2', [(5 + 3) * 10 + 1], { N5: 151, S7: 80 });
  const m = ml.metrics([[6, 4], [3, 187]]), v = [m.P[0], m.R[0], m.F1[0], m.accuracy, 190 / 200]; v.forEach((x, i) => num(P[2], '0|' + i, x, i < 2 ? { S1: v[1 - i] } : i === 2 ? { 'số của 10-fold': .66 } : {})); near(ml.sum([6, 4, 3, 187]), 200, 0, 'tl4 tổng');
}
done();
