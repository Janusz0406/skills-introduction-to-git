const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const fs = require('fs');
const h = React.createElement;

const Page = ({ color = '#6b3fa0', icon, title, sub, children }) =>
  h('section', { className: 'page' },
    h('div', { className: 'phead', style: { borderColor: color } },
      h('span', { className: 'picon' }, icon),
      h('div', null, h('h2', { style: { color } }, title), sub && h('div', { className: 'psub' }, sub))),
    children);

const Story = ({ children }) => h('div', { className: 'story' }, children);
const Box = ({ t, children, color = '#f6f0ff' }) => h('div', { className: 'box', style: { background: color } }, t && h('div', { className: 'bt' }, t), children);
const Lines = ({ n = 2 }) => h('div', null, Array.from({ length: n }, (_, i) => h('div', { key: i, className: 'wline' })));
const Draw = ({ label, hgt = 55 }) => h('div', { className: 'draw', style: { height: hgt + 'mm' } }, h('span', null, label));
const Q = ({ children }) => h('li', { className: 'q' }, children);

const Thermo = () => h('div', { className: 'thermo' },
  [['😊', 'Spokój', '#b2f2bb'], ['😕', 'Trochę źle', '#d3f9d8'], ['😟', 'Smutek', '#fff3bf'], ['😠', 'Złość', '#ffd8a8'], ['🌋', 'Wybuch!', '#ffc9c9']].map(([e, t, c], i) =>
    h('div', { key: i, className: 'tcell', style: { background: c } }, h('div', { className: 'te' }, e), h('div', null, i + 1), h('div', { className: 'tt' }, t))));

