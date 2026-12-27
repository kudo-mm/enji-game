"use strict";
/* 園児向け学習ゲームの共通部品。
   各回の index.html は、この後に EP.start({...}) を呼ぶだけでよい。 */

/* ---------- 文の整形：カタカナに自動でふりがなを付ける ---------- */
const hira = s => s.replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60));
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const ruby = s => esc(s).replace(/[ァ-ヶ][ァ-ヶー]*/g, m => `<ruby>${m}<rt>${hira(m)}</rt></ruby>`);

/* ---------- 絵の部品（貼り絵ふう）。座標は 800×400 の画面 ---------- */
const INK = '#1f2a44', BLUE = '#1f5fa8', RED = '#d6453d', GREEN = '#3a9d6e', GOLD = '#f6b81a', PAPER = '#fffaf0', COLD = '#a9d3ee', WARM = '#f7c59f';
const G = (x, y, s, inner, cut = true) => `<g ${cut ? 'class="cut" ' : ''}transform="translate(${x},${y}) scale(${s})">${inner}</g>`;
const mouthPath = (mood, y = 24) => mood === 'sad' || mood === 'angry' || mood === 'cry' ? `M-13 ${y + 10} Q0 ${y - 2} 13 ${y + 10}` : mood === 'oh' ? `M-7 ${y + 4} a7 8 0 1 0 14 0 a7 8 0 1 0 -14 0` : `M-14 ${y} Q0 ${y + 16} 14 ${y}`;
const brows = mood => mood === 'sad' ? `<path d="M-36 -28 l18 6 M36 -28 l-18 6" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>` : mood === 'angry' ? `<path d="M-36 -22 l18 -8 M36 -22 l-18 -8" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>` : '';

