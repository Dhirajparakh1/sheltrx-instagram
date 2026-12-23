// MUMMY KA PHONE (Stick Story, @sheltrx)
import { ctx, W, H, clamp, lerp, seg, eo, eio, eob, rr, circle, ell, line } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
const { P, GROUND, FLOOR } = K;
const fill = (c) => { ctx.fillStyle = c; ctx.fillRect(-300, -300, W + 600, H + 600); };
const txt = (s, x, y, size, c, al = 'center') => { ctx.font = `900 ${size}px Inter`; ctx.fillStyle = c; ctx.textAlign = al; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); };
const pop = (lt, a, d = 0.25) => (lt > a ? eob(seg(lt, a, a + d)) : 0);

function mom(x, y, r, o = {}) {                      // bust: bun, sari, earrings, bindi
  ctx.save(); ctx.translate(x, y);
  rr(-r * 1.35, r * 1.05, r * 2.7, r * 3, r * 0.8); ctx.fillStyle = '#8E4FA8'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-r * 1.1, r * 1.15); ctx.lineTo(-r * 0.35, r * 1.05); ctx.lineTo(r * 1.35, r * 3.4); ctx.lineTo(r * 0.3, r * 4); ctx.closePath(); ctx.fillStyle = P.gold; ctx.fill();
  rr(-r * 0.2, r * 0.8, r * 0.4, r * 0.5, 10); ctx.fillStyle = P.ink; ctx.fill();
  circle(0, -r * 1.12, r * 0.42, P.ink); circle(r * 0.28, -r * 1.3, r * 0.13, P.red);
  ctx.restore();
  const mad = o.mood === 'determined';
  K.bigHead(x, y, r, mad ? { ...o, mood: 'calm' } : o);
  if (mad) for (const k of [-1, 1]) line([[x + r * 0.1 + k * r * 0.56, y - r * 0.52], [x + r * 0.1 + k * r * 0.12, y - r * 0.36]], P.white, r * 0.1);
  circle(x + (o.dir || 1) * r * 0.1, y - r * 0.66, r * 0.075, P.red);
  circle(x - r * 0.98, y + r * 0.32, r * 0.1, P.gold); circle(x + r * 0.98, y + r * 0.32, r * 0.1, P.gold);
}
function bubble(s, x, y, sc, size = 84) {
  if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); ctx.font = `900 ${size}px Inter`; const w = ctx.measureText(s).width + 110;
  ctx.beginPath(); ctx.moveTo(-40, 60); ctx.lineTo(50, 60); ctx.lineTo(10, 140); ctx.closePath(); ctx.fillStyle = P.white; ctx.fill();
  rr(-w / 2, -85, w, 160, 60); ctx.fill(); txt(s, 0, -2, size, P.navy); ctx.restore();
}
function callScreen(x, y, s, o) {                    // big phone with an incoming call
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
  rr(-300, -560, 600, 1120, 80); ctx.fillStyle = P.ink; ctx.fill(); rr(-268, -528, 536, 1056, 56); ctx.fillStyle = o.bg || '#2B3C5E'; ctx.fill();
  ctx.save(); rr(-268, -528, 536, 1056, 56); ctx.clip();
  txt(o.top, 0, -440, 40, 'rgba(255,255,255,0.75)');
  const pul = 1 + 0.06 * Math.sin(o.t * 14); ctx.globalAlpha = 0.25; circle(0, -160, 215 * pul, P.white); ctx.globalAlpha = 1;
  ctx.save(); ctx.beginPath(); ctx.arc(0, -160, 180, 0, 7); ctx.clip(); ctx.fillStyle = '#F4D9A6'; ctx.fillRect(-200, -360, 400, 400); mom(0, -165, 88, { mood: o.mood || 'happy', look: [0, 0] }); ctx.restore();
  txt('Mummy', 0, 110, 96, P.white);
  for (const [dx, c, r] of [[-130, P.red, 2.35], [130, P.green, 0]]) { circle(dx, 350, 78, c); ctx.save(); ctx.translate(dx, 350); ctx.rotate(r + (r ? 0 : 0.12 * Math.sin(o.t * 30))); ctx.beginPath(); ctx.arc(14, -14, 40, Math.PI * 0.5, Math.PI); ctx.strokeStyle = P.white; ctx.lineWidth = 20; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore(); }
  ctx.restore(); ctx.restore();
}
function bowl(x, y, r, c, sc) { if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); circle(0, 0, r, '#C4CBD3'); circle(0, 0, r * 0.84, c); ell(-r * 0.25, -r * 0.3, r * 0.22, r * 0.1, 'rgba(255,255,255,0.35)', -0.5); ctx.restore(); }
function thali(lt, a, b, c, d) {
  circle(540, 830, 420, '#AEB7C1'); circle(540, 830, 385, '#DDE2E7');
  bowl(370, 700, 135, '#E9B23C', pop(lt, a)); const r = pop(lt, b);
  if (r > 0) { ctx.save(); ctx.translate(690, 730); ctx.scale(r, r); for (const [x, y, q] of [[0, 10, 110], [-60, 40, 80], [60, 40, 80], [0, -40, 80]]) circle(x, y, q, P.white); for (let i = 0; i < 14; i++) ell(Math.cos(i * 2.4) * (20 + i * 7), 10 + Math.sin(i * 2.4) * (16 + i * 5), 13, 5, '#E4E0D4', i); ctx.restore(); }
  bowl(540, 1010, 135, '#6DA05A', pop(lt, c));
  const g = pop(lt, d); if (g > 0) K.check(860, 480, g * 1.3);
}
function maggi(x, y, s, t) {                         // half-eaten noodles + fork + steam
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  circle(0, 0, 360, '#C9553F'); circle(0, 0, 318, '#F3E7D2');
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 312, 0, 7); ctx.clip(); ctx.beginPath(); ctx.moveTo(-330, -40); ctx.bezierCurveTo(-120, 60, 80, -90, 330, 40); ctx.lineTo(330, 330); ctx.lineTo(-330, 330); ctx.closePath(); ctx.fillStyle = '#EDB23F'; ctx.fill(); ctx.clip();
  for (let k = 0; k < 15; k++) { ctx.beginPath(); for (let x2 = -330; x2 <= 330; x2 += 12) { const yy = -40 + k * 27 + Math.sin(x2 * 0.05 + k * 1.9) * 15; x2 === -330 ? ctx.moveTo(x2, yy) : ctx.lineTo(x2, yy); } ctx.strokeStyle = k % 2 ? '#D9952B' : '#F8CF6B'; ctx.lineWidth = 13; ctx.stroke(); }
  for (const [a, b, c] of [[-120, 110, P.green], [90, 150, '#E2704C'], [10, 60, P.green], [180, 80, P.green], [-40, 210, '#E2704C']]) { rr(a, b, 30, 22, 6); ctx.fillStyle = c; ctx.fill(); }
  ctx.restore();
  ctx.rotate(-0.5); rr(150, -330, 24, 420, 12); ctx.fillStyle = '#8D98A5'; ctx.fill(); rr(118, 60, 88, 36, 10); ctx.fill(); for (let i = 0; i < 4; i++) { rr(120 + i * 22, 80, 14, 90, 7); ctx.fill(); }
  ctx.restore();
}
const callArm = { L: [-6, 14], R: [58, 122] };        // phone held at the ear
const ear = (x, y) => K.phone(x, y - 14, 0.5, false);

