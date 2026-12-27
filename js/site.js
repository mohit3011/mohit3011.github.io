/* Behaviour for the whole site. Every page also works with JavaScript off. */
(() => {
  const root = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const save = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const still = () => reduced.matches || root.classList.contains('still');

  /* ---- the slow light behind the name ---- */
  const light = (() => {
    const canvas = $('#light');
    const gl = canvas && canvas.getContext('webgl', { antialias: false, alpha: false });
    if (!gl) return null;                       // the CSS gradient stays
    const compile = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const prog = gl.createProgram();
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, 'attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }'));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, `
      precision highp float;
      uniform vec2 size; uniform float t; uniform vec3 a, b, c; uniform vec2 lean;
      float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      void main(){
        vec2 uv = (gl_FragCoord.xy - .5 * size) / min(size.x, size.y * 1.35) + lean * .05;
        vec2 q = mat2(.82, .57, -.57, .82) * uv;                       // diagonal
        q.y += .16 * sin(q.x * 2.1 + t * .50) + .07 * sin(q.x * 4.7 - t * .37);
        q.x += .20 * sin(q.y * 2.6 - t * .31);
        float w1 = .5 + .5 * sin(q.y * 7.6 + .8 * sin(q.x * 1.7 + t * .23) + t * .17);
        float w2 = .5 + .5 * sin(q.y * 4.9 - 1.3 + .9 * sin(q.x * 1.3 - t * .19) - t * .11);
        vec3 col = mix(b, c, smoothstep(.25, .9, w1));
        col = mix(col, a, smoothstep(.52, .95, w2));
        col += (hash(gl_FragCoord.xy) - .5) * .05;                    // paper grain
        gl_FragColor = vec4(col, 1.);
      }`));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.bindAttribLocation(prog, 0, 'p');
    gl.vertexAttribPointer(gl.getAttribLocation(prog, 'p'), 2, gl.FLOAT, false, 0, 0);
    const u = n => gl.getUniformLocation(prog, n);
    const at = { size: u('size'), t: u('t'), a: u('a'), b: u('b'), c: u('c'), lean: u('lean') };

    let time = 8, last = 0, frame = 0, seen = true, lean = [0, 0], aim = [0, 0];
    const draw = () => { gl.uniform1f(at.t, time); gl.uniform2f(at.lean, lean[0], lean[1]); gl.drawArrays(gl.TRIANGLES, 0, 3); };
    const colors = () => {
      const probe = document.createElement('i'); document.body.append(probe);
      [['a', 1], ['b', 2], ['c', 3]].forEach(([k, i]) => {
        probe.style.color = `var(--light-${i})`;
        const rgb = getComputedStyle(probe).color.match(/[\d.]+/g).map(Number);
        gl.uniform3f(at[k], rgb[0] / 255, rgb[1] / 255, rgb[2] / 255);
      });
      probe.remove(); draw();
    };
    const fit = () => {
      const k = Math.min(devicePixelRatio || 1, 2) * .75;
      canvas.width = Math.max(1, canvas.clientWidth * k); canvas.height = Math.max(1, canvas.clientHeight * k);
      gl.viewport(0, 0, canvas.width, canvas.height); gl.uniform2f(at.size, canvas.width, canvas.height); draw();
    };
    const tick = now => {
      frame = requestAnimationFrame(tick);
      if (now - last < 32) return;              // about 30 frames a second is plenty
      time += Math.min(now - last, 60) / 1000; last = now;
      lean = lean.map((v, i) => v + (aim[i] - v) * .04);
      draw();
    };
    const sync = () => {
      cancelAnimationFrame(frame); frame = 0;
      if (seen && !document.hidden && !still()) { last = performance.now(); frame = requestAnimationFrame(tick); }
    };
    colors(); new ResizeObserver(fit).observe(canvas); fit();
    canvas.parentNode.classList.add('ready');
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; sync(); }).observe(canvas);
    document.addEventListener('visibilitychange', sync);
    addEventListener('pointermove', e => { aim = [e.clientX / innerWidth - .5, .5 - e.clientY / innerHeight]; }, { passive: true });
    return { sync, colors };
  })();

  /* ---- pause motion ---- */
  const motion = $('#motion');
  if (motion) {
    const label = () => { motion.textContent = root.classList.contains('still') ? 'Play motion' : 'Pause motion'; motion.hidden = reduced.matches; };
    motion.addEventListener('click', () => { save('motion', root.classList.toggle('still') ? 'off' : 'on'); label(); light?.sync(); });
    reduced.addEventListener('change', () => { label(); light?.sync(); });
    label();
  }

  /* ---- light and dark ---- */
  const night = matchMedia('(prefers-color-scheme: dark)');
  $('#theme').addEventListener('click', () => {
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : night.matches;
    root.dataset.theme = dark ? 'light' : 'dark'; save('theme', root.dataset.theme);
  });
  new MutationObserver(() => light?.colors()).observe(root, { attributeFilter: ['data-theme'] });
  night.addEventListener('change', () => light?.colors());

  /* ---- menu on small screens ---- */
  const nav = $('#nav'), burger = $('#burger');
  const menu = open => { nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
  burger.addEventListener('click', () => menu(!nav.classList.contains('open')));
  $('#menu').addEventListener('click', () => menu(false));
  addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { menu(false); burger.focus(); } });
  document.addEventListener('click', e => { if (!nav.contains(e.target)) menu(false); });

  /* ---- mark the section being read ---- */
  const spy = new IntersectionObserver(es => es.forEach(e => {
    const a = $(`#menu a[href$="#${e.target.id}"]`);
    if (a) e.isIntersecting ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
  }), { rootMargin: '-45% 0px -54% 0px' });
  $$('main > section[id]').forEach(s => spy.observe(s));

  /* ---- things arrive as you reach them ---- */
  if (!still()) {
    const arrive = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      arrive.unobserve(e.target); e.target.classList.add('come'); e.target.classList.remove('wait');
      setTimeout(() => e.target.classList.remove('come'), 1800);
    }), { rootMargin: '0px 0px -8% 0px' });
    $$('.in, .card, .jobs li').forEach(el => {
      if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('wait'); arrive.observe(el); }
    });
  }

  /* ---- news ---- */
  const news = $$('#news-list li'), more = $('#more-news');
  if (more && news.length > 7) {
    let open = false;
    const show = () => { news.forEach((li, i) => { li.hidden = !open && i >= 7; }); more.textContent = open ? 'Show less' : 'Show older news'; };
    more.hidden = false; show();
    more.addEventListener('click', () => { open = !open; show(); if (open) enter(news.slice(7)); else $('#news').scrollIntoView(); });
  }

  /* ---- publications ---- */
  const view = $('#view'), tags = $('#tags');
  function enter(els) {
    if (still()) return;
    els.forEach((el, i) => el.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }],
      { duration: 500, delay: Math.min(i, 10) * 35, easing: 'cubic-bezier(.43,.195,.02,1)', fill: 'backwards' }));
  }
  if (view) {
    let all = false, tag = null;
    const pubs = $$('.pub');
    const show = animate => {
      pubs.forEach(p => { p.hidden = !(all || p.dataset.selected === 'true') || (tag && !p.dataset.tags.split('|').includes(tag)); });
      $$('.year').forEach(y => { y.hidden = !$('.pub:not([hidden])', y); });
      $$('button', view).forEach(b => b.setAttribute('aria-pressed', (b.dataset.view === 'all') === all));
      $$('button', tags).forEach(b => b.setAttribute('aria-pressed', b.dataset.tag === tag));
      if (animate) enter(pubs.filter(p => !p.hidden));
    };
    view.hidden = tags.hidden = false; show();
    view.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { all = b.dataset.view === 'all'; if (!all) tag = null; show(true); } });
    tags.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { tag = tag === b.dataset.tag ? null : b.dataset.tag; all = true; show(true); } });
  }
})();
