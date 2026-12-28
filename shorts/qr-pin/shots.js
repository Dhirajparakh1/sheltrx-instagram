// CASE #2: QR AUR PIN THAG : the shot list (Stick Story, @sheltrx "Satark raho").
// Bunty = hair tuft + purple scarf (from Case #1). Thag buyer = maroon cap + gold sunglasses, no real person or app.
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
function shades(fx, fy, r, tilt = 0, dy = 0) { ctx.save(); ctx.translate(fx, fy - r * 0.05 + dy * r); ctx.rotate(tilt); for (const s of [-1, 1]) { rr(s * r * 0.33 - r * 0.29, -r * 0.2, r * 0.58, r * 0.42, r * 0.14); ctx.fillStyle = P.gold; ctx.fill(); rr(s * r * 0.33 - r * 0.23, -r * 0.14, r * 0.46, r * 0.3, r * 0.1); ctx.fillStyle = '#5B2A3A'; ctx.fill(); line([[s * r * 0.33 - r * 0.1, r * 0.06], [s * r * 0.33 + r * 0.04, -r * 0.07]], 'rgba(255,255,255,0.7)', r * 0.05); } line([[-r * 0.06, -r * 0.08], [r * 0.06, -r * 0.08]], P.gold, r * 0.08); ctx.restore(); }
/** the thag buyer, chest up. drop 0..1 = the sunglasses slide down his face */
function buyer(x, y, r, o = {}) {
  rr(x - r * 1.5, y + r * 1.2, r * 3, r * 5, r * 0.6); ctx.fillStyle = MAROON; ctx.fill(); line([[x, y + r * 0.8], [x, y + r * 1.35]], P.ink, r * 0.45);
  line([[x - r * 0.4, y + r * 1.22], [x, y + r * 1.6], [x + r * 0.4, y + r * 1.22]], '#7E2A3C', r * 0.13);
  K.bigHead(x, y, r, { mood: o.mood || 'happy', look: o.look || [0, 0] });
  if (o.shout) ell(x + r * 0.1, y + r * 0.52, r * 0.22, r * 0.2 * o.shout, P.white);
  shades(x + r * 0.1, y, r, (o.drop || 0) * 0.28, (o.drop || 0) * 0.62);
  ctx.beginPath(); ctx.arc(x, y - r * 0.38, r * 1.02, Math.PI, TAU); ctx.closePath(); ctx.fillStyle = MAROON; ctx.fill(); rr(x - r * 0.1, y - r * 0.5, r * 1.6, r * 0.2, r * 0.1); ctx.fillStyle = '#7E2A3C'; ctx.fill(); circle(x, y - r * 1.4, r * 0.09, '#7E2A3C');
}
/** decorative QR (not scannable), centred, size s */
function qr(x, y, s, c = P.ink, card = true) {
  const u = s / 13; if (card) { rr(x - s * 0.62, y - s * 0.62, s * 1.24, s * 1.24, s * 0.09); ctx.fillStyle = P.white; ctx.fill(); ctx.strokeStyle = P.ink; ctx.lineWidth = Math.max(4, s * 0.02); ctx.stroke(); }
  ctx.fillStyle = c; const X = x - s / 2, Y = y - s / 2, inC = (i, j) => (i < 5 && j < 5) || (i > 7 && j < 5) || (i < 5 && j > 7);
  for (let i = 0; i < 13; i++) for (let j = 0; j < 13; j++) if (!inC(i, j) && (i * 7 + j * 5 + i * j * 3) % 5 < 2) ctx.fillRect(X + i * u, Y + j * u, u + 0.5, u + 0.5);
  for (const [a, b] of [[0, 0], [9, 0], [0, 9]]) { rr(X + a * u, Y + b * u, u * 4, u * 4, u * 0.6); ctx.fillStyle = c; ctx.fill(); rr(X + (a + 0.7) * u, Y + (b + 0.7) * u, u * 2.6, u * 2.6, u * 0.4); ctx.fillStyle = P.white; ctx.fill(); rr(X + (a + 1.3) * u, Y + (b + 1.3) * u, u * 1.4, u * 1.4, u * 0.2); ctx.fillStyle = c; ctx.fill(); }
}
const coin = (x, y, r) => { circle(x, y, r, P.goldDark); circle(x, y, r * 0.86, P.gold); txt('₹', x, y + r * 0.06, r * 1.2, P.navy); };
function note(x, y, s, flap = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (const d of [-1, 1]) { ctx.save(); ctx.translate(d * 95, -10); ctx.rotate(d * (-0.5 + flap * 0.7)); ell(d * 60, -14, 66, 24, P.white, d * -0.3); ell(d * 44, 10, 46, 18, '#E4EAF2', d * -0.2); ctx.restore(); } rr(-110, -55, 220, 110, 12); ctx.fillStyle = P.green; ctx.fill(); circle(0, 0, 38, '#DDF0D9'); txt('₹', 0, 3, 52, '#2F6B35'); ctx.restore(); }
function tag(x, y, s, a, b, rot = -0.08) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rr(-150, -75, 300, 150, 18); ctx.fillStyle = P.white; ctx.fill(); ctx.strokeStyle = P.ink; ctx.lineWidth = 7; ctx.stroke(); txt(a, 0, -32, 40, '#6B7686', 800); txt(b, 0, 28, b.length > 6 ? 54 : 68, P.navy); ctx.restore(); }
function envelope(x, y, s, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rr(-150, -95, 300, 190, 16); ctx.fillStyle = P.red; ctx.fill(); ctx.strokeStyle = P.gold; ctx.lineWidth = 9; ctx.stroke(); line([[-146, -88], [0, 22], [146, -88]], P.gold, 9); circle(0, 24, 34, P.gold); txt('₹1', 0, 26, 32, P.navy); ctx.restore(); }
/** the money screen on Bunty's phone: it quietly says the money goes OUT */
function pinScreen(n) { ctx.fillStyle = '#F4F6FA'; ctx.fillRect(-220, -380, 440, 760); ctx.fillStyle = PURPLE; ctx.fillRect(-220, -380, 440, 120); txt('UPI PIN DAALO', 0, -312, 44, P.white); txt('₹5,000', 0, -190, 92, P.navy); txt('BHEJNA HAI', 0, -118, 34, P.red, 900);
  for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.arc(-90 + k * 60, -50, 18, 0, TAU); ctx.strokeStyle = P.navy; ctx.lineWidth = 6; ctx.stroke(); if (k < n) circle(-90 + k * 60, -50, 18, P.navy); }
  for (let k = 0; k < 10; k++) { const x = k === 9 ? 0 : -120 + (k % 3) * 120, y = 45 + Math.floor(k / 3) * 88; circle(x, y, 37, '#DDE4EE'); txt(String((k + 1) % 10), x, y + 3, 38, P.navy, 800); } }
