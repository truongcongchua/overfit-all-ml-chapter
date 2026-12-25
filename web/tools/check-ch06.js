/* Kiểm đáp án Bài 6 (SVM):  node web/tools/check-ch06.js
   Đáp án đọc từ web/data/ch06.js. Nghiệm SVM được kiểm bằng KKT: bài toán lồi nên thỏa KKT là tối ưu toàn cục. */
'use strict';
const ml = require('./ml.js');
const { ok, near, cell, done } = ml.checker();
const { dot, sum } = ml, Q = ml.lesson('ch06'), q = n => Q['ch06-' + n];
const norm = v => Math.sqrt(dot(v, v)), r4 = x => +x.toFixed(4);
const A = (id, k, part) => { const x = part == null ? q(id) : q(id).parts[part]; return +x.answer[k]; };
const P = (id, i) => Object.assign({ id: 'ch06-' + id + '#' + (i + 1) }, q(id).parts[i]);
/* w, b từ α; trả bộ phân lớp và kiểm KKT. C = Infinity là lề cứng. pts = [[x, y, α], ...] */
function kkt(name, pts, C, b) {
  const n = pts[0][0].length, w = Array.from({ length: n }, (_, j) => sum(pts.map(([x, y, a]) => a * y * x[j])));
  if (b == null) { const k = pts.find(p => p[2] > 1e-9 && p[2] < C - 1e-9); b = k[1] - dot(w, k[0]); }
  const f = x => dot(w, x) + b;
  near(sum(pts.map(p => p[1] * p[2])), 0, 1e-9, name + ': Σαy');
  pts.forEach(([x, y, a], i) => {
    const m = y * f(x), t = name + ' điểm ' + i + ' (α=' + a + ', y·f=' + m + ')';
    ok(a >= -1e-12 && a <= C + 1e-12, t + ': α ngoài [0, C]');
    if (a < 1e-9) ok(m >= 1 - 1e-9, t + ': α = 0 mà y·f < 1');
    else if (a < C - 1e-9) near(m, 1, 1e-9, t);
    else ok(m <= 1 + 1e-9, t + ': α = C mà y·f > 1');
  });
  const xi = pts.map(([x, y]) => Math.max(0, 1 - y * f(x)));
  const J = dot(w, w) / 2 + (C === Infinity ? 0 : C * sum(xi)), LD = sum(pts.map(p => p[2])) - dot(w, w) / 2;
  near(J, LD, 1e-9, name + ': gốc = đối ngẫu');
  return { w, b, f, margin: 2 / norm(w), xi, J, LD };
}
const D1 = (neg, pos) => neg.map(x => [[x], -1]).concat(pos.map(x => [[x], 1]));
/* Lề cứng một chiều (lớp − bên trái) */
const hard1 = (neg, pos) => { const l = Math.max(...neg), r = Math.min(...pos), w = 2 / (r - l), a = w * w / 2; let ul = 0, ur = 0;
  const s = kkt('1 chiều ' + neg + '|' + pos, D1(neg, pos).map(([x, y]) => [x, y, y < 0 && x[0] === l && !ul++ ? a : y > 0 && x[0] === r && !ur++ ? a : 0]), Infinity);
  return { ...s, thr: -s.b / s.w[0] }; };

// q02
[[3, 4], [1, 0], [0, 0], [-1, 2]].forEach((x, i) => { const f = 3 * x[0] + 4 * x[1] - 5;
  cell(q('q02'), i + '|0', [f], f ? { 'quên b': f + 5 === f ? 99 : f + 5 } : {}); cell(q('q02'), i + '|1', [Math.abs(f) / 5], f ? { 'quên chia': Math.abs(f), 'chia bình phương': Math.abs(f) / 25, 'có dấu': f < 0 ? f / 5 : 99 } : {}); cell(q('q02'), i + '|2', [f >= 0 ? 1 : -1]); });
// q03
near(2 / norm([6, 8]), +q('q03').options[0].text, 1e-12, 'q03'); [1 / 10, 2 / 100, 20].forEach((v, i) => near(+q('q03').options[i + 1].text, v, 1e-12, 'q03 nhiễu'));
// q05
{ const g = x => 2 * x[0] + x[1] - 7, s = Math.min(g([4, 3]), g([5, 5])); ok(s === -Math.max(g([1, 1]), g([0, 2])), 'q05: hai bên cùng khoảng cách');
  [2 / s, 1 / s, -7 / s].forEach((v, i) => cell(q('q05'), '0|' + i, [v], { 'chưa chuẩn tắc': v * s, 'chia ‖w‖': v * s / Math.sqrt(5) }));
  const m = 2 * s / Math.sqrt(5); cell(q('q05'), '0|3', [m, 2 / r4(m ? norm([2 / s, 1 / s]) : 0)], { 'chưa chuẩn tắc': 2 / Math.sqrt(5), '1/‖w‖': m / 2 }); }
