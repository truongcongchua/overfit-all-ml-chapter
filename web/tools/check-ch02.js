/* Kiểm đáp án Bài 2:  node web/tools/check-ch02.js
   Đề và đáp án đọc từ web/data/ch02.js, không chép tay. Câu q19 chạy thêm bằng Python nếu máy có. */
'use strict';
const ml = require('./ml.js');
const { ok, near, cell, done } = ml.checker();
const Q = ml.lesson('ch02'), q = n => Q['ch02-' + n];
const nums = s => (s.replace(/−/g, '-').match(/-?\d+(\.\d+)?/g) || []).map(Number);
const lines = (code, skip = 0) => code.split('\n').slice(skip).map(l => l.trim().split(/\s{2,}|\s+(?=[?\d-])/));
const known = a => a.filter(x => x !== '?').map(Number);
const mm = (x, a) => (x - Math.min(...a)) / (Math.max(...a) - Math.min(...a));
let seed = 2; const rnd = () => (seed = seed * 48271 % 2147483647) / 2147483647;

/* ---------- giá trị thiếu ---------- */
{ // q06
  const [, A, L] = q('q06').code.split('\n').map(l => l.trim().split(/\s+/).slice(1)), g = c => A.filter((_, i) => L[i] === c), z = a => ml.sum(known(a)) / a.length;
  ok(A.length === 7 && L.length === 7, 'q06 7 mẫu'); ok(L[2] === 'X' && L[6] === 'Y' && A[2] === '?' && A[6] === '?', 'q06 vị trí thiếu');
  cell(q('q06'), '0|0', [ml.mean(known(A))], { 'S1 chia cả ô thiếu': z(A) }); cell(q('q06'), '1|0', [ml.mean(known(g('X')))], { 'S1': z(g('X')) }); cell(q('q06'), '2|0', [ml.mean(known(g('Y')))], { 'S1': z(g('Y')) });
}
{ // q07
  const [H, ...R] = q('q07').code.split('\n').map(l => l.trim().split(/\s+/)); ok(R.length === 5 && R.every(r => r.length === 9), 'q07 bảng 5 × 9');
  const full = drop => R.filter(r => r.every((v, j) => v !== '?' || drop.includes(H[j]))).length;
  cell(q('q07'), '0|0', [full([])]); cell(q('q07'), '1|0', [full(['A1', 'A7'])]);
}
{ // q18: thử trên dữ liệu ngẫu nhiên
  let m = 0, v = 0; for (let t = 0; t < 300; t++) { const a = Array.from({ length: 8 }, () => rnd() * 100), b = [...a, ...Array(4).fill(ml.mean(a))]; if (Math.abs(ml.mean(a) - ml.mean(b)) > 1e-9) m++; if (ml.variance(b) < ml.variance(a) - 1e-9) v++; }
  ok(m === 0 && q('q18').answer.includes('d'), 'q18 d trung bình không đổi'); ok(v === 300 && !q('q18').answer.includes('e'), 'q18 e phương sai giảm');
}
{ // q20: công thức và mô phỏng (mô hình tra giá trị đặc biệt, còn lại đoán bừa)
  const p = q('q20').parts[0], miss = nums(q('q20').stem.match(/thiếu ngẫu nhiên ở (\d+)%/)[1])[0] / 100, n = 200000; let a = 0, b = 0;
  const D = Array.from({ length: n }, () => ({ y: rnd() < .5 ? 1 : 0, x: rnd() < miss ? null : rnd() })), mu = [0, 1].map(c => ml.mean(D.filter(d => d.y === c && d.x !== null).map(d => d.x)));
  ok(mu[0] !== mu[1], 'q20 hai trung bình lớp khác nhau'); const guess = x => x === mu[0] ? 0 : x === mu[1] ? 1 : (rnd() < .5 ? 1 : 0), all = ml.mean(D.filter(d => d.x !== null).map(d => d.x));
  D.forEach(d => { if (guess(d.x === null ? mu[d.y] : d.x) === d.y) a++; if (guess(d.x === null ? all : d.x) === d.y) b++; });
  near(a / n, miss + (1 - miss) / 2, .005, 'q20 mô phỏng, đã điền theo lớp'); near(b / n, .5, .005, 'q20 mô phỏng, khi dùng thật');
  cell(p, '0|0', [miss + (1 - miss) / 2], { 'quên phần đoán bừa': miss, 'hoàn hảo': 1 }); cell(p, '1|0', [.5], { 'như lúc đo': .8 });
}
{ // q25
  const [n, k, a, m, b] = [10, 6, 10, 4, 25], s = q('q25').stem; ok(/10 người\. \*\*6 người\*\* khai, trung bình 10 triệu\. \*\*4 người\*\*.*trung bình 25 triệu/.test(s), 'q25 số trong đề');
  cell(q('q25').parts[0], '0|0', [(k * a + m * a) / n], { 'điền 0': k * a / n }); cell(q('q25').parts[0], '1|0', [(k * a + m * b) / n], { 'trung bình hai nhóm': (a + b) / 2 });
}

