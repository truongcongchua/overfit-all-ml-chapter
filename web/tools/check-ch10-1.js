/* Kiểm đáp án Bài 10.1:  node web/tools/check-ch10-1.js
   Đáp án đọc từ web/data/ch10-1.js; dữ liệu đề được phân tích lại từ stem/code khi có thể, và luôn kiểm số đó có mặt trong đề. */
'use strict';
const ml = require('./ml.js');
const { ok, near, cell, done } = ml.checker();
const Q = ml.lesson('ch10-1'), q = n => Q['ch10-1-' + n];
const sum = ml.sum, r3 = x => +x.toFixed(3), r4 = x => +x.toFixed(4), ln = Math.log;
const N = (x, m, v) => Math.exp(-((x - m) ** 2) / (2 * v)) / Math.sqrt(2 * Math.PI * v);
const nums = s => s.replace(/−/g, '-').match(/-?\d+(\.\d+)?/g).map(Number);
const text = p => p.stem + '\n' + (p.code || '');
const has = (p, ...ss) => ss.forEach(s => ok(text(p).includes(s), (p.id || p.stem.slice(0, 30)) + ': đề không chứa "' + s + '"'));
const right = p => p.options.find(o => o.id === p.answer[0]).text;

/* ---------- EM một chiều từ định nghĩa; T[i][k] ---------- */
const E = (x, th) => x.map(xi => { const j = th.phi.map((f, k) => f * N(xi, th.mu[k], th.v[k])), C = sum(j); return j.map(a => a / C); });
const L = (x, th) => sum(x.map(xi => ln(sum(th.phi.map((f, k) => f * N(xi, th.mu[k], th.v[k]))))));
const M = (x, T) => { const K = T[0].length, ks = [...Array(K).keys()], n = ks.map(k => sum(T.map(t => t[k]))), mu = ks.map(k => sum(x.map((xi, i) => T[i][k] * xi)) / n[k]);
  return { phi: n.map(a => a / x.length), mu, v: ks.map(k => sum(x.map((xi, i) => T[i][k] * (xi - mu[k]) ** 2)) / n[k]) }; };
const Qf = (x, T, th) => sum(x.map((xi, i) => sum(th.phi.map((f, k) => T[i][k] ? T[i][k] * ln(f * N(xi, th.mu[k], th.v[k])) : 0))));
/* Đường kiểm thứ hai: dịch nhẹ từng tham số quanh nghiệm bước M thì Q không tăng. */
function optimal(x, T, th, name) {
  const b = Qf(x, T, th), h = 1e-3;
  [-h, h].forEach(d => { th.mu.forEach((_, k) => ['mu', 'v'].forEach(p => { const t = { phi: th.phi, mu: th.mu.slice(), v: th.v.slice() }; t[p][k] += d; ok(Qf(x, T, t) < b, name + ': ' + p + k + ' chưa cực đại Q'); }));
    if (th.phi.length === 2) ok(Qf(x, T, { ...th, phi: [th.phi[0] + d, th.phi[1] - d] }) < b, name + ': phi chưa cực đại Q'); });
}

/* ---------- ví dụ trong thẻ ---------- */
near(.4 * .1 + .6 * .25, .19, 1e-12, 'thẻ 1'); near(.04 / .19, .211, 5e-4, 'thẻ 4');
near(ln(.2) - ln(.1), Math.LN2, 1e-12, 'thẻ 3'); near(ln(.2), -1.609, 5e-4, 'thẻ 3'); near(ln(.1), -2.303, 5e-4, 'thẻ 3');
{ const t = M([0, 4, 10], [[1, 0], [.5, .5], [0, 1]]); near(t.phi[0], .5, 1e-9, 'thẻ 5'); near(t.mu[0], 1.333, 5e-4, 'thẻ 5'); near(t.v[0], 3.556, 5e-4, 'thẻ 5'); }

