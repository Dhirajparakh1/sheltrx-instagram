// CASE #4: BIJLI KAT JAYEGI MESSAGE : the shot list (Stick Story, @sheltrx "Satark raho").
// Bunty = hair tuft + purple scarf. Fake officer = yellow helmet with a bolt, orange vest, grey moustache. No real company named.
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
function rays(c, x, y, t = 0, a = 0.16) { ctx.save(); ctx.globalAlpha = a; for (let k = 0; k < 14; k++) { const q = k / 14 * TAU + t; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(q) * 1900, y + Math.sin(q) * 1900); ctx.lineTo(x + Math.cos(q + 0.22) * 1900, y + Math.sin(q + 0.22) * 1900); ctx.closePath(); ctx.fillStyle = c; ctx.fill(); } ctx.restore(); }
const ORANGE = '#E8833A', YEL = '#F6C445', NIGHT = '#1B2140';
function bolt(x, y, s, c = P.gold) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(14, -60); ctx.lineTo(-34, 8); ctx.lineTo(-4, 8); ctx.lineTo(-14, 60); ctx.lineTo(34, -12); ctx.lineTo(4, -12); ctx.closePath(); ctx.fillStyle = c; ctx.fill(); ctx.restore(); }
/** the fake "bijli officer", chest up. tache 0 straight .. 1 hanging, tilt = helmet tilt */
function fraud(x, y, r, o = {}) {
  rr(x - r * 1.6, y + r * 1.25, r * 3.2, r * 6, r * 0.6); ctx.fillStyle = '#5B6B82'; ctx.fill();
  line([[x, y + r * 0.8], [x, y + r * 1.4]], P.ink, r * 0.45);
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(x + s * r * 0.35, y + r * 1.25); ctx.lineTo(x + s * r * 1.2, y + r * 1.25); ctx.lineTo(x + s * r * 1.35, y + r * 7); ctx.lineTo(x + s * r * 0.08, y + r * 7); ctx.closePath(); ctx.fillStyle = ORANGE; ctx.fill(); ctx.fillStyle = '#F7E9A8'; ctx.fillRect(x + s * r * 0.72 - r * 0.58, y + r * 2.35, r * 1.16, r * 0.2); }
  K.bigHead(x, y, r, { mood: o.mood || 'determined', look: o.look || [0, 0], blink: o.blink || 0 });
  const tc = o.tache || 0; ctx.save(); ctx.translate(x + r * 0.1 - tc * r * 0.12, y + r * (0.36 + tc * 0.12)); ctx.rotate(tc * 0.75);
  ctx.beginPath(); ctx.moveTo(0, -r * 0.06); ctx.bezierCurveTo(r * 0.2, -r * 0.2, r * 0.45, r * 0.1, r * 0.62, -r * 0.14); ctx.bezierCurveTo(r * 0.5, r * 0.24, r * 0.2, r * 0.22, 0, r * 0.08);
  ctx.bezierCurveTo(-r * 0.2, r * 0.22, -r * 0.5, r * 0.24, -r * 0.62, -r * 0.14); ctx.bezierCurveTo(-r * 0.45, r * 0.1, -r * 0.2, -r * 0.2, 0, -r * 0.06); ctx.fillStyle = '#D9D9DE'; ctx.fill(); ctx.restore();
  if (o.shout) ell(x + r * 0.1, y + r * 0.66, r * 0.2, r * 0.17 * o.shout, P.white);
  // helmet
  ctx.save(); ctx.translate(x, y - r * 0.45); ctx.rotate(o.tilt || 0); ctx.beginPath(); ctx.moveTo(-r * 1.05, 0); ctx.bezierCurveTo(-r * 1.05, -r * 1.25, r * 1.05, -r * 1.25, r * 1.05, 0); ctx.closePath(); ctx.fillStyle = YEL; ctx.fill();
  rr(-r * 0.13, -r * 0.98, r * 0.26, r * 0.98, r * 0.1); ctx.fillStyle = '#E0A92C'; ctx.fill(); rr(-r * 1.28, -r * 0.1, r * 2.56, r * 0.22, r * 0.11); ctx.fillStyle = '#E0A92C'; ctx.fill(); circle(0, -r * 0.45, r * 0.25, P.white); bolt(0, -r * 0.45, r * 0.0034, P.red); ctx.restore();
}
/** big wire cutters, jaws point left; open 0..1 */
function cutters(x, y, s, open, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  for (const d of [-1, 1]) { ctx.save(); ctx.rotate(d * (0.06 + open * 0.38));
    line([[20, d * 8], [170, d * 34], [420, d * 40]], P.red, 46);
    ctx.beginPath(); ctx.moveTo(30, -d * 20); ctx.lineTo(-60, -d * -2); ctx.lineTo(-200, d * -2); ctx.quadraticCurveTo(-120, d * 78, 30, d * 42); ctx.closePath(); ctx.fillStyle = '#AEB8C4'; ctx.fill(); ctx.strokeStyle = P.ink; ctx.lineWidth = 7; ctx.stroke(); ctx.restore(); }
  circle(0, 0, 30, P.ink); circle(0, 0, 12, '#AEB8C4'); ctx.restore();
}
function bulb(x, y, s, on) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (on) { const g = ctx.createRadialGradient(0, 110, 30, 0, 110, 420); g.addColorStop(0, 'rgba(255,224,130,0.75)'); g.addColorStop(1, 'rgba(255,224,130,0)'); ctx.fillStyle = g; ctx.fillRect(-430, -320, 860, 860); }
  circle(0, 110, 92, on ? '#FFE07A' : '#4A5374'); ctx.beginPath(); ctx.moveTo(-60, 50); ctx.lineTo(-38, -10); ctx.lineTo(38, -10); ctx.lineTo(60, 50); ctx.closePath(); ctx.fill();
  line([[-26, 105], [-12, 75], [0, 105], [12, 75], [26, 105]], on ? '#E08A1E' : '#2B3353', 8); rr(-42, -62, 84, 58, 10); ctx.fillStyle = '#8E9AA8'; ctx.fill(); ctx.restore();
}
function candle(x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const g = ctx.createRadialGradient(0, -190, 10, 0, -190, 330); g.addColorStop(0, 'rgba(255,200,100,0.55)'); g.addColorStop(1, 'rgba(255,200,100,0)'); ctx.fillStyle = g; ctx.fillRect(-340, -530, 680, 680);
  ell(0, 0, 78, 18, '#8E9AA8'); rr(-32, -140, 64, 140, 10); ctx.fillStyle = '#F7EFDD'; ctx.fill(); line([[0, -140], [0, -160]], P.ink, 7); const f = Math.sin(t * 17) * 5; ctx.beginPath(); ctx.moveTo(f, -250); ctx.quadraticCurveTo(38, -185, 0, -152); ctx.quadraticCurveTo(-38, -185, f, -250); ctx.fillStyle = '#FFB53E'; ctx.fill(); ell(0, -172, 10, 17, '#FFF1B8'); ctx.restore();
}
function plugTop(x, y, s, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); for (const k of [-24, 24]) { rr(k - 8, -98, 16, 50, 6); ctx.fillStyle = '#C3CBD4'; ctx.fill(); } rr(-58, -55, 116, 110, 24); ctx.fillStyle = P.white; ctx.fill(); ctx.strokeStyle = P.ink; ctx.lineWidth = 8; ctx.stroke(); bolt(0, 0, 0.55, P.green); ctx.beginPath(); ctx.moveTo(0, 55); ctx.bezierCurveTo(0, 190, 130, 130, 110, 300); ctx.strokeStyle = P.white; ctx.lineWidth = 15; ctx.stroke(); ctx.restore(); }
/** the fake message, in bigPhone units (screen ±208 x ±372) */
function sms(t = 0) {
  ctx.fillStyle = '#E9EEF6'; ctx.fillRect(-220, -380, 440, 760); ctx.fillStyle = P.white; ctx.fillRect(-220, -380, 440, 130); circle(-145, -312, 36, '#9AA6B2'); txt('?', -145, -309, 46, P.white); txt('98XXX-XXXXX', -95, -326, 32, P.navy, 900, 'left'); txt('unknown number', -95, -288, 25, '#6B7686', 800, 'left');
  rr(-185, -215, 370, 430, 30); ctx.fillStyle = P.white; ctx.fill(); bolt(-135, -160, 0.55, P.red); txt('Bijli Officer', -100, -158, 42, P.red, 900, 'left');
  txt('Aaj raat', -160, -85, 46, P.navy, 800, 'left'); txt('9 BAJE', -160, -25, 62, P.red, 900, 'left'); txt('bijli kat jayegi!', -160, 40, 44, P.navy, 800, 'left'); txt('Turant call karo:', -160, 110, 37, P.navy, 800, 'left'); txt('98XXX-XXXXX', -160, 164, 38, '#2F6FD0', 900, 'left');
  const p = 1 + 0.06 * Math.sin(t * 14); ctx.save(); ctx.translate(0, 295); ctx.scale(p, p); rr(-120, -42, 240, 84, 42); ctx.fillStyle = P.green; ctx.fill(); txt('CALL', 0, 3, 46, P.white); ctx.restore();
}
function lowBatt(t) { ctx.fillStyle = '#12141C'; ctx.fillRect(-220, -380, 440, 760); const on = (t * 2.4) % 1 < 0.6; rr(-130, -130, 240, 130, 24); ctx.strokeStyle = P.white; ctx.lineWidth = 12; ctx.stroke(); rr(118, -92, 20, 54, 8); ctx.fillStyle = P.white; ctx.fill(); if (on) { rr(-113, -113, 24, 96, 8); ctx.fillStyle = P.red; ctx.fill(); } txt('2%', 0, 110, 170, on ? P.red : '#8F2F2B'); txt('battery', 0, 220, 48, '#B9C3D3', 800); }
function officialApp() {
  ctx.fillStyle = '#F4F6FA'; ctx.fillRect(-220, -380, 440, 760); ctx.fillStyle = '#3F8A3C'; ctx.fillRect(-220, -380, 440, 175); bolt(-150, -292, 0.72, P.white); txt('BIJLI COMPANY', -108, -310, 36, P.white, 900, 'left'); txt('official app', -108, -262, 34, '#DDF0D9', 800, 'left');
  rr(-180, -165, 360, 330, 28); ctx.fillStyle = P.white; ctx.fill(); txt('Aapka bill', 0, -110, 44, '#6B7686', 800); txt('₹840', 0, -15, 120, P.navy); txt('Last date: 15 Jan', 0, 90, 38, P.navy, 800); rr(-150, 215, 300, 92, 46); ctx.fillStyle = '#3F8A3C'; ctx.fill(); txt('BILL DEKHO', 0, 263, 42, P.white);
}
/** dark flat: no power. fan, dead bulb, dark window */
function darkRoom(t, full = true) {
  bg('#262C4E'); ctx.fillStyle = '#1A1F3A'; ctx.fillRect(-300, 1350, W + 600, 900); ctx.fillStyle = '#323A63'; ctx.fillRect(-300, 1332, W + 600, 20);
  rr(660, 520, 320, 380, 12); ctx.fillStyle = '#3C456F'; ctx.fill(); rr(680, 540, 280, 340, 6); ctx.fillStyle = '#10142B'; ctx.fill(); circle(900, 610, 34, '#F4EBC8'); for (let k = 0; k < 3; k++) { ctx.fillStyle = '#1E2444'; ctx.fillRect(690 + k * 92, 720 - k * 24, 78, 170 + k * 24); } line([[820, 540], [820, 880]], '#3C456F', 12);
  if (full) { line([[300, -300], [300, 430]], '#10142B', 14); bulb(300, 470, 0.8, false); }
}
function plane(x, y, s = 1.35) { ctx.save(); ctx.translate(x, y); ctx.rotate(-0.15); ctx.scale(-s, s); ctx.beginPath(); ctx.moveTo(100, 0); ctx.lineTo(-90, -62); ctx.lineTo(-50, 4); ctx.closePath(); ctx.fillStyle = P.white; ctx.fill(); ctx.beginPath(); ctx.moveTo(100, 0); ctx.lineTo(-50, 4); ctx.lineTo(-74, 62); ctx.closePath(); ctx.fillStyle = '#DCD3FF'; ctx.fill(); ctx.strokeStyle = PURPLE; ctx.lineWidth = 7; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore(); }

