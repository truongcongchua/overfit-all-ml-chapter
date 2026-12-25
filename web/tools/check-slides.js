/* Kiểm lại số liệu trên slide:  node web/tools/check-slides.js
   Vừa thử các hàm trong ml.js với ví dụ đã biết, vừa làm bằng chứng cho docs/08-loi-slide.md.
   Phép kiểm ghi "slide sai" là khẳng định rằng giá trị in trên slide KHÔNG khớp phép tính. */
'use strict';
const ml = require('./ml.js');
const { ok, near, done } = ml.checker();

// ---- L4 tr.17-20: bảng PlayTennis (14 dòng), gain
const COLS = ['Outlook', 'Temp', 'Humidity', 'Wind', 'Play'];
const T = `Sunny Hot High Weak No|Sunny Hot High Strong No|Overcast Hot High Weak Yes|Rain Mild High Weak Yes|Rain Cool Normal Weak Yes
Rain Cool Normal Strong No|Overcast Cool Normal Strong Yes|Sunny Mild High Weak No|Sunny Cool Normal Weak Yes|Rain Mild Normal Weak Yes
Sunny Mild Normal Strong Yes|Overcast Mild High Strong Yes|Overcast Hot Normal Weak Yes|Rain Mild High Strong No`
  .split(/[|\n]/).map(l => Object.fromEntries(l.trim().split(' ').map((v, i) => [COLS[i], v])));
near(ml.entropy([9, 5]), 0.94, 0.005, 'L4 entropy(9+,5-)');
[['Outlook', 0.246], ['Temp', 0.029], ['Humidity', 0.151], ['Wind', 0.048]].forEach(([a, v]) => near(ml.gain(T, a, 'Play'), v, 0.001, 'L4 tr.19 gain ' + a));
const sunny = T.filter(r => r.Outlook === 'Sunny');
[['Wind', 0.019], ['Temp', 0.57], ['Humidity', 0.97]].forEach(([a, v]) => near(ml.gain(sunny, a, 'Play'), v, 0.002, 'L4 tr.20 gain Sunny/' + a));
// Slide cắt đuôi chứ không làm tròn: giá trị thật 0.2467 và 0.1518
ok(ml.gain(T, 'Outlook', 'Play').toFixed(3) === '0.247' && ml.gain(T, 'Humidity', 'Play').toFixed(3) === '0.152', 'L4 làm tròn ba chữ số ra 0.247 và 0.152');

// ---- L10 tr.37-38: MLE của Gauss
const H = [1.6, 1.7, 1.65, 1.63, 1.75, 1.71, 1.68, 1.72, 1.77, 1.62];
near(ml.mean(H), 1.683, 1e-9, 'L10 tr.38 trung bình');
near(ml.variance(H), 0.002921, 1e-6, 'L10 tr.38 phương sai MLE (chia n)');
near(ml.variance(H, 1), 0.003246, 1e-6, 'L10 tr.38 phương sai chia n-1');
ok(Math.abs(ml.variance(H) - 0.0015) > 0.001 && Math.abs(ml.variance(H, 1) - 0.0015) > 0.001, 'L10 tr.38: 0.0015 là slide sai');
// Đỉnh đường cong đọc trên hình tr.28-30 (10.3; 8.3; 6.5) ứng với phương sai bằng một nửa MLE; đỉnh đúng là 7.38; 5.83; 4.62
const SYD = [1.75, 1.80, 1.85, 1.65, 1.91, 1.78, 1.88, 1.79, 1.82, 1.81], peak = v => 1 / Math.sqrt(2 * Math.PI * v);
[[H, 10.3], [SYD, 8.3], [[...H, ...SYD], 6.5]].forEach(([d, seen], i) => { near(peak(ml.variance(d) / 2), seen, 0.2, 'L10 tr.29 đỉnh đường ' + (i + 1)); ok(Math.abs(peak(ml.variance(d)) - seen) > 1, 'L10 tr.29: đường cong ' + (i + 1) + ' là slide sai'); });
// tr.30: đỉnh ≈ 87 vượt xa cận trên của mật độ hỗn hợp hai Gauss khớp từ dữ liệu
ok(Math.max(peak(ml.variance(H)), peak(ml.variance(SYD))) < 87 / 5, 'L10 tr.30: trục tung của GMM là slide sai');

