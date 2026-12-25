/* Kiểm đáp án Bài 3:  node web/tools/check-ch03.js
   Số liệu đề và đáp án đọc từ web/data/ch03.js; chỗ đề viết bằng lời thì số liệu ghi lại ở đây và có phép kiểm rằng đề chứa đúng số đó. */
'use strict';
const ml = require('./ml.js');
const { ok, near, cell, done } = ml.checker();
const Q = ml.lesson('ch03'), q = n => Q['ch03-' + n], P = (n, i) => q(n).parts[i];
const r4 = x => +x.toFixed(4), r2 = x => +x.toFixed(2), sum = ml.sum;

/* ---------- công cụ ---------- */
const nums = s => (s.replace(/−/g, '-').match(/-?\d+(\.\d+)?/g) || []).map(Number);
/* Dòng "nhãn: số số …" trong code; nhãn khớp chính xác phần trước dấu hai chấm, lấy lần xuất hiện thứ k. */
const row = (qq, name, k = 0) => { const l = qq.code.split('\n').map(x => x.split(':')).filter(p => p.length > 1 && p[p.length - 2].trim() === name)[k]; ok(l, qq.id + ' không thấy dòng ' + name); return nums(l[l.length - 1]); };
/* Đường 1: hệ chuẩn 2×2. pen0: có phạt w0 không. */
function fit(x, y, lam = 0, pen0 = true) {
  const a = x.length + (pen0 ? lam : 0), b = sum(x), d = ml.dot(x, x) + lam, p = sum(y), s = ml.dot(x, y), D = a * d - b * b;
  return [(d * p - b * s) / D, (a * s - b * p) / D];
}
/* Đường 2: tối thiểu hóa trực tiếp hàm mục tiêu bằng hạ theo từng tọa độ, không dùng ma trận. */
function descend(x, y, lam = 0, pen0 = true) {
  let w0 = 0, w1 = 0;
  for (let t = 0; t < 20000; t++) { w0 = sum(y.map((v, i) => v - w1 * x[i])) / (x.length + (pen0 ? lam : 0)); w1 = sum(y.map((v, i) => (v - w0) * x[i])) / (ml.dot(x, x) + lam); }
  return [w0, w1];
}
const both = (x, y, lam, pen0, m) => { const a = fit(x, y, lam, pen0), b = descend(x, y, lam, pen0); near(a[0], b[0], 1e-6, m + ' hai cách w0'); near(a[1], b[1], 1e-6, m + ' hai cách w1'); return a; };
const res = (x, y, w) => y.map((v, i) => v - w[0] - w[1] * x[i]), rss = (x, y, w) => sum(res(x, y, w).map(e => e * e));
const noCol1 = (x, y) => ml.dot(x, y) / ml.dot(x, x);
const has = (qq, ...t) => t.forEach(s => ok(JSON.stringify(qq).includes(s), qq.id + ' đề không còn chứa "' + s + '"'));
const only = (qq, id, m) => ok(qq.answer.join() === [].concat(id).join(), (qq.id || '') + ' ' + m + ': đáp án phải là ' + id);
const argmin = a => a.indexOf(Math.min(...a));

/* ---------- thẻ kiến thức ---------- */
{ const x = [0, 1, 2], y = [1, 1, 4], w = both(x, y, 0, true, 'thẻ 3'), v = both(x, y, 1, true, 'thẻ 5');
  near(w[0], .5, 1e-9, 'thẻ 3 w0'); near(w[1], 1.5, 1e-9, 'thẻ 3 w1'); near(v[0], .6, 1e-9, 'thẻ 5 w0'); near(v[1], 1.2, 1e-9, 'thẻ 5 w1');
  near(ml.dot(w, w), 2.5, 1e-9, 'thẻ 5 chuẩn OLS'); near(ml.dot(v, v), 1.8, 1e-9, 'thẻ 5 chuẩn Ridge'); }
[[4, 0], [0, 2], [2, 1]].forEach(w => near(w[0] + 2 * w[1], 4, 0, 'thẻ 4 nghiệm ' + w)); near(.81 * 2 - .78, .84, 1e-9, 'thẻ 1');