// ── cover (QS='&cover=1') ──
export function drawCover() {
  bg(P.navy); rays(P.red, 540, 1050, 0, 0.2);
  ctx.save(); ctx.translate(540, 345); ctx.rotate(-0.04); rr(-190, -62, 380, 124, 22); ctx.fillStyle = P.gold; ctx.fill(); txt('CASE #4', 0, 5, 78, P.navy); ctx.restore();
  txt('BIJLI KAT', 540, 505, 158, P.white); txt('JAYEGI?', 540, 665, 168, P.gold);
  bigPhone(745, 1200, 1.06, () => sms(0.11), 0.05);
  bunty({ x: 235, y: 1690, h: 830, glow: true, mood: 'scared', look: [1, 0.1], arms: { L: [-35, 60], R: [45, 95] }, legs: { L: [14, 6], R: [-12, 6] } });
}

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const blink = (t) => ((t % 3.1) < 0.12 ? 1 : 0);
  const pop = (lt, a, d = 0.25) => (lt > a ? eob(seg(lt, a, a + d)) : 0);
  const slam = (lt, a, k = 1.5) => (lt > a ? lerp(k, 1, eo(seg(lt, a, a + 0.16))) : 0);

  // 1 · the threat: cutters on the wire, snip on "kat"
  { const nb = Wd('nau', 0), kt = Wd('kat', 0) + 0.06;
    add({ id: 'S01', at: 0, cam: [540, 900], zoom: 0.09, note: 'giant cutters around the wire of a glowing bulb, Bunty below; snip on "kat", lights out', draw(lt, d, t) {
      const off = lt > kt, fall = off ? Math.pow(lt - kt, 2) * 2600 : 0;
      bg(off ? NIGHT : '#3A3F74'); ctx.fillStyle = off ? '#12162E' : '#2A2F5C'; ctx.fillRect(-300, 1350, W + 600, 900);
      line([[540, -300], [540, off ? 640 : 760]], P.ink, 16); if (off) for (let k = 0; k < 6; k++) { const q = seg(lt, kt, kt + 0.35), a = k / 6 * TAU; if (q < 1) line([[540 + Math.cos(a) * 60 * q, 660 + Math.sin(a) * 60 * q], [540 + Math.cos(a) * 150 * q, 660 + Math.sin(a) * 150 * q]], P.gold, 10); }
      bulb(540, 800 + fall, 1.25, !off);
      const op = off ? 0 : 0.55 + 0.35 * Math.sin(t * 9); cutters(600, 660, 1.05, op, -0.12);
      bunty({ glow: true, x: 225, y: GROUND, h: 800, mood: 'scared', look: [0.8, -0.9], arms: { L: [-40, 70], R: [40, 110] }, lean: -4 });
      K.counterPill('CASE #4', 220, 330, 1); stamp('RAAT 9 BAJE!', 610, 430, 84, slam(lt, nb, 1.7), -0.05);
    } });
    cue(0.05, 'zip', { gain: 0.6 }); cue(nb, 'slam', { gain: 0.5 }); cue(kt, 'thud', { gain: 0.9 }); cue(kt + 0.02, 'sparkle', { dur: 0.4, gain: 0.5 }); }

  // 2 · the message
  { const st = cut(1), of = Wd('officer', 1) - st;
    add({ id: 'S02', at: st, cam: [620, 950], zoom: 0.07, note: 'the message on a big phone from an unknown number, "Bijli Officer"', draw(lt, d, t) {
      darkRoom(t, false); rr(-300, -300, W + 600, H + 600, 0); ctx.fillStyle = 'rgba(27,33,64,0.45)'; ctx.fill();
      bigPhone(705 + shake(t, lt < 0.4 ? 7 : 0), 850, 1.28, () => sms(t), 0.03);
      bunty({ glow: true, x: 215, y: GROUND, h: 820, mood: 'scared', look: [1, -0.1], arms: { L: [-25, 50], R: [30, 95] } });
      stamp('BIJLI OFFICER?', 540, 275, 88, slam(lt, of), -0.05);
    } });
    cue(st, 'alarm', { dur: 0.5, gain: 0.4 }); cue(st + of, 'slam', { gain: 0.45 }); }

  // 3 · sir, please mat kaato
  { const st = cut(2), pl = Wd('please', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 950], zoom: 0.08, note: 'Bunty begging on the phone; officer in a call bubble', draw(lt, d, t) {
      bg('#4C5797'); rays('#FFFFFF', 540, 900, t * 0.08, 0.06);
      circle(790, 640, 240, P.white); ctx.save(); ctx.beginPath(); ctx.arc(790, 640, 224, 0, TAU); ctx.clip(); ctx.fillStyle = '#7F93AD'; ctx.fillRect(500, 380, 600, 560); fraud(790, 640, 118, { mood: 'determined', blink: blink(t + 1) }); ctx.restore(); for (let k = 0; k < 3; k++) circle(560 - k * 52, 850 + k * 46, 24 - k * 6, P.white);
      const b = Math.abs(Math.sin(t * 7)) * 10; rr(165, 1240 + b, 330, 700, 120); ctx.fillStyle = PURPLE; ctx.fill(); buntyHead(330, 1060 + b, 200, { mood: 'scared', look: [1, -0.6] });
      // folded hands + phone at the ear
      line([[200, 1330 + b], [130, 1590 + b], [305, 1440 + b]], P.ink, 44); line([[460, 1330 + b], [530, 1590 + b], [355, 1440 + b]], P.ink, 44); for (const k of [-1, 1]) ell(330 + k * 22, 1375 + b, 25, 80, P.ink, k * 0.06); line([[330, 1305 + b], [330, 1450 + b]], PURPLE, 6);
      ctx.save(); ctx.translate(128, 1100 + b); ctx.rotate(-0.12); rr(-34, -92, 68, 184, 18); ctx.fillStyle = '#C3CBD4'; ctx.fill(); ctx.restore();
      stamp('PLEASE MAT KAATO!', 540, 320, 74, slam(lt, pl), -0.04, P.navy);
    } });
    cue(st, 'whoosh', { gain: 0.6 }); cue(st + pl, 'boing', { gain: 0.45 }); }

  // 4 · ye app daalo!
  { const st = cut(3), tu = Wd('turant', 3) - st, ap = Wd('app', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 930], zoom: 0.13, note: 'officer shouting on red, pushing an unknown app', draw(lt, d, t) {
      bg('#7E2420'); rays(P.red, 540, 900, t * 0.3, 0.45); const on = lt > tu; fraud(440 + (on ? shake(t, 6) : 0), 860, 240, { mood: 'determined', shout: on ? 0.7 + 0.5 * Math.abs(Math.sin(t * 14)) : 0.2 });
      const q = pop(lt, ap - 0.06); if (q > 0) { ctx.save(); ctx.translate(840, 1110); ctx.scale(q, q); ctx.rotate(0.08); rr(-150, -150, 300, 300, 66); ctx.fillStyle = P.ink; ctx.fill(); txt('?', 0, -12, 190, P.red); txt('.apk', 0, 102, 48, P.white); ctx.restore(); }
      stamp('YE APP DAALO!', 540, 360, 96, slam(lt, ap, 1.7), -0.05);
    } });
    cue(st, 'whoosh'); cue(st + ap, 'slam', { gain: 0.55 }); }

  // 5 · 2% battery
  { const st = cut(4), dp = Wd('do', 4) - st;
    add({ id: 'S05', at: st, cam: [600, 900], zoom: 0.09, note: 'phone screen blinking 2%, Bunty peeking', draw(lt, d, t) {
      bg('#33406E'); rays('#FFFFFF', 660, 880, t * 0.1, 0.06); bigPhone(700, 850, 1.28, () => lowBatt(t), -0.03 + 0.01 * Math.sin(t * 5));
      bunty({ glow: true, x: 185, y: GROUND, h: 820, mood: 'worried', look: [1, -0.1], blink: blink(t), arms: { L: [-20, 30], R: lt > dp ? [62, 62] : [30, 60] } });
      stamp('SIRF 2%', 620, 300, 104, slam(lt, dp), -0.04);
    } });
    cue(st, 'zip', { gain: 0.6 }); cue(st + dp, 'plop', { gain: 0.8 }); }

  // 6 · toh charge karo!
  { const st = cut(5), ch = Wd('charge', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 900], zoom: 0.16, note: 'officer extreme close-up, shouting', draw(lt, d, t) {
      bg('#7E2420'); rays(P.red, 540, 900, -t * 0.4, 0.5); fraud(540 + (lt > ch ? shake(t, 9) : 0), 930, 330, { mood: 'determined', shout: lt > ch ? 0.8 + 0.5 * Math.abs(Math.sin(t * 15)) : 0.3, tache: lt > ch ? 0.12 * Math.sin(t * 30) : 0 });
      stamp('CHARGE KARO!', 540, 330, 104, slam(lt, ch, 1.7), -0.04);
    } });
    cue(st, 'whoosh'); cue(st + ch, 'slam', { gain: 0.6 }); }

  // 7 · kaise? … no power since morning
  { const st = cut(6), ks = Wd('kaise', 6) - st, rv = Wd('Subah', 6) - 0.1, nh = Wd('nahi', 6) - rv;
    add({ id: 'S07', at: st, cam: [540, 1000], zoom: 0.08, note: 'Bunty holds up the charger, smirking, KAISE?', draw(lt, d, t) {
      bg('#F6D98C'); rays('#FFFFFF', 540, 950, t * 0.25, 0.35); rr(230, 1240, 400, 700, 140); ctx.fillStyle = PURPLE; ctx.fill(); buntyHead(430, 1010, 260, { mood: 'happy', look: [0.9, 0.1], blink: blink(t) });
      line([[600, 1420], [800, 1310], [820, 1120]], P.ink, 50); plugTop(820, 1000, 1.35, 0.1 * Math.sin(t * 8)); circle(820, 1095, 44, P.ink); stamp('KAISE?', 540, 390, 140, slam(lt, ks), -0.05, P.navy);
    } });
    cue(st, 'zip', { gain: 0.6 }); cue(st + ks, 'boing', { gain: 0.6 });
    add({ id: 'S08', at: rv, cam: [540, 950], zoom: 0.05, note: 'REVEAL: whole flat is dark, candles, dead bulb, Bunty with a hand fan', draw(lt, d, t) {
      darkRoom(t); candle(150, 1390, 1.25, t); candle(930, 1390, 1.0, t + 2);
      bunty({ glow: true, x: 500, y: GROUND, h: 800, mood: 'happy', look: [0.3, -0.1], blink: blink(t), arms: { L: [-30, -20], R: [70, 75 + 22 * Math.sin(t * 13)] }, hold: (x, y) => { ctx.save(); ctx.translate(x, y); ctx.rotate(0.35 + 0.35 * Math.sin(t * 13)); line([[0, 20], [0, -70]], P.wood, 18); rr(-85, -235, 170, 175, 40); ctx.fillStyle = P.gold; ctx.fill(); for (const k of [-45, 0, 45]) line([[k, -222], [k * 0.5, -74]], '#C98A2B', 7); ctx.restore(); } });
      stamp('SUBAH SE BIJLI NAHI!', 540, 330, 74, slam(lt, nh, 1.5), -0.03);
    } });
    cue(rv, 'thud', { gain: 0.8 }); cue(rv + nh, 'slam', { gain: 0.5 }); }

  // 8 · toh phir main kya kaatun?
  { const st = cut(7), ky = Wd('kya', 7) - st;
    add({ id: 'S09', at: st, cam: [540, 950], zoom: 0.1, note: 'officer deflated, helmet and moustache slipping, cutters with nothing to cut', draw(lt, d, t) {
      bg('#7F93AD'); rays('#FFFFFF', 540, 850, t * 0.1, 0.12); const s = eo(seg(lt, 0.1, 0.5)); fraud(540, 800 + 30 * s, 215, { mood: 'worried', look: [0.2, 0.9], tache: 0.9 * s, tilt: 0.24 * s, blink: blink(t) });
      cutters(500, 1245, 0.85, lt > ky ? 0.35 + 0.35 * Math.sin(t * 15) : 0.1, 0.04); circle(790, 1215, 52, P.ink); circle(790, 1300, 52, P.ink);
      stamp('MAIN KYA KAATUN?', 540, 350, 84, slam(lt, ky, 1.5), -0.04, P.navy);
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + ky, 'boing', { gain: 0.7 }); cue(st + ky + 0.3, 'tock', { gain: 0.6 }); }

  // 9 · the rule
  { const st = cut(8), bi = Wd('bill', 8) - st, s2 = Wd('tab', 8) - 0.06, kn = Wd('kaatne', 8) - s2, s3 = Wd('pandrah', 8) - 0.08, lk = Wd('likhit', 8) - s3, zr = Wd('zaroori', 8) - s3;
    add({ id: 'S10', at: st, cam: [540, 900], zoom: 0.05, note: 'YAAD RAKHO; an unpaid bill', draw(lt, d, t) {
      bg(P.navy); rays(PURPLE, 540, 850, t * 0.04); rr(150, 1180, 380, 700, 140); ctx.fillStyle = PURPLE; ctx.fill(); buntyHead(340, 950, 230, { mood: 'determined', look: [lt > bi ? 0.9 : 0, 0], blink: blink(t) });
      const q = pop(lt, bi); if (q > 0) { ctx.save(); ctx.translate(800, 930); ctx.scale(q, q); ctx.rotate(0.05); rr(-190, -260, 380, 520, 16); ctx.fillStyle = P.white; ctx.fill(); txt('BIJLI BILL', 0, -195, 60, P.navy); for (let k = 0; k < 3; k++) line([[-150, -115 + k * 55], [70 + k * 30, -115 + k * 55]], '#C3CBD4', 18); txt('₹840', 0, 95, 110, P.navy); ctx.restore(); stamp('BAAKI', 810, 1185, 80, slam(lt, bi + 0.25), -0.12); }
      stamp('YAAD RAKHO', 540, 380, 108, pop(lt, 0.05), -0.03, PURPLE);
    } });
    cue(st, 'whoosh'); cue(st + 0.05, 'pop'); cue(st + bi, 'pop'); cue(st + bi + 0.27, 'thud', { gain: 0.5 });
    add({ id: 'S11', at: s2, cam: [540, 850], zoom: 0.05, note: 'cutters stop at the wire: not directly', draw(lt, d, t) {
      bg(P.navy); rays(PURPLE, 540, 850, t * 0.04); line([[540, -300], [540, 800]], '#0C1024', 16); bulb(540, 840, 1.35, true); cutters(600 + 130 * eo(seg(lt, kn, kn + 0.3)), 690, 1.05, 0.75, -0.1); K.cross(300, 690, pop(lt, kn) * 1.7); stamp('BINA NOTICE? NAHI!', 540, 380, 80, pop(lt, kn), -0.03, P.red);
    } });
    cue(s2, 'zip', { gain: 0.5 }); cue(s2 + kn, 'thud', { gain: 0.7 });
    add({ id: 'S12', at: s3, cam: [540, 900], zoom: 0.05, note: '15 DIN calendar, written notice, check on "zaroori"', draw(lt, d, t) {
      bg(P.navy); rays(PURPLE, 540, 850, t * 0.04);
      const c = pop(lt, 0.03); ctx.save(); ctx.translate(290, 850); ctx.scale(c, c); ctx.rotate(-0.05); rr(-190, -210, 380, 430, 34); ctx.fillStyle = P.white; ctx.fill(); rr(-190, -210, 380, 110, [34, 34, 0, 0]); ctx.fillStyle = P.red; ctx.fill(); for (const k of [-95, 95]) { rr(k - 12, -245, 24, 75, 12); ctx.fillStyle = '#C3CBD4'; ctx.fill(); } txt('15', 0, 30, 210, P.navy); txt('DIN', 0, 165, 76, P.red); ctx.restore();
      const q = pop(lt, lk); if (q > 0) { ctx.save(); ctx.translate(760, 890); ctx.scale(q, q); ctx.rotate(0.04); rr(-230, -300, 460, 600, 18); ctx.fillStyle = P.white; ctx.fill(); txt('NOTICE', 0, -215, 92, P.navy); line([[-180, -150], [180, -150]], P.gold, 12); for (let k = 0; k < 5; k++) line([[-170, -85 + k * 58], [170 - (k % 3) * 60, -85 + k * 58]], '#C3CBD4', 18); txt('likhit mein', 0, 235, 52, '#3F8A3C', 900); ctx.restore(); }
      K.check(515, 1180, pop(lt, zr) * 1.5); stamp('15 DIN KA NOTICE', 540, 380, 88, pop(lt, 0.1), -0.03, '#3F8A3C');
    } });
    cue(s3, 'whoosh', { gain: 0.5 }); cue(s3 + 0.05, 'pop'); cue(s3 + lk, 'slide', { dur: 0.3, gain: 0.7 }); cue(s3 + zr, 'pop'); }

  // 10 · what to do
  { const st = cut(9), cl = Wd('call', 9) - st, s2 = Wd('bill', 9) - 0.08, of = Wd('official', 9) - s2;
    add({ id: 'S13', at: st, cam: [540, 900], zoom: 0.06, note: 'the message again, crossed out', draw(lt, d, t) {
      bg('#33406E'); rays(P.red, 540, 850, t * 0.1, 0.12); bigPhone(540, 880, 1.2, () => sms(0)); K.cross(540, 1000, pop(lt, cl) * 3); stamp('CALL MAT KARO', 540, 300, 98, slam(lt, cl), -0.04);
    } });
    cue(st, 'zip', { gain: 0.5 }); cue(st + cl, 'slam', { gain: 0.55 });
    add({ id: 'S14', at: s2, cam: [600, 900], zoom: 0.05, note: 'daylight: official app with the real bill, 1930 pill', draw(lt, d, t) {
      K.livingRoom({}); bigPhone(700, 800, 1.1, () => officialApp()); bunty({ x: 220, y: GROUND, h: 820, mood: 'happy', look: [1, -0.1], blink: blink(t), arms: { L: [-20, 30], R: [70, 50] } });
      stamp('OFFICIAL APP', 540, 270, 96, pop(lt, of), -0.03, '#3F8A3C'); K.check(950, 1050, pop(lt, of + 0.15) * 1.1); K.counterPill('Paise gaye? 1930 par call', 540, 1322, pop(lt, 0.15) * 1.12);
    } });
    cue(s2, 'whoosh', { gain: 0.6 }); cue(s2 + of, 'pop'); cue(s2 + 0.18, 'plop'); }

  // 11 · send it to whoever pays the bill at home
  { const st = cut(10), bh = Wd('bhejo', 10) - st, br = Wd('bharta', 10) - st;
    add({ id: 'S15', at: st, cam: [540, 1000], zoom: 0.05, note: 'papa with specs and a bill; paper plane lands on "bhejo"', draw(lt, d, t) {
      K.livingRoom({}); const got = lt > bh - 0.05, h = 830, y = GROUND;
      K.person({ x: 470, y, h, mood: got ? 'happy' : 'worried', look: [got ? 0 : 0.9, got ? -0.6 : 0.5], blink: blink(t), arms: { L: got ? [-120, -20] : [-15, 20], R: [70, 40] }, hold: (x, yy) => { ctx.save(); ctx.translate(x + 45, yy - 20); ctx.rotate(0.05); rr(-85, -130, 230, 300, 10); ctx.fillStyle = P.white; ctx.fill(); ctx.strokeStyle = P.navy; ctx.lineWidth = 6; ctx.stroke(); txt('BIJLI', 30, -82, 56, P.navy); txt('BILL', 30, -24, 56, P.navy); for (let k = 0; k < 3; k++) line([[-50, 35 + k * 42], [110 - k * 30, 35 + k * 42]], '#9AA6B2', 13); ctx.restore(); } });
      const r = h * 0.105, hx = 470 + r * 0.08, hy = y - h * 0.77 - r * 1.12; for (const s of [-1, 1]) line([[hx + s * r * 1.0, hy - r * 0.15], [hx + s * r * 1.05, hy + r * 0.25]], '#C9CDD4', r * 0.28);
      const q = eo(seg(lt, bh - 0.6, bh + 0.02)); if (q > 0) plane(lerp(1150, 240, q), 560 + Math.sin(q * Math.PI) * -100 + 190 * q);
      stamp('BILL BHARNE WALE KO BHEJO', 540, 330, 60, pop(lt, br), -0.03, PURPLE);
    } });
    cue(st, 'whoosh', { gain: 0.6 }); cue(st + br, 'pop'); cue(st + bh - 0.55, 'zip', { gain: 0.7 }); cue(st + bh + 0.05, 'pop'); }

  // 12 · SheltrX. Satark raho.
  { const st = cut(11), sa = Wd('Satark', 11) - st;
    add({ id: 'S16', at: st, cam: [540, 1000], zoom: 0.05, note: 'sheltrx pill, Bunty salutes beside a shield, SATARK RAHO, follow pill', draw(lt, d, t) {
      K.livingRoom({}); const p = eob(seg(lt, 0, 0.3)); ctx.save(); ctx.translate(540, 370); ctx.scale(p, p); rr(-300, -90, 600, 180, 90); ctx.fillStyle = PURPLE; ctx.fill(); txt('sheltrx', 0, -2, 124, P.white); ctx.restore();
      bunty({ x: 330, y: GROUND, h: 800, mood: 'happy', look: [1, 0], arms: { L: [-20, 30], R: lt > sa ? [115, 105] : [20, 30] } });
      const q = pop(lt, sa); if (q > 0) { ctx.save(); ctx.translate(770, 1090); ctx.scale(q, q); ctx.beginPath(); ctx.moveTo(0, -210); ctx.quadraticCurveTo(90, -150, 175, -150); ctx.quadraticCurveTo(190, 90, 0, 210); ctx.quadraticCurveTo(-190, 90, -175, -150); ctx.quadraticCurveTo(-90, -150, 0, -210); ctx.closePath(); ctx.fillStyle = PURPLE; ctx.fill(); ctx.strokeStyle = P.gold; ctx.lineWidth = 18; ctx.stroke(); ctx.restore(); K.check(770, 1080, q * 1.35); }
      K.counterPill('SATARK RAHO', 540, 540, pop(lt, sa) * 1.05); K.counterPill('@sheltrx ko follow karo', 540, 648, pop(lt, Le(11) - st + 0.05) * 0.8);
    } });
    cue(st, 'whoosh', { gain: 0.6 }); cue(st + 0.05, 'pop'); cue(st + sa, 'plop'); cue(Le(11) + 0.05, 'sparkle', { dur: 0.8 }); }

  return { shots: S, cues: CUES };
}
