const { Board, h } = require('./build.js');
const { renderToStaticMarkup } = require('react-dom/server');
const fs = require('fs');
const P = require('./mates.json');
const LV = { 1: ['Poziom 1', 'Łatwe', '#2f9e44'], 2: ['Poziom 2', 'Z pomocnikiem', '#f08c00'], 3: ['Poziom 3', 'Sprytne wzory', '#c92a2a'] };
const stars = (n) => '★'.repeat(n) + '☆'.repeat(3 - n);

const Card = ({ p }) => h('div', { className: 'card', style: { borderColor: LV[p.lvl][2] } },
  h('div', { className: 'chead' },
    h('span', { className: 'cn', style: { background: LV[p.lvl][2] } }, p.n),
    h('span', { className: 'st', style: { color: LV[p.lvl][2] } }, stars(p.lvl)),
    h('span', { className: 'ok' }, '☐')),
  h(Board, { white: p.w, black: p.b, size: 285 }),
  h('div', { className: 'hint' }, '💡 ', p.hint),
  h('div', { className: 'ans' }, 'Mój ruch: ________'));

const pages = [];
for (let i = 0; i < P.length; i += 6) pages.push(P.slice(i, i + 6));

const Doc = () => h('div', null,
  pages.map((pg, i) => h('section', { key: i, className: 'page' },
    i === 0 && h('div', { className: 'top' },
      h('h1', null, '♛ Mat w 1 ruchu – 20 zadań'),
      h('div', { className: 'rules' },
        h('b', null, 'Zasady: '), 'Białe zaczynają. Znajdź ruch, po którym czarny król jest zamatowany. ',
        'Sprawdź 3 pytania: ', h('b', null, '1) Szach? 2) Król może uciec? 3) Ktoś zbije lub zasłoni?'),
        ' Szach + dwa razy „nie” = MAT!'),
      h('div', { className: 'legend' }, Object.values(LV).map(([a, b, c], k) =>
        h('span', { key: k, style: { color: c } }, stars(k + 1), ' ', a, ' – ', b)))),
    h('div', { className: 'grid' }, pg.map((p) => h(Card, { key: p.n, p }))),
    h('div', { className: 'foot' }, `Strona ${i + 1} · Zaznacz ☐ po rozwiązaniu · Wynik: ____ / 20`))),
  h('section', { className: 'page' },
    h('h1', null, '✅ Rozwiązania'),
    h('div', { className: 'sgrid' }, P.map((p) => h('div', { key: p.n, className: 'sol' },
      h(Board, { white: p.w, black: p.b, size: 128, arrows: p.arrows }),
      h('div', { className: 'stxt' }, h('b', null, p.n, '. '), p.sol.join(' lub ')))))),
  h('section', { className: 'page' },
    h('h1', null, '🏆 Dyplom Mistrza Mata'),
    h('div', { className: 'dyplom' },
      h('div', { className: 'big' }, '♚'),
      h('p', null, 'Ten dyplom otrzymuje'),
      h('div', { className: 'line' }),
      h('p', null, 'za rozwiązanie ', h('b', null, '____ / 20'), ' zadań „Mat w 1 ruchu”'),
      h('p', { style: { marginTop: '18mm' } }, 'Data: ______________        Podpis Taty: ______________'))));

const css = `
@page { size: A4; margin: 10mm; }
* { box-sizing: border-box; }
body { font-family: 'DejaVu Sans', sans-serif; color: #222; margin: 0; font-size: 10.5pt; }
.page { page-break-after: always; }
.page:last-child { page-break-after: auto; }
h1 { color: #6b3fa0; font-size: 22pt; margin: 0 0 3mm; }
.top { margin-bottom: 3mm; }
.rules { background: #f6f0ff; border-radius: 10px; padding: 3mm 4mm; font-size: 10pt; }
.legend { display: flex; gap: 8mm; margin-top: 2mm; font-weight: bold; font-size: 9.5pt; }
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 3.5mm 6mm; }
.card { border: 2.5px solid; border-radius: 12px; padding: 1.5mm 4mm 2mm; page-break-inside: avoid; text-align: center; }
.chead { display: flex; align-items: center; justify-content: space-between; margin-bottom: 1mm; }
.cn { color: #fff; border-radius: 50%; width: 8mm; height: 8mm; display: inline-flex; align-items: center; justify-content: center; font-weight: bold; }
.st { font-size: 13pt; letter-spacing: 1px; }
.ok { font-size: 15pt; color: #666; }
.hint { font-size: 10pt; color: #444; margin-top: 1mm; }
.ans { font-size: 9.5pt; margin-top: 1mm; }
.foot { text-align: center; color: #888; font-size: 9pt; margin-top: 4mm; }
.sgrid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 3mm 2mm; }
.sol { text-align: center; }
.stxt { font-size: 9.5pt; margin-top: 0.5mm; }
.dyplom { border: 6px double #6b3fa0; border-radius: 16px; text-align: center; padding: 15mm 10mm; margin-top: 10mm; font-size: 15pt; }
.dyplom .big { font-size: 80pt; color: #6b3fa0; line-height: 1; }
.dyplom .line { border-bottom: 2px solid #333; width: 70%; margin: 14mm auto 6mm; }
`;
fs.writeFileSync(__dirname + '/mates.html', `<!DOCTYPE html><html lang="pl"><head><meta charset="utf-8"><style>${css}</style></head><body>${renderToStaticMarkup(h(Doc))}</body></html>`);
console.log('ok');
