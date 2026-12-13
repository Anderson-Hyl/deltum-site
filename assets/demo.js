(() => {
  'use strict';
  const get = (id) => document.getElementById(id);
  const tabs = [...document.querySelectorAll('.collection [aria-controls]')];
  const scenes = tabs.map((tab) => get(tab.getAttribute('aria-controls')));
  const play = get('play');
  const wave = get('wave');
  const action = play.querySelector('span');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const beat = 0.75;
  const duration = notes.length * beat;
  let audio, bus, frame, start;
  let current = 0;

  const bars = notes
    .flatMap((pitch, i) => [pitch, (notes[i + 1] || 6) * 0.78])
    .map((n) => {
      const bar = document.createElement('i');
      bar.style.height = n * 1.55 + 4 + 'px';
      wave.append(bar);
      return bar;
    });
  function stop() {
    if (!bus) return;
    cancelAnimationFrame(frame);
    bus.disconnect();
    bus = null;
    play.classList.remove('on');
    wave.classList.remove('playing');
    action.textContent = 'Play melody';
    get('time').textContent = '0:12';
    if (current === 0) drawCity();
  }
  let lastPaint = 0;
  function animate() {
    const t = Math.max(0, audio.currentTime - start);
    if (t >= duration) return stop();
    bars.forEach((bar, i) => bar.classList.toggle('lit', i / bars.length <= t / duration));
    get('time').textContent = '0:' + String(Math.ceil(duration - t)).padStart(2, '0');
    if (!reduced.matches && (t < lastPaint || t - lastPaint >= 1 / 30)) {
      drawCity(t / beat);
      lastPaint = t;
    }
    frame = requestAnimationFrame(animate);
  }
  function tone(pitch, at) {
    const osc = audio.createOscillator();
    const env = audio.createGain();
    osc.type = 'triangle';
    osc.frequency.value = 130.81 * 2 ** (pitch / 12);
    env.gain.setValueAtTime(0, at);
    env.gain.linearRampToValueAtTime(0.12, at + 0.023);
    env.gain.exponentialRampToValueAtTime(0.0001, at + 0.96);
    osc.connect(env).connect(bus);
    osc.start(at);
    osc.stop(at + 1);
  }
  play.addEventListener('click', async () => {
    if (bus) return stop();
    try {
      audio ??= new AudioContext();
      await audio.resume();
      if (bus || document.hidden || current !== 0 || document.querySelector('dialog[open]')) return;
      bus = audio.createGain();
      bus.connect(audio.destination);
      start = audio.currentTime + 0.04;
      notes.forEach((pitch, i) => {
        if (pitch !== null) tone(pitch, start + i * beat);
      });
      play.classList.add('on');
      wave.classList.add('playing');
      action.textContent = 'Stop melody';
      animate();
    } catch {
      stop();
      action.textContent = 'Retry audio';
    }
  });

  window.addEventListener('pagehide', stop);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
  });

  // Room layout and door clearance
  let garden = false,
    active = null,
    motion;

  let x = 152,
    y = 330;
  function tile(x, y, w, h, r, fill, stroke) {
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    if (stroke) {
      c.strokeStyle = stroke;
      c.lineWidth = 1.5;
      c.stroke();
    }
  }
  function label(x, y, text) {
    c.fillStyle = ink;
    c.font = '600 18px ui-monospace,monospace';
    c.textAlign = 'center';
    c.fillText(text, x, y);
  }
  function finish() {
    c.shadowColor = 'transparent';
    c.shadowOffsetY = c.shadowBlur = 0;
  }
  function cast() {
    c.shadowColor = '#4028185a';
    c.shadowOffsetY = 13;
    c.shadowBlur = 23;
  }
  function doorLimit() {
    // Room scale 150 px/m. Closed door points right. Test the first
    // contact between a radial segment and the sofa's lower edge.
    const dx = Math.max(0, x - 115),
      dy = 550 - y - 120;
    if (Math.hypot(dx, dy) > 150) return Math.PI / 2;
    return Math.asin(Math.max(0, dy) / 150);
  }
  function drawRoom(angle = doorLimit()) {
    c.clearRect(0, 0, 760, 680);
    seed = 325;
    cast();
    tile(66, 86, 628, 478, 2, ink);
    finish();
    rect(80, 100, 600, 450, '#f2d4ae');
    for (let k = 0; k < 20; k++) {
      const left = 80 + k * 30;
      rect(left, 100, 29.5, 450, k % 3 === 0 ? '#eac59d' : '#efd0a9');
      for (let n = 0; n < 32; n++) rect(left + rand() * 28, 100 + rand() * 376, 1, rand() * 72, '#b78b5933');
      rect(left, 100 + rand() * 205, 29, 1, '#d5ab83');
      rect(left, 326 + rand() * 212, 29, 1, '#d5ab83');
    }
    tile(218, 185, 324, 277, 9, '#ecede3');
    for (let i = 1; i < 8; i++)
      tile(218 + i * 8, 185 + i * 8, 324 - 16 * i, 277 - 16 * i, 9, null, '#416396');
    oval(380, 323, 77, 77, '#375989');
    oval(380, 323, 45, 45, '#ebebe1');
    for (let i = 0; i < 38; i++) {
      rect(220 + i * 8.5, 178, 2, 9, '#f0ecdb');
      rect(220 + i * 8.5, 460, 2, 9, '#f0ecdb');
    }
    rect(115, 550, 150, 15, '#f7f4ec');
    rect(330, 85, 215, 16, '#f7f4ec');
    tile(330, 87, 215, 10, 0, '#ccdddb', ink);
    for (let a of [330, 436, 541]) rect(a, 87, 4, 10, ink);
    path([80, 65, 80, 49, 80, 57, 320, 57], null, ink);
    path([440, 57, 680, 57, 680, 49, 680, 65], null, ink);
    label(380, 63, '4.0 m');
    c.save();
    c.translate(35, 325);
    c.rotate(-Math.PI / 2);
    path([-225, 8, -225, -8, -225, 0, -50, 0], null, ink);
    path([50, 0, 225, 0, 225, -8, 225, 8], null, ink);
    label(0, 6, '3.0 m');
    c.restore();
    label(190, 596, '1 m door');
    const stop = doorLimit(),
      jam = stop < Math.PI / 2;
    const hue = jam ? '#c5341c' : '#0c6a50';
    c.beginPath();
    c.moveTo(115, 550);
    c.arc(115, 550, 150, -Math.PI / 2, 0);
    c.closePath();
    c.fillStyle = hue + '24';
    c.fill();
    c.strokeStyle = hue;
    c.setLineDash([5, 4]);
    c.lineWidth = 2;
    c.stroke();
    c.setLineDash([]);
    c.save();
    c.translate(115, 550);
    c.rotate(-angle);
    cast();
    tile(0, 0, 150, 8, 2, hue);
    finish();
    oval(0, 0, 7, 7, ink);
    rect(131, -4, 7, 16, ink);
    c.restore();
    // Upholstered 2.00 × 0.80 m sofa
    cast();
    tile(x, y, 300, 120, 18, '#844027');
    finish();
    tile(x, y, 300, 116, 18, '#bf522a');
    for (let i = 0; i < 3; i++) {
      const left = x + 21 + i * 86;
      tile(left + 1, y + 25, 84, 85, 10, vertical(y + 25, y + 110, ['#ba4422', '#ff9851', '#ea5e2c']));
      tile(left + 1, y + 3, 84, 32, 10, vertical(y + 3, y + 36, ['#ffaf72', '#fa763a', '#b64124']));
      oval(left + 42, y + 71, 3, 3, '#c04a27');
    }
    for (const a of [x + 3, x + 277]) tile(a, y + 6, 20, 103, 9, '#ff8953');
    c.save();
    c.translate(x + 61, y + 50);
    c.rotate(-0.32);
    cast();
    tile(-20, -20, 40, 40, 6, paper);
    finish();
    for (let k = -16; k <= 16; k += 8) rect(k, -19, 3, 38, '#144c5b');
    c.restore();
    if (jam && angle >= stop - 0.001) {
      const px = 115 + 150 * Math.cos(stop),
        py = 550 - 150 * Math.sin(stop);
      oval(px, py, 14, 14, hue, '#fff', 3);
      path([px - 5, py - 5, px + 5, py + 5], null, 'white', 3);
      path([px + 5, py - 5, px - 5, py + 5], null, 'white', 3);
    }
    const status = jam ? 'Blocked at ' + Math.floor((stop * 180) / Math.PI) + '°' : 'Clear · Opens 90°';
    if (get('status').textContent !== status) get('status').textContent = status;
    get('status').style.color = hue;
    get('move').textContent = jam ? 'Slide it clear' : 'Block the door';
  }
  function tween(fn) {
    cancelAnimationFrame(motion);
    if (reduced.matches) return fn(1);
    const start = performance.now();
    function step(now) {
      const t = Math.min(1, (now - start) / 520);
      fn(t * t * (3 - 2 * t));
      if (t < 1) motion = requestAnimationFrame(step);
    }
    motion = requestAnimationFrame(step);
  }
  get('move').onclick = () => {
    const a = x,
      b = y,
      blocked = doorLimit() < Math.PI / 2;
    tween((t) => {
      x = a + ((blocked ? 317 : 152) - a) * t;
      y = b + ((blocked ? 195 : 330) - b) * t;
      drawRoom();
    });
  };
  get('swing').onclick = () => tween((t) => drawRoom(doorLimit() * t));
  function updateMotionControls() {
    get('swing').hidden = reduced.matches;
  }
  reduced.addEventListener('change', updateMotionControls);
  updateMotionControls();
  function moveSofa(a, b) {
    x = Math.min(380, Math.max(80, a));
    y = Math.min(430, Math.max(100, b));
    drawRoom();
  }

  // Eightfold drawing surface.
  const colors = ['#1248aa', '#e64722', '#f69d11', '#053c46'];
  let variant = 0,
    strokes = [],
    nextColor = 0;
  function bloom() {
    variant = (variant + 1) % 3;
    strokes = [];
    for (let k = 0; k < 25; k++) {
      const f = k / 25,
        points = [];
      for (let n = 0; n <= 96; n++) {
        const t = n / 96,
          h = Math.sin(t * Math.PI);
        const r = 16 + (258 - 155 * f) * h ** (0.8 + variant * 0.22);
        const a = -1.57 + 0.38 * Math.sin(t * tau) + f * 0.46 + variant * 0.24 * h;
        points.push([Math.cos(a) * r, Math.sin(a) * r]);
      }
      strokes.push({
        points,
        color: k < 16 ? colors[(variant + 2) % 3] : colors[variant],
        width: k % 3 === 0 ? 3 : 1.5,
      });
    }
    nextColor = (variant + 1) % 3;
    drawGarden();
  }
  function drawGarden() {
    c.clearRect(0, 0, 760, 680);
    seed = 342;
    shadow(380, 366, 330, 304, 0.21);
    oval(380, 340, 301, 301, '#fffdf7', '#cecbbf');
    c.save();
    c.clip();
    c.translate(380, 340);
    for (let k = 0; k < 96; k++) {
      c.rotate(tau / 96);
      rect(-1, 286, 1.5, k % 12 === 0 ? 11 : 5, '#b7b6ac');
    }
    for (let i = 0; i < 8; i++) {
      path([0, 0, 0, -280], null, '#e9e4d5');
      c.rotate(tau / 8);
    }
    for (const s of strokes) {
      c.lineWidth = s.width;
      c.strokeStyle = s.color;
      c.globalAlpha = 0.88;
      c.lineCap = 'round';
      c.lineJoin = 'round';
      for (let i = 0; i < 8; i++) {
        c.rotate(tau / 8);
        c.beginPath();
        for (const [a, b] of s.points) c.lineTo(a, b);
        c.stroke();
      }
    }
    c.globalAlpha = 1;
    oval(0, 0, 12, 12, '#efa421');
    for (let i = 0; i < 16; i++) {
      c.rotate(tau / 16);
      oval(0, 16, 2.5, 2.5, ink);
    }
    c.restore();
    get('undo').disabled = get('clear').disabled = !strokes.length;
  }
  get('sample').onclick = bloom;
  get('undo').onclick = () => {
    strokes.pop();
    drawGarden();
  };
  get('clear').onclick = () => {
    strokes = [];
    drawGarden();
  };

  // Scale pointer positions into the illustration coordinate system.
  function point(e) {
    const b = art.getBoundingClientRect();
    return [((e.clientX - b.left) * 760) / b.width, ((e.clientY - b.top) * 680) / b.height];
  }
  art.onpointerdown = (e) => {
    if (current === 0) return;
    if (!e.isPrimary || e.button !== 0) return;
    cancelAnimationFrame(motion);
    const [a, b] = point(e);
    if (garden) {
      if (Math.hypot(a - 380, b - 340) > 300) return;
      active = {
        color: colors[nextColor++ % 4],
        points: [
          [a - 380, b - 340],
          [a - 379, b - 339],
        ],
        width: 5,
      };
      strokes.push(active);
      drawGarden();
    } else {
      if (a < x || a > x + 300 || b < y || b > y + 120) return;
      active = { dx: a - x, dy: b - y };
    }
    art.setPointerCapture(e.pointerId);
  };
  art.onpointermove = (e) => {
    if (!active || !e.isPrimary) return;
    const [a, b] = point(e);
    if (garden) {
      const prev = active.points.at(-1);
      if (Math.hypot(a - 380 - prev[0], b - 340 - prev[1]) < 1) return;
      active.points.push([a - 380, b - 340]);
      drawGarden();
    } else moveSofa(a - active.dx, b - active.dy);
  };
  art.onlostpointercapture =
    art.onpointerup =
    art.onpointercancel =
      (e) => {
        if (e.isPrimary) active = null;
      };
  art.onkeydown = (e) => {
    if (garden && ['Enter', ' '].includes(e.key)) {
      e.preventDefault();
      bloom();
      return;
    }
    const delta = { ArrowUp: [0, -15], ArrowDown: [0, 15], ArrowLeft: [-15, 0], ArrowRight: [15, 0] }[e.key];
    if (current === 1 && delta) {
      e.preventDefault();
      cancelAnimationFrame(motion);
      moveSofa(x + delta[0], y + delta[1]);
    }
  };

  function paint(index) {
    garden = index === 2;
    cancelAnimationFrame(motion);
    active = null;
    if (index === 0) {
      art.removeAttribute('tabindex');
      art.removeAttribute('aria-label');
      art.setAttribute('aria-hidden', 'true');
      drawCity();
      return;
    }
    art.removeAttribute('aria-hidden');
    art.tabIndex = 0;
    art.setAttribute(
      'aria-label',
      garden
        ? 'Draw on this paper or press Enter for a new bloom.'
        : 'Drag the sofa or move it with the arrow keys.',
    );
    if (garden) drawGarden();
    else drawRoom();
  }
  function showScene(index) {
    if (current === index) return;
    stop();
    current = index;
    const stage = document.querySelector('.stage');
    stage.classList.remove('enter');
    document.documentElement.dataset.scene = scenes[index].id;
    scenes.forEach((scene, i) => {
      scene.hidden = i !== index;
      tabs[i].setAttribute('aria-pressed', i === index);
    });

    paint(current);
    get('announcement').textContent = scenes[index].querySelector('h2').innerText;
    void stage.offsetWidth;
    stage.classList.add('enter');
  }
  tabs.forEach((tab, i) => tab.addEventListener('click', () => showScene(i)));
  get('prev').addEventListener('click', () => showScene((current + 2) % 3));
  get('next').addEventListener('click', () => showScene((current + 1) % 3));
  document.querySelector('.collection').addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    showScene((current + (e.key === 'ArrowRight' ? 1 : 2)) % 3);
    tabs[current].focus();
  });

  c.scale(2, 2);
  bloom();
  paint(0);
  document.querySelector('.collection').hidden = false;
  if (window.AudioContext) play.parentElement.hidden = false;
  // Capture the three miniature prints using the same drawing code.
  tabs.forEach((tab, i) => {
    if (i) paint(i);
    const thumb = tab.querySelector('canvas');
    thumb.getContext('2d').drawImage(art, 0, 0, thumb.width, thumb.height);
  });
  paint(0);

  // Dialogs
  function prepareDialog(id, link, anchors) {
    const dialog = document.createElement('dialog');
    if (!dialog.showModal) {
      get(link).addEventListener('click', stop);
      return;
    }
    const panel = get(id);
    const close = document.createElement('button');
    close.textContent = '×';
    close.setAttribute('aria-label', 'Close');
    dialog.setAttribute('aria-labelledby', panel.getAttribute('aria-labelledby'));
    panel.before(dialog);
    dialog.append(close, panel);
    const linked = () => anchors.includes(location.hash.slice(1));
    function open() {
      stop();
      dialog.showModal();
      dialog.scrollTop = 0;
    }
    get(link).addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
      e.preventDefault();
      open();
      panel
        .querySelector('video')
        ?.play()
        .catch(() => {});
    });
    close.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', () => {
      panel.querySelector('video')?.pause();
      if (linked()) history.replaceState(null, '', location.href.split('#')[0]);
    });
    if (linked()) open();
    window.addEventListener('hashchange', () => {
      if (linked()) open();
      else if (dialog.open) dialog.close();
    });
  }
  prepareDialog('about', 'info', ['about', 'how', 'start']);
  prepareDialog('intro-video', 'watch', ['intro-video', 'skyline', 'skyline-title']);
})();
