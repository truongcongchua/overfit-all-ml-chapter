/* Kiểm tra dữ liệu + engine:  node web/tools/validate.js */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
global.window = global;
const load = f => vm.runInThisContext(fs.readFileSync(path.join(root, f), 'utf8'), { filename: f });
load('data/_registry.js');
fs.readdirSync(path.join(root, 'data')).filter(f => /^(ch\d+(-\d+)?|sample)\.js$/.test(f)).forEach(f => load('data/' + f));
const Engine = require(path.join(root, 'js/quiz-engine.js'));

const errs = [], ids = new Set();
const err = (id, m) => errs.push(id + ': ' + m);

function check(q, id, nested) {
  if (!nested) {
    if (!q.id) err(id, 'thiếu id'); else if (ids.has(q.id)) err(id, 'id trùng'); else ids.add(q.id);
    if (![1, 2, 3, 4].includes(q.level)) err(id, 'level không hợp lệ');
  }
  if (!q.stem) err(id, 'thiếu stem');
  if (!q.explanation && !nested) err(id, 'thiếu explanation');
  if (q.type === 'single' || q.type === 'multi') {
    const oid = (q.options || []).map(o => o.id);
    if (oid.length < 2) err(id, 'ít hơn 2 đáp án');
    if (new Set(oid).size !== oid.length) err(id, 'id đáp án trùng');
    if (!q.answer || !q.answer.length) err(id, 'thiếu answer');
    else {
      if (q.answer.some(a => !oid.includes(a))) err(id, 'answer trỏ tới id không tồn tại');
      if (q.type === 'single' && q.answer.length !== 1) err(id, 'single phải có đúng 1 đáp án');
    }
    (q.options || []).forEach(o => { if (!nested && !o.why) err(id, 'đáp án ' + o.id + ' thiếu why'); });
  } else if (q.type === 'cloze') {
    const marks = [...q.code.matchAll(/\{\{(\w+)\}\}/g)].map(m => m[1]);
    const bid = q.blanks.map(b => b.id);
    if (marks.sort().join() !== bid.slice().sort().join()) err(id, 'lỗ trong code và blanks không khớp');
    q.blanks.forEach(b => { if (!b.choices.includes(b.answer)) err(id, 'blank ' + b.id + ' answer không nằm trong choices'); if (new Set(b.choices).size !== b.choices.length) err(id, 'blank ' + b.id + ' choices trùng'); });
  } else if (q.type === 'table') {
    Object.keys(q.answer).forEach(k => { const [r, c] = k.split('|').map(Number); if (!(r < q.rows.length && c < q.cols.length)) err(id, 'ô ' + k + ' ngoài bảng'); });
    Object.keys(q.answer).forEach(k => {
      const mode = Engine.cellMode(q, k), tol = Engine.cellTol(q, k);
      if (!['set', 'text', 'num'].includes(mode)) err(id, 'ô ' + k + ' mode không hợp lệ: ' + mode);
      if (mode === 'num') {
        if (!Number.isFinite(Engine.parseNum(q.answer[k]))) err(id, 'ô ' + k + ' mode num nhưng đáp án không phải một số');
        if (typeof tol !== 'number' || !(tol >= 0)) err(id, 'ô ' + k + ' mode num thiếu tol (đáp án nguyên thì ghi tol: 0)');
      }
    });
    ['modes', 'tols'].forEach(f => Object.keys(q[f] || {}).forEach(k => { if (!(k in q.answer)) err(id, f + ' ' + k + ' không ứng với ô cần điền'); }));
    Object.keys(q.given || {}).forEach(k => { if (k in q.answer) err(id, 'ô ' + k + ' vừa cho sẵn vừa phải điền'); });
    Object.keys(q.placeholder || {}).forEach(k => { if (!(k in q.answer)) err(id, 'placeholder ' + k + ' không ứng với ô cần điền'); });
  } else if (q.type === 'order') {
    const iid = q.items.map(i => i.id);
    if (q.answerOrder.slice().sort().join() !== iid.slice().sort().join()) err(id, 'answerOrder không khớp items');
  } else if (q.type === 'scenario') {
    if (!q.parts || !q.parts.length) err(id, 'scenario không có parts');
    (q.parts || []).forEach((p, i) => check(p, id + '#' + (i + 1), true));
  } else err(id, 'loại câu không hợp lệ: ' + q.type);
}