/* ---------- q02: hợp lệ hay không, đọc từ phương án ---------- */
q('q02').options.forEach(o => { const [f, , v] = o.text.split(';').map(nums); ok((f.every(a => a >= 0) && Math.abs(sum(f) - 1) < 1e-9 && v.slice(-f.length).every(a => a > 0)) === q('q02').answer.includes(o.id), 'q02 ' + o.id); });
ok(N(0, 0, .01) > 1, 'q02 d: mật độ vượt 1');
/* ---------- q03, q06, q07, q09 ---------- */
has(q('q03'), '(0.3, 0.7)', '0.20', '0.05'); cell(q('q03'), '0|0', [.3 * .2 + .7 * .05], { 'quên φ': .25, 'trung bình': .125, 'đảo φ': .155 });
{ const a = .06, b = .02, C = a + b, lb = a / C * ln(a) + b / C * ln(b), rl = .75 * -2.8134 + .25 * -3.912; has(q('q06'), '0.06', '0.02');
  near(ln(a), -2.8134, 5e-5, 'q06 ln'); near(ln(b), -3.912, 5e-5, 'q06 ln'); near(ln(C), -2.5257, 5e-5, 'q06 ln');
  cell(q('q06'), '0|0', [ln(C), -2.5257], { 'log2': Math.log2(C), 'cộng log': ln(a) + ln(b) });
  cell(q('q06'), '0|1', [lb, rl], { 'trung bình cộng': (ln(a) + ln(b)) / 2, 'nhân P chưa chuẩn hóa': a * ln(a) + b * ln(b), 'bằng L (E11)': ln(C) });
  cell(q('q06'), '0|2', [ln(C) - lb, -2.5257 - rl, r3(ln(C)) - r3(lb)], { 'E11': 0, 'log2': (ln(C) - lb) / Math.LN2 }); near(ln(C) - lb, -(.75 * ln(.75) + .25 * ln(.25)), 1e-12, 'q06 hiệu = entropy'); near((ln(a) + ln(b)) / 2, -3.363, 5e-4, 'q06 số sai'); }
{ const a = .4 * .3, b = .6 * .05, C = a + b; has(q('q07'), '(0.4, 0.6)', '0.30', '0.05'); cell(q('q07'), '0|0', [C], { 'quên φ': .35 }); cell(q('q07'), '0|1', [a / C], { E1: .3 / .35, E2: a, 'đảo': b / C }); cell(q('q07'), '0|2', [b / C], { E1: .05 / .35, E2: b }); }
ok(right(q('q09')) === '0.8' && Math.abs(E([5], { phi: [.8, .2], mu: [2, 8], v: [3, 3] })[0][0] - .8) < 1e-12, 'q09');
/* ---------- q08 ---------- */
{ const x = [0, 2, 3], th = { phi: [.5, .5], mu: [0, 4], v: [4, 4] }, T = E(x, th), g = { 0: 1 / 1.1353, 2: .5, 3: .3247 / 1.2072 }; has(q('q08'), 'μ_{1} = 0, μ_{2} = 4', 'σ² = 4');
  x.forEach((xi, i) => { const e = Math.exp((-(xi ** 2) + (xi - 4) ** 2) / 4); cell(q('q08'), i + '|0', [T[i][0], g[xi]], xi === 2 ? { 'gán cứng': 1 } : { 'E4 quên ½': e / (1 + e), 'đảo': T[i][1], 'gán cứng': T[i][0] > .5 ? 1 : 0 }); });
  near(Math.exp(4) / (1 + Math.exp(4)), .982, 5e-4, 'q08 số sai'); [[-1, .3679], [-2, .1353], [-.5, .6065], [-1.125, .3247], [-.125, .8825]].forEach(([a, b]) => near(Math.exp(a), b, 5.1e-5, 'q08 e mũ ' + a)); }
