/* Kiểm đáp án Bài 8-9:  node web/tools/check-ch08.js
   Đề và đáp án đọc từ web/data/ch08.js: tọa độ, tâm, ma trận được phân tích lại từ chữ của đề. */
'use strict';
const ml = require('./ml.js');
const { ok, near, cell, done } = ml.checker();
const Engine = require('../js/quiz-engine.js');
const Q = ml.lesson('ch08'), q = n => Q['ch08-' + n], P = (n, i) => q(n).parts[i];
const r2 = x => +x.toFixed(2), r4 = x => +x.toFixed(4), sum = ml.sum, mean = ml.mean, range = n => [...Array(n).keys()];
const sq = (a, b) => ml.dist(a, b) ** 2, ctr = pts => pts[0].map((_, j) => mean(pts.map(p => p[j])));
const setCell = (qq, k, names, bad = {}) => { ok(Engine.cellOk(qq, k, names.join(', ')), (qq.id || qq.stem) + ' ô tập ' + k + ': tính được ' + names + ', đáp án ' + qq.answer[k]); Object.entries(bad).forEach(([w, v]) => ok(!Engine.cellOk(qq, k, v.join(', ')), qq.stem + ' ô ' + k + ': hiểu sai ' + w + ' trùng đáp án')); };
/* Mọi hiểu sai phải ra số khác đáp án; thử cả bản đã làm tròn. */
const num = (qq, k, v, bad) => cell(qq, k, [v, +v.toFixed(Engine.cellTol(qq, k) < 0.005 ? 3 : 2)], bad);

/* ---------- đọc đề ---------- */
const braces = s => s.match(/\{([^{}]*\d[^{}]*)\}/)[1].split(',').map(x => [+x]);           // {1, 2, 3} đầu tiên có số
const points = s => [...s.matchAll(/([A-Z]\d?)\((-?\d+), (-?\d+)\)/g)].map(m => ({ n: m[1], p: [+m[2], +m[3]] }));   // A(8, 5)
const pairs = s => [...s.matchAll(/\((-?[\d.]+)[,;] (-?[\d.]+)\)/g)].map(m => [+m[1], +m[2]]);
function matrix(code) { // tam giác dưới -> {names, D}
  const L = code.split('\n').filter(l => l.trim()).map(l => l.trim().split(/\s+/)), names = L[0], D = names.map(() => []);
  L.slice(1).forEach((r, i) => { ok(r[0] === names[i] && r.length === i + 2, 'ma trận lệch dòng ' + r[0]); r.slice(1).forEach((v, j) => { D[i][j] = D[j][i] = +v; }); });
  const v = names.flatMap((_, i) => range(i).map(j => D[i][j])); ok(new Set(v).size === v.length, 'ma trận có hai giá trị bằng nhau, có thể hòa');
  return { names, D };
}

