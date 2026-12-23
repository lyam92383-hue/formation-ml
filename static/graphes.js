'use strict';
/* Graphiques du tableau de bord. Chaque valeur est aussi dans le tableau de données. */
const jourISO = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const decale = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const jourCourt = d => d.toLocaleDateString('fr-FR', {day: 'numeric', month: 'short'});
const observateur = new ResizeObserver(l => l.forEach(x => x.target.tracer?.()));

function plafond(m) {
  if (m <= 0) return 1;
  const p = 10 ** Math.floor(Math.log10(m));
  return [1, 2, 4, 5, 8, 10].map(k => k * p).find(k => k >= m);
}
function infobulle(html, x, y) {
  const b = $('#bulle');
  if (html === null) { b.classList.remove('on'); return; }
  b.innerHTML = html; b.classList.add('on');
  const l = b.offsetWidth, h = b.offsetHeight;
  b.style.left = Math.max(8, Math.min(innerWidth - l - 8, x - l / 2)) + 'px';
  b.style.top = (y - h - 14 < 8 ? y + 18 : y - h - 14) + 'px';
}
/* Courbe : période en cours contre période précédente, réticule et flèches du clavier */
function courbe(el, {points, format, noms}) {
  el.tabIndex = 0; el.setAttribute('role', 'img');
  let choisi = -1;
  el.tracer = () => {
    const l = el.clientWidth, h = el.clientHeight; if (!l) return;
    const max = plafond(Math.max(0, ...points.map(p => Math.max(p.v, p.avant)))), g = 58, d = 14, ht = 12, b = 30;
    const X = i => g + (points.length < 2 ? 0 : i / (points.length - 1) * (l - g - d)), Y = v => ht + (1 - v / max) * (h - ht - b);
    const trait = k => points.map((p, i) => (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(p[k]).toFixed(1)).join('');
    const nb = Math.max(2, Math.min(points.length, Math.floor((l - g) / 84))), pas = (points.length - 1) / (nb - 1);
    const reperes = [...new Set(Array.from({length: nb}, (_, i) => Math.round(i * pas)))];
    const p = points[choisi];
    el.innerHTML = `<svg width="${l}" height="${h}" aria-hidden="true"><defs><linearGradient id="aire" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#3b3a86" stop-opacity=".16"/><stop offset="1" stop-color="#3b3a86" stop-opacity="0"/></linearGradient></defs>
      ${[0, .25, .5, .75, 1].map(k => `<path d="M${g} ${Y(max * k)}H${l - d}" stroke="#e3e7f4"/><text x="${g - 10}" y="${Y(max * k) + 4}" text-anchor="end">${format(max * k)}</text>`).join('')}
      <path d="${trait('v')}L${X(points.length - 1)} ${Y(0)}L${X(0)} ${Y(0)}Z" fill="url(#aire)"/>
      <path d="${trait('avant')}" fill="none" stroke="#a78be8" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><path d="${trait('v')}" fill="none" stroke="#3b3a86" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
      ${reperes.map(i => `<text x="${X(i)}" y="${h - 6}" text-anchor="${i === points.length - 1 ? 'end' : i ? 'middle' : 'start'}">${esc(points[i].nom)}</text>`).join('')}
      ${p ? `<path d="M${X(choisi)} ${ht}V${Y(0)}" stroke="#8a92b8"/><circle cx="${X(choisi)}" cy="${Y(p.avant)}" r="4.500" fill="#fff" stroke="#a78be8" stroke-width="2"/><circle cx="${X(choisi)}" cy="${Y(p.v)}" r="5.500" fill="#fff" stroke="#3b3a86" stroke-width="2.500"/>` : ''}</svg>`;
    if (p) { const r = el.getBoundingClientRect(); infobulle(`<b>${format(p.v)}</b> ${esc(p.long)}<br><i>${format(p.avant)}</i> ${esc(noms[1])}`, r.left + X(choisi), r.top + Y(Math.max(p.v, p.avant))); }
  };
  const viser = i => { if (i !== choisi) { choisi = i; el.tracer(); if (i < 0) infobulle(null); } };
  el.onpointermove = e => { const r = el.getBoundingClientRect(); viser(Math.max(0, Math.min(points.length - 1, Math.round((e.clientX - r.left - 58) / (r.width - 72) * (points.length - 1))))); };
  el.onpointerleave = el.onblur = () => viser(-1);
  el.onkeydown = e => { const s = {ArrowLeft: -1, ArrowRight: 1}[e.key]; if (s) { e.preventDefault(); viser(Math.max(0, Math.min(points.length - 1, (choisi < 0 ? points.length : choisi) + s))); } };
  observateur.observe(el); el.tracer();
}
/* Barres horizontales étiquetées */
function barres(rangs, format, vide) {
  const m = Math.max(1, ...rangs.map(r => r.v));
  return rangs.length ? `<ul class="barres">${rangs.map(r => `<li><span>${esc(r.nom)}</span><b>${format(r.v)}</b><i><em style="width:${r.v / m * 100}%"></em></i>${r.detail ? `<small>${esc(r.detail)}</small>` : ''}</li>`).join('')}</ul>` : `<p class="vide">${esc(vide)}</p>`;
}
/* Jauge en pétales */
function petales(part) {
  const n = 34, plein = Math.round(Math.min(1, part) * n);
  return `<svg viewBox="0 0 300 250" aria-hidden="true">${Array.from({length: n}, (_, i) => { const a = (-220 + i * 260 / (n - 1)) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return `<path d="M${(150 + c * 92).toFixed(1)} ${(145 + s * 92).toFixed(1)}L${(150 + c * 134).toFixed(1)} ${(145 + s * 134).toFixed(1)}" stroke="${i < plein ? '#3d5af3' : '#dde3fa'}"/>`; }).join('')}</svg>`;
}
function etincelle(v, classe = '') {
  const m = Math.max(1, ...v);
  return `<svg class="mini ${classe}" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><path d="${v.map((x, i) => (i ? 'L' : 'M') + (i / Math.max(1, v.length - 1) * 100).toFixed(1) + ' ' + (37 - x / m * 34).toFixed(1)).join('')}"/></svg>`;
}