DATA.allQuestions().forEach(q => check(q, q.id || '(không id)', false));

/* Kiểm tra: đáp án chuẩn phải đạt điểm tối đa, đáp án trống phải 0. */
function perfect(q) {
  switch (q.type) {
    case 'single': return q.answer[0];
    case 'multi': return q.answer.slice();
    case 'cloze': return Object.fromEntries(q.blanks.map(b => [b.id, b.answer]));
    case 'table': return Object.assign({}, q.answer);
    case 'order': return q.answerOrder.slice();
    case 'scenario': return Object.fromEntries(q.parts.map((p, i) => [i, perfect(p)]));
  }
}
DATA.allQuestions().forEach(q => {
  const g = Engine.grade(q, perfect(q));
  if (!g.correct || g.score !== 1) err(q.id, 'đáp án chuẩn không đạt điểm tối đa');
  if (Engine.grade(q, null).score !== 0) err(q.id, 'không trả lời mà vẫn có điểm');
});

/* Một vài test chấm điểm cụ thể */
const assert = (c, m) => { if (!c) errs.push('TEST: ' + m); };
assert(Engine.normSet('{Milk, Bread}') === Engine.normSet('bread milk'), 'normSet thứ tự, hoa/thường');
assert(Engine.normSet('∅') === Engine.normSet('{}') && Engine.normSet('{}') !== Engine.normSet(''), 'tập rỗng khác ô bỏ trống');
[['0,25', 0.25], ['1/4', 0.25], ['25%', 0.25], ['−1.5', -1.5], ['1e-3', 0.001], ['.5', 0.5], ['-2/3', -2 / 3]].forEach(([s, v]) => assert(Math.abs(Engine.parseNum(s) - v) < 1e-12, 'parseNum ' + s));
['', null, 'abc', '1 hoặc 2', '1,000.5', '(1, 2)', '1/', '1/0'].forEach(s => assert(!Number.isFinite(Engine.parseNum(s)), 'parseNum phải từ chối: ' + s));
const tb = { type: 'table', mode: 'num', tol: 0.005, rows: ['r'], cols: ['a', 'b', 'c'], answer: { '0|0': 0.246, '0|1': 'C1', '0|2': '{A, B}' }, modes: { '0|1': 'text', '0|2': 'set' } };
assert(Engine.grade(tb, { '0|0': '0,25', '0|1': 'c1', '0|2': 'b a' }).score === 1, 'bảng trộn num/text/set');
assert(Engine.grade(tb, { '0|0': '0.252' }).score === 0, 'num ngoài sai số');
assert(Engine.grade(tb, { '0|0': '0.251' }).detail.hit === 1, 'num đúng ở biên sai số');
const m = { type: 'multi', answer: ['a', 'b'], partial: true };
assert(Engine.grade(m, ['a']).score === 0.5, 'multi một phần');
assert(Engine.grade(m, ['a', 'c']).score === 0, 'multi chọn sai bị trừ');
assert(Engine.grade({ type: 'multi', answer: ['a', 'b'] }, ['a']).score === 0, 'multi không partial');
assert(Engine.grade({ type: 'order', answerOrder: ['x', 'y'] }, ['y', 'x']).score === 0, 'order sai');

const n = DATA.allQuestions().length;
const byType = {};
DATA.allQuestions().forEach(q => byType[q.type] = (byType[q.type] || 0) + 1);
console.log('Bài:', DATA.list().length, '· Câu hỏi:', n, JSON.stringify(byType));
if (errs.length) { console.error('\nLỖI (' + errs.length + '):\n- ' + errs.join('\n- ')); process.exit(1); }
console.log('OK – dữ liệu và engine hợp lệ.');
