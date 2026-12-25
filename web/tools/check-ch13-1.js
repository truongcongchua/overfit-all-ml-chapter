/* Kiểm đáp án Bài 13.1:  node web/tools/check-ch13-1.js
   Đề và đáp án đọc từ web/data/ch13-1.js (bảng trong trường code được phân tích lại), không chép tay. */
'use strict';
const ml = require('./ml.js');
const { ok, near, cell, done } = ml.checker();
const Q = ml.lesson('ch13-1'), q = n => Q['ch13-1-' + n];
const { sum } = ml, r4 = x => +x.toFixed(4), range = n => [...Array(n).keys()];
const part = (n, i) => Object.assign({ id: 'ch13-1-' + n + '#' + (i + 1) }, q(n).parts[i]);
/* Dòng chữ -> mảng ô; ngăn bằng từ 2 khoảng trắng trở lên hoặc 1 khoảng trắng. */
const lines = (code, sep = /\s+/) => code.trim().split('\n').map(l => l.trim().split(sep));
const nums = s => s.match(/\d+/g).map(Number);
const setEq = (a, s) => ok([...a].sort((x, y) => x - y).join() === nums(s).sort((x, y) => x - y).join(), 'tập ' + a + ' khác đáp án ' + s);

/* ---------- AdaBoost: hai đường tính ---------- */
const alpha = e => 0.5 * Math.log((1 - e) / e);
/* Đường 1: đúng công thức slide tr.43, chuẩn hóa bằng Z. wrong là tập chỉ số (từ 0) bị đoán sai. */
function round(D, wrong) {
  const bad = new Set(wrong), e = sum(D.filter((_, i) => bad.has(i))), a = alpha(e);
  const raw = D.map((d, i) => d * Math.exp(bad.has(i) ? a : -a)), Z = sum(raw);
  return { e, a, raw, Z, D: raw.map(x => x / Z) };
}
/* Đường 2: công thức rút gọn D/(2ε), D/(2(1−ε)). */
const quick = (D, wrong) => { const e = sum(wrong.map(i => D[i])); return D.map((d, i) => wrong.includes(i) ? d / (2 * e) : d / (2 * (1 - e))); };
function both(D, wrong, m) {
  const r = round(D, wrong), k = quick(D, wrong);
  r.D.forEach((d, i) => near(d, k[i], 1e-12, m + ': hai cách cập nhật D')); near(sum(r.D), 1, 1e-12, m + ': tổng D');
  near(sum(wrong.map(i => r.D[i])), 0.5, 1e-12, m + ': mẫu sai chiếm 1/2'); near(r.Z, 2 * Math.sqrt(r.e * (1 - r.e)), 1e-12, m + ': Z');
  return r;
}
const wrongAlpha = e => ({ 'S2 quên 1/2': 2 * alpha(e), 'S3 log2': alpha(e) / Math.LN2, 'S3 log10': alpha(e) / Math.LN10, 'S4 đảo tỉ số': -alpha(e) });

/* Slide tr.45–47: 0.30/0.42, 0.21/0.65, 0.14/0.92. Mẫu 0–2 h1 sai; 3–5 h2 sai; 6–8 h3 sai. */
{ let D = Array(10).fill(0.1); [[0, 1, 2], [3, 4, 5], [6, 7, 8]].forEach((w, t) => { const r = both(D, w, 'tr.45-47'); near(r.e, [0.30, 0.21, 0.14][t], 0.005, 'tr.45-47 ε'); near(r.a, [0.42, 0.65, 0.92][t], 0.005, 'tr.45-47 α'); D = r.D; }); }

/* q02: áp đúng quy ước ghi trong đề */
range(4).forEach(i => { const p = k => parseFloat(q('q02').given[i + '|' + k]), tr = p(0), va = p(1);
  const c = [tr > 20 && Math.abs(va - tr) <= 3 && 'BIAS', tr < 5 && va - tr >= 10 && 'VAR', tr <= 5 && va <= 5 && 'OK'].filter(Boolean);
  ok(c.length === 1 && c[0] === q('q02').answer[i + '|2'], 'q02 dòng ' + i); ok({ BIAS: 'GIAM_BIAS', VAR: 'GIAM_VAR', OK: 'KHONG' }[c[0]] === q('q02').answer[i + '|3'], 'q02 hướng ' + i); });