// q09
{ const s = kkt('q09', [[[4, 1], 1, .2], [[0, 3], 1, .2], [[5, 3], 1, 0], [[1, 0], -1, .4], [[-1, -1], -1, 0]], Infinity);
  cell(q('q09'), '0|0', [s.w[0]], { 'quên y': 1.2 }); near(A('q09', '0|1'), s.w[1], 1e-9, 'q09 w2'); cell(q('q09'), '0|2', [s.b], { 'sai dấu': 1.4 });
  cell(q('q09'), '0|3', [s.margin, 2 / .8944], { '1/‖w‖': s.margin / 2 }); cell(q('q09'), '0|4', [s.f([3, 0])], { 'quên b': 1.2 }); }
// q10
{ const s = kkt('q10', [[[4, 4], 1, .08], [[6, 5], 1, 0], [[3, 7], 1, 0], [[1, 0], -1, .08], [[-2, 1], -1, 0], [[0, -1], -1, 0]], Infinity);
  cell(q('q10'), '0|0', [s.w[0]], { 'quên hệ số 2': .12, 'chưa chia': 3 }); cell(q('q10'), '0|1', [s.w[1]], { 'quên hệ số 2': .16, 'chưa chia': 4 });
  cell(q('q10'), '0|2', [s.b], { 'sai dấu': 1.24 }); cell(q('q10'), '0|3', [s.margin], { '1/‖w‖': 2.5 }); }
// q11
{ const N = [-3, 0, 1], b = hard1(N, [4, 6, 9]); near(b.thr, 2.5, 1e-9, 'q11 gốc'); near(b.margin, 3, 1e-9, 'q11 gốc');
  [[N, [4, 6]], [N, [6, 9]], [N, [4, 20, 9]], [N, [3, 4, 6, 9]]].forEach(([n, p], i) => { const s = hard1(n, p); cell(q('q11'), i + '|0', [s.thr], { 'trung điểm trọng tâm': (ml.mean(n) + ml.mean(p)) / 2 }); cell(q('q11'), i + '|1', [s.margin]); }); }
// q12
{ const pts = [[[1, 2], 1, .5], [[2, 5], 1, 0], [[0, 0], -1, .375], [[4, 0], -1, .125], [[2, -2], -1, 0]], s = kkt('q12', pts, Infinity);
  [s.w[0], s.w[1], s.b, s.margin].forEach((v, i) => cell(P('q12', 1), '0|' + i, [v], [{ 'bài sai': .4 }, { 'bài sai': .8 }, {}, { 'bài sai': 2.236 }][i]));
  const ds = pts.filter(p => p[1] > 0).flatMap(p => pts.filter(r => r[1] < 0).map(r => ml.dist(p[0], r[0]))).sort((a, b) => a - b); near(ds[0], Math.sqrt(5), 1e-12, 'q12 cặp gần nhất'); ok(ds[1] - ds[0] > .1, 'q12: hòa cặp gần nhất');
  near(.4 * 4 - 1, .6, 1e-12, 'q12 B vi phạm'); }
// q13
[[1, 1.7], [-1, -1], [1, .4], [-1, .6], [1, -2.5]].forEach(([y, f], i) => { const m = y * f, xi = Math.max(0, 1 - m); ok(m !== 0, 'q13: y·f = 0');
  cell(q('q13'), i + '|0', [xi], m < 1 ? { 'ξ = 0': 0, 'quên y': y < 0 ? 1 - f : 99 } : {}); ok(q('q13').answer[i + '|1'] === (m >= 1 ? 'NG' : m > 0 ? 'TR' : 'SAI'), 'q13 vùng ' + i); });