function bear(x, y, s, mood = 'happy', hat = true){
  return G(x, y, s, `
    <ellipse cx="0" cy="125" rx="72" ry="80" fill="#a9713f"/><path d="M-45 80 h90 v110 h-90z" fill="${PAPER}"/>
    <circle cx="-48" cy="-48" r="23" fill="#a9713f"/><circle cx="48" cy="-48" r="23" fill="#a9713f"/>
    <circle cx="-48" cy="-48" r="11" fill="#e8c9a0"/><circle cx="48" cy="-48" r="11" fill="#e8c9a0"/>
    <circle cx="0" cy="0" r="66" fill="#a9713f"/><ellipse cx="0" cy="20" rx="31" ry="24" fill="#e8c9a0"/>
    <ellipse cx="0" cy="8" rx="10" ry="7" fill="${INK}"/>
    <circle cx="-24" cy="-10" r="6.5" fill="${INK}"/><circle cx="24" cy="-10" r="6.5" fill="${INK}"/>
    <path d="${mouthPath(mood)}" fill="${mood === 'oh' ? INK : 'none'}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>${brows(mood)}
    ${mood === 'cry' ? `<path d="M-30 4 q-8 14 0 20 q8 -6 0 -20z M30 4 q-8 14 0 20 q8 -6 0 -20z" fill="#7cc4e8"/>` : ''}
    ${hat ? `<path d="M-36 -58 h72 v-30 h-72z" fill="${PAPER}"/><circle cx="-26" cy="-92" r="20" fill="${PAPER}"/><circle cx="0" cy="-100" r="24" fill="${PAPER}"/><circle cx="26" cy="-92" r="20" fill="${PAPER}"/>` : ''}`);
}
function cat(x, y, s, mood = 'happy', body = true){
  return G(x, y, s, `
    ${body ? `<ellipse cx="0" cy="120" rx="62" ry="76" fill="#f2a65a"/><path d="M-40 78 h80 v100 h-80z" fill="#3f7fae"/>` : ''}
    <path d="M-60 -22 l8 -58 l44 34z M60 -22 l-8 -58 l-44 34z" fill="#f2a65a"/><circle cx="0" cy="0" r="62" fill="#f2a65a"/>
    <path d="M-60 -34 q60 -22 120 0 l-3 -20 q-57 -22 -114 0z" fill="${PAPER}"/>
    <circle cx="-22" cy="-4" r="6.5" fill="${INK}"/><circle cx="22" cy="-4" r="6.5" fill="${INK}"/><path d="M-6 10 h12 l-6 8z" fill="${RED}"/>
    <path d="${mouthPath(mood, 22)}" fill="${mood === 'oh' ? INK : 'none'}" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M-34 14 l-34 -6 M-34 22 l-34 8 M34 14 l34 -6 M34 22 l34 8" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>${brows(mood)}`);
}
function rabbit(x, y, s, mood = 'happy', body = true){
  return G(x, y, s, `
    ${body ? `<ellipse cx="0" cy="120" rx="58" ry="76" fill="${PAPER}"/><path d="M-38 80 h76 v96 h-76z" fill="#e889a6"/>` : ''}
    <ellipse cx="-26" cy="-88" rx="17" ry="52" fill="${PAPER}"/><ellipse cx="26" cy="-88" rx="17" ry="52" fill="${PAPER}"/>
    <ellipse cx="-26" cy="-88" rx="8" ry="36" fill="#f6c1cf"/><ellipse cx="26" cy="-88" rx="8" ry="36" fill="#f6c1cf"/>
    <circle cx="0" cy="0" r="60" fill="${PAPER}"/>
    <circle cx="-22" cy="-6" r="6.5" fill="${INK}"/><circle cx="22" cy="-6" r="6.5" fill="${INK}"/><ellipse cx="0" cy="10" rx="7" ry="5" fill="#e889a6"/>
    <path d="${mouthPath(mood, 22)}" fill="${mood === 'oh' ? INK : 'none'}" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>${brows(mood)}`);
}
function fox(x, y, s, mood = 'happy', body = true){
  return G(x, y, s, `
    ${body ? `<ellipse cx="0" cy="120" rx="58" ry="76" fill="#e58a2e"/><path d="M-38 80 h76 v96 h-76z" fill="${GREEN}"/>` : ''}
    <path d="M-62 -10 l4 -72 l52 40z M62 -10 l-4 -72 l-52 40z" fill="#e58a2e"/><path d="M-52 -34 l3 -30 l22 18z M52 -34 l-3 -30 l-22 18z" fill="${INK}"/>
    <path d="M-64 -8 q64 -58 128 0 q-20 66 -64 74 q-44 -8 -64 -74z" fill="#e58a2e"/>
    <path d="M-38 22 q38 -14 76 0 q-14 36 -38 44 q-24 -8 -38 -44z" fill="${PAPER}"/>
    <circle cx="-24" cy="-6" r="6.5" fill="${INK}"/><circle cx="24" cy="-6" r="6.5" fill="${INK}"/><ellipse cx="0" cy="26" rx="8" ry="6" fill="${INK}"/>
    <path d="${mouthPath(mood, 36)}" fill="${mood === 'oh' ? INK : 'none'}" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>${brows(mood)}`);
}
function crow(x, y, s, mood){
  return G(x, y, s, `
    <path d="M-50 10 l-55 -5 l40 35z" fill="#16182a"/><ellipse cx="0" cy="10" rx="58" ry="46" fill="#2b2d42"/><ellipse cx="-10" cy="16" rx="36" ry="24" fill="#16182a"/>
    <circle cx="42" cy="-40" r="31" fill="#2b2d42"/><path d="M68 -50 l42 12 l-42 10z" fill="${GOLD}"/>
    <circle cx="50" cy="-48" r="9" fill="${PAPER}"/><circle cx="${mood === 'shy' ? 48 : 53}" cy="${mood === 'shy' ? -45 : -48}" r="4" fill="${INK}"/>
    <path d="M-10 54 v26 M14 54 v26" stroke="${GOLD}" stroke-width="6" stroke-linecap="round"/>
    ${mood === 'shy' ? `<path d="M8 -82 q-10 16 0 22 q10 -6 0 -22z" fill="#7cc4e8"/>` : ''}`);
}
const coin = (x, y, r = 20) => `<g><circle cx="${x}" cy="${y}" r="${r}" fill="${GOLD}" stroke="#c98a00" stroke-width="${r * .22}"/><circle cx="${x}" cy="${y}" r="${r * .45}" fill="none" stroke="#c98a00" stroke-width="${r * .14}"/></g>`;
function tag(x, y, n){
  const w = 44 + n * 34; let c = '';
  for (let i = 0; i < n; i++) c += coin(x - w / 2 + 40 + i * 34, y, 14);
  return `<g class="cut"><path d="M${x - w / 2} ${y - 30} h${w} v60 h${-w} l-22 -30z" fill="${PAPER}"/></g>${c}`;
}
const bread = (x, y, s = 1) => G(x, y, s, `<ellipse cx="0" cy="0" rx="30" ry="19" fill="#d9963a"/><path d="M-14 -8 l6 14 M-2 -10 l6 16 M10 -8 l6 14" stroke="#fbe2ad" stroke-width="4" stroke-linecap="round"/>`, false);
const carrot = (x, y, s = 1) => G(x, y, s, `<path d="M0 -30 l-14 -24 M0 -30 v-30 M0 -30 l14 -24" stroke="${GREEN}" stroke-width="8" stroke-linecap="round"/><path d="M-16 -30 q16 -10 32 0 l-11 62 q-5 10 -10 0z" fill="#f08a24"/>`, false);
const cucumber = (x, y, s = 1, bent = false) => G(x, y, s, bent ? `<path d="M-50 -22 Q0 44 50 -22" fill="none" stroke="${GREEN}" stroke-width="28" stroke-linecap="round"/>` : `<rect x="-62" y="-14" width="124" height="28" rx="14" fill="${GREEN}"/>`, false);
const cucSlice = (x, y, s = 1) => G(x, y, s, `<circle r="30" fill="#23704c"/><circle r="24" fill="#d5ecb4"/>${[0, 1, 2, 3, 4, 5].map(i => `<ellipse cx="${11 * Math.cos(i * 1.047)}" cy="${11 * Math.sin(i * 1.047)}" rx="3" ry="5" fill="${PAPER}" transform="rotate(${i * 60 + 90} ${11 * Math.cos(i * 1.047)} ${11 * Math.sin(i * 1.047)})"/>`).join('')}`, false);
const star = (x, y, r, color = GOLD) => { let p = ''; for (let i = 0; i < 10; i++){ const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; p += `${x + q * Math.cos(a)},${y + q * Math.sin(a)} `; } return `<polygon points="${p}" fill="${color}"/>`; };
const cup = (x, y, s = 1, fancy = false) => G(x, y, s, `<path d="M-34 -46 h68 l-9 92 h-50z" fill="${PAPER}" stroke="${INK}" stroke-width="5"/><path d="M-30 -16 h60 l-6 58 h-48z" fill="#b9793a"/>${fancy ? `<path d="M-32 -6 h64 l-3 34 h-58z" fill="${RED}"/>${star(0, 11, 15)}<path d="M-52 -60 l10 10 M52 -60 l-10 10 M0 -76 v14" stroke="${GOLD}" stroke-width="6" stroke-linecap="round"/>` : ''}`);
const block = (x, y, w, h, color) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${color}"/>`;
const tri = (x, y, w, h, color) => `<path d="M${x} ${y + h} h${w} l${-w / 2} ${-h}z" fill="${color}"/>`;
const sandglass = (x, y, s = 1) => G(x, y, s, `<path d="M-30 -50 h60 M-30 50 h60" stroke="#8a4b2a" stroke-width="10" stroke-linecap="round"/><path d="M-24 -44 h48 q0 30 -18 44 q18 14 18 44 h-48 q0 -30 18 -44 q-18 -14 -18 -44z" fill="#dff1f7" stroke="${INK}" stroke-width="4"/><path d="M-16 44 q16 -30 32 0z" fill="${GOLD}"/><path d="M0 -4 v30" stroke="${GOLD}" stroke-width="4"/>`);
const book = (x, y, s, color, mark = '') => G(x, y, s, `<rect x="-34" y="-46" width="68" height="92" rx="6" fill="${color}"/><rect x="-34" y="-46" width="12" height="92" fill="rgba(31,42,68,.25)"/><text x="6" y="14" text-anchor="middle" font-size="40" style="fill:${PAPER}">${mark}</text>`);
const train = (x, y, s = 1, color = BLUE) => G(x, y, s, `<rect x="-60" y="-34" width="120" height="56" rx="12" fill="${color}"/><rect x="-46" y="-22" width="26" height="22" rx="4" fill="${PAPER}"/><rect x="-12" y="-22" width="26" height="22" rx="4" fill="${PAPER}"/><rect x="22" y="-22" width="26" height="22" rx="4" fill="${PAPER}"/><circle cx="-34" cy="26" r="11" fill="${INK}"/><circle cx="34" cy="26" r="11" fill="${INK}"/>`, false);
const tablet = (x, y, s, inner) => G(x, y, s, `<rect x="-150" y="-100" width="300" height="200" rx="18" fill="${INK}"/><rect x="-134" y="-84" width="268" height="168" rx="6" fill="#dff1f7"/>`) + G(x, y, s, inner, false);
const bin = (x, y, s = 1) => G(x, y, s, `<path d="M-38 -40 h76 l-8 90 h-60z" fill="#8793a6"/><rect x="-46" y="-54" width="92" height="16" rx="8" fill="#5c677d"/><path d="M-14 -22 v54 M14 -22 v54" stroke="#5c677d" stroke-width="6" stroke-linecap="round"/>`);
const truck = (x, y, s = 1) => G(x, y, s, `<rect x="-90" y="-50" width="120" height="80" rx="10" fill="#3f7fae"/><path d="M30 -24 h44 l22 26 v28 h-66z" fill="${PAPER}"/><rect x="42" y="-14" width="26" height="20" fill="#bfe0e6"/><circle cx="-50" cy="34" r="18" fill="${INK}"/><circle cx="60" cy="34" r="18" fill="${INK}"/>`);
const factory = (x, y, s = 1) => G(x, y, s, `<rect x="-90" y="-30" width="180" height="110" fill="#c9b7a0"/><rect x="40" y="-110" width="34" height="84" fill="#8793a6"/><circle cx="66" cy="-130" r="16" fill="${PAPER}"/><circle cx="88" cy="-152" r="22" fill="${PAPER}"/><rect x="-66" y="0" width="40" height="36" fill="${GOLD}"/><rect x="-10" y="0" width="40" height="36" fill="${GOLD}"/><path d="M-20 80 v-34 h40 v34z" fill="#8a4b2a"/>`);
const onion = (x, y, s = 1) => G(x, y, s, `<path d="M0 -44 q8 14 0 22" stroke="${GREEN}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M0 -26 q44 14 34 46 q-10 26 -34 26 q-24 0 -34 -26 q-10 -32 34 -46z" fill="#e8c27a"/><path d="M0 -20 q14 30 0 62 M-14 -8 q-6 26 2 48" stroke="#c99a4a" stroke-width="4" fill="none"/>`, false);
const kite = (x, y, s = 1) => G(x, y, s, `<path d="M0 -60 l44 50 l-44 70 l-44 -70z" fill="${RED}"/><path d="M0 -60 v120 M-44 -10 h88" stroke="${PAPER}" stroke-width="5"/><path d="M0 60 q20 20 0 40 q-20 20 0 40" stroke="${INK}" stroke-width="4" fill="none"/>`);
const sticker = (x, y, s = 1) => G(x, y, s, `<circle r="28" fill="${PAPER}" stroke="${BLUE}" stroke-width="6"/>${star(0, 1, 18)}`, false);
function shop(x, y, s = 1, sign = 'パンや', color = '#e4572e', goods = ''){
  let stripes = '';
  for (let i = 0; i < 6; i++) stripes += `<path d="M${-150 + i * 50} -70 h50 v38 q-25 24 -50 0z" fill="${i % 2 ? PAPER : color}"/>`;
  return G(x, y, s, `<rect x="-140" y="-60" width="280" height="200" fill="#f3d9a4"/><rect x="-150" y="-128" width="300" height="60" rx="8" fill="#8a4b2a"/>
    <text x="0" y="-84" text-anchor="middle" font-size="40" style="fill:${PAPER}">${sign}</text>${stripes}
    <rect x="-120" y="14" width="240" height="90" rx="6" fill="#dff1f7" stroke="#8a4b2a" stroke-width="7"/>${goods}`);
}
function bubble(x, y, w, h, t, size = 34){
  return `<g class="cut"><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${h / 2.4}" fill="${PAPER}"/></g><text x="${x}" y="${y + size * .36}" text-anchor="middle" font-size="${size}">${t}</text>`;
}
const txt = (x, y, t, size = 34, anchor = 'middle', color = INK) => `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" style="fill:${color}">${t}</text>`;
function arrow(x1, y1, x2, y2, color = INK){
  const a = Math.atan2(y2 - y1, x2 - x1), h = 20, p = t => `${x2 - h * Math.cos(a + t)},${y2 - h * Math.sin(a + t)}`;
  return `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${color}" stroke-width="9" stroke-linecap="round"/><path d="M${p(.5)} L${x2} ${y2} L${p(-.5)}" fill="none" stroke="${color}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`;
}
function sun(x, y, r = 38){
  return `<g class="cut"><circle cx="${x}" cy="${y}" r="${r}" fill="${GOLD}"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M${x + (r + 12) * Math.cos(i * .785)} ${y + (r + 12) * Math.sin(i * .785)} L${x + (r + 30) * Math.cos(i * .785)} ${y + (r + 30) * Math.sin(i * .785)}" stroke="${GOLD}" stroke-width="9" stroke-linecap="round"/>`).join('')}</g>`;
}
const rain = () => `<g class="cut"><ellipse cx="170" cy="70" rx="90" ry="38" fill="#8793a6"/><ellipse cx="560" cy="60" rx="110" ry="42" fill="#8793a6"/></g>` +
  [[120, 130], [170, 160], [220, 130], [500, 130], [560, 165], [620, 130], [380, 150]].map(([x, y]) => `<path d="M${x} ${y} l-10 30" stroke="#4d86b8" stroke-width="7" stroke-linecap="round"/>`).join('');
const bigQ = (x = 560, y = 250, size = 210) => txt(x, y, '？', size);
function frame(inner, sky = '#d9eef2', ground = '#8ccf9f'){
  return `<svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMid meet" role="img" aria-hidden="true"><defs><clipPath id="rc"><rect width="800" height="400" rx="22"/></clipPath></defs>
    <g clip-path="url(#rc)"><rect width="800" height="400" fill="${sky}"/><ellipse cx="400" cy="430" rx="560" ry="130" fill="${ground}"/>${inner}</g></svg>`;
}
function panel(inner, bg = '#e8e2f3'){
  return `<svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMid meet" role="img" aria-hidden="true"><rect width="800" height="400" rx="22" fill="${bg}"/><g class="cut"><rect x="40" y="30" width="720" height="340" rx="20" fill="${PAPER}"/></g>${inner}</svg>`;
}
const dog = (x, y, s = 1) => G(x, y, s, `<ellipse cx="0" cy="120" rx="64" ry="74" fill="#c9a06a"/><path d="M60 150 q50 -10 46 -60" stroke="#c9a06a" stroke-width="18" fill="none" stroke-linecap="round"/>
  <circle r="62" fill="#c9a06a"/><ellipse cx="-58" cy="6" rx="20" ry="44" fill="#8a5a34"/><ellipse cx="58" cy="6" rx="20" ry="44" fill="#8a5a34"/><ellipse cx="0" cy="22" rx="30" ry="22" fill="${PAPER}"/>
  <ellipse cx="0" cy="10" rx="10" ry="7" fill="${INK}"/><circle cx="-22" cy="-10" r="6.5" fill="${INK}"/><circle cx="22" cy="-10" r="6.5" fill="${INK}"/><path d="M-12 26 Q0 40 12 26" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/><path d="M-4 36 h8 v12 q-4 6 -8 0z" fill="#e889a6"/>`);