export function buildShots() {
  const S = [], CUES = [], add = (o) => S.push(o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.06), W0 = (w, i, st) => Wd(w, i) - st;

  add({ id: 'S01', at: 0, cam: [540, 800], zoom: 0.08, note: 'phone rings: Mummy', draw(lt, d, t) {
    fill('#6856E6'); const sh = Math.sin(t * 60) * 0.02 * (Math.sin(t * 7) > -0.3 ? 1 : 0);
    callScreen(540, 760, 1, { rot: sh, t, top: 'incoming call' });
  } });
  for (let k = 0; k < 6; k++) cue(0.05 + k * 0.17, 'tock', { gain: 0.8 });

  { const st = cut(1), k = W0('khana', 1, st);
    add({ id: 'S02', at: st, cam: [540, 900], zoom: 0.1, note: 'mom on the call asks', draw(lt, d, t) {
      K.kitchen({}); mom(540, 930, 210, { mood: 'happy', look: [0, 0] });
      ctx.save(); ctx.translate(775, 1000); ctx.rotate(0.15); K.phone(0, 0, 1.25, false); ctx.restore(); circle(800, 1110, 50, P.ink);
      bubble('Khana khaya?', 540, 400, pop(lt, k), 100);
    } }); cue(st, 'whoosh'); cue(st + k, 'pop'); }

  { const st = cut(2), h = W0('haan', 2, st);
    add({ id: 'S03', at: st, cam: [480, 820], zoom: 0.12, note: 'hero lies confidently', draw(lt, d, t) {
      K.livingRoom({}); K.person({ x: 480, y: GROUND - 40, h: 940, mood: lt > h ? 'happy' : 'calm', look: [0.6, -0.4], arms: callArm, hold: ear });
      bubble('Haan mummy!', 580, 330, pop(lt, h), 84);
    } }); cue(st, 'whoosh'); cue(st + h, 'pop'); }

  { const st = cut(3), a = W0('daal', 3, st), b = W0('chawal', 3, st), c = W0('sabzi', 3, st), e = W0('sab', 3, st), kh = W0('khaya', 3, st);
    add({ id: 'S04', at: st, cam: [540, 830], zoom: 0.08, note: 'imagined thali fills item by item', draw(lt) {
      fill('#F6DDA8'); for (let i = 0; i < 12; i++) { ctx.save(); ctx.translate(540, 830); ctx.rotate(i * Math.PI / 6 + lt * 0.12); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(1500, -160); ctx.lineTo(1500, 160); ctx.closePath(); ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fill(); ctx.restore(); }
      thali(lt, a, b, c, kh);
    } }); cue(st, 'whoosh'); cue(st + a, 'pop'); cue(st + b, 'pop'); cue(st + c, 'pop'); cue(st + kh, 'sparkle', { dur: 0.6 }); }

  { const st = cut(4), p = W0('plate', 4, st);
    add({ id: 'S05', at: st, cam: [540, 800], zoom: 0.16, note: 'hero slowly looks down', draw(lt, d, t) {
      fill('#8FA3C9'); K.bigHead(540, 760, 330, { mood: 'worried', look: [0, lerp(-0.3, 1.3, eio(seg(lt, p - 0.15, p + 0.25)))] });
      K.cinemaBars(eo(seg(lt, 0, 0.3)) * 0.8);
    } }); cue(st, 'slide', { dur: 1.2, gain: 0.4 }); }

  { const st = cut(5), m = W0('maggi', 5, st);
    add({ id: 'S06', at: st, cam: [540, 800], zoom: 0.1, note: 'smash cut: half-eaten Maggi', draw(lt, d, t) {
      fill('#7A5236'); for (let y = 0; y < 2200; y += 150) { ctx.fillStyle = '#6B4730'; ctx.fillRect(-300, y, 1700, 8); }
      maggi(540, 800, lerp(1.25, 1.12, eo(seg(lt, 0, 0.25))), t); K.counterPill('SACHAI', 540, 300, pop(lt, m) * 1.4);
    } }); cue(st, 'thud'); cue(st + m, 'boing', { gain: 0.5 }); }

  { const st = cut(6) - 0.85, ph = Wd('phir', 6) - st;
    add({ id: 'S07', at: st, cam: [540, 850], zoom: 0.18, note: 'silence, then mom gets suspicious', draw(lt, d, t) {
      K.kitchen({}); mom(540, 860, 260, { mood: lt > ph ? 'determined' : 'calm', look: [lt > ph ? 0.9 : -0.5, 0], blink: lt > 0.5 && lt < 0.62 ? 1 : 0 });
      const n = Math.floor(lt / 0.28); if (lt < ph) for (let i = 0; i < Math.min(3, n); i++) circle(460 + i * 80, 340, 24, P.navy);
    } }); cue(st, 'whoosh'); cue(st + ph, 'thud', { gain: 0.5 }); }

  { const st = cut(7), ac = W0('achha', 7, st);
    add({ id: 'S08', at: st, cam: [540, 820], zoom: 0.08, note: 'Achha? close-up', draw(lt) {
      fill('#B9683A'); mom(540, 880, 370, { mood: 'determined', look: [0, 0.2] }); bubble('Achha?', 540, 280, pop(lt, ac), 110);
    } }); cue(st, 'whoosh'); cue(st + ac, 'pop'); }

  { const st = Wd('zara', 7) - 0.1, v = Wd('video', 7) - st;
    add({ id: 'S09', at: st, cam: [540, 800], zoom: 0.12, note: 'incoming VIDEO call', draw(lt, d, t) {
      fill('#3A1620'); callScreen(540, 850, 0.94, { rot: Math.sin(t * 70) * 0.028, t, top: 'incoming', bg: '#7B2433', mood: 'determined' });
      K.counterPill('VIDEO CALL', 540, 300, pop(lt, v) * 1.5);
    } }); cue(st, 'slam', { gain: 0.5 }); for (let k = 0; k < 7; k++) cue(st + 0.1 + k * 0.13, 'tock'); }

  { const st = L(8) - 0.75;
    add({ id: 'S10', at: st, cam: [540, 800], zoom: 0.25, note: 'hero gasps', draw(lt, d, t) {
      fill('#D9574B'); K.bigHead(540 + Math.sin(t * 50) * 6, 800, 370, { mood: 'scared', look: [0, 0] });
      for (const s of [-1, 1]) ell(540 + s * 330, 560 + (lt * 260) % 240, 22, 34, '#9FD3EC');
    } }); cue(st, 'thud'); }

  { const st = cut(9), tt = W0('tees', 9, st), da = W0('daal', 9, st), od = W0('order', 9, st), end = T.dur - st;
    add({ id: 'S11', at: st, cam: [540, 850], zoom: 0.05, note: '30s countdown, order placed, end pills', draw(lt, d, t) {
      K.livingRoom({}); const done = lt > od, fin = lt > od + 0.95;
      const run = done ? null : t * 22;
      K.person({ x: done ? 300 : 300 + Math.sin(t * 9) * 60, y: GROUND - 40, h: 860, walk: run, mood: done ? 'happy' : 'scared', look: [1, 0], arms: done ? { L: [-6, 14], R: [75, 60] } : undefined });
      if (!fin) {
        ctx.save(); ctx.translate(760, 860); ctx.rotate(0.06); rr(-215, -390, 430, 780, 56); ctx.fillStyle = P.ink; ctx.fill(); rr(-192, -366, 384, 732, 40); ctx.fillStyle = P.white; ctx.fill();
        const b = pop(lt, da); bowl(0, -170, 135, '#E9B23C', Math.max(b, 0.001)); if (b) txt('Daal x 1', 0, 40, 62, P.navy);
        rr(-155, 150, 310, 120, 60); ctx.fillStyle = done ? P.green : P.red; ctx.fill(); txt(done ? 'DONE' : 'ORDER', 0, 212, 58, P.white); ctx.restore();
        if (lt > tt) { const c = Math.max(0, 30 - Math.floor((lt - tt) * 26)); ctx.save(); const s = pop(lt, tt); ctx.translate(540, 270); ctx.scale(s, s); circle(0, 0, 140, P.white); circle(0, 0, 118, c < 10 ? P.red : P.navy); txt(String(c), 0, 6, 120, P.white); ctx.restore(); }
      } else {
        const f = od + 0.95; bubble('Mummy ko mat dikhana', 520, 500, pop(lt, f), 66); K.counterPill('sheltrx', 540, 260, pop(lt, f + 0.15) * 1.25);
      }
    } }); cue(st, 'whoosh'); cue(st + tt, 'pop'); for (let k = 0; k < 6; k++) cue(st + tt + 0.15 + k * 0.14, 'tock'); cue(st + od, 'sparkle', { dur: 0.8 }); cue(st + od + 0.95, 'pop'); }
  return { shots: S, cues: CUES };
}
