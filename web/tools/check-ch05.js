/* Kiểm đáp án Bài 5:  node web/tools/check-ch05.js
   Đáp án đọc từ web/data/ch05.js; số của đề chép lại ở đây, riêng q11 và tl2 đọc bảng từ trường code. */
'use strict';
const ml = require('./ml.js');
const { ok, near, cell, done } = ml.checker();
const Q = ml.lesson('ch05'), q = n => Q['ch05-' + n];
const s = z => 1 / (1 + Math.exp(-z)), ds = z => s(z) * (1 - s(z)), R = z => Math.max(0, z), dR = z => +(z > 0), st = z => +(z > 0), I = z => z, one = () => 1, r4 = x => +x.toFixed(4);
const num = (f, x, h = 1e-6) => (f(x + h) - f(x - h)) / (2 * h);
/* col(câu, cột, [đúng], {tên: [sai]}): kiểm cả một cột; giá trị sai trùng đáp án thì truyền null để bỏ. */
const col = (qq, c, right, wrong = {}) => right.forEach((v, i) => cell(qq, i + '|' + c, [v, r4(v)], Object.fromEntries(Object.entries(wrong).filter(([, a]) => a[i] != null).map(([k, a]) => [k, a[i]]))));
const text = (qq, id) => qq.options.find(o => o.id === id).text;
const only = (qq, good, m) => qq.options.forEach(o => ok(!!good(o) === qq.answer.includes(o.id), m + ' ' + o.id));

/* hàm kích hoạt */
{ const N = .5 + .75 * 2 - 1; near(2 * s(N) - 1, Math.tanh(N / 2), 1e-12, 'tanh slide');
  col(q('q02'), 0, [N, +(N >= 2), .5 * N, s(N), 2 * s(N) - 1, R(N)], { 'quên bias': [.5, null, .25, s(.5), 2 * s(.5) - 1, .5], 'tanh máy tính': [null, null, null, null, Math.tanh(1), null] }); }
const Z = [0, 4, -4]; Z.forEach(z => near(num(s, z), ds(z), 1e-8, 'f′ sigmoid')); near(num(z => 2 * s(z) - 1, .7), (1 - (2 * s(.7) - 1) ** 2) / 2, 1e-8, 'thẻ 2: f′ tanh slide');
col(q('q05'), 0, Z.map(s)); col(q('q05'), 1, Z.map(ds), { 'trả lời Out': [.5, s(4), null] }); cell(q('q05'), '1|2', [1], {}); cell(q('q05'), '2|2', [0], {});
only(q('q06'), o => Math.abs(s(3 * (+o.text.replace('−', '-') + 2)) - .5) < 1e-9, 'q06');
{ const cnt = (L, b) => L.slice(1).reduce((n, m, i) => { for (let a = 0; a < m; a++) for (let k = 0; k < L[i] + b; k++) n++; return n; }, 0);
  [[3, 4, 2], [5, 3, 4, 2]].forEach((L, i) => { cell(q('q07'), i + '|0', [ml.sum(L.slice(1))], { 'đếm cả đầu vào': ml.sum(L) }); cell(q('q07'), i + '|1', [cnt(L, 1)], { 'quên bias': cnt(L, 0) }); }); }

/* perceptron */
const rows = c => c.trim().split('\n').slice(1).map(l => l.trim().split(/\s+/).slice(1).map(Number));
const sgn = (n, z = -1) => n > 0 ? 1 : n < 0 ? -1 : z, net = (w, x) => w[0] + w[1] * x[0] + w[2] * x[1];
function epoch(D, w0, eta, { zero = -1, inc = false } = {}) { let w = w0.slice(), bad = 0; const d = [0, 0, 0];
  D.forEach(x => { const o = sgn(net(inc ? w : w0, x), zero); if (o !== x[2]) { bad++; [1, x[0], x[1]].forEach((v, i) => { const u = eta * (x[2] - o) * v; inc ? w[i] += u : d[i] += u; }); } });
  return { w: inc ? w : w.map((v, i) => v + d[i]), bad }; }