/* 丸い札を矢印でつなぐ（わけの つながり） */
const chips = (labels, y = 200, arrows = true) => labels.map((t, i) => { const n = labels.length, w = 700 / n, x = 50 + i * w, cw = w - 44, fs = n >= 4 ? 22 : n === 3 ? 27 : 30; return `<rect x="${x + 4}" y="${y - 45}" width="${cw}" height="90" rx="45" fill="${[WARM, COLD, '#cfe8c5', '#f6d98a'][i % 4]}"/>` + txt(x + 4 + cw / 2, y + fs * .36, t, fs) + (arrows && i < n - 1 ? arrow(x + w - 34, y, x + w - 4, y) : ''); }).join('');
/* 画面の定義を短く書く */
const pg = (ch, scene, lines, next, prev, o) => Object.assign({ ch, scene, lines, next, prev }, o || {});
const coinsHtml = n => (n > 0 ? '<span class="coin"></span>'.repeat(n) : '') + ` ${n}まい`;
const hudBox = (label, html) => `<div><span class="lbl">${ruby(label)}</span><span>${html}</span></div>`;
/* よく使う場面 */
const scRumor = (t, size = 36) => frame(crow(230, 240, 1.2) + bubble(540, 105, 480, 110, t, size));
const scQ = () => frame(crow(210, 240, 1.05) + bigQ());
const scShy = (t, size = 34) => frame(crow(230, 240, 1.2, 'shy') + bubble(540, 105, 480, 110, t, size));
const scTry = inner => panel(txt(400, 96, 'みんなで やって みよう', 44) + inner, '#fbe9b5');