// q14
{ const X = D1([0, 1], [2, 5, 6]), J = {}; [['A', .5, -1.5], ['B', 2, -3]].forEach(([n, w, b], i) => { const xi = sum(X.map(([x, y]) => Math.max(0, 1 - y * (w * x[0] + b)))); near(A('q14', i + '|0'), xi, 1e-9, 'q14 ξ ' + n);
    [.1, 10].forEach((C, j) => { J[n + j] = w * w / 2 + C * xi; cell(q('q14'), i + '|' + (j + 1), [J[n + j]], { 'quên ½': w * w + C * xi, ...(xi ? { 'quên C': w * w / 2 + xi } : {}) }); }); });
  [0, 1].forEach(j => ok(q('q14').answer['2|' + (j + 1)] === (J['A' + j] < J['B' + j] ? 'A' : 'B'), 'q14 chọn')); }
// q16
[[0, 1.9], [.7, 1], [2, .3], [2, -.5]].forEach(([a, m], i) => { cell(q('q16'), i + '|1', [2 - a], { 'μ = α': a }); cell(q('q16'), i + '|2', [a < 2 ? 0 : 1 - m], a ? { 'ξ = α': a } : {}); }); near(A('q16', '1|0'), 1, 0, 'q16 y·f');
// q19
{ const a = [0, 3, 1.2, 3, 1.2], y = [1, 1, 1, -1, -1]; near(dot(a, y), 0, 1e-12, 'q19 Σαy'); ok(a.map((v, i) => v > 0 && v < 3 ? i + 1 : 0).filter(Boolean).join(' và ') === '3 và 5' && q('q19').options[0].text === 'Điểm 3 và 5', 'q19'); }
// q20, q21
const phi = ([a, b]) => [a * a, b * b, Math.SQRT2 * a * b];
{ const x = [1, 3], z = [2, -1], p = phi(x), t = phi(z); cell(q('q20'), '0|0', [p[2], 4.24], { 'quên √2': 3, 'nhân 2': 6 }); cell(q('q20'), '1|0', [t[2], -2.83], { 'quên √2': -2, 'quên dấu': 2.828 });
  cell(q('q20'), '2|0', [dot(p, t), 13 + r4(p[2]) * r4(t[2]), 13 - 4.24 * 2.83], { 'quên √2': 4 + 9 - 6, 'quên dấu': 25 }); cell(q('q20'), '3|0', [dot(x, z) ** 2], { 'quên dấu': 25 }); }
{ const x = [1, 2], z = [3, 1], d = ml.dist(x, z) ** 2; cell(q('q21'), '0|0', [dot(x, z) ** 2]); cell(q('q21'), '1|0', [(dot(x, z) + 1) ** 2], { 'cộng sau': 26 });
  cell(q('q21'), '2|0', [Math.exp(-d / 10)], { 'không bình phương': Math.exp(-Math.sqrt(d) / 10), '2σ²': Math.exp(-d / 50), 'quên 2': Math.exp(-1) }); }
// q23
{ const s = kkt('q23', [[[-1, 1], -1, 1 / 64], [[0, 0], -1, 0], [[1, 1], -1, 1 / 64], [[-3, 9], 1, 1 / 64], [[3, 9], 1, 1 / 64]], Infinity);
  [s.w[0], s.w[1], s.b, s.margin, s.f([2, 4])].forEach((v, i) => cell(q('q23'), '0|' + i, [v], [{}, { 'w = 1/8': .125 }, {}, { '1/‖w‖': 4 }, { 'quên b': 1 }][i])); }
// q24
{ const S = [[1, .8, .9], [-1, .5, .2], [-1, .3, .6]]; near(sum(S.map(s => s[0] * s[1])), 0, 1e-12, 'q24 Σαy'); const f = sum(S.map(s => s[0] * s[1] * s[2])) + .1;
  cell(q('q24'), '0|0', [f], { 'quên y': 1.1, 'quên b': f - .1, 'quên α': .9 - .2 - .6 + .1 }); near(A('q24', '0|1'), Math.sign(f), 0, 'q24'); }
