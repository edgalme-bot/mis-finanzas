'use strict';
/* Mis Finanzas: todos los datos se guardan en este dispositivo (localStorage). */

// ---------- Íconos ----------
const IC = {
  menu: 'M4 7h16M4 12h16M4 17h16', more: 'M12 5v.01M12 12v.01M12 19v.01', search: 'M11 4a7 7 0 100 14 7 7 0 000-14M16 16l4 4',
  swap: 'M4 9h15l-4-4M20 15H5l4 4', back: 'M15 5l-7 7 7 7', next: 'M9 5l7 7-7 7', close: 'M6 6l12 12M18 6L6 18',
  plus: 'M12 5v14M5 12h14', minus: 'M5 12h14', trash: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5', del: 'M9 6h11v12H9l-6-6zM12 10l4 4M16 10l-4 4',
  gear: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4', repeat: 'M4 11a7 7 0 0112-4l3 3M19 5v5h-5M20 13a7 7 0 01-12 4l-3-3M5 19v-5h5', cal: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
  cart: 'M3 4h2l2.5 11h10L20 7H6M9 19.5v.01M16 19.5v.01', fork: 'M7 3v18M4 3v5a3 3 0 006 0V3M17 21v-7M17 14c-3 0-3-11 0-11z', home: 'M3 11l9-7 9 7M6 9v11h12V9M10 20v-6h4v6',
  bus: 'M5 4h14v13H5zM5 11h14M8 17v3M16 17v3M8 14v.01M16 14v.01', car: 'M3 16v-4l2-1 2-5h10l2 5 2 1v4zM5 11h14M6 16v3M18 16v3', bill: 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6',
  health: 'M12 20C4 14 3 10 4 7.500c1.500-3.500 6-3.500 8 0 2-3.500 6.500-3.500 8 0 1 2.500 0 6.500-8 12.500zM12 9v5M9.500 11.500h5', drop: 'M12 3c4 5 6 7.500 6 11a6 6 0 01-12 0c0-3.500 2-6 6-11z', shirt: 'M8 4l-5 4 2 4 2-1v9h10v-9l2 1 2-4-5-4c-1 3-7 3-8 0z',
  fun: 'M4 7h16v4a1.500 1.500 0 000 3v4H4v-4a1.500 1.500 0 000-3zM14 7v2M14 12v1M14 16v2', gym: 'M7 7v10M17 7v10M4 9v6M20 9v6M7 12h10', gift: 'M4 9h16v4H4zM6 13v8h12v-8M12 9v12M12 9c-6 0-5-6-2-5 2 1 2 5 2 5s0-4 2-5c3-1 4 5-2 5',
  paw: 'M12 12c-3 0-5 3-5 5s2 3 5 2c3 1 5 0 5-2s-2-5-5-5M6 10v.01M9.500 6v.01M14.500 6v.01M18 10v.01', phone: 'M7 3h10v18H7zM11 18h2', cash: 'M3 6h18v12H3zM12 9.500a2.500 2.500 0 100 5 2.500 2.500 0 000-5M6 12v.01M18 12v.01',
  card: 'M3 5h18v14H3zM3 10h18M7 15h4', pig: 'M5 12a7 6 0 0114 0c0 3-2 4-2 4v3h-3v-2h-4v2H7v-3s-2-1-2-4M19 11h2M15 11v.01M9 8c2-1 4-1 6 0', work: 'M3 8h18v11H3zM9 8V5h6v3M3 13h18', chart: 'M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6',
  book: 'M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14', plane: 'M10 14L3 11l1-2 7 1 5-6c1-1 3 0 2 2l-4 6 2 7-2 1-4-5-3 3v3l-1 1-1-4-4-1 1-1h3z', baby: 'M12 4a8 8 0 100 16 8 8 0 000-16M9 11v.01M15 11v.01M9 15c2 2 4 2 6 0M12 4c-1 2 0 3 2 3', cup: 'M5 9h12v6a5 5 0 01-5 5h-2a5 5 0 01-5-5zM17 11h2a2 2 0 010 5h-2M9 3v3M13 3v3',
  tool: 'M14 7a4 4 0 015-3l-2 3 1 2 3-1a4 4 0 01-5 4l-8 8-3-3 8-8zM6 18v.01', star: 'M12 3l2.700 6 6.300.600-4.800 4.200 1.500 6.200-5.700-3.300L6.300 20l1.500-6.200L3 9.600 9.300 9z', bank: 'M3 9l9-5 9 5zM5 9v8M10 9v8M14 9v8M19 9v8M3 20h18',
  box: 'M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8', shield: 'M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6zM9 12l2 2 4-4', people: 'M9 5a3 3 0 100 6 3 3 0 000-6M3 20v-2a5 5 0 015-4h2a5 5 0 015 4v2M16 5a3 3 0 010 6M17 14a5 5 0 014 4v2'
};
const PICK = ['cart', 'fork', 'cup', 'home', 'bus', 'car', 'bill', 'health', 'drop', 'shirt', 'fun', 'gym', 'gift', 'paw', 'phone', 'cash', 'card', 'pig', 'work', 'chart', 'book', 'plane', 'baby', 'tool', 'star', 'bank', 'box', 'shield', 'people'];
// Elige un ícono según el nombre, para las categorías que vienen de otra app.
const GUESS = [[/electrod|construc|terreno|repara|herramient/, 'tool'], [/prest|interes|inversion|deposito/, 'bank'], [/ahorro|jubil/, 'pig'], [/tarjeta/, 'card'], [/seguro/, 'shield'], [/solidar|donac|familia/, 'people'], [/estudio|capacit|educac|libro/, 'book'], [/vacacion|viaje/, 'plane'], [/movilidad|taxi|\bauto|combust|nafta/, 'car'], [/transporte|colectivo/, 'bus'], [/\bcel|telef|internet|suscrip|comunicac/, 'phone'], [/entreten|ocio|cine/, 'fun'], [/deport|gimnas/, 'gym'], [/factura|impuesto|cuentas/, 'bill'], [/salario|sueldo|trabajo/, 'work'], [/restaur/, 'fork'], [/comida|super/, 'cart'], [/ropa/, 'shirt'], [/salud|medic|farmac/, 'health'], [/higiene/, 'drop'], [/regalo/, 'gift'], [/mascota/, 'paw'], [/casa|hogar|alquiler/, 'home'], [/vario|otro|general/, 'box']];
const guess = name => { const n = name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); return (GUESS.find(g => g[0].test(n)) || [0, 'star'])[1]; };
const COLORS = ['#3f9a5f', '#e0703c', '#4a83d4', '#2a9d9d', '#7a68c8', '#c98a15', '#d9504e', '#4aa3cf', '#c65a9c', '#9a55b8', '#6d9a2e', '#e0608a', '#a5714a', '#5d7f92'];
const ic = (n, c) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"${c ? ` style="color:${c}"` : ''}><path d="${IC[n] || IC.star}"/></svg>`;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const $ = s => document.querySelector(s);