/* q05 */
{ const w = q('q05').stem.match(/w = \(([^)]+)\)/)[1].split(',').map(Number); near(sum(w), 1, 1e-12, 'q05 tổng w');
  lines(q('q05').code).slice(1).forEach((r, i) => { const h = r.slice(1).map(Number), S = ml.dot(w, h);
    cell(q('q05'), i + '|0', [Math.sign(sum(h))]); cell(q('q05'), i + '|1', [S], { 'S7 bỏ trọng số': sum(h) / 5 }); cell(q('q05'), i + '|2', [Math.sign(S)]); });
  ok(['0', '2'].every(i => q('q05').answer[i + '|0'] !== q('q05').answer[i + '|2']), 'q05: cần có dòng hai cách gộp trái nhau'); }

/* q09 */
lines(q('q09').code, /\s{2,}/).slice(1).forEach((r, i) => { const S = nums(r[1]), bad = nums(r[2]), oob = range(8).map(x => x + 1).filter(x => !S.includes(x)), n = oob.filter(x => bad.includes(x)).length;
  ok(S.length === 8, 'q09: bootstrap phải có 8 lượt'); setEq(oob, q('q09').answer[i + '|0']);
  cell(q('q09'), i + '|1', [n / oob.length, +(n / oob.length).toFixed(3)], { 'S8 chia 8': bad.length / 8, 'S8 mẫu đã học': i ? NaN : S.filter(x => bad.includes(x)).length / 8 }); });

/* q10: công thức và vét cạn n^n lần rút với n nhỏ */
{ const f = n => (1 - 1 / n) ** n; const brute = n => { let c = 0; const N = n ** n; for (let k = 0; k < N; k++) { let x = k, hit = false; for (let j = 0; j < n; j++) { if (x % n === 0) hit = true; x = Math.floor(x / n); } if (!hit) c++; } return c / N; };
  [2, 4].forEach(n => near(f(n), brute(n), 1e-12, 'q10 vét cạn n=' + n));
  [2, 4, 10].forEach((n, i) => cell(q('q10'), i + '|0', [f(n)], n > 2 ? { '1/n': 1 / n, 'có mặt': 1 - f(n), 'S18 slide 35%': i === 2 ? NaN : 0.35 } : {}));
  cell(q('q10'), '3|0', [Math.exp(-1), f(1e6)], { 'S18 35%': 0.35, 'có mặt': 1 - Math.exp(-1) }); }

/* q16 */
q('q16').rows.map(Number).forEach((e, i) => { cell(q('q16'), i + '|0', [alpha(e)], e < 0.5 ? wrongAlpha(e) : {}); cell(q('q16'), i + '|1', [Math.exp(alpha(e)), Math.exp(r4(alpha(e))), Math.sqrt((1 - e) / e)], e < 0.5 ? { 'quên 1/2': (1 - e) / e, 'S4': Math.exp(-alpha(e)) } : {}); });

/* q18 */
{ const n = 14, r = both(Array(n).fill(1 / n), [0, 1], 'q18'), A = r4(r.a), d = r4(1 / n), Z = r4(2 * d * Math.exp(A) + 12 * d * Math.exp(-A));
  cell(q('q18'), '0|0', [r.e]); cell(q('q18'), '1|0', [r.a, alpha(r4(2 / 14))], wrongAlpha(r.e)); cell(q('q18'), '2|0', [r.Z, Z], { 'không tính': 1 });
  cell(q('q18'), '3|0', [r.D[0], d * Math.exp(A) / Z], { 'S5': r.raw[0], 'S6': r.D[5] }); cell(q('q18'), '4|0', [r.D[5], d * Math.exp(-A) / Z], { 'S5': r.raw[5], 'S6': r.D[0] }); }

/* q19 */
{ const T = lines(q('q19').code).slice(1), D = T.map(r => +r[3]), w = range(5).filter(i => T[i][1] !== T[i][2]), r = both(D, w, 'q19'), a2 = r4(r.a), raw = D.map((d, i) => d * Math.exp(w.includes(i) ? a2 : -a2)), Z = r4(sum(raw));
  near(sum(D), 1, 1e-12, 'q19 tổng D2');
  cell(q('q19'), '0|0', [r.e], { 'S1 đếm': w.length / 5 }); cell(q('q19'), '1|0', [r.a], Object.assign(wrongAlpha(r.e), { 'S1': alpha(w.length / 5) }));
  range(5).forEach(i => cell(q('q19'), (i + 2) + '|0', [r.D[i], raw[i] / Z], { 'S5': r.raw[i], 'không đổi': D[i], 'S6': w.includes(i) ? D[i] / (2 * (1 - r.e)) : D[i] / (2 * r.e) })); }