/* ---------- mã hóa, chuẩn hóa ---------- */
{ // q08
  const K = ['Đỏ', 'Xanh', 'Vàng'], hot = c => K.map(k => +(k === c)), code = c => [K.indexOf(c) + 1];
  q('q08').rows.forEach((r, i) => { const [a, b] = r.split(' – '); cell(q('q08'), i + '|0', [ml.dist(code(a), code(b))]); cell(q('q08'), i + '|1', [Math.SQRT2, ml.dist(hot(a), hot(b)), 1.41, 1.414], { 'quên căn': 2, 'như mã số': 1 }); });
}
{ // q09
  const X = nums(q('q09').stem.match(/\*\*([\d, ]+)\*\*/)[1]), m = ml.mean(X), s = d => Math.sqrt(ml.variance(X, d)); ok(X.length === 5, 'q09 5 giá trị');
  q('q09').rows.map(Number).forEach((x, i) => { cell(q('q09'), i + '|0', [(x - m) / s(1)], { 'S2 chia n': (x - m) / s(0) }); cell(q('q09'), i + '|1', [mm(x, X)], x === Math.max(...X) ? {} : { 'chia max': x / Math.max(...X) }); });
}
{ // q10
  const [lo, hi, m, s] = q('q10').stem.match(/min = (\d+), max = (\d+), x̄ = (\d+), s = (\d+)/).slice(1).map(Number), N = q('q10').rows.map(Number);
  N.forEach((x, i) => { cell(q('q10'), i + '|0', [(x - lo) / (hi - lo)], { 'S3 tính lại': mm(x, N), 'cắt': Math.min(1, Math.max(0, (x - lo) / (hi - lo))) }); cell(q('q10'), i + '|1', [(x - m) / s], { 'S3 tính lại': (x - ml.mean(N)) / Math.sqrt(ml.variance(N, 1)) }); });
}
{ // q12
  const X = nums(q('q12').stem.match(/\*\*([\d, ]+)\*\*/)[1]), lo = X[0], w = (X[X.length - 1] - lo) / 3; ok(X.length === 9 && X.every((x, i) => !i || x > X[i - 1]), 'q12 9 giá trị tăng dần'); ok(X.every(x => x === lo || x === lo + 3 * w || (x - lo) % w), 'q12 không giá trị nào nằm đúng ranh giới');
  q('q12').rows.map(Number).forEach((x, i) => { const a = Math.min(3, 1 + Math.floor((x - lo) / w)), b = 1 + Math.floor(X.indexOf(x) / 3); cell(q('q12'), i + '|0', [a], a !== b ? { 'lẫn hai cách': b } : {}); cell(q('q12'), i + '|1', [b], a !== b ? { 'lẫn hai cách': a } : {}); });
}
{ // q21
  const X = nums(q('q21').stem.match(/\*\*([\d, ]+)\*\*/)[1]), Y = X.filter(x => x !== 1010), p = q('q21').parts[0]; ok(X.length === 5 && Y.length === 4, 'q21 5 người');
  p.rows.map(Number).forEach((x, i) => { cell(p, i + '|0', [mm(x, X)], { 'lẫn cột': mm(x, Y), 'chia max': x / 1010 + (i ? 0 : .01) }); cell(p, i + '|1', [mm(x, Y)], { 'lẫn cột': mm(x, X) }); });
  near(Math.max(...Y.map(x => mm(x, X))), .03, 1e-9, 'q21 chênh nhiều nhất 0.03');
}
{ // q22
  const P = [...q('q22').stem.matchAll(/\*\*(Q|P1|P2)\*\* = \((\d+), (\d+)\)/g)].map(m => [+m[2], +m[3]]), [a, b, c, d] = q('q22').stem.match(/tuổi từ (\d+) đến (\d+), thu nhập từ (\d+) đến (\d+)/).slice(1).map(Number), N = P.map(([x, y]) => [(x - a) / (b - a), (y - c) / (d - c)]), H = P.map(([x, y]) => [(x - a) / (b - a), y]);
  [P, N].forEach((S, j) => { [1, 2].forEach(k => cell(q('q22'), (k - 1) + '|' + j, [ml.dist(S[0], S[k])], j ? { 'chỉ chuẩn hóa tuổi': ml.dist(H[0], H[k]) } : {})); ok(q('q22').answer['2|' + j] === (ml.dist(S[0], S[1]) < ml.dist(S[0], S[2]) ? 'P1' : 'P2'), 'q22 láng giềng cột ' + j); });
}

