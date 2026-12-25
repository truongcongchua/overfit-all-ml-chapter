/* Hàm tính dùng chung cho các script check-*.js. Cài thẳng từ định nghĩa, không tối ưu, để dễ soát bằng mắt.
   Chỉ thêm hàm khi có từ hai bài dùng; hàm mới phải có phép thử với ví dụ đã biết trong check-slides.js. */
'use strict';
const sum = a => a.reduce((s, x) => s + x, 0);
const mean = a => sum(a) / a.length;
const variance = (a, ddof = 0) => { const m = mean(a); return sum(a.map(x => (x - m) ** 2)) / (a.length - ddof); };
const dot = (a, b) => sum(a.map((x, i) => x * b[i]));
const dist = (a, b) => Math.hypot(...a.map((x, i) => x - b[i]));
/* Entropy từ số lượng mỗi lớp, log cơ số 2, quy ước 0·log 0 = 0. */
const entropy = counts => { const n = sum(counts); return -sum(counts.filter(c => c > 0).map(c => c / n * Math.log2(c / n))); };
const count = a => a.reduce((m, x) => (m[x] = (m[x] || 0) + 1, m), {});
/* Information gain của thuộc tính attr trên mảng đối tượng rows, nhãn ở trường label. */
function gain(rows, attr, label) {
  const H = rs => entropy(Object.values(count(rs.map(r => r[label]))));
  const vals = Object.keys(count(rows.map(r => r[attr])));
  return H(rows) - sum(vals.map(v => { const s = rows.filter(r => String(r[attr]) === v); return s.length / rows.length * H(s); }));
}
/* Độ đo luật X → Y trên danh sách giao dịch (mỗi giao dịch là mảng mục). */
function rule(tx, X, Y) {
  const p = I => tx.filter(t => I.every(i => t.includes(i))).length / tx.length;
  const pXY = p([...X, ...Y]), pX = p(X), pY = p(Y);
  return { supp: pXY, conf: pXY / pX, lift: pXY / (pX * pY), conviction: (1 - pY) / (1 - pXY / pX), reliability: pXY / pX - pY };
}
/* Độ đo từng lớp và trung bình micro/macro; M[i][j] = số mẫu lớp thật i được đoán là j. */
function metrics(M) {
  const C = M.map((_, i) => i), tp = C.map(i => M[i][i]);
  const fn = C.map(i => sum(M[i]) - tp[i]), fp = C.map(i => sum(M.map(r => r[i])) - tp[i]);
  const P = C.map(i => tp[i] / (tp[i] + fp[i])), R = C.map(i => tp[i] / (tp[i] + fn[i]));
  return { tp, fp, fn, P, R, F1: C.map(i => 2 * P[i] * R[i] / (P[i] + R[i])), macroP: mean(P), macroR: mean(R),
    microP: sum(tp) / (sum(tp) + sum(fp)), microR: sum(tp) / (sum(tp) + sum(fn)), accuracy: sum(tp) / sum(M.flat()) };
}
/* Nạp dữ liệu thật của một bài: lesson('ch04') -> { 'ch04-q01': câu, ... }. Đáp án phải lấy từ đây, không chép tay sang script. */
function lesson(name) {
  const fs = require('fs'), path = require('path'), vm = require('vm'), root = path.join(__dirname, '..');
  global.window = global;
  ['data/_registry.js', 'data/' + name + '.js'].forEach(f => vm.runInThisContext(fs.readFileSync(path.join(root, f), 'utf8'), { filename: f }));
  return Object.fromEntries(DATA.allQuestions().map(q => [q.id, q]));
}
/* Bộ gom lỗi:
   ok(điều kiện, thông báo) · near(giá trị, mong đợi, sai số, thông báo)
   cell(câu, ô, đúng[], sai{}) kiểm ô số: mọi cách tính hợp lệ (chính xác, làm tròn trung gian) phải được chấm đúng,
     mọi kết quả của hiểu sai phải bị chấm sai · done() in kết quả và đặt mã thoát. */
function checker() {
  global.window = global;
  const Engine = require('../js/quiz-engine.js'), fails = []; let n = 0;
  const ok = (c, m) => { n++; if (!c) fails.push(m); };
  return { ok, near: (a, b, tol, m) => ok(Math.abs(a - b) <= tol + 1e-9, m + ': tính được ' + a + ', mong đợi ' + b + ' ±' + tol),
    cell(q, k, right, wrong) {
      right.forEach(v => ok(Engine.cellOk(q, k, v), q.id + ' ô ' + k + ': cách tính hợp lệ ra ' + v + ' nhưng bị chấm sai (đáp án ' + q.answer[k] + ', tol ' + Engine.cellTol(q, k) + ')'));
      Object.entries(wrong || {}).forEach(([why, v]) => ok(!Engine.cellOk(q, k, v), q.id + ' ô ' + k + ': hiểu sai "' + why + '" ra ' + v + ' mà vẫn được chấm đúng'));
    },
    done() { if (fails.length) { console.error('LỖI (' + fails.length + '/' + n + '):\n- ' + fails.join('\n- ')); process.exit(1); } console.log('ALL CHECKS PASSED. (' + n + ' phép kiểm)'); } };
}
module.exports = { sum, mean, variance, dot, dist, entropy, count, gain, rule, metrics, lesson, checker };
