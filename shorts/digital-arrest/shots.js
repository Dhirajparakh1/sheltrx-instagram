// CASE #1: DIGITAL ARREST : the shot list (Stick Story, @sheltrx "Ullu mat bano").
// Bunty = ink person with a hair tuft + purple scarf (reuse bunty() in every case). Fraud = khaki cap + fake white moustache.
import { ctx, W, H, TAU, clamp, lerp, seg, eo, eio, eob, rr, circle, ell, line } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
const { P, GROUND } = K;
const PURPLE = '#7C5CFC', KHAKI = '#B89B63', KHAKI_D = '#94794A';
const txt = (s, x, y, size, fill, w = 900, al = 'center') => { ctx.font = `${w} ${size}px Inter`; ctx.textAlign = al; ctx.textBaseline = 'middle'; ctx.fillStyle = fill; ctx.fillText(s, x, y); };
const bg = (c) => { ctx.fillStyle = c; ctx.fillRect(-300, -300, W + 600, H + 600); };

// ── characters ──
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
/** the fake officer, chest up. tache: 0 = straight, 1 = hanging off */
function fraud(x, y, r, o = {}) {
  rr(x - r * 1.7, y + r * 1.25, r * 3.4, r * 3.2, r * 0.7); ctx.fillStyle = KHAKI; ctx.fill();
  line([[x, y + r * 0.8], [x, y + r * 1.4]], P.ink, r * 0.45);
  line([[x - r * 0.5, y + r * 1.27], [x, y + r * 1.75], [x + r * 0.5, y + r * 1.27]], KHAKI_D, r * 0.14);
  rr(x + r * 0.5, y + r * 1.95, r * 0.85, r * 0.34, r * 0.06); ctx.fillStyle = P.white; ctx.fill(); txt('OFFICER', x + r * 0.925, y + r * 2.13, r * 0.17, P.ink);
  K.bigHead(x, y, r, { mood: o.mood || 'determined', look: o.look || [0, 0], blink: o.blink || 0 });
  // moustache
  const tc = o.tache || 0; ctx.save(); ctx.translate(x + r * 0.1 - tc * r * 0.12, y + r * (0.36 + tc * 0.12)); ctx.rotate(tc * 0.75);
  ctx.beginPath(); ctx.moveTo(0, -r * 0.06); ctx.bezierCurveTo(r * 0.2, -r * 0.2, r * 0.45, r * 0.1, r * 0.62, -r * 0.14); ctx.bezierCurveTo(r * 0.5, r * 0.24, r * 0.2, r * 0.22, 0, r * 0.08);
  ctx.bezierCurveTo(-r * 0.2, r * 0.22, -r * 0.5, r * 0.24, -r * 0.62, -r * 0.14); ctx.bezierCurveTo(-r * 0.45, r * 0.1, -r * 0.2, -r * 0.2, 0, -r * 0.06); ctx.fillStyle = '#D9D9DE'; ctx.fill(); ctx.restore();
  if (o.shout) ell(x + r * 0.1, y + r * 0.66, r * 0.2, r * 0.17 * o.shout, P.white);
  // cap
  ctx.beginPath(); ctx.moveTo(x - r * 1.0, y - r * 0.42); ctx.quadraticCurveTo(x - r * 1.35, y - r * 1.35, x, y - r * 1.4); ctx.quadraticCurveTo(x + r * 1.35, y - r * 1.35, x + r * 1.0, y - r * 0.42); ctx.closePath(); ctx.fillStyle = KHAKI; ctx.fill();
  rr(x - r * 1.02, y - r * 0.68, r * 2.04, r * 0.3, r * 0.08); ctx.fillStyle = '#5E4B2C'; ctx.fill(); ell(x, y - r * 0.4, r * 0.95, r * 0.13, P.ink); circle(x, y - r * 0.93, r * 0.17, P.gold);
}
// ── things ──
/** the room behind him: a taped paper sign on a bedsheet; fall 0..1 drops the sheet and shows his real kitchen */
function fakeOffice(fall = 0) {
  if (fall > 0) {
    bg('#E9C9A6'); ctx.fillStyle = '#C98F66'; ctx.fillRect(-300, 1180, W + 600, 1100);
    line([[-50, 420], [540, 470], [1130, 420]], P.ink, 7);                                // washing line
    const sh = (x, y, c, w = 150) => { rr(x - w / 2, y, w, 190, 14); ctx.fillStyle = c; ctx.fill(); };
    sh(130, 440, P.red); sh(960, 440, '#4A90E2');
    ctx.beginPath(); ctx.moveTo(275, 455); ctx.lineTo(405, 463); ctx.lineTo(398, 560); ctx.lineTo(352, 556); ctx.lineTo(340, 510); ctx.lineTo(326, 554); ctx.lineTo(276, 550); ctx.closePath(); ctx.fillStyle = P.white; ctx.fill(); for (const [a, b] of [[300, 490], [370, 500], [300, 530], [380, 535]]) circle(a, b, 9, P.red);
    rr(690, 480, 60, 130, 20); ctx.fillStyle = P.gold; ctx.fill(); rr(770, 476, 60, 130, 20); ctx.fill();
    // cooker on a stove
    rr(-20, 1010, 330, 190, 12); ctx.fillStyle = '#8E9AA8'; ctx.fill(); rr(40, 850, 200, 160, 26); ctx.fillStyle = '#C3CBD4'; ctx.fill(); rr(25, 835, 230, 30, 15); ctx.fillStyle = '#6B7686'; ctx.fill(); rr(125, 795, 30, 44, 8); ctx.fillStyle = P.ink; ctx.fill();
    for (let k = 0; k < 3; k++) circle(140 + Math.sin(k * 2 + fall * 8) * 24, 760 - k * 48, 24 + k * 8, 'rgba(255,255,255,0.6)');
  }
  if (fall < 1) {
    ctx.save(); ctx.translate(0, fall * 1900); ctx.rotate(fall * 0.12);
    ctx.fillStyle = '#7F93AD'; ctx.fillRect(-300, -300, W + 600, H + 600); for (let k = 0; k < 9; k++) { ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fillRect(k * 150 - 40, -300, 60, H + 600); }
    ctx.save(); ctx.translate(540, 520); ctx.rotate(-0.03); rr(-300, -80, 600, 160, 6); ctx.fillStyle = P.white; ctx.fill(); txt('CBI OFFICE', 0, 4, 88, P.navy); for (const s of [-1, 1]) { ctx.save(); ctx.translate(s * 290, -72); ctx.rotate(s * 0.7); ctx.fillStyle = 'rgba(242,178,62,0.85)'; ctx.fillRect(-50, -18, 100, 36); ctx.restore(); } ctx.restore();
    ctx.restore();
  }
}
function callUi(t, pip) {                                       // video-call chrome over the whole frame
  rr(60, 270, 250, 74, 37); ctx.fillStyle = 'rgba(28,28,34,0.8)'; ctx.fill(); circle(104, 307, 13, (t % 1) < 0.6 ? P.red : '#7A2F2A'); txt('LIVE', 135, 310, 42, P.white, 900, 'left');
  if (pip) { rr(782, 620, 236, 330, 30); ctx.fillStyle = P.white; ctx.fill(); ctx.save(); rr(792, 630, 216, 310, 22); ctx.clip(); ctx.fillStyle = P.wall; ctx.fillRect(780, 600, 260, 360); rr(840, 885, 120, 100, 30); ctx.fillStyle = PURPLE; ctx.fill(); buntyHead(900, 815, 76, pip); ctx.restore(); }
}
/** upright smartphone with a screen drawn by inner() in local units (screen ±205 x ±365) */
function bigPhone(x, y, s, inner, rot = 0) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rr(-230, -395, 460, 790, 62); ctx.fillStyle = P.ink; ctx.fill(); ctx.save(); rr(-208, -372, 416, 744, 44); ctx.clip(); inner(); ctx.restore(); ctx.restore(); }
function hang(x, y, r, c, rot) { circle(x, y, r, c); ctx.save(); ctx.translate(x, y + r * 0.1); ctx.rotate(rot); ctx.beginPath(); ctx.arc(0, r * 0.28, r * 0.5, Math.PI * 1.12, Math.PI * 1.88); ctx.strokeStyle = P.white; ctx.lineWidth = r * 0.24; ctx.lineCap = 'butt'; ctx.stroke(); for (const s of [-1, 1]) { rr(s * r * 0.45 - r * 0.17, -r * 0.02, r * 0.34, r * 0.3, r * 0.07); ctx.fillStyle = P.white; ctx.fill(); } ctx.restore(); }
function incoming(t) { ctx.fillStyle = P.navy; ctx.fillRect(-220, -380, 440, 760); ctx.save(); ctx.beginPath(); ctx.rect(-208, -372, 416, 460); ctx.clip(); fraud(0, -90, 105, { mood: 'determined' }); ctx.restore(); ctx.fillStyle = P.navy; ctx.fillRect(-220, 85, 440, 320); txt('"CBI" OFFICER', 0, 125, 46, P.white); txt('video call...', 0, 176, 32, '#B9C3D3', 800); const p = 1 + 0.08 * Math.sin(t * 16); hang(-105, 280, 56, P.red, 0); hang(105, 280, 56 * p, P.green, -2.3); }
function toilet(x, y, s) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-95, -330, 190, 150, 18); ctx.fillStyle = P.white; ctx.fill(); ctx.strokeStyle = P.ink; ctx.lineWidth = 8; ctx.stroke(); circle(62, -290, 13, P.gold); rr(-50, -90, 100, 95, 12); ctx.fillStyle = P.white; ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-125, -180); ctx.lineTo(125, -180); ctx.quadraticCurveTo(110, -60, 0, -60); ctx.quadraticCurveTo(-110, -60, -125, -180); ctx.closePath(); ctx.fillStyle = P.white; ctx.fill(); ctx.stroke(); rr(-138, -200, 276, 34, 17); ctx.fillStyle = '#DDE4EA'; ctx.fill(); ctx.stroke(); ctx.restore(); }
function stamp(s1, x, y, size, sc, rot = -0.1, c = P.red) { if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); ctx.font = `900 ${size}px Inter`; const w = ctx.measureText(s1).width + size * 0.9; rr(-w / 2, -size * 0.8, w, size * 1.6, size * 0.22); ctx.fillStyle = P.white; ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = size * 0.12; ctx.stroke(); txt(s1, 0, size * 0.04, size, c); ctx.restore(); }
function owl(x, y, s, flap = 0) {
  if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const d of [-1, 1]) { ctx.save(); ctx.translate(d * 95, 0); ctx.rotate(-d * (0.15 + flap * 1.2)); ell(d * 20, 50, 42, 110, '#7A5236'); ctx.restore(); }
  ell(0, 40, 115, 150, P.wood); ell(0, 80, 76, 95, '#D9B98F'); for (const d of [-1, 1]) { ctx.beginPath(); ctx.moveTo(d * 100, -140); ctx.lineTo(d * 30, -88); ctx.lineTo(d * 98, -50); ctx.closePath(); ctx.fillStyle = P.wood; ctx.fill(); circle(d * 46, -36, 48, P.white); circle(d * 46 - 6 * d, -34, 22, P.ink); }
  ctx.beginPath(); ctx.moveTo(-16, -8); ctx.lineTo(16, -8); ctx.lineTo(0, 26); ctx.closePath(); ctx.fillStyle = P.gold; ctx.fill(); for (const d of [-1, 1]) line([[d * 40, 180], [d * 40, 202]], P.gold, 16); ctx.restore();
}
function jail(night) {
  bg('#8D97A5'); ctx.strokeStyle = '#7C8694'; ctx.lineWidth = 6; for (let y = 0; y < 1350; y += 120) { ctx.beginPath(); ctx.moveTo(-300, y); ctx.lineTo(W + 300, y); ctx.stroke(); for (let x = (y / 120 % 2) * 110 - 200; x < W + 300; x += 220) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 120); ctx.stroke(); } }
  ctx.fillStyle = '#5F6875'; ctx.fillRect(-300, 1350, W + 600, 900);
}
const bars = () => { for (let x = 30; x < W + 100; x += 170) line([[x, -100], [x, 1720]], '#3A4250', 22); line([[-100, 470], [W + 100, 470]], '#3A4250', 26); };
const shake = (t, a) => Math.sin(t * 60) * a;

