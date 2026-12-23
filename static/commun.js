'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const nombre = n => new Intl.NumberFormat('fr-FR').format(n);
const pluriel = (n, un, des) => nombre(n) + ' ' + (n > 1 ? des || un + 's' : un);
const duree = m => m < 60 ? m + ' min' : Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + String(m % 60).padStart(2, '0') : '');
const TRACES = {
  labo: 'M9.500 3.500h5M10.500 3.500v6L5 18.500a1.500 1.500 0 0 0 1.300 2.200h11.400a1.500 1.500 0 0 0 1.300-2.200L13.500 9.500v-6M8 14.500h8',
  mots: 'M5 4.500h11a2 2 0 0 1 2 2v13H7a2 2 0 0 1-2-2zM5 17.500a2 2 0 0 1 2-2h11M9 8.500h5',
  video: 'M4 6.500h11a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1zM16 10.500l5-3v9l-5-3',
  temps: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7.500V12l3 2',
  serie: 'M12 3c1 3.500 5.500 5.500 5.500 10.500a5.500 5.500 0 0 1-11 0c0-2 1-3.500 2-4.500.5 1.500 1.500 2 2 2C10.500 8 10.500 5 12 3z',
  accueil: 'M3.5 11.2 12 4l8.5 7.2M6 9.5V19a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V9.5M10 20v-5.5h4V20',
  ventes: 'M5 8h14l-1 11.5a1.500 1.500 0 0 1-1.500 1.500h-9A1.500 1.500 0 0 1 6 19.500zM8.500 10.500V7a3.500 3.500 0 0 1 7 0v3.500',
  eleves: 'M12 4.500 2 9.500l10 5 10-5zM6 11.500v5c0 1.500 3 3 6 3s6-1.500 6-3v-5M21.500 9.800v5.500',
  prospects: 'M9 11.500a3.700 3.700 0 1 0 0-7.400 3.700 3.700 0 0 0 0 7.400zM2.500 20c0-3.300 2.900-5.500 6.500-5.500s6.500 2.200 6.500 5.500M16 4.600a3.700 3.700 0 0 1 0 6.600M18 15c2.100.8 3.500 2.600 3.500 5',
  programme: 'M8 4.500h11a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H8zM8 4.500H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h2M11.500 9H16M11.500 12.500H16',
  offres: 'M12.500 3.500H19a1.500 1.500 0 0 1 1.500 1.500v6.500L12 20a1.800 1.800 0 0 1-2.500 0L4 14.500A1.800 1.800 0 0 1 4 12zM16 8h.01',
  liens: 'M10 14a4 4 0 0 0 6 .4l3-3a4 4 0 0 0-5.700-5.700L12 7M14 10a4 4 0 0 0-6-.4l-3 3a4 4 0 0 0 5.700 5.700L12 17',
  page: 'M4 5.500h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1zM3 9.500h18M7 13.500h5M7 16h3',
  reglages: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 9.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5zM9 19.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z',
  lecture: 'M8 5.200v13.600a1 1 0 0 0 1.500.9l11-6.800a1 1 0 0 0 0-1.800l-11-6.800a1 1 0 0 0-1.500.9z',
  exo: 'M4 20l1-4.500L16 4.500a2.100 2.100 0 0 1 3 0l.5.5a2.100 2.100 0 0 1 0 3L8.500 19z',
  loupe: 'M10.500 17a6.500 6.500 0 1 0 0-13 6.500 6.500 0 0 0 0 13zM15.500 15.500l5 5', suite: 'm9 5 7 7-7 7', haut: 'm6 14.500 6-6 6 6', bas: 'm6 9.500 6 6 6-6',
  ok: 'm5 12.500 4.700 4.700L19 7.500', non: 'M6.500 6.500l11 11M17.500 6.500l-11 11', plus: 'M12 5v14M5 12h14', euro: 'M18 6.500A7.500 7.500 0 1 0 18 17.500M3.500 10.500H13M3.500 13.500H12',
  hausse: 'm3.500 16.500 5.500-5.500 4 4 7.500-7.500M15.500 7.500h5v5', copie: 'M12 8.500h5a3.500 3.500 0 0 1 3.500 3.500v5a3.500 3.500 0 0 1-3.500 3.500h-5A3.500 3.500 0 0 1 8.500 17v-5A3.500 3.500 0 0 1 12 8.500zM15.500 5.500a2.500 2.500 0 0 0-2.500-2H7A3.500 3.500 0 0 0 3.500 7v6a2.500 2.500 0 0 0 2 2.500',
  crayon: 'M4 20l1-4.500L16 4.500a2.100 2.100 0 0 1 3 0l.5.5a2.100 2.100 0 0 1 0 3L8.500 19z', sortie: 'M9 6h9v9M18 6 6.500 17.500', poubelle: 'M4.500 7h15M9.500 7V4.500h5V7M6.500 7l.8 12a1.500 1.500 0 0 0 1.500 1.500h6.400a1.500 1.500 0 0 0 1.500-1.500l.8-12',
  carte: 'M4 5.500h16a1.500 1.500 0 0 1 1.500 1.500v10a1.500 1.500 0 0 1-1.500 1.500H4A1.500 1.500 0 0 1 2.500 17V7A1.500 1.500 0 0 1 4 5.500zM2.500 10h19', email: 'M4 5.500h16a1.500 1.500 0 0 1 1.500 1.500v10a1.500 1.500 0 0 1-1.500 1.500H4A1.500 1.500 0 0 1 2.500 17V7A1.500 1.500 0 0 1 4 5.500zM3 7l9 6.500L21 7',
  globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18', quitter: 'M14 4H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h7M10 12h11M17.500 8.500 21 12l-3.500 3.500', oeil: 'M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12zM12 14.800a2.800 2.800 0 1 0 0-5.600 2.800 2.800 0 0 0 0 5.600z'};
const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${TRACES[n] || ''}"/></svg>`;
const titre = t => esc(t).replace(/\*([^*]+)\*/g, '<em>$1</em>');

/* Texte des leçons : titres, listes, gras, italique, code, images, blocs. Un bloc ```text est le résultat du code qui précède. */
const espaces = s => s.replace(/ (?=[;:!?»€%])/g, '\u00a0').replace(/« /g, '«\u00a0').replace(/(\d) (?=\d{3}\b|m²|min\b|h\b)/g, '$1\u00a0');
const ligne = s => s.split(/(`[^`]+`)/).map(p => p[0] === '`' && p.length > 2 ? `<code>${esc(p.slice(1, -1))}</code>` : esc(espaces(p)).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/\*([^*\s][^*]*)\*/g, '<i>$1</i>')).join('')
  .replace(/\*\*(<code>.*?<\/code>[^*]*)\*\*/g, '<b>$1</b>').replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
function texte(t) {
  return t.split(/\n{2,}/).map(p => p.trim()).filter(Boolean).map(p => {
    if (p.startsWith('## ')) return `<h2>${ligne(p.slice(3))}</h2>`;
    const im = p.match(/^!\[([^\]]*)\]\(\.\.\/(figures\/[\w-]+\.png)\)$/);
    if (im) return `<img src="cours/${im[2]}" alt="${esc(im[1])}" loading="lazy">`;
    const l = p.split('\n');
    return l.every(x => x.startsWith('- ')) ? `<ul>${l.map(x => `<li>${ligne(x.slice(2))}</li>`).join('')}</ul>` : `<p>${l.map(ligne).join('<br>')}</p>`;
  }).join('');
}
function prose(t) {
  let h = '', fin = 0; t = String(t || '');
  for (const m of t.matchAll(/^```(.*)\n([\s\S]*?)^```$/gm)) {
    h += texte(t.slice(fin, m.index)); fin = m.index + m[0].length;
    const code = esc(m[2].replace(/\n$/, ''));
    if (m[1] === 'python') h += `<div class="bloc"><div class="bh"><span>Python</span><button class="exec" data-exec>${ic('lecture')}Exécuter</button></div><pre class="edit" contenteditable="plaintext-only" spellcheck="false" autocapitalize="off" role="textbox" aria-multiline="true" aria-label="Code Python, modifiable" tabindex="0">${code}</pre><div class="sortie" hidden aria-live="polite"></div></div>`;
    else if (m[1] === 'text') h = h.replace(/<div class="sortie" hidden aria-live="polite"><\/div><\/div>$/, () => `<div class="sortie" aria-live="polite"><small>Résultat</small><pre tabindex="0">${code}</pre></div></div>`);
    else h += `<div class="bloc"><div class="bh"><span>${m[1] === 'bash' ? 'Terminal' : 'Python, à lancer sur ton ordinateur'}</span></div><pre tabindex="0">${code}</pre></div>`;
  }
  return h + texte(t.slice(fin));
}

/* Lecteur vidéo : YouTube et Vimeo, sans traceur avant la lecture */
function lecteur(u) {
  let m = String(u || '').match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/);
  if (m) return 'https://www.youtube-nocookie.com/embed/' + m[1];
  m = String(u || '').match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/(\w+))?/);
  return m ? 'https://player.vimeo.com/video/' + m[1] + (m[2] ? '?h=' + m[2] : '') : '';
}
const cadre = (src, nom) => `<div class="video"><iframe src="${src}" title="${esc(nom)}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe></div>`;
const cleVideo = u => (lecteur(u).match(/\/([\w-]+)(?:\?.*)?$/) || [])[1] || '';