const train = (D, eta) => { let w = [0, 0, 0], H = []; for (let t = 0; t < 5000; t++) { const r = epoch(D, w, eta); if (!r.bad) return H; H.push(w = r.w); } return null; };
{ const w = [-1, 2, 1], x = [1, 2, -1]; col(q('q10'), 0, [net(w, x), 1, ...epoch([x], w, .5).w], { 'quên bias': [4, null, -1, null, null], 'sai dấu': [null, null, 0, 3, 3], 'bỏ thừa số 2': [null, null, -1.5, 1.5, 0] }); }
{ const D = rows(q('q11').code), w = [-1, 1, 0]; ok(D.length === 4, 'q11 bốn mẫu'); col(q('q11'), 0, epoch(D, w, .25).w, { 'Net=0 là +1': epoch(D, w, .25, { zero: 1 }).w, incremental: epoch(D, w, .25, { inc: true }).w }); }
{ const F = { a: (x, y) => x & y, b: (x, y) => 1 - (x & y), c: (x, y) => x & (1 - y), d: (x, y) => x ^ y, e: (x, y) => +(x === y) }, P = [[0, 0], [0, 1], [1, 0], [1, 1]];
  only(q('q13'), o => { for (let a = -6; a <= 6; a++) for (let b = -6; b <= 6; b++) for (let c = -6; c <= 6; c++) if (P.every(p => st(a + b * p[0] + c * p[1]) === F[o.id](...p))) return true; return false; }, 'q13'); }
{ const D = rows(q('tl2').code), H = train(D, .5), P = q('tl2').parts; ok(H.length === 3, 'tl2 ba lần cập nhật');
  H.forEach((w, i) => w.forEach((v, j) => cell(P[0], i + '|' + j, [v], i ? {} : { 'Net=0 là +1': epoch(D, [0, 0, 0], .5, { zero: 1 }).w[j] })));
  const w = H[2]; ok(D.every(x => sgn(net(w, x)) === x[2]), 'tl2 mọi mẫu đúng');
  const line = { a: x => x - .5, b: x => x + .5, c: x => x, d: x => -x - .5 }; only(P[2], o => [0, 1, 5].every(x => Math.abs(net(w, [x, line[o.id](x)])) < 1e-9), 'tl2 biên');
  const say = 'P: ' + sgn(net(w, [2, 2])) + '; Q: ' + sgn(net(w, [2, 1])); only(P[3], o => o.text.replace(/−/g, '-') === say, 'tl2 dự đoán');
  ok(train(D, 2).length === 3 && train(D, 2)[2].join() === '4,-8,8' && w.join() === '1,-2,2', 'q34'); }
{ let bad = 0; for (let t = 0; t < 2000; t++) { const u = [0, 0, 0].map(() => Math.random() - .5), D = Array.from({ length: 6 }, () => { const x = [0, 0].map(() => Math.floor(Math.random() * 5) - 2); return [...x, sgn(net(u, x))]; }), a = train(D, .5), b = train(D, 2); if (!a || !b || a.length !== b.length || a.some((w, i) => w.some((v, j) => v * 4 !== b[i][j]))) bad++; } ok(!bad, 'q34 tập ngẫu nhiên: ' + bad); }