// q25: phương án d được mô tả là có trung bình train/validation cao hơn C = 1
ok((.94 + .87) > (.91 + .89), 'q25 why d');
// q27
[1, 10].forEach((C, i) => cell(q('q27'), i + '|0', [1 / (100 * C)], { 'quên 2': 1 / (50 * C), 'cùng chiều': C / 100 * (C > 1 ? 1 : 99) })); cell(q('q27'), '2|0', [1 / (100 * .05)], { 'quên 2': .4 });
{ const X = D1([0, 1, 5], [2, 6, 7]), r = 6, C = .7, l = 1 / (2 * r * C), H = (w, b) => sum(X.map(([x, y]) => Math.max(0, 1 - y * (w * x[0] + b)))); [[.3, -1], [1, 2], [-2, .4]].forEach(([w, b]) => near((w * w / 2 + C * H(w, b)) / (r * C), H(w, b) / r + l * w * w, 1e-12, 'q27 tương đương')); }
// tl1
{ const s = kkt('tl1', [[[4, 2], 1, 1 / 4], [[6, 3], 1, 0], [[3, -1], -1, 1 / 6], [[0, 2], -1, 1 / 12], [[0, -1], -1, 0]], Infinity);
  [...s.w, s.b].forEach((v, i) => cell(P('tl1', 0), '0|' + i, [v])); [1 / 4, 1 / 6, 1 / 12].forEach((v, i) => cell(P('tl1', 1), '0|' + i, [v, +v.toFixed(3)], { 'gấp đôi': 2 * v }));
  cell(P('tl1', 2), '0|0', [s.margin], { '1/‖w‖': s.margin / 2 }); cell(P('tl1', 2), '0|1', [s.f([2, 1.5])], { 'quên b': 1.75 });
  const t = kkt('tl1 bỏ B', [[[4, 2], 1, .2], [[6, 3], 1, 0], [[3, -1], -1, .2], [[0, -1], -1, 0]], Infinity); cell(P('tl1', 3), '0|0', [t.margin], { 'không đổi': s.margin }); }
// tl2
{ const s = kkt('tl2', [[[0], -1, 0], [[2], -1, .375], [[5], -1, .5], [[3], 1, .5], [[6], 1, .375], [[9], 1, 0]], .5);
  cell(P('tl2', 0), '0|0', [s.w[0]], { 'quên y': 6 }); cell(P('tl2', 0), '0|1', [s.b, -1 - 2 * s.w[0]], { 'từ x=5': -1 - 5 * s.w[0], 'từ x=3': 1 - 3 * s.w[0] });
  cell(P('tl2', 1), '0|0', [s.xi[2]], { 'chỉ |f|': .5 }); cell(P('tl2', 1), '0|1', [s.xi[3]], { 'chỉ |f|': .5 }); cell(P('tl2', 2), '0|0', [s.J], { 'quên C': 3.125, 'quên ½': 1.75 }); cell(P('tl2', 2), '0|1', [s.LD], { 'quên ½': 1.5 });
  cell(P('tl2', 3), '0|0', [s.f([4.6])], { 'quên b': 2.3 }); near(A('tl2', '0|1', 3), 1, 0, 'tl2 nhãn'); }
// q29
{ const N = [0, 2], Pp = [5, 9]; let bad = 0; [[0, -1], [2, -1], [5, 1], [9, 1]].forEach(([x, y], i) => { const s = hard1(N.filter(v => v !== x), Pp.filter(v => v !== x)), g = Math.sign(x - s.thr); cell(P('q29', 0), i + '|0', [s.thr]); near(A('q29', i + '|1', 0), g, 0, 'q29 nhãn'); bad += g !== y; });
  cell(P('q29', 1), '0|0', [bad / 4], { 'mọi SV đều sai': .5, 'lỗi huấn luyện': 0 }); near(14 / 200, .07, 1e-12, 'q29 cận'); }
// q30: φ tường minh cho a, b, c; mâu thuẫn cho d, e
{ const K = { a: (x, z) => x * z, b: (x, z) => (x * z + 1) ** 2, c: (x, z) => 4 * x * x * z * z, d: (x, z) => x * z - 1, e: (x, z) => -((x - z) ** 2) };
  const F = { a: x => [x], b: x => [x * x, Math.SQRT2 * x, 1], c: x => [2 * x * x] }, G = [-2, -1, 0, .5, 3];
  Object.keys(F).forEach(k => G.forEach(x => G.forEach(z => near(K[k](x, z), dot(F[k](x), F[k](z)), 1e-9, 'q30 ' + k)))); ok(K.d(0, 0) < 0 && K.e(1, 1) === 0 && K.e(0, 1) === -1, 'q30 d, e'); ok(q('q30').answer.join() === 'a,b,c', 'q30'); }