/* ---------- thuật toán, cài từ định nghĩa ---------- */
/* K-means: mảng các vòng; phần tử cuối là trạng thái dừng. Báo lỗi nếu có điểm cách đều hai tâm hoặc cụm rỗng. */
function kmeans(X, C, what) {
  const H = []; let old = '';
  for (let t = 0; t < 100; t++) {
    const a = X.map(x => { const d = C.map(c => sq(x, c)), m = Math.min(...d); ok(d.filter(v => v < m + 1e-9).length === 1, what + ': điểm ' + x + ' cách đều hai tâm ở vòng ' + (t + 1)); return d.indexOf(m); });
    if (a.join() === old) return H; old = a.join();
    ok(C.every((_, j) => a.includes(j)), what + ': cụm rỗng'); C = C.map((_, j) => ctr(X.filter((_, i) => a[i] === j)));
    H.push({ a, C, sse: sum(X.map((x, i) => sq(x, C[a[i]]))), abs: sum(X.map((x, i) => ml.dist(x, C[a[i]]))) });
  }
}
const sseOf = (X, a) => sum([...new Set(a)].map(j => { const c = X.filter((_, i) => a[i] === j), m = ctr(c); return sum(c.map(x => sq(x, m))); }));
const brute = (X, k) => { let b = Infinity, B; for (let m = 0; m < k ** X.length; m++) { const a = X.map((_, i) => Math.floor(m / k ** i) % k); if (new Set(a).size === k) { const s = sseOf(X, a); if (s < b - 1e-9) { b = s; B = a; } } } return { sse: b, a: B }; };
function sil(X, a, i) {
  const own = X.filter((_, j) => j !== i && a[j] === a[i]).map(x => ml.dist(x, X[i])); if (!own.length) return { s: 0 };
  const A = mean(own), oth = [...new Set(a)].filter(c => c !== a[i]).map(c => X.filter((_, j) => a[j] === c).map(x => ml.dist(x, X[i])));
  const b = Math.min(...oth.map(mean)); return { a: A, b, s: (b - A) / Math.max(A, b), aSelf: sum(own) / (own.length + 1), bAll: mean(oth.flat()) };
}
/* Gộp dần. link nhận mảng khoảng cách mọi cặp. sim = true: gộp cặp LỚN nhất. Kiểm hòa ở mọi bước. */
const LINK = { single: d => Math.min(...d), complete: d => Math.max(...d), average: mean };
function agg(D, link, sim, what) {
  let C = D.map((_, i) => [i]); const H = [];
  while (C.length > 1) {
    const c = []; C.forEach((x, i) => C.slice(i + 1).forEach((y, j) => c.push([link(x.flatMap(u => y.map(v => D[u][v]))), i, i + 1 + j])));
    c.sort((x, y) => sim ? y[0] - x[0] : x[0] - y[0]); ok(c.length < 2 || Math.abs(c[0][0] - c[1][0]) > 1e-9, what + ': hòa khi gộp lần ' + (H.length + 1));
    const [h, i, j] = c[0], n = [...C[i], ...C[j]].sort((x, y) => x - y); C = C.filter((_, t) => t !== i && t !== j).concat([n]); H.push({ h, n, C: C.map(x => x.slice()) });
  }
  return H;
}
const at = (H, k) => H.find(s => s.C.length === k).C;
const dm = X => X.map(x => X.map(y => ml.dist(x, y)));

/* ---------- ví dụ trong thẻ kiến thức ---------- */
{ const h = kmeans([[1], [2], [6], [7]], [[1], [2]], 'thẻ 3'); ok(h.length === 2, 'thẻ 3: 2 vòng có thay đổi'); near(h[0].sse, 14, 1e-9, 'thẻ 3 SSE vòng 1'); near(h[1].sse, 1, 1e-9, 'thẻ 3 SSE vòng 2');
  near(LINK.average([4, 6, 3, 5]), 4.5, 1e-9, 'thẻ 8 average'); near(2 + .25 * 4, 3, 1e-9, 'thẻ 7'); }

/* ---------- q03, q04 ---------- */
{ const t = [...q('q03').stem.matchAll(/\((\d), (\d), (\d)\)/g)].map(m => m.slice(1).map(Number)), d = t[0].map((x, i) => Math.abs(x - t[1][i]));
  num(q('q03'), '0|0', sum(d)); num(q('q03'), '1|0', ml.dist(...t), { 'quên căn': sq(...t) }); num(q('q03'), '2|0', d.filter(Boolean).length, { 'đếm chiều giống': d.filter(x => !x).length }); }
{ const X = pairs(q('q04').stem), c = ctr(X), s = sum(X.map(x => sq(x, c))); ok(X.length === 3, 'q04 đọc 3 điểm'); num(q('q04'), '0|0', c[0]); num(q('q04'), '0|1', c[1]);
  num(q('q04'), '0|2', s, { S1: sum(X.map(x => ml.dist(x, c))), 'chia n': s / 3 }); near(sum(X.map(x => ml.dist(x, c))), 9.08, .005, 'q04 số nhiễu'); near(s / 3, 11.33, .005, 'q04 số nhiễu'); }

