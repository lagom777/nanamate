/* 수능 장 노트 ⚡ 요약 보기 / 📖 전체 보기: <html> 의 vw-sum · vw-full 을 바꾸고 이 기기에 기억한다(head 의 한 줄 스크립트가 처음 그릴 때 먼저 붙인다) */
(function () {
  'use strict';
  function cur() { return document.documentElement.classList.contains('vw-sum') ? 'sum' : 'full'; }
  function paint() {
    var v = cur();
    Array.prototype.forEach.call(document.querySelectorAll('.vw-bar [data-vw-go]'), function (b) { b.setAttribute('aria-selected', b.getAttribute('data-vw-go') === v ? 'true' : 'false'); });
  }
  function set(v, scroll) {
    var h = document.documentElement;
    h.classList.toggle('vw-sum', v === 'sum'); h.classList.toggle('vw-full', v !== 'sum');
    try { localStorage.setItem('nm:view', v); } catch (e) {}
    paint();
    window.dispatchEvent(new Event('resize'));
    if (scroll) { var bar = document.querySelector('.vw-bar'); if (bar) window.scrollTo({ top: bar.getBoundingClientRect().top + window.scrollY - 8, behavior: 'smooth' }); }
  }
  function init() {
    paint();
    document.addEventListener('click', function (e) {
      var b = e.target && e.target.closest && e.target.closest('[data-vw-go]');
      if (!b) return;
      set(b.getAttribute('data-vw-go'), !b.closest('.vw-bar'));
    });
    // 주소의 #절 이 전체 보기 안에 있으면 전체 보기로
    var t = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (t && t.closest('.vw-f') && cur() === 'sum') set('full');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
