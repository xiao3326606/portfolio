/* 知本 Design System — 统一页面头部返回入口与左侧悬浮目录 (方案 A) */
(function () {
  var header = document.querySelector('.ds-page-header');

  // 1. 在头部统一插入「返回总览」入口
  if (header && !header.querySelector('.ds-page-header__back')) {
    var back = document.createElement('a');
    back.className = 'ds-page-header__back';
    back.href = '../index.html';
    back.innerHTML =
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>' +
      '<span>返回总览</span>';
    header.insertBefore(back, header.firstChild);
  }

  if (document.querySelector('.ds-floating-toc')) return;

  // 2. 收集本页目录锚点
  var entries = [];

  var EXACT_ZH = {
    'Token Scale': '圆角刻度',
    'Layout Tokens': '布局变量',
    '使用场景 · Medium 24px': '使用场景 · 24px',
    '使用场景 · Large 40px': '使用场景 · 40px',
    '颜色 Token': '颜色变量'
  };

  function toChineseLabel(raw) {
    var clean = raw.replace(/\s+/g, ' ').trim();
    if (!clean) return '';
    if (EXACT_ZH[clean]) return EXACT_ZH[clean];

    // 去掉括号里的补充说明（英文或长注释）
    clean = clean.replace(/[（(][^）)]*[）)]/g, '').trim();

    // 按 · 或 — 拆分双语标题，仅保留中文部分
    if (/[·—]/.test(clean)) {
      var parts = clean.split(/[·—]/).map(function (p) { return p.trim(); }).filter(Boolean);
      var zhParts = parts.filter(function (p) { return /[\u4e00-\u9fa5]/.test(p); });
      if (zhParts.length >= 1) {
        clean = zhParts[0];
      }
    }

    // 去掉残留的纯英文词（如 "理性 Rational"、"Drawer 规格"）
    if (/[\u4e00-\u9fa5]/.test(clean)) {
      clean = clean
        .replace(/[A-Za-z][A-Za-z0-9\s&/+-]*/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    }

    return clean;
  }

  function addEntry(targetEl, label, isSub, useDirectAnchor) {
    if (!targetEl || !label) return;
    var clean = toChineseLabel(label);
    if (!clean) return;
    var anchorEl = useDirectAnchor
      ? targetEl
      : (targetEl.closest('.section, .principle') || targetEl);
    if (!anchorEl.id) {
      anchorEl.id = 'ds-sec-' + entries.length;
    }
    anchorEl.setAttribute('data-ds-anchor', '1');
    entries.push({
      id: anchorEl.id,
      el: anchorEl,
      label: clean,
      isSub: !!isSub
    });
  }

  // 优先使用显式声明的 data-toc
  var explicit = document.querySelectorAll('[data-toc]');
  if (explicit.length > 0) {
    explicit.forEach(function (el) {
      addEntry(el, el.getAttribute('data-toc'), el.hasAttribute('data-toc-sub'), true);
    });
  } else {
    var primary = document.querySelectorAll('.section-title, .section__title');
    if (primary.length >= 2) {
      primary.forEach(function (el) {
        addEntry(el, el.textContent, false);
      });
    } else if (primary.length === 1) {
      addEntry(primary[0], primary[0].textContent, false);
      var subs = document.querySelectorAll('.sub-title, .spec-block__name');
      subs.forEach(function (el) {
        addEntry(el, el.textContent, true);
      });
    } else {
      var principles = document.querySelectorAll('.principle__title-row');
      if (principles.length > 0) {
        principles.forEach(function (el) {
          addEntry(el, el.textContent, false);
        });
      }
    }
  }

  if (entries.length === 0) return;

  // 3. 构建左侧轻量悬浮目录
  var toc = document.createElement('nav');
  toc.className = 'ds-floating-toc';
  toc.setAttribute('aria-label', '本页目录');

  var lbl = document.createElement('span');
  lbl.className = 'ds-floating-toc__label';
  lbl.textContent = '目录';
  toc.appendChild(lbl);

  var links = [];
  entries.forEach(function (entry) {
    var a = document.createElement('a');
    a.className = 'ds-floating-toc__link' + (entry.isSub ? ' ds-floating-toc__link--sub' : '');
    a.href = '#' + entry.id;
    a.textContent = entry.label;
    toc.appendChild(a);
    links.push(a);
  });

  document.body.appendChild(toc);

  // 4. 滚动高亮
  function updateActive() {
    var cur = 0;
    var scrollBottom = window.innerHeight + window.scrollY;
    var docHeight = document.documentElement.scrollHeight;

    if (docHeight - scrollBottom <= 24) {
      cur = entries.length - 1;
    } else {
      for (var i = 0; i < entries.length; i++) {
        var rect = entries[i].el.getBoundingClientRect();
        if (rect.top <= 120) {
          cur = i;
        }
      }
    }

    for (var j = 0; j < links.length; j++) {
      links[j].classList.toggle('ds-floating-toc__link--active', j === cur);
    }
  }

  window.addEventListener('scroll', updateActive, { passive: true });
  window.addEventListener('resize', updateActive, { passive: true });
  updateActive();
})();