/* hàm lỗi, gradient descent, momentum */
{ const E = (d, o) => ml.sum(d.map((v, i) => (v - o[i]) ** 2)) / 2, a = E([1, 0], [.6, .2]), b = E([0, 1], [.4, .4]); col(q('q14'), 0, [a, b, (a + b) / 2], { 'quên ½': [2 * a, 2 * b, a + b] }); }
[.1, 1.1].forEach((e, i) => { const step = (w, k) => w - e * k * (w - 3), go = k => [step(0, k), step(step(0, k), k)], g = go(2), u = go(-2), h = go(1); [0, 1].forEach(j => cell(q('q15'), i + '|' + j, [g[j]], { 'sai dấu': u[j], 'quên hệ số 2': h[j] })); });
col(q('q16'), 0, [3000, 60, 3], { 'một epoch': [1000, 20, 1] });
{ const mo = a => [2, 2, -1].reduce((l, g) => [...l, -.1 * g + a * (l.at(-1) || 0)], []); col(q('q23'), 0, mo(.9), { 'không momentum': [null, ...mo(0).slice(1)], 'trừ đà': [null, ...mo(-.9).slice(1)] }); }
[1, -1].forEach((k, i) => { let d = 0; for (let t = 0; t < 999; t++) d = -.1 * 1.9 * k ** t + .9 * d; near(Math.abs(d), .19 / (1 - .9 * k), 1e-9, 'q35 công thức'); cell(q('q35'), i + '|0', [Math.abs(d)], { 'không momentum': .19 }); });

/* backprop tổng quát một tầng ẩn: H[k] = [bias, w từ x...], V = [bias, w từ ẩn...]; S = [[x, d]...]; lỗi trung bình */
function bp(H, V, S, f, df, g, dg) { const G = { H: H.map(h => h.map(() => 0)), V: V.map(() => 0) }, L = []; let E = 0;
  S.forEach(([x, d]) => { const n = H.map(h => h[0] + ml.dot(x, h.slice(1))), a = n.map(f), N = V[0] + ml.dot(a, V.slice(1)), o = g(N), D = (d - o) * dg(N), dh = n.map((z, k) => df(z) * V[k + 1] * D); E += (d - o) ** 2 / 2 / S.length; L.push({ a, o, D, dh });
    [1, ...a].forEach((v, k) => G.V[k] += D * v / S.length); dh.forEach((e, k) => [1, ...x].forEach((v, j) => G.H[k][j] += e * v / S.length)); }); return { E, G, L }; }
const upd = (H, V, G, e) => [H.map((h, k) => h.map((v, j) => v + e * G.H[k][j])), V.map((v, k) => v + e * G.V[k])];
function gradOK(H, V, S, F, m) { const { G } = bp(H, V, S, ...F), E = () => bp(H, V, S, ...F).E; [[V, G.V], ...H.map((h, k) => [h, G.H[k]])].forEach(([w, g]) => w.forEach((v, i) => { w[i] = v + 1e-5; const p = E(); w[i] = v - 1e-5; const n = E(); w[i] = v; near(g[i], -(p - n) / 2e-5, 1e-6, m + ' đạo hàm số'); })); }
col(q('q18'), 0, [.2 * .16, -.5 * .25, .5], { 'quên f′': [.2, -.5, null], 'sai dấu': [-.032, .125, -.5] });
{ const S = .3 - .1; col(q('q19'), 0, [S, .24 * S, .5 * .24 * S * 5], { 'chỉ y1': [.3, .072, .18], 'quên f′': [null, .2, .5] }); }
{ const F = [R, dR, I, one], H = [[-1, 1, 1], [0, 1, -1]], V = [1, 2, 3], S = [[[1, 2], 3]]; gradOK(H, V, S, F, 'q21'); const r = bp(H, V, S, ...F), L = r.L[0], [h, v] = upd(H, V, r.G, .1);
  col(q('q21'), 0, [...L.a, L.o, L.D, ...L.dh, h[0][2], v[2]], { 'ẩn 2 vẫn bật': [null, -1, 2, -2 + 3, null, -6, null, null] }); }