/* ---------- 進行 ---------- */
const EP = { S: null, current: null, cfg: null };
const $ = id => document.getElementById(id);
function go(id){ EP.S.screen = id; render(); }
function run(t){ if (typeof t === 'function') t(); else if (t) go(t); }
function render(){
  try { speechSynthesis.cancel(); } catch (e) {}
  const cfg = EP.cfg, def = cfg.screens[EP.S.screen] || cfg.screens.title;
  const sc = EP.current = typeof def === 'function' ? def(EP.S.g) : def;
  $('scene').innerHTML = cfg.scenes[sc.scene](EP.S.g);
  $('hud').hidden = !sc.hud;
  $('hud').innerHTML = sc.hud ? sc.hud : '';
  [...$('chapters').children].forEach((li, i) => i === sc.ch ? li.setAttribute('aria-current', 'step') : li.removeAttribute('aria-current'));
  $('text').innerHTML = (sc.title ? `<h1>${ruby(sc.title)}</h1>` : '') + sc.lines.filter(Boolean).map(l => {
    if (l[0] === '？') return `<p class="ask">${ruby(l.slice(1))}</p>`;
    if (l[0] === '※') return `<p class="small">${ruby(l.slice(1))}</p>`;
    return `<p class="${l[0] === '「' ? 'say' : ''}">${ruby(l)}</p>`;
  }).join('');
  const acts = $('acts'); acts.innerHTML = '';
  const add = (label, cls, fn) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn ' + cls; b.innerHTML = ruby(label); b.addEventListener('click', fn); acts.appendChild(b); };
  if (sc.prev) add('まえへ', 'back', () => run(sc.prev));
  if (sc.choices) sc.choices.forEach(c => add(c.label, 'choice', c.act));
  else { const sp = document.createElement('span'); sp.className = 'sp'; acts.appendChild(sp); add(sc.nextLabel || 'つぎへ', 'next', () => run(sc.next)); }
}
const NOTE = '※こたえは ひとつ では ありません。';
/* 選択肢を「ラベルと値」の組から作る。選んだ値を g[key] に入れて次の画面へ。 */
const pickTo = (key, to, pairs) => pairs.map(([label, v]) => ({ label, act: () => { EP.S.g[key] = v; go(to); } }));

