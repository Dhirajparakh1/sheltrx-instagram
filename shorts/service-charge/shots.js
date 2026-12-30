// CASE #3: RESTAURANT SERVICE CHARGE : the shot list (Stick Story, @sheltrx "Satark raho").
// Bunty = hair tuft + purple scarf. Manager = curled gold moustache, maroon waistcoat, bow tie. No real restaurant named.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rr, circle, ell, line } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
const { P, GROUND } = K;
const PURPLE = '#7C5CFC', KHAKI = '#B89B63', KHAKI_D = '#94794A';
const txt = (s, x, y, size, fill, w = 900, al = 'center') => { ctx.font = `${w} ${size}px Inter`; ctx.textAlign = al; ctx.textBaseline = 'middle'; ctx.fillStyle = fill; ctx.fillText(s, x, y); };
const bg = (c) => { ctx.fillStyle = c; ctx.fillRect(-300, -300, W + 600, H + 600); };
const shake = (t, a) => Math.sin(t * 60) * a;
function tuft(x, y, r) { for (const [a, l] of [[-0.5, 0.42], [-0.12, 0.6], [0.3, 0.45]]) line([[x + Math.sin(a) * r * 0.9, y - Math.cos(a) * r * 0.9], [x + Math.sin(a * 1.6) * r * (1 + l), y - Math.cos(a * 1.6) * r * (1 + l)]], P.ink, r * 0.13); }
function bunty(o) {
  const h = o.h || 820, d = o.dir || 1, r = h * 0.105, shY = o.y - h * 0.77, hx = o.x + d * r * 0.08, hy = shY - r * 1.12;
  K.person({ ...o, h });
  ctx.save(); const hipY = o.y - h * 0.46; ctx.translate(o.x, hipY); ctx.rotate((o.lean || 0) * d * Math.PI / 180); ctx.translate(-o.x, -hipY);
  tuft(hx, hy, r);
  rr(o.x - r * 0.62, shY - r * 0.2, r * 1.24, r * 0.38, r * 0.19); ctx.fillStyle = PURPLE; ctx.fill();
  line([[o.x - d * r * 0.35, shY + r * 0.05], [o.x - d * r * 0.62, shY + r * 0.95]], PURPLE, r * 0.3);
  ctx.restore();
}
function buntyHead(x, y, r, o = {}) { tuft(x, y, r); K.bigHead(x, y, r, o); }
function bigPhone(x, y, s, inner, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rr(-230, -395, 460, 790, 62); ctx.fillStyle = P.ink; ctx.fill(); ctx.save(); rr(-208, -372, 416, 744, 44); ctx.clip(); inner(); ctx.restore(); ctx.restore(); }
function hang(x, y, r, c, rot) { circle(x, y, r, c); ctx.save(); ctx.translate(x, y + r * 0.1); ctx.rotate(rot); ctx.beginPath(); ctx.arc(0, r * 0.28, r * 0.5, Math.PI * 1.12, Math.PI * 1.88); ctx.strokeStyle = P.white; ctx.lineWidth = r * 0.24; ctx.lineCap = 'butt'; ctx.stroke(); for (const s of [-1, 1]) { rr(s * r * 0.45 - r * 0.17, -r * 0.02, r * 0.34, r * 0.3, r * 0.07); ctx.fillStyle = P.white; ctx.fill(); } ctx.restore(); }
function stamp(s1, x, y, size, sc, rot = -0.1, c = P.red) { if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); ctx.font = `900 ${size}px Inter`; const w = ctx.measureText(s1).width + size * 0.9; rr(-w / 2, -size * 0.8, w, size * 1.6, size * 0.22); ctx.fillStyle = P.white; ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = size * 0.12; ctx.stroke(); txt(s1, 0, size * 0.04, size, c); ctx.restore(); }

const MAROON = '#A63A50', TEAL = '#2F6F73';
function rays(c, x, y, t = 0, a = 0.16) { ctx.save(); ctx.globalAlpha = a; for (let k = 0; k < 14; k++) { const q = k / 14 * TAU + t; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(q) * 1900, y + Math.sin(q) * 1900); ctx.lineTo(x + Math.cos(q + 0.22) * 1900, y + Math.sin(q + 0.22) * 1900); ctx.closePath(); ctx.fillStyle = c; ctx.fill(); } ctx.restore(); }

