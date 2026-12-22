/* ============================================================
   MySavefiles UI · ms-ui.js
   行为层。只管交互不管外观，样式一律由 ms-tokens.css / ms-ui.css 决定。
   零依赖、零网络请求。暴露 window.MsUI。
   参考 KunUI 的做法：内联 SVG registry、data-* 驱动、事件委托。
   ============================================================ */
(function (global) {
  'use strict';

  /* ---------- 内联 SVG 图标 registry（绝不联网） ---------- */
  var ICONS = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9v11h14V9"/><path d="M9 20v-6h6v6"/>',
    archive: '<path d="M4 7c0-2 3.6-3 8-3s8 1 8 3-3.6 3-8 3-8-1-8-3Z"/><path d="M4 7v10c0 2 3.6 3 8 3s8-1 8-3V7"/><path d="M4 12c0 2 3.6 3 8 3s8-1 8-3"/>',
    book: '<path d="M4 19V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"/><path d="M8 7h8M8 11h8M8 15h5"/>',
    video: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9l5 3-5 3Z"/>',
    game: '<path d="M6 8h12a3 3 0 0 1 3 3v5a2 2 0 0 1-3.5 1.3L16 17H8l-1.5.3A2 2 0 0 1 3 16v-5a3 3 0 0 1 3-3Z"/><path d="M7 12h3M8 11v2M16 11h.01M18 13h.01"/>',
    audio: '<path d="M9 18V5l11-2v13"/><path d="M9 9l11-2"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.6-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.6V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.6 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4-4"/>',
    close: '<path d="M18 6 6 18M6 6l12 12"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    'chevron-right': '<path d="m9 18 6-6-6-6"/>',
    'chevron-left': '<path d="m15 18-6-6 6-6"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13"/><path d="M3 6h.01M3 12h.01M3 18h.01"/>',
    star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9Z"/>',
    edit: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/><path d="M10 11v5M14 11v5"/>',
    download: '<path d="M12 3v12m0 0 4-4m-4 4-4-4"/><path d="M4 17v3h16v-3"/>',
    upload: '<path d="M12 15V3m0 0 4 4m-4-4L8 7"/><path d="M4 17v3h16v-3"/>',
    tag: '<path d="M20 12 12 20 3 11V3h8Z"/><circle cx="7.5" cy="7.5" r="1"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    warning: '<path d="M10.3 4 2.6 18a2 2 0 0 0 1.7 3h15.4a2 2 0 0 0 1.7-3L13.7 4a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    sparkles: '<path d="m12 3 1.9 4.1L18 9l-4.1 1.9L12 15l-1.9-4.1L6 9l4.1-1.9Z"/><path d="m19 15 .8 1.7 1.7.8-1.7.8L19 20l-.8-1.7-1.7-.8 1.7-.8Z"/>',
    database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    sliders: '<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
    copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>'
  };

  function icon(name, cls) {
    var body = ICONS[name];
    if (!body) return ''; // 未知名字渲染为空，绝不联网
    return '<span class="ms-icon ' + (cls || '') + '"><svg viewBox="0 0 24 24" aria-hidden="true">' + body + '</svg></span>';
  }
  function registerIcon(name, body) { ICONS[name] = body; }
  function registerIcons(map) { Object.keys(map).forEach(function (k) { ICONS[k] = map[k]; }); }

  /* ---------- Toast / MsMessage ---------- */
  function message(text, type, duration) {
    type = type || 'primary';
    duration = duration || 3000;
    var host = document.querySelector('.ms-toasts');
    if (!host) { host = document.createElement('div'); host.className = 'ms-toasts'; document.body.appendChild(host); }
    var el = document.createElement('div');
    el.className = 'ms-toast';
    el.setAttribute('data-color', type);
    var ico = type === 'danger' ? 'warning' : type === 'success' ? 'check' : type === 'warning' ? 'info' : 'info';
    el.innerHTML = icon(ico) + '<span></span>';
    el.querySelector('span').textContent = text;
    host.appendChild(el);
    var timer = setTimeout(remove, duration);
    var x = document.createElement('span');
    x.className = 'ms-modal-x'; x.textContent = '×'; x.style.fontSize = '14px';
    x.addEventListener('click', function () { clearTimeout(timer); remove(); });
    el.appendChild(x);
    function remove() { el.style.opacity = '0'; el.style.transform = 'translateY(-8px)'; setTimeout(function () { el.remove(); }, 200); }
    return remove;
  }

  /* ---------- Tooltip ---------- */
  var tip;
  function showTip(target) {
    if (!tip) { tip = document.createElement('div'); tip.className = 'ms-tooltip'; document.body.appendChild(tip); }
    tip.textContent = target.getAttribute('data-tooltip') || target.getAttribute('aria-label') || '';
    if (target.hasAttribute('data-color')) tip.setAttribute('data-color', target.getAttribute('data-color'));
    tip.setAttribute('data-show', '');
    var r = target.getBoundingClientRect();
    var tr = tip.getBoundingClientRect();
    var pos = target.getAttribute('data-tip-position') || 'top';
    var top, left;
    if (pos === 'bottom') { top = r.bottom + 8; left = r.left + r.width / 2 - tr.width / 2; }
    else if (pos === 'left') { top = r.top + r.height / 2 - tr.height / 2; left = r.left - tr.width - 8; }
    else if (pos === 'right') { top = r.top + r.height / 2 - tr.height / 2; left = r.right + 8; }
    else { top = r.top - tr.height - 8; left = r.left + r.width / 2 - tr.width / 2; }
    tip.style.top = Math.max(4, top) + 'px';
    tip.style.left = Math.max(4, Math.min(left, innerWidth - tr.width - 4)) + 'px';
  }
  function hideTip() { if (tip) tip.removeAttribute('data-show'); }

  /* ---------- Modal / Drawer ---------- */
  function openOverlay(sel) {
    var el = document.querySelector(sel);
    if (!el) return;
    el.setAttribute('data-open', '');
    document.body.style.overflow = 'hidden';
    var focus = el.querySelector('[data-initial-focus]');
    if (focus) setTimeout(function () { focus.focus(); }, 30);
  }
  function closeOverlays() {
    document.querySelectorAll('.ms-overlay[data-open],.ms-drawer[data-open]').forEach(function (el) { el.removeAttribute('data-open'); });
    document.body.style.overflow = '';
  }

  /* ---------- 通用 toggle 组（tabs / segmented / view toggle） ---------- */
  function toggle(el) {
    var group = el.closest('[data-group]');
    if (!group) return;
    group.querySelectorAll('[data-toggle]').forEach(function (b) { b.removeAttribute('data-active'); });
    el.setAttribute('data-active', '');
    group.dispatchEvent(new CustomEvent('ms:change', { bubbles: true, detail: { value: el.getAttribute('data-toggle'), element: el } }));
    document.dispatchEvent(new CustomEvent('ms:change', { bubbles: true, detail: { group: group, value: el.getAttribute('data-toggle'), element: el } }));
  }

  /* ---------- 评分（10 分制） ---------- */
  function setRating(el, value) {
    var root = el.closest('[data-rating]');
    if (!root) return;
    root.setAttribute('data-value', value);
    root.querySelectorAll('.ms-rating-dot').forEach(function (d) {
      if (+d.getAttribute('data-v') <= value) d.setAttribute('data-on', ''); else d.removeAttribute('data-on');
    });
    var out = root.querySelector('.ms-rating-value');
    if (out) out.innerHTML = value + '<small> / 10</small>';
    root.dispatchEvent(new CustomEvent('ms:change', { bubbles: true, detail: { value: value } }));
  }

  /* ---------- 词库 / 标签输入 ---------- */
  function vocabAdd(input) {
    var host = input.closest('.ms-vocab,.ms-taginput');
    if (!host) return;
    var val = input.value.trim();
    if (!val) return;
    var chip = document.createElement('span');
    chip.className = 'ms-chip'; chip.setAttribute('data-on', '');
    chip.innerHTML = '<span></span><span class="ms-chip-x" data-remove>×</span>';
    chip.firstChild.textContent = val;
    host.insertBefore(chip, input);
    input.value = '';
    host.dispatchEvent(new CustomEvent('ms:vocab-add', { bubbles: true, detail: { value: val } }));
  }

  /* ---------- 读取令牌时长（组件层不硬编码数值） ---------- */
  function tokenMs(name, fallback) {
    var raw = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    var n = parseFloat(raw);
    if (isNaN(n)) return fallback;
    return raw.indexOf('ms') > -1 ? n : n * 1000;
  }

  /* ---------- MsCollapse：Grid 0fr → 1fr ---------- */
  function toggleCollapse(head) {
    var acc = head.closest('.ms-accordion');
    if (!acc) return;
    var open = !acc.hasAttribute('data-open');
    if (open) acc.setAttribute('data-open', ''); else acc.removeAttribute('data-open');
    head.setAttribute('aria-expanded', open ? 'true' : 'false');
    acc.querySelectorAll('.ms-collapse-inner').forEach(function (inner) {
      inner.toggleAttribute('inert', !open);   // 隐藏时不可 Tab 聚焦
      inner.setAttribute('aria-hidden', open ? 'false' : 'true');
    });
    acc.dispatchEvent(new CustomEvent('ms:collapse', { bubbles: true, detail: { open: open } }));
  }
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.ms-accordion').forEach(function (acc) {
      acc.querySelectorAll('.ms-collapse-inner').forEach(function (inner) {
        if (!acc.hasAttribute('data-open')) { inner.setAttribute('inert', ''); inner.setAttribute('aria-hidden', 'true'); }
      });
    });
  });

  /* ---------- MsCopy：对勾 2.5s 自隐 ---------- */
  var copyTimers = new WeakMap();
  function copyText(btn) {
    var sel = btn.getAttribute('data-copy-target');
    var target = sel ? document.querySelector(sel) : null;
    var text = target ? (target.textContent || '').trim() : (btn.getAttribute('data-copy') || '');
    if (!text) return;
    function done(ok) {
      if (!ok) { message('复制失败，请手动选择文本', 'danger', 2000); return; }
      btn.setAttribute('data-copied', '');
      var old = copyTimers.get(btn); if (old) clearTimeout(old);
      copyTimers.set(btn, setTimeout(function () { btn.removeAttribute('data-copied'); }, tokenMs('--ms-dur-copy', 2500)));
      btn.dispatchEvent(new CustomEvent('ms:copy', { bubbles: true, detail: { text: text } }));
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { legacyCopy(text, done); });
    } else legacyCopy(text, done);
  }
  function legacyCopy(text, cb) {
    var ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
    ta.remove(); cb(ok);
  }

  /* ---------- 流式渐显（备用，接 LLM 生成文本时启用） ----------
     逐字 blur(6px) 渐显，单字 120ms、字间错开 30ms，全部读令牌。 */
  function revealText(el, text) {
    var str = text != null ? text : el.textContent;
    var stagger = tokenMs('--ms-reveal-stagger', 30);
    el.textContent = '';
    Array.from(str).forEach(function (ch, i) {
      var s = document.createElement('span');
      s.className = 'ms-reveal-char';
      s.style.animationDelay = (i * stagger) + 'ms';
      s.textContent = ch;
      el.appendChild(s);
    });
  }

  /* ---------- 事件委托 ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target;

    var col = t.closest('[data-collapse]');
    if (col) { toggleCollapse(col); return; }

    var cp = t.closest('[data-copy]');
    if (cp) { copyText(cp); return; }

    var rm = t.closest('[data-remove]');
    if (rm) { var chip = rm.closest('.ms-chip'); if (chip) { chip.remove(); message('已移除词条', 'default', 1600); } return; }

    var drop = t.closest('[data-dropdown]');
    if (drop) {
      var panel = document.querySelector(drop.getAttribute('data-dropdown'));
      var willOpen = panel && !panel.hasAttribute('data-open');
      document.querySelectorAll('.ms-dropdown[data-open]').forEach(function (p) { p.removeAttribute('data-open'); });
      if (willOpen) panel.setAttribute('data-open', '');
      return;
    }
    if (!t.closest('.ms-dropdown')) document.querySelectorAll('.ms-dropdown[data-open]').forEach(function (p) { p.removeAttribute('data-open'); });

    var opener = t.closest('[data-modal]');
    if (opener) { openOverlay(opener.getAttribute('data-modal')); return; }

    var closer = t.closest('[data-close]');
    if (closer) { closeOverlays(); return; }

    if (t.classList && t.classList.contains('ms-overlay')) { closeOverlays(); return; }

    var msg = t.closest('[data-message]');
    if (msg) {
      var parts = msg.getAttribute('data-message').split('|');
      message(parts[0], parts[1] || 'primary');
    }

    var tog = t.closest('[data-toggle]');
    if (tog) { toggle(tog); return; }

    var dot = t.closest('.ms-rating-dot');
    if (dot) { setRating(dot, +dot.getAttribute('data-v')); return; }

    var chipToggle = t.closest('.ms-vocab .ms-chip[data-on],.ms-vocab .ms-chip:not([data-new])');
    if (chipToggle && !t.closest('[data-remove]')) { chipToggle.toggleAttribute('data-on'); return; }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeOverlays(); hideTip(); }
    var input = e.target;
    if ((e.key === 'Enter' || e.key === ',') && input.matches && input.matches('.ms-vocab input,.ms-taginput input')) {
      e.preventDefault(); vocabAdd(input);
    }
  });

  document.addEventListener('mouseover', function (e) {
    var t = e.target.closest('[data-tooltip]');
    if (t) showTip(t);
  });
  document.addEventListener('mouseout', function (e) {
    if (e.target.closest('[data-tooltip]')) hideTip();
  });
  document.addEventListener('focusin', function (e) {
    var t = e.target.closest('[data-tooltip]');
    if (t) showTip(t);
  });
  document.addEventListener('focusout', function (e) { if (e.target.closest('[data-tooltip]')) hideTip(); });

  /* ---------- 初始化：把 data-icon 占位渲染成内联 SVG ---------- */
  function hydrate(root) {
    (root || document).querySelectorAll('[data-icon]').forEach(function (el) {
      if (el.dataset.iconDone) return;
      el.innerHTML = icon(el.getAttribute('data-icon'));
      el.dataset.iconDone = '1';
    });
  }

  global.MsUI = {
    icon: icon, registerIcon: registerIcon, registerIcons: registerIcons,
    message: message, open: openOverlay, close: closeOverlays,
    toggle: toggle, setRating: setRating, hydrate: hydrate,
    collapse: toggleCollapse, copy: copyText, revealText: revealText, version: '1.1.0'
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { hydrate(); });
  else hydrate();
})(window);
