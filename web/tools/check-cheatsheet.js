/* Kiểm cheatsheet:  node web/tools/check-cheatsheet.js
   Đọc số ở cột ví dụ trong data/cheatsheet.js rồi so với kết quả tính lại, nên sửa nhầm số trong dữ liệu sẽ bị báo. */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
global.window = global;
const load = f => vm.runInThisContext(fs.readFileSync(path.join(root, f), 'utf8'), { filename: f });
load('data/_registry.js');
fs.readdirSync(path.join(root, 'data')).filter(f => /^ch\d+(-\d+)?\.js$/.test(f)).forEach(f => load('data/' + f));
load('data/cheatsheet.js');

let bad = 0, n = 0;
const err = m => { bad++; console.log('SAI  ' + m); };
const items = new Map(), groups = new Set();

/* ---------- cấu trúc ---------- */
CHEAT.groups.forEach(g => {
  if (groups.has(g.ch)) err('bài ' + g.ch + ' lặp'); groups.add(g.ch);
  const c = DATA.chapters[g.ch];
  if (g.ch !== 'knn' && !c) err('không có bài ' + g.ch);
  g.items.forEach(it => {
    if (items.has(it.id)) err(it.id + ': ID trùng');
    items.set(it.id, it);
    if (!it.name || !(it.formula || it.text)) err(it.id + ': thiếu tên hoặc nội dung');
    if (!it.ref && it.ext !== true) err(it.id + ': thiếu ref và không ghi ngoài slide');
  });
  [g.more || [], ...g.items.map(Object.values)].flat().filter(s => typeof s === 'string').forEach(s => {
    if (s.split('{').length !== s.split('}').length || s.split('**').length % 2 === 0) err('ngoặc nhọn hoặc ** không khớp: ' + s);
    if (/[₀-₉ᵢⱼₖᵀ²]/.test(s)) err('còn chỉ số Unicode, phải viết _{ } hoặc ^{ }: ' + s);
  });
});
DATA.list().forEach(c => { if (c.questions.length && !groups.has(c.id)) err('thiếu công thức cho bài ' + c.id); });

/* ---------- ví dụ số ---------- */
const numbers = s => (s.replace(/_\{[^}]*\}/g, '').replace(/−/g, '-').match(/-?\d+(?:\.\d+)?/g) || []);
/* Các giá trị phải xuất hiện đúng thứ tự trong phần kết quả (sau dấu → cuối), sai số theo số chữ số đã ghi. */
function match(id, text, values) {
  const nums = numbers(text); let p = 0;
  values.forEach(v => {
    n++;
    while (p < nums.length) {
      const d = (nums[p].split('.')[1] || '').length, tol = d ? 0.5 * 10 ** -d + 1e-9 : 1e-9;
      if (Math.abs(+nums[p++] - v) <= tol) return;
    }
    err(id + ': không thấy ' + v + ' trong "' + text + '"');
  });
}
const checked = new Set();
function ex(id, ...values) {
  checked.add(id);
  const it = items.get(id);
  if (!it || !it.ex) return err(id + ': không có ví dụ');
  match(id, it.ex.slice(it.ex.lastIndexOf('→') + 1), values);
}
const { log2, log: ln, exp, hypot, sqrt, max, min, abs } = Math;
const sum = a => a.reduce((x, y) => x + y, 0), mean = a => sum(a) / a.length;
const H = (...a) => -sum(a.map(x => x ? x / sum(a) * log2(x / sum(a)) : 0));
const N = (x, m, v) => exp(-((x - m) ** 2) / 2 / v) / sqrt(2 * Math.PI * v);
const slope = (f, x, d = 1e-5) => (f(x + d) - f(x - d)) / 2 / d;

