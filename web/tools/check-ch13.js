/* Kiểm đáp án Bài 13:  node web/tools/check-ch13.js
   Đề và đáp án đọc từ web/data/ch13.js; bảng số trong trường code được phân tích lại, không chép tay. */
'use strict';
const ml = require('./ml.js');
const { ok, near, cell, done } = ml.checker();
const Q = ml.lesson('ch13'), q = n => Q['ch13-' + n];
const sum = ml.sum, dot = ml.dot, sq = v => dot(v, v), l1 = v => sum(v.map(Math.abs));
const nums = s => (s.replace(/[−–]/g, '-').match(/-?\d+(\.\d+)?/g) || []).map(Number);
const lines = (c, from = 1) => c.trim().split('\n').slice(from);
const ans = (qq, k) => qq.answer[k];
/* Cực tiểu hàm một biến lồi bằng chia ba khoảng: đường kiểm thứ hai, không dùng công thức đóng. */
const argmin = (f, a = -50, b = 50) => { for (let i = 0; i < 300; i++) { const c = a + (b - a) / 3, d = b - (b - a) / 3; f(c) < f(d) ? b = d : a = c; } return (a + b) / 2; };
const solve2 = (G, v) => { const d = G[0][0] * G[1][1] - G[0][1] * G[1][0]; return [(v[0] * G[1][1] - G[0][1] * v[1]) / d, (G[0][0] * v[1] - G[1][0] * v[0]) / d]; };
const has = (qq, id, t) => ok(qq.options.find(o => o.id === id).text.includes(t), qq.id + ' phương án ' + id + ' phải chứa ' + t);
const setIs = (qq, pred) => qq.options.forEach(o => ok(pred(o) === qq.answer.includes(o.id), qq.id + ' phương án ' + o.id + ' sai trạng thái'));

/* ---------- q04: bias–variance ---------- */
{ const c = q('q04'); ok(/y\*\(x\) = 10/.test(c.stem) && /= 1\./.test(c.stem), 'q04 đề');
  lines(c.code).forEach((l, i) => {
    const p = l.trim().split(/\s+/).slice(1).map(Number), m = ml.mean(p), b2 = (10 - m) ** 2, v = ml.variance(p);
    near(1 + b2 + v, 1 + ml.mean(p.map(x => (10 - x) ** 2)), 1e-12, 'q04 phân rã = trung bình bình phương lỗi');
    cell(c, i + '|0', [b2], b2 ? { 'S1 không bình phương': 10 - m } : {});
    cell(c, i + '|1', [v], { 'S2 chia n-1': ml.variance(p, 1) });
    cell(c, i + '|2', [1 + b2 + v], { 'S3 quên σ²': b2 + v });
  }); }
/* ---------- q06, q07: chuẩn ---------- */
{ const c = q('q06'), w = nums(c.stem.match(/\((.*?)\)/)[1]);
  cell(c, '0|0', [w.filter(Boolean).length], { 'S6 đếm số 0': w.filter(x => !x).length });
  cell(c, '1|0', [l1(w)], { 'S5 cộng có dấu': sum(w) });
  cell(c, '2|0', [sq(w)], { S7: Math.sqrt(sq(w)) }); cell(c, '3|0', [Math.sqrt(sq(w))], { S7: sq(w) });
  setIs(q('q07'), o => { const v = nums(o.text); return sq(v) <= 1 && l1(v) > 1 + 1e-12; }); }
/* ---------- q08 ---------- */
{ const c = q('q08'), C = lines(c.code).map(l => { const n = nums(l); return { id: l.trim()[0], w: n.slice(0, 2), rss: n[2] }; });
  [0, 1, 10].forEach((lam, j) => {
    const J = C.map(x => x.rss + lam * sq(x.w)), s = [...J].sort((a, b) => a - b);
    ok(s[1] - s[0] > .5, 'q08 không hòa'); ok(ans(c, '3|' + j) === C[J.indexOf(s[0])].id, 'q08 chọn λ=' + lam);
    C.forEach((x, i) => { if (!lam) return ok(+c.given[i + '|0'] === J[i], 'q08 given');
      cell(c, i + '|' + j, [J[i]], sq(x.w) ? { 'chuẩn không bình phương': x.rss + lam * Math.sqrt(sq(x.w)), 'dùng L1': x.rss + lam * l1(x.w), ...(lam > 1 ? { 'quên λ': x.rss + sq(x.w) } : {}) } : {}); });
  }); }
