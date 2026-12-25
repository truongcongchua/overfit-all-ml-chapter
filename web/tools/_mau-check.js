/* MẪU script kiểm đáp án của một bài. Chép thành web/tools/check-chNN.js; chạy: node web/tools/check-chNN.js
   Bản mẫu tự chạy được với một câu giả để thấy cách dùng. */
'use strict';
const ml = require('./ml.js');
const { ok, near, cell, done } = ml.checker();

// Bài thật: const Q = ml.lesson('ch04');  rồi dùng Q['ch04-q15'].
const Q = { demo: {
  id: 'demo', type: 'table', mode: 'num', tol: 0.002, stem: 'Tính Gain(S, A), log cơ số 2, làm tròn 3 chữ số.',
  rows: ['A'], cols: ['Gain'], answer: { '0|0': 0.125 }
} };
// A = x: 3+ 1-; A = y: 2+ 4-
const rows = [...Array(3).fill(['x', '+']), ['x', '-'], ...Array(2).fill(['y', '+']), ...Array(4).fill(['y', '-'])].map(([A, c]) => ({ A, c }));

/* 1. Tính lại bằng hai đường độc lập */
const g = ml.gain(rows, 'A', 'c');
const H = p => -(p * Math.log2(p) + (1 - p) * Math.log2(1 - p));
near(g, H(0.5) - 0.4 * H(3 / 4) - 0.6 * H(1 / 3), 1e-12, 'demo: hai cách tính gain');

/* 2. Dung sai: cách làm tròn hợp lệ phải đúng, từng hiểu sai trong ngân hàng nhiễu phải sai */
const r4 = x => +x.toFixed(4);
cell(Q.demo, '0|0', [g, r4(H(0.5)) - 0.4 * r4(H(3 / 4)) - 0.6 * r4(H(1 / 3))], {
  'quên trọng số nhánh': H(0.5) - H(3 / 4) - H(1 / 3),
  'lấy trung bình cộng hai nhánh': H(0.5) - (H(3 / 4) + H(1 / 3)) / 2,
  'dùng ln thay log2': g * Math.LN2,
  'trả lời entropy còn lại': H(0.5) - g
});

/* 3. Hòa: mọi chỗ hòa phải có quy tắc trong đề */
const gains = [g]; // gain của mọi thuộc tính ứng viên
ok(new Set(gains.map(x => x.toFixed(9))).size === gains.length, 'demo: có hai thuộc tính hòa gain, đề phải nêu quy tắc chọn');

done();