ok(ds(12) < 1e-5, 'q22');
{ const F = [s, ds, I, one], H = [[0, .5]], V = [0, 2], S = [[[2], 3]]; gradOK(H, V, S, F, 'q27'); const r = bp(H, V, S, ...F), L = r.L[0], v2 = 2 + .5 * L.D * L.a[0], b = ds(1) * v2 * L.D;
  col(q('q27').parts[1], 0, [L.dh[0], .5 + .5 * L.dh[0] * 2], { 'dùng w2 mới': [b, .5 + b] }); [[L.o, 1.4621], [L.D, 1.5379], [v2, 2.5621], [b, .7747], [.5 + b, 1.2747]].forEach(([a, c]) => near(a, c, 1.1e-4, 'q27 số trong đề')); }
{ const F = [s, ds, s, ds], H = [[0, .4, -.2], [0, .5, .25]], V = [0, 1, -1], S = [[[1, 2], 1]], P = q('tl1').parts; gradOK(H, V, S, F, 'tl1'); const r = bp(H, V, S, ...F), L = r.L[0], [h, v] = upd(H, V, r.G, 2);
  col(P[0], 0, [...L.a, L.o]); col(P[1], 0, [L.D, ...L.dh], { 'quên f′': [1 - L.o, L.D, -L.D], 'trọng số mới': [null, .25 * v[1] * L.D, ds(1) * v[2] * L.D] });
  [[h[0][1], h[0][2]], [h[1][1], h[1][2]], [v[1], v[2]]].forEach((a, i) => a.forEach((x, j) => cell(P[2], i + '|' + j, [x], {}))); }
{ const F = [R, dR, I, one], H = [[-2, 1], [2, .5]], V = [1, 2, -1], S = [[[1], 4], [[3], 2]], P = q('tl4').parts; gradOK(H, V, S, F, 'tl4'); const r = bp(H, V, S, ...F), [h, v] = upd(H, V, r.G, .1), [h2, v2] = upd(H, V, r.G, .2);
  r.L.forEach((L, i) => [L.o, L.D, ...L.dh].forEach((x, j) => cell(P[0], i + '|' + j, [x], {}))); [h[0], h[1], v].forEach((a, i) => a.forEach((x, j) => cell(P[1], i + '|' + j, [x], { 'quên chia 2': [h2[0], h2[1], v2][i][j] })));
  near(r.E, 9.125, 1e-9, 'tl4 E'); near(bp(h, v, S, ...F).E, 13.647, 6e-4, 'tl4 E sau'); near(bp(...upd(H, V, r.G, .01), S, ...F).E, 6.916, 6e-4, 'tl4 η nhỏ');
  let A = [H, V]; S.forEach(p => { A = upd(...A, bp(...A, [p], ...F).G, .1); }); near(A[0][0][0], -2.408, 6e-4, 'tl4 incremental'); }