/* ---------- Ridge một biến: q10, tl1, tl2 ---------- */
const pts = s => [...s.matchAll(/\((\d+), (\d+)\)/g)].map(m => [+m[1], +m[2]]);
const ridge = (D, lam) => sum(D.map(p => p[0] * p[1])) / (sum(D.map(p => p[0] ** 2)) + lam), rss = (D, w) => sum(D.map(p => (p[1] - w * p[0]) ** 2));
const ridge2 = (D, lam) => argmin(w => rss(D, w) + lam * w * w);
{ const c = q('q10'), D = pts(c.stem); ok(D.length === 3, 'q10 ba điểm');
  c.rows.map(Number).forEach((lam, i) => { const w = ridge(D, lam); near(w, ridge2(D, lam), 1e-6, 'q10 hai cách');
    cell(c, i + '|0', [w], lam ? { 'S8 λ/2': ridge(D, lam / 2), 'S8 2λ': ridge(D, 2 * lam) } : {});
    cell(c, i + '|1', [rss(D, w)], lam ? { 'cộng phạt': rss(D, w) + lam * w * w } : {}); }); }
{ const c = q('tl1'), [tr, va] = lines(c.code, 0).map(pts), L = [0, 10, 15], [a, b, ch, s] = c.parts, V = [];
  L.forEach((lam, i) => { const w = ridge(tr, lam); near(w, ridge2(tr, lam), 1e-6, 'tl1 hai cách'); V.push(rss(va, w));
    cell({ ...a, id: 'tl1a' }, i + '|0', [w], lam ? { S8: ridge(tr, lam / 2) } : {}); cell({ ...a, id: 'tl1a' }, i + '|1', [rss(tr, w)]);
    cell({ ...b, id: 'tl1b' }, i + '|0', [V[i]], lam ? { 'cộng phạt': V[i] + lam * w * w } : {}); });
  ok(V.indexOf(Math.min(...V)) === 1 && new Set(V.map(x => x.toFixed(6))).size === 3, 'tl1 λ = 10 tốt nhất, không hòa'); has(ch, ch.answer[0], 'λ = 10');
  [10, 15].forEach((lam, i) => { const w = ridge(tr, lam); cell({ ...s, id: 'tl1s' }, i + '|0', [w * w], { 'S14 s = λ': lam });
    near(argmin(x => rss(tr, x), -w, w), w, 1e-6, 'tl1 dạng ràng buộc cho cùng nghiệm'); }); }
{ const c = q('tl2'), D = pts(c.stem.split('Dữ liệu D')[1]), t = { ...c.parts[1], id: 'tl2' }; ok(D.length === 2, 'tl2 dữ liệu'); cell(t, '0|1', [ridge(D, 0)]);
  t.rows.slice(1).forEach((r, i) => { const s2 = nums(r).pop(), k = (i + 1) + '|', w = argmin(v => rss(D, v) / 2 + v * v / (2 * s2));
    cell(t, k + '0', [1 / s2], { S12: s2, 'S12 1/σ': 1 / Math.sqrt(s2) }); near(w, ridge(D, 1 / s2), 1e-6, 'tl2 MAP hai cách'); cell(t, k + '1', [w], { S12: ridge(D, s2), 'S8 λ/2': ridge(D, .5 / s2) }); }); }
/* ---------- q09, q29: đường hệ số Ridge ---------- */
const G = [[5, 4], [4, 5]], v0 = [11, 7], path = lam => solve2([[5 + lam, 4], [4, 5 + lam]], v0);
{ const LL = [0, 1, 3, 7, 15], quad = w => w[0] ** 2 * 5 + w[1] ** 2 * 5 + 8 * w[0] * w[1] - 2 * dot(w, v0);
  lines(q('q29').code).forEach((l, i) => { const n = nums(l), w = path(LL[i]); near(n[0], LL[i], 0, 'q29 λ'); near(n[1], w[0], 5e-5, 'q29 w1'); near(n[2], w[1], 5e-5, 'q29 w2'); near(n[3], Math.hypot(...w), 5e-4, 'q29 chuẩn'); });
  let up = false, flip = false, zero = false;
  for (let lam = 0; lam < 2000; lam += .5) { const a = path(lam), b = path(lam + .5);
    ok(quad(b) >= quad(a) - 1e-9, 'q09a RSS không giảm'); ok(Math.hypot(...b) <= Math.hypot(...a) + 1e-12, 'q09b chuẩn không tăng');
    up = up || Math.abs(b[1]) > Math.abs(a[1]) + 1e-9; flip = flip || a[1] * b[1] < 0; zero = zero || (b[0] === 0 && b[1] === 0); }
  ok(up, 'q09d có phản ví dụ'); ok(flip, 'q09c có ví dụ'); ok(!zero, 'q09e λ hữu hạn không cho 0'); ok(q('q09').answer.join() === 'a,b,c', 'q09 đáp án'); }
