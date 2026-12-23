'use strict';
/* Un vrai petit réseau de neurones (2 → 10 → 10 → 1), entraîné dans la page avec Adam. */
function labo(racine) {
  const cv = $('canvas', racine), ctx = cv.getContext('2d'), info = $('.mesures', racine);
  const calme = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const G = 44, tampon = document.createElement('canvas'); tampon.width = tampon.height = G;
  const tctx = tampon.getContext('2d'), image = tctx.createImageData(G, G);
  const A = [111, 208, 248], B = [247, 203, 88], T = [2, 10, 10, 1];
  let pts = [], poids, etape, classe = 1, tour = 0, actif = false, visible = true;
  const alea = () => Math.random() * 2 - 1;
  function neuf() {
    etape = 0;
    poids = T.slice(1).map((n, k) => { const e = T[k]; return {n, e, w: Float64Array.from({length: n * (e + 1)}, (_, i) => i % (e + 1) === e ? 0 : alea() * Math.sqrt(3 / e)), g: new Float64Array(n * (e + 1)), m: new Float64Array(n * (e + 1)), v: new Float64Array(n * (e + 1))}; });
  }
  function avant(x, garde) {
    let a = x; const tr = [x];
    poids.forEach((c, k) => {
      const s = new Array(c.n);
      for (let j = 0; j < c.n; j++) { let z = c.w[j * (c.e + 1) + c.e]; for (let i = 0; i < c.e; i++) z += c.w[j * (c.e + 1) + i] * a[i]; s[j] = k === 2 ? 1 / (1 + Math.exp(-z)) : Math.tanh(z); }
      a = s; tr.push(s);
    });
    return garde ? tr : a[0];
  }
  function apprendre() {
    if (!pts.length) return;
    for (const p of pts) {
      const tr = avant([p.x * 2, p.y * 2], true); let d = [tr[3][0] - p.c];
      for (let k = 2; k >= 0; k--) {
        const c = poids[k], e = tr[k], pd = new Array(c.e).fill(0);
        for (let j = 0; j < c.n; j++) { const b = j * (c.e + 1); for (let i = 0; i < c.e; i++) { c.g[b + i] += d[j] * e[i]; pd[i] += d[j] * c.w[b + i]; } c.g[b + c.e] += d[j]; }
        d = pd.map((v, i) => v * (1 - e[i] * e[i]));
      }
    }
    etape++;
    for (const c of poids) for (let i = 0; i < c.w.length; i++) {
      const g = c.g[i] / pts.length + 1e-4 * c.w[i]; c.g[i] = 0;
      c.m[i] = .9 * c.m[i] + .1 * g; c.v[i] = .999 * c.v[i] + .001 * g * g;
      c.w[i] -= .02 * (c.m[i] / (1 - .9 ** etape)) / (Math.sqrt(c.v[i] / (1 - .999 ** etape)) + 1e-8);
    }
  }
  function dessiner() {
    const l = cv.clientWidth, h = cv.clientHeight, r = Math.min(2, devicePixelRatio || 1);
    if (!l) return;
    if (cv.width !== Math.round(l * r)) { cv.width = Math.round(l * r); cv.height = Math.round(h * r); }
    for (let y = 0; y < G; y++) for (let x = 0; x < G; x++) {
      const p = avant([(x / (G - 1) * 2 - 1) * 2, (y / (G - 1) * 2 - 1) * 2]), f = Math.abs(p - .5) * 2, c = p > .5 ? B : A, o = (y * G + x) * 4;
      for (let k = 0; k < 3; k++) image.data[o + k] = [13, 17, 54][k] + (c[k] - [13, 17, 54][k]) * f * .42;
      image.data[o + 3] = 255;
    }
    tctx.putImageData(image, 0, 0);
    ctx.setTransform(r, 0, 0, r, 0, 0); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(tampon, 0, 0, l, h);
    for (const p of pts) { ctx.beginPath(); ctx.arc((p.x + 1) / 2 * l, (p.y + 1) / 2 * h, 5.5, 0, 7); ctx.fillStyle = `rgb(${p.c ? B : A})`; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = '#0d1136'; ctx.stroke(); }
    const bons = pts.filter(p => (avant([p.x * 2, p.y * 2]) > .5) === !!p.c).length;
    info.innerHTML = `<div><span>Points bien classés</span><b>${bons}<i>/${pts.length}</i></b></div><div><span>Étapes d'entraînement</span><b>${nombre(etape)}</b></div>`;
  }
  const FORMES = {
    cercle: () => Array.from({length: 70}, (_, i) => { const c = i % 2, a = Math.random() * 6.283, r = c ? Math.random() * .36 : .6 + Math.random() * .22; return {x: Math.cos(a) * r, y: Math.sin(a) * r, c}; }),
    lunes: () => Array.from({length: 70}, (_, i) => { const c = i % 2, a = Math.random() * 3.1416; return {x: (c ? .28 + Math.cos(a) * .5 : -.28 + Math.cos(a) * .5) + alea() * .06, y: (c ? -.18 + Math.sin(a) * .6 : .18 - Math.sin(a) * .6) + alea() * .06, c}; }),
    spirale: () => Array.from({length: 90}, (_, i) => { const c = i % 2, t = .12 + (i / 90) * .78, a = t * 7.2 + c * 3.1416; return {x: Math.cos(a) * t + alea() * .025, y: Math.sin(a) * t + alea() * .025, c}; }),
    vide: () => []};
  function boucle() {
    if (!actif || !visible || document.hidden) { tour = 0; return; }
    for (let i = 0; i < 7; i++) apprendre();
    dessiner();
    if (etape >= 2600 || !pts.length) { actif = false; tour = 0; return; }
    tour = requestAnimationFrame(boucle);
  }
  function lancer() {
    actif = true;
    if (calme) { for (let i = 0; i < 900; i++) apprendre(); actif = false; dessiner(); } else if (!tour) tour = requestAnimationFrame(boucle);
  }
  function forme(nom) { pts = FORMES[nom](); neuf(); for (let i = 0; i < 160; i++) apprendre(); $$('[data-forme]', racine).forEach(b => b.setAttribute('aria-pressed', b.dataset.forme === nom)); dessiner(); lancer(); }
  cv.addEventListener('click', e => {
    const r = cv.getBoundingClientRect();
    pts.push({x: (e.clientX - r.left) / r.width * 2 - 1, y: (e.clientY - r.top) / r.height * 2 - 1, c: classe});
    if (etape > 1800) etape = 1200;
    dessiner(); lancer();
  });
  $$('[data-forme]', racine).forEach(b => b.onclick = () => forme(b.dataset.forme));
  $$('[data-classe]', racine).forEach(b => b.onclick = () => { classe = +b.dataset.classe; $$('[data-classe]', racine).forEach(x => x.setAttribute('aria-pressed', x === b)); });
  const vue = new IntersectionObserver(e => { visible = e[0].isIntersecting; if (visible && actif && !tour) tour = requestAnimationFrame(boucle); }); vue.observe(cv);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && actif && !tour) tour = requestAnimationFrame(boucle); });
  const taille = new ResizeObserver(dessiner);
  forme('lunes'); taille.observe(cv);
}
