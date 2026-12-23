'use strict';
const NOM = 'Machine learning en pratique', vue = $('#vue'), CLE = 'formation-ml';
const LECONS = COURS.modules.flatMap((m, i) => m.lecons.map(l => ({...l, module: i}))), PAR_ID = Object.fromEntries(LECONS.map(l => [l.id, l]));
const EXOS = LECONS.flatMap(l => l.exercices.map((x, i) => ({...x, i, lecon: l, cle: l.id + '/' + (i + 1)})));
const SECTIONS = [['', 'accueil', 'Accueil'], ['programme', 'programme', 'Programme'], ['exercices', 'exo', 'Exercices'], ['videos', 'video', 'Vidéos'], ['labo', 'labo', 'Labo'], ['glossaire', 'mots', 'Glossaire']];
const GENRES = {qcm: 'Question à choix', nombre: 'Calcul', code: 'Code'};

/* Progression, gardée dans ce navigateur seulement : {faits: {lecon: date}, exos: {lecon/numero: date}} */
const propre = p => ({faits: Object.fromEntries(Object.entries(p?.faits || {}).filter(([k, d]) => PAR_ID[k] && /^\d{4}-\d\d-\d\d$/.test(d))), exos: Object.fromEntries(Object.entries(p?.exos || {}).filter(([k, d]) => EXOS.some(x => x.cle === k) && /^\d{4}-\d\d-\d\d$/.test(d)))});
let P;
try { P = propre(JSON.parse(localStorage.getItem(CLE))); } catch { P = propre(null); }
const garder = () => { try { localStorage.setItem(CLE, JSON.stringify(P)); } catch { avis('Ce navigateur refuse de garder ta progression.'); } };
const jour = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const somme = (l, f) => l.reduce((s, x) => s + f(x), 0), fait = l => !!P.faits[l.id];
function avis(t) { const a = $('#avis'); a.textContent = t; a.classList.add('on'); clearTimeout(avis.t); avis.t = setTimeout(() => a.classList.remove('on'), 3200); }
function serie() {
  const actifs = new Set([...Object.values(P.faits), ...Object.values(P.exos)]), d = new Date(); let n = 0;
  if (!actifs.has(jour(d))) d.setDate(d.getDate() - 1);
  while (actifs.has(jour(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
/* La première leçon à faire après la dernière terminée, sinon la première oubliée. */
const suivante = () => { const d = LECONS.filter(fait).sort((a, b) => P.faits[a.id] < P.faits[b.id] ? -1 : P.faits[a.id] > P.faits[b.id] ? 1 : 0).pop(); return LECONS.slice(d ? LECONS.indexOf(d) + 1 : 0).find(l => !fait(l)) || LECONS.find(l => !fait(l)); };
const rond = ok => `<span class="rond ${ok ? 'fait' : ''}">${ok ? ic('ok') : ''}</span>`;
const barre = (n, t) => `<span class="pc" role="img" aria-label="${n} sur ${t}"><i style="width:${n / t * 100}%"></i></span>`;
const tete = (h, p, bs = '') => `<div class="tete"><div><h1>${titre(h)}</h1>${p ? `<p>${p}</p>` : ''}</div>${bs ? `<div class="bs">${bs}</div>` : ''}</div>`;
const htmlLabo = `<div class="nuit labo" id="labo"><div class="cap"><h2>Entraîne un modèle, ici</h2><div class="quatre" role="group" aria-label="Couleur du point à poser"><button data-classe="0" aria-pressed="false"><i style="background:#6fd0f8"></i>Bleu</button><button data-classe="1" aria-pressed="true"><i style="background:#f7cb58"></i>Jaune</button></div></div>
  <canvas aria-label="Zone d'entraînement : clique pour poser un point, le réseau de neurones recalcule sa frontière."></canvas>
  <div class="formes" role="group" aria-label="Jeu de données"><button data-forme="lunes">Lunes</button><button data-forme="cercle">Cercle</button><button data-forme="spirale">Spirale</button><button data-forme="vide">Vide</button></div><div class="mesures"></div>
  <small>Clique dans le cadre pour poser des points. Un réseau de neurones de 151 réglages cherche en direct la frontière entre les deux couleurs.</small></div>`;
const cartesModules = () => `<div class="mods">${COURS.modules.map((m, i) => { const n = m.lecons.filter(fait).length, t = m.lecons.length; return `<a class="w modc" href="#/programme/${i + 1}"><div class="cap"><span class="a ${n === t ? 'vert' : ''}">${n === t ? ic('ok') : i + 1}</span><small>${n} sur ${t}</small></div><h3>${esc(m.titre)}</h3><p>${esc(m.resume)}</p>${barre(n, t)}</a>`; }).join('')}</div>`;

function brancherImport() {
  $('#importer').onclick = () => $('#fichier').click();
  $('#fichier').onchange = async e => {
    try { const p = JSON.parse(await e.target.files[0].text()); if (!p || !p.faits || !p.exos) throw 0; const n = propre(p); P = {faits: {...n.faits, ...P.faits}, exos: {...n.exos, ...P.exos}}; garder(); accueil(); avis('Progression ajoutée'); }
    catch { avis('Ce fichier n\'est pas une progression exportée d\'ici.'); }
  };
}
function accueil() {
  const nf = Object.keys(P.faits).length, nx = Object.keys(P.exos).length, s = suivante() || LECONS[LECONS.length - 1];
  const pied = `<p class="pied">Formation gratuite, sans compte ni publicité. Ta progression reste dans ce navigateur. Python et les vidéos viennent de services extérieurs (jsDelivr, YouTube), contactés seulement quand tu les lances.</p>`;
  if (!nf && !nx) {
    vue.innerHTML = `<section class="heros"><div class="dire"><h1>${titre('Apprends le machine learning en entraînant de *vrais modèles*')}</h1><p>Tu pars d'une droite tracée à la main et tu arrives à un modèle que d'autres peuvent interroger. Tout est gratuit, en français, avec du code Python à exécuter dans la page.</p>
      <div class="bs"><a class="b p" href="#/lecon/${s.id}">Commencer la première leçon</a><a class="b" href="#/programme">Voir le programme</a></div>
      <p class="faits">${LECONS.length} leçons, ${EXOS.length} exercices corrigés, ${somme(LECONS, l => l.videos.length)} vidéos</p><p class="deja">Déjà commencé sur un autre appareil ? <button id="importer">Importe ta progression</button><input type="file" id="fichier" accept="application/json" hidden></p></div>${htmlLabo}</section>
      <div class="sect"><h2>Les ${COURS.modules.length} modules</h2></div>${cartesModules()}
      <p class="pied">Il te suffit de savoir écrire une boucle et une fonction en Python. Les maths sont introduites au moment où elles servent.</p>${pied}`;
    brancherImport(); return labo($('#labo'));
  }
  const total = LECONS.length + EXOS.length, part = (nf + nx) / total, minutes = somme(LECONS.filter(fait), l => l.minutes), sr = serie(), fini = nf === LECONS.length;
  const par = {}; [...Object.values(P.faits), ...Object.values(P.exos)].forEach(d => { par[d] = (par[d] || 0) + 1; });
  const debut = new Date(); debut.setHours(12, 0, 0, 0); debut.setDate(debut.getDate() - (debut.getDay() + 6) % 7 - 77);
  const cases = Array.from({length: 84}, (_, i) => { const d = new Date(debut); d.setDate(d.getDate() + i); const k = jour(d), n = par[k] || 0; return `<i class="${k > jour() ? 'futur' : 'n' + (n > 5 ? 3 : n > 2 ? 2 : n ? 1 : 0)}" title="${d.toLocaleDateString('fr-FR', {day: 'numeric', month: 'long'})} : ${pluriel(n, 'étape')}"></i>`; }).join('');
  const recent = Object.entries(par).filter(([d]) => d >= jour(debut));
  const sta = (c, i, nom, v, d) => `<div class="w sta ${c}"><div class="hh"><span class="rd">${ic(i)}</span>${nom}</div><b>${v}</b><small>${d}</small></div>`;
  vue.innerHTML = `<div class="acc"><span>${par[jour()] ? pluriel(par[jour()], 'étape') + ' aujourd\'hui' : 'Rien encore aujourd\'hui'}</span>${new Date().toLocaleDateString('fr-FR', {weekday: 'long', day: 'numeric', month: 'long'})}</div>${tete('Bon retour, *voici ta progression*', '', `<a class="b p" href="#/lecon/${s.id}">${fini ? 'Relire la dernière leçon' : 'Reprendre'}</a>`)}
    <div class="sts">${sta('un', 'eleves', 'Leçons terminées', nf, `sur ${LECONS.length}`)}${sta('ve', 'ok', 'Exercices réussis', nx, `sur ${EXOS.length}`)}${sta('li', 'temps', 'Temps de cours', duree(minutes), `sur environ ${duree(somme(LECONS, l => l.minutes))}`)}${sta('am', 'serie', 'Jours d\'affilée', sr, sr ? 'Continue demain' : 'Une leçon relance la série')}</div>
    <div class="duoc"><section class="nuit reprise"><div class="dir"><i></i>${fini ? 'Terminé' : 'À suivre'}</div><h2>${fini ? 'Tu as terminé les 40 leçons' : esc(s.titre)}</h2><p>${fini ? 'Il te reste ton propre projet à montrer.' : `${esc(COURS.modules[s.module].titre)}, ${duree(s.minutes)}`}</p><div class="bs"><a class="b p" href="#/lecon/${s.id}">${fini ? 'Revoir le projet final' : 'Ouvrir la leçon'}</a><button class="b" id="hasard">Un exercice au hasard</button></div>
      <div class="tuiles"><div><span>Exercices de la leçon</span><b>${s.exercices.filter((_, i) => P.exos[s.id + '/' + (i + 1)]).length}/${s.exercices.length}</b></div><div><span>Module</span><b>${s.module + 1}/${COURS.modules.length}</b></div></div></section>
    <section class="w jau"><h2>Toute la formation</h2><div class="pet">${petales(part)}<div><b>${Math.round(part * 100)} %</b><small>leçons et exercices</small></div></div><small class="c">Reste ${pluriel(LECONS.length - nf, 'leçon')} et ${pluriel(EXOS.length - nx, 'exercice')}</small></section></div>
    <div class="sect"><h2>Tes modules</h2><a href="#/programme">Programme${ic('suite')}</a></div>${cartesModules()}
    <div class="sect"><h2>Ton rythme</h2></div><div class="deuxc"><section class="w"><h2>12 dernières semaines</h2><div class="cal" role="img" aria-label="${pluriel(recent.length, 'jour')} de travail et ${pluriel(somme(recent, x => x[1]), 'étape')} en 12 semaines">${cases}</div><small class="c" style="text-align:left">${pluriel(recent.length, 'jour')} de travail. Une étape est une leçon terminée ou un exercice réussi.</small></section>
    <section class="w garde"><div><h2>Garder ta progression</h2><p>Elle est enregistrée dans ce navigateur. Exporte-la pour la retrouver sur un autre appareil, ou avant de vider ton historique.</p></div><div class="bs"><button class="b" id="exporter">Exporter</button><button class="b" id="importer">Importer</button><button class="b danger" id="effacer">Tout effacer</button><input type="file" id="fichier" accept="application/json" hidden></div></section></div>${pied}`;
  $('#hasard').onclick = auHasard;
  $('#exporter').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(P, null, 1)], {type: 'application/json'})); a.download = `progression-${jour()}.json`; a.click(); URL.revokeObjectURL(a.href); };
  brancherImport();
  $('#effacer').onclick = () => {
    const d = $('#fiche'); d.className = '';
    d.innerHTML = `<div class="fx"><h2>Effacer toute ta progression ?</h2><p>${pluriel(nf, 'leçon terminée', 'leçons terminées')} et ${pluriel(nx, 'exercice réussi', 'exercices réussis')} seront oubliés. Tu ne pourras pas revenir en arrière.</p><div class="fb"><button class="b" id="f-non">Annuler</button><button class="b danger" id="f-ok">Tout effacer</button></div></div>`;
    d.showModal(); $('#f-non').onclick = () => d.close(); $('#f-ok').onclick = () => { P = propre(null); garder(); d.close(); accueil(); avis('Progression effacée'); };
  };
}
function auHasard() { const l = EXOS.filter(x => !P.exos[x.cle]), t = l.length ? l : EXOS, x = t[Math.floor(Math.random() * t.length)]; location.hash = `#/lecon/${x.lecon.id}/${x.i + 1}`; }