/* ---------- q11: học lại ba mô hình trên dữ liệu gốc ---------- */
{ const A = [[2, 1, 0, 1], [1, -1, 1, 0], [-1, 2, 1, 1], [0, 1, -2, 1], [-2, 0, 1, -1], [1, 1, 2, -1], [-1, -2, 0, 1], [0, -1, -1, -2]], y = [6.5, 4.2, -5.1, -.4, -5.5, 1.6, .3, 1];
  const R = w => sum(A.map((a, i) => (y[i] - dot(a, w)) ** 2));
  const cd = (r, l) => { const w = [0, 0, 0, 0]; for (let t = 0; t < 5000; t++) for (let j = 0; j < 4; j++) { const z = sum(A.map((a, i) => a[j] * (y[i] - dot(a, w) + a[j] * w[j]))), s = sum(A.map(a => a[j] ** 2)); w[j] = Math.sign(z) * Math.max(Math.abs(z) - l / 2, 0) / (s + r); } return w; };
  const M = { P: ['Ridge', cd(8, 0), 8, 0], Q: ['OLS', cd(0, 0), 0, 0], R: ['Lasso', cd(0, 16), 0, 16] };
  lines(q('q11').code).forEach(l => { const [, w, r, s] = M[l.trim()[0]], n = nums(l.trim().slice(1)), J = x => R(x) + r * sq(x) + s * l1(x);
    w.forEach((x, j) => { near(n[j], x, .005, 'q11 hệ số'); ok((x === 0 || Math.abs(x) < 1e-12) === (n[j] === 0), 'q11 số 0'); [-.01, .01].forEach(d => { const u = [...w]; u[j] += d; ok(J(u) > J(w), 'q11 nghiệm tối ưu'); }); }); near(n[4], R(w), .005, 'q11 RSS'); });
  has(q('q11'), 'a', 'P là Ridge, Q là OLS, R là Lasso'); }
/* ---------- q15, q25: λ từ tiên nghiệm ---------- */
{ const c = q('q15'); c.rows.forEach((r, i) => { const x = nums(r).pop(), g = r.startsWith('Gauss'); cell(c, i + '|0', [g ? 1 / x ** 2 : 1 / x], g ? { '1/σ': 1 / x, 'σ²': x * x, '1/(2σ²)': .5 / x ** 2 } : { b: x, '2/b': 2 / x }); }); }
{ const c = q('q25'), D = [[1, 1.4], [2, 2.7], [1, .8]];
  [2, .5].forEach((t2, j) => { const g = t2 / .25, l = 2 * t2 / .8;
    near(argmin(w => rss(D, w) / (2 * t2) + w * w / .5), argmin(w => rss(D, w) + g * w * w), 1e-6, 'q25 Gauss: −log hậu nghiệm và RSS + λ‖w‖² cùng nghiệm');
    near(argmin(w => rss(D, w) / (2 * t2) + Math.abs(w) / .8), argmin(w => rss(D, w) + l * Math.abs(w)), 1e-6, 'q25 Laplace cùng nghiệm');
    cell(c, '0|' + j, [g], { 'N4 quên τ²': 4, 'đảo tỉ số': .25 / t2 }); cell(c, '1|' + j, [l], { 'quên 2': l / 2, ...(j ? {} : { 'N4 quên τ²': 2.5 }) }); });
  // Slide tr.13, 18: RSS + λ|w| với λ = 1/b không phải MAP khi nhiễu có phương sai 1
  const map = argmin(w => rss(D, w) / 2 + Math.abs(w) / .8), at = l => argmin(w => rss(D, w) + l * Math.abs(w)); near(map, at(2 / .8), 1e-6, 'Lasso λ = 2/b'); ok(Math.abs(map - at(1 / .8)) > .01, 'Lasso λ = 1/b lệch'); }
