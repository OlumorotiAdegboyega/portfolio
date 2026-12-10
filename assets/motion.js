(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;
  const svgNS = 'http://www.w3.org/2000/svg';

  // Wave path generator: smooth sine-like curve across a 1200-wide viewBox, repeated twice for seamless drift.
  const wavePath = (amp, len, y, h) => {
    let d = `M0 ${y}`;
    for (let x = 0; x < 2400; x += len) d += ` q ${len / 4} ${-amp} ${len / 2} 0 t ${len / 2} 0`;
    return `${d} V ${h} H 0 Z`;
  };

  // 1. Water-level scroll gauge under the header.
  const header = document.querySelector('.site-header');
  if (header) {
    const gauge = document.createElement('div');
    gauge.className = 'water-gauge';
    gauge.setAttribute('aria-hidden', 'true');
    gauge.innerHTML = '<span></span>';
    header.appendChild(gauge);
    const fill = gauge.firstElementChild;
    const update = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      fill.style.transform = `scaleX(${max > 0 ? Math.min(scrollY / max, 1) : 0})`;
    };
    addEventListener('scroll', update, { passive: true });
    update();
  }

  // 2. Layered tide waves above the footer.
  const footer = document.querySelector('.site-footer');
  if (footer) {
    const tide = document.createElementNS(svgNS, 'svg');
    tide.setAttribute('class', 'tide');
    tide.setAttribute('viewBox', '0 0 1200 90');
    tide.setAttribute('preserveAspectRatio', 'none');
    tide.setAttribute('aria-hidden', 'true');
    tide.setAttribute('focusable', 'false');
    [[10, 300, 40, 'tide-back'], [8, 220, 52, 'tide-mid'], [6, 160, 64, 'tide-front']].forEach(([a, l, y, c]) => {
      const p = document.createElementNS(svgNS, 'path');
      p.setAttribute('d', wavePath(a, l, y, 90));
      p.setAttribute('class', c);
      tide.appendChild(p);
    });
    footer.before(tide);
  }

  // 3. Rising bubbles + flow wave in the hero and award band.
  const hero = document.querySelector('.hero, .research-subhead .wrap');
  if (hero && !reduce) {
    const bubbles = document.createElement('div');
    bubbles.className = 'bubbles';
    bubbles.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 14; i++) {
      const b = document.createElement('span');
      const size = 4 + Math.random() * 10;
      b.style.cssText = `--x:${Math.random() * 100}%;--s:${size}px;--d:${7 + Math.random() * 9}s;--delay:${-Math.random() * 14}s;--sway:${(Math.random() * 30 - 15).toFixed(1)}px`;
      bubbles.appendChild(b);
    }
    hero.prepend(bubbles);
  }

  const band = document.querySelector('.award-band');
  if (band) {
    const flow = document.createElementNS(svgNS, 'svg');
    flow.setAttribute('class', 'band-flow');
    flow.setAttribute('viewBox', '0 0 2400 40');
    flow.setAttribute('preserveAspectRatio', 'none');
    flow.setAttribute('aria-hidden', 'true');
    const p = document.createElementNS(svgNS, 'path');
    p.setAttribute('d', wavePath(6, 200, 20, 40).replace(/ V .*$/, ''));
    flow.appendChild(p);
    band.appendChild(flow);
  }

  // 4. Section titles get a hand-drawn waterline; slow-spinning gear beside technical annotations.
  document.querySelectorAll('.section-title').forEach((t) => {
    const s = document.createElementNS(svgNS, 'svg');
    s.setAttribute('class', 'title-waterline');
    s.setAttribute('viewBox', '0 0 120 10');
    s.setAttribute('aria-hidden', 'true');
    s.setAttribute('data-draw', '');
    s.innerHTML = '<path pathLength="100" d="M2 5 q 7.5 -5 15 0 t 15 0 t 15 0 t 15 0 t 15 0 t 15 0 t 15 0 t 15 0"/>';
    t.appendChild(s);
  });

  if (reduce || !('IntersectionObserver' in window)) return;
  root.classList.add('motion-ready');

  // 5. Reveal-on-scroll for content blocks, drawing for SVG line art.
  document.querySelectorAll('main article, main .feature > div, main figure.photo:not([data-wave]), main .stats, main .section-title')
    .forEach((el) => el.setAttribute('data-rise', ''));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.classList.add(el.hasAttribute('data-draw') ? 'is-drawn' : 'is-revealed');
      observer.unobserve(el);
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('[data-draw], [data-wave], [data-rise]').forEach((el) => observer.observe(el));

  // 6. Ripple on buttons and photos where the pointer lands.
  document.addEventListener('pointerdown', (e) => {
    const host = e.target.closest('.button, figure.photo');
    if (!host) return;
    const r = host.getBoundingClientRect();
    const ring = document.createElement('span');
    ring.className = 'ripple';
    ring.style.left = `${e.clientX - r.left}px`;
    ring.style.top = `${e.clientY - r.top}px`;
    host.appendChild(ring);
    ring.addEventListener('animationend', () => ring.remove());
  });

  // 7. Gentle parallax on hero contours (current drift).
  const contours = document.querySelector('.hero-contours, .subhead-contours');
  if (contours) {
    addEventListener('scroll', () => {
      contours.style.translate = `0 ${Math.min(scrollY * 0.15, 60)}px`;
    }, { passive: true });
  }
})();