/* ---------- K-means ---------- */
{ // q06
  const T = points(q('q06').stem), X = T.map(t => t.p), h = kmeans(X, [X[0], X[2]], 'q06'); ok(T.length === 6, 'q06 đọc 6 điểm'); const mem = (s, j) => T.filter((_, i) => s.a[i] === j).map(t => t.n);
  [0, 1].forEach(j => { setCell(q('q06'), j + '|0', mem(h[0], j), { 'làm hai vòng': mem(h[1], j) }); [0, 1].forEach(d => num(q('q06'), j + '|' + (d + 1), h[0].C[j][d], { 'làm hai vòng': h[1].C[j][d] })); });
  num(q('q06'), '2|3', h[0].sse, { 'làm hai vòng': h[1].sse, S1: h[0].abs }); near(h[1].sse, 16.67, .005, 'q06 số trong lời giải');
}
{ // q07
  const X = braces(q('q07').stem), h = kmeans(X, [[4], [5]], 'q07'); ok(h.length === 3, 'q07 đúng 3 vòng có thay đổi');
  h.forEach((s, i) => { num(q('q07'), i + '|0', s.C[0][0]); num(q('q07'), i + '|1', s.C[1][0]); num(q('q07'), i + '|2', s.sse, { S1: s.abs }); });
}
{ // q08: chỉ tâm 30 rỗng, tâm hai dời sang 9.5
  const X = braces(q('q08').stem), C = [[2], [9], [30]], a = X.map(x => { const d = C.map(c => sq(x, c)); return d.indexOf(Math.min(...d)); }); ok(!a.includes(2) && a.includes(0) && a.includes(1), 'q08 chỉ cụm 3 rỗng');
  near(mean(X.filter((_, i) => a[i] === 1).map(x => x[0])), 9.5, 1e-9, 'q08 d'); near(mean(X.map(x => x[0])), 5, 1e-9, 'q08 c');
}
{ // q10
  const X = points(q('q10').stem).map(t => t.p), h1 = kmeans(X, [X[0], X[1]], 'q10a').pop(), h2 = kmeans(X, [X[0], X[3]], 'q10b').pop(), swap = kmeans(X, [X[1], X[0]], 'q10c').pop();
  num(P('q10', 0), '0|0', h1.sse, { S3: h2.sse, S1: h1.abs }); num(P('q10', 0), '1|0', h2.sse, { S1: h2.abs }); near(brute(X, 2).sse, h2.sse, 1e-9, 'q10: khởi tạo 2 là tối ưu toàn cục'); near(swap.sse, 64, 1e-9, 'q10 đảo tâm vẫn 64');
  const D = [1, 2, 3].map(i => sq(X[0], X[i])); near((D[1] + D[2]) / sum(D), .94, .005, 'q10 xác suất K-means++');
}
{ // q11
  const X = braces(q('q11').stem), h = kmeans(X, [[2], [9]], 'q11'), s = h.pop(); ok(h.length === 1 && s.a.join() === '0,0,0,0,0,0,1', 'q11 cụm cuối'); near(h[0].C[1][0], 19.25, 1e-9, 'q11 tâm vòng 1'); near(s.sse, brute(X, 2).sse, 1e-9, 'q11: đây còn là nghiệm tối ưu, nên lỗi do ngoại lai chứ không do khởi tạo');
  const m = [mean([1, 2, 3, 8]), mean([9, 10, 50])]; ok(m[0] === 3.5 && m[1] === 23 && (m[0] + m[1]) / 2 > 10, 'q11 d không phải điểm dừng');
}
{ // q12: hai vòng tròn, khe 2, bước kề nhau ~0.1
  const X = [1, 3].flatMap(r => range(Math.round(2 * Math.PI * r / .4)).map((_, i, A) => [r * Math.cos(i * 2 * Math.PI / A.length + .1 * r), r * Math.sin(i * 2 * Math.PI / A.length + .1 * r)])), inner = X.filter(x => Math.hypot(...x) < 2).length;
  const run = link => { let C = X.map((_, i) => [i]); const D = dm(X); while (C.length > 2) { let b = [Infinity]; C.forEach((x, i) => C.forEach((y, j) => { if (j > i) { const h = link(x.flatMap(u => y.map(v => D[u][v]))); if (h < b[0] - 1e-12) b = [h, i, j]; } })); const n = [...C[b[1]], ...C[b[2]]]; C = C.filter((_, t) => t !== b[1] && t !== b[2]).concat([n]); } return C.some(c => c.length === inner && c.every(i => i < inner)); };
  ok(run(LINK.single) && !run(LINK.complete), 'q12: single tách được hai vòng, complete thì không');
}
{ // q13, q16: chỗ gấp = mức giảm trước trừ mức giảm sau lớn nhất
  const row = (c, n) => c.split('\n').find(l => l.startsWith(n)).match(/\d+\.?\d*/g).map(Number), elbow = s => { const d = s.slice(1).map((v, i) => s[i] - v), b = d.slice(1).map((v, i) => d[i] - v); return b.indexOf(Math.max(...b)) + 2; };
  const s = row(q('q13').code, 'SSE'); ok(s.length === 8 && elbow(s) === 4, 'q13 elbow = 4'); ok(s.slice(1).map((v, i) => s[i] - v).join() === '310,280,235,13,11,8,5', 'q13 mức giảm');
  const e = row(q('q16').code, 'SSE'), z = row(q('q16').code, 'silhouette'); ok(e.slice(1).map((v, i) => e[i] - v).join() === '190,60,60,12,8', 'q16 mức giảm'); ok(z.length === 5 && z.indexOf(Math.max(...z)) === 0 && [...z].sort((a, b) => b - a)[1] === z[2], 'q16 silhouette lớn nhất ở 2, nhì ở 4');
}
{ // q14, q40
  const g = [...q('q14').stem.matchAll(/[ABC] = \{([^}]*)\}/g)].map(m => m[1].split(',').map(Number)), X = g.flat().map(x => [x]), a = g.flatMap((c, i) => c.map(() => i)), s = sil(X, a, X.findIndex(x => x[0] === 9));
  num(q('q14'), '0|0', s.a, { S6: s.aSelf }); num(q('q14'), '0|1', s.b, { S7: s.bAll, 'điểm gần nhất': 3 }); num(q('q14'), '0|2', s.s, { S6: (s.b - s.aSelf) / s.b, S7: (s.bAll - s.a) / s.bAll, 'chia cho a': (s.b - s.a) / s.a });
  const Y = braces(q('q40').stem), h = kmeans(Y, [[1], [8.5]], 'q40'), t = sil(Y, h[0].a, 3), qq = P('q40', 0); ok(h.length === 1 && h[0].a.join() === '0,0,0,1,1' && h[0].C.join() === '1,8.5', 'q40 K-means đã dừng ở hai cụm của đề');
  num(qq, '0|0', t.a, { S6: t.aSelf }); num(qq, '0|1', t.b); num(qq, '0|2', t.s, { 'bỏ dấu': -t.s, 'chia cho b': (t.b - t.a) / t.b });
}

