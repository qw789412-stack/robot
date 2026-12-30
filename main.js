(() => {
  const q = s => [...document.querySelectorAll(s)];
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const force = new URLSearchParams(location.search).get('lite');
  const lite = force === '1' || (force !== '0' &&
    (navigator.connection?.saveData || navigator.deviceMemory <= 2 || navigator.hardwareConcurrency <= 2));
  root.classList.toggle('lite', lite);
  if (reduced.matches) return;           // 靜態版：內容完整、無動態
  reduced.addEventListener('change', () => location.reload());

  // 電影級逐字進場
  let i = 0;
  q('[data-reveal]').forEach(h => {
    h.setAttribute('aria-label', h.textContent.trim());
    [...h.children].forEach(line => {
      line.setAttribute('aria-hidden', 'true');
      line.replaceChildren(...[...line.textContent].map(c => {
        const s = document.createElement('span');
        s.className = 'ch'; s.textContent = c;
        const frames = { opacity: [0, 1], transform: ['translateY(0.7em)', 'translateY(0em)'] };
        if (!lite) frames.filter = ['blur(14px)', 'blur(0px)'];
        const delay = 0.15 + i++ * 0.075;
        if (window.Motion) {
          s.style.opacity = 0;
          Motion.animate(s, frames, { duration: 0.9, delay, ease: [0.2, 0.8, 0.2, 1] });
        } else {
          const kf = Object.fromEntries(Object.entries(frames));
          s.animate(kf, { duration: 900, delay: delay * 1000, fill: 'backwards', easing: 'cubic-bezier(.2,.8,.2,1)' });
        }
        return s;
      }));
    });
  });

  // 磁吸按鈕 + 彈簧回彈（自寫彈簧，單一實作避免兩套行為）
  if (fine && !lite) {
    const items = q('[data-magnetic]').map(el => ({ el, x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0 }));
    let running = false;
    const step = () => {
      let moving = false;
      items.forEach(b => {
        b.vx = (b.vx + (b.tx - b.x) * 0.14) * 0.76; b.x += b.vx;
        b.vy = (b.vy + (b.ty - b.y) * 0.14) * 0.76; b.y += b.vy;
        b.el.style.transform = `translate(${b.x.toFixed(2)}px,${b.y.toFixed(2)}px)`;
        if (Math.abs(b.vx) + Math.abs(b.vy) + Math.abs(b.tx - b.x) + Math.abs(b.ty - b.y) > 0.05) moving = true;
      });
      running = moving;
      if (moving) requestAnimationFrame(step);
    };
    const wake = () => { if (!running) { running = true; requestAnimationFrame(step); } };
    addEventListener('pointermove', e => {
      items.forEach(b => {
        const r = b.el.getBoundingClientRect();
        const dx = e.clientX - (r.left - b.x + r.width / 2);
        const dy = e.clientY - (r.top - b.y + r.height / 2);
        const near = Math.hypot(dx, dy) < r.width / 2 + 70;
        b.tx = near ? dx * 0.35 : 0; b.ty = near ? dy * 0.35 : 0;
      });
      wake();
    });
    root.addEventListener('pointerleave', () => { items.forEach(b => b.tx = b.ty = 0); wake(); });
  }

  // 3D 傾斜卡片：優先 vanilla-tilt，失敗時用原生備援
  if (fine && !lite) {
    const cards = q('[data-tilt]');
    if (window.VanillaTilt) {
      VanillaTilt.init(cards, { max: 12, speed: 500, glare: false, perspective: 900, gyroscope: false });
    } else cards.forEach(c => {
      c.style.transition = 'transform .25s ease-out';
      c.addEventListener('pointermove', e => {
        const r = c.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        c.style.transform = `perspective(900px) rotateX(${-y * 14}deg) rotateY(${x * 14}deg)`;
      });
      c.addEventListener('pointerleave', () => c.style.transform = '');
    });
  }

  // 多層視差（低效能時停用）
  if (!lite) {
    const box = document.getElementById('horizon');
    const layers = q('[data-speed]');
    let queued = false;
    const draw = () => {
      queued = false;
      const r = box.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const offset = r.top + r.height / 2 - innerHeight / 2;
      layers.forEach(l => l.style.transform = `translate3d(0,${(-offset * l.dataset.speed).toFixed(1)}px,0)`);
    };
    const request = () => { if (!queued) { queued = true; requestAnimationFrame(draw); } };
    addEventListener('scroll', request, { passive: true });
    addEventListener('resize', request);
    draw();
  }
})();