function face4(x, y, r, o) { K.bigHead(x, y, r, { mood: o.mood || 'happy', look: o.look || [0, 0], blink: o.blink || 0 }); }
/** the manager, chest up. shout 0..1 opens his mouth, fly 0..1 = the moustache takes off */
function manager(x, y, r, o = {}) {
  rr(x - r * 1.5, y + r * 1.2, r * 3, r * 6, r * 0.6); ctx.fillStyle = P.white; ctx.fill(); line([[x, y + r * 0.8], [x, y + r * 1.35]], P.ink, r * 0.45);
  ctx.beginPath(); ctx.moveTo(x - r * 1.5, y + r * 1.9); ctx.lineTo(x - r * 0.75, y + r * 1.22); ctx.lineTo(x, y + r * 2.9); ctx.lineTo(x + r * 0.75, y + r * 1.22); ctx.lineTo(x + r * 1.5, y + r * 1.9); ctx.lineTo(x + r * 1.5, y + r * 7); ctx.lineTo(x - r * 1.5, y + r * 7); ctx.closePath(); ctx.fillStyle = MAROON; ctx.fill();
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(x, y + r * 1.42); ctx.lineTo(x + s * r * 0.48, y + r * 1.2); ctx.lineTo(x + s * r * 0.48, y + r * 1.66); ctx.closePath(); ctx.fillStyle = P.ink; ctx.fill(); } circle(x, y + r * 1.43, r * 0.11, P.gold);
  face4(x, y, r, o);
  // slick side parting
  ctx.beginPath(); ctx.arc(x, y - r * 0.12, r * 1.03, Math.PI * 1.08, Math.PI * 1.92); ctx.quadraticCurveTo(x + r * 0.1, y - r * 0.75, x - r * 0.98, y - r * 0.36); ctx.closePath(); ctx.fillStyle = '#4A3328'; ctx.fill();
  if (o.shout) ell(x + r * 0.1, y + r * 0.62, r * 0.24, r * 0.2 * o.shout, P.white);
  const f = o.fly || 0; ctx.save(); ctx.translate(x + r * 0.1, y + r * (0.33 - f * 0.12)); ctx.rotate(f * 0.25 * Math.sin((o.t || 0) * 30));
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(s * r * 0.3, r * 0.2, s * r * 0.58, -r * 0.05); ctx.quadraticCurveTo(s * r * 0.68, -r * 0.2, s * r * 0.55, -r * 0.24); ctx.strokeStyle = P.gold; ctx.lineWidth = r * 0.13; ctx.lineCap = 'round'; ctx.stroke(); }
  ctx.restore();
}
/** restaurant room; table = draw the table + cloth in front separately with table() */
function room(night) {
  bg('#F1D3A4'); ctx.fillStyle = '#E4BE88'; for (let k = -2; k < 9; k++) ctx.fillRect(k * 160 - 20, -300, 60, 1650);
  ctx.fillStyle = '#8C4A3C'; ctx.fillRect(-300, 1080, W + 600, 280); ctx.fillStyle = '#A85B49'; ctx.fillRect(-300, 1062, W + 600, 28); ctx.fillStyle = '#6E3A34'; ctx.fillRect(-300, 1350, W + 600, 900);
}
function lampAt(x, y, t = 0) { const a = Math.sin(t * 1.6 + x) * 6; line([[x, -300], [x + a, y - 60]], P.ink, 8); ctx.beginPath(); ctx.moveTo(x + a - 85, y + 30); ctx.quadraticCurveTo(x + a, y - 120, x + a + 85, y + 30); ctx.closePath(); ctx.fillStyle = MAROON; ctx.fill(); ell(x + a, y + 32, 42, 18, P.lamp); }
function table(y = 1330) { rr(-120, y, W + 240, 70, 30); ctx.fillStyle = P.white; ctx.fill(); ctx.fillStyle = '#E9EEF2'; ctx.fillRect(-120, y + 60, W + 240, 900); for (let k = 0; k < 9; k++) { ctx.beginPath(); ctx.moveTo(k * 150 - 60, y + 60); ctx.lineTo(k * 150 + 15, y + 135); ctx.lineTo(k * 150 + 90, y + 60); ctx.closePath(); ctx.fillStyle = MAROON; ctx.fill(); } }
function plate(x, y, s = 1) { ell(x, y, 130 * s, 32 * s, '#C9D2DA'); ell(x, y - 6 * s, 120 * s, 26 * s, P.white); ell(x, y - 6 * s, 74 * s, 14 * s, '#E9EEF2'); }
/** printed bill, centred. rows [[name, amount, colour?]], on = scale. strike 0..1 crosses the row index sx */
function bill(x, y, s, rot, title, rows, total, o = {}) {
  if (s <= 0) return; const h = 230 + rows.length * 92 + 120; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  const w = 580, X = -w / 2, Y = -h / 2; ctx.beginPath(); ctx.moveTo(X, Y); ctx.lineTo(X + w, Y); ctx.lineTo(X + w, Y + h); for (let k = 0; k < 12; k++) { ctx.lineTo(X + w - (k + 0.5) * w / 12, Y + h + 24); ctx.lineTo(X + w - (k + 1) * w / 12, Y + h); } ctx.closePath();
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 14; ctx.fillStyle = P.white; ctx.fill(); ctx.restore();
  txt(title, 0, Y + 78, o.tsize || 64, o.tcol || P.navy); ctx.setLineDash([16, 12]); line([[X + 40, Y + 140], [X + w - 40, Y + 140]], '#9AA6B2', 5);
  rows.forEach((r, k) => { const yy = Y + 200 + k * 92, a = r[3] ?? 1; if (a <= 0) return; ctx.setLineDash([]); ctx.save(); ctx.globalAlpha = Math.min(1, a);
    if (r[2]) { rr(X + 18, yy - 42, w - 36, 84, 16); ctx.fillStyle = r[4] || '#FBE1DE'; ctx.fill(); }
    txt(r[0], X + 40, yy + 3, 46, r[2] || P.navy, r[2] ? 900 : 800, 'left'); txt(r[1], X + w - 40, yy + 3, 50, r[2] || P.navy, 900, 'right'); ctx.restore();
    if (o.strike > 0 && o.sx === k) line([[X + 24, yy + 10], [lerp(X + 24, X + w - 24, o.strike), yy - 8]], P.red, 14); });
  ctx.setLineDash([16, 12]); const ty = Y + 200 + rows.length * 92; line([[X + 40, ty - 40], [X + w - 40, ty - 40]], '#9AA6B2', 5); ctx.setLineDash([]);
  txt('TOTAL', X + 40, ty + 26, 58, P.navy, 900, 'left'); txt(total, X + w - 40, ty + 26, 64, P.navy, 900, 'right'); ctx.restore();
}
const FOOD = [['Paneer', '₹450'], ['Biryani', '₹550']];
function cloche(x, y, s, up) { ell(x, y + 6 * s, 210 * s, 40 * s, '#9AA6B2'); ell(x, y, 200 * s, 34 * s, '#C9D2DA'); ctx.save(); ctx.translate(x + 235 * up * s, y - 215 * up * s); ctx.rotate(0.75 * up); ctx.beginPath(); ctx.arc(0, 0, 175 * s, Math.PI, TAU); ctx.closePath(); ctx.fillStyle = '#B8C2CC'; ctx.fill(); ctx.beginPath(); ctx.arc(-20 * s, 0, 125 * s, Math.PI * 1.1, Math.PI * 1.4); ctx.strokeStyle = P.white; ctx.lineWidth = 16 * s; ctx.stroke(); circle(0, -188 * s, 24 * s, '#8A96A3'); ctx.restore(); }
function dial(t) { ctx.fillStyle = '#F4F6FA'; ctx.fillRect(-220, -380, 440, 760); txt('CONSUMER', 0, -318, 42, '#6B7686', 800); txt('HELPLINE', 0, -270, 42, '#6B7686', 800); txt('1915', 0, -160, 160, P.navy); for (let k = 0; k < 10; k++) { const x = k === 9 ? 0 : -120 + (k % 3) * 120, y = -50 + Math.floor(k / 3) * 85; circle(x, y, 36, '#DDE4EE'); txt(String((k + 1) % 10), x, y + 3, 38, P.navy, 800); } hang(0, 302, 52 + 5 * Math.sin(t * 9), P.green, -2.3); }