// ---------- Datos ----------
const KEY = 'misfinanzas.v1';
const CUR = { PYG: ['₲', 0, 'Guaraní'], USD: ['US$', 2, 'Dólar'], ARS: ['$', 2, 'Peso argentino'], BRL: ['R$', 2, 'Real'], EUR: ['€', 2, 'Euro'], UYU: ['$U', 2, 'Peso uruguayo'], BOB: ['Bs', 2, 'Boliviano'], CLP: ['$', 0, 'Peso chileno'], COP: ['$', 0, 'Peso colombiano'], MXN: ['$', 2, 'Peso mexicano'], PEN: ['S/', 2, 'Sol'] };
function fresh() {
  const out = [['Comida', 'cart'], ['Restaurantes', 'fork'], ['Casa', 'home'], ['Transporte', 'bus'], ['Auto', 'car'], ['Cuentas', 'bill'], ['Salud', 'health'], ['Higiene', 'drop'], ['Ropa', 'shirt'], ['Ocio', 'fun'], ['Deporte', 'gym'], ['Regalos', 'gift'], ['Mascotas', 'paw'], ['Comunicación', 'phone']];
  const inn = [['Salario', 'work'], ['Depósitos', 'bank'], ['Ahorros', 'pig'], ['Ventas', 'chart']];
  return {
    cfg: { cur: 'PYG', period: 'month', week: 1, carry: false, budget: 0, group: 'cat', acc: 'all', ico: 1 },
    accs: [{ id: 'a1', name: 'Efectivo', icon: 'cash', init: 0 }, { id: 'a2', name: 'Tarjeta', icon: 'card', init: 0 }],
    cats: [...out.map((c, i) => ({ id: 'o' + i, name: c[0], icon: c[1], color: COLORS[i], type: 'out' })), ...inn.map((c, i) => ({ id: 'i' + i, name: c[0], icon: c[1], color: COLORS[[0, 2, 12, 3][i]], type: 'in' }))],
    tx: [], rules: []
  };
}
// Revisa y limpia cualquier dato que venga de un respaldo.
function clean(d) {
  if (!d || !Array.isArray(d.tx) || !Array.isArray(d.accs) || !Array.isArray(d.cats)) throw new Error('formato');
  const id = v => { if (!/^[\w-]{1,40}$/.test(v)) throw new Error('id'); return v; };
  const num = v => Number.isFinite(+v) ? +v : 0, str = v => String(v ?? '').slice(0, 200);
  const day = v => { if (!/^\d{4}-\d\d-\d\d$/.test(v)) throw new Error('fecha'); return v; };
  const base = fresh(), g = d.cfg || {};
  const s = {
    cfg: {
      cur: CUR[g.cur] ? g.cur : 'PYG', period: ['day', 'week', 'month', 'year', 'all'].includes(g.period) ? g.period : 'month', week: +g.week === 0 ? 0 : 1,
      carry: !!g.carry, budget: Math.max(0, num(g.budget)), group: g.group === 'date' ? 'date' : 'cat', acc: str(g.acc || 'all'), ico: 1
    },
    accs: d.accs.map(a => ({ id: id(a.id), name: str(a.name), icon: IC[a.icon] ? a.icon : 'cash', init: num(a.init) })),
    cats: d.cats.map(c => ({ id: id(c.id), name: str(c.name), icon: IC[c.icon] ? c.icon : 'star', color: /^#[0-9a-f]{6}$/i.test(c.color) ? c.color : COLORS[0], type: c.type === 'in' ? 'in' : 'out' })),
    tx: [], rules: []
  };
  if (!g.ico) for (const c of s.cats) if (c.icon === 'star') c.icon = guess(c.name); // una sola vez
  if (!s.accs.length) s.accs = base.accs;
  const one = t => {
    const r = { id: id(t.id), type: ['in', 'out', 'tr'].includes(t.type) ? t.type : 'out', amount: Math.abs(num(t.amount)), acc: id(t.acc), date: day(t.date), note: str(t.note) };
    if (r.type === 'tr') r.to = id(t.to); else r.cat = id(t.cat);
    if (t.rule) r.rule = id(t.rule);
    return r;
  };
  s.tx = d.tx.map(one);
  s.rules = (d.rules || []).map(r => ({ id: id(r.id), freq: ['d', 'w', 'm', 'y'].includes(r.freq) ? r.freq : 'm', start: day(r.start), n: Math.max(1, Math.floor(num(r.n))), t: one({ ...r.t, id: 'x', date: r.start }) }));
  if (s.cfg.acc !== 'all' && !s.accs.some(a => a.id === s.cfg.acc)) s.cfg.acc = 'all';
  return s;
}
let S;
try { const raw = localStorage.getItem(KEY); S = raw ? clean(JSON.parse(raw)) : fresh(); }
catch (e) { try { localStorage.setItem(KEY + '.dañado', localStorage.getItem(KEY)); } catch (_) { } S = fresh(); }
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); return true; }
  catch (e) { toast('No se pudo guardar: el teléfono no tiene espacio o el navegador está en modo privado.'); return false; }
}
const cat = id => S.cats.find(c => c.id === id) || { name: 'Sin categoría', icon: 'star', color: '#7d8b84' };
const acc = id => S.accs.find(a => a.id === id) || { name: 'Cuenta eliminada', icon: 'cash', init: 0 };
const dec = () => CUR[S.cfg.cur][1];
const round = n => { const p = 10 ** dec(); return Math.round((n + Number.EPSILON) * p) / p; };
const num = n => n.toLocaleString('es-PY', { minimumFractionDigits: dec(), maximumFractionDigits: dec(), useGrouping: 'always' });
const money = n => { n = round(n); return (n < 0 ? '−' : '') + CUR[S.cfg.cur][0] + ' ' + num(Math.abs(n)); };

// ---------- Fechas ----------
const pad = n => String(n).padStart(2, '0');
const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const dt = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const today = () => iso(new Date());
const addD = (s, n) => { const d = dt(s); d.setDate(d.getDate() + n); return iso(d); };
const addM = (s, n) => { const d = dt(s), k = d.getDate(); d.setDate(1); d.setMonth(d.getMonth() + n); d.setDate(Math.min(k, new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate())); return iso(d); };
const f = (s, o) => dt(s).toLocaleDateString('es', o);
const cap = s => s[0].toUpperCase() + s.slice(1);
let anchor = today(), custom = null;
const kind = () => custom ? 'custom' : S.cfg.period;
function range(a = anchor, k = kind()) {
  const d = dt(a), y = d.getFullYear(), m = d.getMonth();
  switch (k) {
    case 'day': return [a, a];
    case 'week': { const from = addD(a, -((d.getDay() - S.cfg.week + 7) % 7)); return [from, addD(from, 6)]; }
    case 'month': return [iso(new Date(y, m, 1)), iso(new Date(y, m + 1, 0))];
    case 'year': return [y + '-01-01', y + '-12-31'];
    case 'custom': return custom;
    default: return ['0000-01-01', '9999-12-31'];
  }
}
function shift(n, anchor_ = anchor, k = kind()) {
  return { day: () => addD(anchor_, n), week: () => addD(anchor_, 7 * n), month: () => addM(anchor_.slice(0, 8) + '01', n), year: () => addM(anchor_.slice(0, 8) + '01', 12 * n) }[k]?.();
}
function label(a, short, k = kind()) {
  const [x, y] = range(a, k), sm = { day: 'numeric', month: 'short' };
  switch (k) {
    case 'day': return a === today() ? 'Hoy' : cap(f(a, short ? sm : { weekday: 'short', ...sm }));
    case 'week': return short ? f(x, sm) : f(x, sm) + ' – ' + f(y, sm);
    case 'month': return cap(f(a, { month: 'long' })) + (!short && a.slice(0, 4) !== today().slice(0, 4) ? ' ' + a.slice(0, 4) : '');
    case 'year': return a.slice(0, 4);
    case 'custom': return f(x, { ...sm, year: '2-digit' }) + ' – ' + f(y, { ...sm, year: '2-digit' });
    default: return 'Todo';
  }
}

// ---------- Cálculos ----------
const inAcc = t => S.cfg.acc === 'all' || t.acc === S.cfg.acc || (t.type === 'tr' && t.to === S.cfg.acc);
function effect(t, a) { // cuánto cambia el saldo de la cuenta (o de todas)
  if (t.type === 'tr') return a === 'all' ? 0 : (t.to === a ? t.amount : 0) - (t.acc === a ? t.amount : 0);
  return a === 'all' || t.acc === a ? (t.type === 'in' ? t.amount : -t.amount) : 0;
}
const inits = a => S.accs.reduce((s, x) => s + (a === 'all' || x.id === a ? x.init : 0), 0);
const accBalance = a => S.tx.reduce((s, t) => s + (t.date <= today() ? effect(t, a) : 0), inits(a));
// En una cuenta sola, las transferencias recibidas y enviadas cuentan como entradas y salidas. En "Todas" se anulan entre sí.
// spent: solo gastos por categoría (torta y presupuesto). carry: saldo antes del período. bal: saldo al cierre, o a hoy si sigue en curso.
function summary() {
  const [from, to] = range(), a = S.cfg.acc, now = today(), end = to > now ? now : to;
  const list = S.tx.filter(t => t.date >= from && t.date <= to && inAcc(t));
  let inc = 0, exp = 0, spent = 0; const by = {};
  for (const t of list) {
    const e = effect(t, a);
    if (e > 0) inc += e; else exp -= e;
    if (t.type === 'out') { spent += t.amount; by[t.cat] = (by[t.cat] || 0) + t.amount; }
  }
  const upTo = ok => round(S.tx.reduce((s, t) => s + (ok(t.date) ? effect(t, a) : 0), inits(a)));
  return { list, inc: round(inc), exp: round(exp), spent, by, diff: round(inc - exp), carry: upTo(d => d < from), bal: upTo(d => d <= end) };
}
const ruleDate = (r, k) => r.freq === 'd' ? addD(r.start, k) : r.freq === 'w' ? addD(r.start, 7 * k) : addM(r.start, r.freq === 'm' ? k : 12 * k);
function runRules() { // crea los movimientos repetidos que ya vencieron
  let made = 0; const now = today();
  for (const r of S.rules) {
    for (let d; (d = ruleDate(r, r.n)) <= now && made < 5000; r.n++, made++) S.tx.push({ ...r.t, id: uid(), date: d, rule: r.id });
  }
  if (made) save();
}

