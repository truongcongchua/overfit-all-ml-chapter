/* Sinh web/data/exams/*.js từ quiz-json/*.json:  node web/tools/build-exams.js
   Sửa câu hỏi thì sửa trong quiz-json rồi chạy lại, không sửa tay file sinh ra. File mới phải thêm <script> vào web/index.html. */
'use strict';
const fs = require('fs'), path = require('path');
const SRC = path.join(__dirname, '../../quiz-json'), OUT = path.join(__dirname, '../data/exams');

/* ---- bài của từng câu: JSON chỉ có tags nên suy ra từ tag, luật đứng trước được ưu tiên ---- */
const RULES = [
  [['em', 'gmm'], 10.1], [['ensemble'], 13.1], [['random-forest', 'decision-tree', 'id3'], 4],
  [['svm'], 6], [['knn'], 7], [['kmeans', 'k-means', 'clustering', 'distance', 'distance-metrics'], 8],
  [['neural-network', 'perceptron', 'backpropagation', 'gradient-descent', 'activation'], 5],
  [['apriori', 'association-rules'], 12], [['ridge', 'linear-regression', 'ols'], 3],
  [['naive-bayes', 'bayes', 'mle', 'map', 'probabilistic', 'probability', 'graphical-model'], 10],
  [['kdd', 'data-mining'], 11], [['overfitting', 'underfitting', 'regularization'], 13],
  [['evaluation', 'model-evaluation', 'model-selection', 'cross-validation', 'confusion-matrix'], 7],
  [['preprocessing', 'data-preprocessing', 'missing-value', 'statistics', 'dimensionality-reduction', 'text', 'data'], 2],
  [['intro', 'introduction', 'ml-overview', 'basics', 'loss-function', 'methodology', 'no-free-lunch'], 1]
];
const FIX = { 'e03-q04': 10 };                       // "biến quan sát được": tag ghi nhầm là intro/data
const DIST = /manhattan|euclid|hamming/i;            // khoảng cách có trong slide Bài 8-9 tr.21, kNN thì không
function chapterOf(q) {
  if (FIX[q.id]) return FIX[q.id];
  if (q.tags.includes('distance') && DIST.test(q.stem)) return 8;
  const r = RULES.find(([t]) => t.some(x => q.tags.includes(x)));
  if (!r) throw new Error(q.id + ': không suy ra được bài từ tags ' + q.tags);
  return r[1];
}

/* ---- công thức: LaTeX và x_1, x^2 viết trần -> x_{1}, x^{2}, Unicode mà util.js hiển thị được ---- */
const SYM = { lambda: 'λ', theta: 'θ', Theta: 'Θ', xi: 'ξ', alpha: 'α', sigma: 'σ', sum: 'Σ', infty: '∞', to: '→', approx: '≈', ge: '≥', geq: '≥', le: '≤', leq: '≤',
  neq: '≠', cdot: '·', dots: '...', ldots: '...', in: '∈', subseteq: '⊆', mid: '|', Rightarrow: '⇒', times: '×', arg: 'arg ', min: 'min', max: 'max', '|': '‖', ',': ' ', '%': '%' };
