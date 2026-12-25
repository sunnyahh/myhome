(() => {
  'use strict';

  /* 页脚年份 */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* 移动端菜单 */
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.getElementById('mobile-menu');

  if (toggle && menu) {
    const setMenu = (open, { restoreFocus = false } = {}) => {
      menu.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? '关闭导航菜单' : '打开导航菜单');
      document.body.classList.toggle('menu-open', open);
      if (restoreFocus) toggle.focus();
    };

    toggle.addEventListener('click', () => setMenu(menu.hidden));

    menu.addEventListener('click', (event) => {
      if (event.target instanceof Element && event.target.closest('a')) setMenu(false);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !menu.hidden) setMenu(false, { restoreFocus: true });
    });

    const desktop = window.matchMedia('(min-width: 861px)');
    const onChange = (event) => {
      if (event.matches) setMenu(false);
    };

    if (typeof desktop.addEventListener === 'function') desktop.addEventListener('change', onChange);
    else if (typeof desktop.addListener === 'function') desktop.addListener(onChange);
  }

  /* 滚动高亮当前栏目 */
  const navLinks = Array.from(document.querySelectorAll('.site-nav__link'));
  const sections = navLinks
    .map((link) => {
      const id = (link.getAttribute('href') || '').replace('#', '');
      return id ? document.getElementById(id) : null;
    })
    .filter((section) => section !== null);

  if (sections.length && navLinks.length) {
    let ticking = false;

    const updateActive = () => {
      ticking = false;
      const threshold = window.innerHeight * 0.42;
      let currentId = null;

      for (const section of sections) {
        if (section.getBoundingClientRect().top <= threshold) currentId = section.id;
      }

      // 页面滑到底部时，高亮最后一个栏目
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) currentId = sections[sections.length - 1].id;

      for (const link of navLinks) {
        const active = link.getAttribute('href') === `#${currentId}`;
        link.classList.toggle('is-active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }
    };

    const requestUpdate = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateActive);
      }
    };

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    updateActive();
  }
})();