/* q20 */
{ const a = [...q('q20').stem.matchAll(/α_\{\d\} = ([\d.]+)/g)].map(m => +m[1]), H = [x => x < 3, x => x < 8, x => x > 5].map(f => x => f(x) ? 1 : -1); ok(a.length === 3, 'q20 đọc α'); let flip = 0;
  q('q20').rows.map(Number).forEach((x, i) => { const h = H.map(f => f(x)), S = ml.dot(a, h); cell(q('q20'), i + '|0', [S], Math.abs(sum(h) - S) < 0.01 ? {} : { 'S7': sum(h) }); cell(q('q20'), i + '|1', [Math.sign(S)]); if (Math.sign(S) !== Math.sign(sum(h))) flip++; });
  ok(flip === 2, 'q20: bỏ phiếu đều phải sai đúng hai dòng'); }

/* q21 */
{ const D = [0.1, 0.2, 0.2, 0.3, 0.2], r = round(D, [0, 1, 2]); near(r.a, 0, 1e-12, 'q21a α'); r.D.forEach((d, i) => near(d, D[i], 1e-12, 'q21a D')); near(alpha(0.7), -alpha(0.3), 1e-12, 'q21b');
  const s = round([0.6, 0.1, 0.1, 0.1, 0.1], [1]); ok(s.D[0] > s.D[2] && round([0.9, 0.05, 0.05], [1]).D[0] > 0.45, 'q21e'); const t = round([0.8, 0.02, 0.18], [1, 2]); ok(t.D[0] > t.D[1], 'q21e phản ví dụ: mẫu đúng nặng hơn mẫu sai'); }

/* q23 */
{ const T = lines(q('q23').code), L = T[0].slice(1), v = T[2].slice(1).map(Number), b = v.indexOf(Math.min(...v)); ok(q('q23').options.find(o => o.id === q('q23').answer[0]).text === 'L = ' + L[b], 'q23'); ok(v.filter(x => x === v[b]).length === 1, 'q23 hòa'); }

/* q24 */
{ const r1 = both(Array(10).fill(0.1), [0, 1], 'q24-1'), r2 = both(r1.D, [2, 3, 4, 5], 'q24-2'), p = part('q24', 1);
  near(r1.a, 0.693, 0.001, 'q24 α1'); near(r1.D[0], 0.25, 1e-9, 'q24 D2 sai'); near(r1.D[9], 0.0625, 1e-9, 'q24 D2 đúng'); near(alpha(0.4), 0.203, 0.001, 'q24 bài giải');
  cell(p, '0|0', [r2.e], { 'S1': 0.4 }); cell(p, '1|0', [r2.a], { 'S1': alpha(0.4) }); cell(p, '2|0', [r2.D[2]], { 'S5': r2.raw[2], 'S1': 0.0625 / 0.8 }); cell(p, '3|0', [r2.D[0]], { 'S5': r2.raw[0], 'S1': 0.25 / 1.2 }); }

/* tl1 */
{ const T = lines(q('tl1').code).slice(1), y = T.map(r => +r[1]), W = [2, 3, 4].map(c => range(8).filter(i => +T[i][c] !== y[i])); let D = Array(8).fill(1 / 8); const al = [], pick = [];
  range(3).forEach(t => { const e = W.map(w => sum(w.map(i => D[i]))), k = e.indexOf(Math.min(...e)), p = part('tl1', t), s = [...e].sort((a, b) => a - b);
    ok(s[1] - s[0] > 0.02, 'tl1 hòa ở vòng ' + (t + 1)); e.forEach((x, j) => cell(p, j + '|0', [x, r4(x)], t === 1 ? { 'S1 đếm': W[j].length / 8 } : {}));
    const r = both(D, W[k], 'tl1'); cell(p, '3|0', [r.a], wrongAlpha(r.e)); al.push(r.a); pick.push(k); D = r.D; });
  ok(pick.join() === '0,1,2', 'tl1 thứ tự chọn A, B, C'); const S = -al[0] + al[1] + al[2], p = part('tl1', 3);
  cell(p, '0|0', [S, sum(al.map((a, i) => (i ? 1 : -1) * +a.toFixed(3)))], { 'S7': 1 }); cell(p, '0|1', [Math.sign(S)]); }

