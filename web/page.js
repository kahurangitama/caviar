// The page shows the store from the files that the phone reads: 2/en.txt, 2/uk.txt and 2/media. Publishing an app changes the page too.
import { unpack } from './lzma.js';

const $ = id => document.getElementById(id);
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };

const EN = {
  tabs: ['All', 'Games', 'Media', 'Office', 'Tools', 'Internet', 'Other', 'Extensions'],
  perms: ['draws straight to the display', 'camera', 'Bluetooth', 'microphone', 'internet'],
  count: (n, s) => `${n} packages, ${s} all together`, net: s => `Net weight ${s}`,
  version: 'Version', size: 'Size', needs: 'Needs', speaks: 'Languages', asks: 'Asks for', nothing: 'nothing', mb: 'MB', kb: 'KB',
  get: s => `Download, ${s}`, none: 'Nothing found. Try another word or category.', fail: 'The list did not load. Reload the page, or take the packages from the folder 2/apps on GitHub.',
  shot: (a, n) => `${a}, picture ${n}`, find: 'Search', close: 'Close', other: 'Українською', otherCode: 'uk', title: document.title,
};
const UK = {
  tabs: ['Усі', 'Ігри', 'Медіа', 'Офіс', 'Інструменти', 'Інтернет', 'Інше', 'Розширення'],
  perms: ['малює прямо на екран', 'камера', 'Bluetooth', 'мікрофон', 'інтернет'],
  count: (n, s) => `Пакетів: ${n}, разом ${s}`, net: s => `Маса нетто ${s}`,
  version: 'Версія', size: 'Розмір', needs: 'Потрібна', speaks: 'Мови', asks: 'Просить доступ', nothing: 'не потрібен', mb: 'МБ', kb: 'КБ',
  get: s => `Завантажити, ${s}`, none: 'Нічого не знайдено. Спробуйте інше слово чи категорію.', fail: 'Список не завантажився. Оновіть сторінку або візьміть пакети в теці 2/apps на GitHub.',
  shot: (a, n) => `${a}, знімок ${n}`, find: 'Пошук', close: 'Закрити', other: 'In English', otherCode: 'en', title: "Caviar, магазин застосунків LOSOS'",
  navApps: 'Застосунки', navInstall: 'Встановлення', navMake: 'Свій застосунок',
  h1: 'Застосунки для телефонів зі справжніми кнопками',
  lead: "Caviar – це магазин застосунків LOSOS'. Кожен застосунок – один маленький підписаний файл. Встановіть його з телефона або скопіюйте на картку пам'яті.",
  browse: 'До застосунків', what: "Що таке LOSOS'?",
  ember: '3D-підземелля для телефона на 208 МГц. Рельєфний камінь, світло для кожного пікселя, справжні тіні й живий вогонь у файлі, меншому за одне фото зі смартфона.',
  look: 'Про Emberdeep', all: 'Усе, що є в банці', wait: 'Завантажую список…',
  air: 'Через інтернет', card: "Через картку пам'яті", make: 'Зробіть свій застосунок',
  air1: "Відкрийте Кав'яр у меню телефона. Він завантажить список через мобільний інтернет.",
  air2: 'Виберіть застосунок і натисніть «Встановити». Не закривайте сторінку до кінця.',
  air3: 'Телефон перевірить підпис, і застосунок з\'явиться в меню.',
  airNote: "На телефоні має бути правильна дата, інакше захищене з'єднання не відкриється. Перерване завантаження продовжиться наступного разу.",
  card1: 'Відкрийте застосунок на цій сторінці й завантажте його файл .cvr.',
  card2: 'Скопіюйте файл у теку «apps» на картці.',
  card3: 'Вставте картку в телефон. Застосунок уже в меню.',
  cardNote: "Мови, T9 і шпалери кладіть у теку «ext». Підпис файлів, які ви копіюєте самі, телефон не перевіряє, тож беріть їх лише тут.",
  makeText: "Застосунки – це машинний код ARM у форматі .cvr. Їх пишуть на Rust з набором із репозиторію LOSOS'. Симулятор запускає їх на комп'ютері ще до телефона. Щоб користуватися камерою, мікрофоном, Bluetooth чи інтернетом, застосунок мусить спитати дозволу.",
  l1: 'Що система дає застосункам', l2: 'Формат .cvr', l3: 'Код цих застосунків', l4: 'Повідомити про проблему',
  foot: 'Слова T9: FrequencyWords (CC BY-SA 4.0) і словники LibreOffice (українська: MPL 1.1). Шрифт написів: Exo 2 (OFL).',
};
const HEAD = { get: 'Два шляхи на телефон' }; // the key `get` is also a sentence of the dialog
for (const e of document.querySelectorAll('[data-t]')) e.dataset.en = e.textContent;