// ── cover (QS='&cover=1') ──
export function drawCover() {
  bg(P.navy); rays(PURPLE, 540, 1050);
  ctx.save(); ctx.translate(540, 345); ctx.rotate(-0.04); rr(-190, -62, 380, 124, 22); ctx.fillStyle = P.gold; ctx.fill(); txt('CASE #3', 0, 5, 78, P.navy); ctx.restore();
  txt('SERVICE CHARGE', 540, 500, 104, P.white); txt('DENA PADEGA?', 540, 640, 118, P.gold);
  bill(735, 1190, 1.02, 0.05, 'BILL', [...FOOD, ['Service charge', '₹100', P.red]], '₹1,100');
  bunty({ x: 225, y: 1690, h: 830, glow: true, mood: 'scared', look: [1, 0.1], arms: { L: [-35, 60], R: [40, 95] }, legs: { L: [10, 4], R: [-10, 4] } });
}

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const blink = (t) => ((t % 3.1) < 0.12 ? 1 : 0);
  const pop = (lt, a, d = 0.25) => (lt > a ? eob(seg(lt, a, a + d)) : 0);
  const slam = (lt, a, k = 1.4) => (lt > a ? lerp(k, 1, eo(seg(lt, a, a + 0.16))) : 0);

  // 1 · Rs 100 extra on the bill
  { const ex = Wd('sau', 0), kb = Wd('Kis', 0) - 0.06;
    add({ id: 'S01', at: 0, cam: [620, 900], zoom: 0.07, note: 'restaurant table; a big bill, the SERVICE CHARGE row flashes red, Bunty stares', draw(lt, d, t) {
      room(); lampAt(250, 260, t); bunty({ x: 215, y: 1690, h: 860, mood: 'scared', look: [1, 0], arms: { L: [-20, 60], R: [60, 60] } }); table();
      const f = 0.5 + 0.5 * Math.sin(t * 16); bill(690, 840, 1.05, 0.03, 'BILL', [...FOOD, ['Service charge', '₹100', P.white, 1, lt > ex ? (f > 0.5 ? P.red : '#B93A30') : P.red]], '₹1,100');
      K.counterPill('CASE #3', 250, 420, 1);
      stamp('+ ₹100 ?!', 690, 1265, 88, slam(lt, ex, 1.7), -0.05);
    } });
    cue(0.05, 'zip', { gain: 0.6 }); cue(ex, 'slam', { gain: 0.5 });
    add({ id: 'S02', at: kb, cam: [540, 950], zoom: 0.14, note: 'Bunty close-up: KIS BAAT KE?', draw(lt, d, t) {
      bg('#F6D98C'); rays('#FFFFFF', 540, 900, t * 0.25, 0.35); rr(330, 1240, 420, 700, 150); ctx.fillStyle = PURPLE; ctx.fill();
      buntyHead(540 + shake(t, 3), 1000, 290, { mood: 'scared', look: [0, 0.3] }); stamp('KIS BAAT KE?', 540, 345, 104, slam(lt, 0.04), -0.04, P.navy);
    } });
    cue(kb, 'boing', { gain: 0.6 }); }

  // 2 · the manager serves it on a silver plate
  { const st = cut(1), sv = Wd('service', 1) - st;
    add({ id: 'S03', at: st, cam: [540, 950], zoom: 0.08, note: 'manager with a silver cloche; lid lifts on "service": the charge itself', draw(lt, d, t) {
      room(); lampAt(170, 300, t); lampAt(930, 300, t); manager(540, 640, 185, { mood: 'happy', blink: blink(t) }); table(1300);
      const up = eob(seg(lt, sv - 0.05, sv + 0.25)); 
      cloche(540, 1290, 1.25, up); const p = pop(lt, sv + 0.05); if (p > 0) stamp('SERVICE CHARGE ₹100', 540, 1215, 62, p, -0.02);
      K.counterPill('MANAGER', 540, 330, pop(lt, 0.05) * 1.1);
    } });
    cue(st, 'whoosh'); cue(st + sv, 'sparkle', { dur: 0.7 }); cue(st + sv + 0.08, 'pop'); }

  // 3 · service? I fetched my own water
  { const st = cut(2), pa = Wd('Paani', 2) - st, kh = Wd('khud', 2) - st;
    add({ id: 'S04', at: st, cam: [540, 1000], zoom: 0.07, note: 'flashback: Bunty fills his own glass at the water cooler; SELF SERVICE stamp', draw(lt, d, t) {
      room(); lampAt(300, 300, t);
      rr(690, 900, 280, 660, 26); ctx.fillStyle = '#E9EEF2'; ctx.fill(); ctx.strokeStyle = P.ink; ctx.lineWidth = 8; ctx.stroke(); rr(715, 610, 230, 300, 50); ctx.fillStyle = '#9FD3EC'; ctx.fill(); ctx.stroke(); rr(715, 700, 230, 200, 40); ctx.fillStyle = '#5FB4DE'; ctx.fill();
      for (let k = 0; k < 3; k++) { const q = (t * 0.9 + k * 0.33) % 1; circle(780 + k * 45, 880 - q * 160, 9 + k * 2, '#CFEBF8'); }
      rr(640, 985, 80, 34, 10); ctx.fillStyle = P.red; ctx.fill();
      bunty({ x: 330, y: GROUND, h: 840, mood: 'determined', look: [1, 0], blink: blink(t), arms: { L: [-20, 20], R: [58, 22] }, hold: (x, y) => { const f = seg(lt, pa - 0.1, kh + 0.4); if (lt > pa - 0.1) line([[655, 1020], [655, y + 25]], '#5FB4DE', 14); const gx = 655; line([[x, y], [gx - 40, y - 5]], P.ink, 26); rr(gx - 45, y - 65, 90, 125, 12); ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.fill(); ctx.save(); rr(gx - 45, y - 65, 90, 125, 12); ctx.clip(); ctx.fillStyle = '#5FB4DE'; ctx.fillRect(gx - 45, y + 60 - 105 * f, 90, 110); ctx.restore(); rr(gx - 45, y - 65, 90, 125, 12); ctx.strokeStyle = P.ink; ctx.lineWidth = 7; ctx.stroke(); } });
      txt('PAANI', 830, 1130, 62, '#4A90E2');
      stamp('SELF SERVICE!', 540, 420, 110, slam(lt, kh), -0.05, P.navy);
    } });
    cue(st, 'whoosh', { gain: 0.6 }); cue(st + pa, 'bubbles', { dur: 0.7, gain: 0.6 }); cue(st + kh, 'slam', { gain: 0.45 }); }

  // 4 · compulsory hai!
  { const st = cut(3), co = Wd('compulsory', 3) - st;
    add({ id: 'S05', at: st, cam: [540, 900], zoom: 0.14, note: 'manager looms on red rays, COMPULSORY slams', draw(lt, d, t) {
      bg(P.navy); rays(P.red, 540, 900, t * 0.3, 0.4); const on = lt > co; manager(540 + (on ? shake(t, 4) : 0), 860, 270, { mood: 'determined', shout: on ? 0.5 + 0.5 * Math.abs(Math.sin(t * 14)) : 0 });
      stamp('COMPULSORY!', 540, 400, 100, slam(lt, co, 1.7), -0.05);
    } });
    cue(st, 'whoosh', { gain: 0.6 }); cue(st + co, 'slam', { gain: 0.55 }); }

  // 5 · Bunty writes his own bill
  { const st = cut(4), ap = Wd('apna', 4) - st;
    add({ id: 'S06', at: st, cam: [540, 950], zoom: 0.08, note: 'Bunty with a pen and his own paper, BUNTY KA BILL', draw(lt, d, t) {
      room(); lampAt(880, 280, t); bunty({ x: 250, y: 1690, h: 880, mood: 'happy', look: [1, 0.4], arms: { L: [-20, 60], R: [-12, 40] } }); table();
      bill(720, 900, Math.max(0.01, pop(lt, 0.05)), -0.04, 'BUNTY KA BILL', [['. . . . . .', '. . .'], ['. . . . . .', '. . .']], '???', { tcol: PURPLE, tsize: 60 });
      const px = 620 + 110 * Math.sin(t * 7), py = 925 + 12 * Math.sin(t * 25); line([[250, 1030], [400, 1160], [px + 62, py - 92]], P.ink, 30); circle(px + 62, py - 92, 30, P.ink); ctx.save(); ctx.translate(px, py); ctx.rotate(0.6); rr(-14, -190, 28, 170, 8); ctx.fillStyle = P.gold; ctx.fill(); ctx.beginPath(); ctx.moveTo(-14, -22); ctx.lineTo(14, -22); ctx.lineTo(0, 10); ctx.closePath(); ctx.fillStyle = P.ink; ctx.fill(); ctx.restore();
    } });
    cue(st, 'zip', { gain: 0.6 }); cue(st + 0.1, 'pop'); cue(st + ap, 'slide', { dur: 0.6, gain: 0.5 }); }

  // 6 · 40 minutes of waiting
  { const st = cut(5), wt = Wd('waiting', 5) - 0.08, ds = Wd('do', 5) - wt;
    add({ id: 'S07', at: st, cam: [540, 950], zoom: 0.07, note: 'flashback: sleepy Bunty, cobwebs, clock spinning, 40 MINUTE', draw(lt, d, t) {
      room(); const cx = 740, cy = 640; circle(cx, cy, 200, P.ink); circle(cx, cy, 178, P.white); for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; line([[cx + Math.sin(a) * 145, cy - Math.cos(a) * 145], [cx + Math.sin(a) * 162, cy - Math.cos(a) * 162]], P.ink, 9); }
      const a = lt * 9; line([[cx, cy], [cx + Math.sin(a) * 135, cy - Math.cos(a) * 135]], P.ink, 14); line([[cx, cy], [cx + Math.sin(a / 12 + 2) * 85, cy - Math.cos(a / 12 + 2) * 85]], P.red, 16); circle(cx, cy, 16, P.ink);
      buntyHead(300, 1130 + 8 * Math.sin(t * 3), 165, { mood: 'sleepy', look: [0, 0.5] }); rr(185, 1290, 230, 200, 60); ctx.fillStyle = PURPLE; ctx.fill();
      // cobweb from his head to the lamp cord
      for (let k = 0; k < 4; k++) line([[300, 1000], [40 + k * 70, 560]], 'rgba(255,255,255,0.9)', 5); for (let k = 1; k < 4; k++) { const q = k / 4; line([0, 1, 2, 3].map((j) => [lerp(300, 40 + j * 70, q), lerp(1000, 560, q) + (j % 3 ? 14 : 0)]), 'rgba(255,255,255,0.9)', 5); }
      table(1330); plate(690, 1330, 1.15);
      for (let k = 0; k < 3; k++) { const q = (lt * 0.7 + k * 0.33) % 1; ctx.save(); ctx.globalAlpha = 1 - q; txt('Z', 470 + q * 90, 1010 - q * 200, 60 + q * 40, PURPLE); ctx.restore(); }
      stamp('40 MINUTE', 540, 340, 110, slam(lt, 0.06), -0.04, P.navy);
    } });
    cue(st, 'whoosh', { gain: 0.6 }); cue(st + 0.1, 'thud', { gain: 0.5 });
    add({ id: 'S08', at: wt, cam: [540, 850], zoom: 0.1, note: 'his handwritten bill fills the frame: WAITING CHARGE 200', draw(lt, d, t) {
      bg(PURPLE); rays('#FFFFFF', 540, 850, t * 0.15, 0.12); const on = pop(lt, 0.02);
      bill(540, 830, 1.5, -0.03 + 0.01 * Math.sin(t * 6), 'BUNTY KA BILL', [['Waiting charge', lt > ds ? '₹200' : '', '#3F8A3C', on, '#DDF0D9'], ['(40 min)', '']], lt > ds ? '₹200' : '', { tcol: PURPLE, tsize: 60 });
    } });
    cue(wt, 'whoosh', { gain: 0.6 }); cue(wt + 0.05, 'pop'); cue(wt + ds, 'slam', { gain: 0.5 }); }

  // 7 · yeh kaun deta hai?!
  { const st = cut(6), ka = Wd('kaun', 6) - st;
    add({ id: 'S09', at: st, cam: [540, 950], zoom: 0.12, note: 'manager holding Bunty ka bill, moustache flapping, outraged', draw(lt, d, t) {
      bg(P.navy); rays(P.red, 540, 860, t * 0.3, 0.45); const x = 540 + shake(t, 6); manager(x, 800, 270, { mood: 'scared', look: [0, 0.8], shout: 0.6 + 0.6 * Math.abs(Math.sin(t * 14)), fly: 1, t });
      bill(790, 1190, 0.52, 0.1 + 0.03 * Math.sin(t * 25), 'BUNTY KA BILL', [['Waiting charge', '₹200', '#3F8A3C', 1, '#DDF0D9']], '₹200', { tcol: PURPLE, tsize: 60 });
      stamp('YEH KAUN DETA HAI?!', 540, 380, 68, slam(lt, ka), -0.04);
    } });
    cue(st, 'whoosh'); cue(st + ka, 'thud', { gain: 0.6 }); }

  // 8 · compulsory hai, sir!
  { const st = cut(7) - 0.55, co = Wd('compulsory', 7) - st;
    add({ id: 'S10', at: st, cam: [540, 950], zoom: 0.05, note: 'split screen: smug Bunty over the frozen manager; COMPULSORY HAI, SIR!', draw(lt, d, t) {
      ctx.save(); ctx.beginPath(); ctx.rect(-300, -300, W + 600, 1130); ctx.clip(); bg('#F6D98C'); rays('#FFFFFF', 540, 620, t * 0.2, 0.35); rr(380, 780, 320, 400, 110); ctx.fillStyle = PURPLE; ctx.fill(); buntyHead(540, 580 + 10 * Math.abs(Math.sin(t * 12)) * (lt < 0.6 ? 1 : 0.2), 205, { mood: 'happy' });
      ctx.restore(); ctx.save(); ctx.beginPath(); ctx.rect(-300, 830, W + 600, 1500); ctx.clip(); bg(TEAL); manager(540, 1170, 175, { mood: 'worried', look: [0, -0.8], shout: 0.7 }); ctx.restore();
      ctx.fillStyle = P.white; ctx.fillRect(-300, 820, W + 600, 20);
      stamp('COMPULSORY HAI, SIR!', 540, 850, 72, slam(lt, co, 1.3), -0.04, PURPLE);
    } });
    cue(st, 'zip', { gain: 0.6 }); cue(st + co, 'slam', { gain: 0.5 }); cue(st + co + 0.3, 'boing', { gain: 0.5 }); }

  // 9 · the rule
  { const st = cut(8), sv = Wd('service', 8) - st, mz = Wd('marzi', 8) - st, mj = Wd('majboori', 8) - st, na = Wd('nahi', 8) - st;
    add({ id: 'S11', at: st, cam: [540, 850], zoom: 0.03, note: 'rule card: SERVICE CHARGE = tumhari marzi (check), majboori (cross)', draw(lt, d, t) {
      bg(P.navy); rays(PURPLE, 540, 850, t * 0.04);
      if (lt < mz) { rr(330, 1160, 420, 700, 150); ctx.fillStyle = PURPLE; ctx.fill(); buntyHead(540, 920, 280, { mood: 'determined', look: [0, 0], blink: blink(t) }); }
      if (lt < sv) stamp('YAAD RAKHO', 540, 400, 104, pop(lt, 0.05), -0.03, PURPLE); else stamp('SERVICE CHARGE', 540, 400, 96, pop(lt, sv), -0.03, P.navy);
      const row = (y, s, c, a, b, mark) => { if (s <= 0) return; ctx.save(); ctx.translate(540, y); ctx.scale(s, s); rr(-450, -165, 900, 330, 40); ctx.fillStyle = P.white; ctx.fill(); rr(-450, -165, 26, 330, [26, 0, 0, 26]); ctx.fillStyle = c; ctx.fill(); txt(a, -385, -58, 80, c, 900, 'left'); txt(b, -385, 56, 48, P.navy, 800, 'left'); ctx.restore(); mark(); };
      row(700, pop(lt, mz), '#3F8A3C', 'TUMHARI MARZI', 'dena hai toh do', () => K.check(885, 756, pop(lt, mz + 0.18) * 1.05));
      row(1090, pop(lt, mj), P.red, 'MAJBOORI', 'koi zabardasti nahi', () => K.cross(885, 1090, pop(lt, na) * 1.25));
    } });
    cue(st, 'whoosh'); cue(st + 0.05, 'pop'); cue(st + sv, 'pop'); cue(st + mz, 'pop'); cue(st + mj, 'pop'); cue(st + na, 'thud', { gain: 0.6 }); }

  // 10 · ask them to take it off
  { const st = cut(9), bo = Wd('Bolo', 9) - st, ha = Wd('ise', 9) - st;
    add({ id: 'S12', at: st, cam: [600, 900], zoom: 0.07, note: 'the bill again: the service charge row is struck out on "hatao", total drops to 1,000', draw(lt, d, t) {
      room(); lampAt(200, 290, t); bunty({ x: 200, y: 1690, h: 860, mood: 'determined', look: [1, 0], blink: blink(t), arms: { L: [-20, 60], R: lt > bo ? [80, 15] : [40, 70] } }); table();
      const k = eo(seg(lt, ha, ha + 0.22)); bill(710, 860, 1.05, 0.02, 'BILL', [...FOOD, ['Service charge', '₹100', P.red]], k > 0.6 ? '₹1,000' : '₹1,100', { strike: k, sx: 2 });
      stamp('ISE HATAO!', 650, 415, 104, pop(lt, bo), -0.05, P.navy); K.check(960, 1190, pop(lt, ha + 0.22) * 1.0);
    } });
    cue(st, 'whoosh', { gain: 0.6 }); cue(st + ha, 'slide', { dur: 0.3, gain: 0.8 }); cue(st + ha + 0.22, 'pop'); }

  // 11 · 1915
  { const st = L(10), nm = Wd('1915', 10) - st;
    add({ id: 'S13', at: st, cam: [540, 950], zoom: 0.06, note: 'phone dials 1915, National Consumer Helpline pill', draw(lt, d, t) {
      room(); bigPhone(720, 990, 1, () => dial(t)); bunty({ x: 235, y: GROUND, h: 820, mood: 'determined', look: [1, 0], blink: blink(t), arms: { L: [-20, 100], R: [85, 10] } });
      stamp('1915', 540, 340, 170, slam(lt, nm, 1.6), -0.04); K.counterPill('National Consumer Helpline', 540, 520, pop(lt, nm + 0.25) * 0.9);
    } });
    cue(st, 'zip', { gain: 0.5 }); cue(st + nm, 'slam', { gain: 0.5 }); cue(st + nm + 0.25, 'pop', { gain: 0.5 }); }

  // 12 · send it to whoever pays the New Year bill
  { const st = cut(11), bi = Wd('bill', 11) - st, bh = Wd('bhejo', 11) - st;
    add({ id: 'S14', at: st, cam: [540, 1000], zoom: 0.05, note: 'New Year party: friend in a party hat holds a very long bill; paper plane lands on "bhejo"', draw(lt, d, t) {
      bg('#2B2350'); ctx.fillStyle = '#1E1940'; ctx.fillRect(-300, 1350, W + 600, 900);
      for (let k = 0; k < 9; k++) { const x = -20 + k * 135, y = 200 + Math.sin(k / 8 * Math.PI) * 70; circle(x, y, 20, [P.gold, P.red, P.green, '#4A90E2'][(k + Math.floor(t * 4)) % 4]); }
      for (let k = 0; k < 26; k++) { const y = ((k * 173 + t * 260) % 1450) - 40; ctx.save(); ctx.translate((k * 211) % 1080, y); ctx.rotate(t * 3 + k); ctx.fillStyle = [P.gold, P.red, P.green, '#4A90E2', '#F29AA7'][k % 5]; ctx.fillRect(-10, -6, 20, 12); ctx.restore(); }
      const got = lt > bh, y0 = 960, len = eo(seg(lt, bi - 0.15, bi + 0.45));
      // the long bill
      if (len > 0) { const h = 60 + 430 * len; rr(640, y0, 240, h, 6); ctx.fillStyle = P.white; ctx.fill(); ctx.save(); rr(640, y0, 240, h, 6); ctx.clip(); txt('BILL', 760, y0 + 48, 50, P.navy); for (let k = 0; k < 8; k++) { line([[665, y0 + 105 + k * 46], [770, y0 + 105 + k * 46]], '#9AA6B2', 10); line([[805, y0 + 105 + k * 46], [855, y0 + 105 + k * 46]], '#9AA6B2', 10); } ctx.restore(); }
      K.person({ glow: true, x: 400, y: GROUND, h: 830, mood: got ? 'happy' : 'scared', look: [got ? 0 : 1, got ? -0.8 : 0.5], arms: { L: got ? [-120, -20] : [-15, 20], R: [88, 6] } });
      ctx.save(); ctx.translate(405, 745); ctx.beginPath(); ctx.moveTo(-62, 20); ctx.lineTo(62, 20); ctx.lineTo(0, -130); ctx.closePath(); ctx.fillStyle = PURPLE; ctx.fill(); line([[-38, -16], [44, -16]], P.gold, 14); line([[-20, -62], [22, -62]], P.gold, 12); circle(0, -132, 20, P.gold); ctx.restore();
      const q = eo(seg(lt, bh - 0.6, bh + 0.05)); if (q > 0) { const px = lerp(1150, 170, q), py = 560 + Math.sin(q * Math.PI) * -100 + 210 * q; ctx.save(); ctx.translate(px, py); ctx.rotate(-0.15); ctx.scale(-1.35, 1.35); ctx.beginPath(); ctx.moveTo(100, 0); ctx.lineTo(-90, -62); ctx.lineTo(-50, 4); ctx.closePath(); ctx.fillStyle = P.white; ctx.fill(); ctx.beginPath(); ctx.moveTo(100, 0); ctx.lineTo(-50, 4); ctx.lineTo(-74, 62); ctx.closePath(); ctx.fillStyle = '#DCD3FF'; ctx.fill(); ctx.strokeStyle = PURPLE; ctx.lineWidth = 7; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore(); }
      stamp('BILL DENE WALE KO BHEJO', 540, 400, 62, pop(lt, bi + 0.1), -0.03, PURPLE);
    } });
    cue(st, 'whoosh', { gain: 0.6 }); cue(st + bi, 'slide', { dur: 0.5, gain: 0.6 }); cue(st + bh - 0.55, 'zip', { gain: 0.7 }); cue(st + bh + 0.1, 'pop'); }

  // 13 · SheltrX. Satark raho.
  { const st = cut(12), sa = Wd('Satark', 12) - st;
    add({ id: 'S15', at: st, cam: [540, 1000], zoom: 0.05, note: 'sheltrx pill, Bunty salutes beside a shield, SATARK RAHO, follow pill', draw(lt, d, t) {
      K.livingRoom({}); const p = eob(seg(lt, 0, 0.3)); ctx.save(); ctx.translate(540, 370); ctx.scale(p, p); rr(-300, -90, 600, 180, 90); ctx.fillStyle = PURPLE; ctx.fill(); txt('sheltrx', 0, -2, 124, P.white); ctx.restore();
      bunty({ x: 330, y: GROUND, h: 800, mood: 'happy', look: [1, 0], arms: { L: [-20, 30], R: lt > sa ? [115, 105] : [20, 30] } });
      const q = pop(lt, sa); if (q > 0) { ctx.save(); ctx.translate(770, 1090); ctx.scale(q, q); ctx.beginPath(); ctx.moveTo(0, -210); ctx.quadraticCurveTo(90, -150, 175, -150); ctx.quadraticCurveTo(190, 90, 0, 210); ctx.quadraticCurveTo(-190, 90, -175, -150); ctx.quadraticCurveTo(-90, -150, 0, -210); ctx.closePath(); ctx.fillStyle = PURPLE; ctx.fill(); ctx.strokeStyle = P.gold; ctx.lineWidth = 18; ctx.stroke(); ctx.restore(); K.check(770, 1080, q * 1.35); }
      K.counterPill('SATARK RAHO', 540, 540, pop(lt, sa) * 1.05); K.counterPill('@sheltrx ko follow karo', 540, 648, pop(lt, Le(12) - st + 0.05) * 0.8);
    } });
    cue(st, 'whoosh', { gain: 0.6 }); cue(st + 0.05, 'pop'); cue(st + sa, 'plop'); cue(Le(12) + 0.05, 'sparkle', { dur: 0.8 }); }

  return { shots: S, cues: CUES };
}