function guideHtml(g){
  const ul = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const table = (h, rows) => `<div class="tw"><table><tr>${h.map(x => `<th>${x}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table></div>`;
  return `<button type="button" class="close" id="closeGuide">とじる</button>
    <h2>先生へ（進め方と監修のためのメモ）</h2><p>${g.intro}</p>
    <h3>ねらい</h3>${ul(g.aims)}
    <h3>画面の進め方</h3>${ul(['大きな画面に映し、先生が操作します。文は先生が読むか、「よんで もらう」を押します（端末によっては音声が出ません）。', '選ぶ場面では、手を挙げてもらってクラスで1つに決めます。少数の意見も「どうしてそう思ったの」と聞いてください。', 'キーボードの → で次へ、← で前へ進めます。'])}
    <h3>実物での体験（「やって みよう」の画面で止めて行います）</h3><p><b>用意するもの</b></p>${ul(g.prep)}<p><b>やり方</b></p><ol>${g.steps.map(x => `<li>${x}</li>`).join('')}</ol>${g.care ? `<p><b>気をつけること</b></p>${ul(g.care)}` : ''}
    <h3>お話と本来の内容の対応</h3>${table(['お話の中', '本来の内容'], g.map)}
    <h3>問いの種類</h3>${table(['場面', '扱い'], g.questions)}
    <h3>簡単にしたところ（実際との違い）</h3>${ul(g.diffs)}
    <h3>出典について</h3><p>${g.sourceNote}</p>${g.sources && g.sources.length ? ul(g.sources.map(s => `${s.t}<br><a href="${s.u}">${s.u}</a>`)) : ''}`;
}

EP.start = function(cfg){
  EP.cfg = cfg;
  const ch = cfg.chapters || ['おはなし', 'たしかめよう', 'かんがえよう', 'ほんとうの せかい'];
  document.body.innerHTML = `<header class="bar"><ol class="chapters" id="chapters">${ch.map(c => `<li>${c}</li>`).join('')}</ol>
    <button type="button" id="speak">よんで もらう</button><button type="button" id="restart">さいしょから</button>
    <a href="../index.html">もくじ</a><button type="button" id="openGuide">先生へ</button></header>
    <main class="stage"><div class="scene" id="scene"></div><div class="hud" id="hud" hidden></div><div class="text" id="text" aria-live="polite"></div><div class="acts" id="acts"></div></main>
    <dialog id="guide">${guideHtml(cfg.guide)}</dialog>`;
  const fresh = () => ({ screen: 'title', g: cfg.newState ? cfg.newState() : {} });
  EP.S = fresh();
  EP.reset = () => { EP.S = fresh(); render(); };
  addEventListener('keydown', e => {
    const c = EP.current; if ($('guide').open || !c) return;
    if (e.key === 'ArrowRight' && !c.choices) { e.preventDefault(); run(c.next); }
    if (e.key === 'ArrowLeft' && c.prev) { e.preventDefault(); run(c.prev); }
  });
  $('restart').addEventListener('click', EP.reset);
  $('openGuide').addEventListener('click', () => $('guide').showModal());
  $('closeGuide').addEventListener('click', () => $('guide').close());
  if (!('speechSynthesis' in window)) $('speak').hidden = true;
  $('speak').addEventListener('click', () => {
    try {
      speechSynthesis.cancel();
      const c = EP.current, t = [c.title || '', ...c.lines.filter(Boolean)].map(l => hira(l.replace(/^[？※]/, ''))).join('。').replace(/\s+/g, '');
      const u = new SpeechSynthesisUtterance(t); u.lang = 'ja-JP'; u.rate = .85; speechSynthesis.speak(u);
    } catch (e) {}
  });
  render();
  /* 動作確認用：アドレスの末尾に #scenes を付けると、すべての絵を一覧で表示する */
  if (location.hash === '#scenes'){
    const list = Object.keys(cfg.scenes).map(k => [k, fresh().g]).concat((cfg.debugStates || []).map(([k, st]) => [k, Object.assign(fresh().g, st)]));
    document.body.style.cssText = 'display:block;overflow:auto;font-size:16px;padding:8px';
    document.body.innerHTML = '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px">' + list.map(([k, st]) => `<div><div>${k}</div>${cfg.scenes[k](st).replace(/id="rc"/, `id="rc${Math.random()}"`).replace(/url\(#rc\)/, 'none')}</div>`).join('') + '</div>';
    return;
  }
  /* 動作確認用：アドレスの末尾に #selftest を付けると、選択肢をでたらめに選んで最後まで通す */
  if (location.hash === '#selftest'){
    let msg = 'SELFTEST OK';
    try {
      for (const k in cfg.scenes) { EP.S = fresh(); cfg.scenes[k](EP.S.g); }
      for (let r = 0; r < 200; r++){
        EP.S = fresh(); render(); let n = 0; const seen = new Set();
        while (EP.S.screen !== 'end'){
          if (++n > 300) throw new Error('終わらない: ' + EP.S.screen);
          seen.add(EP.S.screen); const c = EP.current;
          if (c.choices) { if (!c.choices.length) throw new Error('選択肢なし: ' + EP.S.screen); c.choices[Math.floor(Math.random() * c.choices.length)].act(); }
          else { if (!c.next) throw new Error('次がない: ' + EP.S.screen); run(c.next); }
        }
        for (const s of seen) { let p = cfg.screens[s]; p = typeof p === 'function' ? null : p; if (p && p.prev && !cfg.screens[p.prev]) throw new Error('prev 不明: ' + s); }
      }
    } catch (e) { msg = 'SELFTEST NG ' + e.message; }
    document.title = msg; document.body.setAttribute('data-selftest', msg);
  }
  /* 動作確認用：アドレスの末尾に #fit を付けると、すべての画面が窓の中に収まっているかを測る */
  if (location.hash === '#fit'){
    const measure = () => {
      const worst = {}; let minScene = 9999;
      for (let r = 0; r < 60; r++){
        EP.S = fresh(); render(); let n = 0;
        while (n++ < 300){
          const a = $('acts').getBoundingClientRect(), bs = [...document.querySelectorAll('.acts .btn, .bar button, .bar a')].map(b => b.getBoundingClientRect());
          const over = Math.max(a.bottom - innerHeight, document.querySelector('.stage').scrollHeight - document.querySelector('.stage').clientHeight, ...bs.map(b => b.right - innerWidth), ...bs.map(b => -b.left));
          if (over > 1) worst[EP.S.screen] = Math.max(worst[EP.S.screen] || 0, Math.round(over));
          minScene = Math.min(minScene, Math.round($('scene').getBoundingClientRect().height));
          if (EP.S.screen === 'end') break;
          const c = EP.current;
          if (c.choices) c.choices[Math.floor(Math.random() * c.choices.length)].act(); else run(c.next);
        }
      }
      const ks = Object.keys(worst);
      document.title = (ks.length ? 'FIT NG ' + ks.map(k => k + ':' + worst[k]).join(',') : 'FIT OK') + ' scene>=' + minScene;
    };
    let done = false; const once = () => { if (!done) { done = true; try { measure(); } catch (e) { document.title = 'FIT ERR ' + e.message; } } };
    setTimeout(once, 2500); if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => setTimeout(once, 100));
  }
};

/* ---------- 追加の絵の部品 ---------- */
const faucet = (x, y, s = 1, on = false) => G(x, y, s, `${on ? `<rect x="28" y="20" width="24" height="130" rx="8" fill="#7cc4e8"/>` : ''}<path d="M-70 -40 h80 q30 0 30 30 v24" stroke="#8793a6" stroke-width="24" fill="none" stroke-linecap="round"/><rect x="-12" y="-74" width="24" height="30" fill="#5c677d"/><rect x="-30" y="-86" width="60" height="16" rx="8" fill="${RED}"/>`);
const drop = (x, y, s = 1, color = '#7cc4e8') => G(x, y, s, `<path d="M0 -26 q-26 34 0 48 q26 -14 0 -48z" fill="${color}"/>`, false);
const bucket = (x, y, s = 1, level = 0) => G(x, y, s, `<path d="M-50 -40 h100 l-12 90 h-76z" fill="#b9c2cf"/>${level > 0 ? `<path d="M${-48 + 10 * (1 - level)} ${-36 + 80 * (1 - level)} h${96 - 20 * (1 - level)} l${-10 * level - 1} ${80 * level} h-74z" fill="#7cc4e8"/>` : ''}<path d="M-50 -40 q50 -70 100 0" stroke="#5c677d" stroke-width="6" fill="none"/>`);
const cloud = (x, y, s = 1, color = PAPER) => G(x, y, s, `<ellipse cx="0" cy="0" rx="60" ry="26" fill="${color}"/><circle cx="-24" cy="-18" r="24" fill="${color}"/><circle cx="14" cy="-24" r="30" fill="${color}"/>`);
const rice = (x, y, s = 1, stage = 0) => G(x, y, s, stage === 0 ? `<path d="M0 0 v-26 M0 -6 q-10 -14 -14 -22 M0 -6 q10 -14 14 -22" stroke="${GREEN}" stroke-width="6" fill="none" stroke-linecap="round"/>`
  : `<path d="M0 0 v-80 M0 -20 q-22 -30 -26 -60 M0 -20 q22 -30 26 -60 M0 -40 q-10 -30 -8 -50" stroke="${stage === 2 ? '#c9a227' : GREEN}" stroke-width="7" fill="none" stroke-linecap="round"/>${stage === 2 ? `<path d="M0 -80 q26 -10 34 20 M-26 -80 q-20 0 -22 26" stroke="${GOLD}" stroke-width="10" fill="none" stroke-linecap="round" stroke-dasharray="3 9"/>` : ''}`, false);
const bowl = (x, y, s = 1, amount = 1) => G(x, y, s, `${amount > 0 ? `<ellipse cx="0" cy="${-6 - 22 * amount}" rx="${50 * Math.min(1, .5 + amount / 2)}" ry="${30 * amount}" fill="${PAPER}" stroke="#d9d2bd" stroke-width="3"/>` : ''}<path d="M-64 -10 h128 q-6 62 -64 62 q-58 0 -64 -62z" fill="${BLUE}"/><rect x="-22" y="50" width="44" height="12" rx="4" fill="${BLUE}"/>`);
const atm = (x, y, s = 1) => G(x, y, s, `<rect x="-80" y="-130" width="160" height="260" rx="14" fill="#5c677d"/><rect x="-58" y="-104" width="116" height="80" rx="8" fill="#dff1f7"/><rect x="-58" y="0" width="116" height="16" rx="6" fill="${INK}"/><rect x="-58" y="40" width="50" height="50" rx="6" fill="#8793a6"/><rect x="8" y="40" width="50" height="50" rx="6" fill="#8793a6"/>`);
const piggy = (x, y, s = 1) => G(x, y, s, `<ellipse cx="0" cy="0" rx="78" ry="56" fill="#f2a7b8"/><ellipse cx="74" cy="4" rx="20" ry="16" fill="#e889a6"/><circle cx="68" cy="2" r="3" fill="${INK}"/><circle cx="80" cy="2" r="3" fill="${INK}"/><path d="M30 -46 l14 -22 l10 26z" fill="#e889a6"/><circle cx="44" cy="-14" r="5" fill="${INK}"/><rect x="-44" y="46" width="18" height="24" rx="6" fill="#e889a6"/><rect x="26" y="46" width="18" height="24" rx="6" fill="#e889a6"/><rect x="-20" y="-58" width="40" height="8" rx="4" fill="${INK}"/><path d="M-78 -6 q-20 -10 -10 -24" stroke="#e889a6" stroke-width="6" fill="none" stroke-linecap="round"/>`);
const robot = (x, y, s = 1, mood = 'happy') => G(x, y, s, `<path d="M0 -92 v-26" stroke="#5c677d" stroke-width="6"/><circle cx="0" cy="-122" r="10" fill="${RED}"/><rect x="-62" y="-92" width="124" height="100" rx="18" fill="#b9c2cf"/><rect x="-46" y="-74" width="92" height="56" rx="10" fill="${INK}"/><circle cx="-20" cy="-48" r="10" fill="${mood === 'oops' ? RED : '#7cf0c8'}"/><circle cx="20" cy="-48" r="10" fill="${mood === 'oops' ? RED : '#7cf0c8'}"/><rect x="-50" y="16" width="100" height="90" rx="14" fill="#8793a6"/><circle cx="0" cy="56" r="16" fill="${GOLD}"/><rect x="-78" y="24" width="22" height="60" rx="10" fill="#b9c2cf"/><rect x="56" y="24" width="22" height="60" rx="10" fill="#b9c2cf"/>`);
const penguin = (x, y, s = 1, mood = 'happy') => G(x, y, s, `<ellipse cx="0" cy="40" rx="62" ry="92" fill="#2b2d42"/><ellipse cx="0" cy="54" rx="42" ry="72" fill="${PAPER}"/><path d="M-60 10 q-30 40 -18 76 M60 10 q30 40 18 76" stroke="#2b2d42" stroke-width="20" fill="none" stroke-linecap="round"/><circle cx="-20" cy="-18" r="7" fill="${PAPER}"/><circle cx="20" cy="-18" r="7" fill="${PAPER}"/><circle cx="-20" cy="-18" r="3.5" fill="${INK}"/><circle cx="20" cy="-18" r="3.5" fill="${INK}"/><path d="M-12 -2 h24 l-12 14z" fill="${GOLD}"/>${mood === 'sad' ? `<path d="M-30 -32 l16 6 M30 -32 l-16 6" stroke="${PAPER}" stroke-width="4" stroke-linecap="round"/>` : ''}<ellipse cx="-22" cy="132" rx="20" ry="8" fill="${GOLD}"/><ellipse cx="22" cy="132" rx="20" ry="8" fill="${GOLD}"/>`);
const ball = (x, y, r, color) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" stroke="${INK}" stroke-width="${r * .12}"/>`;
const lotbox = (x, y, s = 1) => G(x, y, s, `<rect x="-80" y="-60" width="160" height="130" rx="12" fill="${RED}"/><ellipse cx="0" cy="-60" rx="40" ry="14" fill="${INK}"/>${star(0, 14, 34)}`);
const mountain = (x, y, w, h, color = '#6fae84') => `<path d="M${x - w / 2} ${y} l${w / 2} ${-h} l${w / 2} ${h}z" fill="${color}"/>`;
const shoe = (x, y, s = 1, glow = false) => G(x, y, s, `<path d="M-26 -14 h22 q6 12 30 14 q8 2 8 12 h-60z" fill="${glow ? GOLD : BLUE}"/>${glow ? star(-8, 2, 9, PAPER) + `<path d="M-34 -24 l8 8 M40 -16 l-8 8 M4 -34 v10" stroke="${GOLD}" stroke-width="4" stroke-linecap="round"/>` : ''}`, false);
const umbrella = (x, y, s = 1) => G(x, y, s, `<path d="M-60 0 q60 -80 120 0z" fill="${RED}"/><path d="M0 0 v60 q0 14 -14 14" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>`);
