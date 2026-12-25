/* Kiểm đáp án Bài 10:  node web/tools/check-ch10.js
   Đáp án đọc từ web/data/ch10.js; số liệu đề lấy từ stem/code khi phân tích được, còn lại có phép kiểm rằng đề chứa đúng số đó. */
'use strict';
const ml = require('./ml.js');
const { ok, near, cell, done } = ml.checker();
const Q = ml.lesson('ch10'), q = n => Q['ch10-' + n];
const { sum, mean, variance } = ml, r4 = x => +x.toFixed(4), prod = a => a.reduce((x, y) => x * y, 1);
const N = (x, m, v) => Math.exp(-((x - m) ** 2) / (2 * v)) / Math.sqrt(2 * Math.PI * v);
const has = (qq, ...ss) => ss.forEach(s => ok((qq.stem + '\n' + (qq.code || '')).includes(s), qq.id + ': đề không còn chứa "' + s + '"'));
const ans = qq => qq.options.find(o => o.id === qq.answer[0]).text;
const grid = (f, a, b) => { for (let k = 0; k < 60; k++) { const c = a + (b - a) / 3, d = b - (b - a) / 3; f(c) < f(d) ? a = c : b = d; } return (a + b) / 2; }; // cực đại của hàm một đỉnh
const root = (f, a, b) => { ok(f(a) * f(b) < 0, 'chia đôi: hai đầu phải trái dấu'); for (let k = 0; k < 80; k++) { const m = (a + b) / 2; f(a) * f(m) <= 0 ? b = m : a = m; } return (a + b) / 2; };
const rows = code => { const [h, ...rs] = code.trim().split('\n').map(l => l.trim().split(/\s+/)); return rs.map(r => { ok(r.length === h.length, 'dòng lệch cột: ' + r); return Object.fromEntries(h.map((k, i) => [k, r[i]])); }); };
/* GNB một đường: điểm g từ các mảng thuộc tính của một lớp. */
const g = (z, cols, phi, dd = 0) => Math.log(phi) + sum(cols.map((c, j) => Math.log(N(z[j], mean(c), variance(c, dd)))));
const post = s => { const m = Math.max(...s), e = s.map(x => Math.exp(x - m)); return e.map(x => x / sum(e)); };

/* ---------- số liệu trong thẻ kiến thức ---------- */
near(40 / 70, .571, 5e-4, 'thẻ 1'); near(.8 * .25 + .2 * .75, .35, 1e-9, 'thẻ 3'); near(.2 / .35, .571, 5e-4, 'thẻ 3');
near(.5 * N(0, 0, 1) + .5 * N(0, 3, 1), .202, 5e-4, 'thẻ 5'); near(N(0, 3, 1), .004, 5e-4, 'thẻ 5');
near(.5 ** 2 * .8, .2, 1e-9, 'thẻ 6'); near(.9 ** 2 * .2, .162, 1e-9, 'thẻ 6'); near(variance([1, 2, 6]), 4.67, .005, 'thẻ 7');
near(Math.log(.5 * N(1, 0, 1)), -2.112, 6e-4, 'thẻ 8 A'); near(Math.log(.5 * N(1, 4, 4)), -3.43, 6e-4, 'thẻ 8 B'); near(.8 ** 2 * .2, .128, 1e-9, 'thẻ 9');