function dial(t) { ctx.fillStyle = '#F4F6FA'; ctx.fillRect(-220, -380, 440, 760); txt('CYBER HELPLINE', 0, -285, 40, '#6B7686', 800); txt('1930', 0, -165, 160, P.navy); for (let k = 0; k < 10; k++) { const x = k === 9 ? 0 : -120 + (k % 3) * 120, y = -50 + Math.floor(k / 3) * 85; circle(x, y, 36, '#DDE4EE'); txt(String((k + 1) % 10), x, y + 3, 38, P.navy, 800); } hang(0, 302, 52 + 5 * Math.sin(t * 9), P.green, -2.3); }
function rays(c, x, y, t = 0, a = 0.16) { ctx.save(); ctx.globalAlpha = a; for (let k = 0; k < 14; k++) { const q = k / 14 * TAU + t; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(q) * 1900, y + Math.sin(q) * 1900); ctx.lineTo(x + Math.cos(q + 0.22) * 1900, y + Math.sin(q + 0.22) * 1900); ctx.closePath(); ctx.fillStyle = c; ctx.fill(); } ctx.restore(); }

// ── cover (QS='&cover=1') ──
export function drawCover() {
  bg(P.navy); rays(PURPLE, 540, 1050);
  ctx.save(); ctx.translate(540, 345); ctx.rotate(-0.04); rr(-190, -62, 380, 124, 22); ctx.fillStyle = P.gold; ctx.fill(); txt('CASE #2', 0, 5, 78, P.navy); ctx.restore();
  txt('PAISE LENE KE', 540, 500, 124, P.white); txt('LIYE PIN?', 540, 665, 178, P.gold);
  bigPhone(745, 1190, 1.08, () => { ctx.fillStyle = '#F4F6FA'; ctx.fillRect(-220, -380, 440, 760); ctx.fillStyle = PURPLE; ctx.fillRect(-220, -380, 440, 120); txt('SCAN KARO', 0, -312, 50, P.white); qr(0, -45, 300); txt('₹5,000', 0, 215, 88, P.navy); txt('aa jayenge ;)', 0, 295, 42, P.red, 800); }, 0.05);
  bunty({ x: 265, y: 1690, h: 830, glow: true, mood: 'worried', look: [1, 0.1], arms: { L: [-35, 60], R: [45, 95] }, legs: { L: [10, 4], R: [-10, 4] } });
}

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const blink = (t) => ((t % 3.1) < 0.12 ? 1 : 0);
  const pop = (lt, a, d = 0.25) => (lt > a ? eob(seg(lt, a, a + d)) : 0);

  // 1 · the sofa is sold
  { const bk = Wd('bik', 0);
    add({ id: 'S01', at: 0, cam: [560, 1050], zoom: 0.08, note: 'living room, sofa with a price tag; Bunty cheering, stamp BIK GAYA on "bik"', draw(lt, d, t) {
      K.livingRoom({}); K.couch(690, 1480, 1.12); tag(720, 1080, 1, 'FOR SALE', '₹5,000', 0.06 + 0.03 * Math.sin(t * 5));
      const up = lt > bk ? eo(seg(lt, bk, bk + 0.2)) : 0;
      bunty({ x: 245, y: GROUND - Math.abs(Math.sin(t * 8)) * 26 * up, h: 840, mood: 'happy', look: [1, 0], arms: { L: [-20 - 130 * up, 20], R: [40 + 110 * up, 40 - 20 * up] } });
      K.counterPill('CASE #2', 270, 330, 1);
      stamp('BIK GAYA!', 700, 850, 104, lt > bk ? lerp(1.8, 1, eo(seg(lt, bk, bk + 0.16))) : 0, -0.08, P.green);
    } });
    cue(0.05, 'zip', { gain: 0.6 }); cue(bk, 'slam', { gain: 0.5 }); }

  // 2 · the buyer sends a QR
  { const st = cut(1), q = Wd('QR', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 950], zoom: 0.08, note: 'thag buyer in gold shades; a QR card swings in on "QR"', draw(lt, d, t) {
      bg(TEAL); rays('#FFFFFF', 400, 900, t * 0.08, 0.07);
      buyer(380, 900, 215, { mood: 'happy' }); K.counterPill('"BUYER"', 380, 400, pop(lt, 0.05) * 1.15);
      const p = pop(lt, q); if (p > 0) { ctx.save(); ctx.translate(785, 1030); ctx.rotate(0.07 + 0.03 * Math.sin(t * 7)); ctx.scale(p, p); qr(0, 0, 330); ctx.restore(); line([[600, 1330], [690, 1235]], P.ink, 40); circle(690, 1232, 34, P.ink); }
    } });
    cue(st, 'whoosh'); cue(st + q, 'pop'); }

  // 3 · PIN daalo
  { const st = cut(2), pn = Wd('PIN', 2) - st, ph = Wd('paanch', 2) - 0.08;
    add({ id: 'S03', at: st, cam: [540, 950], zoom: 0.14, note: 'huge phone: UPI PIN DAALO, screen quietly says BHEJNA HAI; a finger closes in', draw(lt, d, t) {
      bg(P.wall); ctx.fillStyle = P.wallShade; ctx.fillRect(-300, 1350, W + 600, 900);
      bigPhone(540, 850, 1.28, () => pinScreen(Math.floor(clamp((lt - pn) / 0.6) * 2.99)), -0.02);
      const f = eo(seg(lt, pn, pn + 0.35)); line([[1150, 1560], [lerp(1100, 760, f), lerp(1500, 1090, f)]], P.ink, 84);
    } });
    cue(st, 'whoosh', { gain: 0.6 }); cue(st + pn + 0.15, 'tock'); cue(st + pn + 0.35, 'tock');
    // 4 · he dreams of 5,000
    add({ id: 'S04', at: ph, cam: [540, 950], zoom: 0.08, note: 'Bunty dreaming, coins rain, +5,000', draw(lt, d, t) {
      bg('#F6D98C'); rays('#FFFFFF', 540, 900, t * 0.25, 0.35);
      for (let k = 0; k < 14; k++) coin(60 + (k * 383) % 980, ((k * 271 + lt * 900) % 1500) - 60, 34 + (k % 3) * 9);
      bunty({ x: 540, y: GROUND, h: 860, mood: 'happy', arms: { L: [-140, -25], R: [140, 25] }, lean: Math.sin(t * 7) * 3 });
      stamp('+ ₹5,000 ?', 540, 400, 118, pop(lt, 0.02), -0.05, P.green);
    } });
    cue(ph, 'sparkle', { dur: 0.8 }); }

  // 5 · wait. a PIN to receive?
  { const st = cut(3), le = Wd('lene', 3) - st, pi = Wd('PIN', 3) - st;
    add({ id: 'S05', at: st, cam: [540, 950], zoom: 0.12, note: 'Bunty close-up, brain turning; LENE KE LIYE then PIN? pops', draw(lt, d, t) {
      bg(P.wall); ctx.fillStyle = P.wallShade; ctx.fillRect(-300, 1350, W + 600, 900); rr(330, 1240, 420, 700, 150); ctx.fillStyle = PURPLE; ctx.fill();
      buntyHead(540, 970, 300, { mood: 'worried', look: [Math.sin(t * 4) * 0.8, -0.7], blink: blink(t) });
      stamp('PAISE LENE KE LIYE', 540, 340, 74, pop(lt, le), -0.03, P.navy); stamp('PIN?', 540, 500, 116, pop(lt, pi), 0.05);
      if (lt > pi) for (const [x, y, a] of [[150, 760, -0.3], [935, 720, 0.25], [955, 1060, 0.1]]) { ctx.save(); ctx.translate(x, y); ctx.rotate(a + 0.1 * Math.sin(t * 6)); const p = pop(lt, pi + 0.08); ctx.scale(p, p); txt('?', 0, 0, 190, PURPLE); ctx.restore(); }
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + le, 'pop'); cue(st + pi, 'boing', { gain: 0.6 }); }

  // 6 · the wedding envelope never asked for a PIN
  { const st = cut(4), lf = Wd('lifafa', 4) - st, pi = Wd('PIN', 4) - st;
    add({ id: 'S06', at: st, cam: [540, 1000], zoom: 0.07, note: 'wedding: aunty gives groom Bunty a shagun envelope on "lifafa"; a card machine on "PIN" gets a cross', draw(lt, d, t) {
      bg('#8E2F4A'); ctx.fillStyle = '#7A2540'; ctx.fillRect(-300, 1350, W + 600, 900);
      for (let k = 0; k < 7; k++) { const x = 60 + k * 160, n = 4 + (k % 2) * 2; for (let j = 0; j < n; j++) circle(x + Math.sin(t * 2 + k + j * 0.3) * 6, 230 + j * 44, 24, (j % 2) ? '#F2A03E' : P.gold); }
      rr(-60, 170, 1200, 56, 28); ctx.fillStyle = P.gold; ctx.fill();
      const g = eo(seg(lt, lf - 0.1, lf + 0.25));
      // aunty: bun + green dupatta
      K.person({ glow: true, x: 800, y: GROUND, h: 760, dir: -1, mood: 'happy', arms: { L: [-10, 15], R: [30 + 45 * g, 20] } });
      circle(865, 790, 38, P.ink); line([[800 - 60, 990], [800 + 20, 1100], [800 + 55, 1330]], P.green, 46);
      bunty({ glow: true, x: 290, y: GROUND, h: 820, mood: 'happy', look: [1, 0], arms: { L: [-12, 20], R: [30 + 45 * g, 20] } });
      // groom's turban
      ctx.beginPath(); ctx.arc(297, 795, 92, Math.PI * 1.02, Math.PI * 1.98); ctx.closePath(); ctx.fillStyle = P.gold; ctx.fill(); for (const a of [-0.35, 0, 0.35]) line([[297 + a * 150, 790], [297 + a * 70, 712]], P.goldDark, 9); circle(330, 768, 15, P.red);
      envelope(545, 1010 + 6 * Math.sin(t * 6), pop(lt, lf) * 1.05, -0.06);
      const p = pop(lt, pi - 0.05); if (p > 0) { ctx.save(); ctx.translate(545, 1265); ctx.scale(p, p); rr(-190, -62, 380, 124, 24); ctx.fillStyle = P.navy; ctx.fill(); txt('PIN  * * * *', 0, 6, 58, P.gold); ctx.restore(); K.cross(740, 1210, pop(lt, pi + 0.15) * 0.95); }
      K.counterPill('SHAADI WALA LOGIC', 540, 560, pop(lt, 0.05));
    } });
    cue(st, 'whoosh'); cue(st + lf, 'plop'); cue(st + pi + 0.15, 'thud', { gain: 0.6 }); }

  // 7 · pehle tum mera QR scan karo
  { const st = cut(5), me = Wd('mera', 5) - st;
    add({ id: 'S07', at: st, cam: [540, 980], zoom: 0.08, note: 'Bunty shoves his own phone at us: purple QR on "mera"', draw(lt, d, t) {
      K.livingRoom({});
      bunty({ x: 270, y: GROUND, h: 860, mood: 'determined', look: [1, 0], blink: blink(t), lean: 5 * eo(seg(lt, me, me + 0.2)), arms: { L: [-35, 100], R: [75, 12] } });
      const p = 0.62 + 0.4 * pop(lt, me); bigPhone(735, 960, p, () => { ctx.fillStyle = '#F4F6FA'; ctx.fillRect(-220, -380, 440, 760); ctx.fillStyle = PURPLE; ctx.fillRect(-220, -380, 440, 120); txt('BUNTY KA QR', 0, -312, 50, P.white); qr(0, -20, 310, PURPLE); txt('₹5,000', 0, 270, 88, P.navy); }, 0.04 * Math.sin(t * 5));
      stamp('PEHLE TUM!', 540, 370, 104, pop(lt, Wd('tum', 5) - st), -0.05, P.navy);
    } });
    cue(st, 'whoosh', { gain: 0.6 }); cue(st + me, 'pop'); }

  // 8 · pagal hai kya? mere paise kat jayenge!
  { const st = cut(6), me = Wd('Mere', 6) - 0.06, ka = Wd('kat', 6) - me;
    add({ id: 'S08', at: st, cam: [540, 950], zoom: 0.12, note: 'thag shouting on red, shades jump', draw(lt, d, t) {
      bg(P.navy); rays(P.red, 540, 900, t * 0.3, 0.45); ctx.save(); ctx.translate(shake(t, 7), 0); buyer(540, 860, 300, { mood: 'scared', shout: 0.6 + 0.6 * Math.abs(Math.sin(t * 14)), drop: 0.12 * Math.abs(Math.sin(t * 14)) }); ctx.restore();
    } });
    cue(st, 'whoosh'); cue(st + 0.15, 'thud', { gain: 0.5 });
    add({ id: 'S09', at: me, cam: [540, 950], zoom: 0.06, note: 'he hugs his cash; notes with wings fly off on "kat", he has said the truth himself', draw(lt, d, t) {
      bg(TEAL); buyer(540, 900, 215, { mood: 'scared', shout: 0.5 + 0.5 * Math.abs(Math.sin(t * 13)), drop: 0.25 });
      for (let k = 0; k < 5; k++) { const q = lt > ka - 0.1 ? eo(seg(lt, ka - 0.1 + k * 0.06, ka + 0.9 + k * 0.06)) : 0; const x0 = 250 + k * 145, y0 = 1265 - (k % 2) * 40; note(lerp(x0, x0 + (k - 2) * 90, q), lerp(y0, 180 + (k % 2) * 210, q), 0.85, Math.sin(t * 22 + k)); }
      stamp('PAISE KAT JAYENGE!', 540, 480, 76, lt > ka ? lerp(1.25, 1, eo(seg(lt, ka, ka + 0.16))) : 0, -0.05);
    } });
    cue(me + ka, 'slam', { gain: 0.5 }); cue(me + ka + 0.1, 'slide', { dur: 0.6, gain: 0.6 }); }

  // 9 · wahi toh!
  { const st = cut(7), wa = Wd('wahi', 7) - st;
    add({ id: 'S10', at: st, cam: [540, 950], zoom: 0.05, note: 'split screen: smug Bunty over the frozen thag, shades slide off on "wahi"', draw(lt, d, t) {
      ctx.save(); ctx.beginPath(); ctx.rect(-300, -300, W + 600, 1130); ctx.clip(); bg('#F6D98C'); rays('#FFFFFF', 540, 620, t * 0.2, 0.35); rr(380, 800, 320, 400, 110); ctx.fillStyle = PURPLE; ctx.fill(); buntyHead(540, 610, 205, { mood: 'happy' });
      ctx.restore(); ctx.save(); ctx.beginPath(); ctx.rect(-300, 830, W + 600, 1500); ctx.clip(); bg(TEAL); buyer(540, 1160, 175, { mood: 'scared', look: [0, -0.6], drop: eob(seg(lt, wa + 0.2, wa + 0.5)) * 0.85 }); ctx.restore();
      ctx.fillStyle = P.white; ctx.fillRect(-300, 820, W + 600, 20);
      stamp('WAHI TOH!', 540, 850, 122, lt > wa ? lerp(1.3, 1, eo(seg(lt, wa, wa + 0.16))) : 0, -0.05, PURPLE);
    } });
    cue(st, 'zip', { gain: 0.6 }); cue(st + wa, 'slam', { gain: 0.5 }); cue(st + wa + 0.25, 'boing', { gain: 0.5 }); }

  // 10 · the rule
  { const st = cut(8), up = Wd('UPI', 8) - st, bh = Wd('bhejne', 8) - st, le = Wd('lene', 8) - st, na = Wd('nahi', 8) - st;
    add({ id: 'S11', at: st, cam: [540, 850], zoom: 0.03, note: 'rule card: PAISE BHEJNA = PIN (check), PAISE LENA = no PIN, no QR scan (cross)', draw(lt, d, t) {
      bg(P.navy); rays(PURPLE, 540, 850, t * 0.04);
      if (lt < bh) { const f = pop(lt, 0.05); rr(330, 1160, 420, 700, 150); ctx.fillStyle = PURPLE; ctx.fill(); buntyHead(540, 900, 280, { mood: 'determined', look: [0, 0], blink: blink(t) }); stamp('YAAD RAKHO', 540, 370, 104, lt < up ? f : 0, -0.03, PURPLE); }
      stamp('UPI PIN', 540, 370, 120, pop(lt, up), -0.03, P.navy);
      const row = (y, s, c, a, b, mark) => { if (s <= 0) return; ctx.save(); ctx.translate(540, y); ctx.scale(s, s); rr(-450, -165, 900, 330, 40); ctx.fillStyle = P.white; ctx.fill(); rr(-450, -165, 26, 330, [26, 0, 0, 26]); ctx.fillStyle = c; ctx.fill(); txt(a, -385, -68, 76, P.navy, 900, 'left'); txt(b, -385, 48, 58, c, 900, 'left'); ctx.restore(); mark(); };
      row(690, pop(lt, bh), '#3F8A3C', 'PAISE BHEJNA', 'PIN lagta hai', () => K.check(885, 690, pop(lt, bh + 0.2) * 1.15));
      row(1090, pop(lt, le), P.red, 'PAISE LENA', 'Na PIN, na QR scan', () => K.cross(885, 1022, pop(lt, na) * 1.15));
    } });
    cue(st, 'whoosh'); cue(st + 0.05, 'pop'); cue(st + up, 'pop'); cue(st + bh, 'pop'); cue(st + le, 'pop'); cue(st + na, 'thud', { gain: 0.6 }); }

  // 11 · money gone? 1930
  { const st = cut(9), tu = Wd('Turant', 9) - 0.06, nm = Wd('1930', 9) - tu;
    add({ id: 'S12', at: st, cam: [540, 1000], zoom: 0.06, note: 'worried Bunty, notes fly out of his phone', draw(lt, d, t) {
      K.livingRoom({ night: true, lampOn: true }); bunty({ glow: true, x: 330, y: GROUND, h: 840, mood: 'scared', look: [1, -0.4], arms: { L: [150, 60], R: [55, 60] }, hold: (x, y) => K.phone(x + 20, y - 50, 1, 'x') });
      for (let k = 0; k < 4; k++) { const q = (lt * 0.9 + k * 0.25) % 1; note(560 + q * 420, 1080 - q * 720 - k * 14, 0.5 + q * 0.4, Math.sin(t * 22 + k)); }
    } });
    cue(st, 'whoosh', { gain: 0.6 }); cue(st + 0.1, 'slide', { dur: 0.6, gain: 0.6 });
    add({ id: 'S13', at: tu, cam: [540, 950], zoom: 0.05, note: 'phone dials 1930; cybercrime.gov.in pill', draw(lt, d, t) {
      K.livingRoom({}); bigPhone(720, 990, 1, () => dial(t)); bunty({ x: 235, y: GROUND, h: 820, mood: 'determined', look: [1, 0], blink: blink(t), arms: { L: [-20, 100], R: [85, 10] } });
      stamp('1930', 540, 370, 170, lt > nm ? lerp(1.6, 1, eo(seg(lt, nm, nm + 0.16))) : 0, -0.04); K.counterPill('cybercrime.gov.in', 540, 545, pop(lt, nm + 0.3) * 0.9);
    } });
    cue(tu, 'zip', { gain: 0.5 }); cue(tu + nm, 'slam', { gain: 0.5 }); cue(tu + nm + 0.3, 'pop', { gain: 0.5 }); }

  // 12 · send it to the friend who's selling
  { const st = cut(10), bh = Wd('bhejo', 10) - st, be = Wd('bech', 10) - st;
    add({ id: 'S14', at: st, cam: [540, 1000], zoom: 0.05, note: 'friend with a cooler FOR SALE; paper plane lands on him on "bhejo"', draw(lt, d, t) {
      bg('#A9D3E8'); ctx.fillStyle = '#8FBF7F'; ctx.fillRect(-300, 1350, W + 600, 900); ell(800, 760, 130, 46, P.white); ell(890, 730, 90, 50, P.white);
      const x = 640; rr(x, 1040, 330, 440, 26); ctx.fillStyle = '#E9EEF2'; ctx.fill(); ctx.strokeStyle = P.ink; ctx.lineWidth = 8; ctx.stroke(); circle(x + 165, 1290, 118, '#C9D2DA'); for (let k = 0; k < 4; k++) { const a = t * 6 + k * TAU / 4; ell(x + 165 + Math.cos(a) * 52, 1290 + Math.sin(a) * 52, 56, 24, '#4A90E2', a); } circle(x + 165, 1290, 20, P.ink); tag(x + 165, 1070, 0.95, 'COOLER', 'FOR SALE', 0.04);
      const got = lt > bh; K.person({ x: 350, y: GROUND, h: 830, mood: got ? 'happy' : 'calm', look: [got ? -0.6 : 1, got ? -0.8 : 0], cap: '#4A90E2', arms: { L: got ? [-120, -20] : [-15, 20], R: [70, 20] } });
      const q = eo(seg(lt, bh - 0.6, bh + 0.05)); if (q > 0) { const px = lerp(1150, 350, q), py = 480 + Math.sin(q * Math.PI) * -120; ctx.save(); ctx.translate(px, py); ctx.rotate(-0.15); ctx.scale(-1.5, 1.5); ctx.beginPath(); ctx.moveTo(100, 0); ctx.lineTo(-90, -62); ctx.lineTo(-50, 4); ctx.closePath(); ctx.fillStyle = P.white; ctx.fill(); ctx.beginPath(); ctx.moveTo(100, 0); ctx.lineTo(-50, 4); ctx.lineTo(-74, 62); ctx.closePath(); ctx.fillStyle = '#DCD3FF'; ctx.fill(); ctx.strokeStyle = PURPLE; ctx.lineWidth = 7; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore(); }
      K.counterPill('IS DOST KO BHEJO', 540, 330, pop(lt, be) * 1.15);
    } });
    cue(st, 'whoosh', { gain: 0.6 }); cue(st + bh - 0.55, 'zip', { gain: 0.7 }); cue(st + bh + 0.2, 'pop'); }

  // 13 · SheltrX. Satark raho.
  { const st = cut(11), sa = Wd('Satark', 11) - st;
    add({ id: 'S15', at: st, cam: [540, 1000], zoom: 0.05, note: 'sheltrx pill, Bunty salutes beside a shield, SATARK RAHO, follow pill', draw(lt, d, t) {
      K.livingRoom({}); const p = eob(seg(lt, 0, 0.3)); ctx.save(); ctx.translate(540, 370); ctx.scale(p, p); rr(-300, -90, 600, 180, 90); ctx.fillStyle = PURPLE; ctx.fill(); txt('sheltrx', 0, -2, 124, P.white); ctx.restore();
      bunty({ x: 330, y: GROUND, h: 800, mood: 'happy', look: [1, 0], arms: { L: [-20, 30], R: lt > sa ? [115, 105] : [20, 30] } });
      const q = pop(lt, sa); if (q > 0) { ctx.save(); ctx.translate(770, 1090); ctx.scale(q, q); ctx.beginPath(); ctx.moveTo(0, -210); ctx.quadraticCurveTo(90, -150, 175, -150); ctx.quadraticCurveTo(190, 90, 0, 210); ctx.quadraticCurveTo(-190, 90, -175, -150); ctx.quadraticCurveTo(-90, -150, 0, -210); ctx.closePath(); ctx.fillStyle = PURPLE; ctx.fill(); ctx.strokeStyle = P.gold; ctx.lineWidth = 18; ctx.stroke(); ctx.restore(); K.check(770, 1080, q * 1.35); }
      K.counterPill('SATARK RAHO', 540, 540, pop(lt, sa) * 1.05); K.counterPill('@sheltrx ko follow karo', 540, 648, pop(lt, Le(11) - st + 0.05) * 0.8);
    } });
    cue(st, 'whoosh', { gain: 0.6 }); cue(st + 0.05, 'pop'); cue(st + sa, 'plop'); cue(Le(11) + 0.05, 'sparkle', { dur: 0.8 }); }

  return { shots: S, cues: CUES };
}
