/* Kiểm đáp án Bài 11:  node web/tools/check-ch11.js
   Đề và đáp án đọc từ web/data/ch11.js, không chép tay. Các câu xếp loại kiểm bằng đọc. */
'use strict';
const ml = require('./ml.js');
const { ok, near, cell, done } = ml.checker();
const Q = ml.lesson('ch11'), q = n => Q['ch11-' + n];
const body = (code, skip = 1) => code.split('\n').slice(skip).map(l => l.trim().split(/\s{2,}/));

{ // q12
  q('q12').rows.forEach((r, i) => { const [, a, b, k] = r.match(/(\d+) × (\d+), (\S+)/), c = k === 'RGB' ? 3 : 1; cell(q('q12'), i + '|0', [a * b * c], { 'D5 cộng': +a + +b, 'D5 hai chiều': 2, 'sai số kênh': a * b * (4 - c) }); });
}
{ // q13
  const [k, e] = [+q('q13').stem.match(/\*\*(\d+) khoảng/)[1], +q('q13').stem.match(/10\^\{(\d+)\}\*\* mẫu/)[1]], d = q('q13').rows.map(r => +r.match(/d = (\d+)/)[1]), n = 10 ** e;
  cell(q('q13'), '0|0', [k ** d[0]], { 'D6': k * d[0] }); cell(q('q13'), '1|0', [k ** d[1], '1e8'], { 'D6': k * d[1] }); cell(q('q13'), '2|0', [Math.min(1, n / k ** d[2])], { 'đảo': k ** d[2] / n, 'viết 1 thay cho 1%': 1 }); near(n / k ** d[0], 1000, 0, 'q13 mẫu mỗi ô');
}
{ // q15
  const R = body(q('q15').code).map(([, a, b]) => [+a, +b]), p = q('q15').parts, tot = j => ml.sum(R.map(r => r[j])), sh = j => R[0][j] / tot(j), up = R.map(r => r[1] / r[0]); ok(R.length === 3, 'q15 3 loại');
  [0, 1].forEach(j => cell(p[0], j + '|0', [sh(j)], { 'năm kia': sh(1 - j), 'bỏ email': R[0][j] / (R[0][j] + R[1][j]) })); up.forEach((u, i) => cell(p[1], i + '|0', [u], { 'trừ 1': u - 1 })); ok(sh(1) < sh(0) && Math.max(...up) === up[2] && Math.min(...up) > 10, 'q15 kết luận');
}
{ // q17
  const X = [...Array(9).fill(10), 100], z = (D, dd) => { const s = Math.sqrt(ml.variance(D, dd)); return (D[9] - ml.mean(D)) / s; }, p = q('q17').parts[0]; ok(/chín ngày, mỗi ngày 10 đơn; một ngày 100 đơn/.test(q('q17').stem), 'q17 số trong đề');
  cell(p, '0|0', [ml.mean(X)]); cell(p, '1|0', [Math.sqrt(ml.variance(X, 1))], { 'chia n': Math.sqrt(ml.variance(X)) }); cell(p, '2|0', [z(X, 1), 81 / 28.46], { 'chia n': z(X, 0) });
  [11, 50, 1000, 1e6].forEach(v => near(z([...Array(9).fill(10), v], 1), 9 / Math.sqrt(10), 1e-6, 'q17 z không phụ thuộc độ lớn, x = ' + v));
  let s = 7, m = 0; const rnd = () => (s = s * 48271 % 2147483647) / 2147483647; for (let t = 0; t < 5000; t++) { const D = Array.from({ length: 10 }, () => rnd() ** 8 * 1000); m = Math.max(m, ...D.map(x => Math.abs(x - ml.mean(D)) / Math.sqrt(ml.variance(D, 1)))); } ok(m <= 9 / Math.sqrt(10) + 1e-9, 'q17 cận trên của |z| khi n = 10: ' + m);
}
{ // q19
  const n = +q('q19').stem.match(/\*\*(\d+)\*\* thuộc tính/)[1], r = +q('q19').stem.match(/nhầm \*\*(\d+)%/)[1] / 100; let c = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) c++;
  near(c, n * (n - 1) / 2, 0, 'q19 công thức cặp'); cell(q('q19').parts[0], '0|0', [c], { 'có thứ tự': n * (n - 1), 'bình phương': n * n }); cell(q('q19').parts[0], '1|0', [Math.round(c * r)], { 'có thứ tự': n * (n - 1) * r, '1% của 1000': n * r });
}
{ // q20
  const R = body(q('q20').code).map(r => [+r[1], +r[2]]), p = q('q20').parts[0], all = R.map(([a, b]) => Math.sqrt(a * a + b)); ok(R.length === 2, 'q20 hai điểm');
  R.forEach(([a, b], i) => { cell(p, i + '|0', [a]); cell(p, i + '|1', [all[i]], { 'cộng thẳng': a + b, 'quên căn': a * a + b }); }); ok(p.answer['2|0'] === (R[0][0] < R[1][0] ? 'P1' : 'P2') && p.answer['2|1'] === (all[0] < all[1] ? 'P1' : 'P2') && p.answer['2|0'] !== p.answer['2|1'], 'q20 láng giềng đổi');
}
{ // tl1: chạy đủ quy trình trên nhật ký trong đề
  const L = body(q('tl1').code).map(([id, , shop, items, v]) => ({ id, shop, items: items.split(', '), v })), P = q('tl1').parts, hn = L.filter(r => r.shop === 'HN'), u = hn.filter((r, i) => hn.findIndex(x => x.id === r.id) === i); ok(L.length === 9, 'tl1 9 dòng');
  const kn = (D, fix) => D.filter(r => r.v !== '?').map(r => fix && +r.v >= 1000 ? r.v / 1000 : +r.v), m = ml.mean(kn(u, true));
  cell(P[0], '0|0', [hn.length], { 'quên chọn': L.length }); cell(P[0], '1|0', [u.length], { 'quên bỏ trùng': hn.length }); cell(P[0], '2|0', [m], { 'D9 chưa sửa đơn vị': ml.mean(kn(u)), 'chưa bỏ trùng': ml.mean(kn(hn, true)), 'chia cả ô thiếu': ml.sum(kn(u, true)) / u.length });
  near(ml.mean(kn(u)), 10042.5, 1e-9, 'tl1 số trong lời giải'); near(ml.mean(kn(hn, true)), 50, 1e-9, 'tl1 số trong lời giải');
  const T = u.map(r => r.items), r = ml.rule(T, ['Cafe'], ['Bánh']), b = ml.rule(T, ['Bánh'], ['Cafe']), d = ml.rule(hn.map(x => x.items), ['Cafe'], ['Bánh']); cell(P[1], '0|0', [r.conf], { 'đảo chiều': b.conf, 'support': r.supp, 'chưa bỏ trùng': d.conf }); cell(P[1], '1|0', [r.conf / r.lift], { 'chưa bỏ trùng': d.conf / d.lift }); cell(P[1], '2|0', [r.lift, .667 / .714], { 'đảo': 1 / r.lift });
}
{ // tl2
  const [, H, A] = q('tl2').code.split('\n').map(l => l.match(/\d+/g).map(Number)), ae = (f, w) => ml.mean(w.map(i => Math.abs(f(i) - A[i]))), h = i => H[i], pr = i => A[i - 1], a = [0, 1, 2, 3], b = [4, 5, 6], p = q('tl2').parts[0], all = ae(h, [...a, ...b]); ok(H.length === 7 && A.length === 7, 'tl2 7 tuần');
  cell(p, '0|0', [ae(h, a)], { 'gộp': all, 'quên chia': 2 }); cell(p, '1|0', [ae(h, b)], { 'gộp': all, 'quên chia': 37 }); cell(p, '2|0', [ae(pr, b)], { 'so với hệ thống tuần trước': ml.mean(b.map(i => Math.abs(H[i - 1] - A[i]))) });
  near(all, 5.57, .005, 'tl2 MAE gộp'); ok(b.every(i => H[i] === 2 * A[i]) && ae(h, b) / ae(h, a) > 24, 'tl2 gấp đôi, hơn 24 lần');
}
done();