// ---------- Informes por cuenta ----------
// El período en curso se corta en hoy: lo cargado con fecha futura todavía no cuenta.
function cut(l) { const [from, to] = range(l.a, l.per), now = today(); return [from, to > now ? now : to, to > now]; }
const balanceAt = (id, day) => round(S.tx.reduce((s, t) => s + (t.date <= day ? effect(t, id) : 0), acc(id).init));
function credits(id, from, to) {
  const list = S.tx.filter(t => t.date >= from && t.date <= to && (t.type === 'in' ? t.acc === id : t.type === 'tr' && t.to === id));
  const sum = k => round(list.reduce((s, t) => s + (t.type === k ? t.amount : 0), 0));
  return { list, inc: sum('in'), tr: sum('tr') };
}
function repHead(l, title) {
  const next = range(shift(1, l.a, l.per), l.per)[0] <= today();
  return `${bar(title)}<div class="seg">${[['day', 'Día'], ['month', 'Mes'], ['year', 'Año']].map(([k, t]) => `<button data-a="repPer" data-id="${k}" aria-pressed="${l.per === k}">${t}</button>`).join('')}</div>
  <div class="date rep"><button data-a="repGo" data-n="-1" aria-label="Período anterior">${ic('back')}</button><button data-a="repDate" aria-label="Elegir fecha">${ic('cal')}${label(l.a, 0, l.per)}</button><button data-a="repGo" data-n="1" aria-label="Período siguiente" ${next ? '' : 'disabled'}>${ic('next')}</button></div>`;
}
const longDay = d => f(d, { day: 'numeric', month: 'long', year: 'numeric' });
function openRep(type) { const k = kind(); open(type, { per: ['day', 'month', 'year'].includes(k) ? k : 'month', a: anchor > today() ? today() : anchor }); }

// ---------- Pantalla principal ----------
const PER = [0, 1, 2, 3].map(i => [i, 0]).concat([[3, 1], [3, 2], [3, 3]], [3, 2, 1, 0].map(i => [i, 4]), [[0, 3], [0, 2], [0, 1]]);
function home() {
  const s = summary(), p = shift(-1), n = shift(1), a = S.cfg.acc;
  const showB = S.cfg.budget > 0 && kind() === 'month', left = S.cfg.budget - s.spent;
  $('#home').innerHTML = `
  <header class="bar">
    <button data-a="left" aria-label="Cuentas y período">${ic('menu')}</button>
    <button class="acc" data-a="left"><b>Mis Finanzas</b><span>${a === 'all' ? 'Todas las cuentas' : esc(acc(a).name)}</span></button>
    <button data-a="search" aria-label="Buscar">${ic('search')}</button>
    <button data-a="transfer" aria-label="Transferir entre cuentas">${ic('swap')}</button>
    <button data-a="right" aria-label="Configuración">${ic('more')}</button>
  </header>
  <nav class="periods" aria-label="Período">
    <button data-a="go" data-n="-1" ${p ? '' : 'disabled'}>${p ? '‹ ' + label(p, 1) : ''}</button>
    <button class="now" data-a="left">${label(anchor)}</button>
    <button data-a="go" data-n="1" ${n ? '' : 'disabled'}>${n ? label(n, 1) + ' ›' : ''}</button>
  </nav>
  <section id="ring" aria-label="Gastos por categoría"></section>
  ${showB ? `<div class="budget ${left < 0 ? 'over' : ''}">${left < 0 ? 'Te pasaste del presupuesto por ' + money(-left) : 'Te quedan ' + money(left) + ' de ' + money(S.cfg.budget)}<div><u style="width:${Math.min(100, s.spent / S.cfg.budget * 100)}%"></u></div></div>` : ''}
  <button class="balance ${s.bal < 0 ? 'out' : ''}" data-a="list">${a === 'all' ? 'Balance total' : 'Balance'} <b>${money(s.bal)}</b></button>
  <div class="pm">
    <button class="neg" data-a="new" data-t="out" aria-label="Nuevo gasto">${ic('minus')}</button>
    <div class="reps"><button data-a="saldos">${ic('bank')}Saldos</button><button data-a="ingresos">${ic('cash')}Ingresos</button></div>
    <button class="pos" data-a="new" data-t="in" aria-label="Nuevo ingreso">${ic('plus')}</button>
  </div>`;
  ring(s);
}
// Las 14 categorías de gasto más usadas en los últimos 12 meses; conservan su orden para no saltar de lugar.
function topCats() {
  const outs = S.cats.filter(c => c.type === 'out'); if (outs.length <= 14) return outs;
  const n = {}, now = today(), from = addM(now, -12);
  for (const t of S.tx) if (t.type === 'out' && t.date <= now) n[t.cat] = (n[t.cat] || 0) + (t.date >= from ? 1 : 1e-6);
  const best = new Set([...outs].sort((a, b) => (n[b.id] || 0) - (n[a.id] || 0)).slice(0, 14));
  return outs.filter(c => best.has(c));
}
function ring(s = summary()) {
  const el = $('#ring'), W = el.clientWidth, H = el.clientHeight, cx = W / 2, cy = H / 2, T = Math.PI * 2;
  const shown = topCats();
  const R = Math.max(56, Math.min(W * .375 - 44, H * .4 - 44)), th = R * .27, mid = R - th / 2;
  const slots = shown.map((c, i) => { const [x, y] = PER[Math.floor(i * 14 / shown.length)]; return { c, row: y, x: W * (x + .5) / 4, y: H * (y + .5) / 5 }; });
  // Las porciones siguen el orden de los íconos en sentido horario.
  const parts = [...slots.map(o => ({ id: o.c.id, color: o.c.color, slot: o })), ...Object.keys(s.by).filter(id => !shown.some(c => c.id === id)).map(id => ({ id, color: cat(id).color }))].filter(o => s.by[o.id] > 0);
  let acum = 0;
  for (const q of parts) { q.w = s.by[q.id] / s.spent * T; q.m = acum + q.w / 2; q.from = acum; acum += q.w; if (q.slot) q.ang = Math.atan2(q.slot.y - cy, q.slot.x - cx); }
  // Gira la dona para que cada porción quede lo más cerca posible de su ícono.
  let rot = 0, best = Infinity;
  for (let i = 0; i < 120; i++) {
    const r = i / 120 * T; let e = 0;
    for (const q of parts) if (q.slot) { const d = Math.atan2(Math.sin(q.m + r - q.ang), Math.cos(q.m + r - q.ang)); e += d * d; }
    if (e < best) { best = e; rot = r; }
  }
  const pt = (r, a) => (cx + r * Math.cos(a)).toFixed(1) + ' ' + (cy + r * Math.sin(a)).toFixed(1);
  let g = '', lines = '';
  for (const q of parts) {
    if (q.slot) {
      const a = q.m + rot, o = q.slot, ex = o.row % 4 ? o.x + (o.x < cx ? 25 : -25) : o.x, ey = o.row === 0 ? o.y + 25 : o.row === 4 ? o.y - 25 : o.y;
      lines += `<path d="M${pt(R - 2, a)}L${ex.toFixed(1)} ${ey.toFixed(1)}" stroke="${q.color}" stroke-width="1.5"/>`;
    }
    if (q.w > T - .001) g += `<circle cx="${cx}" cy="${cy}" r="${mid}" stroke="${q.color}" stroke-width="${th}"/>`;
    else { const gap = parts.length > 1 ? Math.min(.012, q.w / 6) : 0; g += `<path d="M${pt(mid, q.from + rot + gap)}A${mid} ${mid} 0 ${q.w - 2 * gap > Math.PI ? 1 : 0} 1 ${pt(mid, q.from + q.w + rot - gap)}" stroke="${q.color}" stroke-width="${th}"/>`; }
  }
  const diff = (s.diff > 0 ? '+' : '') + money(s.diff), len = Math.max(money(s.inc).length, money(s.exp).length, diff.length * .85), size = Math.max(10, Math.min(19, (R - th) * 1.7 / (len * .58)));
  const pc = v => { const x = v / s.spent * 100; return x < 1 ? '<1%' : Math.round(x) + '%'; };
  el.innerHTML = `<svg class="donut" fill="none" aria-hidden="true">${lines}<circle cx="${cx}" cy="${cy}" r="${mid}" stroke="var(--track)" stroke-width="${th}"/>${g}</svg>
  <div class="center" style="font-size:${size}px"><div class="pos">${money(s.inc)}</div><div class="neg">${money(s.exp)}</div><div class="diff" aria-label="Diferencia del período">${diff}</div></div>
  ${slots.map(o => `<button class="slot ${o.row ? '' : 'first'}" style="left:${o.x}px;top:${o.y}px" data-a="new" data-t="out" data-c="${o.c.id}" aria-label="Agregar gasto en ${esc(o.c.name)}" title="${esc(o.c.name)}"><i>${ic(o.c.icon, o.c.color)}</i><em>${s.by[o.c.id] ? pc(s.by[o.c.id]) : ''}</em></button>`).join('')}`;
}