/* ---------- K-means++, online ---------- */
{ const [c, ...X] = pairs(q('q18').stem).concat([[0, 1], [2, 5], [10, 5]]), D = X.map(x => ml.dist(x, c)), s = sum(D.map(d => d * d)); ok(q('q18').rows.join() === X.map(x => '(' + x.join(', ') + ')').join(), 'q18 điểm khớp nhãn hàng');
  D.forEach((d, i) => num(q('q18'), i + '|0', d * d / s, { S9: d / sum(D), 'chia đều': 1 / 3 })); }
const online = (C, X, g, stale) => { const C0 = C.map(c => c.slice()); C = C.map(c => c.slice()); X.forEach((x, t) => { const d = (stale ? C0 : C).map(c => sq(x, c)), m = Math.min(...d); if (!stale) ok(d.filter(v => v < m + 1e-9).length === 1, 'online: hòa tại ' + x); const j = d.indexOf(m); C[j] = C[j].map((v, i) => v + g[t] * (x[i] - v)); }); return C; };
{ const p = pairs(q('q19').stem), g = [...q('q19').stem.matchAll(/γ = ([\d.]+\d)/g)].map(m => +m[1]); ok(p.length === 5 && g.join() === '0.5,0.25,0.2', 'q19 đọc đề'); const C = online(p.slice(0, 2), p.slice(2), g), w = online(p.slice(0, 2), p.slice(2), g, true);
  ok(ml.dist(w.flat(), [2, 1, 9.2, 7.7]) < 1e-9, 'q19 số nhiễu'); [0, 1].forEach(j => [0, 1].forEach(d => num(q('q19'), j + '|' + d, C[j][d], { S11: w[j][d] })));
  [[4, 5, 9], [9, 5, 4]].forEach((o, i) => { ok(q('q42').rows[i] === o.join(', '), 'q42 hàng'); const r = online([[0], [10]], o.map(x => [x]), [.5, .5, .5]); num(q('q42'), i + '|0', r[0][0]); num(q('q42'), i + '|1', r[1][0]); }); ok(q('q42').answer['0|0'] !== q('q42').answer['1|0'], 'q42 thứ tự có ảnh hưởng'); }