/* ---------- mức 2, tính một bước ---------- */
q('q03').rows.forEach((r, i) => { const [a, b] = nums(r); cell(q('q03'), i + '|0', [3 + 2 * a - .5 * b], { 'quên w0': 2 * a - .5 * b, ...(b ? { 'sai dấu w2': 3 + 2 * a + .5 * b } : {}) }); }); has(q('q03'), '3 + 2z_{1} − 0.5z_{2}');
q('q04').rows.forEach((r, i) => { const [y, f] = nums(r); cell(q('q04'), i + '|0', [(y - f) ** 2]); cell(q('q04'), i + '|1', [Math.abs(y - f)]); cell(q('q04'), i + '|2', [Math.max(0, 1 - y * f)], y * f > 1 ? { 'quên max': 1 - y * f } : {}); });
{ // q02: hàm tuyến tính theo w <=> g(w+v) - g(0) = (g(w)-g(0)) + (g(v)-g(0))
  const F = { a: (w, x) => w[0] + w[1] * x + w[2] * x * x, b: (w, x) => w[0] + w[1] * Math.log(x), c: (w, x) => w[0] + x ** w[1], d: (w, x) => w[0] + Math.sin(w[1] * x), e: (w, x) => w[0] + w[1] * x * 1.7 };
  const w = [.3, .7, -.4], v = [1.1, .5, .9], z = [0, 0, 0];
  Object.entries(F).forEach(([k, g]) => { const lin = Math.abs(g(w.map((a, i) => a + v[i]), 2) + g(z, 2) - g(w, 2) - g(v, 2)) < 1e-9; ok(lin === q('q02').answer.includes(k), 'q02 ' + k); }); }
{ // q06
  const x = row(q('q06'), 'x'), y = row(q('q06'), 'y'); [[1, 1], [0, 2]].forEach((w, i) => { const e = res(x, y, w), R = rss(x, y, w);
    cell(q('q06'), i + '|0', [R], { 'tổng có dấu': sum(e), 'trị tuyệt đối': sum(e.map(Math.abs)), 'chia M': R / 4 }); cell(q('q06'), i + '|1', [R / 4], { 'quên chia': R }); }); }
{ // q08
  const pts = [[1, 2], [2, 3], [4, 7]], x = pts.map(p => p[0]), y = pts.map(p => p[1]), A = q('q08').answer; has(q('q08'), '(1, 2), (2, 3), (4, 7)');
  ok([A['0|0'], A['0|1'], A['0|2'], A['1|0'], A['1|1'], A['1|2']].join() === [3, sum(x), sum(y), sum(x), ml.dot(x, x), ml.dot(x, y)].join(), 'q08'); }