const Doc = () => h('div', null,
  // COVER
  h('section', { className: 'page cover' },
    h('div', { className: 'cbig' }, '🍞'),
    h('h1', null, 'Ups! Coś poszło nie tak…'),
    h('p', { className: 'csub' }, 'Zeszyt dla odważnych dzieci, które uczą się, że błędy są OK'),
    h('div', { className: 'law' },
      h('div', { className: 'lawt' }, 'Prawo Murphy’ego mówi:'),
      h('div', { className: 'lawq' }, '„Jeśli coś może pójść nie tak — kiedyś pójdzie nie tak.”'),
      h('div', { className: 'lawa' }, 'A my mówimy: ', h('b', null, 'To nic! Mamy plan B! 💪'))),
    h('div', { className: 'name' }, 'Ten zeszyt należy do: ', h('span', { className: 'nline' })),
    h('div', { className: 'toc' },
      ['😢 Przegrana partia', '🍞 Tost spada masłem w dół', '🧃 Rozlany sok', '🌬️ Oddech smoka', '🔁 Magiczne słowo „JESZCZE”', '😂 Moje prawa Murphy’ego', '🏆 Dziennik dzielności'].map((t, i) =>
        h('div', { key: i }, `${i + 1}. ${t}`)))),

  // 1
  h(Page, { icon: '😢', title: '1. Przegrana partia', sub: 'Uczymy się nazywać emocje', color: '#c92a2a' },
    h(Story, null,
      h('p', null, 'Zosia grała w szachy z tatą. Grała bardzo uważnie. Już prawie wygrywała!'),
      h('p', null, 'Nagle tata przesunął hetmana i powiedział: „Szach mat”. Zosia nie zauważyła, że jej król jest w niebezpieczeństwie.'),
      h('p', null, 'Poczuła, jak robi jej się gorąco. Chciała zrzucić wszystkie figury z planszy!'),
      h('p', null, 'Zamiast tego wzięła trzy głębokie oddechy i powiedziała: „Jestem zła, bo przegrałam”. Tata się uśmiechnął: „Rozumiem. Pokażesz mi, gdzie był błąd?”'),
      h('p', null, 'Razem znaleźli ruch, który mógł uratować króla. W następnej partii Zosia pilnowała króla jak skarbu.')),
    h(Box, { t: '🌡️ Termometr emocji — pokoloruj, jak czuła się Zosia po przegranej:' }, h(Thermo)),
    h(Box, { t: '💬 Porozmawiajmy:', color: '#fff9db' },
      h('ol', null,
        h(Q, null, 'Co poczuła Zosia? Skąd wiemy?'),
        h(Q, null, 'Co zrobiła zamiast zrzucić figury?'),
        h(Q, null, 'Kiedy Ty ostatnio czułaś się jak „Wybuch!” 🌋? Co pomogło?')))),

  // 2
  h(Page, { icon: '🍞', title: '2. Tost spada masłem w dół', sub: 'Co mogę zmienić, a czego nie?', color: '#e8590c' },
    h(Story, null,
      h('p', null, 'Antek zrobił sobie pyszną kanapkę z masłem. Plum! Kanapka spadła na podłogę… oczywiście masłem w dół!'),
      h('p', null, '„To niesprawiedliwe!” — krzyknął. Mama powiedziała: „Kanapka już spadła, tego nie zmienimy. Ale co możesz zrobić TERAZ?”'),
      h('p', null, 'Antek pomyślał. Posprzątał podłogę i zrobił nową kanapkę. Tym razem trzymał talerz oburącz.')),
    h(Box, { t: '✂️ Zadanie: połącz każdą sytuację strzałką z właściwą chmurką.' },
      h('div', { className: 'sort' },
        h('div', { className: 'cloud green' }, '✅ MOGĘ ZMIENIĆ', h('div', { className: 'small' }, '(moje ruchy, moje słowa, mój plan)')),
        h('div', { className: 'items' },
          ['Pada deszcz 🌧️', 'Jak się zachowam po przegranej ♟️', 'Kolega jest chory 🤒', 'Czy posprzątam rozlany sok 🧃', 'Że tost już spadł 🍞', 'Czy spróbuję jeszcze raz 🔁', 'Zepsuta zabawka 🧸', 'Czy poproszę o pomoc 🙋'].map((t, i) =>
            h('div', { key: i, className: 'chip' }, t))),
        h('div', { className: 'cloud red' }, '❌ NIE MOGĘ ZMIENIĆ', h('div', { className: 'small' }, '(pogoda, to co już się stało, inni ludzie)')))),
    h(Tip, null, 'Gdy coś idzie nie tak, zadaj sobie pytanie: „Co mogę zrobić TERAZ?”')),

  // 3
  h(Page, { icon: '🧃', title: '3. Rozlany sok', sub: 'Zawsze jest plan B', color: '#1971c2' },
    h(Story, null,
      h('p', null, 'Rano wszyscy się spieszyli. Ola wylała sok na swoją ulubioną bluzkę. „Teraz cały dzień będzie zepsuty!” — pomyślała.'),
      h('p', null, 'Tata zapytał: „Jaki jest nasz plan B?” Ola włożyła inną bluzkę, tę z kotem. W szkole koleżanka powiedziała: „Ale fajny kot!”'),
      h('p', null, 'Ola zrozumiała, że jedna wpadka nie psuje całego dnia.')),
    h(Box, { t: '🅱️ Wymyśl plan B! Narysuj albo napisz:' },
      h('div', { className: 'grid2' },
        [['Pada deszcz, a mieliśmy iść na plac zabaw 🌧️'], ['Zgubiłam ulubioną kredkę 🖍️'], ['Wieża z klocków się przewróciła 🧱'], ['Przegrałam partię szachów ♟️']].map(([t], i) =>
          h('div', { key: i, className: 'pb' }, h('div', { className: 'pbt' }, h('b', null, 'Plan A nie wyszedł: '), t), h('div', { className: 'pbd' }, 'Mój plan B:')))))),

  // 4
  h(Page, { icon: '🌬️', title: '4. Oddech smoka', sub: 'Jak się uspokoić, gdy coś pójdzie nie tak', color: '#2b8a3e' },
    h('div', { className: 'steps' },
      [['1', '🌸', 'Powąchaj kwiatek', 'Wdech nosem — licz do 4'], ['2', '⏸️', 'Zatrzymaj', 'Wstrzymaj powietrze — licz do 2'], ['3', '🐉', 'Smok zieje ogniem', 'Powoli wydmuchaj ustami — licz do 6'], ['4', '🔁', 'Jeszcze 2 razy', 'Razem 3 oddechy smoka']].map(([n, e, t, d]) =>
        h('div', { key: n, className: 'step' }, h('div', { className: 'se' }, e), h('div', { className: 'sn' }, n), h('b', null, t), h('div', { className: 'sd' }, d)))),
    h(Box, { t: '🛟 Moje sposoby na złość — zakreśl te, które działają u Ciebie:' },
      h('div', { className: 'chips' },
        ['🌬️ Oddech smoka', '🤗 Przytulić się', '🏃 Poskakać 10 razy', '💧 Napić się wody', '🗣️ Powiedzieć „Jestem zła”', '🎨 Narysować złość', '🧸 Ścisnąć poduszkę', '🔢 Policzyć do 10', '🚶 Wyjść na chwilę'].map((t, i) =>
          h('div', { key: i, className: 'chip big' }, t)))),
    h(Box, { t: '🖍️ Narysuj, jak wygląda Twoja złość (jaki ma kolor? kształt?):', color: '#fff' }, h(Draw, { label: '', hgt: 70 }))),

  // 5
  h(Page, { icon: '🔁', title: '5. Magiczne słowo „JESZCZE”', sub: 'Mózg rośnie, gdy się uczymy', color: '#6b3fa0' },
    h(Story, null,
      h('p', null, 'Gdy uczysz się czegoś nowego, Twój mózg pracuje jak mięsień na siłowni. Na początku jest trudno, ale z każdym razem idzie łatwiej. Błędy to znak, że mózg ćwiczy!'),
      h('p', null, 'Jest jedno magiczne słowo, które zmienia „nie umiem” w „uczę się”. To słowo: ', h('b', { style: { fontSize: '15pt', color: '#6b3fa0' } }, 'JESZCZE'), '.')),
    h(Box, { t: '🔗 Połącz linią myśl „STOP” z myślą „DALEJ”:' },
      h('div', { className: 'match' },
        h('div', { className: 'mcol' }, ['😞 Nie umiem grać w szachy.', '😞 To za trudne.', '😞 Popełniłam błąd, jestem beznadziejna.', '😞 Nigdy nie wygram z tatą.', '😞 Poddaję się.'].map((t, i) => h('div', { key: i, className: 'mi stop' }, t, ' ●'))),
        h('div', { className: 'mcol' }, ['● Spróbuję innego sposobu. 😊', '● Błędy pomagają mi się uczyć. 😊', '● Jeszcze nie umiem, ale się uczę. 😊', '● Jeszcze nie wygrałam, ale gram coraz lepiej. 😊', '● To trudne, więc mój mózg rośnie! 😊'].map((t, i) => h('div', { key: i, className: 'mi go' }, t))))),
    h(Box, { t: '✍️ Dokończ zdanie:', color: '#fff9db' },
      h('p', null, 'Jeszcze nie umiem ________________________________, ale ćwiczę!'),
      h('p', null, 'Kiedyś nie umiałam ______________________________, a teraz umiem! 🎉'))),

  // 6
  h(Page, { icon: '😂', title: '6. Moje prawa Murphy’ego', sub: 'Śmiech pomaga, gdy coś idzie nie tak', color: '#e64980' },
    h(Box, { t: '🤭 Śmieszne „prawa”, które znają wszyscy:' },
      h('ul', { className: 'laws' },
        h('li', null, 'Tost zawsze spada masłem w dół. 🍞'),
        h('li', null, 'Gdy się spieszysz, but się rozwiązuje. 👟'),
        h('li', null, 'Zgubiony klocek LEGO znajduje się… pod Twoją bosą stopą. 🦶'),
        h('li', null, 'Najlepsza kredka łamie się pierwsza. 🖍️'),
        h('li', null, 'Gdy tata mówi „to łatwa partia”, wtedy przegrywa. ♟️'))),
    h(Box, { t: '✍️ Wymyśl i narysuj SWOJE prawo Murphy’ego:', color: '#fff' },
      h('div', { className: 'grid2' },
        [1, 2].map((n) => h('div', { key: n }, h('div', { className: 'pbt' }, `Prawo ${n}: ______________________________`), h(Draw, { label: 'rysunek', hgt: 60 }))))),
    h(Box, { t: '👨‍👧 Zadanie rodzinne:', color: '#fff9db' }, 'Przy kolacji każdy opowiada swoją najśmieszniejszą wpadkę z tego tygodnia. Kto wymyśli najlepszy plan B?')),

  // 7
  h(Page, { icon: '🏆', title: '7. Dziennik dzielności', sub: 'Wpisuj, gdy coś pójdzie nie tak — i co z tym zrobiłaś', color: '#f08c00' },
    h('table', { className: 'journal' },
      h('thead', null, h('tr', null, h('th', null, 'Dzień'), h('th', null, 'Co poszło nie tak? 😬'), h('th', null, 'Jak się czułam? (1–5)'), h('th', null, 'Co zrobiłam? 💪'), h('th', null, 'Czego się nauczyłam? 💡'))),
      h('tbody', null, ['Pon', 'Wt', 'Śr', 'Czw', 'Pt', 'Sob', 'Nd'].map((d) => h('tr', { key: d }, h('td', null, d), h('td'), h('td'), h('td'), h('td'))))),
    h(Box, { t: '⭐ Za każdy wpis — gwiazdka! 7 gwiazdek = wspólna nagroda:', color: '#fff9db' },
      h('div', { className: 'stars' }, Array.from({ length: 7 }, (_, i) => h('span', { key: i }, '☆'))),
      h('p', null, 'Nasza nagroda: ________________________________________'))),

  // PARENT
  h(Page, { icon: '👨‍👧', title: 'Dla rodzica', sub: 'Jak korzystać z zeszytu (10–15 minut dziennie)', color: '#495057' },
    h(Box, { t: '📅 Plan na 1 tydzień' },
      h('ul', null,
        h('li', null, h('b', null, 'Dzień 1–3: '), 'po jednej historii (strony 1–3). Czytacie razem, potem rozmowa i zadanie.'),
        h('li', null, h('b', null, 'Dzień 4: '), 'ćwiczycie „Oddech smoka” — najlepiej gdy dziecko jest spokojne, żeby potem umiało go użyć w emocjach.'),
        h('li', null, h('b', null, 'Dzień 5–6: '), '„JESZCZE” i własne prawa Murphy’ego.'),
        h('li', null, h('b', null, 'Cały tydzień: '), 'dziennik dzielności — wpis wieczorem, 2 minuty.'))),
    h(Box, { t: '✅ 3 zasady, które działają', color: '#e6fcf5' },
      h('ol', null,
        h('li', null, h('b', null, 'Nazwij emocję, zanim zaczniesz naprawiać. '), '„Widzę, że jesteś zła, bo przegrałaś.” Dopiero potem: „Co możemy zrobić?”'),
        h('li', null, h('b', null, 'Chwal wysiłek i strategię, nie wynik. '), 'Zamiast „Jesteś mądra” → „Super, że sprawdziłaś, co atakuje mój goniec.”'),
        h('li', null, h('b', null, 'Pokazuj własne wpadki. '), 'Dziecko uczy się, patrząc, jak TY reagujesz na błąd. Mów na głos: „Ups, pomyliłem się. Plan B!”'))),
    h(Box, { t: '♟️ Połączenie z szachami', color: '#fff9db' },
      h('p', null, 'Szachy to idealny trening: przegrana jest szybka, jasna i bezpieczna. Po każdej przegranej partii zadaj 2 pytania:'),
      h('ol', null, h('li', null, '„Jak się czujesz? (termometr 1–5)”'), h('li', null, '„Który ruch był kluczowy? Co zagrasz następnym razem?”')),
      h('p', null, 'Celem nie jest, żeby dziecko nie czuło złości — tylko żeby wiedziało, co z nią zrobić.'))));