/* ---------- lấy mẫu, đặc trưng ---------- */
{ // q23
  const s = q('q23').stem, w = s.match(/(\d+)% sinh viên nội trú và (\d+)%/).slice(1).map(x => x / 100), h = s.match(/\*\*(\d+) giờ\*\*, ngoại trú \*\*(\d+) giờ/).slice(1).map(Number), n = s.match(/\*\*(\d+)\*\* nội trú và \*\*(\d+)\*\*/).slice(1).map(Number), p = q('q23').parts[0];
  const mau = ml.dot(n, h) / ml.sum(n), that = ml.dot(w, h), bg = ml.dot(n.map(x => 10 * x), h) / ml.sum(n) / 10;
  cell(p, '0|0', [mau], { 'thật': that, 'trung bình hai nhóm': ml.mean(h) }); cell(p, '1|0', [that], { 'mẫu': mau, 'trung bình hai nhóm': ml.mean(h) }); cell(p, '2|0', [bg], { 'S15': that });
}
{ // q26
  const R = q('q26').code.split('\n').slice(1).map(l => l.trim().split(/\s+/)), r = R.map(x => x[1] / x[2] * 1000), top = a => R[a.indexOf(Math.max(...a))][0]; r.forEach((v, i) => cell(q('q26'), i + '|0', [v], { 'S16 số đếm': +R[i][1] })); ok(q('q26').answer['3|0'] === top(r) && top(R.map(x => +x[1])) === 'A' && top(r) !== 'A', 'q26 tệ nhất');
}