/* ---------- OLS ---------- */
{ const x = row(q('q09'), 'x'), y = row(q('q09'), 'y'), w = both(x, y, 0, true, 'q09'), c = noCol1(x, y);
  cell(q('q09'), '0|0', [w[0]], { 'quên cột 1': 0 }); cell(q('q09'), '0|1', [w[1]], { 'quên cột 1': c }); cell(q('q09'), '0|2', [w[0] + 5 * w[1]], { 'quên cột 1': 5 * c, 'quên w0': 5 * w[1] }); near(c, 1.27, .005, 'q09 số nhiễu'); }
{ // q12: định thức AᵀA (Gram) của từng phương án
  const det = M => { M = M.map(r => r.slice()); let d = 1; for (let i = 0; i < M.length; i++) { let p = i; for (let j = i; j < M.length; j++) if (Math.abs(M[j][i]) > Math.abs(M[p][i])) p = j; if (Math.abs(M[p][i]) < 1e-9) return 0; if (p !== i) { [M[p], M[i]] = [M[i], M[p]]; d = -d; } d *= M[i][i]; for (let j = i + 1; j < M.length; j++) { const f = M[j][i] / M[i][i]; for (let k = i; k < M.length; k++) M[j][k] -= f * M[i][k]; } } return d; };
  const gram = A => A[0].map((_, i) => A[0].map((_, j) => sum(A.map(r => r[i] * r[j]))));
  const C = { a: [150, 160, 175, 181].map(h => [1, h, h / 100]), b: [1, 2, 3, 4].map(x => [1, x, x * x]), c: [[1, 2, 7, 1, 8, 3], [1, 5, 1, 4, 2, 9], [1, 3, 3, 8, 5, 2]], d: [1, 2, 3, 3].map(x => [1, x]), e: [7, 7, 7].map(x => [1, x]) };
  Object.entries(C).forEach(([k, A]) => ok((det(gram(A)) === 0) === q('q12').answer.includes(k), 'q12 ' + k + ' det ' + det(gram(A))));
  // q27: thêm x1 - x2 thì suy biến
  ok(det(gram([[1, 2, 5], [1, 4, 1], [1, 3, 3.5], [1, 7, 2]])) !== 0 && det(gram([[1, 2, 5, -3], [1, 4, 1, 3], [1, 3, 3.5, -.5], [1, 7, 2, 5]])) === 0, 'q27 suy biến'); only(q('q27'), 'a', 'q27'); }
{ // q25: đọc điểm từ đề, tái tạo bài giải sai
  const pts = nums(q('q25').stem.split('ba điểm')[1].split('. Bài')[0]), x = [pts[0], pts[2], pts[4]], y = [pts[1], pts[3], pts[5]], w = both(x, y, 0, true, 'q25'); ok(x.join() + y.join() === '1,2,34,5,9', 'q25 đọc đề');
  const s = sum(y), t = ml.dot(x, y), D = 3 * ml.dot(x, x) - sum(x) ** 2, bad = [(3 * s - sum(x) * t) / D, (-sum(x) * s + ml.dot(x, x) * t) / D];
  near(bad[0], -32, 1e-9, 'q25 w0 sai in trong đề'); near(bad[1], 77.67, .005, 'q25 w1 sai in trong đề'); has(q('q25'), '-32', '77.67');
  cell(P('q25', 1), '0|0', [w[0]], { 'theo bài sai': bad[0] }); cell(P('q25', 1), '0|1', [w[1]], { 'theo bài sai': bad[1] }); near(sum(res(x, y, w)), 0, 1e-9, 'q25 tổng phần dư'); }
{ // tl1
  const x = row(q('tl1'), 'x'), y = row(q('tl1'), 'y'), w = both(x, y, 0, true, 'tl1'), A = P('tl1', 0).answer, R = rss(x, y, w), T = P('tl1', 2);
  ok([A['0|0'], A['0|1'], A['1|0'], A['1|1'], A['0|2'], A['1|2']].join() === [x.length, sum(x), sum(x), ml.dot(x, x), sum(y), ml.dot(x, y)].join(), 'tl1 ma trận');
  cell(P('tl1', 1), '0|0', [w[0]], { 'quên cột 1': 0 }); cell(P('tl1', 1), '0|1', [w[1]], { 'quên cột 1': noCol1(x, y) }); near(noCol1(x, y), 1.7, .005, 'tl1 số sai');
  cell(T, '0|0', [R], { 'trị tuyệt đối': sum(res(x, y, w).map(Math.abs)), 'có dấu': 0 }); cell(T, '0|1', [R / 4], { 'quên chia': R }); cell(T, '0|2', [w[0] + 3 * w[1]], { 'quên w0': 3 * w[1] });
  near(sum(res(x, y, w)), 0, 1e-9, 'tl1 tổng phần dư'); near(ml.dot(x, res(x, y, w)), 0, 1e-9, 'tl1 trực giao'); }
{ // q29
  const x = row(q('q29'), 'x'), y = row(q('q29'), 'y'), a = both(x, y, 0, true, 'q29 xuôi')[1], b = both(y, x, 0, true, 'q29 ngược')[1], T = P('q29', 0);
  cell(T, '0|0', [a], { 'quên cột 1': noCol1(x, y) }); cell(T, '0|1', [b, r2(b)], { '1/m1': 1 / a, 'quên cột 1': noCol1(y, x) }); near(a * b, .65, .005, 'q29 tích'); }

/* ---------- mất mát ---------- */
{ const f = row(q('q26'), 'f sai số'), g = row(q('q26'), 'g sai số'), sq = [f, g].map(e => ml.dot(e, e)), ab = [f, g].map(sum);
  ok(sq.join() === '64,32' && ab.join() === '8,12' && argmin(sq) === 1 && argmin(ab) === 0, 'q26 ' + sq + ' ' + ab); only(q('q26'), 'a', 'q26'); }
{ // q30: dò lưới
  const y = nums(q('q30').stem.split('y =')[1].split('. Tìm')[0]); ok(y.length === 5, 'q30 đọc đề');
  const J = [c => sum(y.map(v => (v - c) ** 2)), c => sum(y.map(v => Math.abs(v - c))), c => sum(y.map(v => (v - c) ** 2)) + 5 * c * c], C = Array.from({ length: 20001 }, (_, i) => i / 1000);
  const best = J.map(j => C[argmin(C.map(j))]); cell(q('q30'), '0|0', [best[0], ml.mean(y)], { 'trung vị': 3 }); cell(q('q30'), '1|0', [best[1]], { 'trung bình': 5 }); cell(q('q30'), '2|0', [best[2]], { 'quên phạt': 5, 'chia 5·5': 1 }); }

