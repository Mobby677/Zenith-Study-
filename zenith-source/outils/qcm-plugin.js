// ============================================================
// ASSEMBLAGE DU MODULE QCM (utilisé par vite.config.js)
// Les fichiers de src/qcm partagent des variables modifiables (S, sc, tab, T…).
// Ils sont donc réunis dans une seule fonction : mountQcm({ host, shell }).
// ============================================================
import fs from 'node:fs';
import path from 'node:path';

const ID = 'virtual:qcm';
const REAL = '\0qcm.js';
const SRC = path.resolve('src/qcm');
const read = f => fs.readFileSync(f, 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
const list = (dir, re) => fs.readdirSync(path.join(SRC, dir)).filter(f => re.test(f)).sort((a, b) => a.localeCompare(b, 'fr', { numeric: true })).map(f => path.join(SRC, dir, f));

export default function qcm() {
  return {
    name: 'module-qcm',
    resolveId: id => (id === ID ? REAL : null),
    load(id) {
      if (id !== REAL) return null;
      const css = list('css', /\.css$/);
      const base = ['math', 'core', 'fig', 'ans'].map(n => path.join(SRC, 'base', `${n}.js`));
      const hote = path.join(SRC, 'hote.js'), courses = path.join(SRC, 'cours', 'courses.js');
      // m : microéconomie · x : maths · s : statistique · d : droit
      const cours = ['m', 'x', 's', 'd'].flatMap(p => list('cours', new RegExp(`^${p}\\d+[a-z]?\\.js$`)));
      const ecrans = list('ecrans', /^\d\d_.*\.js$/);
      const extra = process.env.QCM_TEST ? [path.resolve(process.env.QCM_TEST)] : []; // outils de contrôle, jamais livrés
      [...css, ...base, hote, courses, ...cours, ...ecrans].forEach(f => this.addWatchFile(f));
      const [math, core, fig, ans] = base.map(read);
      return {
        code: [
          'export function mountQcm({ host, shell }) {',
          `const QCM_CSS = ${JSON.stringify(css.map(read).join('\n'))};`,
          read(hote), math, core, read(courses),
          '{', cours.map(read).join('\n'), '}',
          fig, ans, ecrans.map(read).join('\n'), extra.map(read).join('\n'),
          'return API;', '}',
        ].join('\n'),
        map: null,
      };
    },
    handleHotUpdate({ file, server }) {
      if (!path.resolve(file).startsWith(SRC)) return undefined;
      const m = server.moduleGraph.getModuleById(REAL);
      if (m) server.moduleGraph.invalidateModule(m);
      server.ws.send({ type: 'full-reload' });
      return [];
    },
  };
}