/* ---------- xác suất, Bayes ---------- */
{ // q02
  const n = q('q02').code.split('\n').slice(1).map(l => l.trim().split(/\s+/).slice(-2).map(Number)), [[ab, a_], [b_, o]] = n; ok(ab + a_ + b_ + o === 100, 'q02 tổng 100');
  const A = ab + a_, B = ab + b_;
  cell(q('q02'), '0|0', [ab / 100], { 'P(A|B)': ab / B, 'nhân biên': A * B / 1e4 }); cell(q('q02'), '1|0', [ab / B], { S1: ab / A, 'đồng thời': ab / 100 });
  cell(q('q02'), '2|0', [ab / A], { S1: ab / B }); cell(q('q02'), '3|0', [(A + B - ab) / 100], { S2: (A + B) / 100 });
}
near(.5 * .4, .2, 1e-9, 'q03 a'); near(.5 * .6, .3, 1e-9, 'q03 b'); near(.5 + .4 - .2, .7, 1e-9, 'q03 d');
has(q('q04'), 'P(C) = 0.5', 'P(B | C) = 0.4', 'P(A | B, C) = 0.3');
cell(q('q04'), '0|0', [.3 * .4], { 'thiếu P(B|C)': .3, 'nhân cả P(C)': .06 }); cell(q('q04'), '1|0', [.3 * .4 * .5], { 'quên P(C)': .12, 'thiếu P(B|C)': .15 });
{ // q05: vét cạn bảng đồng thời 8 ô
  let pab = 0, pa = 0, pb = 0; for (const c of [0, 1]) for (const a of [0, 1]) for (const b of [0, 1]) { const t = c ? .8 : .2, p = .5 * (a ? t : 1 - t) * (b ? t : 1 - t); if (a && b) pab += p; if (a) pa += p; if (b) pb += p; }
  near(pab, .34, 1e-9, 'q05'); near(pa * pb, .25, 1e-9, 'q05 tích biên'); near(pab / pb, .68, 1e-9, 'q05 P(A|B)'); ok(ans(q('q05')).startsWith('P(A, B) = 0.34') && ans(q('q05')).includes('không độc lập'), 'q05 đáp án');
}
{ // q06
  has(q('q06'), '2%', '95%', '10%'); const e = .95 * .02 + .1 * .98;
  cell(q('q06'), '0|0', [e], { 'chỉ hàng lỗi': .019, 'cộng thẳng': 1.05, 'quên trọng số': .525 }); cell(q('q06'), '1|0', [.019 / e, r4(.019) / .117], { S1: .95, S4: .95 / 1.05, S5: .019 });
}

/* ---------- Gauss, GMM ---------- */
near(N(0, 0, .01), 3.99, .005, 'q10');
{ // q12
  has(q('q12'), 'φ = 0.3', 'N(0, 1)', 'N(4, 4)', 'x = 2'); const a = N(2, 0, 1), b = N(2, 4, 4), b16 = N(2, 4, 16), d = .3 * a + .7 * b, a2 = .3989 * .1353, b2 = .3989 / 2 * .6065, d2 = .3 * r4(a2) + .7 * r4(b2);
  cell(q('q12'), '0|0', [d, d2], { S9: (a + b) / 2, 'đảo φ': .7 * a + .3 * b, S7: .3 * a + .7 * b16, 'cộng thẳng': a + b });
  cell(q('q12'), '1|0', [.3 * a / d, .3 * r4(a2) / d2, .0162 / .1009], { S9: a / (a + b), 'đảo φ': .7 * a / (.7 * a + .3 * b), S7: .3 * a / (.3 * a + .7 * b16), 'tiên nghiệm': .3, S5: .3 * a });
}