// ---------- Capas (pantallas encima) ----------
const stack = []; let sentinel = false;
function open(type, o = {}) {
  const l = { type, ...o, el: document.createElement('div') };
  l.el.className = 'layer new'; $('#layers').append(l.el); stack.push(l); draw(l);
  $('#home').inert = true; stack.slice(0, -1).forEach(x => x.el.inert = true);
  if (!sentinel) { history.pushState({ capa: 1 }, ''); sentinel = true; }
  return l;
}
function draw(l) { l.el.innerHTML = VIEW[l.type](l); setTimeout(() => l.el.classList.remove('new'), 250); }
function close(n = 1) {
  while (n-- && stack.length) stack.pop().el.remove();
  if (stack.length) { peek().el.inert = false; if (peek().type !== 'entry') draw(peek()); }
  else { $('#home').inert = false; home(); }
}
const peek = () => stack[stack.length - 1];
addEventListener('popstate', () => { // botón Atrás del teléfono
  sentinel = false;
  if (stack.length) { close(); history.pushState({ capa: 1 }, ''); sentinel = true; } else history.back();
});
let toastT;
function toast(msg, undo) {
  const t = $('#toast'); t.innerHTML = `<span>${esc(msg)}</span>${undo ? '<button>Deshacer</button>' : ''}`; t.className = 'on';
  if (undo) t.querySelector('button').onclick = () => { undo(); t.className = ''; };
  clearTimeout(toastT); toastT = setTimeout(() => t.className = '', undo ? 6000 : 3500);
}
const bar = (title, cls = '', extra = '') => `<header class="bar ${cls}"><button data-a="close" aria-label="Volver">${ic('back')}</button><h1>${title}</h1>${extra}</header>`;
const opt = (v, t, cur) => `<option value="${v}" ${String(v) === String(cur) ? 'selected' : ''}>${esc(t)}</option>`;

function txRow(t, sub) {
  const c = t.type === 'tr' ? { icon: 'swap', color: 'var(--soft)', name: acc(t.acc).name + ' → ' + acc(t.to).name } : cat(t.cat);
  const info = [sub ? cap(f(t.date, { weekday: 'short', day: 'numeric', month: 'short' })) : t.note, t.type === 'tr' ? '' : acc(t.acc).name].filter(Boolean).join(' · ');
  return `<button class="row ${sub ? 'sub' : ''}" data-a="edit" data-id="${t.id}">${sub ? '' : ic(c.icon, c.color)}<span>${esc(sub ? t.note || c.name : c.name)}<small>${esc(info)}</small></span>${t.rule && S.rules.some(r => r.id === t.rule) ? ic('repeat', 'var(--soft)') : ''}<b class="${t.type === 'in' ? 'pos' : t.type === 'out' ? 'neg' : ''}">${money(t.amount)}</b></button>`;
}
const byDate = list => {
  const days = {}; [...list].sort((a, b) => b.date.localeCompare(a.date)).forEach(t => (days[t.date] ||= []).push(t));
  return Object.entries(days).map(([d, l]) => `<div class="day"><span>${cap(f(d, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }))}</span><span>${money(l.reduce((s, t) => s + effect(t, S.cfg.acc), 0))}</span></div><div class="list">${l.map(t => txRow(t)).join('')}</div>`).join('');
};
function byCat(l) {
  const g = {}, a = S.cfg.acc, TR = { tr: 'Transferencias', trin: 'Transferencias recibidas', trout: 'Transferencias enviadas' };
  summary().list.forEach(t => { const k = t.type === 'tr' ? (a === 'all' ? 'tr' : t.to === a ? 'trin' : 'trout') : t.cat; (g[k] ||= []).push(t); });
  const sum = x => x.reduce((s, t) => s + t.amount, 0), rank = { in: 0, out: 1, tr: 2 };
  return `<div class="list">${Object.entries(g).sort((a, b) => rank[a[1][0].type] - rank[b[1][0].type] || sum(b[1]) - sum(a[1])).map(([k, x]) => {
    const c = TR[k] ? { name: TR[k], icon: 'swap', color: 'var(--soft)' } : cat(k), on = l.openCat === k;
    return `<button class="row" data-a="fold" data-id="${k}" aria-expanded="${on}">${ic(c.icon, c.color)}<span>${esc(c.name)}<small>${x.length} ${x.length === 1 ? 'movimiento' : 'movimientos'}</small></span><b class="${x[0].type === 'in' || k === 'trin' ? 'pos' : x[0].type === 'out' || k === 'trout' ? 'neg' : ''}">${money(sum(x))}</b></button>${on ? x.sort((a, b) => b.date.localeCompare(a.date)).map(t => txRow(t, 1)).join('') : ''}`;
  }).join('')}</div>`;
}
function results(q) {
  const n = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''), k = n(q.trim());
  if (!k) return '<div class="empty">Buscá por nota, categoría, cuenta o monto en todo tu historial.</div>';
  const r = S.tx.filter(t => n([t.note, t.type === 'tr' ? 'transferencia' : cat(t.cat).name, acc(t.acc).name, t.amount, num(t.amount)].join(' ')).includes(k));
  return r.length ? byDate(r) : '<div class="empty">No hay movimientos que coincidan.</div>';
}