// ---- L12 tr.9-11, 17, 20-21, 28
const B = [['Bread', 'Coke', 'Milk'], ['Beer', 'Coke'], ['Beer', 'Coke', 'Diaper', 'Milk'], ['Beer', 'Bread', 'Diaper', 'Milk'], ['Bread', 'Diaper', 'Milk']];
near(ml.rule(B, ['Milk'], ['Bread']).supp, 0.6, 1e-9, 'L12 supp Milk→Bread');
near(ml.rule(B, ['Milk'], ['Bread']).conf, 0.75, 1e-9, 'L12 conf Milk→Bread');
near(ml.rule(B, ['Bread'], ['Milk']).conf, 1, 1e-9, 'L12 conf Bread→Milk');
near(ml.rule(B, ['Milk', 'Bread'], ['Coke']).conf, 1 / 3, 1e-9, 'L12 conf {Milk,Bread}→Coke');
ok(2 ** 10 - 2 === 1022, 'L12 tr.17: 1022 luật từ tập 10 mục');
ok(30 / 1000 === 0.03, 'L12 tr.20: Milk 30/1000 = 3%, dòng "2%" là slide sai');
const cf = (c, pY) => (c - pY) / (1 - pY);
near(cf(0.5, 0.03), 0.4845, 0.0001, 'L12 tr.21 CF Bread→Milk'); near(cf(0.5, 0.8), -1.5, 1e-9, 'L12 tr.21 CF Coke→Milk theo công thức slide');
const apriori = (tx, min) => { // trả số ứng viên C2 khi ghép từ C1 và từ L1
  const items = [...new Set(tx.flat())], L1 = items.filter(i => tx.filter(t => t.includes(i)).length >= min), c2 = n => n * (n - 1) / 2;
  return [c2(items.length), c2(L1.length)];
};
ok(apriori(B, 4).join() === '10,0' && apriori(B, 3).join() === '10,10', 'L12 tr.28: C2 ghép từ C1 khác ghép từ L1 khi có mục không phổ biến');

// ---- L5 tr.12, L6 tr.47: tanh
const sig = x => 1 / (1 + Math.exp(-x));
[-2, -0.3, 0.7, 1.5].forEach(x => {
  near(2 * sig(x) - 1, Math.tanh(x / 2), 1e-12, 'L5 tr.12: 2/(1+e^-x)-1 = tanh(x/2)');
  ok(Math.abs(Math.tanh(x) - sig(x)) > 0.01, 'L6 tr.47: tanh(x) = 1/(1+e^-x) là slide sai');
});

// ---- L6 tr.28, 36: bài toán lề mềm một chiều có điểm nằm trong lề nhưng vẫn đúng phía (0 < ξ < 1)
{ // x = -1,0.5(-) và 1,3(+); C = 1. Dò lưới trên w, b vì chỉ có một chiều.
  const X = [-1, 0.5, 1, 3], Y = [-1, -1, 1, 1], C = 1; let best = [Infinity];
  for (let w = 0; w <= 5; w += 0.01) for (let b = -5; b <= 5; b += 0.01) {
    const J = w * w / 2 + C * ml.sum(X.map((x, i) => Math.max(0, 1 - Y[i] * (w * x + b)))); if (J < best[0] - 1e-12) best = [J, w, b];
  }
  const xi = X.map((x, i) => Math.max(0, 1 - Y[i] * (best[1] * x + best[2])));
  ok(xi.some(v => v > 0.05 && v < 0.95), 'L6 tr.28: tồn tại nghiệm có 0 < ξ < 1, nên "không nhiễu thì ξ = 0" là chưa đủ; ξ = ' + xi.map(v => v.toFixed(2)));
}

// ---- L7 tr.13, L13.1 tr.19: bootstrap
near((1 - 1 / 1000) ** 1000, 0.368, 0.001, 'L7 tr.13 tỉ lệ mẫu không được chọn');
// ---- L7 tr.20-22: ma trận nhầm lẫn
const m = ml.metrics([[5, 1, 0], [2, 3, 1], [0, 1, 7]]);
near(m.microP, m.accuracy, 1e-12, 'L7 tr.22: phân loại đơn nhãn thì micro-P = accuracy'); near(m.microP, m.microR, 1e-12, 'L7 tr.22: micro-P = micro-R');
near(m.macroP, (5 / 7 + 3 / 5 + 7 / 8) / 3, 1e-12, 'macro-P'); near(m.fp[0], 2, 0, 'FP lớp 1 cộng theo cột'); near(m.fn[0], 1, 0, 'FN lớp 1 cộng theo hàng');