/* ---------- q17: bảng chọn λ ---------- */
const best = (c, col) => { const R = lines(q(c).code).map(nums); const m = Math.min(...R.map(r => r[col])), k = R.filter(r => r[col] === m); ok(k.length === 1, c + ' hòa cột ' + col); return k[0][0]; };
ok(best('q17', 2) === 1 && best('q17', 1) === .01 && best('q17', 3) === 10, 'q17 ba cách chọn'); has(q('q17'), 'a', 'λ = 1');
{ const R = lines(q('q17').code).map(nums); ok(R.every((r, i) => !i || r[1] >= R[i - 1][1]), 'q17 lỗi huấn luyện không giảm theo λ'); }
/* ---------- q21 ---------- */
near(50 * 500 / 150, 167, .5, 'q21 w0'); near(50 * 500 / 1050, 24, .5, 'q21 λ = 1000'); near(argmin(w => 50 * (500 - w) ** 2 + 100 * w * w, 0, 600), 500 / 3, 1e-4, 'q21 cực tiểu');
/* ---------- q22, q23 ---------- */
{ const c = q('q22'), z = [4, -.4, 1.2]; ok(c.stem.includes('(4, −0.4, 1.2)'), 'q22 đề');
  z.forEach((x, i) => { const r = argmin(w => (w - x) ** 2 + w * w), l = argmin(w => (w - x) ** 2 + Math.abs(w)), st = t => Math.sign(x) * Math.max(Math.abs(x) - t, 0);
    near(l, st(.5), 1e-6, 'q22 ngưỡng mềm'); cell(c, i + '|0', [r], { 'không co': x, 'trừ': st(.5) }); cell(c, i + '|1', [l], st(1) === st(.5) ? {} : { 'N1 ngưỡng λ': st(1) }); });
  // q23: Aᵀy = (6, −10, 4) với cột tương quan; tại 0 đạo hàm một phía quyết định
  const v = [6, -10, 4], K = [[3, 1, 0], [1, 4, -1], [0, -1, 2]], J = (w, l) => sum(w.map((a, i) => a * dot(K[i], w))) - 2 * dot(v, w) + l * l1(w);
  const cd = l => { const w = [0, 0, 0]; for (let t = 0; t < 3000; t++) for (let j = 0; j < 3; j++) { const z0 = v[j] - dot(K[j], w) + K[j][j] * w[j]; w[j] = Math.sign(z0) * Math.max(Math.abs(z0) - l / 2, 0) / K[j][j]; } return w; };
  ok(l1(cd(20)) === 0 && l1(cd(19.9)) > 0 && l1(cd(10)) > 0 && J(cd(19.9), 19.9) < 0, 'q23 ngưỡng 20'); ok(q('q23').options[0].text === '20' && q('q23').answer[0] === 'a', 'q23 đáp án'); }
/* ---------- q24: dạng ràng buộc ---------- */
{ const c = q('q24'), f = w => 2 * w * w - 16 * w;
  c.rows.map(Number).forEach((s, i) => { const r = Math.sqrt(s), w = argmin(f, -r, r), l = 8 / w - 2; near(argmin(x => f(x) + Math.max(0, l) * x * x), w, 1e-5, 'q24 hai dạng cùng nghiệm');
    cell(c, i + '|0', [w], s > 16 ? { 'N3 luôn nằm trên biên': r } : s > 1 ? { 'w = s': s } : {}); cell(c, i + '|1', [l], s > 16 ? { 'N3': 8 / r - 2 } : { 'λ = s': s }); }); }
/* ---------- q26, q27 ---------- */
ok(.2 ** 9 < 6e-7 && .2 ** 9 > 4e-7, 'q26 xác suất');
{ const map = (s2, m) => argmin(w => (4 * w * w - 24 * w) / 2 + (w - m) ** 2 / (2 * s2)); near(map(.25, 1), 2, 1e-5, 'q27 MAP'); near(map(.25, 1), argmin(w => 4 * w * w - 24 * w + 4 * (w - 1) ** 2), 1e-5, 'q27a'); near(map(.25, 0), 1.5, 1e-5, 'q27d là nghiệm khi m = 0'); near(map(1e-6, 1), 1, 1e-3, 'q27c'); near(map(1e6, 1), 3, 1e-3, 'q27e'); ok(q('q27').answer.join() === 'a,b,c', 'q27 đáp án'); }
/* ---------- q28: vét biên hai vùng ---------- */
{ const c = q('q28'), L = (a, b) => (a - 2) ** 2 + (b - .5) ** 2, N = 400000; let b1 = [Infinity], b2 = [Infinity];
  for (let i = 0; i < N; i++) { const t = 2 * Math.PI * i / N, x = Math.cos(t), y = Math.sin(t), s = Math.abs(x) + Math.abs(y); if (L(x, y) < b2[0]) b2 = [L(x, y), x, y]; if (L(x / s, y / s) < b1[0]) b1 = [L(x / s, y / s), x / s, y / s]; }
  cell(c, '0|0', [b1[1]], { 'N7 chia tổng': .8, 'quên góc': 1.25 }); cell(c, '0|1', [b1[2]], { N7: .2, 'quên góc': -.25 }); cell(c, '1|0', [b2[1], .970], { 'chiếu L1': .8 }); cell(c, '1|1', [b2[2], .243], { 'chiếu L1': .2 }); }