near(100 ** -1, .01, 1e-12, 'q22'); near(100 ** -.6, .063, .0005, 'q22');
{ // q20: p-chuỗi, số mũ của γ là p: cần p ≤ 1 và 2p > 1
  [[1, 1], [0, 0], [2, 0], [.4, 0]].forEach(([p, good], i) => ok((p <= 1 && 2 * p > 1) === !!good && q('q20').answer.includes('abcd'[i]) === !!good, 'q20 phương án ' + 'abcd'[i])); }
{ // q34
  const D = [...Array(5).fill(1), ...Array(6).fill(5), 10], s2 = sum(D.map(d => d * d)), s1 = sum(D), qq = P('q34', 0); num(qq, '0|0', 100 / s2, { S9: 10 / s1 }); num(qq, '1|0', 150 / s2, { S9: 30 / s1, 'một điểm': 25 / s2 }); near(s2, 255, 0, 'q34 tổng'); ok(100 / s2 > 25 / s2 && 150 > 100, 'q34 nhận xét');
}

/* ---------- phân cấp ---------- */
{ const p = pairs(q('q24').stem), d = [ml.dist(p[0], p[2]), ml.dist(p[1], p[2])], c = ml.dist(ctr(p.slice(0, 2)), p[2]), v = [Math.min(...d), Math.max(...d), mean(d), c]; v.forEach((x, i) => num(q('q24'), i + '|0', x, Object.fromEntries(v.map((y, j) => ['cách ' + j, y]).filter((_, j) => j !== i)))); }
function mergeTable(qq, M, H, wrong) { // wrong: lịch sử gộp theo hiểu sai; ít nhất một ô phải khác
  H.forEach((s, i) => { if (qq.answer[i + '|0']) setCell(qq, i + '|0', s.n.map(j => M.names[j])); num(qq, i + '|1', s.h); });
  Object.entries(wrong).forEach(([w, G]) => ok(G.some((s, i) => !Engine.cellOk(qq, i + '|1', s.h) || (qq.answer[i + '|0'] && !Engine.cellOk(qq, i + '|0', s.n.map(j => M.names[j]).join(',')))), 'hiểu sai ' + w + ' cho cùng bảng'));
}
{ const M = matrix(q('q25').code), s = agg(M.D, LINK.single, 0, 'q25'), c = agg(M.D, LINK.complete, 0, 'q26'); ok(q('q25').code === q('q26').code, 'q25, q26 cùng ma trận'); mergeTable(q('q25'), M, s, { S13: c }); mergeTable(q('q26'), M, c, { S13: s }); }
{ // q27
  const L = [...q('q27').code.matchAll(/Lần \d\s+(.+?)\s+độ cao ([\d.]+)/g)].map(m => [m[1], +m[2]]), cut = h => 7 - L.filter(l => l[1] < h).length; ok(L.length === 6 && L.every((l, i) => !i || l[1] > L[i - 1][1]), 'q27 độ cao tăng');
  num(q('q27'), '0|0', cut(2.5), { S15: 7 - cut(2.5) }); num(q('q27'), '1|0', cut(5), { S15: 7 - cut(5) });
  let C = [...'ABCDEFG']; L.slice(0, 4).forEach(l => { const x = [...l[0].replace(/[^A-G]/g, '')].sort().join(''); C = C.filter(c => !x.includes(c[0])).concat([x]); }); ok(C.length === 3, 'q27 còn 3 cụm'); setCell(q('q27'), '2|0', [...C.find(c => c.includes('D'))], { 'cắt k = 2': [...'DEFG'] });
}
{ // q35: độ tương tự
  const M = matrix(q('q35').code.replace(/\s1\.00/g, ' 9')); const D = M.D, c = agg(D, LINK.single, 1, 'q35'); // min của độ tương tự = cặp kém giống nhất
  mergeTable(q('q35'), M, c, { S23: agg(D, LINK.complete, 0, 'q35 sai'), 'single-link (lấy max)': agg(D, LINK.complete, 1, 'q35 max') });
}
{ // q36: cả ba kiểu đều đi qua trạng thái P, Q, R
  const X = braces(q('q36').stem).map(x => x), D = dm(X), nm = c => c.join() === '0,1,2' ? 'P' : c.join() === '3' ? 'Q' : c.join() === '4,5' ? 'R' : '?', C = [[0, 1, 2], [3], [4, 5]];
  ['single', 'complete', 'average'].forEach((k, i) => {
    let S = X.map((_, i) => [i]); // không kiểm hòa: 0–1 và 16–17 bằng nhau nhưng không ảnh hưởng nhau
    while (S.length > 3) { let b = [Infinity]; S.forEach((x, a) => S.forEach((y, c) => { if (c > a) { const h = LINK[k](x.flatMap(u => y.map(v => D[u][v]))); if (h < b[0] - 1e-12) b = [h, a, c]; } })); const n = [...S[b[1]], ...S[b[2]]].sort(); S = S.filter((_, t) => t !== b[1] && t !== b[2]).concat([n]); }
    ok(S.map(nm).sort().join('') === 'PQR', 'q36 ' + k + ' đi qua P, Q, R');
    const h = [[0, 1], [1, 2], [0, 2]].map(([a, b]) => [LINK[k](C[a].flatMap(u => C[b].map(v => D[u][v]))), nm(C[a]) + nm(C[b])]).sort((a, b) => a[0] - b[0]); ok(h[1][0] - h[0][0] > 1e-9 && Engine.cellOk(P('q36', 0), i + '|0', h[0][1]), 'q36 ' + k + ' gộp ' + h[0][1]);
  });
}
{ // q37: thử ngẫu nhiên có hạt giống trong hình chữ nhật 12 × 9
  let s = 7; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647; near(Math.hypot(12, 9), 15, 0, 'q37 đường chéo');
  const X = range(30).map(() => [12 * rnd(), 9 * rnd()]), D = dm(X); Object.entries(LINK).forEach(([k, l]) => ok(Math.max(...agg(D, l, 0, 'q37').map(h => h.h)) <= 15, 'q37 ' + k + ' ≤ 15'));
  const L = X.filter(x => x[0] < 6), R = X.filter(x => x[0] >= 6), inc = sum(X.map(x => sq(x, ctr(X)))) - [L, R].map(c => sum(c.map(x => sq(x, ctr(c))))).reduce((a, b) => a + b); ok(inc > 40, 'q37 Ward (mức tăng SSE) vượt 40: ' + inc);
}
{ // q38: công thức rút gọn so với SSE tính thẳng; mỗi cụm 10 điểm dựng đối xứng quanh tâm
  const mk = (n, m) => range(n).map(i => [m + (n > 1 ? (i - (n - 1) / 2) * .1 : 0)]), G = [mk(10, 0), mk(10, 4), mk(1, 10)], S = c => sum(c.map(x => sq(x, ctr(c)))), d = (a, b) => S([...a, ...b]) - S(a) - S(b);
  const v = [d(G[0], G[1]), d(G[1], G[2]), d(G[0], G[2])]; v.forEach((x, i) => num(P('q38', 0), i + '|0', x, { 'quên hệ số cỡ cụm': [16, 36, 100][i] })); ok(v[1] === Math.min(...v), 'q38 Ward gộp BC, centroid gộp AB (4 < 6 < 10)');
}
{ // tl2
  const M = matrix(q('tl2').code), H = Object.fromEntries(Object.keys(LINK).map(k => [k, agg(M.D, LINK[k], 0, 'tl2 ' + k)])); mergeTable(P('tl2', 0), M, H.average, { single: H.single, complete: H.complete });
  const D = M.D, w = ((D[2][3] + D[2][4]) / 2 + D[2][0]) / 2, wB = ((D[1][3] + D[1][4]) / 2 + D[1][0]) / 2, w2 = (wB + D[1][2]) / 2; // S14: C bị gộp trước B
  ok(w === 10.75 && wB === 11 && w2 === 13 && !Engine.cellOk(P('tl2', 0), '2|1', w) && !Engine.cellOk(P('tl2', 0), '3|1', w2), 'tl2 S14');
  const sets = ['single', 'complete', 'average'].map(k => at(H[k], 2).find(c => c.includes(2)).map(j => M.names[j])); sets.forEach((s, i) => setCell(P('tl2', 1), i + '|0', s)); ok(new Set(sets.map(String)).size === 3, 'tl2 ba kết quả khác nhau');
  ok(H.single.map(s => s.h).join() === '4,5,8,10' && H.complete.map(s => s.h).join() === '4,8,12,15', 'tl2 độ cao trong lời giải');
}