const VIEW = {
  saldos: l => {
    const [, day, open_] = cut(l), rows = S.accs.map(a => ({ a, b: balanceAt(a.id, day) })), sum = x => x.reduce((s, r) => s + r.b, 0), red = rows.filter(r => r.b < 0);
    return `<div class="page">${repHead(l, 'Saldos por cuenta')}<div class="scroll"><h3>${open_ ? 'Hasta hoy, ' : 'Al cierre del '}${longDay(day)}</h3>
    <div class="list">${rows.map(r => `<button class="row" data-a="editAcc" data-id="${r.a.id}">${ic(r.a.icon)}<span>${esc(r.a.name)}<small class="${r.b < 0 ? 'neg' : ''}">${r.b < 0 ? 'En rojo' : r.b ? 'Disponible' : 'Sin saldo'}</small></span><b class="${r.b < 0 ? 'neg' : r.b ? 'pos' : ''}">${money(r.b)}</b></button>`).join('')}<button class="row" data-a="editAcc">${ic('plus')}<span>Nueva cuenta</span></button></div>
    <h3>Resumen</h3><div class="list">${red.length ? `<div class="row"><span>Disponible</span><b class="pos">${money(sum(rows.filter(r => r.b > 0)))}</b></div><div class="row"><span>En rojo</span><b class="neg">${money(sum(red))}</b></div>` : ''}<div class="row on"><span>Total</span><b class="${sum(rows) < 0 ? 'neg' : ''}">${money(sum(rows))}</b></div></div></div></div>`;
  },
  ingresos: l => {
    const [from, day, open_] = cut(l), rows = S.accs.map(a => ({ a, c: credits(a.id, from, day) })), inc = rows.reduce((s, r) => s + r.c.inc, 0), tr = rows.reduce((s, r) => s + r.c.tr, 0);
    return `<div class="page">${repHead(l, 'Ingresos por cuenta')}<div class="scroll"><h3>${from === day ? cap(longDay(day)) : `Del ${longDay(from)} al ${longDay(day)}`}${open_ ? ' (en curso)' : ''}</h3>
    <div class="list">${rows.map(({ a, c }) => { const n = c.list.length, on = l.openAcc === a.id && n > 0;
      return `<button class="row" data-a="repFold" data-id="${a.id}" ${n ? `aria-expanded="${on}"` : 'disabled'}>${ic(a.icon)}<span>${esc(a.name)}<small>${n ? n + (n === 1 ? ' acreditación' : ' acreditaciones') + (c.tr ? ` · ${money(c.tr)} por transferencias` : '') : 'Sin acreditaciones'}</small></span><b class="${n ? 'pos' : ''}">${money(c.inc + c.tr)}</b></button>${on ? c.list.sort((x, y) => y.date.localeCompare(x.date)).map(t => txRow(t, 1)).join('') : ''}`; }).join('')}</div>
    <h3>Resumen</h3><div class="list"><div class="row on"><span>Total de ingresos</span><b class="pos">${money(inc)}</b></div>${tr ? `<div class="row"><span>Transferencias entre tus cuentas<small>No suman al total: es plata que ya tenías</small></span><b>${money(tr)}</b></div>` : ''}</div></div></div>`;
  },
  left: () => {
    const row = (on, a, id, icon, t, v = '') => `<button class="row ${on ? 'on' : ''}" data-a="${a}" data-id="${id}">${ic(icon)}<span>${esc(t)}</span><b class="${v.startsWith('−') ? 'neg' : ''}">${v}</b></button>`;
    return `<button class="scrim" data-a="close" aria-label="Cerrar"></button><div class="drawer l"><h3>Cuentas</h3>
    ${row(S.cfg.acc === 'all', 'setAcc', 'all', 'bank', 'Todas', money(accBalance('all')))}
    ${S.accs.map(a => row(S.cfg.acc === a.id, 'setAcc', a.id, a.icon, a.name, money(accBalance(a.id)))).join('')}
    <h3>Período</h3>${[['day', 'Día'], ['week', 'Semana'], ['month', 'Mes'], ['year', 'Año'], ['all', 'Todo']].map(([k, t]) => row(kind() === k, 'setPer', k, 'cal', t)).join('')}
    ${row(kind() === 'custom', 'interval', '', 'cal', 'Elegir intervalo')}${row(false, 'jump', '', 'cal', 'Ir a una fecha')}</div>`;
  },
  right: () => `<button class="scrim" data-a="close" aria-label="Cerrar"></button><div class="drawer r"><h3>Configuración</h3>
    ${[['cats', 'star', 'Categorías'], ['accs', 'card', 'Cuentas'], ['prefs', 'gear', 'Moneda y presupuesto'], ['data', 'chart', 'Respaldo y datos']].map(([k, i, t]) => `<button class="row" data-a="page" data-id="${k}">${ic(i)}<span>${t}</span></button>`).join('')}</div>`,
  list: l => { const s = summary(); return `<div class="page">${bar(label(anchor))}
    <div class="seg"><button data-a="group" data-id="cat" aria-pressed="${S.cfg.group === 'cat'}">Por categoría</button><button data-a="group" data-id="date" aria-pressed="${S.cfg.group === 'date'}">Por fecha</button></div>
    <div class="scroll"><div class="list"><div class="row"><span>${kind() === 'all' ? 'Saldo inicial' : 'Saldo anterior'}</span><b class="${s.carry < 0 ? 'neg' : ''}">${money(s.carry)}</b></div><div class="row"><span>Diferencia del período</span><b class="${s.diff < 0 ? 'neg' : ''}">${money(s.diff)}</b></div><div class="row on"><span>Balance</span><b class="${s.bal < 0 ? 'neg' : ''}">${money(s.bal)}</b></div></div>
    ${s.list.length ? (S.cfg.group === 'cat' ? byCat(l) : byDate(s.list)) : '<div class="empty">Todavía no hay movimientos en este período. Tocá − o + en la pantalla principal para cargar el primero.</div>'}</div></div>`; },
  search: l => `<div class="page">${bar('Buscar')}<div class="entry"><input type="search" data-i="q" value="${esc(l.q || '')}" placeholder="Nota, categoría o monto" aria-label="Buscar movimientos"></div><div class="scroll" id="res">${results(l.q || '')}</div></div>`,
  entry: l => {
    const t = l.t, tr = t.type === 'tr', sel = (k, v) => `<select data-i="${k}" aria-label="${k === 'to' ? 'Cuenta de destino' : 'Cuenta'}">${S.accs.map(a => opt(a.id, a.name, v)).join('')}${S.accs.some(a => a.id === v) ? '' : opt(v, acc(v).name, v)}</select>`;
    const size = Math.max(19, Math.min(38, 480 / Math.max(1, show(l.x).length)));
    const go = tr ? (l.edit ? 'Guardar transferencia' : 'Transferir') : t.cat ? (l.edit ? 'Guardar en ' : 'Agregar a ') + esc(cat(t.cat).name) : 'Elegir categoría';
    return `<div class="page">${bar(tr ? 'Transferencia' : (l.edit ? 'Editar ' : 'Nuevo ') + (t.type === 'in' ? 'ingreso' : 'gasto'), t.type === 'out' ? 'out' : '', l.edit ? `<button data-a="delTx" aria-label="Eliminar movimiento">${ic('trash')}</button>` : '')}
    <div class="entry"><div class="date"><button data-a="day" data-n="-1" aria-label="Día anterior">${ic('back')}</button><input type="date" data-i="date" value="${t.date}" aria-label="Fecha"><button data-a="day" data-n="1" aria-label="Día siguiente">${ic('next')}</button></div>
    <div class="two">${sel('acc', t.acc)}${tr ? sel('to', t.to) : `<select data-i="freq" aria-label="Repetir">${[['', 'No repetir'], ['d', 'Cada día'], ['w', 'Cada semana'], ['m', 'Cada mes'], ['y', 'Cada año']].map(o => opt(...o, l.freq)).join('')}</select>`}</div>
    <div class="amount"><span>${CUR[S.cfg.cur][0]}</span><output style="font-size:${size}px" class="${t.type === 'out' ? 'neg' : 'pos'}">${show(l.x)}</output><button data-a="key" data-k="del" aria-label="Borrar">${ic('del')}</button></div>
    <div class="${l.edit && !tr ? 'two' : ''}"><input type="text" data-i="note" value="${esc(t.note)}" maxlength="200" placeholder="Nota" aria-label="Nota" autocomplete="off">${l.edit && !tr ? '<button class="btn ghost" data-a="pickCat">Cambiar categoría</button>' : ''}</div></div>
    <div class="keys">${['7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '−', dec() ? ',' : '000', '0', '=', '+'].map(k => `<button class="${/[÷×−+=]/.test(k) ? 'op' : ''}" data-a="key" data-k="${k}">${k}</button>`).join('')}</div>
    <button class="btn go ${t.type === 'out' ? 'red' : ''}" data-a="${tr || t.cat ? 'saveTx' : 'pickCat'}">${go}</button></div>`;
  },
  pick: l => `<div class="page">${bar('Elegir categoría', l.kind === 'out' ? 'out' : '')}<div class="scroll"><div class="cats">${S.cats.filter(c => c.type === l.kind).map(c => `<button data-a="chose" data-id="${c.id}"><i>${ic(c.icon, c.color)}</i>${esc(c.name)}</button>`).join('')}<button data-a="editCat" data-t="${l.kind}"><i>${ic('plus')}</i>Nueva</button></div></div></div>`,
  cats: () => `<div class="page">${bar('Categorías')}<div class="scroll">${[['out', 'Gastos'], ['in', 'Ingresos']].map(([k, t]) => `<h3>${t}</h3><div class="list">${S.cats.filter(c => c.type === k).map(c => `<button class="row" data-a="editCat" data-id="${c.id}">${ic(c.icon, c.color)}<span>${esc(c.name)}</span></button>`).join('')}<button class="row" data-a="editCat" data-t="${k}">${ic('plus')}<span>Nueva categoría</span></button></div>`).join('')}</div></div>`,
  accs: () => `<div class="page">${bar('Cuentas')}<div class="scroll"><div class="list">${S.accs.map(a => `<button class="row" data-a="editAcc" data-id="${a.id}">${ic(a.icon)}<span>${esc(a.name)}</span><b>${money(accBalance(a.id))}</b></button>`).join('')}<button class="row" data-a="editAcc">${ic('plus')}<span>Nueva cuenta</span></button></div></div></div>`,
  prefs: () => `<div class="page">${bar('Moneda y presupuesto')}<div class="scroll"><div class="list">
    <label class="row"><span>Moneda</span><select data-i="cur">${Object.entries(CUR).map(([k, v]) => opt(k, v[2] + ' (' + v[0] + ')', S.cfg.cur)).join('')}</select></label>
    <label class="row"><span>Presupuesto mensual<small>Vacío: sin presupuesto</small></span><input inputmode="decimal" data-i="budget" value="${S.cfg.budget ? num(S.cfg.budget) : ''}"></label>
    <label class="row"><span>La semana empieza el</span><select data-i="week">${opt(1, 'Lunes', S.cfg.week)}${opt(0, 'Domingo', S.cfg.week)}</select></label></div></div></div>`,
  data: () => `<div class="page">${bar('Respaldo y datos')}<div class="scroll"><p class="empty" style="padding:20px 18px;text-align:left">Tus ${S.tx.length} movimientos están guardados solo en este dispositivo. Guardá un respaldo cada tanto en un lugar seguro: si borrás los datos del navegador o cambiás de teléfono, lo vas a necesitar.</p><div class="list">
    ${[['backup', 'Guardar respaldo', 'Archivo para restaurar todo'], ['restore', 'Restaurar respaldo', 'Reemplaza los datos actuales'], ['csv', 'Exportar a Excel (CSV)', 'Todos los movimientos'], ['monefy', 'Importar desde Monefy', 'Con el CSV que exporta esa app'], ['wipe', 'Borrar todo', 'Vuelve a empezar de cero']].map(([a, t, s]) => `<button class="row" data-a="${a}"><span class="${a === 'wipe' ? 'neg' : ''}">${t}<small>${s}</small></span></button>`).join('')}</div></div></div>`,
  editCat: l => `<button class="scrim" data-a="close" aria-label="Cerrar"></button><div class="modal"><h2>${l.id ? 'Editar' : 'Nueva'} categoría</h2><label class="field">Nombre<input type="text" data-i="name" maxlength="30" value="${esc(l.name)}"></label>
    <div class="pick">${PICK.map(i => `<button data-a="setIcon" data-id="${i}" aria-label="Ícono ${i}" aria-pressed="${l.icon === i}">${ic(i, l.color)}</button>`).join('')}</div>
    <div class="pick colors">${COLORS.map((c, i) => `<button data-a="setColor" data-id="${c}" style="--c:${c}" aria-label="Color ${i + 1}" aria-pressed="${l.color === c}"></button>`).join('')}</div>
    <div class="btns">${l.id ? '<button class="btn ghost neg" data-a="delCat">Eliminar</button>' : ''}<button class="btn" data-a="saveCat">Guardar</button></div></div>`,
  editAcc: l => `<button class="scrim" data-a="close" aria-label="Cerrar"></button><div class="modal"><h2>${l.id ? 'Editar' : 'Nueva'} cuenta</h2><label class="field">Nombre<input type="text" data-i="name" maxlength="30" value="${esc(l.name)}"></label>
    <label class="field">Saldo inicial<input inputmode="text" data-i="init" value="${esc(l.init)}" placeholder="0"></label>
    <div class="pick">${['cash', 'card', 'bank', 'pig', 'phone', 'work'].map(i => `<button data-a="setIcon" data-id="${i}" aria-label="Ícono ${i}" aria-pressed="${l.icon === i}">${ic(i)}</button>`).join('')}</div>
    <div class="btns">${l.id ? '<button class="btn ghost neg" data-a="delAcc">Eliminar</button>' : ''}<button class="btn" data-a="saveAcc">Guardar</button></div></div>`,
  dates: l => `<button class="scrim" data-a="close" aria-label="Cerrar"></button><div class="modal"><h2>${l.one ? 'Ir a una fecha' : 'Elegir intervalo'}</h2><label class="field">${l.one ? 'Fecha' : 'Desde'}<input type="date" data-i="from" value="${l.from}"></label>${l.one ? '' : `<label class="field">Hasta<input type="date" data-i="until" value="${l.until}"></label>`}<button class="btn" style="width:100%" data-a="setDates">Ver</button></div>`,
  ask: l => `<button class="scrim" data-a="close" aria-label="Cerrar"></button><div class="modal" role="alertdialog"><h2>${esc(l.title)}</h2><p>${esc(l.text)}</p><div class="btns"><button class="btn ghost" data-a="close">Cancelar</button><button class="btn ${l.safe ? '' : 'red'}" data-a="yes">${esc(l.ok)}</button></div></div>`
};