/* Vét cạn stump: ngưỡng giữa các giá trị kề nhau (và hai stump hằng), hai chiều. */
const stumps = xs => { const u = [...new Set(xs)].sort((a, b) => a - b), th = u.slice(1).map((v, i) => (v + u[i]) / 2); return [-Infinity, ...th].flatMap(t => [1, -1].map(s => ({ t, s, h: x => x < t ? s : -s }))); };
/* tl2 */
{ const L = lines(q('tl2').code.split('\n\n')[0]), X = L[1].slice(1).map(Number), Y = L[2].slice(1).map(Number), B = q('tl2').code.split('\n\n')[1].split('\n').map(l => nums(l.split('=')[1])); const hs = [];
  B.forEach((b, j) => { ok(b.length === 7, 'tl2 cỡ bootstrap'); const c = stumps(b.map(i => X[i - 1])).map(s => ({ s, e: b.filter(i => s.h(X[i - 1]) !== Y[i - 1]).length })).sort((a, z) => a.e - z.e);
    ok(c[1].e > c[0].e, 'tl2: hòa stump ở B' + (j + 1)); const h = c[0].s; hs.push(h.h); ok(h.s === 1, 'tl2 chiều stump'); cell(part('tl2', 0), j + '|0', [h.t]);
    const oob = range(7).map(i => i + 1).filter(i => !b.includes(i)), e = oob.filter(i => h.h(X[i - 1]) !== Y[i - 1]).length / oob.length; setEq(oob, part('tl2', 1).answer[j + '|0']);
    cell(part('tl2', 1), j + '|1', [e], [1, 2].includes(j) && !(e === c[0].e / 7) ? { 'S8': c[0].e / 7 } : {}); });
  part('tl2', 2).rows.map(Number).forEach((x, i) => { const S = sum(hs.map(h => h(x))); cell(part('tl2', 2), i + '|0', [S]); cell(part('tl2', 2), i + '|1', [Math.sign(S)]); }); }

/* ---------- Nâng cao ---------- */
/* q25: liệt kê mọi tổ hợp đúng/sai */
{ const maj = (p, L) => sum(range(2 ** L).map(m => { const k = range(L).filter(i => m >> i & 1).length; return k > L / 2 ? p ** k * (1 - p) ** (L - k) : 0; })), a = q('q25');
  cell(a, '0|0', [maj(.7, 3)], { 'cả ba đúng': .343, 'ít nhất một': 1 - .027, 'S19': .7 }); cell(a, '1|0', [maj(.7, 5)], { 'cả năm đúng': .7 ** 5, 'như L=3': .784 }); cell(a, '2|0', [maj(.4, 3)], { 'S19': 1 - maj(.4, 3), 'p': .4 }); cell(a, '3|0', [.7], { 'coi là độc lập': maj(.7, 3) }); }
/* q26 */
lines(q('q26').code, /\s{2,}/).slice(1).forEach((r, i) => { const S = r.slice(1).map(nums); S.forEach(s => ok(s.length === 3, 'q26 mỗi bộ sai 3')); const bad = range(10).filter(k => S.filter(s => s.includes(k + 1)).length >= 2).length; cell(q('q26'), i + '|0', [100 - 10 * bad], { 'S19 hợp các tập sai': i === 1 ? NaN : 100 - 10 * new Set(S.flat()).size }); });
/* q27: phương sai của trung bình tính từ ma trận hiệp phương sai */
{ const f = (r, L) => sum(range(L).flatMap(i => range(L).map(j => 8 * (i === j ? 1 : r)))) / L ** 2; [[0, 8], [.5, 8], [.5, 1500], [1, 8]].forEach(([r, L], i) => cell(q('q27'), i + '|0', [f(r, L)], i === 0 ? {} : { 'S20 chia L': i === 2 ? 0 : 1 })); }
/* q28 */
{ const T = lines(q('q28').code).slice(1), y = T.map(r => +r[1]), V = T.map(r => r.slice(2).map(c => ({ v: parseInt(c, 10), o: c.endsWith('*') }))); const e = f => V.filter((r, i) => { const S = sum(r.filter(f).map(c => c.v)); ok(S !== 0, 'q28 hòa phiếu ở mẫu ' + (i + 1)); return Math.sign(S) !== y[i]; }).length / 6, p = part('q28', 0);
  const each = range(5).map(j => { const o = range(6).filter(i => V[i][j].o); return o.filter(i => V[i][j].v !== y[i]).length / o.length; }), a = e(c => c.o), b = e(() => true);
  cell(p, '0|0', [a], { 'S21 trung bình từng bộ': ml.mean(each), 'dùng cả 5 bộ': b }); cell(p, '1|0', [b, +b.toFixed(3)], { 'đảo': a }); near(ml.mean(each), 0.467, 0.001, 'q28 con số nhiễu'); }
