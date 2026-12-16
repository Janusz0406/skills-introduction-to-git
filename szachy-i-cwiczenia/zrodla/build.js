const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const fs = require('fs');
const h = React.createElement;

const GLYPH = {
  w: { K: '♔', H: '♕', W: '♖', G: '♗', S: '♘', p: '♙' },
  b: { K: '♚', H: '♛', W: '♜', G: '♝', S: '♞', p: '♟' },
};
const FILLED = { K: '♚', H: '♛', W: '♜', G: '♝', S: '♞', p: '♟' };

// "Kg1 Wa1 pf2" -> [{t:'K', sq:'g1'}]
function parse(str) {
  if (!str) return [];
  return str.trim().split(/\s+/).map((s) => ({ t: s[0], sq: s.slice(1) }));
}
const fx = (sq) => sq.charCodeAt(0) - 97;
const ry = (sq) => 8 - parseInt(sq[1], 10);

function Board({ white, black, arrows = [], marks = [], dots = [], stars = [], size = 230, caption }) {
  const S = 28, O = 14, W = S * 8 + O;
  const cells = [];
  for (let r = 0; r < 8; r++)
    for (let f = 0; f < 8; f++)
      cells.push(h('rect', { key: `${r}${f}`, x: O + f * S, y: r * S, width: S, height: S, fill: (r + f) % 2 ? '#b58863' : '#f0d9b5' }));
  const sqXY = (sq) => [O + fx(sq) * S + S / 2, ry(sq) * S + S / 2];
  const piece = (p, c, i) => {
    const [x, y] = sqXY(p.sq);
    const common = { x, y: y + 9, textAnchor: 'middle', fontSize: 25, fontFamily: 'DejaVu Sans' };
    if (c === 'w')
      return h('g', { key: c + i },
        h('text', { ...common, fill: '#fff' }, FILLED[p.t]),
        h('text', { ...common, fill: '#000' }, GLYPH.w[p.t]));
    return h('text', { key: c + i, ...common, fill: '#000' }, GLYPH.b[p.t]);
  };
  const id = 'a' + Math.random().toString(36).slice(2, 8);
  return h('figure', { className: 'board' },
    h('svg', { viewBox: `0 0 ${W} ${S * 8 + O}`, width: size, height: size * (S * 8 + O) / W },
      h('defs', null,
        h('marker', { id, markerWidth: 4, markerHeight: 4, refX: 2.2, refY: 2, orient: 'auto' },
          h('path', { d: 'M0,0 L4,2 L0,4 z', fill: '#1a9e4b' }))),
      cells,
      marks.map((sq, i) => { const [x, y] = sqXY(sq); return h('rect', { key: 'm' + i, x: x - S / 2, y: y - S / 2, width: S, height: S, fill: 'rgba(255,215,0,.55)' }); }),
      dots.map((sq, i) => { const [x, y] = sqXY(sq); return h('circle', { key: 'd' + i, cx: x, cy: y, r: 5, fill: '#e03131', opacity: .8 }); }),
      stars.map((sq, i) => { const [x, y] = sqXY(sq); return h('circle', { key: 's' + i, cx: x, cy: y, r: 12, fill: 'none', stroke: '#1a9e4b', strokeWidth: 3 }); }),
      parse(white).map((p, i) => piece(p, 'w', i)),
      parse(black).map((p, i) => piece(p, 'b', i)),
      arrows.map(([a, b], i) => {
        const [x1, y1] = sqXY(a), [x2, y2] = sqXY(b);
        const d = Math.hypot(x2 - x1, y2 - y1), k = (d - 9) / d;
        return h('line', { key: 'ar' + i, x1, y1, x2: x1 + (x2 - x1) * k, y2: y1 + (y2 - y1) * k, stroke: '#1a9e4b', strokeWidth: 5, strokeLinecap: 'round', opacity: .85, markerEnd: `url(#${id})` });
      }),
      'abcdefgh'.split('').map((l, i) => h('text', { key: 'f' + l, x: O + i * S + S / 2, y: S * 8 + 11, fontSize: 9, textAnchor: 'middle', fill: '#555' }, l)),
      [8, 7, 6, 5, 4, 3, 2, 1].map((n, i) => h('text', { key: 'r' + n, x: 6, y: i * S + S / 2 + 3, fontSize: 9, textAnchor: 'middle', fill: '#555' }, n))),
    caption && h('figcaption', null, caption));
}