/* ---------- Ridge ---------- */
{ const x = [0, 1, 2], y = [1, 2, 6]; has(q('q15'), '(0, 1), (1, 2), (2, 6)', 'λ = 1'); const w = both(x, y, 1, true, 'q15'), o = fit(x, y), n = both(x, y, 1, false, 'q15 không phạt'), m = fit(x, y, -1);
  [0, 1].forEach(i => cell(q('q15'), '0|' + i, [w[i], r2(w[i])], { OLS: o[i], 'không phạt w0': n[i], 'trừ λ': m[i] })); near(o[0], .5, 1e-9, 'q15 OLS w0'); near(o[1], 2.5, 1e-9, 'q15 OLS w1'); near(n[0], 1.33, .005, 'q15 nhiễu'); near(n[1], 1.67, .005, 'q15 nhiễu'); near(ml.dot(w, w), 4.38, .005, 'q15 chuẩn'); near(ml.dot(o, o), 6.5, 1e-9, 'q15 chuẩn OLS'); ok(w[0] > o[0], 'q15 w0 tăng'); }
{ const x = row(q('q16'), 'x'), y = row(q('q16'), 'y'); [7, 24, 1e9].forEach((l, i) => { const w = l < 1e6 ? both(x, y, l, false, 'q16') : fit(x, y, l, false), p = fit(x, y, l, true);
    if (i < 2) ok(q('q16').rows[i] === 'λ = ' + l, 'q16 dòng ' + i); cell(q('q16'), i + '|0', [w[1]], i < 2 ? { 'phạt cả w0': p[1], OLS: 1.7 } : { OLS: 1.7 }); cell(q('q16'), i + '|1', [w[0]], { 'phạt cả w0': p[0] }); }); }
{ const R = q('q18').code.split('\n').slice(1).map(nums), best = f => 'λ = ' + R[argmin(R.map(f))][0], T = id => q('q18').options.find(o => o.id === id).text; ok(R.length === 5, 'q18 5 dòng');
  ok(T('a') === best(r => r[2]) && T('b') === best(r => r[1]) && T('c') === best(r => r[1] + r[2]), 'q18'); ok(R.every((r, i) => !i || r[1] >= R[i - 1][1]), 'q18 RSS học tăng'); only(q('q18'), 'a', 'q18'); }
{ // q19: thử ngẫu nhiên có hạt giống; a, b phải đúng luôn; c, d phải có phản ví dụ
  let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647 * 4 - 2; let badC = 0, badD = 0;
  for (let t = 0; t < 200; t++) { const x = [0, 0, 0, 0, 0].map(rnd), y = x.map(v => 1 + v + rnd()), xt = [0, 0, 0, 0].map(rnd), yt = xt.map(v => 1 + v); let pr = null;
    [.01, .1, 1, 5, 20, 100].forEach(l => { const w = fit(x, y, l), c = [rss(x, y, w), ml.dot(w, w), Math.abs(w[0]), Math.abs(w[1]), rss(xt, yt, w)];
      if (pr) { ok(c[0] >= pr[0] - 1e-9, 'q19 a'); ok(c[1] <= pr[1] + 1e-9, 'q19 b'); if (c[2] > pr[2] + 1e-6 || c[3] > pr[3] + 1e-6) badC++; if (c[4] > pr[4] + 1e-6) badD++; } pr = c; }); }
  ok(badC > 0 && badD > 0, 'q19 c, d có phản ví dụ'); only(q('q19'), ['a', 'b', 'e'], 'q19'); }
{ const lam = 2, R = 6; q('q21').rows.forEach((r, i) => { const w = nums(r), l2 = ml.dot(w, w), l1 = sum(w.map(Math.abs)); has(q('q21'), 'RSS = 6', 'λ = 2');
    cell(q('q21'), i + '|0', [R + lam * l2], { 'không bình phương': R + lam * Math.sqrt(l2), 'quên λ': R + l2, 'dùng L1': R + lam * l1 }); cell(q('q21'), i + '|1', [R + lam * l1], { 'quên λ': R + l1, 'dùng L2': R + lam * l2 }); });
  const a = q('q21').answer; ok(a['1|0'] < a['0|0'] && a['0|1'] < a['1|1'], 'q21 hai phương pháp chọn khác nhau'); }
{ // tl2: không w0, hai cột
  const R = q('tl2').code.split('\n').slice(1).map(nums), a = R.map(r => r[0]), b = R.map(r => r[1]), y = R.map(r => r[2]), G = [ml.dot(a, a), ml.dot(a, b), ml.dot(b, b), ml.dot(a, y), ml.dot(b, y)], A = P('tl2', 0).answer;
  G.concat(G[0] * G[2] - G[1] ** 2).forEach((v, i) => ok(A['0|' + i] === v, 'tl2 ô ' + i + ' ' + v)); const D = (G[0] + 5) * (G[2] + 5) - G[1] ** 2, w = [((G[2] + 5) * G[3] - G[1] * G[4]) / D, ((G[0] + 5) * G[4] - G[1] * G[3]) / D];
  const J = (u, l) => sum(y.map((v, i) => (v - u[0] * a[i] - u[1] * b[i]) ** 2)) + l * ml.dot(u, u); ok(D === 150, 'tl2 D');
  [w[0], w[1], J(w, 0)].forEach((v, i) => cell(P('tl2', 2), '0|' + i, [v])); [[.01, 0], [-.01, 0], [0, .01], [0, -.01]].forEach(d => ok(J([w[0] + d[0], w[1] + d[1]], 5) > J(w, 5), 'tl2 cực tiểu'));
  [[6, 0], [0, 3], [2, 2]].forEach(u => near(J(u, 0), 0, 1e-9, 'tl2 nghiệm OLS ' + u)); near(J(w, 5), 30, 1e-9, 'tl2 mục tiêu'); near(J([2, 2], 5), 40, 1e-9, 'tl2 mục tiêu (2,2)'); }
{ // q28
  const y = row(q('q28'), 'y'); ['x', "x'"].forEach((n, j) => { const x = row(q('q28'), n), z = j ? 40 : 4; [0, 2].forEach((l, i) => { const w = l || !j ? both(x, y, l, false, 'q28') : fit(x, y, l, false), v = w[0] + w[1] * z;
      cell(q('q28'), i + '|' + j, [v, r4(5 - r4(w[1]) * ml.mean(x)) + r4(w[1]) * z], i ? (j ? { 'tưởng bất biến': 9, OLS: 13 } : { OLS: 13 }) : { Ridge: 9 }); }); }); }
{ const g = n => { const l = q('q31').code.split('\n').find(x => x.startsWith(n)); return nums(l.slice(n.length)); }, L = g('λ'), tr = g('RSS học'), va = g('RSS validation');
  ok(L.length === 4 && argmin(va) === 3 && argmin(tr) === 0 && va.every((v, i) => !i || v < va[i - 1]) && tr.every((v, i) => !i || v > tr[i - 1]), 'q31'); only(q('q31'), 'a', 'q31'); }
{ const W = [...q('q32').stem.matchAll(/[PQR] = \((\d), (\d)\)/g)].map(m => [+m[1], +m[2]]); ok(W.length === 3 && W.every(w => sum(w) === 4), 'q32 cùng dự đoán'); const l2 = W.map(w => ml.dot(w, w)); ok(l2.join() === '16,8,10' && argmin(l2) === 1, 'q32 Ridge'); [0, 1, 2].forEach(i => only(P('q32', i), 'a', 'q32#' + i)); }
{ // q33
  const x = [1, 2, 3], y = [1, 3, 5], T = P('q33', 0); has(q('q33'), 'Σy = 9,    Σxy = 22', 'Σy = 309,  Σxy = 622', 'định thức 44');
  [0, 100].forEach((d, j) => { const v = y.map(t => t + d), n = both(x, v, 2, false, 'q33'), p = fit(x, v, 2), e = descend(x, v, 2); near(p[1], e[1], 1e-6, 'q33 hai cách'); cell(T, '0|' + j, [n[1]], { OLS: 2, 'phạt w0': p[1] }); cell(T, '1|' + j, [p[1], r2(p[1])], { OLS: 2, 'không phạt': n[1] });
    if (d) { near(p[0], 27.55, .005, 'q33 w0'); [56.1, 84.6, 113.2].forEach((u, i) => near(p[0] + p[1] * x[i], u, .05, 'q33 dự đoán')); near(fit(x, v)[0], 99, 1e-9, 'q33 OLS w0'); } else ok(sum(v) === 9 && ml.dot(x, v) === 22, 'q33 tổng'); }); }
{ // q34: dò lưới hàm mục tiêu (y - 3)² tương đương Σx² = 4, Σxy = 6
  const g = Array.from({ length: 40001 }, (_, i) => i / 10000 - 1); has(q('q34'), 'Σx^{2} = 4', 'Σxy = 6'); [4, 20].forEach((l, i) => { const R = g[argmin(g.map(w => 4 * w * w - 12 * w + l * w * w))], S = g[argmin(g.map(w => 4 * w * w - 12 * w + l * Math.abs(w)))];
    cell(q('q34'), i + '|0', [R, 6 / (4 + l)], { OLS: 1.5 }); cell(q('q34'), i + '|1', [S, Math.max(0, 6 - l / 2) / 4], i ? { 'quên max': (6 - l / 2) / 4, 'công thức Ridge': 6 / 24 } : { 'λ thay λ/2': (6 - l) / 4, 'công thức Ridge': 6 / 8 }); }); }
{ // tl3
  const c = q('tl3'), L = c.code.split('\n').map(l => l.split(/[xy]:/)[1]).filter(Boolean).map(nums), [x, y, xv, yv] = L; ok(L.length === 4 && x.length === 4 && xv.length === 2, 'tl3 đọc đề'); const V = [];
  [0, 5, 15].forEach((l, i) => { const w = both(x, y, l, false, 'tl3'), o = fit(x, y, l, true); cell(P('tl3', 0), i + '|0', [w[1]], l ? { 'phạt cả w0': o[1] } : { 'quên cột 1': noCol1(x, y) }); cell(P('tl3', 0), i + '|1', [w[0]], l ? { 'phạt cả w0': o[0] } : {});
    const a = rss(x, y, w), b = rss(xv, yv, w); V.push(b); cell(P('tl3', 1), i + '|0', [a, r2(a)], { 'chia M': a / 4 }); cell(P('tl3', 1), i + '|1', [b, r2(b), Math.floor(b * 100) / 100], { 'chia M': b / 2 }); }); ok(argmin(V) === 1, 'tl3 chọn 5'); only(P('tl3', 2), 'a', 'tl3'); }
{ // tl4
  const x = [0, 2], y = [-.5, 6.5]; has(q('tl4'), '-0.5', ' 6.5', 'λ = 4'); const A = P('tl4', 0).answer, X = [[1, 0], [1, 2], [A['0|0'], A['0|1']], [A['1|0'], A['1|1']]], Y = [...y, A['0|2'], A['1|2']], g = (i, j) => sum(X.map(r => r[i] * r[j])), h = i => sum(X.map((r, k) => r[i] * Y[k])), B = P('tl4', 1).answer;
  ok([B['0|0'], B['0|1'], B['1|0'], B['1|1'], B['0|2'], B['1|2']].join() === [g(0, 0), g(0, 1), g(1, 0), g(1, 1), h(0), h(1)].join(), 'tl4 A′'); const w = both(x, y, 4, true, 'tl4'), D = g(0, 0) * g(1, 1) - g(0, 1) ** 2, v = [(g(1, 1) * h(0) - g(0, 1) * h(1)) / D, (g(0, 0) * h(1) - g(0, 1) * h(0)) / D], o = fit(x, y);
  [0, 1].forEach(i => { near(w[i], v[i], 1e-9, 'tl4 Ridge = OLS thêm dòng'); cell(P('tl4', 2), '0|' + i, [w[i]], { OLS: o[i], 'dùng λ thay √λ': fit(x, y, 16)[i] }); }); near(o[0], -.5, 1e-9, 'tl4 OLS'); near(o[1], 3.5, 1e-9, 'tl4 OLS'); }

/* ---------- cloze numpy: tên hàm và thứ tự; đã chạy thật bằng numpy ở bản nháp ---------- */
ok(q('q10').blanks.map(b => b.answer).join('|') === 'np.ones((M, 1))|A.T @ A|A.T @ y|w[0] + x_new @ w[1:]', 'q10'); ok(q('q11').answerOrder.join('') === 'abcde', 'q11');
done();