// ---------- Calculadora ----------
const OPS = /[÷×−+]/;
const show = x => x ? x.split(/([÷×−+])/).map(p => { if (!p || OPS.test(p)) return p && ` ${p} `; const [a, b] = p.split(','); return Number(a || 0).toLocaleString('es-PY', { useGrouping: 'always' }) + (b === undefined ? '' : ',' + b); }).join('') : '0';
function calc(x) {
  const p = x.replace(/[÷×−+]+$/, '').split(/([÷×−+])/), v = s => Number((s || '0').replace(',', '.'));
  let total = 0, term = v(p[0]), sign = 1;
  for (let i = 1; i < p.length; i += 2) {
    const n = v(p[i + 1]);
    if (p[i] === '×') term *= n; else if (p[i] === '÷') term /= n; else { total += sign * term; sign = p[i] === '+' ? 1 : -1; term = n; }
  }
  return round(total + sign * term);
}
const toX = n => String(n).replace('.', ',');
function key(l, k) {
  const last = l.x.split(OPS).pop();
  if (k === 'del') l.x = l.x.slice(0, -1);
  else if (k === '=') { const r = calc(l.x); if (!Number.isFinite(r) || r < 0) return toast('Esa cuenta no da un monto válido.'); l.x = r ? toX(r) : ''; }
  else if (OPS.test(k)) { if (l.x) l.x = l.x.replace(/[÷×−+]$/, '') + k; }
  else if (k === ',') { if (!last.includes(',')) l.x += last ? ',' : '0,'; }
  else {
    if (last.includes(',') ? last.split(',')[1].length >= 2 : (last + k).length > 12) return;
    if (k === '000' && (!last || last === '0')) return;
    l.x = last === '0' ? l.x.slice(0, -1) + k : l.x + k;
  }
  draw(l);
}