let lang = 'en', T = EN, apps = [], tab = 0, open = null;
const asked = new URLSearchParams(location.search).get('lang');
try { lang = ['en', 'uk'].includes(asked) ? asked : localStorage.getItem('lang') || (navigator.language.startsWith('uk') ? 'uk' : 'en'); } catch { /* no storage: English */ }

const size = b => b < 1e6 ? `${Math.round(b / 1000)} ${T.kb}` : `${(b / 1e6).toLocaleString(lang, { maximumFractionDigits: 1 })} ${T.mb}`;
const names = codes => codes.map(c => new Intl.DisplayNames(lang, { type: 'language' }).of(c)).join(', ');

/** The rows of a list, as in os/store/src/list.rs. */
function parse(text) {
  const lines = text.split('\n');
  if (!lines[0].startsWith('CAVIAR 2 ') || !lines.includes('end')) throw Error('not a list');
  return lines.slice(1, lines.indexOf('end')).map(l => {
    const [id, version, os, bytes, perms, kind, category, langs, , shots, , name, about] = l.split('\t');
    if (!/^[a-z0-9._-]+$/.test(id) || !/^[0-9.]+$/.test(version)) throw Error('bad row');
    return { id, key: id.split('.').pop(), version, os, bytes: +bytes, perms: parseInt(perms, 16), group: +kind ? 7 : +category ? +category : 6, langs: langs ? langs.split(',') : [], shots: +shots, name, about };
  });
}
const lists = {};
const list = l => lists[l] ??= fetch(`2/${l}.txt`, { cache: 'no-cache' }).then(r => { if (!r.ok) throw Error(r.status); return r.text(); }).then(parse);

const files = {};
const bytes = name => fetch(`2/media/${name}.bin`).then(r => { if (!r.ok) throw Error(r.status); return r.arrayBuffer(); });
const load = name => files[name] ??= bytes(name).catch(() => new Promise(go => setTimeout(go, 1500)).then(() => bytes(name))).then(b => unpack(new Uint8Array(b)));

/** RGB565, with alpha after it if `alpha` is given, onto a canvas. */
function paint(canvas, px, w, h, alpha) {
  canvas.width = w; canvas.height = h;
  const to = canvas.getContext('2d'), img = to.createImageData(w, h), d = img.data;
  for (let i = 0; i < w * h; i++) {
    const c = px[2 * i] | px[2 * i + 1] << 8, r = c >> 11, g = c >> 5 & 63, b = c & 31;
    d.set([r << 3 | r >> 2, g << 2 | g >> 4, b << 3 | b >> 2, alpha ? alpha[i] : 255], 4 * i);
  }
  to.putImageData(img, 0, 0);
  return canvas;
}
const ICON = 48 * 48 * 3, THUMB = 120 * 160 * 2;
const icons = {};
/** Address of the icon, or null if the package has none. */
const icon = a => icons[a.id] ??= load(`${a.id}-${a.version}`).then(b => {
  const alpha = b.subarray(48 * 48 * 2, ICON);
  return alpha.some(v => v) ? paint(document.createElement('canvas'), b, 48, 48, alpha).toDataURL() : null;
}).catch(() => null);
/** A picture: the thumbnail first, then the whole. */
function shot(a, n) {
  const c = el('canvas', { width: 240, height: 320, role: 'img', ariaLabel: T.shot(a.name, n) });
  const whole = load(`${a.id}-${a.version}-${n}`).then(b => { paint(c, b, 240, 320); c.done = true; }).catch(() => {});
  load(`${a.id}-${a.version}`).then(b => { if (!c.done) paint(c, b.subarray(ICON + (n - 1) * THUMB), 120, 160); }).catch(() => {});
  c.ready = whole;
  return c;
}
const blank = a => el('i', { className: 'blank', textContent: a.langs[0] ? a.langs[0].toUpperCase() : a.name[0] });

function show(a) {
  open = a;
  $('boxName').textContent = a.name;
  $('boxSub').textContent = T.tabs[a.group];
  $('boxAbout').textContent = a.about;
  $('boxIcon').hidden = true;
  icon(a).then(u => { if (u && open === a) { $('boxIcon').src = u; $('boxIcon').hidden = false; } });
  $('shots').replaceChildren(...Array.from({ length: a.shots }, (_, i) => shot(a, i + 1)));
  const asks = T.perms.filter((_, i) => a.perms >> i & 1).join(', ') || T.nothing;
  const rows = [[T.version, a.version], [T.size, size(a.bytes)], [T.needs, `LOSOS' ${a.os}`], a.langs.length && [T.speaks, names(a.langs)], a.group < 7 && [T.asks, asks]];
  $('facts').replaceChildren(...rows.filter(Boolean).map(([k, v]) => el('div', {}, el('dt', { textContent: k }), el('dd', { textContent: v }))));
  $('get').textContent = T.get(size(a.bytes));
  $('get').href = `2/apps/${a.id}-${a.version}.cvr`;
  if (!$('box').open) $('box').showModal();
  history.replaceState(null, '', `#app-${a.key}`);
}
$('box').addEventListener('close', () => { open = null; history.replaceState(null, '', location.pathname + location.search); });
$('box').addEventListener('click', e => { if (e.target === $('box')) $('box').close(); });
const fromAddress = () => { const a = apps.find(a => location.hash === `#app-${a.key}`); if (a) show(a); };
addEventListener('hashchange', fromAddress);