const Game = ({ n, emoji, title, goal, time, children }) =>
  h('section', { className: 'game' },
    h('div', { className: 'ghead' },
      h('span', { className: 'num' }, n),
      h('h2', null, emoji, ' ', title),
      time && h('span', { className: 'time' }, '⏱ ', time)),
    goal && h('p', { className: 'goal' }, h('b', null, 'Cel: '), goal),
    children);

const Rules = ({ items }) => h('ol', { className: 'rules' }, items.map((t, i) => h('li', { key: i }, t)));
const Tip = ({ children }) => h('div', { className: 'tip' }, '💡 ', children);
const Row = ({ children }) => h('div', { className: 'row' }, children);
const Col = ({ children, w }) => h('div', { className: 'col', style: w ? { flex: w } : null }, children);

const pawnsW = 'pa2 pb2 pc2 pd2 pe2 pf2 pg2 ph2';
const pawnsB = 'pa7 pb7 pc7 pd7 pe7 pf7 pg7 ph7';

const Doc = () =>
  h('div', null,
    // COVER
    h('section', { className: 'cover' },
      h('div', { className: 'bigglyph' }, '♞'),
      h('h1', null, 'Szachowe Wyzwania'),
      h('p', { className: 'sub' }, '9 gier i zadań dla Taty i Córki'),
      h(Board, { white: 'Ke1 Hd1 Wa1 Wh1 Gc1 Gf1 Sb1 Sg1 ' + pawnsW, black: 'Ke8 Hd8 Wa8 Wh8 Gc8 Gf8 Sb8 Sg8 ' + pawnsB, size: 300 }),
      h('div', { className: 'howto' },
        h('h3', null, 'Jak korzystać'),
        h('ul', null,
          h('li', null, 'Jedna sesja = 15–20 minut: 1 gra z zeszytu + 1 krótka partia.'),
          h('li', null, 'Grajcie każdą grę, aż córka wygra ją 3 razy z rzędu, potem dalej.'),
          h('li', null, 'Po każdej opanowanej grze naklejka lub ✔ na ostatniej stronie.'),
          h('li', null, 'Oznaczenia: K król · H hetman · W wieża · G goniec · S skoczek.'),
          h('li', null, h('span', { className: 'leg g' }, '➜'), ' zielona strzałka = ruch / atak  ',
            h('span', { className: 'leg r' }, '●'), ' czerwona kropka = pole niebezpieczne  ',
            h('span', { className: 'leg y' }, '■'), ' żółte pole = ważne pole')))),

    // 1
    h(Game, { n: 1, emoji: '⚔️', title: 'Wojna pionków', time: '10 min', goal: 'Pierwszy pionek, który dojdzie do końca planszy, wygrywa!' },
      h(Row, null,
        h(Col, null, h(Board, { white: pawnsW, black: pawnsB, marks: ['a8','b8','c8','d8','e8','f8','g8','h8'], caption: 'Start: tylko pionki. Żółta linia = meta białych.' })),
        h(Col, { w: 1.3 },
          h(Rules, { items: [
            'Ustawcie tylko pionki — jak na początku partii.',
            'Ruszacie się na zmianę, zwykłymi ruchami pionków.',
            'Wolno bić (na ukos) i bić w przelocie.',
            'Wygrywa, kto pierwszy dojdzie do ostatniej linii albo zbije wszystkie pionki przeciwnika.',
            'Remis, gdy nikt nie może się ruszyć.']}),
          h(Tip, null, 'Pytaj: „Który pionek jest wolny — nikt go już nie zatrzyma?” Liczcie razem ruchy do mety.')))),

    // 2
    h(Game, { n: 2, emoji: '👑', title: 'Hetman kontra armia pionków', time: '10 min', goal: 'Pionki: przejść jednym pionkiem na drugi koniec. Hetman: zjeść wszystkie pionki.' },
      h(Row, null,
        h(Col, null, h(Board, { white: pawnsW, black: 'Hd8', arrows: [['d8','d3'],['d8','h4']], caption: 'Córka: 8 pionków. Tata: hetman.' })),
        h(Col, { w: 1.3 },
          h(Rules, { items: [
            'Córka gra białymi pionkami, Ty czarnym hetmanem.',
            'Pionki ruszają pierwsze.',
            'Pionek dochodzi do 8. linii → pionki wygrywają.',
            'Hetman zjada wszystkie pionki → hetman wygrywa.',
            'Potem zamiana ról!']}),
          h(Tip, null, 'Tajny sposób pionków: idźcie „parami” i „łańcuchem” — pionek chroni pionka. Gdy pionki zaczną wygrywać, zamień hetmana na wieżę, potem na gońca.')))),

    // 3
    h(Game, { n: 3, emoji: '🐴', title: 'Głodny skoczek', time: '5–10 min', goal: 'Zjedz skoczkiem wszystkie pionki, ale nigdy nie stawaj na polu z czerwoną kropką!' },
      h(Row, null,
        h(Col, null, h(Board, { white: 'Sa1', black: 'pb5 pd6 pe4 pg5 pf7', dots: ['a4','c4','c5','e5','d3','f3','f4','h4','e6','g6'], caption: 'Pionki stoją w miejscu. Kropki = tam pionek by Cię zbił.' })),
        h(Col, { w: 1.3 },
          h(Rules, { items: [
            'Pionki się nie ruszają — rusza się tylko skoczek.',
            'Każdy ruch skoczka liczymy: 1, 2, 3…',
            'Skoczek nie może stanąć na polu z czerwoną kropką.',
            'Cel: zjeść wszystkie 5 pionków w jak najmniejszej liczbie ruchów.',
            'Rekord zapisz tutaj: ______ ruchów.']}),
          h(Tip, null, 'Wersja trudniejsza: bez kropek na planszy — córka sama musi zobaczyć, które pola bije pionek. Potem ta sama gra gońcem i wieżą.')))),

    // 4
    h(Game, { n: 4, emoji: '🎯', title: 'Mat w 1 ruchu', time: '5 min', goal: 'Białe zaczynają i dają mata w jednym ruchu. Znajdziesz?' },
      h('div', { className: 'grid4' },
        h(Board, { size: 158, white: 'Kg1 Wa1', black: 'Kg8 pf7 pg7 ph7', caption: 'A. Wieża' }),
        h(Board, { size: 158, white: 'Kf6 Hg1', black: 'Kh8', caption: 'B. Hetman + król' }),
        h(Board, { size: 158, white: 'Kc1 Wa7 Wb6', black: 'Kh8', caption: 'C. Dwie wieże' }),
        h(Board, { size: 158, white: 'Kb6 Hc1', black: 'Ka8', caption: 'D. Hetman w rogu' })),
      h(Tip, null, 'Zasada sprawdzania mata: 1) czy jest szach? 2) czy król może uciec? 3) czy ktoś może zbić atakującą figurę lub się zasłonić? Trzy razy „nie” = MAT! Rozwiązania na ostatniej stronie.')),

    // 5
    h(Game, { n: 5, emoji: '🪜', title: 'Drabinka – mat dwiema wieżami', time: '10 min', goal: 'Zepchnij króla do krawędzi planszy i daj mata dwiema wieżami.' },
      h(Row, null,
        h(Col, null, h(Board, { white: 'Wa4 Wb3 Kh1', black: 'Kd5', arrows: [['b3','b5'],['a4','a6']], marks: ['a4','b4','c4','d4','e4','f4','g4','h4'], caption: 'Wieża na 4. linii to „płot”. Druga wieża daje szach.' })),
        h(Col, { w: 1.3 },
          h(Rules, { items: [
            'Jedna wieża stawia „płot” — król nie może przez niego przejść.',
            'Druga wieża daje szach linię wyżej — król musi się cofnąć.',
            'Wieże na zmianę idą w górę jak po drabinie: szach, szach, szach…',
            'Gdy król jest na krawędzi — ostatni szach to MAT.',
            'Uwaga: gdy król podejdzie do wieży, odsuń ją daleko na drugi koniec linii!']}),
          h(Tip, null, 'Cel na koniec tygodnia: mat w mniej niż 15 ruchów, bez podpowiedzi. Potem: mat hetmanem + królem.')))),

    // 6
    h(Game, { n: 6, emoji: '🛡️', title: 'Pułapka szewska – atak i obrona', time: '5 min', goal: 'Poznać najczęstszą pułapkę dzieci i nauczyć się przed nią bronić.' },
      h(Row, null,
        h(Col, null, h(Board, {
          white: 'Ke1 Hf7 Gc4 Wa1 Wh1 Gc1 Sb1 Sg1 pa2 pb2 pc2 pd2 pe4 pf2 pg2 ph2',
          black: 'Ke8 Hd8 Wa8 Wh8 Gc8 Gf8 Sc6 Sf6 pa7 pb7 pc7 pd7 pe5 pg7 ph7',
          arrows: [['c4','f7']], stars: ['e8'], caption: 'Po 4.Hxf7# — hetman chroniony przez gońca.' })),
        h(Col, { w: 1.3 },
          h('p', { className: 'moves' }, '1. e4 e5   2. Hh5 Sc6   3. Gc4 Sf6??   4. Hxf7# ☠️'),
          h(Rules, { items: [
            'Tata pokazuje pułapkę białymi.',
            'Córka gra czarnymi i musi się obronić.',
            'Dobre obrony po 3.Gc4: 3…g6 (przegania hetmana) albo 3…He7 (chroni f7).',
            'Zagrajcie 5 razy — Tata za każdym razem próbuje trochę inaczej.']}),
          h(Tip, null, 'Pole f7 (a dla białych f2) jest najsłabsze na początku gry — chroni je tylko król.')))),

    // 7
    h(Game, { n: 7, emoji: '🍴', title: 'Widelec skoczka', time: '5–10 min', goal: 'Jednym ruchem skoczka zaatakuj dwie figury naraz.' },
      h(Row, null,
        h(Col, null, h(Board, { size: 200, white: 'Kg1 Sd5', black: 'Kg8 Hc8 pf7 pg7 ph7', caption: 'Zadanie 1: zaatakuj króla i hetmana.' })),
        h(Col, null, h(Board, { size: 200, white: 'Kg1 Sb5', black: 'Ke8 Wa8 pa7 pb7 pf7 pg7 ph7', caption: 'Zadanie 2: szach i atak na wieżę.' }))),
      h(Rules, { items: [
        'Znajdź ruch skoczka, po którym atakuje on dwie figury.',
        'Przeciwnik może uratować tylko jedną — drugą zjadasz!',
        'Potem zamiana: córka ustawia własny widelec, Tata go szuka.']}),
      h(Tip, null, 'Skoczek to „widelec”, bo dwa ząbki = dwie figury. Szukaj pól, z których skoczek „widzi” i króla, i drugą figurę.')),

    // 8
    h(Game, { n: 8, emoji: '🛒', title: 'Sklep z figurami – ile co kosztuje?', time: '5 min', goal: 'Wiedzieć, kiedy wymiana się opłaca.' },
      h('div', { className: 'shop' },
        [['♙','Pionek',1],['♘','Skoczek',3],['♗','Goniec',3],['♖','Wieża',5],['♕','Hetman',9],['♔','Król','∞']].map(([g, n, v]) =>
          h('div', { key: n, className: 'item' }, h('div', { className: 'pg' }, g), h('div', null, n), h('div', { className: 'price' }, v, typeof v === 'number' ? ' 🪙' : '')))),
      h(Rules, { items: [
        'Tata pyta: „Oddam wieżę za skoczka — dobry interes?” (5 za 3 = zły!)',
        '„Goniec za skoczka?” (3 za 3 = uczciwie)',
        '„Skoczek za dwa pionki?” (3 za 2 = zły)',
        'W partii: przed każdym biciem policz monety — co dostaję, co oddaję?']}),
      h(Tip, null, 'Gra „Handel”: każdy dostaje 39 monet (wszystkie figury). Na koniec partii liczycie, kto ma więcej.')),

    // 9
    h(Game, { n: 9, emoji: '🔍', title: 'Detektyw zagrożeń', time: 'cała partia', goal: 'Najważniejszy nawyk: po każdym ruchu przeciwnika zobaczyć, co atakuje.' },
      h(Row, null,
        h(Col, null, h(Board, { white: 'Ke1 Hd1 Wa1 Wh1 Gc1 Gf1 Sb1 Sf3 pa2 pb2 pc2 pd2 pe4 pf2 pg2 ph2', black: 'Ke8 Hd8 Wa8 Wh8 Gc8 Gf8 Sb8 Sg8 pa7 pb7 pc7 pd7 pe5 pf7 pg7 ph7', arrows: [['f3','e5']], marks: ['e5'], caption: 'Po 1.e4 e5 2.Sf3 — co atakuje skoczek?' })),
        h(Col, { w: 1.3 },
          h(Rules, { items: [
            'Gracie normalną partię.',
            'Po każdym ruchu Taty córka mówi: „Ten ruch atakuje …”.',
            'Dobrze zauważone zagrożenie = 1 punkt.',
            'Tata raz na kilka ruchów zostawia figurę „bez ochrony” — kto ją pierwszy zauważy, dostaje 2 punkty.',
            'Wygrywa partię albo ten, kto ma więcej punktów!']}),
          h(Tip, null, 'Magiczne pytania przed każdym ruchem: 1) Co chce zrobić przeciwnik? 2) Czy mój ruch zostawia coś bez ochrony?')))),

    // ANSWERS + TRACKER
    h('section', { className: 'game last' },
      h('h2', null, '✅ Rozwiązania'),
      h('div', { className: 'grid4' },
        h(Board, { size: 150, white: 'Kg1 Wa1', black: 'Kg8 pf7 pg7 ph7', arrows: [['a1','a8']], caption: 'A. Wa8#' }),
        h(Board, { size: 150, white: 'Kf6 Hg1', black: 'Kh8', arrows: [['g1','g7']], caption: 'B. Hg7#' }),
        h(Board, { size: 150, white: 'Kc1 Wa7 Wb6', black: 'Kh8', arrows: [['b6','b8']], caption: 'C. Wb8#' }),
        h(Board, { size: 150, white: 'Kb6 Hc1', black: 'Ka8', arrows: [['c1','c8']], caption: 'D. Hc8#' })),
      h('div', { className: 'grid4 two' },
        h(Board, { size: 150, white: 'Kg1 Se7', black: 'Kg8 Hc8 pf7 pg7 ph7', arrows: [['e7','g8'],['e7','c8']], caption: 'Widelec 1: Se7+' }),
        h(Board, { size: 150, white: 'Kg1 Sc7', black: 'Ke8 Wa8 pa7 pb7 pf7 pg7 ph7', arrows: [['c7','e8'],['c7','a8']], caption: 'Widelec 2: Sc7+' })),
      h('h2', { style: { marginTop: 14, pageBreakBefore: 'always' } }, '⭐ Moja tabela mistrza'),
      h('table', { className: 'tracker' },
        h('thead', null, h('tr', null, h('th', null, 'Gra'), h('th', null, 'Wygrana 1'), h('th', null, 'Wygrana 2'), h('th', null, 'Wygrana 3'), h('th', null, 'Opanowane ⭐'))),
        h('tbody', null, ['Wojna pionków','Hetman kontra pionki','Głodny skoczek','Mat w 1','Drabinka','Pułapka szewska','Widelec','Sklep z figurami','Detektyw zagrożeń'].map((g, i) =>
          h('tr', { key: g }, h('td', null, `${i + 1}. ${g}`), h('td'), h('td'), h('td'), h('td')))))));