/* ---------- nâng cao còn lại ---------- */
{ // q31
  const [c1, c2, x] = pairs(q('q31').stem), f = [v => v, v => [v[0], v[1] * 1000], v => [(v[0] - 20) / 40, (v[1] - 5) / 20]], near1 = [];
  f.forEach((g, i) => { const d = [c1, c2].map(c => ml.dist(g(x), g(c))); d.forEach((v, j) => num(P('q31', 0), i + '|' + j, v, { 'quên căn': v * v })); near1.push(d[0] < d[1]); }); ok(near1.join() === 'true,false,true', 'q31 đổi cụm khi dùng nghìn');
  const L1 = c => Math.abs(x[0] - c[0]) + 1000 * Math.abs(x[1] - c[1]); ok(L1(c1) === 3003 && L1(c2) === 1017, 'q31 L1');
}
{ // q32
  const X = braces(q('q32').stem), h = kmeans(X, [[4], [13]], 'q32')[0], w = [10 / 3, 11.5], ws = sum(X.map((x, i) => (x[0] - w[h.a[i]]) ** 2)), qq = P('q32', 1); ok(h.a.join() === '0,0,1,1,1', 'q32 bước 1 đúng'); near(ws, 10.97, .005, 'q32 SSE in trong đề');
  num(qq, '0|0', h.C[0][0], { S21: w[0] }); num(qq, '0|1', h.C[1][0], { S21: w[1] }); num(qq, '0|2', h.sse, { S21: ws, S1: h.abs });
}
{ // q39
  const X = braces(q('q39').stem).map(x => x[0]); q('q39').options.forEach(o => { const g = [...o.text.matchAll(/\{([^}]*)\}/g)].map(m => m[1].split(',').map(Number)); ok(g.flat().sort((a, b) => a - b).join() === X.join(), 'q39 ' + o.id + ' đủ điểm');
    const m = g.map(mean), d = X.map(x => m.map(c => Math.abs(x - c))); ok(d.every(v => Math.abs(v[0] - v[1]) > 1e-9), 'q39 ' + o.id + ' không hòa'); ok(X.every((x, i) => g[d[i][0] < d[i][1] ? 0 : 1].includes(x)) === q('q39').answer.includes(o.id), 'q39 ' + o.id); });
  near(sseOf(X.map(x => [x]), [0, 0, 1, 1]), 10, 1e-9, 'q39 SSE'); near(sseOf(X.map(x => [x]), [0, 0, 0, 1]), 12.67, .005, 'q39 SSE');
}
{ // q41
  const R = q('q41').code.split('\n').slice(1).map(l => l.replace(/Cụm \d/, '').trim().split(/\s+/).map(Number)), n = sum(R.flat()); ok(n === 150, 'q41 150 ảnh'); num(P('q41', 0), '0|0', sum(R.map(r => Math.max(...r))) / n, { 'trung bình ba tỉ lệ': mean(R.map(r => Math.max(...r) / sum(r))), 'chỉ cụm 1': .8 });
}
{ // tl1
  const T = points(q('tl1').stem), X = T.map(t => t.p), h = kmeans(X, [X[0], X[2]], 'tl1'), e = h[2], mem = (s, j) => T.filter((_, i) => s.a[i] === j).map(t => t.n); ok(T.length === 6 && h.length === 3, 'tl1 ba vòng'); [32, 20, 8].forEach((v, i) => near(h[i].sse, v, 1e-9, 'tl1 SSE vòng ' + (i + 1))); near(brute(X, 2).sse, 8, 1e-9, 'tl1 kết quả là tối ưu');
  [0, 1].forEach(j => { setCell(P('tl1', 0), j + '|0', mem(h[0], j)); [0, 1].forEach(d => { num(P('tl1', 0), j + '|' + (d + 1), h[0].C[j][d]); num(P('tl1', 1), j + '|' + d, h[1].C[j][d]); }); });
  setCell(P('tl1', 2), '0|0', mem(e, 0), { S2: mem(h[0], 0) }); num(P('tl1', 2), '0|1', e.sse, { S2: h[0].sse, S1: e.abs });
  const s = sil(X, e.a, 1), bc = ml.dist(X[1], e.C[0]); num(P('tl1', 3), '0|0', s.a, { S6: s.aSelf }); num(P('tl1', 3), '0|1', s.b, { 'tới tâm': bc }); num(P('tl1', 3), '0|2', s.s, { S6: (s.b - s.aSelf) / s.b }); near(bc, 5.852, .0006, 'tl1 số sai');
}
{ // tl3
  const T = points(q('tl3').stem), X = T.map(t => t.p), I = n => T.findIndex(t => t.n === n), D2 = C => X.map(x => Math.min(...C.map(c => sq(x, X[I(c)])))), d = D2(['A']), s = sum(d), d1 = d.map(Math.sqrt), pick = (d, u) => { let c = 0; return T[d.findIndex(v => (c += v / sum(d)) >= u)].n; };
  ok(X.length === 7 && Math.abs(s - 269) < 1e-9, 'tl3 tổng 269'); ['D', 'G'].forEach((n, i) => num(P('tl3', 0), i + '|0', d[I(n)] / s, { S9: d1[I(n)] / sum(d1) })); near(d1[I('G')] / sum(d1), .259, .0006, 'tl3 số sai');
  ok(pick(d, .6) === P('tl3', 1).options.find(o => o.id === P('tl3', 1).answer[0]).text, 'tl3 c2'); const e = D2(['A', 'F']); near(sum(e), 117, 1e-9, 'tl3 tổng 117'); num(P('tl3', 2), '0|0', (e[I('D')] + e[I('E')]) / 117, { 'không cập nhật D': (d[I('D')] + d[I('E')]) / s }); ok(pick(e, .5) === 'E', 'tl3 c3');
  const run = n => kmeans(X, [...n].map(c => X[I(c)]), 'tl3 ' + n).pop().sse; num(P('tl3', 3), '0|0', run('AFE')); num(P('tl3', 3), '1|0', run('BFG')); near(brute(X, 3).sse, run('AFE'), 1e-9, 'tl3 AFE đạt tối ưu');
}
{ // tl4
  const m = [...q('tl4').stem.matchAll(/([a-f]) = (\d+)/g)], X = m.map(t => [+t[2]]), nm = m.map(t => t[1]), D = dm(X), H = ['single', 'complete'].map(k => agg(D, LINK[k], 0, 'tl4 ' + k)); ok(X.length === 6, 'tl4 6 điểm');
  H.forEach((h, j) => { h.forEach((s, i) => num(P('tl4', 0), i + '|' + j, s.h)); const C = at(h, 2), a = X.map((_, i) => C.findIndex(c => c.includes(i))), S = X.map((_, i) => sil(X, a, i)); setCell(P('tl4', 1), j + '|0', C[a[5]].map(i => nm[i])); num(P('tl4', 2), j + '|0', S[3].s, { S6: (S[3].b - S[3].aSelf) / Math.max(S[3].b, S[3].aSelf) }); near(mean(S.map(x => x.s)), [.326, .529][j], .0006, 'tl4 trung bình cho sẵn'); });
}
done();