function drawList() {
  const word = $('find').value.trim().toLowerCase();
  const found = apps.filter(a => (!tab || a.group === tab) && `${a.name} ${a.about}`.toLowerCase().includes(word));
  $('list').replaceChildren(...found.map(a => {
    const pic = blank(a);
    icon(a).then(u => { if (u) pic.replaceWith(el('img', { className: 'icon', src: u, alt: '' })); });
    const b = el('button', { type: 'button', onclick: () => show(a) }, pic, el('b', { textContent: a.name }), el('span', { textContent: a.about }), el('small', { textContent: `${a.version}, ${size(a.bytes)}` }));
    return el('li', {}, b);
  }));
  if (!found.length) $('list').append(el('li', { className: 'note', textContent: T.none }));
}
function drawTabs() {
  $('tabs').replaceChildren(...T.tabs.map((name, i) => [name, i]).filter(([, i]) => !i || apps.some(a => a.group === i)).map(([textContent, i]) => {
    const b = el('button', { type: 'button', textContent, onclick: () => { tab = i; for (const o of $('tabs').children) o.ariaPressed = o === b; drawList(); } });
    b.ariaPressed = i === tab;
    return b;
  }));
}

/** The small roe: rows with a little disorder, always the same. */
function fillTin() {
  let seed = 7;
  const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647 - .5;
  let s = '';
  for (let y = 58, row = 0; y < 545; y += 17, row++)
    for (let x = 58 + row % 2 * 10; x < 545; x += 20)
      if (Math.hypot(x - 300, y - 300) < 246) s += `<use href="#roe" x="${(x + rnd() * 7).toFixed(1)}" y="${(y + rnd() * 7).toFixed(1)}"/>`;
  $('eggs').innerHTML = s;
}
/** The large roe: one for each package, in the spiral of a sunflower. */
function fillBalls() {
  $('balls').replaceChildren(...apps.map((a, i) => {
    const far = 34.5 * Math.sqrt((i + .5) / apps.length), turn = i * 2.39996;
    const b = el('a', { className: 'ball', href: `#app-${a.key}`, title: a.name, tabIndex: -1 });
    b.style.left = `${50 + far * Math.cos(turn)}%`;
    b.style.top = `${50 + far * Math.sin(turn)}%`;
    icon(a).then(src => b.append(src ? el('img', { src, alt: a.name }) : (a.langs[0] || a.name[0]).toUpperCase()));
    return b;
  }));
}

async function speak(l) {
  lang = l; T = l === 'uk' ? UK : EN;
  document.documentElement.lang = l;
  document.title = T.title;
  for (const e of document.querySelectorAll('[data-t]')) e.textContent = l === 'uk' ? HEAD[e.dataset.t] || UK[e.dataset.t] : e.dataset.en;
  $('lang').textContent = T.other; $('lang').lang = T.otherCode;
  $('find').placeholder = $('find').ariaLabel = T.find;
  document.querySelector('.x').ariaLabel = T.close;
  try { apps = await list(l); } catch { delete lists[l]; $('list').replaceChildren(el('li', { className: 'note', textContent: T.fail })); return; }
  const sum = size(apps.reduce((n, a) => n + a.bytes, 0));
  $('count').textContent = T.count(apps.length, sum);
  $('net').textContent = T.net(sum);
  drawTabs(); drawList();
  if (open) show(apps.find(a => a.id === open.id));
}
$('lang').onclick = () => { const l = lang === 'uk' ? 'en' : 'uk'; try { localStorage.setItem('lang', l); } catch { /* only this visit */ } speak(l); };
$('find').oninput = drawList;

fillTin();
await speak(lang);
fillBalls();
const star = apps.find(a => a.key === 'ember' && a.shots >= 3);
if (star) {
  $('star').hidden = false;
  icon(star).then(u => u ? $('starIcon').src = u : $('starIcon').remove());
  $('trio').append(...[1, 2, 3].map(n => shot(star, n)));
  $('starOpen').onclick = () => show(apps.find(a => a.id === star.id));
}
fromAddress();
