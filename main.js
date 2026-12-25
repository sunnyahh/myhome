(() => {
  'use strict';

  /* 页脚年份 */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const onMotionChange = (query, handler) => {
    if (typeof query.addEventListener === 'function') query.addEventListener('change', handler);
    else if (typeof query.addListener === 'function') query.addListener(handler);
  };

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

  /* 圣诞雪景（Canvas，纸白与天蓝小雪点） */
  const snowCanvas = document.getElementById('snow');

  if (snowCanvas && typeof snowCanvas.getContext === 'function') {
    const ctx = snowCanvas.getContext('2d');
    const snowColors = ['#FFFDF5', '#FFFDF5', '#A8D5FF'];
    const TAU = Math.PI * 2;
    const rand = (min, max) => min + Math.random() * (max - min);
    let flakes = [];
    let width = 0;
    let height = 0;
    let frameId = 0;
    let lastTime = 0;
    let resizeTimer = 0;

    const fitSnow = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      snowCanvas.width = Math.max(1, Math.round(width * dpr));
      snowCanvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const createFlakes = () => {
      const count = width <= 480 ? 24 : width <= 860 ? 34 : 56;
      flakes = Array.from({ length: count }, () => {
        const depth = Math.random();
        const size = rand(1.1, 2.1) + depth * rand(0.8, 2.2);
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          size,
          speed: rand(18, 34) + depth * rand(14, 30),
          drift: rand(8, 20) + depth * 8,
          phase: Math.random() * TAU,
          phaseSpeed: rand(0.35, 0.75),
          alpha: rand(0.42, 0.78) + depth * 0.15,
          color: snowColors[Math.floor(Math.random() * snowColors.length)],
          flake: count > 30 && Math.random() < 0.16,
          angle: Math.random() * TAU
        };
      });
    };

    const drawSnow = (time) => {
      if (!lastTime) lastTime = time;
      const dt = Math.min((time - lastTime) / 1000, 0.05);
      lastTime = time;

      ctx.clearRect(0, 0, width, height);

      for (const f of flakes) {
        f.phase += f.phaseSpeed * dt;
        f.y += f.speed * dt;
        f.x += (Math.sin(f.phase) * f.drift + 4) * dt;

        if (f.y > height + f.size * 3) {
          f.y = -f.size * 3;
          f.x = Math.random() * width;
        }
        if (f.x > width + f.drift) f.x = -f.drift;
        if (f.x < -f.drift) f.x = width + f.drift;

        ctx.globalAlpha = Math.min(1, f.alpha);
        ctx.fillStyle = f.color;
        ctx.strokeStyle = f.color;

        if (f.flake) {
          ctx.save();
          ctx.translate(f.x, f.y);
          ctx.rotate(f.angle + f.phase * 0.35);
          ctx.lineWidth = Math.max(1, f.size * 0.32);
          ctx.lineCap = 'round';
          ctx.beginPath();
          const arm = f.size * 2.1;
          for (let i = 0; i < 3; i++) {
            const a = (Math.PI / 3) * i;
            ctx.moveTo(Math.cos(a) * arm, Math.sin(a) * arm);
            ctx.lineTo(-Math.cos(a) * arm, -Math.sin(a) * arm);
          }
          ctx.stroke();
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.size, 0, TAU);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
      frameId = window.requestAnimationFrame(drawSnow);
    };

    const stopSnow = () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      frameId = 0;
      if (width && height) {
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, snowCanvas.width, snowCanvas.height);
        ctx.restore();
      }
    };

    const startSnow = () => {
      if (frameId || motionQuery.matches || document.hidden) return;
      fitSnow();
      if (!flakes.length) createFlakes();
      lastTime = 0;
      frameId = window.requestAnimationFrame(drawSnow);
    };

    window.addEventListener('resize', () => {
      if (motionQuery.matches || document.hidden) return;
      fitSnow();
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (motionQuery.matches || document.hidden) return;
        fitSnow();
        createFlakes();
      }, 150);
    }, { passive: true });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopSnow();
      else startSnow();
    });

    onMotionChange(motionQuery, () => {
      if (motionQuery.matches) stopSnow();
      else startSnow();
    });

    startSnow();
  }

  /* 滚动进入视口显现（只播一次） */
  const revealItems = Array.from(document.querySelectorAll('[data-reveal]'));
  let revealReady = false;

  const initReveal = () => {
    if (revealReady || !revealItems.length || motionQuery.matches || !('IntersectionObserver' in window)) return;
    revealReady = true;
    document.documentElement.classList.add('reveal-ready');

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    for (const item of revealItems) observer.observe(item);
  };

  initReveal();
  onMotionChange(motionQuery, () => {
    if (!motionQuery.matches) initReveal();
  });
})();