/* nâng cao */
{ const L = { 1: 0, 2: 0, 4: 1, 5: 1, 7: 0, 8: 0 }, ev = t => new Function('step', 'h1', 'h2', 'h3', 'return ' + t.replace(/₁/g, '1').replace(/₂/g, '2').replace(/₃/g, '3').replace(/−/g, '-')); only(q('q28'), o => Object.entries(L).every(([x, y]) => ev(o.text)(st, st(x - 3), st(x - 6)) === y), 'q28');
  const P = q('tl3').parts, h = (x, y) => [st(x - 1), st(y - 1), st(6 - x - y)], X = []; [[2, 3], [0, 2], [4, 4], [0, 7]].forEach((p, i) => h(...p).forEach((v, j) => cell(P[0], i + '|' + j, [v], {})));
  for (let a = -9; a <= 9; a += .25) for (let b = -9; b <= 9; b += .25) X.push([a, b]); const inside = p => +(p[0] > 1 && p[1] > 1 && p[0] + p[1] < 6), seen = new Set(X.map(p => '(' + h(...p).join(', ') + ')'));
  only(P[1], o => X.every(p => st(+o.text.replace('−', '-') + ml.sum(h(...p))) === inside(p)), 'tl3 w0'); only(P[2], o => X.every(p => ev(o.text)(st, ...h(...p)) === 1 - inside(p)), 'tl3 phần bù'); only(P[3], o => !seen.has(o.text), 'tl3 tổ hợp'); ok(seen.size === 7, 'tl3 bảy miền'); }
{ const N = (x, y) => 1 + 2 * (1 + x + 2 * y) - (3 * x - y); col(q('q29').parts[0], 0, [N(0, 0), N(1, 0) - N(0, 0), N(0, 1) - N(0, 0)], { 'quên nhân bias': [2, null, null], 'quên bias ẩn': [1, null, null] }); }
[1, 4, 8].forEach((w, i) => [1, 3].forEach((k, j) => cell(q('q30').parts[0], i + '|' + j, [.128 * (ds(0) * w) ** k], w === 1 ? { 'quên f′': .128 } : { 'quên f′': .128 * w ** k })));
{ const T = { a: [[4, 4, 4], 1 / 4, R], b: [[1, 4, 4], 1 / 4, R], c: [[-1, -1, -1], -1, R], d: [[4, 4, 4], 1 / 4, s] }, rnd = () => Math.random() * 6 - 3;
  only(q('q31'), o => { const [m, c, f] = T[o.id]; for (let t = 0; t < 300; t++) { const H = [0, 1].map(() => [rnd(), rnd(), rnd()]), V = [rnd(), rnd(), rnd()], x = [rnd(), rnd()], out = (A, B) => B[0] + ml.sum(A.map((a, k) => B[k + 1] * f(net(a, x)))); if (Math.abs(out(H, V) - out(H.map(a => a.map((v, i) => v * m[i])), [V[0], V[1] * c, V[2] * c])) > 1e-9) return false; } return true; }, 'q31'); }
const XOR = [[[0, 0], 0], [[0, 1], 1], [[1, 0], 1], [[1, 1], 0], [[2, 1], 1]], loop = (H, V, F, n) => { for (let t = 0; t < n; t++) XOR.forEach(p => { [H, V] = upd(H, V, bp(H, V, [p], ...F).G, .5); }); return [H, V]; };
{ const [H, V] = loop([[.1, .3, -.2], [.1, .3, -.2]], [.2, .5, .5], [s, ds, s, ds], 500); ok(H[0].join() === H[1].join() && V[1] === V[2] && Math.abs(H[0][1] - .3) > .01, 'q32 đối xứng, trọng số có đổi'); }
{ const T = q('q33').code.split('\n').slice(1).map(l => l.trim().split(/\s+/).slice(1).map(Number)), H = T.map(r => r.slice(0, 3)), V = [0, ...T.map(r => r[3])], S = [[1, 0], [0, 2], [2, 1]].map(x => [x, 50]), r = bp(H, V, S, R, dR, I, one);
  ok(r.L.every(l => l.D > 0) && H.every(h => S.every(([x]) => net(h, x) !== 0)), 'q33 giả thiết'); only(q('q33'), o => r.G.H['ABCDE'.indexOf(o.text)].every(g => g === 0), 'q33'); ok(r.G.V[3] !== 0 && r.G.V[1] === 0, 'q33 lời giải: C học về sau, A thì không'); }
{ const H0 = [[-.5, 1, 1.2], [-1.4, 1, 1.1]], V0 = [.1, .3, -.2], [H, V] = loop(H0, V0, [st, () => 0, I, one], 3); ok(H.join() === H0.join() && V.every((v, i) => v !== V0[i]), 'q37'); }
{ const f = [.2, .1, .25, .15], [w41, w51, w64, w65, d6] = [2, -3, .7, 1.3, .4], C = { a: f[0] * (w41 * f[1] * w64 + w51 * f[2] * w65) * d6, b: f[0] * w41 * f[1] * w64 * w51 * f[2] * w65 * d6, c: f[0] * (w41 * w64 + w51 * w65) * d6, d: f[0] * w41 * f[1] * w64 * d6 }, v = f[0] * (w41 * (f[1] * w64 * d6) + w51 * (f[2] * w65 * d6)); only(q('q36'), o => Math.abs(C[o.id] - v) < 1e-12, 'q36'); }
done();