function programme(n) {
  const ouvert = n ? +n - 1 : (suivante() || LECONS[0]).module;
  vue.innerHTML = tete('Le *programme*', `${COURS.modules.length} modules, à suivre dans l'ordre. Compte environ ${duree(somme(LECONS, l => l.minutes))} de lecture et de pratique, hors projets personnels.`) + `<div class="pilem">${COURS.modules.map((m, i) => `<details class="w module" id="m${i}" ${i === ouvert ? 'open' : ''}><summary><span class="a ${m.lecons.every(fait) ? 'vert' : ''}">${m.lecons.every(fait) ? ic('ok') : i + 1}</span><div><h3>${esc(m.titre)}</h3><small>${esc(m.resume)}</small></div>${ic('bas')}</summary><div>${m.lecons.map(l => `<a class="lx" href="#/lecon/${l.id}">${rond(fait(l))}<div><b>${esc(espaces(l.titre))}</b><small>${duree(l.minutes)}, ${pluriel(l.exercices.length, 'exercice')}${l.videos.length ? ', ' + pluriel(l.videos.length, 'vidéo') : ''}</small></div>${ic('suite')}</a>`).join('')}</div></details>`).join('')}</div>`;
  if (n) $('#m' + ouvert)?.scrollIntoView({block: 'start'});
}

