/* ============================================================
   nanamate · ⚡ 요약 / 📖 상세 탭 (옛 쉬움 / 고급 자리)
   .difficulty-tabs 와 .difficulty-content 요소 자동 바인딩.
   요약(data-target="easy") = 핵심만, 상세(data-target="hard") = 요약 + 깊은 내용 전부.
   고른 보기는 localStorage 'nm:view'(sum/full)에 기억 — 수능 장 노트 · 심리학과 같은 열쇠.
   ============================================================ */

(function() {
  'use strict';

  function ensureControlsSidebar() {
    const existingSidebar = document.querySelector('.layout > aside, .container > aside, aside.sidebar, body > aside:not(.study-controls-sidebar)');
    if (existingSidebar) return existingSidebar;

    let controlsSidebar = document.querySelector('.study-controls-sidebar');
    if (controlsSidebar) return controlsSidebar;

    controlsSidebar = document.createElement('aside');
    controlsSidebar.className = 'study-controls-sidebar';
    controlsSidebar.setAttribute('aria-label', '학습 설정');
    controlsSidebar.innerHTML = '<div class="study-controls-title">학습 설정</div>';
    document.body.prepend(controlsSidebar);
    document.body.classList.add('has-study-controls-sidebar');
    return controlsSidebar;
  }

  function init() {
    const sidebar = ensureControlsSidebar();
    document.querySelectorAll('.difficulty-tabs').forEach(tabs => {
      if (sidebar && !tabs.classList.contains('in-sidebar') && tabs.dataset.sidebarBound !== 'true') {
        tabs.dataset.sidebarBound = 'true';
        const wrap = document.createElement('div');
        wrap.className = 'sidebar-difficulty';
        wrap.innerHTML = '<div class="toggle-label">📊 보기</div>';
        // 원본 위치에 placeholder를 두고 그 콘텐츠를 사이드바에 동일 인스턴스로 옮긴다.
        // 다만 컨텐츠 매칭은 tabs.parentElement 기준이라 옮기면 안 된다.
        // 대신 사이드바에는 동일 버튼들을 가진 미러를 만들고, 클릭시 원래 탭을 트리거.
        const mirror = tabs.cloneNode(true);
        mirror.classList.add('in-sidebar');
        wrap.appendChild(mirror);
        sidebar.appendChild(wrap);

        // 원래 탭은 화면에서 숨기지만 콘텐츠 매칭 로직은 그대로 둠
        tabs.style.display = 'none';

        // 미러 버튼 클릭 → 원래 버튼 클릭으로 위임
        mirror.querySelectorAll('.difficulty-tab').forEach((mBtn) => {
          mBtn.addEventListener('click', () => {
            const target = mBtn.dataset.target;
            const origBtn = tabs.querySelector(`.difficulty-tab[data-target="${target}"]`);
            if (origBtn) origBtn.click();
            mirror.querySelectorAll('.difficulty-tab').forEach(b => b.classList.remove('active'));
            mBtn.classList.add('active');
          });
        });
      }

      const buttons = tabs.querySelectorAll('.difficulty-tab');
      buttons.forEach(btn => {
        btn.addEventListener('click', () => {
          const target = btn.dataset.target;
          const container = tabs.parentElement;

          // 모든 탭 비활성화
          tabs.querySelectorAll('.difficulty-tab').forEach(b => b.classList.remove('active'));
          container.querySelectorAll('.difficulty-content').forEach(c => c.classList.remove('active'));

          // 선택된 탭 활성화 — 상세는 요약까지 함께 보인다
          btn.classList.add('active');
          container.querySelectorAll('.difficulty-content').forEach(c => {
            if (c.dataset.level === target || target === 'hard') c.classList.add('active');
          });
          if (!init.quiet) { try { localStorage.setItem('nm:view', target === 'easy' ? 'sum' : 'full'); } catch (e) {} }
        });
      });

      // 기억한 보기(없으면 상세)로 시작 + 사이드바 미러 동기화
      if (buttons.length > 0 && !tabs.querySelector('.difficulty-tab.active')) {
        let pref = 'full';
        try { pref = localStorage.getItem('nm:view') || 'full'; } catch (e) {}
        const start = tabs.querySelector(`.difficulty-tab[data-target="${pref === 'sum' ? 'easy' : 'hard'}"]`) || buttons[0];
        init.quiet = true; start.click(); init.quiet = false;
        const mirrorBtn = sidebar && sidebar.querySelector(`.difficulty-tabs.in-sidebar .difficulty-tab[data-target="${start.dataset.target}"]`);
        if (mirrorBtn) {
          mirrorBtn.parentElement.querySelectorAll('.difficulty-tab').forEach(b => b.classList.remove('active'));
          mirrorBtn.classList.add('active');
        }
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