/* ---------- MLE, MAP ---------- */
{ // q14
  has(q('q14'), '0.2', '0.5, h', '0.8', '0.3, 0.6, 0.1', 'ngửa, ngửa, sấp, ngửa'); const p = [.2, .5, .8], pr = [.3, .6, .1], L = p.map(x => x * x * (1 - x) * x), J = L.map((x, i) => x * pr[i]), s = sum(J);
  L.forEach((l, i) => { cell(q('q14'), i + '|0', [l], { 'nhân C(4,3)': 4 * l, 'đảo ngửa sấp': i === 1 ? -1 : (1 - p[i]) ** 3 * p[i] }); cell(q('q14'), i + '|1', [J[i] / s, r4(J[i]) / sum(J.map(r4))], { S5: J[i], ...(i === 0 ? {} : { S4: L[i] / sum(L) }) }); }); // h1: S4 tình cờ cho 0.037, gần đáp án; h2, h3 bắt được
  const top = a => 'h' + (a.indexOf(Math.max(...a)) + 1); ok(q('q14').answer['3|0'] === top(L) && q('q14').answer['3|1'] === top(J), 'q14 lựa chọn'); ok(top(L) !== top(J), 'q14 MLE khác MAP');
}
{ // q17
  const D = q('q17').stem.match(/\{([\d, ]+)\}/)[1].split(', ').map(Number), v = variance(D), sd = Math.sqrt(v);
  cell(q('q17'), '0|0', [mean(D)], { 'trung vị': D[2] }); cell(q('q17'), '1|0', [v], { S8: variance(D, 1), S7: sd });
  const ll = (m, s2) => sum(D.map(x => Math.log(N(x, m, s2)))); near(grid(m => ll(m, 3), 0, 10), mean(D), 1e-4, 'q17 μ dò cực đại'); near(grid(s => ll(5, s), .5, 30), v, 1e-4, 'q17 σ² dò cực đại');
}
{ // q32
  has(q('q32'), '6θ(1 − θ)'); q('q32').rows.forEach((r, i) => { const [h, t] = r.match(/\d+/g).map(Number), lp = x => h * Math.log(x) + t * Math.log(1 - x), map = grid(x => lp(x) + Math.log(6 * x * (1 - x)), .001, .999);
    near(map, (h + 1) / (h + t + 2), 1e-5, 'q32 công thức'); cell(q('q32'), i + '|0', [grid(lp, .001, .999), h / (h + t)], { 'dùng MAP': map }); cell(q('q32'), i + '|1', [map, (h + 1) / (h + t + 2)], { N3: (h + 2) / (h + t + 4), MLE: h / (h + t) }); });
}
{ // q35
  const x = q('q35').stem.match(/i\.i\.d\.: ([\d, ]+)\./)[1].split(', ').map(Number), ll = l => sum(x.map(v => Math.log(l * Math.exp(-l * v)))), l = grid(ll, .01, 5);
  cell(q('q35'), '0|0', [l, x.length / sum(x)], { 'bằng trung bình': mean(x), 'quên n': 1 / sum(x) }); cell(q('q35'), '1|0', [ll(l), 4 * -1.0986 - 4], { 'λ = 3': ll(3), 'log10': ll(l) / Math.LN10, 'quên −λΣx': 4 * Math.log(l) });
}
{ // tl3
  const P = q('tl3').parts, x = q('tl3').stem.match(/4 bài: ([\d, ]+)\./)[1].split(', ').map(Number); has(q('tl3'), 'σ² = 4', 'μ_{0} = 2', 'τ² = 1');
  const map = (d, s2, m0, t2) => grid(m => sum(d.map(v => Math.log(N(v, m, s2)))) + Math.log(N(m, m0, t2)), -20, 20), x16 = [...x, ...x, ...x, ...x];
  cell(P[1], '0|0', [mean(x)], { MAP: 4 }); cell(P[1], '0|1', [map(x, 4, 2, 1)], { MLE: 6, 'σ thay σ²': (4 * 6 / 2 + 2) / (4 / 2 + 1), 'quên n': (6 / 4 + 2) / (1 / 4 + 1) });
  cell(P[1], '1|0', [mean(x16)], {}); cell(P[1], '1|1', [map(x16, 4, 2, 1)], { MLE: 6, 'trung bình cộng': 4 }); near(map(x, 4, 2, 1e7), 6, 1e-3, 'tl3 τ² → ∞');
}