// ── cover (QS='&cover=1') ──
export function drawCover() {
  bg(P.navy); ctx.save(); ctx.globalAlpha = 0.16; for (let k = 0; k < 14; k++) { const a = k / 14 * TAU; ctx.beginPath(); ctx.moveTo(540, 1050); ctx.lineTo(540 + Math.cos(a) * 1700, 1050 + Math.sin(a) * 1700); ctx.lineTo(540 + Math.cos(a + 0.22) * 1700, 1050 + Math.sin(a + 0.22) * 1700); ctx.closePath(); ctx.fillStyle = PURPLE; ctx.fill(); } ctx.restore();
  ctx.save(); ctx.translate(540, 345); ctx.rotate(-0.04); rr(-190, -62, 380, 124, 22); ctx.fillStyle = P.gold; ctx.fill(); txt('CASE #1', 0, 5, 78, P.navy); ctx.restore();
  txt('DIGITAL', 540, 510, 168, P.white); txt('ARREST?', 540, 675, 168, P.gold);
  bigPhone(745, 1190, 1.08, () => incoming(0.1), 0.05);
  ctx.save(); bunty({ x: 265, y: 1690, h: 830, glow: true, mood: 'scared', look: [1, 0.1], arms: { L: [-35, 60], R: [45, 95] }, legs: { L: [16, 6], R: [-14, 6] } }); ctx.restore();
}

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const blink = (t) => ((t % 3.1) < 0.12 ? 1 : 0);
  const pop = (lt, a, d = 0.25) => (lt > a ? eob(seg(lt, a, a + d)) : 0);

  // 1 · the "CBI" video call
  { const cb = Wd('CBI', 0);
    add({ id: 'S01', at: 0, cam: [600, 1050], zoom: 0.08, note: 'living room; huge phone already ringing with the fake officer; Bunty scared on "CBI"', draw(lt, d, t) {
      K.livingRoom({});
      bigPhone(735 + shake(t, 5), 950, 1.05, () => incoming(t), 0.04 * Math.sin(t * 34));
      bunty({ x: 265, y: GROUND, h: 840, mood: lt > cb ? 'scared' : 'worried', look: [1, 0], lean: lt > cb ? -7 * eo(seg(lt, cb, cb + 0.2)) : 0, arms: { L: [-30, 40], R: [lt > cb ? 50 : 20, 90] } });
      K.counterPill('CASE #1', 270, 330, 1);
    } });
    cue(0.05, 'zip', { gain: 0.6 }); cue(0.12, 'alarm', { dur: 1.6, gain: 0.5 }); cue(cb, 'pop'); }

  // 2 · "tum digital arrest mein ho!"
  { const st = cut(1), dg = Wd('digital', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 900], zoom: 0.1, note: 'inside the call: fake officer shouting, taped CBI OFFICE paper; stamp DIGITAL ARREST on "digital"', draw(lt, d, t) {
      ctx.save(); if (lt > dg && lt < dg + 0.3) ctx.translate(shake(t, 10), 0);
      fakeOffice(0); fraud(450, 960, 215, { mood: 'determined', shout: 0.5 + 0.5 * Math.abs(Math.sin(t * 13)) }); callUi(t, { mood: 'scared', look: [-0.6, 0] });
      stamp('DIGITAL ARREST', 540, 1215, 92, lt > dg ? lerp(1.9, 1, eo(seg(lt, dg, dg + 0.16))) : 0, -0.06); ctx.restore();
    } });
    cue(st, 'whoosh'); cue(st + dg, 'slam', { gain: 0.6 }); }

  // 3 · don't move from the camera
  { const st = cut(2), hl = Wd('hilna', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 1080], note: 'phone on a stool, camera beam on Bunty; freezes hands-up on "hilna"', draw(lt, d, t) {
      K.livingRoom({ night: true, lampOn: false });
      ctx.save(); ctx.globalAlpha = 0.22; ctx.beginPath(); ctx.moveTo(250, 1010); ctx.lineTo(1300, 366); ctx.lineTo(1300, 1859); ctx.closePath(); ctx.fillStyle = P.lamp; ctx.fill(); ctx.restore();
      line([[150, 1190], [110, 1590]], P.wood, 22); line([[270, 1190], [310, 1590]], P.wood, 22); rr(80, 1160, 260, 44, 14); ctx.fillStyle = P.wood; ctx.fill();
      bigPhone(210, 985, 0.42, () => { fakeOffice(0); }, 0); ctx.save(); rr(122, 829, 175, 312, 18); ctx.clip(); fraud(210, 985, 62, { mood: 'determined', look: [1, 0] }); ctx.restore();
      const fz = lt > hl;
      bunty({ glow: true, x: 730 + (fz ? shake(t, 2.5) : 0), y: GROUND, h: 840, dir: -1, mood: 'scared', look: [-1, 0], arms: fz ? { L: [-150, -20], R: [150, 20] } : { L: [-20, 20], R: [30, 60] } });
      stamp('HILNA MAT!', 540, 330, 92, pop(lt, hl), -0.04);
    } });
    cue(st, 'whoosh'); cue(st + hl, 'thud'); }

  // 4 · sir... bathroom?
  { const st = cut(3), sr = Wd('sir', 3) - st, ba = Wd('bathroom', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 1050], zoom: 0.1, note: 'Bunty hopping with crossed legs; thought bubble with a toilet on "bathroom"', draw(lt, d, t) {
      K.livingRoom({ night: true, lampOn: true });
      const j = Math.abs(Math.sin(t * 9)) * 22;
      bunty({ glow: true, x: 420, y: GROUND - j, h: 840, mood: 'worried', look: [1, lt > ba ? -0.8 : 0.1], lean: Math.sin(t * 9) * 3, legs: { L: [-15, -16], R: [15, 16] }, arms: lt > sr ? { L: [14, 28], R: [70, 85] } : { L: [14, 28], R: [16, 24] } });
      if (lt > ba) K.thought(780, 610, pop(lt, ba) * 1.5, (x, y) => toilet(x, y + 175 * 0.9, pop(lt, ba) * 0.95), 560, 800);
    } });
    cue(st, 'whoosh', { gain: 0.6 }); cue(st + 0.4, 'boing', { gain: 0.3 }); cue(st + ba, 'plop'); }

  // 5 · bilkul nahi!
  { const st = cut(4), bk = Wd('bilkul', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 960], zoom: 0.14, note: 'close-up of the fraud on red, shouting; cross on "bilkul"', draw(lt, d, t) {
      bg('#7E2420'); ctx.save(); if (lt > bk) ctx.translate(shake(t, 9), 0); fraud(540, 960, 330, { mood: 'determined', shout: lt > bk ? 0.7 + 0.5 * Math.abs(Math.sin(t * 14)) : 0.3 }); ctx.restore();
      K.cross(900, 400, pop(lt, bk) * 1.5);
    } });
    cue(st, 'whoosh'); cue(st + bk, 'slam', { gain: 0.5 }); }

  // 6 · Bunty has a point
  { const st = cut(5), as = Wd('asli', 5) - 0.08;
    add({ id: 'S06', at: st, cam: [540, 950], zoom: 0.08, note: 'Bunty big, confused, finger up', draw(lt, d, t) {
      bg(P.wall); ctx.fillStyle = P.wallShade; ctx.fillRect(-300, 1350, W + 600, 900);
      rr(330, 1240, 420, 700, 150); ctx.fillStyle = PURPLE; ctx.fill();
      buntyHead(540, 960, 300, { mood: 'worried', look: [Math.sin(t * 3) * 0.6, -0.4] });
      const f = pop(lt, 0.15); if (f > 0) { line([[960, 1500], [930, 1500 - 420 * f]], P.ink, 60); circle(930, 1500 - 420 * f, 62, P.ink); line([[930, 1480 - 420 * f], [930, 1360 - 420 * f]], P.ink, 40); }
      K.counterPill('EK MINUTE...', 540, 340, pop(lt, 0.3) * 1.2);
    } });
    cue(st, 'whoosh', { gain: 0.6 }); cue(st + 0.3, 'pop');
    // 7 · the real jail has one
    const ba = Wd('bathroom', 5) - as;
    add({ id: 'S07', at: as, cam: [540, 1050], zoom: 0.06, note: 'real jail cell: happy prisoner, shining toilet on "bathroom", check', draw(lt, d, t) {
      jail(); ctx.fillStyle = '#B9D8E6'; rr(410, 560, 250, 150, 8); ctx.fill(); for (let k = 1; k < 4; k++) line([[410 + k * 62, 560], [410 + k * 62, 710]], '#3A4250', 10);
      const p = pop(lt, ba - 0.05);
      if (p > 0) for (let k = 0; k < 10; k++) { const a = k / 10 * TAU + t; line([[770 + Math.cos(a) * 210, 1200 + Math.sin(a) * 210], [770 + Math.cos(a) * 265 * p, 1200 + Math.sin(a) * 265 * p]], P.gold, 14); }
      toilet(770, 1390, 1.05 * (p || 0.0001));
      K.person({ x: 330, y: GROUND, h: 780, mood: 'happy', look: [1, 0], arms: p > 0 ? { L: [-8, 12], R: [80, 20] } : undefined });
      bars();
      stamp('ASLI JAIL', 540, 330, 80, pop(lt, 0.02), -0.03, P.navy); K.check(930, 930, pop(lt, ba + 0.25) * 1.1);
    } });
    cue(as, 'whoosh'); cue(as + ba, 'sparkle', { dur: 0.6 }); }

  // 8 · awkward silence: sheet falls, moustache slips
  { const st = Le(5) + 0.12, chup = L(6);
    add({ id: 'S08', at: st, cam: [540, 950], zoom: 0.05, note: 'frozen fraud; the sheet falls and shows his kitchen; moustache slips on "chup"', draw(lt, d, t) {
      const f = seg(lt, 0.35, 0.8), tc = eob(seg(lt, chup - st + 0.25, chup - st + 0.55));
      fakeOffice(f * f); fraud(540, 960, 215, { mood: 'scared', look: [lt < 0.35 ? 0 : Math.sin(lt * 5), -0.1], blink: (lt % 0.9) > 0.8 ? 1 : 0, tache: tc });
      callUi(t); for (let k = 0; k < 3; k++) if (lt > chup - st + k * 0.2) circle(480 + k * 60, 560, 17, P.ink);
    } });
    cue(st + 0.35, 'slide', { dur: 0.6, gain: 0.8 }); cue(st + 0.8, 'thud', { gain: 0.5 }); cue(chup + 0.3, 'boing', { gain: 0.6 }); }

  // 9 · do lakh bhejo
  { const st = cut(7), dl = Wd('do', 7) - st, kh = Wd('case', 7) - st;
    add({ id: 'S09', at: st, cam: [540, 950], zoom: 0.08, note: 'still in his kitchen, moustache crooked: request card on "do lakh", stamp CASE KHATAM', draw(lt, d, t) {
      fakeOffice(1); fraud(540, 850, 200, { mood: 'determined', look: [0, 0.3], tache: 0.45, shout: 0.35 + 0.3 * Math.abs(Math.sin(t * 12)) }); callUi(t);
      const p = pop(lt, dl); if (p > 0) { ctx.save(); ctx.translate(540, 1240); ctx.scale(p, p); rr(-330, -120, 660, 240, 36); ctx.fillStyle = P.white; ctx.fill(); ctx.strokeStyle = P.ink; ctx.lineWidth = 8; ctx.stroke(); txt('PAISE BHEJO', 0, -62, 42, '#6B7686', 800); txt('₹2,00,000', 0, 32, 112, P.red); ctx.restore(); }
      stamp('CASE KHATAM', 540, 455, 84, lt > kh ? lerp(1.8, 1, eo(seg(lt, kh, kh + 0.16))) : 0, -0.07, P.green);
    } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + dl, 'pop'); cue(st + kh, 'thud'); }

  // 10 · CBI bhi UPI leti hai?
  { const st = cut(8), cb = Wd('CBI', 8) - st, up = Wd('UPI', 8) - st;
    add({ id: 'S10', at: st, cam: [540, 1000], zoom: 0.08, note: 'Bunty suspicious; a shop-counter scan-and-pay stand with "CBI" on it pops up on "CBI", ₹ coins on "UPI"', draw(lt, d, t) {
      K.livingRoom({});
      const p = pop(lt, cb);
      if (p > 0) { ctx.save(); ctx.translate(735, 1330); ctx.scale(p, p); rr(-210, -20, 420, 60, 16); ctx.fillStyle = P.wood; ctx.fill(); rr(-180, -520, 360, 510, 26); ctx.fillStyle = P.white; ctx.fill(); ctx.strokeStyle = P.ink; ctx.lineWidth = 8; ctx.stroke(); rr(-176, -516, 352, 110, 22); ctx.fillStyle = PURPLE; ctx.fill(); txt('CBI?', 0, -458, 74, P.white);
        for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) { const c = (a, b) => i >= a && i < a + 3 && j >= b && j < b + 3; const corner = c(0, 0) || c(6, 0) || c(0, 6); if (corner ? !((i % 6) === 1 && (j % 6) === 1) : (i * 7 + j * 5 + i * j) % 3 === 0) { ctx.fillStyle = P.ink; ctx.fillRect(-126 + i * 28, -384 + j * 28, 28, 28); } } txt('SCAN KARO', 0, -70, 44, P.navy); ctx.restore(); }
      if (lt > up) for (let k = 0; k < 4; k++) { const q = clamp((lt - up - k * 0.1) / 0.8); if (q > 0 && q < 1) { const x = 735 + (k - 1.5) * 130 * q, y = 780 - Math.sin(q * Math.PI) * 210; circle(x, y, 44, P.gold); txt('₹', x, y + 3, 54, P.navy); } }
      bunty({ x: 290, y: GROUND, h: 860, mood: lt > cb ? 'determined' : 'calm', look: [1, lt > cb ? 0.1 : -0.2], blink: blink(t), lean: lt > up ? 6 * eo(seg(lt, up, up + 0.3)) : 0, arms: { L: [-20, 100], R: lt > cb ? [70, 20] : [30, 110] } });
    } });
    cue(st, 'whoosh'); cue(st + cb, 'pop'); cue(st + up, 'sparkle', { dur: 0.5 }); }

  // 11 · he hangs up himself; Bunty runs to the bathroom
  { const st = Le(8) + 0.18, kt = Wd('call', 9) - st;
    add({ id: 'S11', at: st, cam: [540, 950], zoom: 0.05, note: 'the call from his side: nervous fraud, then CALL KAT GAYA on "kaat"', draw(lt, d, t) {
      fakeOffice(1); fraud(540, 930, 215, { mood: 'scared', look: [Math.sin(t * 9), 0], tache: 0.9 }); callUi(t, { mood: 'happy' });
      if (lt > kt) { ctx.save(); ctx.globalAlpha = eo(seg(lt, kt, kt + 0.12)); bg(P.ink); ctx.restore(); const p = pop(lt, kt); if (p > 0) { hang(540, 780, 130 * p, P.red, 0); ctx.save(); ctx.translate(540, 1030); ctx.scale(p, p); txt('CALL KAT GAYA', 0, 0, 100, P.white); ctx.restore(); } }
    } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + kt, 'thud');
    const s2 = Wd('diya', 9) + 0.12;
    add({ id: 'S12', at: s2, cam: [600, 1080], zoom: 0.04, note: 'Bunty sprints to the door marked WC', draw(lt, d, t) {
      K.hallway({ a: '4A', b: 'WC', openB: eo(seg(lt, 0.1, 0.35)) });
      bunty({ x: lerp(120, 760, seg(lt, 0, d)), y: GROUND, h: 800, mood: 'happy', walk: lt * 22, lean: 14, look: [1, 0] });
      stamp('BATHROOM!', 540, 420, 100, pop(lt, 0.05, 0.2), -0.04, P.navy);
      for (let k = 0; k < 3; k++) line([[lerp(120, 760, seg(lt, 0, d)) - 190 - k * 20, 1080 + k * 110], [lerp(120, 760, seg(lt, 0, d)) - 90, 1080 + k * 110]], '#B9A98C', 12);
    } });
    cue(s2, 'zip', { gain: 0.8 }); }

  // 12 · the law
  { const st = cut(10), dg = Wd('digital', 10) - st, ht = Wd('hota', 10) - st;
    add({ id: 'S13', at: st, cam: [540, 950], zoom: 0.06, note: 'law book: DIGITAL ARREST entry on "digital", red stamp HOTA HI NAHI on "hota"', draw(lt, d, t) {
      bg(P.navy); const p = eob(seg(lt, 0, 0.25));
      ctx.save(); ctx.translate(540, 850); ctx.scale(p, p);
      rr(-450, -410, 900, 830, 30); ctx.fillStyle = P.wood; ctx.fill(); rr(-425, -390, 420, 780, 18); ctx.fillStyle = '#FBF6EA'; ctx.fill(); rr(5, -390, 420, 780, 18); ctx.fill(); ctx.fillStyle = '#E2D5BE'; ctx.fillRect(-12, -390, 24, 780);
      txt('KANOON', -215, -320, 58, P.navy); txt('KI KITAAB', 215, -320, 58, P.navy);
      for (const sx of [-215, 215]) for (let k = 0; k < 6; k++) if (k < 1 || k > 3) line([[sx - 160, -220 + k * 105], [sx + 160 - (k % 3) * 50, -220 + k * 105]], '#CFC3AC', 14);
      ctx.restore();
      const q = pop(lt, dg); if (q > 0) { ctx.save(); ctx.translate(540, 850); ctx.scale(q, q); rr(-440, -90, 880, 180, 24); ctx.fillStyle = P.gold; ctx.fill(); txt('DIGITAL ARREST', 0, 5, 96, P.navy); ctx.restore(); }
      stamp('HOTA HI NAHI!', 540, 1090, 100, lt > ht ? lerp(1.8, 1, eo(seg(lt, ht, ht + 0.16))) : 0, -0.08);
      if (lt > ht) K.cross(900, 740, pop(lt, ht + 0.1) * 1.1);
    } });
    cue(st, 'whoosh'); cue(st + dg, 'pop'); cue(st + ht, 'slam', { gain: 0.6 }); }

  // 13 · call kaato, 1930 par batao
  { const st = cut(11), ka = Wd('kaato', 11) - st, nm = Wd('1930', 11) - st;
    add({ id: 'S14', at: st, cam: [540, 950], zoom: 0.05, note: 'step 1 CALL KAATO with the red button, then step 2 with 1930 huge on the phone + cybercrime.gov.in', draw(lt, d, t) {
      K.livingRoom({});
      const two = lt > nm;
      bigPhone(720, 990, 1.0, () => {
        if (!two) { incoming(0.1); if (lt > ka) { ctx.fillStyle = 'rgba(28,28,34,0.75)'; ctx.fillRect(-220, -380, 440, 760); hang(0, -20, 120 * pop(lt, ka), P.red, 0); } return; }
        ctx.fillStyle = '#F4F6FA'; ctx.fillRect(-220, -380, 440, 760); txt('CYBER HELPLINE', 0, -285, 40, '#6B7686', 800); txt('1930', 0, -165, 160, P.navy);
        for (let k = 0; k < 10; k++) { const x = k === 9 ? 0 : -120 + (k % 3) * 120, y = -50 + Math.floor(k / 3) * 85; circle(x, y, 36, '#DDE4EE'); txt(String((k + 1) % 10), x, y + 3, 38, P.navy, 800); } hang(0, 302, 52 + 5 * Math.sin(t * 9), P.green, -2.3);
      });
      bunty({ x: 235, y: GROUND, h: 820, mood: two ? 'happy' : 'determined', look: [1, 0], blink: blink(t), arms: { L: [-20, 100], R: [85, 10] } });
      if (!two) K.stepCard(1, 'CALL KAATO', 540, 360, pop(lt, ka)); else { K.stepCard(2, '1930 PAR BATAO', 540, 360, pop(lt, nm) * 0.95); }
      K.counterPill('cybercrime.gov.in', 540, 500, pop(lt, nm + 0.35) * 0.9);
    } });
    cue(st, 'whoosh', { gain: 0.6 }); cue(st + ka, 'thud', { gain: 0.6 }); cue(st + nm, 'pop'); cue(st + nm + 0.35, 'pop', { gain: 0.5 }); }

  // 14 · SheltrX. Ullu mat bano.
  { const st = cut(12), ul = Wd('Ullu', 12) - st, mt = Wd('mat', 12) - st;
    add({ id: 'S15', at: st, cam: [540, 1000], zoom: 0.05, note: 'sheltrx pill; owl lands beside Bunty on "Ullu", cross on "mat"; follow pill at the end', draw(lt, d, t) {
      K.livingRoom({});
      const p = eob(seg(lt, 0, 0.3)); ctx.save(); ctx.translate(540, 370); ctx.scale(p, p); rr(-300, -90, 600, 180, 90); ctx.fillStyle = PURPLE; ctx.fill(); txt('sheltrx', 0, -2, 124, P.white); ctx.restore();
      bunty({ x: 320, y: GROUND, h: 780, mood: 'happy', look: [1, 0], arms: { L: [-20, 100], R: lt > ul ? [80, 15] : [20, 30] } });
      if (lt > ul) { const o = eo(seg(lt, ul, ul + 0.25)); owl(770, lerp(760, 1080, o), 1.35, (1 - o) * Math.abs(Math.sin(t * 25)) + 0.06 * Math.sin(t * 5)); }
      K.cross(925, 880, pop(lt, mt) * 1.35);
      K.counterPill('ULLU MAT BANO', 540, 540, pop(lt, mt) * 1.05);
      K.counterPill('@sheltrx ko follow karo', 540, 648, pop(lt, Le(12) - st + 0.05) * 0.8);
    } });
    cue(st, 'whoosh', { gain: 0.6 }); cue(st + 0.05, 'pop'); cue(st + ul, 'plop'); cue(st + mt, 'thud', { gain: 0.6 }); cue(Le(12) + 0.05, 'sparkle', { dur: 0.8 }); }

  return { shots: S, cues: CUES };
}
