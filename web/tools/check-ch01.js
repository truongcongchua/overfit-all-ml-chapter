/* Kiểm đáp án Bài 1:  node web/tools/check-ch01.js
   Đề và đáp án đọc từ web/data/ch01.js, không chép tay. Bài phần lớn là khái niệm; script chỉ kiểm các câu có số hoặc có luật rõ ràng. */
'use strict';
const ml = require('./ml.js');
const { ok, near, cell, done } = ml.checker();
const Q = ml.lesson('ch01'), q = n => Q['ch01-' + n];
const same = (a, b, m) => ok([...a].sort().join() === [...b].sort().join(), m + ': tính được ' + a + ', đáp án ' + b);
/* Định nghĩa Mitchell: h = [lỗi học, lỗi mới] overfit so với g */
const over = (h, g) => h[0] < g[0] && h[1] > g[1];
const table = code => Object.fromEntries(code.split('\n').slice(1).map(l => l.trim().split(/\s+/)).map(([k, ...v]) => [k, v.map(Number)]));

{ // q06
  const L = q('q06').stem.match(/4 nhãn: ([^.]+)\./)[1].split(', '); let s = 0; for (let m = 0; m < 1 << L.length; m++) s++; ok(L.length === 4, 'q06 4 nhãn');
  cell(q('q06'), '0|0', [L.length]); cell(q('q06'), '1|0', [s], { 'T3 L đầu ra': 4, 'bỏ tập rỗng': s - 1, 'L nhân 2': 8 });
}
{ // q14
  const T = table(q('q14').code), K = Object.keys(T); ok(K.length === 4, 'q14 4 hàm');
  same(K.filter(h => K.some(g => over(T[h], T[g]))), q('q14').answer, 'q14');
}
{ // q16
  const T = table(q('q16').code), c = ([a, b]) => a > 20 ? 'UF' : b - a > 10 ? 'OF' : 'OK'; ok(/Lỗi học trên 20%/.test(q('q16').stem) && /trên 10 điểm/.test(q('q16').stem), 'q16 luật trong đề');
  q('q16').rows.forEach((r, i) => ok(c(T[r]) === q('q16').answer[i + '|0'], 'q16 ' + r + ' ra ' + c(T[r])));
}
{ // q18: liệt kê mọi hàm đích, mọi cách đoán
  const Y = [[0, 0], [0, 1], [1, 0], [1, 1]], hit = (p, y) => p.filter((v, i) => v === y[i]).length, avg = p => ml.mean(Y.map(y => hit(p, y))), p = q('q18').parts[0];
  [[1, 1], [0, 0]].forEach((g, j) => { cell(p, '0|' + j, [avg(g)]); cell(p, '1|' + j, [hit(g, [1, 1])], { 'như hàng trên': avg(g) }); }); ok(Y.every(g => avg(g) === 1), 'q18 mọi cách đoán đều trung bình 1');
}
{ // q20
  const R = q('q20').code.split('\n').slice(1).map(l => l.match(/\d+/g).map(Number)), at = n => { const r = R.find(x => x[0] === n); return { g: [r[1], r[2]], h: [r[3], r[4]] }; }, a = at(50), b = at(500), c = at(50000);
  const v = { a: over(a.h, a.g), b: a.g[1] < a.h[1] && c.h[1] < c.g[1], c: over(b.h, b.g), d: c.h[1] > a.h[1], e: a.g[1] - c.g[1] === a.h[1] - c.h[1] };
  same(Object.keys(v).filter(k => v[k]), q('q20').answer, 'q20'); ok(a.g[1] - c.g[1] === 2 && a.h[1] - c.h[1] === 22, 'q20 số trong lời giải');
}
{ // q22: công thức và mô phỏng
  const d = +q('q22').stem.match(/\*\*(\d+) thuộc tính nhị phân/)[1], m = +q('q22').stem.match(/đã lưu \*\*(\d+)\*\*/)[1], n = 2 ** d, all = m / n + (1 - m / n) / 2;
  cell(q('q22'), '0|0', [n], { 'd · 2': 2 * d, 'd^2': d * d }); cell(q('q22'), '1|0', [1]); cell(q('q22'), '2|0', [.5], { 'không biết thì sai': 0 }); cell(q('q22'), '3|0', [all], { 'trung bình cộng': .75, 'chỉ phần đã học': m / n, 'chỉ phần lạ': .5 });
  let s = 1, hit = 0; const rnd = () => (s = s * 48271 % 2147483647) / 2147483647, N = 200000; for (let i = 0; i < N; i++) hit += Math.floor(rnd() * n) < m || rnd() < .5 ? 1 : 0; near(hit / N, all, .005, 'q22 mô phỏng');
}
{ // tl1
  const [n, f] = q('tl1').stem.match(/dữ liệu (\d+) sinh viên.*?(\d+) người trượt/).slice(1).map(Number); cell(q('tl1').parts[1], '0|0', [(n - f) / n], { 'tỉ lệ trượt': f / n }); cell(q('tl1').parts[1], '1|0', [0], { 'mọi người trượt': f });
}
{ // tl2
  const P = s => [...s.matchAll(/\(([\d.]+), ([\d.]+)\)/g)].map(m => [+m[1], +m[2]]), [A, B] = q('tl2').stem.split('điểm **mới**').map(P), F = [x => x ** 3 - 4.5 * x * x + 5.5 * x + 1, x => .8 * x + 1.3, () => 2.5], rss = (f, D) => ml.sum(D.map(([x, y]) => (y - f(x)) ** 2)), p = q('tl2').parts;
  ok(q('tl2').stem.includes('x^{3} − 4.5x^{2} + 5.5x + 1') && q('tl2').stem.includes('0.8x + 1.3') && A.length === 4 && B.length === 2, 'tl2 công thức, số điểm trong đề');
  F.forEach((f, i) => { cell(p[0], i + '|0', [rss(f, A)]); if (i < 2) B.forEach(([x], j) => cell(p[1], i + '|' + j, [f(x)])); cell(p[1], i + '|2', [rss(f, B)], { 'chia 2': rss(f, B) / 2 }); });
  const mx = ml.mean(A.map(a => a[0])), my = ml.mean(A.map(a => a[1])), w = ml.sum(A.map(([x, y]) => (x - mx) * (y - my))) / ml.sum(A.map(([x]) => (x - mx) ** 2)); near(w, .8, 1e-9, 'tl2 g là OLS'); near(my - w * mx, 1.3, 1e-9, 'tl2 g là OLS'); near(my, 2.5, 1e-9, 'tl2 c là trung bình');
  const E = F.map(f => [rss(f, A), rss(f, B)]); ok(over(E[0], E[1]) && !over(E[2], E[1]) && E[2][0] > E[1][0] && E[2][1] > E[1][1], 'tl2 kết luận');
}
done();