/* ---------- q10, q11 ---------- */
{ const [x, t] = q('q10').code.split('\n').map(l => l.replace(/^\S+/, '').trim().split(/\s+/).map(Number)), T = t.map(a => [a, 1 - a]), th = M(x, T), H = M(x, t.map(a => a > .5 ? [1, 0] : [0, 1])); ok(x.length === 5, 'q10 đọc đề'); optimal(x, T, th, 'q10');
  [0, 1].forEach(k => { cell(q('q10'), k + '|0', [th.phi[k]], { E5: H.phi[k], 'N_k': 5 * th.phi[k], 'đảo': th.phi[1 - k] }); cell(q('q10'), k + '|1', [th.mu[k]], { E5: H.mu[k], E6: th.mu[k] * th.phi[k], 'đảo': th.mu[1 - k] }); });
  near(H.mu[0], 2.5, 1e-9, 'q10 lời giải'); near(H.mu[1], 15, 1e-9, 'q10 lời giải'); }
{ const x = [1, 3, 5], t = [1, .5, .5], n = 2, m = sum(x.map((a, i) => a * t[i])) / n, v = c => sum(x.map((a, i) => t[i] * (a - c) ** 2)); has(q('q11'), 'x = 1, 3, 5', '1; 0.5; 0.5', 'μ_{1} = 1');
  cell(q('q11'), '0|0', [m], { 'không trọng số': 3, E6: m * 2 / 3 }); cell(q('q11'), '0|1', [v(m) / n], { 'E7 μ cũ': v(1) / n, E6: v(m) / 3, 'không trọng số': ml.variance(x), E8: Math.sqrt(v(m) / n) }); near(v(1) / n, 5, 1e-9, 'q11 số sai'); }
/* ---------- q17, q18, q19, q21 ---------- */
{ const T = E([4], { phi: [.5, .5], mu: [0, 10], v: [1, 25] })[0]; near(N(4, 0, 1), .00013, 5e-6, 'q17'); near(N(4, 10, 25), .0388, 5e-5, 'q17'); ok(T[1] > T[0] && right(q('q17')) === 'K-means: C1; GMM: C2', 'q17'); near(N(4, 10, 25) / N(4, 0, 1), 290, 5, 'q17 tỉ số'); }
q('q19').rows.forEach((r, i) => { const v = r.split('(')[1].replace(')', '').split(',').map(s => s.trim()), miss = 1 - sum(v.filter(a => a !== '?').map(Number)), f = v.map(a => a === '?' ? miss : +a), m = Math.max(...f);
  cell(q('q19'), i + '|0', [miss], {}); ok(f.filter(a => a > m - .02).length === 1 && q('q19').answer[i + '|1'] === 'C' + (f.indexOf(m) + 1), 'q19 hàng ' + i); });
{ const R = q('q21').code.split('\n').filter(l => /k = \d/.test(l)).map(l => l.split(/\s{2,}/).slice(-3).map(Number)), [A, B] = R, a = A.map((v, i) => v / (v + B[i])), bad = [A, B].map(r => r.map(v => v / sum(r))), p = q('q21').parts[1]; ok(R.length === 4, 'q21 đọc đề');
  [0, 1].forEach(k => bad[k].forEach((v, i) => near(v, R[2 + k][i], 5.1e-4, 'q21 bài sai'))); a.forEach((v, i) => cell(p, '0|' + i, [v], { E3: bad[0][i], E2: A[i] })); cell(p, '0|3', [ml.mean(a), ml.mean(a.map(r3))], { E3: 1 / 3 }); near(bad[0][0] + bad[1][0], .886, 5e-4, 'q21 tổng cột'); }