/* ---------- q30 ---------- */
{ const c = q('q30'), S = lines(c.code).map(l => [l.trim()[0], ...nums(l.trim().slice(1))]);
  c.rows.map(Number).forEach((C, i) => { const J = S.map(s => s[1] + C * s[2]), o = [...J].sort((a, b) => a - b), J2 = S.map(s => s[2] + ans(c, i + '|1') * 2 * s[1]);
    ok(o[1] - o[0] > .1, 'q30 không hòa'); ok(ans(c, i + '|0') === S[J.indexOf(o[0])][0], 'q30 chọn'); ok(J2.indexOf(Math.min(...J2)) === J.indexOf(o[0]), 'q30 dạng λ chọn giống'); cell(c, i + '|1', [1 / (2 * C)], { '1/C': 1 / C, C }); }); }
/* ---------- q31: dừng sớm ---------- */
{ const c = q('q31'), val = nums(lines(c.code, 0)[2]);
  c.rows.map(Number).forEach((k, i) => { let b = Infinity, be = 0, n = 0, e = 0; while (n < k && e < val.length) { if (val[e] < b) { b = val[e]; be = e + 1; n = 0; } else n++; e++; } ok(n === k, 'q31 có dừng'); cell(c, i + '|0', [e], { 'dừng ở đáy': be }); cell(c, i + '|1', [be], { N9: e }); }); }
/* ---------- tl3: công thức, mô phỏng ---------- */
{ const S = 4, st = (w, l) => { const b = w * l / (S + l), v = S / (S + l) ** 2; return [b * b, v, 1 + b * b + v]; }, t = { ...q('tl3').parts[1], id: 'tl3' }, u = { ...q('tl3').parts[2], id: 'tl3c' };
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, gs = () => Math.sqrt(-2 * Math.log(rnd())) * Math.cos(2 * Math.PI * rnd());
  [0, 4, 12].forEach((l, i) => { const e = st(.5, l), sim = Array.from({ length: 200000 }, () => sum([1, 1, 1, 1].map(() => .5 + gs())) / (S + l));
    near((ml.mean(sim) - .5) ** 2, e[0], .004, 'tl3 mô phỏng bias²'); near(ml.variance(sim), e[1], .004, 'tl3 mô phỏng variance');
    e.forEach((x, j) => cell(t, i + '|' + j, [x, +x.toFixed(3)], j === 1 && l ? { 'Var = 1/(S+λ)': 1 / (S + l) } : j === 2 ? { 'quên σ²': x - 1 } : l ? { 'không bình phương': Math.sqrt(x) } : {})); });
  cell(u, '0|0', [st(2, 4)[2]], { 'quên bias': 1.0625 }); cell(u, '1|0', [st(2, 0)[2]]);
  const o = argmin(l => st(.5, l)[2], 0, 40); near(o, 4, 1e-3, 'tl3 λ tối ưu = 1/ω²'); }
/* ---------- tl4 ---------- */
{ const c = q('tl4'), R = c.code.split('\n').filter(l => /^\d/.test(l)).map(nums), v = R.reduce((a, b) => b[1] < a[1] ? b : a), t = { ...c.parts[1], id: 'tl4' }; ok(R.length === 4, 'tl4 bốn λ'); cell(t, '0|0', [v[0]], { 'theo test': 10 }); cell(t, '0|1', [v[2]], { 'lỗi validation': v[1], 'test nhỏ nhất': Math.min(...R.map(r => r[2])) }); }
/* ---------- ví dụ trong thẻ kiến thức ---------- */
near(1 + (5 - 4) ** 2 + ml.variance([3, 4, 4, 5]), 2.5, 1e-12, 'thẻ 2'); ok(10 + .5 * 8 < 14 + .5 * 2 && 10 + 8 > 14 + 2, 'thẻ 3'); ok(l1([1, -2, 0, 2]) === 5 && sq([1, -2, 0, 2]) === 9, 'thẻ 4');
done();