/* ---------- Gaussian Naïve Bayes ---------- */
{ // q19
  const [A, B] = [...q('q19').stem.matchAll(/\{([\d, ]+)\}/g)].map(m => m[1].split(', ').map(Number)), P = q('q19').parts, n = A.length + B.length, z = 4; has(q('q19'), 'z = 4');
  [A, B].forEach((c, i) => { const f = c.length / n; cell(P[0], i + '|0', [f], { 'lớp đều': .5 }); cell(P[0], i + '|1', [mean(c)], {}); cell(P[0], i + '|2', [variance(c)], { S8: variance(c, 1), ...(i ? { S7: 2 } : {}) });
    cell(P[0], i + '|3', [g([z], [c], f), Math.log(+f.toFixed(4)) - (z - mean(c)) ** 2 / 2 / variance(c) - .5 * r4(Math.log(2 * Math.PI * variance(c)))], { S4: g([z], [c], 1), S8: g([z], [c], f, 1) }); });
  const w = f => g([z], [A], f ? A.length / n : 1) > g([z], [B], f ? B.length / n : 1) ? 'A' : 'B'; ok(ans(P[1]) === `MAP: ${w(1)}; likelihood: ${w(0)}`, 'q19 lựa chọn');
}
{ const C = 3, n = 4; ok(+ans(q('q21')) === 2 * C * n + C - 1, 'q21'); const o = q('q21').options.map(x => +x.text); ok(o.includes(C * n + C * n * (n + 1) / 2 + C - 1) && o.includes(C * n + n + C - 1) && o.includes(2 * C * n + C), 'q21 nhiễu đúng lý do'); }
ok(variance([3, 3, 3]) === 0, 'q22');
{ // q29
  const [A, B] = [...q('q29').stem.matchAll(/\{([\d, ]+)\}/g)].map(m => m[1].split(', ').map(Number)), z = 6.5, P = q('q29').parts[1], e = c => -((z - mean(c)) ** 2) / 2 / variance(c); has(q('q29'), 'A: 5, 1', 'B: 6, 16', 'A = -1.125', 'B = -0.008');
  near(variance(A), 1, 0, 'q29 A'); near(variance(B), 16, 0, 'q29 B'); near(e(A), -1.125, 1e-9, 'q29 A'); near(e(B), -.008, 5e-4, 'q29 B');
  [A, B].forEach((c, i) => cell(P, i + '|0', [g([z], [c], .5)], { S11: e(c) + Math.log(.5), S4: g([z], [c], 1), 'quên ½': e(c) + Math.log(.5) - Math.log(2 * Math.PI * variance(c)) }));
  ok(g([z], [A], .5) > g([z], [B], .5) && e(A) < e(B), 'q29 kết luận đảo');
}
{ // tl1
  const T = rows(q('tl1').code), P = q('tl1').parts, z = [8, 3], K = ['A', 'B'], cols = K.map(k => ['Giờ_học', 'Bài_tập'].map(a => T.filter(r => r.Lớp === k).map(r => +r[a]))), f = K.map(k => T.filter(r => r.Lớp === k).length / T.length); has(q('tl1'), 'Giờ học 8, Bài tập 3');
  K.forEach((_, i) => { cell(P[0], i + '|0', [f[i]], {}); [0, 1].forEach(j => { cell(P[0], i + '|' + (1 + 2 * j), [mean(cols[i][j])], {}); cell(P[0], i + '|' + (2 + 2 * j), [variance(cols[i][j])], { S8: variance(cols[i][j], 1) }); }); cell(P[1], i + '|0', [g(z, cols[i], f[i])], { S4: g(z, cols[i], 1), S8: g(z, cols[i], f[i], 1) }); });
  const s = dd => K.map((_, i) => g(z, cols[i], f[i], dd)), nop = post(K.map((_, i) => g(z, cols[i], 1)))[0]; near(nop, .531, 5e-4, 'tl1 số sai trong lời giải');
  cell(P[2], '0|0', [post(s(0))[0], 1 / (1 + Math.exp(-4.75 + 3.94))], { S4: nop, S8: post(s(1))[0] });
}
{ // q30, q31
  has(q('q30'), 'N(1, 1)', 'N(5, 1)'); [.5, .8].forEach((f, i) => { const t = root(x => Math.log(f * N(x, 1, 1)) - Math.log((1 - f) * N(x, 5, 1)), 0, 9); cell(q('q30'), i + '|0', [t, 3 + Math.log(f / (1 - f)) / 4], i ? { N1: 6 - t, 'quên chia': 3 + Math.log(4), 'bỏ tiên nghiệm': 3 } : {}); });
  has(q('q31'), 'N(2, 1)', 'N(2, 9)'); const d = x => N(x, 2, 1) - N(x, 2, 9), a = root(d, -3, 2), b = root(d, 2, 7); ok(ans(q('q31')) === `${a.toFixed(2)} < x < ${b.toFixed(2)}` && d(2) > 0 && d(0) < 0, 'q31 ' + a + ' ' + b); near(N(2, 2, 1) / N(2, 2, 9), 3, 1e-9, 'q31 tỉ số tại tâm');
}
{ // q36
  const L = q('q36').code.split('\n').map(l => [...l.matchAll(/\(\s*(-?\d),\s*(-?\d)\)/g)].map(m => [+m[1], +m[2]])), P = q('q36').parts[0]; ok(L.every(l => l.length === 4), 'q36 đọc đủ điểm');
  const S = L.map(l => { const a = l.map(p => p[0]), b = l.map(p => p[1]), c = mean(l.map(p => (p[0] - mean(a)) * (p[1] - mean(b)))); near(variance(a), variance(b), 1e-9, 'q36 hai phương sai bằng nhau'); return { m: [mean(a), mean(b)], v: variance(a), c, a, b }; });
  S.forEach((s, i) => { cell(P, i + '|0', [s.m[0]], {}); cell(P, i + '|1', [s.m[1]], {}); cell(P, i + '|2', [s.v], { S8: variance(s.a, 1) }); cell(P, i + '|3', [s.c], { 'n−1': s.c * 4 / 3, 'sai dấu': -s.c, 'tương quan': s.c / s.v }); });
  const full = (p, s) => { const det = s.v ** 2 - s.c ** 2; return -.5 * (s.v * (p[0] ** 2 + p[1] ** 2) - 2 * s.c * p[0] * p[1]) / det - .5 * Math.log(det); };
  L.forEach((l, i) => l.forEach(p => { near(post(S.map(s => g(p, [s.a, s.b], .5)))[0], .5, 1e-9, 'q36 GNB hòa'); ok(full(p, S[i]) > full(p, S[1 - i]), 'q36 Σ đầy đủ phân đúng ' + p); }));
}
{ // q18: chạy chính đoạn Python với đáp án đúng, và với từng lựa chọn sai
  const cp = require('child_process'), qq = q('q18'), key = Object.fromEntries(qq.blanks.map(b => [b.id, b.answer])), fill = o => qq.code.replace(/\{\{(\w+)\}\}/g, (_, b) => o[b]);
  const run = o => fill(o) + '\n_f = lambda v: [float(x) for x in np.ravel(v)]\nX=np.array([[6,3],[8,3],[6,7],[8,7],[3,2],[7,4.]]);y=np.array(list("AAAABB"))\n' +
    'def _s(z):\n    m=fit(X,y);r={}\n    for c,(phi,mu,var) in m.items():\n        ll=-(z-mu)**2/(2*var)-' + o.b4 + '\n        r[c]=float(ll.sum()+' + o.b5 + ')\n    return r\n' +
    'try:\n    print(json.dumps([_s(np.array([8,3.])),str(predict(fit(X,y),np.array([8,3.])))]))\nexcept Exception as e: print("null")\n';
  const py = o => { const r = cp.spawnSync('python', ['-c', 'import json\n' + run(o)], { encoding: 'utf8' }); return r.error || r.status ? undefined : JSON.parse(r.stdout); };
  const right = py(key);
  if (right === undefined) console.log('(bỏ qua phép chạy Python của q18: không có python hoặc numpy)');
  else { near(right[0].A, q('tl1').parts[1].answer['0|0'], .005, 'q18 điểm A'); near(right[0].B, q('tl1').parts[1].answer['1|0'], .005, 'q18 điểm B'); ok(right[1] === 'A', 'q18 dự đoán');
    qq.blanks.forEach(b => b.choices.filter(c => c !== b.answer).forEach(c => { const r = py({ ...key, [b.id]: c }); ok(r === null || Math.abs(r[0].A - right[0].A) > 1e-6 || Math.abs(r[0].B - right[0].B) > 1e-6, 'q18 lựa chọn sai vẫn cho kết quả đúng: ' + c); })); }
}