ex('c02-1', (4 - 2) / (9 - 2));
ex('c02-2', (8 - 5) / 2);
ex('c02-3', mean([4, 6, 10, 14]), mean([4, 6]));
ex('c02-4', 3);
ex('c02-5', 3 * log2(8 / 2));
const X = [0, 1, 2], Y = [1, 1, 4];
const ridge = (lam, penal0) => {
  const a = 3 + (penal0 ? lam : 0), b = sum(X), d = sum(X.map(x => x * x)) + lam, e = sum(Y), f = sum(X.map((x, i) => x * Y[i]));
  return [(d * e - b * f) / (a * d - b * b), (a * f - b * e) / (a * d - b * b)];
};
ex('c03-2', 1 + 4 + 1, 6 / 3);
ex('c03-4', ...ridge(0));
ex('c03-5', ...ridge(1, true));
ex('c03-6', ...ridge(1, false).reverse());
ex('c04-1', H(9, 5));
ex('c04-2', H(9, 5) - 8 / 14 * H(6, 2) - 6 / 14 * H(3, 3));
ex('c04-3', H(1, 1, 1, 1, 1, 1, 1, 1));
ex('c04-5', mean([2, 4, 3, 5, 6]));
match('c04 more', CHEAT.groups.find(g => g.ch === 4).more[0].replace(/\d+:\d+/g, ''), [H(1, 1), H(2, 3), H(1, 2), H(1, 3), H(1, 4)]);
const sig = z => 1 / (1 + exp(-z)), tanhS = z => 2 / (1 + exp(-z)) - 1;
ex('c05-1', 0.5 + 0.75 * 2 - 1);
ex('c05-2', sig(0), slope(sig, 0));
ex('c05-3', tanhS(2));
ex('c05-4', max(0, -3));
ex('c05-5', (3 + 1) * 4 + (4 + 1) * 2);
ex('c05-6', ...[0, 1, 1].map(w => w + 0.5 * (-1 - 1)));
ex('c05-7', 0 - 0.25 * slope(w => (w - 1) ** 2, 0));
const E = (w1, w2) => 0.5 * (8 - w2 * max(0, w1)) ** 2;
ex('c05-8', 3 - 0.1 * slope(w => E(2, w), 3), 2 - 0.1 * slope(w => E(w, 3), 2));
ex('c05-9', -0.4, -0.1 * 4 + 0.5 * -0.4);
ex('c06-1', abs(3 * 4 + 4 * 2 - 10) / hypot(3, 4));
ex('c06-2', 2 / hypot(3, 4));
{ const w = [0.5 * 2, 0]; ex('c06-4', ...w, 1 - w[0] * 2); }
ex('c06-6', max(0, 1 - 0.3));
ex('c06-7', (1 * 3 + 2 * 1 + 1) ** 2);
ex('c06-8', 4, 4 * 3 / 2);
ex('c07-1', 92 / 100);
const P = 30 / 40, R = 30 / 50;
ex('c07-2', P, R);
ex('c07-3', 2 * P * R / (P + R));
ex('c07-4', 92 / 100, mean([90 / 90, 2 / 10]));
ex('c07-5', mean([1, 2, 3]));
ex('c07-6', 90, 10);
ex('c07-7', (1 - 1 / 5) ** 5);
ex('c08-1', 3 + 4, hypot(3, 4), 2);
{
  const pts = [1, 2, 6, 7]; let c = [1, 2], g;
  for (let k = 0; k < 9; k++) { g = pts.map(p => abs(p - c[0]) <= abs(p - c[1]) ? 0 : 1); c = [0, 1].map(j => mean(pts.filter((_, i) => g[i] === j))); }
  ex('c08-2', ...c);
  ex('c08-3', sum(pts.map((p, i) => (p - c[g[i]]) ** 2)));
}
ex('c08-4', (5 - 2) / 5);
ex('c08-5', 1 / 10, 9 / 10);
ex('c08-6', 2 + 0.25 * (6 - 2));
{ const d = [0, 1].flatMap(a => [4, 6].map(b => b - a)); ex('c08-7', min(...d), max(...d), mean(d)); }
ex('c10-2', 0.8 * 0.25 / (0.8 * 0.25 + 0.2 * 0.75));
ex('c10-5', N(0, 0, 1));
ex('c10-6', mean([1, 2, 6]), mean([1, 2, 6].map(x => (x - 3) ** 2)));
ex('c10-7', ln(0.5 * N(1, 0, 1)), ln(0.5 * N(1, 4, 4)));
ex('c10-8', 0.8 ** 2 * 0.2, 0.5 ** 3);
ex('c101-1', 0.4 * 0.10 + 0.6 * 0.25);
ex('c101-2', 0.04 / 0.19, 0.15 / 0.19);
{
  const x = [0, 4, 10], T = [1, 0.5, 0], Nk = sum(T), m = sum(x.map((v, i) => T[i] * v)) / Nk;
  ex('c101-3', Nk / 3, m, sum(x.map((v, i) => T[i] * (v - m) ** 2)) / Nk);
}
ex('c12-1', 3 / 5);
ex('c12-2', 3 / 4);
ex('c12-5', 2 ** 3 - 2);
ex('c12-6', 0.5 / 0.8);
ex('c12-7', (1 - 0.8) / (1 - 0.5), 0.5 - 0.8, (0.5 - 0.8) / (1 - 0.8));
{ const p = [3, 4, 4, 5], m = mean(p), b = (5 - m) ** 2, v = mean(p.map(x => (x - m) ** 2)); ex('c13-1', 1, b, v, 1 + b + v); }
ex('c13-3', 3, 1 + 2 + 2, 1 + 4 + 4);
ex('c13-4', 1 / 0.5 ** 2);
ex('c131-2', 3 * 0.1);
ex('c131-3', 0.5 * ln(0.7 / 0.3));
{ const a = 0.5 * ln(0.7 / 0.3), Z = 0.7 * exp(-a) + 0.3 * exp(a); ex('c131-4', 0.1 * exp(a) / Z, 0.1 * exp(-a) / Z); }
ex('c131-5', 0.42 + 0.65 - 0.92);
ex('cknn-4', 1 / sqrt(2));
ex('cknn-5', sqrt(1 * 3 ** 2 + 4 * 2 ** 2));

const NO_NUMBER = ['cknn-1'];   // ví dụ bằng chữ: 4 phiếu c2 nhiều hơn 3 phiếu c1
items.forEach((it, id) => { if (it.ex && !checked.has(id) && !NO_NUMBER.includes(id)) err(id + ': ví dụ chưa được kiểm'); });

console.log((bad ? 'CÓ LỖI: ' + bad : 'OK') + ' · ' + items.size + ' mục, ' + [...items.values()].filter(i => i.star).length + ' mục ★, ' + n + ' giá trị ví dụ');
process.exit(bad ? 1 : 0);
