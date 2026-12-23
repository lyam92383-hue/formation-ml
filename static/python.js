'use strict';
/* Python dans le navigateur, grâce à Pyodide. Chargé seulement au premier « Exécuter ». */
const PYODIDE = 'https://cdn.jsdelivr.net/pyodide/v0.29.4/full/';
const PANNE = 'Python n\'a pas pu se charger. Vérifie ta connexion, puis réessaie.';

/* Cette fonction est envoyée telle quelle dans un fil séparé : la page reste fluide pendant les calculs. */
function filPython(ADRESSE) {
  importScripts(ADRESSE + 'pyodide.js');
  const lignes = [], ajouter = {batched: s => lignes.push(s)}, espaces = {};
  const pret = loadPyodide({indexURL: ADRESSE}).then(py => {
    py.setStdout(ajouter); py.setStderr(ajouter);
    py.runPython(`
import os, sys, io, base64, warnings
warnings.filterwarnings('ignore', module='threadpoolctl')
os.environ['MPLBACKEND'] = 'agg'
def _figures():
    plt = sys.modules.get('matplotlib.pyplot')
    if not plt:
        return []
    sortie = []
    for n in plt.get_fignums():
        f = io.BytesIO()
        plt.figure(n).savefig(f, format='png', dpi=110, bbox_inches='tight')
        sortie.append(base64.b64encode(f.getvalue()).decode())
    plt.close('all')
    return sortie
`);
    return py;
  });
  async function lancer({id, espace, code, neuf}) {
    const r = {id, sortie: '', figures: [], erreur: ''};
    try {
      const py = await pret;
      await py.loadPackagesFromImports(code, {messageCallback() {}});
      if (code.includes('matplotlib')) py.runPython('import matplotlib.pyplot as _p; _p.show = lambda *a, **k: None');
      if (neuf || !espaces[espace]) espaces[espace] = py.runPython('{"__name__": "__main__"}');
      lignes.length = 0;
      try {
        const v = await py.runPythonAsync(code, {globals: espaces[espace], filename: 'ton_code.py'});
        if (v !== undefined && v !== null) { const s = v.toString(); if (!/^(<|\(array|\[<|Text\()/.test(s)) lignes.push(s); }
      } catch (x) {
        const m = String(x.message), i = m.indexOf('File "ton_code.py"');
        r.erreur = (i < 0 ? m : m.slice(i)).trim();
      }
      r.sortie = lignes.join('\n');
      const f = py.globals.get('_figures')(); r.figures = f.toJs(); f.destroy();
    } catch (x) { r.panne = String(x); }
    postMessage(r);
  }
  let suite = Promise.resolve();
  onmessage = e => { suite = suite.then(() => lancer(e.data)); };
}

const Python = {
  ouvrier: null, attente: new Map(), n: 0, charge: false,
  lancer(espace, code, neuf = false) {
    if (!this.ouvrier) {
      this.ouvrier = new Worker(URL.createObjectURL(new Blob([`(${filPython})(${JSON.stringify(PYODIDE)})`], {type: 'text/javascript'})));
      this.ouvrier.onmessage = e => {
        if (e.data.panne) return this.arreter(PANNE);
        const f = this.attente.get(e.data.id); this.attente.delete(e.data.id); this.charge = true; f?.(e.data);
      };
      this.ouvrier.onerror = () => this.arreter(PANNE);
    }
    return new Promise(ok => { const id = ++this.n; this.attente.set(id, ok); this.ouvrier.postMessage({id, espace, code, neuf}); });
  },
  arreter(raison = 'Arrêté.') {
    this.ouvrier?.terminate(); this.ouvrier = null; this.charge = false;
    const l = [...this.attente.values()]; this.attente.clear();
    l.forEach(f => f({sortie: '', figures: [], erreur: raison, stop: true}));
  }
};
const resultat = r => (r.sortie ? `<pre tabindex="0">${esc(r.sortie)}</pre>` : '') + r.figures.map(f => `<img src="data:image/png;base64,${f}" alt="Figure produite par le code">`).join('')
  + (r.erreur ? `<pre class="err" tabindex="0">${esc(r.erreur)}</pre>` : '') || '<p>Terminé, sans rien afficher.</p>';

/* Relie les boutons « Exécuter » d'une leçon. Les blocs précédents sont lancés d'abord, une seule fois. */
function atelier(espace, racine) {
  const blocs = $$('.bloc', racine).filter(b => $('[data-exec]', b) && !b.closest('.exo')), faits = new Map();
  let ouvrier = null;
  async function un(code) {
    const r = await Python.lancer(espace, code, ouvrier === null || ouvrier !== Python.ouvrier);
    ouvrier = r.stop ? null : Python.ouvrier; return r;
  }
  async function precedents(n) {
    if (ouvrier === null || ouvrier !== Python.ouvrier) faits.clear();
    for (const b of blocs.slice(0, n)) {
      const code = $('.edit', b).textContent;
      if (faits.get(b) === code) continue;
      const r = await un(code);
      if (r.stop) return r;
      if (r.erreur) return {sortie: '', figures: [], erreur: 'Un bloc précédent contient une erreur :\n' + r.erreur};
      faits.set(b, code);
    }
  }
  async function executer(bouton, zone, action) {
    if (bouton.dataset.marche) { Python.arreter(); return; }
    const avant = bouton.innerHTML; bouton.dataset.marche = 1; bouton.innerHTML = ic('non') + 'Arrêter';
    zone.hidden = false; zone.innerHTML = `<small>${Python.charge ? 'En cours…' : 'Chargement de Python, une seule fois par visite…'}</small>`;
    const r = await action();
    delete bouton.dataset.marche; bouton.innerHTML = avant; zone.innerHTML = '<small>Résultat</small>' + resultat(r);
    const image = zone.closest('.bloc')?.nextElementSibling;
    if (r.figures.length && image?.matches('img')) image.hidden = true;
  }
  blocs.forEach((b, i) => {
    $('[data-exec]', b).onclick = e => executer(e.currentTarget, $('.sortie', b), async () => {
      const souci = await precedents(i); if (souci) return souci;
      const code = $('.edit', b).textContent, r = await un(code);
      if (!r.erreur) faits.set(b, code);
      return r;
    });
  });
  /* Le code d'un exercice voit les variables créées par la leçon. */
  return (bouton, zone, code) => executer(bouton, zone, async () => await precedents(blocs.length) || un(code));
}