/* ---------- Multinomial Naïve Bayes ---------- */
{ // q23
  const T = rows(q('q23').code), w = ['bóng', 'đội', 'giá'], c = w.map(k => sum(T.map(r => +r[k]))), d = w.map(k => T.filter(r => +r[k] > 0).length);
  c.forEach((x, i) => cell(q('q23'), i + '|0', [x / sum(c)], { S13: d[i] / sum(d), 'chia số văn bản': x / 3, 'làm trơn': i === 1 ? -1 : (x + 1) / (sum(c) + 3) }));
}
{ // q25
  const t = [[.5, .3, .2], [.2, .3, .5]], f = [.4, .6], z = [2, 1, 1], s = t.map((a, i) => f[i] * prod(a.map((p, j) => p ** z[j]))), no = t.map((a, i) => f[i] * prod(a)), nf = s.map((x, i) => x / f[i]); has(q('q25'), '(0.5, 0.3, 0.2)', '(0.2, 0.3, 0.5)', 'φ_{A} = 0.4', 'z = (2, 1, 1)');
  s.forEach((x, i) => { cell(q('q25'), i + '|0', [1000 * x], { S12: 1000 * no[i], S4: 1000 * nf[i], 'hệ số Γ': 12000 * x }); cell(q('q25'), i + '|1', [x / sum(s)], { S12: no[i] / sum(no), S4: nf[i] / sum(nf) }); }); ok(s[0] > s[1] && no[0] < no[1], 'q25 bỏ số mũ thì đổi lớp');
}
{ // tl2
  const T = rows(q('tl2').code), w = ['bóng', 'đội', 'giá', 'vốn'], z = [1, 0, 1, 1], K = ['T', 'K'], P = q('tl2').parts, c = K.map(k => w.map(a => sum(T.filter(r => r.Lớp === k).map(r => +r[a])))), f = K.map(k => T.filter(r => r.Lớp === k).length / T.length); has(q('tl2'), 'bóng 1, đội 0, giá 1, vốn 1');
  const th = al => c.map(r => r.map(x => (x + al) / (sum(r) + al * 4))), sc = (t, F) => { const s = t.map((r, i) => F[i] * prod(r.map((p, j) => p ** z[j]))); return s.map(x => x / sum(s)); };
  c.forEach((r, i) => r.forEach((x, j) => cell(P[0], i + '|' + j, [(x + 1) / 12], { 'không làm trơn': x / 8, 'quên V': (x + 1) / 8 })));
  const p = sc(th(1), f), wf = sc(th(1), [.5, .5]); [0, 1].forEach(i => cell(P[1], i + '|0', [p[i], sc(th(1).map(r => r.map(x => +x.toFixed(3))), f)[i]], { S16: wf[i], 'tiên nghiệm': f[i] })); near(wf[1], .667, 5e-4, 'tl2 số sai trong lời giải'); near(sum(c[0]), sum(c[1]), 0, 'tl2 hai lớp cùng số từ');
  ok(c.every(r => prod(r.map((x, j) => x ** z[j])) === 0), 'tl2 không làm trơn: cả hai bằng 0');
}
{ // q33
  has(q('q33'), 'P(Rủi ro) = 0.2', '= 0.6', '= 0.2.'); const b = k => .2 * .6 ** k / (.2 * .6 ** k + .8 * .2 ** k), P = q('q33').parts[0];
  [1, 2].forEach((k, i) => cell(P, i + '|0', [b(k)], { S4: .6 ** k / (.6 ** k + .2 ** k), S5: .2 * .6 ** k, 'ô kia': b(3 - k) })); ok(b(1) < .5 && b(2) > .5, 'q33 đổi quyết định');
}
{ // q37
  has(q('q37'), '(8, 2, 0)', '(1, 3, 6)', 'φ_{A} = 1/3'); const c = [[8, 2, 0], [1, 3, 6]], s = al => c.map((r, i) => (i ? 2 : 1) / 3 * ((r[0] + al) / (10 + 3 * al)) ** 2), near4 = (a, b, m) => near(a, b, 6e-4, m);
  near4(s(1)[0], .160, 'q37'); near4(s(1)[1], .016, 'q37'); near4(s(1e9)[0], .037, 'q37'); near4(s(1e9)[1], .074, 'q37'); ok(s(1)[0] > s(1)[1] && s(1e9)[0] < s(1e9)[1], 'q37 đổi lựa chọn');
}
{ let a = .5, b = .5; for (let i = 0; i < 200; i++) { a *= .02; b *= .01; } ok(a === 0 && b === 0, 'q38 tích về 0'); near(Math.log(.5) + 200 * Math.log(.02), -783, .5, 'q38 log A'); near(Math.log(.5) + 200 * Math.log(.01), -922, .5, 'q38 log B'); }
done();
