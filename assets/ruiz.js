(() => {
  const d = document;
  const $ = (s, c = d) => c.querySelector(s);
  const $$ = (s, c = d) => [...c.querySelectorAll(s)];
  const root = d.documentElement;
  const body = d.body;
  const motionAllowed = root.classList.contains('motion') && body.dataset.scrollAnimations !== 'false';
  const smoothAllowed = motionAllowed && body.dataset.smoothScroll !== 'false';

  let lenis = null;

  function setupMotion() {
    if (!motionAllowed) return;
    if (!window.gsap || !window.ScrollTrigger) {
      root.classList.remove('motion');
      return;
    }
    gsap.registerPlugin(ScrollTrigger);

    if (smoothAllowed && window.Lenis && !lenis) {
      lenis = new Lenis({ lerp: 0.1 });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    }

    const bar = $('.bar');
    const header = $('#site-header');
    if (bar || header) {
      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (s) => {
          const y = s.scroll();
          if (bar) bar.style.transform = `scaleX(${s.progress})`;
          if (header) {
            header.classList.toggle('solid', y > 40);
            header.classList.toggle('hide', s.direction === 1 && y > 500);
          }
        }
      });
    }
  }

  function goTo(target, opts = {}) {
    if (lenis) {
      lenis.scrollTo(target, opts);
      return;
    }
    if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: motionAllowed ? 'smooth' : 'auto' });
      return;
    }
    if (target) {
      target.scrollIntoView({ behavior: motionAllowed ? 'smooth' : 'auto' });
    }
  }

  function setupDrawer() {
    const header = $('#site-header');
    const menuBtn = $('#menu-open');
    const drawer = $('#mobile-drawer');
    const closeBtn = $('#menu-close');
    if (!menuBtn || !drawer) return;

    let lastFocused = null;
    const setDrawer = (open, { restoreFocus = true } = {}) => {
      drawer.hidden = !open;
      menuBtn.setAttribute('aria-expanded', String(open));
      d.body.style.overflow = open ? 'hidden' : '';
      if (lenis) {
        if (open) lenis.stop();
        else lenis.start();
      }
      if (open) {
        if (header) header.classList.remove('hide');
        lastFocused = d.activeElement;
        if (closeBtn) closeBtn.focus();
      } else if (restoreFocus && lastFocused) {
        lastFocused.focus();
        lastFocused = null;
      }
    };

    menuBtn.addEventListener('click', () => setDrawer(drawer.hidden));
    if (closeBtn) closeBtn.addEventListener('click', () => setDrawer(false));
    $$('a', drawer).forEach((a) => a.addEventListener('click', () => setDrawer(false, { restoreFocus: false })));
    d.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !drawer.hidden) setDrawer(false);
    });
    window.matchMedia('(min-width: 760px)').addEventListener('change', (e) => {
      if (e.matches && !drawer.hidden) setDrawer(false, { restoreFocus: false });
    });
  }

  function setupAnchors() {
    $$('a[href^="#"]').forEach((a) => {
      a.addEventListener('click', (e) => {
        const href = a.getAttribute('href');
        const target = href && href.length > 1 ? $(href) : null;
        if (!target && href !== '#') return;
        e.preventDefault();
        goTo(target || 0, { offset: target ? -70 : 0, duration: 1.1 });
      });
    });
  }

  /* ---------- Cart Drawer + Ajax Cart + Selling Plan Changes ---------- */
  function setupCartDrawer() {
    const drawer = $('#cart-drawer');
    const backdrop = $('#cart-backdrop');
    if (!drawer || !backdrop) return;

    const openDrawer = () => {
      drawer.hidden = false;
      backdrop.hidden = false;
      d.body.style.overflow = 'hidden';
      const closeBtn = $('[data-cart-close]', drawer);
      if (closeBtn) closeBtn.focus();
    };

    const closeDrawer = () => {
      drawer.hidden = true;
      backdrop.hidden = true;
      d.body.style.overflow = '';
    };

    $$('[data-cart-open]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        if (body.dataset.cartType === 'page') return;
        e.preventDefault();
        openDrawer();
      });
    });
    $$('[data-cart-close]', drawer).forEach((btn) => btn.addEventListener('click', closeDrawer));
    backdrop.addEventListener('click', closeDrawer);
    d.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !drawer.hidden) closeDrawer();
    });

    async function refreshCartUI() {
      const res = await fetch(window.RuizRoutes.cartUrl + '?view=drawer', { headers: { Accept: 'text/html' } });
      if (!res.ok) {
        window.location.reload();
        return;
      }
      const html = await res.text();
      const doc = new DOMParser().parseFromString(html, 'text/html');
      const nextDrawer = $('#cart-drawer', doc);
      if (nextDrawer) {
        drawer.innerHTML = nextDrawer.innerHTML;
        bindCartInnerEvents();
        const nextCount = $('[data-cart-count]', nextDrawer);
        $$('[data-header-cart-count]').forEach((el) => {
          if (nextCount) el.textContent = nextCount.textContent.replace(/[()]/g, '');
        });
      }
    }

    async function changeCartLine(payload) {
      const res = await fetch(window.RuizRoutes.cartChange + '.js', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) await refreshCartUI();
    }

    function bindCartInnerEvents() {
      $$('[data-cart-close]', drawer).forEach((btn) => btn.addEventListener('click', closeDrawer));
      $$('[data-cart-qty]', drawer).forEach((btn) => {
        btn.addEventListener('click', () => {
          changeCartLine({
            line: Number(btn.dataset.line),
            quantity: Number(btn.dataset.quantity)
          });
        });
      });
      $$('[data-cart-selling-plan]', drawer).forEach((sel) => {
        sel.addEventListener('change', () => {
          changeCartLine({
            line: Number(sel.dataset.line),
            quantity: Number(sel.dataset.quantity),
            selling_plan: sel.value || null
          });
        });
      });
    }

    bindCartInnerEvents();

    window.RuizCart = {
      open: openDrawer,
      close: closeDrawer,
      refresh: refreshCartUI,
      change: changeCartLine
    };
  }

  window.RuizTheme = {
    goTo,
    motionAllowed: () => motionAllowed
  };

  function boot() {
    setupMotion();
    setupDrawer();
    setupAnchors();
    setupCartDrawer();
    if (d.fonts) {
      d.fonts.ready.then(() => {
        if (window.ScrollTrigger) ScrollTrigger.refresh();
      });
    }
  }

  if (d.readyState === 'loading') {
    d.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  window.addEventListener('load', () => {
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  });

  d.addEventListener('shopify:section:load', () => {
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  });
})();