/* ---------- tl1 ---------- */
{ const s = q('tl1'), [e, m, v, c] = s.parts, x = [3, 4, 6, 10], th = { phi: [.75, .25], mu: [2, 8], v: [6, 6] }, T = E(x, th), n = M(x, T); has(s, 'x = 3, 4, 6, 10', 'μ = (2, 8)', 'σ² = 6', '(0.75, 0.25)');
  const noPhi = E(x, { ...th, phi: [.5, .5] }), given = [7.3891, 2.7183, .3679, .0067].map(a => 3 * a / (1 + 3 * a)); optimal(x, T, n, 'tl1');
  x.forEach((_, i) => cell(e, i + '|0', [T[i][0], given[i], r4(given[i])], i < 3 ? { E1: noPhi[i][0], E5: i < 2 ? 1 : 0 } : { 'đảo': T[i][1] })); // x = 10: mọi cách đều gần 0, ba ô kia bắt lỗi
  const T4 = T.map(t => [r4(t[0]), 1 - r4(t[0])]), T3 = T.map(t => [r3(t[0]), 1 - r3(t[0])]), n4 = M(x, T4), n3 = M(x, T3);
  cell(m, '0|0', [n.phi[0], n4.phi[0], n3.phi[0]], { E1: M(x, noPhi).phi[0], E5: .5 }); [0, 1].forEach(k => cell(m, '0|' + (k + 1), [n.mu[k], n4.mu[k], n3.mu[k]], { E6: n.mu[k] * n.phi[k], E1: M(x, noPhi).mu[k], E5: [3.5, 8][k] }));
  const V = (k, mu, d, TT) => sum(x.map((a, i) => TT[i][k] * (a - mu) ** 2)) / d; [0, 1].forEach(k => cell(v, '0|' + k, [n.v[k], V(k, [4.088, 8.222][k], sum(T4.map(t => t[k])), T4), V(k, n.mu[k], sum(T3.map(t => t[k])), T3)], { E7: V(k, th.mu[k], sum(T.map(t => t[k])), T), E6: n.v[k] * n.phi[k], E8: Math.sqrt(n.v[k]) }));
  near(V(0, 2, sum(T.map(t => t[0])), T), 5.93, .01, 'tl1 số sai'); near(L(x, th), -10.77, .005, 'tl1 L trước'); near(L(x, n), -8.82, .005, 'tl1 L sau'); ok(T[2][0] > .5 && Math.abs(6 - 8) < Math.abs(6 - 2) && c.answer[0] === 'a', 'tl1 so K-means'); }
/* ---------- tl2 ---------- */
{ const ls = q('tl2').code.split('\n'), P = [...ls[1].matchAll(/\((\d),(\d)\)/g)].map(m => [+m[1], +m[2]]), t = nums(ls[2].replace('T₁', '')), n = sum(t), mu = [0, 1].map(d => sum(P.map((p, i) => t[i] * p[d])) / n), S = (a, b, dv = n, c = mu) => sum(P.map((p, i) => t[i] * (p[a] - c[a]) * (p[b] - c[b]))) / dv, [A, B] = q('tl2').parts; ok(P.length === 4 && t.length === 4, 'tl2 đọc đề');
  cell(A, '0|0', [n / 4], { 'chia 3 điểm': 2 / 3 }); [0, 1].forEach(d => cell(A, '0|' + (d + 1), [mu[d]], { E6: mu[d] * n / 4, 'bỏ T': ml.mean(P.map(p => p[d])) }));
  [[0, 0], [0, 1], [1, 1]].forEach(([a, b], j) => cell(B, '0|' + j, [S(a, b)], { E6: S(a, b, 4) })); near(S(0, 0) * S(1, 1) - S(0, 1) ** 2, 2, 1e-9, 'tl2 định thức'); }