const css = `
@page { size: A4; margin: 12mm; }
* { box-sizing: border-box; }
body { font-family: 'DejaVu Sans', sans-serif; color: #222; font-size: 11.5pt; margin: 0; }
.cover { text-align: center; page-break-after: always; padding-top: 10mm; }
.bigglyph { font-size: 70pt; line-height: 1; color: #6b3fa0; }
h1 { font-size: 34pt; margin: 4mm 0 2mm; color: #6b3fa0; }
.sub { font-size: 15pt; color: #555; margin: 0 0 6mm; }
.howto { text-align: left; background: #f6f0ff; border-radius: 12px; padding: 4mm 7mm; margin: 6mm auto 0; max-width: 165mm; }
.howto h3 { margin: 0 0 2mm; color: #6b3fa0; }
.howto li { margin: 1.2mm 0; }
.leg { font-weight: bold; } .leg.g { color: #1a9e4b; } .leg.r { color: #e03131; } .leg.y { color: #d4a800; }
.game { page-break-inside: avoid; border: 2px solid #e6dcf5; border-radius: 14px; padding: 4mm 6mm; margin-bottom: 6mm; }
.game.last { page-break-before: always; border: none; }
.ghead { display: flex; align-items: center; gap: 3mm; }
.num { background: #6b3fa0; color: #fff; border-radius: 50%; width: 9mm; height: 9mm; display: inline-flex; align-items: center; justify-content: center; font-weight: bold; font-size: 13pt; }
h2 { margin: 0; font-size: 16pt; color: #3d2366; flex: 1; }
.time { background: #fff3bf; border-radius: 8px; padding: 1mm 3mm; font-size: 9.5pt; }
.goal { background: #e6fcf5; border-left: 4px solid #1a9e4b; padding: 2mm 3mm; margin: 3mm 0; border-radius: 4px; }
.row { display: flex; gap: 6mm; align-items: flex-start; }
.col { flex: 1; }
.board { margin: 0; text-align: center; }
figcaption { font-size: 9pt; color: #555; margin-top: 1mm; }
.rules { margin: 0 0 2mm; padding-left: 6mm; } .rules li { margin: 1.2mm 0; }
.tip { background: #fff9db; border-radius: 8px; padding: 2mm 3mm; font-size: 10pt; margin-top: 2mm; }
.grid4 { display: flex; justify-content: space-around; flex-wrap: nowrap; gap: 3mm; margin: 3mm 0; }
.grid4.two { justify-content: center; gap: 15mm; }
.moves { font-family: 'DejaVu Sans Mono', monospace; background: #f1f3f5; padding: 2mm; border-radius: 6px; font-size: 10pt; }
.shop { display: flex; gap: 3mm; justify-content: space-between; margin: 3mm 0; }
.item { flex: 1; text-align: center; border: 2px dashed #d0bfff; border-radius: 10px; padding: 2mm; }
.pg { font-size: 30pt; line-height: 1.1; }
.price { font-weight: bold; color: #b8860b; font-size: 13pt; }
.tracker { width: 100%; border-collapse: collapse; margin-top: 3mm; }
.tracker th, .tracker td { border: 1.5px solid #c5b3e6; padding: 2.4mm; font-size: 10.5pt; }
.tracker th { background: #f3edff; } .tracker td:not(:first-child) { width: 18%; }
`;

module.exports = { Board, h, React };
if (require.main === module) {
const html = `<!DOCTYPE html><html lang="pl"><head><meta charset="utf-8"><style>${css}</style></head><body>${renderToStaticMarkup(h(Doc))}</body></html>`;
fs.writeFileSync(__dirname + '/szachy.html', html);
console.log('ok');
}