function lecon(id, numero) {
  const l = PAR_ID[id]; if (!l) { location.replace('#/programme'); return; }
  const rang = LECONS.indexOf(l), av = LECONS[rang - 1], ap = LECONS[rang + 1];
  vue.innerHTML = `<div class="cours"><aside class="w"></aside><article><p class="ou">Module ${l.module + 1}, ${esc(COURS.modules[l.module].titre)}, ${duree(l.minutes)}</p><h1>${esc(espaces(l.titre))}</h1><div class="w prose lec">${prose(l.texte)}</div>
    ${l.videos.length ? `<section class="plus"><h2>${titre('Pour aller plus loin en *vidéo*')}</h2><p>En français, et gratuites chez leurs auteurs.</p><div class="vids">${l.videos.map(carteVideo).join('')}</div></section>` : ''}
    <section class="plus" id="exos"><h2>${titre('Tes *exercices*')}</h2>${l.exercices.map((x, i) => exercice(x, i, l)).join('')}</section>
    <div class="w suite"><div><h2>${fait(l) ? 'Leçon terminée' : 'Tu as compris cette leçon ?'}</h2></div><button class="b ${fait(l) ? '' : 'p'}" id="finir">${fait(l) ? 'Marquer à revoir' : 'Marquer comme terminée'}</button></div>
    <div class="bas">${av ? `<a class="b" href="#/lecon/${av.id}">Leçon précédente</a>` : '<span></span>'}${ap ? `<a class="b" href="#/lecon/${ap.id}">Leçon suivante${ic('suite')}</a>` : ''}</div></article></div>`;
  const cote = () => { const m = COURS.modules[l.module], n = m.lecons.filter(fait).length; $('aside', vue).innerHTML = `<h2>${esc(m.titre)}</h2><small>${n} sur ${m.lecons.length} terminées</small>${barre(n, m.lecons.length)}${m.lecons.map(x => `<a href="#/lecon/${x.id}" ${x === m.lecons.find(y => y.id === id) ? 'aria-current="page"' : ''}><i class="${fait(x) ? 'fait' : ''}">${fait(x) ? ic('ok') : ''}</i><span>${esc(espaces(x.titre))}</span></a>`).join('')}<a href="#/programme"><span>Tout le programme</span>${ic('suite')}</a>`; };
  cote(); videosCliquables(vue, l.videos);
  const lancer = atelier(l.id, $('.lec', vue)); corriger(l, lancer);
  const finir = $('#finir');
  finir.onclick = () => {
    if (fait(l)) delete P.faits[l.id]; else P.faits[l.id] = jour();
    garder(); cote(); const ok = fait(l); finir.className = 'b ' + (ok ? '' : 'p'); finir.textContent = ok ? 'Marquer à revoir' : 'Marquer comme terminée'; $('.suite h2', vue).textContent = ok ? 'Leçon terminée' : 'Tu as compris cette leçon ?';
    if (ok) avis(ap ? 'Leçon terminée, la suivante t\'attend' : 'Bravo, c\'était la dernière leçon');
  };
  if (numero) $(`#exo-${+numero}`)?.scrollIntoView({block: 'start'});
}
const exercice = (x, i, l) => `<div class="w exo" id="exo-${i + 1}" data-x="${i}"><div class="xh"><h3>Exercice ${i + 1}</h3><span></span></div><div class="prose">${prose(x.enonce)}</div>
  ${x.genre === 'qcm' ? `<div class="choix" role="radiogroup" aria-label="Réponses">${x.choix.map((c, j) => `<label><input type="radio" name="x${i}" value="${j}"><span>${esc(espaces(c))}</span></label>`).join('')}</div>` : x.genre === 'nombre' ? `<label class="hors" for="x${i}">Ta réponse</label><input class="ctl num" id="x${i}" inputmode="decimal" autocomplete="off" placeholder="Ta réponse">` : `<label class="hors" for="x${i}">Ton code</label><textarea class="ctl mono" id="x${i}" rows="6" spellcheck="false" autocapitalize="off" placeholder="Écris ton code ici"></textarea><div class="sortie essai" hidden aria-live="polite"></div>`}
  <div class="xb">${x.genre === 'code' ? (/```python\n/.test(x.corrige) ? `<button class="b p" data-lancer>${ic('lecture')}Exécuter</button>` : '') : '<button class="b p" data-verifier>Vérifier</button>'}<button class="b" data-corrige>Voir le corrigé</button>${x.genre === 'code' ? '<button class="b p" data-reussi hidden>J\'ai réussi</button>' : ''}</div><p class="retour" role="status"></p><div class="corrige prose" hidden></div></div>`;
function corriger(l, lancer) {
  $$('.exo', vue).forEach(z => {
    const i = +z.dataset.x, x = l.exercices[i], cle = l.id + '/' + (i + 1), retour = $('.retour', z);
    const etat = () => { const s = $('.xh span', z); s.className = P.exos[cle] ? 'j v' : ''; s.textContent = P.exos[cle] ? 'Réussi' : ''; };
    const gagner = () => { if (!P.exos[cle]) { P.exos[cle] = jour(); garder(); } etat(); };
    const r = $('[data-reussi]', z), v = $('[data-verifier]', z), e = $('[data-lancer]', z);
    const montrer = () => { const c = $('.corrige', z); c.innerHTML = prose(x.corrige); $$('[data-exec]', c).forEach(b => b.remove()); $$('.edit', c).forEach(p => { p.removeAttribute('contenteditable'); p.removeAttribute('role'); }); c.hidden = false; $('[data-corrige]', z).hidden = true; if (r) r.hidden = !!P.exos[cle]; };
    etat(); $('[data-corrige]', z).onclick = montrer;
    if (r) r.onclick = () => { r.hidden = true; gagner(); };
    if (e) {
      const t = $('textarea', z);
      e.onclick = () => { if (!t.value.trim()) { retour.textContent = 'Écris d\'abord un peu de code.'; return; } retour.textContent = ''; lancer(e, $('.essai', z), t.value); };
    }
    const verifier = () => {
      let bon;
      if (x.genre === 'qcm') { const c = $('input:checked', z); if (!c) { retour.className = 'retour'; retour.textContent = 'Choisis une réponse.'; return; } bon = +c.value === x.reponse; }
      else { const t = $('.num', z).value.replace(/[\s\u202f\u00a0€%]/g, '').replace(',', '.'); if (!t || !Number.isFinite(+t)) { retour.className = 'retour'; retour.textContent = 'Écris un nombre, par exemple 12,5.'; return; } bon = Math.abs(+t - x.reponse) <= x.tolerance + 1e-9; }
      retour.className = 'retour ' + (bon ? 'bon' : 'non'); retour.textContent = bon ? 'Bonne réponse !' : 'Pas encore. Réessaie, ou regarde le corrigé.';
      if (bon) { montrer(); gagner(); }
    };
    if (v) { v.onclick = verifier; const n = $('.num', z); if (n) n.onkeydown = k => { if (k.key === 'Enter') verifier(); }; }
  });
}

function exercices() {
  const F = exercices.f ||= {module: '', etat: 'tous'};
  vue.innerHTML = tete('Tes *exercices*', 'Un exercice réussi est coché tout seul. Pour le code, compare avec le corrigé, puis indique toi-même si c\'est réussi.', '<button class="b p" id="hasard">Un exercice au hasard</button>') + `<div class="filtre"><select class="ctl" id="f-module" aria-label="Module"><option value="">Tous les modules</option>${COURS.modules.map((m, i) => `<option value="${i}">${i + 1}. ${esc(m.titre)}</option>`).join('')}</select><div class="seg" role="group" aria-label="État">${[['tous', 'Tous'], ['afaire', 'À faire'], ['reussis', 'Réussis']].map(([k, n]) => `<button data-e="${k}">${n}</button>`).join('')}</div><small id="compte" role="status"></small></div><div class="w lignes" id="liste"></div>`;
  const montrer = () => {
    const l = EXOS.filter(x => (F.module === '' || x.lecon.module === +F.module) && (F.etat === 'tous' || !!P.exos[x.cle] === (F.etat === 'reussis')));
    $$('[data-e]').forEach(b => b.setAttribute('aria-pressed', b.dataset.e === F.etat)); $('#compte').textContent = pluriel(l.length, 'exercice');
    $('#liste').innerHTML = l.map(x => `<a class="lx" href="#/lecon/${x.lecon.id}/${x.i + 1}">${rond(P.exos[x.cle])}<div><b>${esc(espaces(x.enonce.replace(/`/g, '')))}</b><small>${esc(espaces(x.lecon.titre))}</small></div><span class="j ${{qcm: '', nombre: 'o', code: 'l'}[x.genre]}">${GENRES[x.genre]}</span></a>`).join('') || `<p class="vide">${F.etat === 'reussis' ? 'Aucun exercice réussi ici pour le moment.' : 'Tout est réussi ici.'}</p>`;
  };
  $('#f-module').value = F.module; $('#f-module').onchange = e => { F.module = e.target.value; montrer(); }; $$('[data-e]').forEach(b => { b.onclick = () => { F.etat = b.dataset.e; montrer(); }; }); $('#hasard').onclick = auHasard; montrer();
}

const carteVideo = (v, i) => `<div class="case"><button class="vid nuit" data-v="${i}"><span class="lire">${ic('lecture')}</span>${v.lecon ? `<small>${esc(espaces(v.lecon))}</small>` : ''}<b>${esc(v.titre)}</b><small>${esc(v.auteur)}</small></button></div>`;
function videosCliquables(racine, liste) {
  $$('[data-v]', racine).forEach(b => { b.onclick = () => { const v = liste[b.dataset.v], c = b.parentElement; c.className = 'case ouvert'; c.innerHTML = cadre(lecteur(v.url) + '?autoplay=1', v.titre) + `<p><b>${esc(v.titre)}</b>, par ${esc(v.auteur)}. <a href="${esc(v.url)}" target="_blank" rel="noopener">Ouvrir sur YouTube</a></p>`; }; });
}
function videos() {
  const vus = new Set(), par = COURS.modules.map(m => ({titre: m.titre, videos: m.lecons.flatMap(l => l.videos.map(v => ({...v, lecon: l.titre}))).filter(v => !vus.has(v.url) && vus.add(v.url))})).filter(m => m.videos.length), toutes = par.flatMap(m => m.videos);
  let n = 0;
  vue.innerHTML = tete('Les *vidéos*', `${pluriel(toutes.length, 'vidéo')} en français, choisies pour accompagner les leçons. Elles appartiennent à leurs auteurs. YouTube n'est contacté qu'au moment où tu lances une vidéo.`) + par.map(m => `<section class="mod"><div class="sect"><h2>${esc(m.titre)}</h2></div><div class="vids">${m.videos.map(v => carteVideo(v, n++)).join('')}</div></section>`).join('');
  videosCliquables(vue, toutes);
}
function pageLabo() { vue.innerHTML = tete('Le *labo*', 'Un vrai réseau de neurones, entraîné dans ta page. Commence par les lunes, puis essaie la spirale : elle est bien plus difficile.') + `<div class="labseul">${htmlLabo}</div>`; labo($('#labo')); }
function glossaire() {
  vue.innerHTML = tete('Le *glossaire*', `${COURS.glossaire.length} mots, avec la leçon où chacun est expliqué.`) + '<div class="filtre"><input class="ctl" id="g-q" type="search" placeholder="Chercher un mot" aria-label="Chercher un mot"></div><div class="glo" id="g-l"></div>';
  const montrer = () => { const q = plat($('#g-q').value), l = COURS.glossaire.filter(g => plat(g.mot + ' ' + g.sens).includes(q)); $('#g-l').innerHTML = l.map(g => `<div class="w"><h3>${esc(g.mot)}</h3><p>${esc(espaces(g.sens))}</p><a href="#/lecon/${g.lecon}">${esc(espaces(PAR_ID[g.lecon].titre))}</a></div>`).join('') || '<p class="vide">Aucun mot ne correspond.</p>'; };
  $('#g-q').oninput = montrer; montrer();
}

/* Recherche */
const plat = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const INDEX = [...LECONS.map(l => ({nom: l.titre, sous: 'Leçon', lien: '#/lecon/' + l.id, sac: plat(l.titre + ' ' + COURS.modules[l.module].titre), corps: plat(l.texte)})), ...COURS.glossaire.map(g => ({nom: g.mot, sous: g.sens, lien: '#/lecon/' + g.lecon, sac: plat(g.mot), corps: ''}))];
function chercher() {
  const d = $('#fiche'); if (d.open) return; d.className = 'cherche';
  d.innerHTML = '<input class="ctl" id="r-q" type="search" placeholder="Chercher une leçon ou un mot" aria-label="Chercher"><div id="r-l"></div>'; d.showModal();
  const q = $('#r-q'), montrer = () => {
    const t = plat(q.value).split(/\s+/).filter(Boolean), note = x => t.every(m => x.sac.includes(m)) ? 2 : t.every(m => x.sac.includes(m) || x.corps.includes(m)) ? 1 : 0;
    const l = t.length ? INDEX.map(x => [note(x), x]).filter(x => x[0]).sort((a, b) => b[0] - a[0]).slice(0, 7).map(x => x[1]) : INDEX.filter(x => x.lien === '#/lecon/' + (suivante() || LECONS[0]).id).slice(0, 1);
    $('#r-l').innerHTML = l.map(x => `<a class="lx" href="${x.lien}"><div><b>${esc(espaces(x.nom))}</b><small>${esc(espaces(x.sous))}</small></div>${ic('suite')}</a>`).join('') || '<p class="vide">Rien trouvé. Essaie un autre mot.</p>';
  };
  q.oninput = montrer; q.onkeydown = e => { if (e.key === 'Enter') $('#r-l a')?.click(); }; montrer();
  $('#r-l').onclick = e => { if (e.target.closest('a')) d.close(); };
}
$('#fiche').addEventListener('click', e => { if (e.target === e.currentTarget) e.currentTarget.close(); });
addEventListener('keydown', e => { if (e.key === '/' && !e.target.closest('input,textarea,select,[contenteditable]')) { e.preventDefault(); chercher(); } });

/* Navigation */
$('#nav').innerHTML = `<a class="logo" href="#/" aria-label="Accueil"><img src="static/icone.svg" alt="" width="30" height="30"></a>` + SECTIONS.map(([k, i, n]) => `<a href="#/${k}" data-s="${k}">${ic(i)}<span>${n}</span></a>`).join('');
const PAGES = {'': accueil, programme, lecon, exercices, videos, labo: pageLabo, glossaire};
function aller(e) {
  const [page = '', ...reste] = decodeURIComponent(location.hash.replace(/^#\/?/, '')).split('/'), f = PAGES[page] || accueil, s = SECTIONS.find(x => x[0] === (page === 'lecon' ? 'programme' : page)) || SECTIONS[0];
  $$('#nav [data-s]').forEach(a => { if (a.dataset.s === s[0]) { a.setAttribute('aria-current', 'page'); if (innerWidth < 1000) a.parentElement.scrollLeft = a.offsetLeft - a.parentElement.clientWidth / 2 + a.offsetWidth / 2; } else a.removeAttribute('aria-current'); });
  const nom = page === 'lecon' && PAR_ID[reste[0]] ? PAR_ID[reste[0]].titre : s[2];
  $('#haut').innerHTML = `<div class="pastille fil"><b>${NOM}</b>${ic('suite')}<span>${s[2]}</span></div><button class="pastille cherche" id="ouvrir">${ic('loupe')}<span>Chercher une leçon, un mot</span><kbd>/</kbd></button>`; $('#ouvrir').onclick = chercher;
  document.title = page ? `${nom} | ${NOM}` : `${NOM}, formation gratuite`;
  if (!reste[1]) scrollTo({top: 0, behavior: 'instant'});
  f(...reste); if (e) vue.focus({preventScroll: true});
}
addEventListener('hashchange', aller); aller();