/* ---------- tf-idf ---------- */
const docsOf = code => code.split('\n').map(l => l.replace(/^d\d+: /, '').split(' '));
const cnt = (d, t) => d.filter(x => x === t).length, dfOf = (D, t) => D.filter(d => d.includes(t)).length;
const tfidf = (D, d, t, plus = 0) => cnt(d, t) * (Math.log2(D.length / dfOf(D, t)) + plus);
{ // q15
  const D = docsOf(q('q15').code); ok(D.length === 4, 'q15 4 văn bản');
  q('q15').rows.forEach((t, i) => { const occ = ml.sum(D.map(d => cnt(d, t))), w = i ? { 'S6 ln': cnt(D[0], t) * Math.log(4 / dfOf(D, t)), 'S5 df đếm lần': cnt(D[0], t) * Math.log2(4 / occ) } : { 'quên idf': 1 }; if (t === 'vàng') w['S6 quên tf'] = Math.log2(4 / dfOf(D, t)); cell(q('q15'), i + '|0', [tfidf(D, D[0], t)], w); });
}
{ // q24
  const R = q('q24').code.split('\n').slice(1).map(l => l.trim().match(/^(.*?)\s+(\d+)\s+(\d+)$/).slice(1));
  ok(R.map(r => r[0]).join() === q('q24').rows.join(), 'q24 thứ tự từ'); R.forEach(([t, a, b], i) => { const x = Math.log2(8 / a), y = Math.log2(16 / (+a + +b)); ok(q('q24').answer[i + '|0'] === (y > x + 1e-9 ? 'T' : y < x - 1e-9 ? 'G' : 'K'), 'q24 ' + t); });
}
{ // tl2, kèm phép thử "N = 2 thì tích vô hướng luôn bằng 0" trên 2000 cặp ngẫu nhiên
  const S = ['hôm', 'nay', 'và'], D = docsOf(q('tl2').code).map(d => d.filter(t => !S.includes(t))), [a, b] = q('tl2').parts, V = a.cols, vec = (E, W, p) => E.map(d => W.map(t => tfidf(E, d, t, p)));
  ok([...new Set(D.flat())].sort().join() === [...V].sort().join(), 'tl2 từ điển'); vec(D, V).forEach((v, i) => v.forEach((x, j) => cell(a, i + '|' + j, [x])));
  cell(b, '0|0', [ml.dot(...vec(D, V))]); cell(b, '1|0', [ml.dot(...vec(D, V, 1))], { 'không cộng 1': 0 });
  let bad = 0; for (let t = 0; t < 2000; t++) { const E = [0, 1].map(() => Array.from({ length: 1 + Math.floor(rnd() * 9) }, () => 'abcdef'[Math.floor(rnd() * 6)])), W = [...new Set(E.flat())]; if (Math.abs(ml.dot(...vec(E, W))) > 1e-12) bad++; } ok(bad === 0, 'tl2 phản ví dụ: ' + bad);
}
{ // q19: điền đáp án vào code, chạy Python trên văn bản của q15 và so với bản JS; mọi lựa chọn khác phải ra kết quả khác
  const a = q('q19'), D = docsOf(q('q15').code), V = [...new Set(D.flat())], fill = pick => a.code.replace(/\{\{(\w+)\}\}/g, (_, id) => pick(a.blanks.find(b => b.id === id)));
  const key = D.map(d => V.map(t => [t, tfidf(D, d, t)])).map(r => r.map(([t, v]) => t + ':' + v.toFixed(4)).sort().join(' ')).join('|');
  const py = src => { const r = require('child_process').spawnSync('python', ['-c', 'import json, sys\ndocs = json.loads(sys.argv[1])\n' + src + '\nprint(json.dumps([[[t, v] for t, v in zip(vocab, r)] for r in X]))', JSON.stringify(D)], { encoding: 'utf8', timeout: 20000 }); let out = 'lỗi: ' + r.stderr; try { out = JSON.parse(r.stdout).map(x => x.map(([t, v]) => t + ':' + v.toFixed(4)).sort().join(' ')).join('|'); } catch (e) { /* giữ thông báo lỗi */ } return { error: r.error, out }; };
  const r = py(fill(b => b.answer)); if (r.error) console.log('Không chạy được Python: bỏ qua phép kiểm q19'); else {
    ok(r.out.replace(/-0\.0000/g, '0.0000') === key, 'q19 code đã điền ra ' + r.out);
    a.blanks.forEach(b => b.choices.filter(c => c !== b.answer).forEach(c => ok(py(fill(x => x === b ? c : x.answer)).out.replace(/-0\.0000/g, '0.0000') !== key, 'q19 lỗ ' + b.id + ' chọn "' + c + '" vẫn ra kết quả đúng')));
  }
}

/* ---------- tl1, tl3 ---------- */
{
  const R = q('tl1').code.split('\n').slice(1).map(l => l.trim().split(/\s+/)), P = q('tl1').parts, K = ['SV', 'NV', 'GV'], num = j => known(R.map(r => r[j])); ok(R.length === 6 && R.every(r => r.length === 5), 'tl1 6 mẫu');
  const F = R.map(r => r.map((v, j) => v === '?' ? ml.mean(known(R.filter(s => s[4] === r[4]).map(s => s[j]))) : v)), col = j => F.map(r => +r[j]), v = r => [mm(+r[1], col(1)), mm(+r[2], col(2)), ...K.map(k => +(k === r[3]))];
  cell(P[0], '0|0', [F[1][1]], { 'trung bình chung': ml.mean(num(1)) }); cell(P[0], '1|0', [F[3][2]], { 'trung bình chung': ml.mean(num(2)) });
  [1, 3].forEach((r, i) => v(F[r]).forEach((x, j) => cell(P[1], i + '|' + j, [x])));
  const m = ml.mean(num(2)); v(['', 30, m, 'Kỹ sư']).forEach((x, j) => cell(P[2], '0|' + j, [x], j === 1 ? { 'lớp A': mm(7, col(2)), 'lớp B': mm(20, col(2)), 'chia cả ô thiếu': mm(ml.sum(num(2)) / 6, col(2)), 'trung bình sau khi điền': mm(ml.mean(col(2)), col(2)) } : {}));
}
{
  const p = q('tl3').parts[0]; cell(p, '0|0', [70 * 2.54], { 'chia': 70 / 2.54 }); let t = 2024 - 1990; if (new Date(2024, 11, 31) < new Date(2024, 6, 3)) t--; cell(p, '2|0', [t]);
}
done();
