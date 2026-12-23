/* ==========================================================================
   MySavefiles UI —— 行为层（零依赖，事件委托 + data-* 驱动）
   版本: 2.0.0
   暴露: window.MsUI

   职责边界：只负责交互行为（主题、弹层、选择器、渐显），
   样式全部在 ms-ui.css，令牌全部在 ms-tokens.css。
   图标一律内联 SVG registry，绝不联网。
   ========================================================================== */
(function () {
  "use strict";

  var VERSION = "2.0.0";

  /* ------------------------------------------------------------------------
     1. 内联 SVG 图标 registry
     用法：MsUI.icon('check') → SVG 字符串；
     或 <i data-icon="check"></i> 由 init 自动替换。
     ------------------------------------------------------------------------ */
  var ICON_PATHS = {
    check: '<path d="M3.5 12.5l5.5 5.5L20.5 6.5"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
    chevronDown: '<path d="M6 9l6 6 6-6"/>',
    chevronRight: '<path d="M9 6l6 6-6 6"/>',
    chevronLeft: '<path d="M15 6l-6 6 6 6"/>',
    sun: '<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>',
    moon: '<path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 8h.01M12 11v5"/>',
    warning: '<path d="M12 3.5L22 20H2z"/><path d="M12 10v4M12 17h.01"/>',
    error: '<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>',
    success: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>',
    star: '<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1.1 5.8L12 16.7l-5.3 2.9 1.1-5.8-4.3-4.1 5.9-.8z"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5V5.5M20 18v3H6.5"/>',
    video: '<rect x="3" y="5" width="13" height="14" rx="2"/><path d="M16 10.5l5-3v9l-5-3"/>',
    game: '<path d="M7 8h10a5 5 0 0 1 5 5v1a3 3 0 0 1-5.4 1.8L15 14H9l-1.6 1.8A3 3 0 0 1 2 14v-1a5 5 0 0 1 5-5z"/><path d="M8 11v3M6.5 12.5h3M15.5 11h.01M17.8 13h.01"/>',
    audio: '<path d="M9 18V6l11-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
    rows: '<rect x="4" y="5" width="16" height="5" rx="1.5"/><rect x="4" y="14" width="16" height="5" rx="1.5"/>',
    edit: '<path d="M14.5 5.5l4 4L8 20H4v-4z"/><path d="M12.5 7.5l4 4"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/>',
    download: '<path d="M12 4v11M7 11l5 5 5-5M4 20h16"/>',
    upload: '<path d="M12 15V4M7 9l5-5 5 5M4 20h16"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    dot: '<circle cx="12" cy="12" r="4"/>'
  };

  function icon(name, cls) {
    var d = ICON_PATHS[name] || ICON_PATHS.dot;
    return '<svg class="ms-icon' + (cls ? " " + cls : "") + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + d + "</svg>";
  }

  function hydrateIcons(root) {
    (root || document).querySelectorAll("[data-icon]").forEach(function (el) {
      if (el.__msIconHydrated) return;
      el.__msIconHydrated = true;
      var span = document.createElement("span");
      span.innerHTML = icon(el.getAttribute("data-icon"));
      var svg = span.firstChild;
      if (el.className) svg.setAttribute("class", svg.getAttribute("class") + " " + el.className);
      el.replaceWith(svg);
    });
  }

  /* ------------------------------------------------------------------------
     2. 主题：一个根类切换，localStorage 持久化，初始跟随系统
     ------------------------------------------------------------------------ */
  var THEME_KEY = "ms-theme";

  function getTheme() {
    return document.documentElement.classList.contains("ms-dark") ? "dark" : "light";
  }

  function setTheme(mode) {
    var dark = mode === "dark";
    document.documentElement.classList.toggle("ms-dark", dark);
    try { localStorage.setItem(THEME_KEY, dark ? "dark" : "light"); } catch (e) { /* 隐私模式忽略 */ }
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(dark));
      btn.setAttribute("aria-label", dark ? "切换到浅色模式" : "切换到暗色模式");
    });
  }

  function initTheme() {
    var stored = null;
    try { stored = localStorage.getItem(THEME_KEY); } catch (e) { /* ignore */ }
    var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.classList.toggle("ms-dark", stored ? stored === "dark" : prefersDark);
  }

  /* 尽早执行，避免首屏主题闪烁 */
  initTheme();

  /* ------------------------------------------------------------------------
     3. 令牌读取
     ------------------------------------------------------------------------ */
  function tokenMs(name, fallback) {
    var raw = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    var n = parseFloat(raw);
    if (isNaN(n)) return fallback;
    return raw.indexOf("ms") > -1 ? n : n * 1000;
  }

  /* ------------------------------------------------------------------------
     4. Dropdown：data-dropdown 容器 + data-dropdown-trigger 按钮
     ------------------------------------------------------------------------ */
  function closeAllDropdowns(except) {
    document.querySelectorAll('.ms-dropdown[data-open="true"]').forEach(function (dd) {
      if (dd === except) return;
      dd.dataset.open = "false";
      var t = dd.querySelector("[data-dropdown-trigger]");
      if (t) t.setAttribute("aria-expanded", "false");
    });
  }

  function toggleDropdown(dd) {
    var willOpen = dd.dataset.open !== "true";
    closeAllDropdowns(dd);
    dd.dataset.open = String(willOpen);
    var t = dd.querySelector("[data-dropdown-trigger]");
    if (t) t.setAttribute("aria-expanded", String(willOpen));
    if (willOpen) {
      var first = dd.querySelector(".ms-menu-item:not(:disabled)");
      if (first) first.focus();
    }
  }

  /* ------------------------------------------------------------------------
     5. Modal / Drawer：data-modal-open="id" / data-modal-close
     焦点管理：打开聚焦面板首个可聚焦元素，关闭归还焦点
     ------------------------------------------------------------------------ */
  var FOCUSABLE = 'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])';
  var lastFocus = null;

  function openLayer(id) {
    var layer = document.getElementById(id);
    if (!layer) return;
    lastFocus = document.activeElement;
    layer.dataset.open = "true";
    var overlay = document.querySelector('.ms-overlay[data-for="' + id + '"]');
    if (overlay) overlay.dataset.open = "true";
    var panel = layer.querySelector(".ms-modal__panel, .ms-drawer") || layer;
    var first = panel.querySelector(FOCUSABLE);
    if (first) first.focus();
    document.body.style.overflow = "hidden";
  }

  function closeLayer(layer) {
    if (!layer) return;
    layer.dataset.open = "false";
    var overlay = document.querySelector('.ms-overlay[data-for="' + layer.id + '"]');
    if (overlay) overlay.dataset.open = "false";
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function closeTopLayer() {
    var open = document.querySelector('.ms-modal[data-open="true"], .ms-drawer[data-open="true"]');
    if (open) closeLayer(open);
  }

  /* ------------------------------------------------------------------------
     6. Toast：MsUI.toast(message, { color, duration })
     ------------------------------------------------------------------------ */
  function toast(message, opts) {
    opts = opts || {};
    var region = document.querySelector(".ms-toast-region");
    if (!region) {
      region = document.createElement("div");
      region.className = "ms-toast-region";
      region.setAttribute("role", "status");
      region.setAttribute("aria-live", "polite");
      document.body.appendChild(region);
    }
    var el = document.createElement("div");
    el.className = "ms-toast";
    if (opts.color) el.setAttribute("data-color", opts.color);
    var iconName = { success: "success", warning: "warning", error: "error", info: "info" }[opts.color] || "check";
    el.innerHTML = icon(iconName) + "<span></span>";
    el.lastChild.textContent = message;
    region.appendChild(el);
    var duration = opts.duration || 2600;
    setTimeout(function () {
      el.dataset.leaving = "true";
      setTimeout(function () { el.remove(); }, tokenMs("--ms-dur-fast", 150) + 50);
    }, duration);
    return el;
  }

  /* ------------------------------------------------------------------------
     7. Tabs：data-tabs 容器，button.ms-tab[role=tab]
     ------------------------------------------------------------------------ */
  function activateTab(tab) {
    var list = tab.closest('[role="tablist"]');
    if (!list) return;
    list.querySelectorAll('[role="tab"]').forEach(function (t) {
      var selected = t === tab;
      t.setAttribute("aria-selected", String(selected));
      t.tabIndex = selected ? 0 : -1;
      var panel = document.getElementById(t.getAttribute("aria-controls"));
      if (panel) panel.hidden = !selected;
    });
  }

  /* ------------------------------------------------------------------------
     8. Collapse：data-collapse-trigger
     ------------------------------------------------------------------------ */
  function toggleCollapse(trigger) {
    var box = trigger.closest(".ms-collapse");
    if (!box) return;
    var open = box.dataset.open === "true";
    box.dataset.open = String(!open);
    trigger.setAttribute("aria-expanded", String(!open));
    var panel = box.querySelector(".ms-collapse__panel");
    if (panel) {
      if (!open) { panel.removeAttribute("inert"); } else { panel.setAttribute("inert", ""); }
    }
  }

  /* ------------------------------------------------------------------------
     9. MsRating：10 分制，可空（再点当前分清空）
     ------------------------------------------------------------------------ */
  function setRating(rating, value) {
    rating.dataset.value = value > 0 ? String(value) : "";
    rating.querySelectorAll(".ms-rating__pip").forEach(function (pip, i) {
      pip.dataset.on = String(i < value);
      pip.setAttribute("aria-checked", String(i + 1 === value));
    });
    var label = rating.querySelector(".ms-rating__value");
    if (label) label.textContent = value > 0 ? value + " / 10" : "未评分";
    rating.dispatchEvent(new CustomEvent("ms:rating", { detail: { value: value }, bubbles: true }));
  }

  /* ------------------------------------------------------------------------
     10. MsVocabPicker：点选 + 当场扩充（新词进词库）
     ------------------------------------------------------------------------ */
  function vocabAdd(input) {
    var box = input.closest(".ms-vocab");
    var word = input.value.trim();
    if (!box || !word) return;
    var chip = document.createElement("button");
    chip.type = "button";
    chip.className = "ms-vocab__chip";
    chip.setAttribute("data-variant", "light");
    chip.setAttribute("aria-pressed", "true");
    chip.textContent = word;
    if (box.hasAttribute("data-color")) chip.setAttribute("data-color", box.getAttribute("data-color"));
    input.replaceWith(chip);
    /* 保留继续新增的入口 */
    var addBtn = box.querySelector(".ms-vocab__add");
    if (!addBtn) return;
    box.dispatchEvent(new CustomEvent("ms:vocab", { detail: { word: word }, bubbles: true }));
  }

  /* ------------------------------------------------------------------------
     11. MsStatusPicker / MsViewToggle：互斥按下组
     ------------------------------------------------------------------------ */
  function pressGroup(option, attr) {
    var group = option.parentElement;
    var already = option.getAttribute(attr) === "true";
    group.querySelectorAll("[" + attr + "]").forEach(function (o) { o.setAttribute(attr, "false"); });
    /* StatusPicker：再点当前项 = 清空（下架）；ViewToggle：不允许全空 */
    var next = already && group.classList.contains("ms-status-picker") ? "false" : "true";
    option.setAttribute(attr, next);
    group.dispatchEvent(new CustomEvent("ms:change", {
      detail: { value: next === "true" ? (option.dataset.status || option.dataset.view || "") : "" },
      bubbles: true
    }));
  }

  /* ------------------------------------------------------------------------
     12. 复制：data-copy="文本"（对勾 2.5s 自隐）
     ------------------------------------------------------------------------ */
  function copyText(btn) {
    var text = btn.getAttribute("data-copy") || "";
    function done() {
      if (btn.__msCopyTimer) clearTimeout(btn.__msCopyTimer);
      btn.innerHTML = icon("check");
      btn.setAttribute("aria-label", "已复制");
      btn.__msCopyTimer = setTimeout(function () {
        btn.innerHTML = icon("copy");
        btn.setAttribute("aria-label", "复制");
      }, 2500);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, done);
    } else {
      var ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (e) { /* ignore */ }
      ta.remove();
      done();
    }
  }

  /* ------------------------------------------------------------------------
     13. 渐显：MsUI.revealText(el, text)
     ------------------------------------------------------------------------ */
  function revealText(el, text) {
    var stagger = tokenMs("--ms-reveal-stagger", 24);
    el.textContent = "";
    Array.from(text).forEach(function (ch, i) {
      var s = document.createElement("span");
      s.className = "ms-reveal-char";
      s.style.animationDelay = i * stagger + "ms";
      s.textContent = ch;
      el.appendChild(s);
    });
  }

  /* ------------------------------------------------------------------------
     14. 滑块填充进度（--ms-slider-val）
     ------------------------------------------------------------------------ */
  function syncSlider(slider) {
    var min = parseFloat(slider.min || 0);
    var max = parseFloat(slider.max || 100);
    var val = parseFloat(slider.value);
    slider.style.setProperty("--ms-slider-val", ((val - min) / (max - min)) * 100 + "%");
  }

  /* ------------------------------------------------------------------------
     15. 事件委托
     ------------------------------------------------------------------------ */
  document.addEventListener("click", function (e) {
    var t;

    if ((t = e.target.closest("[data-theme-toggle]"))) {
      setTheme(getTheme() === "dark" ? "light" : "dark");
      return;
    }
    if ((t = e.target.closest("[data-dropdown-trigger]"))) {
      toggleDropdown(t.closest(".ms-dropdown"));
      return;
    }
    if ((t = e.target.closest(".ms-menu-item"))) {
      closeAllDropdowns();
      return;
    }
    if (!e.target.closest(".ms-dropdown")) closeAllDropdowns();

    if ((t = e.target.closest("[data-modal-open]"))) { openLayer(t.getAttribute("data-modal-open")); return; }
    if ((t = e.target.closest("[data-modal-close]"))) { closeLayer(t.closest(".ms-modal, .ms-drawer")); return; }
    if ((t = e.target.closest(".ms-overlay[data-for]"))) { closeLayer(document.getElementById(t.getAttribute("data-for"))); return; }

    if ((t = e.target.closest('.ms-tab[role="tab"]'))) { activateTab(t); return; }
    if ((t = e.target.closest("[data-collapse-trigger]"))) { toggleCollapse(t); return; }

    if ((t = e.target.closest(".ms-rating__pip"))) {
      var rating = t.closest(".ms-rating");
      if (rating && rating.dataset.readonly !== "true") {
        var idx = Array.prototype.indexOf.call(rating.querySelectorAll(".ms-rating__pip"), t) + 1;
        setRating(rating, String(rating.dataset.value || "") === String(idx) ? 0 : idx);
      }
      return;
    }
    if ((t = e.target.closest(".ms-rating__clear"))) {
      var r2 = t.closest(".ms-rating");
      if (r2 && r2.dataset.readonly !== "true") setRating(r2, 0);
      return;
    }

    if ((t = e.target.closest(".ms-vocab__chip"))) {
      t.setAttribute("aria-pressed", t.getAttribute("aria-pressed") === "true" ? "false" : "true");
      return;
    }
    if ((t = e.target.closest(".ms-vocab__add"))) {
      var input = document.createElement("input");
      input.className = "ms-vocab__input";
      input.type = "text";
      input.placeholder = "新词条，回车确认";
      input.setAttribute("aria-label", "新增词条");
      t.replaceWith(input);
      input.focus();
      return;
    }
    if ((t = e.target.closest(".ms-status-picker__option"))) { pressGroup(t, "aria-pressed"); return; }
    if ((t = e.target.closest(".ms-view-toggle__option"))) { pressGroup(t, "aria-pressed"); return; }
    if ((t = e.target.closest("[data-copy]"))) { copyText(t); return; }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeTopLayer();
      closeAllDropdowns();
    }
    if (e.key === "Enter" && e.target.classList && e.target.classList.contains("ms-vocab__input")) {
      vocabAdd(e.target);
    }
    /* Tab 面板方向键导航 */
    if ((e.key === "ArrowRight" || e.key === "ArrowLeft") && e.target.matches('.ms-tab[role="tab"]')) {
      var tabs = Array.prototype.slice.call(e.target.closest('[role="tablist"]').querySelectorAll('[role="tab"]'));
      var i = tabs.indexOf(e.target) + (e.key === "ArrowRight" ? 1 : -1);
      var next = tabs[(i + tabs.length) % tabs.length];
      next.focus();
      activateTab(next);
    }
  });

  document.addEventListener("input", function (e) {
    if (e.target.classList && e.target.classList.contains("ms-slider")) syncSlider(e.target);
  });

  /* ------------------------------------------------------------------------
     16. 初始化与导出
     ------------------------------------------------------------------------ */
  function init(root) {
    hydrateIcons(root);
    (root || document).querySelectorAll(".ms-slider").forEach(syncSlider);
    (root || document).querySelectorAll(".ms-collapse__panel").forEach(function (p) {
      var box = p.closest(".ms-collapse");
      if (box && box.dataset.open !== "true") p.setAttribute("inert", "");
    });
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(getTheme() === "dark"));
    });
  }

  window.MsUI = {
    version: VERSION,
    icon: icon,
    setTheme: setTheme,
    getTheme: getTheme,
    toast: toast,
    openLayer: openLayer,
    closeLayer: closeLayer,
    toggleCollapse: toggleCollapse,
    setRating: setRating,
    revealText: revealText,
    tokenMs: tokenMs,
    init: init
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { init(document); });
  } else {
    init(document);
  }
})();