// q31
{ const d = 2 - 2 * Math.exp(-1); cell(q('q31'), '0|0', [d, 2 - 2 * .368], { 'gốc': 4, 'quên 2': 2 - Math.exp(-1), 'căn': Math.sqrt(d) }); const K = (x, z) => (dot(x, z) + 1) ** 2, x = [1, 0], z = [0, 2]; cell(q('q31'), '1|0', [K(x, x) + K(z, z) - 2 * K(x, z)], { 'gốc': 5, 'quên 2': 28 }); }
// q33
[[1, 2], [10, 2]].forEach((d, i) => { const n = dot(d, d), a = 2 / n, s = kkt('q33', [[[0, 0], -1, a], [d, 1, a]], Infinity); cell(P('q33', 0), i + '|0', [s.f([0, 2])], { 'quên b': s.f([0, 2]) + 1 }); });
// q34
[[2, 0, 0, 0], [.6, .6, .6, .6]].forEach((v, i) => { near(A('q34', i + '|0'), sum(v), 1e-9, 'q34'); near(A('q34', i + '|1'), dot(v, v), 1e-9, 'q34'); }); ok(q('q34').answer['2|0'] === 'A' && q('q34').answer['2|1'] === 'B', 'q34');
// q35: mọi α = C, b = -w·2 (một trong các b tối ưu)
[.05, .025].forEach((C, i) => { const s = kkt('q35', D1([0, 1], [3, 4]).map(([x, y]) => [x, y, C]), C, -12 * C); cell(q('q35'), i + '|0', [s.w[0]], { 'lề cứng': 1 }); cell(q('q35'), i + '|1', [s.margin], { '1/|w|': s.margin / 2 }); });
// q37
{ const T = { a: [2, 1.25, 1], b: [-1, 0, -1], c: [3, 1, 1], d: [2, 1, 1], e: [0, 2, -1] }; ok(Object.keys(T).filter(k => T[k][2] * (T[k][0] - 2 * T[k][1] + 1) < 1).join() === q('q37').answer.join(), 'q37'); }
// tl3
{ const h = hard1([0, 2, 2], [3, 8, 9]); [h.w[0], h.b, h.margin].forEach((v, i) => cell(P('tl3', 0), '0|' + i, [v]));
  const soft = C => kkt('tl3 C=' + C, [[[0], -1, 0], [[2], -1, C / 2], [[2], -1, C / 2], [[3], 1, C], [[8], 1, 0], [[9], 1, 0]], C);
  [.5, 1.5].forEach((C, i) => { const s = soft(C), t = -s.b / s.w[0]; near(s.w[0], C, 1e-12, 'tl3 w = C'); cell(P('tl3', 2), i + '|0', [t], { 'lề cứng': 2.5 }); cell(P('tl3', 2), i + '|1', [s.xi[3]], { '1 − w': 1 - C }); near(A('tl3', i + '|0', 3), Math.sign(3.5 - t), 0, 'tl3 nhãn'); });
  [1 / 3, 1, 1.99, 2].forEach(soft); near(soft(2).w[0], h.w[0], 1e-12, 'tl3 mốc'); near(A('tl3', '0|0', 4), 2, 0, 'tl3 mốc'); }
// tl4
{ const S = [[[2, 1], 1], [[-2, -1], 1], [[2, -1], -1], [[-2, 1], -1]], K = (x, z) => dot(x, z) ** 2; [[0, 0], [0, 1], [0, 2]].forEach(([i, j], k) => cell(P('tl4', 0), '0|' + k, [K(S[i][0], S[j][0])]));
  const c = sum(S.flatMap(a => S.map(b => a[1] * b[1] * K(a[0], b[0])))) / 2; near(c, 64, 1e-9, 'tl4 hệ số'); const a = 4 / (2 * c); cell(P('tl4', 1 + 1), '0|0', [a, .0313], { 'quên ½': 1 / 64, 'bỏ i = j': 1 / 7 });
  const s = kkt('tl4', S.map(([x, y]) => [phi(x), y, a]), Infinity); cell(P('tl4', 2), '0|1', [s.b]); cell(P('tl4', 2), '0|2', [s.f(phi([3, -2]))], { 'thiếu 1/2': -6 }); cell(P('tl4', 3), '0|0', [s.margin], { '1/‖w‖': s.margin / 2 });
  near(68 * 4 / 2, 136, 0, 'tl4 nhiễu c'); near(4 * (25 - 18) / 2, 14, 0, 'tl4 nhiễu d'); }
// slide tr.47: θ < 0 không cho kernel hợp lệ; tr.30: λ = 1/(2rC) đã kiểm ở q27
done();
