/* Trang Công thức và bảng công thức mở cạnh câu hỏi khi luyện tập. Dữ liệu: data/cheatsheet.js. */
(function () {
  'use strict';
  const { h, ico, withIco } = U;
  // Font chữ không có x̄ nên dấu gạch bị lệch: vẽ bằng CSS
  const md = s => U.md(s).replace(/ȳ/g, 'y\u0304').replace(/([a-z])\u0304/g, '<span class="cheat-bar">$1</span>');
  const total = CHEAT.groups.reduce((n, g) => n + g.items.length, 0);
  const label = g => g.ch === 'knn' ? 'Bổ sung: ' + g.title : DATA.label(g.ch) + ': ' + g.title;

  // Tìm không phân biệt hoa thường, dấu tiếng Việt và ký hiệu chỉ số: "log2" khớp log_{2}
  const fold = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/[_^{}*]/g, '');
  const hay = new Map();
  CHEAT.groups.forEach(g => g.items.forEach(it => hay.set(it, fold([it.name, it.formula, it.text, it.ex, it.tip, label(g)].filter(Boolean).join(' ')))));
  const matcher = (query, starOnly) => {
    const words = fold(query).split(/\s+/).filter(Boolean);
    return it => (!starOnly || it.star) && words.every(w => hay.get(it).includes(w));
  };

  function entry(it) {
    return h('article', { class: 'cheat-item', 'data-id': it.id },
      h('div', { class: 'cheat-head' },
        it.star ? h('span', { class: 'cheat-star', title: 'Nên thuộc' }, h('span', { 'aria-hidden': 'true' }, '★'), h('span', { class: 'visually-hidden' }, 'Nên thuộc: ')) : null,
        h('h3', { html: md(it.name) }),
        U.extBadge(it),
        it.ref ? h('span', { class: 'cheat-ref' }, 'tr.' + it.ref) : null),
      it.formula ? h('div', { html: md('```math\n' + it.formula + '\n```') }) : h('p', { html: md(it.text) }),
      it.ex ? h('p', null, h('span', { class: 'cheat-k' }, 'Ví dụ: '), h('span', { html: md(it.ex) })) : null,
      it.tip ? h('p', null, h('span', { class: 'cheat-k' }, 'Nhớ: '), h('span', { html: md(it.tip) })) : null);
  }
  function group(g, items, opt) {
    return h('section', { class: 'cheat-group' },
      h('div', { class: 'cheat-title' },
        h('h2', null, label(g)),
        opt.link && g.ch !== 'knn' ? h('a', { class: 'd-print-none', href: '#/notes/' + g.ch, 'aria-label': 'Kiến thức ' + DATA.label(g.ch) }, 'Kiến thức') : null),
      h('div', { class: 'cheat-grid' }, items.map(entry)),
      opt.more && g.more ? h('div', { class: 'cheat-more' }, g.more.map(m => h('p', { html: md(m) }))) : null);
  }
  function pairs() {
    return h('section', { class: 'cheat-group cheat-pairs' },
      h('div', { class: 'cheat-title' }, h('h2', null, 'Các cặp hay lẫn')),
      h('dl', null, CHEAT.pairs.map(([a, b]) => h('div', null, h('dt', { html: md(a) }), h('dd', { html: md(b) })))));
  }

  /* Nội dung trang #/cheatsheet */
  function body() {
    const list = h('div', { class: 'cheat' });
    const count = h('div', { class: 'text-secondary', role: 'status' });
    const search = h('input', { type: 'search', class: 'form-control', placeholder: 'Tìm công thức, ví dụ: entropy', 'aria-label': 'Tìm công thức', oninput: paint });
    const star = h('input', { type: 'checkbox', class: 'form-check-input', onchange: paint });
    function paint() {
      const query = search.value.trim(), test = matcher(query, star.checked);
      const found = CHEAT.groups.map(g => [g, g.items.filter(test)]).filter(([, items]) => items.length);
      const n = found.reduce((s, [, items]) => s + items.length, 0);
      count.textContent = n + '/' + total + ' mục';
      list.replaceChildren(
        h('h1', { class: 'd-none d-print-block' }, 'IT3190: Công thức' + (star.checked ? ' nên thuộc' : '')),
        ...(query ? [] : [pairs()]),
        ...found.map(([g, items]) => group(g, items, { link: true, more: !query })));
      if (!n) list.append(h('div', { class: 'empty' }, h('p', { class: 'empty-title' }, 'Không có công thức phù hợp'), h('p', { class: 'text-secondary' }, 'Thử từ khóa ngắn hơn hoặc bỏ lọc ★.')));
    }
    paint();
    return [
      h('div', { class: 'card mb-3 d-print-none' }, h('div', { class: 'card-body cheat-tools' },
        search,
        h('label', { class: 'form-check mb-0' }, star, h('span', { class: 'form-check-label' }, 'Chỉ mục nên thuộc (★)')),
        count,
        h('button', { type: 'button', class: 'btn', onclick: () => window.print() }, withIco('printer', 'In / PDF')))),
      list
    ];
  }

  /* Bảng mở cạnh câu hỏi. setQuestion(q) chọn đúng bài của câu đang làm. */
  function drawer(onToggle) {
    let current = null;
    const list = h('div', { class: 'cheat-drawer-body', tabindex: '0', role: 'region', 'aria-label': 'Nội dung công thức' });
    const pick = h('select', { class: 'form-select', 'aria-label': 'Chọn bài', onchange: () => { search.value = ''; paint(); } },
      CHEAT.groups.map(g => h('option', { value: String(g.ch) }, label(g))));
    const search = h('input', { type: 'search', class: 'form-control', placeholder: 'Tìm trong mọi bài', 'aria-label': 'Tìm công thức', oninput: paint });
    const el = h('aside', { class: 'cheat-drawer d-print-none', id: 'cheatDrawer', 'aria-label': 'Công thức', hidden: true,
      onkeydown: e => { if (e.key === 'Escape') { e.stopPropagation(); toggle(false); } } },
      h('div', { class: 'cheat-drawer-head' }, h('b', null, 'Công thức'),
        h('button', { type: 'button', class: 'btn btn-icon btn-ghost-secondary', 'aria-label': 'Đóng bảng công thức', onclick: () => toggle(false) }, ico('x'))),
      h('div', { class: 'cheat-drawer-tools' }, pick, search), list);
    function paint() {
      const query = search.value.trim(), test = matcher(query, false);
      const shown = query ? CHEAT.groups.map(g => [g, g.items.filter(test)]).filter(([, items]) => items.length)
        : CHEAT.groups.filter(g => String(g.ch) === pick.value).map(g => [g, g.items]);
      list.replaceChildren(...(shown.length ? shown.map(([g, items]) => group(g, items, { more: !query })) : [h('p', { class: 'text-secondary' }, 'Không có công thức phù hợp.')]));
      list.scrollTop = 0;
    }
    function toggle(open) {
      el.hidden = !open;
      if (open) list.focus({ preventScroll: true });
      onToggle(open);
    }
    return {
      el,
      get open() { return !el.hidden; },
      toggle,
      setQuestion(q) {
        const knn = /k-?nn|láng giềng|nearest neighbo/i.test(q.stem || '');
        const ch = knn ? 'knn' : String(q.chapter);
        if (ch === current) return;
        current = ch;
        if (CHEAT.groups.some(g => String(g.ch) === ch)) pick.value = ch;
        search.value = '';
        paint();
      }
    };
  }
  window.Cheat = { body, drawer };
})();
