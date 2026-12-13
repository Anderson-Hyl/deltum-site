// A miniature print studio. All artwork is drawn here in a 760 × 680 space.
const art = document.querySelector('#object');
const c = art.getContext('2d');
const tau = Math.PI * 2;
const ink = '#191916';
const paper = '#f8f4e9';
const orange = '#f14920';
let seed;
function rand() {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
}
function oval(x, y, r, h, color, stroke, width = 1) {
  c.beginPath();
  c.ellipse(x, y, r, h, 0, 0, tau);
  if (color) {
    c.fillStyle = color;
    c.fill();
  }
  if (stroke) {
    c.strokeStyle = stroke;
    c.lineWidth = width;
    c.stroke();
  }
}
function path(pts, fill, stroke, width = 1) {
  c.beginPath();
  for (let i = 0; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]);
  if (fill) {
    c.fillStyle = fill;
    c.fill();
  }
  if (stroke) {
    c.strokeStyle = stroke;
    c.lineWidth = width;
    c.stroke();
  }
}
function rect(x, y, w, h, color) {
  c.fillStyle = color;
  c.fillRect(x, y, w, h);
}
function gradient(g, colors) {
  colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color));
  return g;
}
function vertical(y, end, colors) {
  return gradient(c.createLinearGradient(0, y, 0, end), colors);
}
function shadow(x, y, r, h, strength) {
  c.save();
  c.translate(x, y);
  c.scale(r, h);
  const g = c.createRadialGradient(0, 0, 0, 0, 0, 1);
  g.addColorStop(0, 'rgba(38,22,8,' + strength + ')');
  g.addColorStop(0.76, 'rgba(51,31,12,' + strength * 0.5 + ')');
  g.addColorStop(1, 'rgba(51,31,12,0)');
  rect(-1, -1, 2, 2, g);
  c.restore();
}
function grain(x, y, w, h, count) {
  for (let i = 0; i < count; i++) {
    rect(
      x + w * rand(),
      y + h * rand(),
      rand() * 2 + 0.5,
      rand() * 1.5 + 0.4,
      rand() < 0.5 ? '#fff8cf30' : '#271b1128',
    );
  }
}
function sky() {
  seed = 120;
  const x = 421,
    y = 263,
    r = 210;
  c.save();
  oval(x, y, r, r, vertical(54, 468, ['#ff3920', '#ff5a24', '#ff982f']));
  c.clip();
  grain(211, 53, 420, 420, 36000);
  for (let i = 0; i < 38; i++) {
    const start = rand() * 420 + 211;
    rect(start, 140 + rand() * 260, 10 + rand() * 92, rand() * 1.6, '#ffe9b671');
  }
  // Distant silhouettes recede into the sun.
  for (let band = 0; band < 3; band++) {
    for (let a = 210; a < 632; ) {
      const w = rand() * 21 + 5,
        h = 65 + rand() * 93 - band * 25;
      rect(a, 423 - h, w, h + 60, ['#c22f164f', '#96231c63', '#91352199'][band]);
      a += w + rand() * 5;
    }
  }
  c.restore();
  for (const [a, b, s] of [
    [153, 228, 0.8],
    [194, 191, 1],
    [212, 214, 0.6],
    [579, 134, 0.66],
    [612, 116, 1],
    [645, 137, 0.55],
  ]) {
    c.save();
    c.translate(a, b);
    c.rotate(-0.25);
    c.scale(s, s);
    path([-16, -6, -6, -5, 0, -1, 8, -6, 17, -6, 6, -3, 0, 3, -7, -2], ink);
    c.restore();
  }
}
function record() {
  seed = 2;
  shadow(371, 504, 380, 166, 0.37);
  shadow(381, 490, 346, 150, 0.6);
  oval(380, 477, 335, 145, '#141414');
  oval(380, 473, 335, 145, '#494743');
  oval(380, 470, 335, 145, '#101010');
  c.save();
  c.translate(380, 470);
  c.scale(1, 145 / 335);
  const sheen = c.createConicGradient?.(0.28, 0, 0) ?? c.createLinearGradient(-334, 0, 334, 0);
  [
    '#0e0f10',
    '#282728',
    '#696969',
    '#202020',
    '#070708',
    '#181819',
    '#454440',
    '#090a0b',
    '#252423',
    '#0b0b0c',
    '#63615e',
    '#141414',
    '#0e0f10',
  ].forEach((color, i) => sheen.addColorStop(i / 12, color));
  oval(0, 0, 333, 333, sheen);
  for (let r = 330; r > 126; r -= 1.78) {
    oval(0, 0, r, r, null, rand() > 0.48 ? '#fff9d53f' : '#030304d1', rand() * 0.64 + 0.43);
  }
  for (const r of [328, 297, 250, 197, 152]) oval(0, 0, r, r, null, '#0009', 3);
  oval(0, 0, 135, 135, orange, ink, 4);
  oval(0, 0, 113, 113, null, '#ffc294');
  oval(0, 0, 104, 104, null, '#171614');
  c.restore();
  // The light on the record follows the grooves.
  for (let i = 0; i < 1150; i++) {
    const a = rand() * Math.PI,
      r = 136 + rand() * 190;
    c.beginPath();
    c.ellipse(380, 470, r, r * 0.433, 0, a, a + rand() * 0.05);
    c.lineWidth = rand() * 1.6 + 0.2;
    c.strokeStyle = rand() > 0.6 ? '#ff7a384f' : '#ffd8af33';
    c.stroke();
  }
}
// A block projects onto two sloping faces. The same seed preserves its
// windows and crown as the melody brings it up through the grooves.
function tower(x, y, w, h, style) {
  const d = w * 0.38,
    top = y - h;
  const [left, right, roof, glass] = [
    ['#f1ddba', '#262527', '#fff6db', '#292625'],
    ['#242427', '#111217', '#87867b', '#ffeacc'],
    ['#ed5025', '#8a2d1f', '#ffad61', '#3e211a'],
    ['#bbb7a9', '#3d3c3b', '#fff1d2', '#131417'],
    ['#393a3e', '#141417', '#b8ad96', '#f9ad71'],
  ][style];
  path([x - w, y - d, x, y, x, top, x - w, top - d], left);
  path([x + w, y - d, x, y, x, top, x + w, top - d], right);
  const pitch = style === 1 ? 4.3 : 5.7;
  for (const side of [-1, 1]) {
    c.save();
    c.transform(side, -0.38, 0, 1, x, top);
    for (let a = 2; a < w - 2; a += pitch) {
      if (style === 3 || style === 4) {
        rect(a, 3, 2, h - 4, side === -1 ? glass : '#0009');
        if (rand() < 0.42) rect(a, 3, 1, h - 5, '#ffce8b61');
      } else {
        for (let b = 4; b < h - 3; b += 6) {
          const on = rand();
          rect(
            a,
            b,
            Math.min(w - a - 1, pitch * 0.56),
            3.25,
            side === -1 ? (on < 0.18 ? '#ab785e' : glass) : on < 0.29 ? '#ffb062' : '#08080cba',
          );
        }
      }
    }
    if (h > 95) {
      rect(0, h * 0.27, w, 2, '#0b0b0b77');
      rect(0, h * 0.28, w, 1, '#fffadc99');
    }
    c.restore();
  }
  path([x - w, top - d, x, top, x + w, top - d, x, top - 2 * d], roof);
  if (w > 12) {
    rect(x - w * 0.45, top - d - 4, w * 0.6, 5, '#343131');
    rect(x - w * 0.45, top - d - 5, w * 0.6, 1.5, paper);
  }
  if (h > 162) {
    path([x, top - d, x, top - d - 34], null, ink, 1.5);
    rect(x - 1.5, top - d - 36, 3, 3, orange);
  }
}
const notes = [7, 12, 16, 9, 14, 19, 21, 24, 16, 7, 14, 19, 12, 7, 9, 4];
const blocks = [];
for (let j = -5; j <= 5; j++) {
  for (let i = -5; i <= 5; i++) {
    const x = 380 + (i - j) * 34;
    const y = 473 + (i + j) * 13;
    if (((x - 380) / 266) ** 2 + ((y - 473) / 91) ** 2 > 1) continue;
    seed = 1123 + (i + 8) * 207 + (j + 8) * 3571;
    rand();
    const column = i - j + 7;
    const w = 13 + rand() * 18;
    const h = (notes[column] * 11 + 15) * (1 - Math.abs(y - 454) / 144) * (0.65 + 0.47 * rand());
    blocks.push({ x, y, w, h, style: Math.floor(rand() * 5), column, seed });
  }
}
blocks.sort((a, b) => a.y - b.y);
let base;
function drawCity(position = notes.length) {
  if (!base) {
    // Other scenes use the same canvas when rendering the collection thumbnails.
    c.clearRect(0, 0, 760, 680);
    sky();
    record();
    base = document.createElement('canvas');
    base.width = art.width;
    base.height = art.height;
    base.getContext('2d').drawImage(art, 0, 0);
  }
  c.clearRect(0, 0, 760, 680);
  c.drawImage(base, 0, 0, 760, 680);
  for (const block of blocks) {
    const amount = Math.min(1, Math.max(0, position - block.column));
    seed = block.seed;
    tower(block.x, block.y, block.w, 6 + (block.h - 6) * (1 - (1 - amount) ** 3), block.style);
  }
}