// ---- L13 tr.17: Ridge là MAP với nhiễu phương sai 1, λ = 1/σ² (một chiều, so với dò lưới)
{ const X = [1, 2, 3], Y = [1.2, 1.9, 3.3], s2 = 0.5, w = ml.dot(X, Y) / (ml.dot(X, X) + 1 / s2); let b = [Infinity];
  for (let v = 0; v < 2; v += 1e-4) { const J = ml.sum(X.map((x, i) => (Y[i] - v * x) ** 2)) / 2 + v * v / (2 * s2); if (J < b[0]) b = [J, v]; }
  near(w, b[1], 1e-4, 'L13 tr.17 λ = σ^-2'); }
// ---- L13 tr.13, 18: Lasso là MAP với nhiễu phương sai 1 thì RSS + λ|w| cần λ = 2/b, không phải 1/b; tr.17: Var(wᵀx) = σ²
{ const X = [1, 2, 3], Y = [1.2, 1.9, 3.3], b = 0.5, low = f => { let m = [Infinity]; for (let v = 0; v < 2; v += 1e-4) { const J = f(v); if (J < m[0]) m = [J, v]; } return m[1]; };
  const R = v => ml.sum(X.map((x, i) => (Y[i] - v * x) ** 2)), map = low(v => R(v) / 2 + v / b);
  near(map, low(v => R(v) + 2 * v / b), 2e-4, 'L13 tr.13 λ = 2/b'); ok(Math.abs(map - low(v => R(v) + v / b)) > 0.05, 'L13 tr.13: λ = 1/b với RSS là slide sai');
  let sd = 11; const u = () => (sd = sd * 16807 % 2147483647) / 2147483647, g = () => Math.sqrt(-2 * Math.log(u())) * Math.cos(2 * Math.PI * u()), n = 4;
  const y = Array.from({ length: 200000 }, () => { let t = 0; for (let i = 0; i < n; i++) t += 2 * g() * g() / Math.sqrt(n); return t; });
  near(ml.variance(y), 4, 0.15, 'L13 tr.17: σ² = 4 thì Var(y) = 4, không phải 1'); }
// ---- L3 tr.14: OLS một biến
{ const X = [0.13, 1.02, 3, -2.5, 1.44, 5, -1.74, 7.5], Y = [-1, -0.17, 1.61, -2, 0.1, 3.36, -2.46, 5.56], mx = ml.mean(X), my = ml.mean(Y);
  const w1 = ml.sum(X.map((x, i) => (x - mx) * (Y[i] - my))) / ml.sum(X.map(x => (x - mx) ** 2));
  near(w1, 0.81, 0.005, 'L3 tr.14 w1'); near(my - w1 * mx, -0.78, 0.005, 'L3 tr.14 w0'); }
// ---- L2 tr.17, 25: bảng chuẩn hóa khớp với s chia n-1, không khớp với n
{ const z = (a, d) => a.map(x => (x - ml.mean(a)) / Math.sqrt(ml.variance(a, d)));
  [[[13724, 14075, 23852, 90796, 29955, 247, 28541, 3395], [-0.416, -0.403, -0.060, 2.287, 0.154, -0.888, 0.104, -0.778], 'Population'],
    [[40.24, 46.73, 40.72, 22.87, 28.84, 37.37, 28.9, 22.05], [0.748, 1.464, 0.801, -1.169, -0.511, 0.431, -0.504, -1.260], 'Under15']].forEach(([a, s, n]) => {
    z(a, 1).forEach((v, i) => near(v, s[i], 0.001, 'L2 tr.25 ' + n + ' dòng ' + (i + 1))); ok(z(a, 0).some((v, i) => Math.abs(v - s[i]) > 0.05), 'L2 tr.25 ' + n + ': chia n không khớp'); }); }
// ---- L11 tr.28: tỉ trọng dữ liệu phi cấu trúc không tăng, email tăng nhanh hơn (số đọc từ ảnh slide)
{ const U = [11430, 226716], D = [1952, 32188], E = [1652, 44091], sh = j => U[j] / (U[j] + D[j] + E[j]);
  near(sh(0), 0.760, 0.0005, 'L11 tr.28 tỉ trọng 2008'); near(sh(1), 0.748, 0.0005, 'L11 tr.28 tỉ trọng 2015'); ok(E[1] / E[0] > U[1] / U[0], 'L11 tr.28 email tăng nhanh hơn'); }
// ---- L11 tr.30: 1024×1024 là ~1 triệu chiều chỉ với ảnh xám
ok(1024 ** 2 === 1048576 && 3 * 1024 ** 2 === 3145728, 'L11 tr.30 số chiều ảnh');
done();