/* ---------- nâng cao ---------- */
{ const x = [1, 3, 8]; let th = { phi: [.3, .7], mu: [2, 2], v: [4, 4] }; const p = q('q22').parts[0], n = M(x, E(x, th)); has(q('q22'), 'x = 1, 3, 8', '(0.3, 0.7)');
  cell(p, '0|0', [E(x, th)[2][0]], { 'bằng nhau': .5 }); cell(p, '0|1', [n.mu[0]], { 'giữ nguyên': 2, E6: 1.2 }); cell(p, '0|2', [n.mu[1]], { E6: 2.8 }); cell(p, '0|3', [n.v[0]], { E7: 38 / 3, 'chia n−1': 13, E6: 2.6 });
  for (let t = 0; t < 200; t++) th = M(x, E(x, th)); ok(Math.abs(th.mu[0] - th.mu[1]) < 1e-9 && Math.abs(th.phi[0] - .3) < 1e-9, 'q22 200 vòng vẫn trùng'); }
[5, 2.5, .5].forEach((v, i) => { const f = s => E([3], { phi: [.5, .5], mu: [1, 6], v: [s, s] })[0][0]; cell(q('q23').parts[0], i + '|0', [f(v), 1 / (1 + [.6065, .3679, .0067][i])], { E4: f(v / 2), 'đảo': 1 - f(v), E5: 1 }); });
near(E([3], { phi: [.5, .5], mu: [1, 6], v: [.01, .01] })[0][0], 1, 1e-9, 'q23 giới hạn');
{ // q24: L không giảm; LB(θ) = Q(θ|θ) có thể giảm (docs/08)
  let s = 7, up = 0, lbDown = 0, runs = 0; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
  for (let r = 0; r < 1000; r++) { const x = Array.from({ length: 6 }, () => rnd() * 12), i = Math.floor(rnd() * 6), j = (i + 1 + Math.floor(rnd() * 5)) % 6; let th = { phi: [.5, .5], mu: [x[i], x[j]], v: [1, 4] }, l = -Infinity, b = -Infinity, down = false;
    for (let t = 0; t < 15 && Math.min(...th.v) > 1e-3; t++) { const T = E(x, th), l2 = L(x, th), b2 = Qf(x, T, th); if (l2 < l - 1e-7) up++; if (b2 < b - 1e-7) down = true; l = l2; b = b2; th = M(x, T); } runs++; if (down) lbDown++; }
  ok(up === 0, 'q24: L từng giảm ' + up + ' lần'); ok(lbDown > 0, 'LB không giảm lần nào, trái ghi chú docs/08'); const l = nums(q('q24').stem.split('\n')[1].replace(/→/g, ' ')); ok(l.length === 4 && l[2] < l[1], 'q24 dãy có chỗ giảm'); }
{ const x = [1, 5], p = q('q25').parts[1]; const th = M(x, [[1], [1]]); cell(p, '0|0', [sum(x.map(a => a * a)) / 2], { 'đúng': th.v[0] }); cell(p, '0|1', [th.v[0]], { 'n−1': 8, 'μ cũ': 13 }); }
{ const x = [1, 2, 4, 9], t = M(x, [[1, 0], [1, 0], [1, 0], [0, 1]]); ok(t.mu[1] === 9 && t.v[1] === 0 && t.phi[1] === .25, 'q26'); near(ml.mean(x), 4, 1e-9, 'q26 d'); near(ml.variance(x), 9.5, 1e-9, 'q26 d'); const l = [1, .1, .001, 1e-9].map(v => L(x, { phi: [.75, .25], mu: [7 / 3, 9], v: [1.56, v] })); ok(l.every((a, i) => !i || a > l[i - 1]), 'q26 L tăng khi σ² → 0'); }
{ const T = E([-6, -1, 1, 6], { phi: [.5, .5], mu: [0, 0], v: [1, 100] }); ok(T.map(t => t[0] > t[1] ? 'C1' : 'C2').join(', ') === right(q('q27')), 'q27'); near(N(1, 0, 1), .242, 5e-5, 'q27'); near(N(1, 0, 100), .0397, 5e-5, 'q27'); near(N(6, 0, 1), 6e-9, 1e-10, 'q27'); near(N(6, 0, 100), .0333, 5e-5, 'q27'); }
near(L([1, 5, 12], { phi: [.3, .7], mu: [2, 9], v: [1, 4] }), L([1, 5, 12], { phi: [.7, .3], mu: [9, 2], v: [4, 1] }), 1e-12, 'q28');
{ // tl3
  const h = [3, 3, 2, 0], B = (t, a) => t ** a * (1 - t) ** (3 - a), T = h.map(a => { const p = B(2 / 3, a), r = B(1 / 3, a); return p / (p + r); }), up = W => sum(h.map((a, i) => W[i] * a)) / (3 * sum(W)), [e, , m] = q('tl3').parts, U = T.map(a => 1 - a); has(q('tl3'), 'h = 3, 3, 2, 0', '(2/3, 1/3)');
  [T[0], T[2], T[3]].forEach((t, i) => cell(e, i + '|0', [t], { 'chưa chuẩn hóa': B(2 / 3, [3, 2, 0][i]) / 2, 'đảo': 1 - t, E5: t > .5 ? 1 : 0 })); const T3 = T.map(r3), U3 = T3.map(a => 1 - a);
  cell(m, '0|0', [sum(T) / 4, sum(T3) / 4], { E5: .75 }); cell(m, '0|1', [up(T), up(T3)], { E5: 8 / 9, 'thiếu 3': 3 * up(T), 'chia M': up(T) * sum(T) / 4, 'chưa cập nhật': 2 / 3 }); cell(m, '0|2', [up(U), up(U3)], { E5: 0, 'thiếu 3': 3 * up(U), 'chia M': up(U) * sum(U) / 4, 'chưa cập nhật': 1 / 3 });
  const G = (W, t) => sum(h.map((a, i) => W[i] * (a * ln(t) + (3 - a) * ln(1 - t)))); [[T, up(T)], [U, up(U)]].forEach(([W, t]) => ok(G(W, t) > G(W, t + 1e-3) && G(W, t) > G(W, t - 1e-3), 'tl3 cực đại Q')); near(up(T), 20 / 23, 1e-12, 'tl3 phân số'); near(up(U), 4 / 13, 1e-12, 'tl3 phân số'); near(sum(T) / 4, 23 / 36, 1e-12, 'tl3 phân số'); }
{ // tl4: σ² và φ cố định
  const x = [0, 4], th = { phi: [.5, .5], mu: [1, 3], v: [1, 1] }, T = E(x, th), n = { ...th, mu: M(x, T).mu }, [, c, l] = q('tl4').parts, a = 2 * ln(.5 * .3989 * (.6065 + .0111)), b = 2 * ln(.5 * .3989 * (Math.exp(-(.0719 ** 2) / 2) + Math.exp(-(3.9281 ** 2) / 2)));
  cell(c, '0|0', [T[0][0], 54.598 / 55.598], { E4: 1 / (1 + Math.exp(-8)), E5: 1 }); cell(c, '0|1', [n.mu[0], 4 * r4(T[1][0])], { E5: 0, E6: n.mu[0] / 2 }); cell(c, '0|2', [n.mu[1], 4 * r4(T[1][1])], { E5: 4, E6: n.mu[1] / 2 });
  cell(l, '0|0', [L(x, th), a], { 'quên φ': L(x, th) + 2 * Math.LN2, 'một điểm': L(x, th) / 2, 'quên 1/√2π': 2 * ln(.5 * .6176) }); cell(l, '0|1', [L(x, n), b], { 'quên φ': L(x, n) + 2 * Math.LN2, 'một điểm': L(x, n) / 2 }); near(L(x, th) + 2 * Math.LN2, -2.80, .005, 'tl4 số sai'); near(L(x, n) - L(x, th), .96, .005, 'tl4 mức tăng');
  let t = th; for (let i = 0; i < 100; i++) t = { ...th, mu: M(x, E(x, t)).mu }; ok(t.mu[0] > 1e-6 && t.mu[1] < 4 - 1e-6 && t.mu[0] < n.mu[0], 'tl4: điểm bất động ' + t.mu); }
done();