const Tip = ({ children }) => h('div', { className: 'tip' }, '💡 ', children);

const css = `
@page { size: A4; margin: 11mm; }
* { box-sizing: border-box; }
body { font-family: 'DejaVu Sans', sans-serif; color: #222; margin: 0; font-size: 11.5pt; line-height: 1.4; }
.page { page-break-after: always; }
.page:last-child { page-break-after: auto; }
.cover { text-align: center; padding-top: 8mm; }
.cbig { font-size: 80pt; line-height: 1; }
h1 { font-size: 28pt; color: #e8590c; margin: 4mm 0 2mm; }
.csub { font-size: 13pt; color: #555; margin: 0 0 6mm; }
.law { background: #fff4e6; border: 3px dashed #e8590c; border-radius: 16px; padding: 6mm; margin: 0 15mm 8mm; }
.lawt { font-size: 11pt; color: #666; } .lawq { font-size: 15pt; font-style: italic; margin: 2mm 0; } .lawa { font-size: 13pt; }
.name { font-size: 13pt; margin-bottom: 8mm; } .nline { display: inline-block; width: 80mm; border-bottom: 2px solid #333; }
.toc { text-align: left; display: inline-block; background: #f6f0ff; border-radius: 12px; padding: 4mm 10mm; font-size: 12pt; line-height: 1.8; }
.phead { display: flex; align-items: center; gap: 4mm; border-bottom: 4px solid; padding-bottom: 2mm; margin-bottom: 4mm; }
.picon { font-size: 30pt; } h2 { margin: 0; font-size: 20pt; } .psub { color: #666; font-size: 10.5pt; }
.story { background: #f8f9fa; border-left: 5px solid #adb5bd; border-radius: 6px; padding: 2mm 5mm; font-size: 12.5pt; margin-bottom: 4mm; }
.story p { margin: 2mm 0; }
.box { border-radius: 12px; padding: 3mm 5mm; margin-bottom: 4mm; border: 1.5px solid #e9ecef; }
.bt { font-weight: bold; margin-bottom: 2mm; }
.box ol, .box ul { margin: 1mm 0; padding-left: 6mm; } .box li { margin: 1.5mm 0; }
.thermo { display: flex; gap: 2mm; }
.tcell { flex: 1; text-align: center; border-radius: 10px; padding: 2mm; border: 2px solid #ccc; }
.te { font-size: 22pt; } .tt { font-size: 9pt; }
.sort { display: flex; gap: 4mm; align-items: center; }
.cloud { width: 42mm; min-height: 60mm; border-radius: 40px; display: flex; flex-direction: column; justify-content: center; text-align: center; font-weight: bold; padding: 3mm; }
.cloud.green { background: #d3f9d8; border: 3px solid #2b8a3e; } .cloud.red { background: #ffe3e3; border: 3px solid #c92a2a; }
.small { font-weight: normal; font-size: 9pt; margin-top: 2mm; }
.items { flex: 1; display: flex; flex-direction: column; gap: 2mm; }
.chip { background: #fff; border: 2px solid #ced4da; border-radius: 20px; padding: 1.5mm 3mm; text-align: center; font-size: 10.5pt; }
.chips { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 3mm; } .chip.big { padding: 3mm; }
.tip { background: #fff9db; border-radius: 10px; padding: 3mm 4mm; font-weight: bold; }
.grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 4mm; }
.pb { border: 2px solid #a5d8ff; border-radius: 12px; padding: 3mm; min-height: 62mm; background: #fff; }
.pbt { font-size: 10.5pt; margin-bottom: 2mm; } .pbd { color: #1971c2; font-weight: bold; }
.draw { border: 2px dashed #adb5bd; border-radius: 12px; display: flex; align-items: flex-end; justify-content: center; color: #aaa; font-size: 9pt; padding: 2mm; background: #fff; }
.steps { display: flex; gap: 3mm; margin-bottom: 4mm; }
.step { flex: 1; text-align: center; background: #ebfbee; border-radius: 14px; padding: 3mm; border: 2px solid #8ce99a; }
.se { font-size: 28pt; } .sn { display: inline-block; background: #2b8a3e; color: #fff; border-radius: 50%; width: 7mm; height: 7mm; line-height: 7mm; font-weight: bold; margin: 1mm 0; }
.step b { display: block; } .sd { font-size: 9.5pt; color: #444; margin-top: 1mm; }
.match { display: flex; justify-content: space-between; gap: 25mm; }
.mcol { flex: 1; display: flex; flex-direction: column; gap: 3mm; }
.mi { border-radius: 10px; padding: 2.5mm 3mm; font-size: 10.5pt; }
.mi.stop { background: #ffe3e3; text-align: right; } .mi.go { background: #d3f9d8; }
.laws li { margin: 2mm 0; font-size: 12pt; }
.journal { width: 100%; border-collapse: collapse; margin-bottom: 5mm; }
.journal th { background: #fff4e6; font-size: 9.5pt; padding: 2mm; border: 1.5px solid #ffc078; }
.journal td { border: 1.5px solid #ffc078; height: 24mm; padding: 2mm; vertical-align: top; font-weight: bold; }
.journal td:first-child { width: 13mm; text-align: center; vertical-align: middle; }
.stars { font-size: 30pt; color: #f08c00; letter-spacing: 6mm; text-align: center; }
`;
fs.writeFileSync(__dirname + '/oops.html', `<!DOCTYPE html><html lang="pl"><head><meta charset="utf-8"><style>${css}</style></head><body>${renderToStaticMarkup(h(Doc))}</body></html>`);
console.log('ok');