/* q29 */
{ const r = both(Array(15).fill(1 / 15), [0, 1, 2], 'q29'); near(r.D[0], 1 / 6, 1e-12, 'q29 đề'); near(r.D[9], 1 / 24, 1e-12, 'q29 đề'); const a = q('q29');
  cell(a, '0|0', [3], { 'S22': 12 }); cell(a, '1|0', [r.e], { 'S22': .8 }); cell(a, '2|0', [r.a], wrongAlpha(r.e)); cell(a, '3|0', [r.D[0] * 3], { 'giữ 0.2': .2 }); }
/* q30: nhân dồn từng vòng */
[[.2, 100], [.2, 1e4], [.3, 100]].forEach(([e, n], i) => { const T = z => { let k = 0, b = 1; while (b >= 1 / n) { b *= z; k++; } return k; }, z = 2 * Math.sqrt(e * (1 - e)); cell(q('q30'), i + '|0', [z]); cell(q('q30'), i + '|1', [T(z), T(r4(z)), Math.ceil(Math.log(n) / -Math.log(z))], { 'làm tròn xuống': T(z) - 1, 'S26': 2100 }); });
/* q33: liệt kê mọi tổ hợp dự đoán */
{ const e = [...q('q33').stem.matchAll(/ε_\{\d\} = ([\d.]+)/g)].map(m => +m[1].replace(/\.$/, '')), a = e.map(alpha); ok(a.length === 4, 'q33 đọc ε');
  range(8).forEach(m => { const o = range(3).map(i => m >> i & 1 ? -1 : 1); ok(a[0] + o[0] * a[1] + o[1] * a[2] > 0, 'q33: 3 vòng'); const S = a[0] + ml.dot(o, a.slice(1)); ok((S < 0) === (m === 7), 'q33: 4 vòng, tổ hợp ' + m); }); }
/* tl3 */
{ const L = lines(q('tl3').code), X = L[1].slice(1).map(Number), Y = L[2].slice(1).map(Number), C = [...q('tl3').stem.matchAll(/\*\*([A-E]):\*\* \+1 khi x ([<>]) ([\d.]+)/g)].map(m => ({ n: m[1], h: x => (m[2] === '<' ? x < +m[3] : x > +m[3]) ? 1 : -1 })); ok(C.length === 5, 'tl3 đọc stump');
  let D = Array(6).fill(1 / 6); const F = Array(6).fill(0), p = part('tl3', 0);
  range(3).forEach(t => { const w = C.map(c => range(6).filter(i => c.h(X[i]) !== Y[i])), e = w.map(v => sum(v.map(i => D[i]))), k = e.indexOf(Math.min(...e)), s = [...e].sort((a, b) => a - b); ok(s[1] - s[0] > .02, 'tl3 hòa vòng ' + (t + 1));
    const all = Math.min(...stumps(X).map(c => sum(range(6).filter(i => c.h(X[i]) !== Y[i]).map(i => D[i])))); near(all, e[k], 1e-12, 'tl3: danh sách chứa stump tốt nhất trong mọi stump');
    const r = both(D, w[k], 'tl3'); ok(p.answer[t + '|0'] === C[k].n, 'tl3 chọn ' + C[k].n); cell(p, t + '|1', [r.e], t ? { 'S1': w[k].length / 6 } : {}); cell(p, t + '|2', [r.a], wrongAlpha(r.e));
    range(6).forEach(i => { F[i] += r.a * C[k].h(X[i]); }); cell(part('tl3', 1), t + '|0', [range(6).filter(i => Math.sign(F[i]) !== Y[i]).length]); D = r.D; });
  ok(C.every(c => range(6).some(i => c.h(X[i]) !== Y[i])), 'tl3: không stump nào đúng cả 6 mẫu'); }

/* ---------- hình thức ---------- */
Object.values(Q).forEach(x => { ok(/^Bài 13\.1 tr\.\d/.test(x.ref), x.id + ' ref'); ok(!/\*\*[^*]*·[^*]*\*[^*]/.test(x.stem || ''), x.id + ' đậm lồng dấu *');
  (x.type === 'scenario' ? x.parts : [x]).filter(p => p.type === 'single').forEach(p => { const len = o => o.text.length, a = p.options.find(o => o.id === p.answer[0]), r = Math.max(...p.options.filter(o => o !== a).map(len)); ok(len(a) <= r * 1.35 + 8, x.id + ': đáp án đúng dài hơn hẳn các nhiễu (' + len(a) + '/' + r + ')'); }); });
ok(Object.keys(Q).length === 37, 'số câu: ' + Object.keys(Q).length);
done();
