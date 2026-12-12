/* nanamate · 왼쪽 목차 접기
   (원래 후원 위젯 파일이었다. 600여 페이지가 이미 이 파일을 불러오므로 페이지를 고치지 않고 여기에 공용 기능을 둔다.)
   - 목차 맨 위 '« 목차 접기' 버튼 → 목차를 숨기고 본문을 넓힌다.
   - 접힌 상태에서는 왼쪽 위 '☰ 목차' 버튼으로 다시 편다.
   - 상태는 localStorage 에 기억(실패해도 동작).
   - 좁은 화면(폰)의 장 쪽은 목차를 접은 채로 시작한다 — 목차가 본문 위에 통째로 쌓여 글이 한참 아래에 있었다. 표지 쪽은 목차가 곧 차례라 펼쳐 둔다.
   - 본문 끝에 ‘이전 장 / 다음 장’ 줄을 붙인다(목차 순서 기준, 이미 그런 줄이 있는 쪽은 빼고). */
(function () {
  'use strict';
  if (typeof document === 'undefined') return;

  var KEY = 'nm-aside-off';

  function read() { try { return localStorage.getItem(KEY) === '1'; } catch (e) { return false; } }
  function write(v) { try { if (v) localStorage.setItem(KEY, '1'); else localStorage.removeItem(KEY); } catch (e) {} }

  function css() {
    var s = document.createElement('style');
    s.textContent =
      'html.nm-aside-off .nm-aside{display:none!important}' +
      'html.nm-aside-off .nm-aside ~ main{margin-left:auto;margin-right:auto}' +
      'button.nm-aside-close{display:flex!important;align-items:center;justify-content:flex-end;gap:4px;width:100%;margin:0 0 10px!important;padding:6px 8px!important;' +
      'border:0!important;border-radius:8px!important;background:transparent!important;color:var(--text-mute,#6b7280)!important;font:inherit;font-size:12.5px!important;' +
      'font-weight:500!important;cursor:pointer;box-shadow:none!important;transform:none!important;min-height:0!important;height:auto!important}' +
      'button.nm-aside-close:hover{background:rgba(0,0,0,.05)!important;color:var(--text,#1a1f2e)!important}' +
      'button.nm-aside-open{position:fixed!important;z-index:9990;top:12px;left:12px;display:none;align-items:center;gap:6px;height:38px!important;padding:0 14px!important;margin:0!important;' +
      'border:1px solid var(--border,rgba(0,0,0,.12))!important;border-radius:999px!important;background:var(--bg-card,#fff)!important;color:var(--text,#1a1f2e)!important;' +
      'font:inherit;font-size:13.5px!important;font-weight:600!important;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.12)!important;width:auto!important}' +
      'button.nm-aside-open:hover{transform:translateY(-1px)}' +
      'html.nm-aside-off button.nm-aside-open{display:inline-flex}' +
      '.nm-aside-close:focus-visible,.nm-aside-open:focus-visible{outline:2px solid var(--accent,#0066cc);outline-offset:2px}' +
      '@media (max-width:900px){html.nm-aside-off body{padding-top:52px!important}html.nm-aside-off .nm-aside ~ main{margin-left:0;margin-right:0;min-width:0;max-width:100%}}' +
      '.nm-aside a.nm-here{font-weight:700!important}' +
      '.nm-aside a.nm-here:not(.active){background:color-mix(in srgb,currentColor 13%,transparent)!important;box-shadow:inset 0 0 0 1px color-mix(in srgb,currentColor 40%,transparent);border-radius:6px}' +
      '.nm-aside a.nm-here:not(.chap):not(.active){color:var(--text-strong,var(--text,#0a0e1a))!important}' +   // 자기 활성 표시(색 바탕)가 있는 목차는 글자색을 건드리지 않는다
      '.nm-auto-head h1{font-size:2.1em;line-height:1.25;margin:0 0 8px;word-break:keep-all}.nm-auto-head{margin-bottom:28px;padding-bottom:20px;border-bottom:1px solid var(--border,rgba(0,0,0,.1))}' +
      '.nm-pager{display:flex;gap:12px;justify-content:space-between;margin:56px 0 8px;padding-top:24px;border-top:1px solid var(--border,rgba(0,0,0,.1))}' +
      '.nm-pager a{flex:1 1 0;min-width:0;display:block;padding:12px 16px;border:1px solid var(--border,rgba(0,0,0,.12));border-radius:12px;background:var(--bg-card,#fff);color:var(--text,#1a1f2e)!important;text-decoration:none!important;font-size:14.5px;font-weight:600;line-height:1.45;word-break:keep-all}' +
      '.nm-pager a small{display:block;font-size:12px;font-weight:500;color:var(--text-mute,#6b7280);margin-bottom:2px}' +
      '.nm-pager a.nm-next{text-align:right}.nm-pager a:hover{border-color:var(--accent,#0066cc)}.nm-pager span{flex:1 1 0}' +
      '@media (max-width:560px){.nm-pager{flex-direction:column}.nm-pager span{display:none}.nm-pager a.nm-next{text-align:left}}' +
      '@media print{.nm-aside-close,.nm-aside-open{display:none!important}}';
    document.head.appendChild(s);
  }

  function boot() {
    var aside = document.querySelector('.layout > aside, .container > aside, .layout-wrapper > aside, body > aside:not(.study-controls-sidebar)');
    if (!aside || aside.querySelector('.nm-aside-close')) return;
    css();
    aside.classList.add('nm-aside');
    if (!aside.id) aside.id = 'nm-aside';

    var parent = aside.parentElement;
    var gridParent = parent && getComputedStyle(parent).display.indexOf('grid') !== -1;
    /* 목차가 고정(fixed)이면 본문이 margin-left 로 비켜 있으니 접을 때 그 여백도 없앤다 */
    var shifted = [];
    if (getComputedStyle(aside).position === 'fixed') {
      var w = aside.getBoundingClientRect().width;
      Array.prototype.forEach.call(parent.children, function (el) {
        if (el !== aside && parseFloat(getComputedStyle(el).marginLeft) >= w * 0.8) shifted.push(el);
      });
    }

    var close = document.createElement('button');
    close.type = 'button';
    close.className = 'nm-aside-close';
    close.textContent = '« 목차 접기';
    close.setAttribute('aria-controls', aside.id);
    aside.insertBefore(close, aside.firstChild);

    var open = document.createElement('button');
    open.type = 'button';
    open.className = 'nm-aside-open';
    open.textContent = '☰ 목차';
    open.setAttribute('aria-controls', aside.id);
    document.body.appendChild(open);

    function apply(off) {
      document.documentElement.classList.toggle('nm-aside-off', off);
      if (gridParent) parent.style.gridTemplateColumns = off ? 'minmax(0,1fr)' : '';
      shifted.forEach(function (el) { el.style.marginLeft = off ? '0' : ''; });
      close.setAttribute('aria-expanded', off ? 'false' : 'true');
      open.setAttribute('aria-expanded', off ? 'false' : 'true');
    }

    /* 목차에서 지금 쪽 찾기 → 이전/다음 장, 표지인지 */
    var links = Array.prototype.filter.call(aside.querySelectorAll('ol a[href], ul a[href]'), function (a) {
      var h = a.getAttribute('href') || '';
      return h && !/^(https?:|#|mailto:|javascript:)/.test(h) && !a.classList.contains('hub-back-link') && !/[?&]|practice|motion|quiz|daily|summary|study-style|map\.html|lit-works/.test(h);
    });
    var norm = function (p) { return p.replace(/\/$/, '/index.html').replace(/(\/[^\/.]+)$/, '$1.html'); };   // 실제 사이트는 .html 을 뗀 주소
    var here = norm(location.pathname), at = -1;
    links.forEach(function (a, i) { if (at < 0 && norm(a.pathname) === here) at = i; });
    var isCover = /\/index\.html$/.test(here);
    var narrow = function () { return window.matchMedia && window.matchMedia('(max-width:900px)').matches; };

    var main = parent.querySelector('main') || document.querySelector('main');
    /* 목차에서 지금 쪽 표시 */
    if (at >= 0) { links[at].setAttribute('aria-current', 'page'); links[at].classList.add('nm-here'); }
    /* 목차가 길면 그 줄이 보이게 목차 안에서만 굴린다(본문은 그대로) */
    if (at >= 0) {
      var top = links[at].getBoundingClientRect().top - aside.getBoundingClientRect().top;
      if (top > aside.clientHeight - 60) aside.scrollTop += top - aside.clientHeight / 2;
    }
    /* 장 제목 머리가 없는 쪽(첫 절 제목으로 바로 시작하던 몇 과목): 문서 제목으로 머리를 단다 */
    if (main && !isCover && at >= 0 && !document.querySelector('h1') && document.title) {
      var hd = document.createElement('header'); hd.className = 'paper-header nm-auto-head';
      var h1 = document.createElement('h1'); h1.textContent = document.title.replace(/\s+/g, ' ').trim();
      hd.appendChild(h1); main.insertBefore(hd, main.firstChild);
    }
    if (main && at >= 0 && links.length > 2 && !main.querySelector('.pager,.nm-pager,.nav-buttons,.page-nav,.page-nav-bottom,.chapter-nav')) {
      var mk = function (a, cls, lab) {
        if (!a) return document.createElement('span');
        var x = document.createElement('a'); x.className = cls; x.href = a.href;
        var sm = document.createElement('small'); sm.textContent = lab; x.appendChild(sm);
        x.appendChild(document.createTextNode(a.textContent.replace(/\s+/g, ' ').trim()));
        return x;
      };
      var nav = document.createElement('nav'); nav.className = 'nm-pager'; nav.setAttribute('aria-label', '이전 장 · 다음 장');
      nav.appendChild(mk(links[at - 1], 'nm-prev', '← 이전'));
      nav.appendChild(mk(links[at + 1], 'nm-next', '다음 →'));
      main.appendChild(nav);
    }

    close.addEventListener('click', function () { write(true); apply(true); open.focus(); });
    open.addEventListener('click', function () {
      if (!(narrow() && !isCover)) write(false);   // 폰의 장 쪽에서 잠깐 펼친 것은 기억하지 않는다(다음 장도 접힌 채로 시작)
      apply(false);
      if (narrow()) { try { window.scrollTo(0, 0); } catch (e) {} }
      close.focus();
    });
    /* 자기 서랍 메뉴가 있는 쪽(목차가 fixed 로 떠 있는 심리학·한의학)은 본문을 밀지 않으니 그대로 둔다 */
    var inFlow = getComputedStyle(aside).position !== 'fixed';
    apply(read() || (narrow() && !isCover && inFlow));   // 좁은 화면: 표지가 아니면(장·풀어보기·요약 등) 본문부터 보이게 접어 둔다
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