function latex(s) {
  s = s.replace(/\\\{/g, '\u0001').replace(/\\\}/g, '\u0002').replace(/\\_/g, '\u0003');
  for (let i = 0; i < 4; i++) {
    s = s.replace(/\\mathbb\{R\}/g, 'ℝ').replace(/\\(?:mathbf|text|mathrm)\{([^{}]*)\}/g, '$1').replace(/\\hat\{\\theta\}/g, 'θ̂')
      .replace(/([_^])([A-Za-z0-9*]|\\[A-Za-z]+)(?!\})/g, (m, t, x) => t + '{' + x + '}').replace(/([_^])([A-Za-z0-9*])\}/g, '$1{$2}}')
      .replace(/\\sqrt\{((?:[^{}]|\{[^{}]*\})*)\}/g, (_, x) => /^[\d.]+$/.test(x) ? '√' + x : '√(' + x + ')')
      .replace(/\\frac\{((?:[^{}]|\{[^{}]*\})*)\}\{((?:[^{}]|\{[^{}]*\})*)\}/g, (_, a, b) => (/^\w+$/.test(a) ? a : '[' + a + ']') + '/' + (/^\w+$/.test(b) ? b : '[' + b + ']'))
      .replace(/\\binom\{((?:[^{}]|\{[^{}]*\})*)\}\{([^{}]*)\}/g, 'C($1, $2)');
  }
  s = s.replace(/\\([A-Za-z]+|[|,%])/g, (m, c) => { if (!(c in SYM)) throw new Error('LaTeX chưa hỗ trợ: ' + m + ' trong ' + s); return SYM[c]; });
  return s.replace(/\u0001/g, '{').replace(/\u0002/g, '}').replace(/\u0003/g, '_').replace(/ {2,}/g, ' ').trim();
}
const bare = s => s.replace(/\bsum_/g, 'Σ_').replace(/\bxi_/g, 'ξ_').replace(/\blambda\b(?= *\|\|)/g, 'λ')
  .replace(/(^|[^\p{L}\d_])((?:arg ?min|arg ?max|min|[\p{L}]|\|\||\))\*?)_([A-Za-z0-9]+)(?![\p{L}\d_{])/gu, '$1$2_{$3}')
  .replace(/(\|\||‖|\))_([0-9])/g, '$1_{$2}')
  .replace(/\^\(([^()]*)\)/g, '^{($1)}').replace(/\^([A-Za-z0-9*])(?![\p{L}\d{])/gu, '^{$1}');
function text(s) {
  if (s == null) return s;
  return s.split('```').map((p, i) => {
    if (i % 2) return /^math\n/.test(p) ? 'math\n' + latex(p.slice(5).trim()) + '\n' : p;
    return p.split(/(\$[^$\n]+\$|`[^`]+`)/).map((t, j) => {
      if (!(j % 2)) return bare(t);
      if (t[0] === '$') return latex(t.slice(1, -1));
      return /[_^]\{/.test(t) ? t.slice(1, -1) : t;      // chỉ số dưới/trên không hiện được trong `code`
    }).join('');
  }).join('```');
}

/* ---- khóa khử trùng: cùng đề và phương án gần giống nhau, dù nằm ở đề thi khác nhau ---- */
const toks = s => new Set(s.toLowerCase().replace(/[{}$`\\_^*]/g, '').match(/[\p{L}\d]+/gu) || []);
const jac = (a, b) => { let n = 0; a.forEach(x => { if (b.has(x)) n++; }); return n / (a.size + b.size - n || 1); };
const groups = [];
function dedupKey(q) {
  const s = toks(q.stem), o = toks((q.options || []).map(x => x.text).join(' ')), nums = (q.stem.match(/\d+/g) || []).sort().join();
  const g = groups.find(g => jac(g.s, s) >= 0.75 && jac(g.o, o) >= 0.6 && g.nums === nums);
  if (g) { g.ids.push(q.id); return g.key; }
  groups.push({ key: 'exam:' + q.id, s, o, nums, ids: [q.id] });
  return 'exam:' + q.id;
}

fs.mkdirSync(OUT, { recursive: true });
let total = 0; const byCh = {};
fs.readdirSync(SRC).filter(f => f.endsWith('.json')).sort().forEach(f => {
  const ex = JSON.parse(fs.readFileSync(path.join(SRC, f), 'utf8'));
  const questions = ex.questions.map(q => {
    const chapter = chapterOf(q);
    byCh[chapter] = (byCh[chapter] || 0) + 1;
    const r = { id: q.id, chapter, type: q.type, level: q.level, tags: q.tags, dedupKey: dedupKey(q), stem: text(q.stem) };
    if (q.tags.includes('knn') && chapter === 7) r.ext = true;
    if (q.options) { r.fixedOrder = true; r.options = q.options.map(o => ({ id: o.id, text: text(o.text), why: text(o.why) })); }   // lời giải gọi đáp án bằng chữ cái của đề gốc
    ['partial', 'corner', 'rows', 'cols', 'mode', 'tol'].forEach(k => { if (q[k] !== undefined) r[k] = q[k]; });
    return Object.assign(r, { answer: q.answer, explanation: text(q.explanation), ref: q.ref });
  });
  total += questions.length;
  const data = { id: ex.id, title: ex.title, sourceFile: ex.source, description: 'Nguồn: ' + ex.source + '.' + (ex.note ? ' ' + ex.note : ''), questions };
  fs.writeFileSync(path.join(OUT, f.replace(/\.json$/, '.js')), '/* Sinh tự động từ quiz-json/' + f + ' bằng web/tools/build-exams.js, không sửa tay. */\nDATA.addExam(' + JSON.stringify(data, null, 2) + ');\n');
});
console.log('Đã sinh', total, 'câu,', groups.length, 'câu khác nhau. Theo bài:', JSON.stringify(byCh));
if (process.argv.includes('--dup')) groups.filter(g => g.ids.length > 1).forEach(g => console.log(g.ids.join(' ')));