// ---------- Acciones ----------
const defAcc = () => S.cfg.acc !== 'all' ? S.cfg.acc : S.accs.some(a => a.id === lastAcc) ? lastAcc : S.accs[0].id;
let lastAcc = '';
const defDate = () => { const [a, b] = range(), t = today(); return t >= a && t <= b ? t : kind() === 'day' ? anchor : b < t ? b : a; };
const entry = () => stack.findLast(l => l.type === 'entry');
function ask(title, text, ok, fn, safe) { open('ask', { title, text, ok, fn, safe }); }
function saveTx() {
  const l = entry(), t = l.t, amt = calc(l.x);
  if (!Number.isFinite(amt) || amt <= 0) return toast('Ingresá un monto mayor a cero.');
  if (t.type === 'tr' && t.acc === t.to) return toast('Elegí dos cuentas distintas.');
  const before = JSON.stringify(S);
  t.amount = amt; t.note = t.note.trim(); lastAcc = t.acc;
  const rule = S.rules.find(r => r.id === t.rule);
  if (t.type !== 'tr') {
    const base = { ...t }; delete base.id; delete base.rule; delete base.date;
    if (rule && l.freq === rule.freq) rule.t = base;                 // los próximos usan los datos nuevos
    else {
      if (rule) S.rules = S.rules.filter(r => r !== rule);
      delete t.rule;
      if (l.freq) { t.rule = uid(); S.rules.push({ id: t.rule, freq: l.freq, start: t.date, n: 1, t: base }); }
    }
  }
  const i = S.tx.findIndex(x => x.id === t.id);
  if (i >= 0) S.tx[i] = t; else S.tx.push(t);
  runRules();
  if (!save()) { S = JSON.parse(before); return; }
  close(stack.length - stack.indexOf(l));
  if (i < 0) toast((t.type === 'tr' ? 'Transferencia' : t.type === 'in' ? 'Ingreso' : 'Gasto') + ' de ' + money(amt) + ' guardado', () => restore(before));
}
function restore(json) { S = JSON.parse(json); save(); if (stack.length) stack.forEach(l => l.type !== 'entry' && draw(l)); home(); }
const download = (name, text, type) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); };
function pickFile(accept, fn) {
  const i = $('#file'); i.accept = accept; i.value = '';
  i.onchange = async () => { const x = i.files[0]; if (x) try { fn(await x.text()); } catch (e) { toast('No se pudo leer ese archivo. No se cambió nada.'); } };
  i.click();
}
// Acepta 1.234,56 y 1,234.56
function parseNum(s) {
  s = String(s).replace(/−/g, '-').replace(/[^\d.,-]/g, '');
  const c = s.lastIndexOf(','), p = s.lastIndexOf('.'), d = c > p ? ',' : '.', o = d === ',' ? '.' : ',';
  if (c < 0 && p < 0) return Number(s || 0);
  if (c >= 0 && p >= 0) return Number(s.split(o).join('').replace(d, '.'));
  const parts = s.split(d);
  return parts.length > 2 || parts[1].length === 3 ? Number(parts.join('')) : Number(parts.join('.'));
}
function parseCSV(text) {
  text = text.replace(/^\uFEFF/, ''); const h = text.split(/\r?\n/)[0], sep = [';', ',', '\t'].sort((a, b) => h.split(b).length - h.split(a).length)[0];
  const rows = [[]]; let v = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { v += c; i++; } else q = false; } else v += c; }
    else if (c === '"') q = true;
    else if (c === sep) { rows[rows.length - 1].push(v); v = ''; }
    else if (c === '\n') { rows[rows.length - 1].push(v); v = ''; rows.push([]); }
    else if (c !== '\r') v += c;
  }
  rows[rows.length - 1].push(v);
  return rows.filter(r => r.some(x => x.trim()));
}
// Columnas de Monefy: date, account, category, amount, currency, converted amount, currency, description
function readMonefy(text) {
  const rows = parseCSV(text), h = rows.shift().map(x => x.trim().toLowerCase()), at = (...n) => h.findIndex(x => n.includes(x));
  const D = at('date', 'fecha'), A = at('account', 'cuenta'), C = at('category', 'categoría', 'categoria'), M = at('amount', 'monto', 'importe', 'cantidad'), N = at('description', 'descripción', 'descripcion', 'nota'), U = at('currency', 'moneda');
  if (D < 0 || A < 0 || C < 0 || M < 0) throw new Error('columnas');
  const dates = rows.map(r => r[D].trim().split(/\D+/).map(Number)), mdy = dates.some(d => d[0] < 32 && d[1] > 12);
  const n = JSON.parse(JSON.stringify(S)), low = s => s.trim().toLowerCase();
  const seen = {}, k = t => [t.type, t.date, t.acc, t.to || t.cat, t.amount, t.note].join('|');
  n.tx.forEach(t => seen[k(t)] = (seen[k(t)] || 0) + 1);
  const getA = name => { let a = n.accs.find(x => low(x.name) === low(name)); if (!a) n.accs.push(a = { id: uid(), name: name.trim() || 'Cuenta', icon: 'card', init: 0 }); return a.id; };
  const getC = (name, type) => { let c = n.cats.find(x => x.type === type && low(x.name) === low(name)); if (!c) n.cats.push(c = { id: uid(), name: name.trim() || 'Otros', icon: guess(name), color: COLORS[n.cats.length % COLORS.length], type }); return c.id; };
  let add = 0, dup = 0; const curs = new Set(), initDone = new Set();
  rows.forEach((r, i) => {
    let [a, b, c] = dates[i], y, m, d;
    if (a > 31) [y, m, d] = [a, b, c]; else { y = c < 100 ? 2000 + c : c; [d, m] = mdy ? [b, a] : [a, b]; }
    const amt = parseNum(r[M]), x = new Date(y, m - 1, d);
    if (!Number.isFinite(amt) || isNaN(x) || x.getMonth() !== m - 1 || y < 1900) throw new Error('fila');
    if (!amt) return;
    if (U >= 0) curs.add(r[U]);
    const name = r[C].trim(), from = getA(r[A]);
    if (/^(initial balance|saldo inicial|balance inicial)/i.test(name)) { const q = n.accs.find(z => z.id === from); q.init = initDone.has(from) ? q.init + amt : amt; initDone.add(from); return; }
    if (/^(from|de|desde) ['"‘“«]/i.test(name)) return; // la otra mitad de una transferencia
    const to = name.match(/^(?:to|a|para|hacia) ['"‘“«](.+)['"’”»]$/i);
    const t = { id: uid(), type: to ? 'tr' : amt < 0 ? 'out' : 'in', amount: Math.abs(amt), acc: from, date: iso(x), note: N >= 0 ? (r[N] || '').trim().slice(0, 200) : '' };
    if (to) t.to = getA(to[1]); else t.cat = getC(name, t.type);
    if (seen[k(t)] > 0) { seen[k(t)]--; dup++; } else { n.tx.push(t); add++; }
  });
  return { n, add, dup, curs: [...curs] };
}

const ACT = {
  saldos: () => openRep('saldos'), ingresos: () => openRep('ingresos'),
  repPer: d => { const l = peek(); l.per = d.id; if (l.a > today()) l.a = today(); draw(l); },
  repGo: d => { const l = peek(), x = shift(+d.n, l.a, l.per); if (range(x, l.per)[0] <= today()) { l.a = x; draw(l); } },
  repDate: () => { const l = peek(); open('dates', { one: true, from: l.a, fn: x => { l.a = x > today() ? today() : x; } }); },
  repFold: d => { const l = peek(); l.openAcc = l.openAcc === d.id ? null : d.id; draw(l); },
  close: () => close(), left: () => open('left'), right: () => open('right'), search: () => { open('search'); $('[data-i=q]').focus(); }, list: () => open('list'),
  go: d => { const x = shift(+d.n); if (x) { anchor = x; home(); } },
  setAcc: d => { S.cfg.acc = d.id; save(); close(); },
  setPer: d => { custom = null; S.cfg.period = d.id; anchor = today(); save(); close(); },
  interval: () => { const [a, b] = kind() === 'all' ? [today().slice(0, 8) + '01', today()] : range(); close(); open('dates', { from: a, until: b }); },
  jump: () => { close(); open('dates', { one: true, from: anchor }); },
  setDates: () => { const l = peek(); if (!l.from || (!l.one && !l.until)) return toast('Completá la fecha.'); if (l.fn) l.fn(l.from); else if (l.one) { custom = null; if (S.cfg.period === 'all') S.cfg.period = 'day'; anchor = l.from; save(); } else custom = [l.from, l.until].sort(); close(); },
  page: d => { close(); open(d.id); },
  group: d => { S.cfg.group = d.id; save(); draw(peek()); }, fold: d => { const l = peek(); l.openCat = l.openCat === d.id ? null : d.id; draw(l); },
  new: d => open('entry', { x: '', freq: '', t: { id: uid(), type: d.t, acc: defAcc(), date: defDate(), note: '', ...(d.c ? { cat: d.c } : {}) } }),
  transfer: () => { if (S.accs.length < 2) return toast('Necesitás al menos dos cuentas para transferir.'); const a = defAcc(); open('entry', { x: '', freq: '', t: { id: uid(), type: 'tr', acc: a, to: S.accs.find(x => x.id !== a).id, date: defDate(), note: '' } }); },
  edit: d => { const t = S.tx.find(x => x.id === d.id); open('entry', { edit: true, x: toX(t.amount), freq: S.rules.find(r => r.id === t.rule)?.freq || '', t: { ...t } }); },
  day: d => { const l = peek(); l.t.date = addD(l.t.date, +d.n); draw(l); },
  key: d => key(peek(), d.k),
  pickCat: () => { const l = peek(), a = calc(l.x); if (!Number.isFinite(a) || a <= 0) return toast('Ingresá un monto mayor a cero.'); open('pick', { kind: l.t.type }); },
  chose: d => { const l = entry(); l.t.cat = d.id; if (l.edit) { close(); draw(l); } else saveTx(); },
  saveTx,
  delTx: () => { const t = peek().t, before = JSON.stringify(S); S.tx = S.tx.filter(x => x.id !== t.id); save(); close(); toast('Movimiento eliminado', () => restore(before)); },
  editCat: d => { const c = d.id ? cat(d.id) : { name: '', icon: 'star', color: COLORS[S.cats.length % COLORS.length], type: d.t }; open('editCat', { id: d.id, name: c.name, icon: c.icon, color: c.color, kind: c.type }); },
  setIcon: d => { peek().icon = d.id; draw(peek()); }, setColor: d => { peek().color = d.id; draw(peek()); },
  saveCat: () => { const l = peek(), name = l.name.trim(); if (!name) return toast('Poné un nombre a la categoría.'); const v = { name, icon: l.icon, color: l.color, type: l.kind }; if (l.id) Object.assign(cat(l.id), v); else S.cats.push({ id: uid(), ...v }); save(); close(); },
  delCat: () => { const l = peek(), n = S.tx.filter(t => t.cat === l.id).length; if (n || S.rules.some(r => r.t.cat === l.id)) return toast(`Esta categoría tiene ${n} movimientos. Cambialos de categoría antes de eliminarla.`); if (S.cats.filter(c => c.type === l.kind).length < 2) return toast('Tiene que quedar al menos una categoría.'); S.cats = S.cats.filter(c => c.id !== l.id); save(); close(); },
  editAcc: d => { const a = d.id ? acc(d.id) : { name: '', icon: 'cash', init: 0 }; open('editAcc', { id: d.id, name: a.name, icon: a.icon, init: a.init ? num(a.init) : '' }); },
  saveAcc: () => { const l = peek(), name = l.name.trim(), init = parseNum(l.init); if (!name) return toast('Poné un nombre a la cuenta.'); if (!Number.isFinite(init)) return toast('El saldo inicial no es un número válido.'); const v = { name, icon: l.icon, init: round(init) }; if (l.id) Object.assign(acc(l.id), v); else S.accs.push({ id: uid(), ...v }); save(); close(); },
  delAcc: () => { const id = peek().id; if (S.accs.length < 2) return toast('Tiene que quedar al menos una cuenta.'); if (S.tx.some(t => t.acc === id || t.to === id) || S.rules.some(r => r.t.acc === id)) return toast('Esta cuenta tiene movimientos. Pasalos a otra cuenta antes de eliminarla.'); S.accs = S.accs.filter(a => a.id !== id); if (S.cfg.acc === id) S.cfg.acc = 'all'; save(); close(); },
  yes: () => { const fn = peek().fn; close(); fn(); },
  backup: () => { download(`mis-finanzas-${today()}.json`, JSON.stringify(S), 'application/json'); toast('Respaldo generado. Revisá tus descargas.'); },
  restore: () => pickFile('.json,application/json', x => { const d = clean(JSON.parse(x)); ask('Restaurar respaldo', `El archivo tiene ${d.tx.length} movimientos. Va a reemplazar los ${S.tx.length} que hay ahora.`, 'Reemplazar', () => { S = d; runRules(); save(); close(); toast('Respaldo restaurado'); }); }),
  csv: () => {
    const q = s => '"' + String(s).replace(/"/g, '""') + '"', n = v => String(v).replace('.', ',');
    const rows = [...S.tx].sort((a, b) => a.date.localeCompare(b.date)).map(t => [t.date.split('-').reverse().join('/'), { in: 'Ingreso', out: 'Gasto', tr: 'Transferencia' }[t.type], q(acc(t.acc).name), q(t.type === 'tr' ? 'A ' + acc(t.to).name : cat(t.cat).name), n(t.type === 'out' ? -t.amount : t.amount), S.cfg.cur, q(t.note)].join(';'));
    download(`movimientos-${today()}.csv`, '\uFEFF' + ['Fecha;Tipo;Cuenta;Categoría;Monto;Moneda;Nota', ...rows].join('\r\n'), 'text/csv'); toast('Archivo generado. Revisá tus descargas.');
  },
  monefy: () => pickFile('.csv,text/csv,text/comma-separated-values', x => { const r = readMonefy(x); ask('Importar desde Monefy', `Se van a agregar ${r.add} movimientos.${r.dup ? ` ${r.dup} ya estaban cargados y se omiten.` : ''}${r.curs.length > 1 ? ` Atención: el archivo mezcla monedas (${r.curs.join(', ')}) y los montos se importan sin convertir.` : ''}`, 'Importar', () => { const before = JSON.stringify(S); S = r.n; if (!save()) return restore(before); close(); toast('Importación lista', () => restore(before)); }, true); }),
  wipe: () => ask('Borrar todo', `Se eliminan ${S.tx.length} movimientos, tus cuentas y categorías. No se puede deshacer.`, 'Borrar todo', () => { S = fresh(); custom = null; save(); close(); })
};
$('#app').addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) ACT[b.dataset.a](b.dataset); });
$('#app').addEventListener('input', e => {
  const k = e.target.dataset.i, l = peek(), v = e.target.value; if (!k || !l) return;
  if (k === 'q') { l.q = v; $('#res').innerHTML = results(v); }
  else if (l.type === 'entry') { if (k === 'freq') l.freq = v; else if (k !== 'date' || v) l.t[k] = v; }
  else if (l.type !== 'prefs') l[k] = v;
});
$('#app').addEventListener('change', e => {
  const k = e.target.dataset.i, v = e.target.value; if (peek()?.type !== 'prefs' || !k) return;
  if (k === 'week') S.cfg.week = +v;
  else if (k === 'cur') S.cfg.cur = v;
  else { const n = parseNum(v); S.cfg.budget = Number.isFinite(n) && n > 0 ? round(n) : 0; }
  save(); draw(peek());
});
addEventListener('keydown', e => {
  const l = peek(); if (!l) return;
  if (e.key === 'Escape') return close();
  if (l.type !== 'entry' || e.ctrlKey || e.metaKey || e.altKey || e.target.matches('input,select')) return;
  const k = { Backspace: 'del', '*': '×', '/': '÷', '-': '−', '.': ',' }[e.key] || e.key;
  if (/^(\d|del|[×÷−+=])$/.test(k) || (k === ',' && dec())) { e.preventDefault(); key(l, k); }
});
// Deslizar a los costados cambia de período
let sx = null, sy;
$('#home').addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
$('#home').addEventListener('touchend', e => { if (sx === null) return; const t = e.changedTouches[0], x = t.clientX - sx, y = t.clientY - sy; sx = null; if (Math.abs(x) > 60 && Math.abs(x) > 2 * Math.abs(y)) ACT.go({ n: x < 0 ? 1 : -1 }); }, { passive: true });
addEventListener('resize', () => ring());
let lastDay = today();
document.addEventListener('visibilitychange', () => { if (document.hidden || lastDay === today()) return; if (anchor === lastDay) anchor = today(); lastDay = today(); runRules(); if (!stack.length) home(); });

runRules(); home();
navigator.storage?.persist?.();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => { });
