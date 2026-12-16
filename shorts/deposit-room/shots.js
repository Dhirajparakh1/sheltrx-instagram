// ROOM DEKHNE GAYE AUR OWNER BOLA: ABHI DEPOSIT DO! : the shot list (Stick Story, @sheltrx).
// One picture per clause. cut(i) = just before line i, Wd('word', i) = when the word is said.
import { ctx, W, H, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
const { P, GROUND, FLOOR } = K;

// ── set pieces for this story ──
function tap(x, y, flow, t) {            // kitchen tap on the counter top at (x, y); flow 0 none · 0.25 trickle · 1 full
  rr(x - 18, y - 120, 36, 120, 10); ctx.fillStyle = '#9AA6B2'; ctx.fill();
  rr(x - 18, y - 140, 150, 36, 18); ctx.fill(); rr(x + 100, y - 140, 32, 60, 10); ctx.fill();
  rr(x - 40, y - 170, 80, 26, 10); ctx.fillStyle = '#596075'; ctx.fill();
  if (flow > 0) {
    const w = 6 + flow * 22;
    ctx.fillStyle = '#9FD3EC';
    if (flow < 0.5) { for (let k = 0; k < 4; k++) { const yy = y - 80 + ((t * 420 + k * 55) % 220); ell(x + 116, yy, 7, 11, '#9FD3EC'); } }
    else { rr(x + 116 - w / 2, y - 82, w, 90, w / 2); ctx.fill(); }
  }
}
function paper(x, y, s, signed) {        // agreement sheet
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-0.06);
  rr(-90, -120, 180, 240, 10); ctx.fillStyle = P.white; ctx.fill(); ctx.strokeStyle = P.ink; ctx.lineWidth = 5; ctx.stroke();
  ctx.font = '900 26px Inter'; ctx.fillStyle = P.navy; ctx.textAlign = 'center'; ctx.fillText('AGREEMENT', 0, -78);
  for (let i = 0; i < 5; i++) line([[-62, -40 + i * 28], [i === 4 ? 10 : 62, -40 + i * 28]], '#C9BFA9', 7);
  if (signed) line([[-40, 98], [-10, 84], [10, 100], [50, 86]], P.navy, 5);
  ctx.restore();
}
function bars(x, y, n, s = 1, col = P.green) {   // phone signal bars, n of 4 filled
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (let i = 0; i < 4; i++) { rr(-80 + i * 44, -30 - i * 28, 32, 40 + i * 28, 6); ctx.fillStyle = i < n ? col : 'rgba(255,255,255,0.35)'; ctx.fill(); }
  ctx.restore();
}
function rupee(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); circle(0, 0, 56, P.gold); ctx.font = '900 70px Inter'; ctx.fillStyle = P.navy; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('₹', 0, 4); ctx.restore(); }
function calendar(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-55, -50, 110, 105, 12); ctx.fillStyle = P.white; ctx.fill(); ctx.strokeStyle = P.ink; ctx.lineWidth = 5; ctx.stroke(); ctx.fillStyle = P.red; ctx.fillRect(-55, -50, 110, 28); for (let i = 0; i < 6; i++) circle(-30 + (i % 3) * 30, 0 + Math.floor(i / 3) * 28, 7, i === 4 ? P.red : P.navy); ctx.restore(); }
function dim(a) { ctx.fillStyle = `rgba(5,8,18,${a})`; ctx.fillRect(-300, -300, W + 600, H + 600); }
function footer(a) { if (a <= 0) return; K.counterPill('sheltrx', 540, 300, eob(a) * 1.2); K.counterPill('adulting ka unofficial guide', 540, 410, eob(a) * 0.8); }

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const blink = (t) => ((t % 3.1) < 0.12 ? 1 : 0);

  // 1 · new city, walking into a PG corridor with a bag
  { const dk = Wd('dekhne', 0);
    add({ id: 'S01', at: 0, cam: [540, 1100], note: 'hallway day, hero walks in with a backpack, stops and looks at the doors', draw(lt, d, t) {
      K.hallway({ a: 'PG 1', b: 'PG 2' });
      const walk = clamp(lt / dk), x = lerp(-80, 520, eo(walk));
      K.backpack(x - 70, GROUND - 470, 0.8);
      K.person({ x, y: GROUND, h: 840, walk: walk < 1 ? lt * 9 : null, mood: walk < 1 ? 'calm' : 'happy', look: walk < 1 ? [1, 0] : [Math.sin(lt * 2), -0.6], blink: blink(t) });
      K.counterPill('NAYA SHEHAR', 540, 300, eob(seg(lt, 0.1, 0.35)));
    } });
    cue(0.15, 'pop', { gain: 0.5 }); cue(0.3, 'slide', { dur: 1.2, gain: 0.35 }); }

  // 2 · owner: abhi deposit do, warna room gaya
  { const st = cut(1), ow = Wd('owner', 1) - st, ab = Wd('abhi', 1) - st, ga = Wd('gaya', 1) - st;
    add({ id: 'S02', at: st, cam: [640, 1000], zoom: 0.1, note: 'PG 2 door opens on "owner", owner points; hero scared on "abhi"; cinema bars on "gaya"', draw(lt, d, t) {
      const open = eio(seg(lt, ow - 0.2, ow + 0.2));
      K.hallway({ a: 'PG 1', b: 'PG 2', openB: open });
      if (open > 0.3) K.person({ x: 810, y: GROUND, h: 860, dir: -1, cap: P.red, mood: 'determined', look: [-1, 0], arms: { L: [-8, 12], R: lt > ab ? [95, 0] : [10, 16] } });
      const sc = lt > ab;
      K.person({ x: 330, y: GROUND, h: 840, mood: sc ? 'scared' : 'calm', look: [1, 0], lean: sc ? -8 : 0, blink: sc ? 0 : blink(t), arms: sc ? { L: [-30, 40], R: [-30, 40] } : undefined });
      K.counterPill('ABHI DEPOSIT DO!', 540, 300, lt > ab ? eob(seg(lt, ab, ab + 0.25)) : 0);
      K.cinemaBars(lt > ga ? eo(seg(lt, ga, ga + 0.3)) : 0);
    } });
    cue(st, 'whoosh'); cue(st + ow, 'slam', { gain: 0.45 }); cue(st + ab, 'pop'); cue(st + ga, 'thud'); }

  // 3 · ruko. step one: nal kholo
  { const st = cut(2), on = Wd('one', 2) - st, nl = Wd('nal', 2) - st;
    add({ id: 'S03', at: st, cam: [620, 1100], note: 'kitchen, gold card 1 on "one", hero turns the tap on "nal"', draw(lt, d, t) {
      K.kitchen({});
      tap(720, FLOOR + 60 - 330, 0, t);
      const reach = eio(seg(lt, nl - 0.3, nl));
      K.person({ x: 520, y: GROUND, h: 840, mood: lt < on ? 'determined' : 'calm', look: [1, lt > nl ? 0.6 : 0], arms: { L: [-6, 12], R: [lerp(10, 95, reach), lerp(16, -10, reach)] }, blink: blink(t) });
      K.stepCard(1, 'NAL KHOLO', 540, 300, lt > on ? eob(seg(lt, on, on + 0.25)) : 0);
    } });
    cue(st, 'whoosh'); cue(st + on, 'pop'); cue(st + nl, 'tock'); }

  // 4 · pressure is the real test: a sad trickle
  { const st = cut(3), pr = Wd('pressure', 3) - st, ts = Wd('test', 3) - st;
    add({ id: 'S04', at: st, cam: [760, 1000], zoom: 0.16, note: 'close on the tap: only drips; hero worried; red cross on "test"', draw(lt, d, t) {
      K.kitchen({});
      tap(720, FLOOR + 60 - 330, 0.25, t);
      K.person({ x: 470, y: GROUND, h: 840, mood: lt > pr ? 'worried' : 'calm', look: [1, 0.8], blink: blink(t) });
      K.counterPill('PRESSURE?', 780, 560, lt > pr ? eob(seg(lt, pr, pr + 0.25)) : 0);
      K.cross(930, 820, lt > ts ? eob(seg(lt, ts, ts + 0.25)) * 0.9 : 0);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'plop', { gain: 0.35 }); cue(st + 0.6, 'plop', { gain: 0.35 }); cue(st + pr, 'pop'); cue(st + ts, 'boing', { gain: 0.5 }); }

  // 5 · step two: call inside the room
  { const st = cut(4), tw = Wd('two', 4) - st, cl = Wd('call', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 1100], note: 'living room, card 2 on "two", phone up to the ear on "call"', draw(lt, d, t) {
      K.livingRoom({});
      const up = eio(seg(lt, cl - 0.3, cl));
      K.person({ x: 520, y: GROUND, h: 840, mood: 'calm', look: [0.6, -0.4], blink: blink(t), arms: { L: [-6, 14], R: [lerp(40, 115, up), lerp(60, 110, up)] }, hold: (x, y) => K.phone(x + 6, y - 30, 0.55, false) });
      K.stepCard(2, 'CALL KARO', 540, 300, lt > tw ? eob(seg(lt, tw, tw + 0.25)) : 0);
    } });
    cue(st, 'whoosh'); cue(st + tw, 'pop'); cue(st + cl, 'tock'); }

  // 6 · gate: full signal · inside: zero · common trick
  { const st = cut(5), fu = Wd('full', 5) - st, ze = Wd('zero', 5) - st, dh = Wd('dhokha', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 900], zoom: 0.1, note: 'two signal panels: GATE 4 bars on "full", ANDAR 0 on "zero", red cross on "dhokha"', draw(lt, d, t) {
      ctx.fillStyle = P.navy; ctx.fillRect(-300, -300, W + 600, H + 600);
      const b = lt > ze ? eob(seg(lt, ze, ze + 0.25)) : 0;
      { const g = eob(seg(lt, 0, 0.25)); ctx.save(); ctx.translate(300, 820); ctx.scale(g, g); rr(-200, -300, 400, 520, 40); ctx.fillStyle = '#2E3D5C'; ctx.fill(); bars(0, 60, lt > fu ? Math.min(4, Math.floor(1 + (lt - fu) * 16)) : 0, 1.6); ctx.font = '900 64px Inter'; ctx.fillStyle = P.gold; ctx.textAlign = 'center'; ctx.fillText('GATE', 0, -190); ctx.restore(); }
      if (b > 0) { ctx.save(); ctx.translate(780, 820); ctx.scale(b, b); rr(-200, -300, 400, 520, 40); ctx.fillStyle = '#2E3D5C'; ctx.fill(); bars(0, 60, 0, 1.6); ctx.font = '900 64px Inter'; ctx.fillStyle = P.gold; ctx.textAlign = 'center'; ctx.fillText('ANDAR', 0, -190); ctx.restore(); }
      K.cross(780, 1200, lt > dh ? eob(seg(lt, dh, dh + 0.25)) : 0);
      K.counterPill('COMMON DHOKHA', 540, 330, lt > dh ? eob(seg(lt, dh, dh + 0.25)) : 0);
    } });
    cue(st, 'whoosh'); cue(st + fu, 'pop'); cue(st + ze, 'pop'); cue(st + dh, 'boing', { gain: 0.5 }); }

  // 7 · step three: terms in writing
  { const st = cut(6), th = Wd('three', 6) - st, lk = Wd('likhit', 6) - st;
    add({ id: 'S07', at: st, cam: [600, 1100], note: 'card 3 on "three", agreement paper pops into the hand on "likhit"', draw(lt, d, t) {
      K.livingRoom({});
      const p = lt > lk ? eob(seg(lt, lk, lk + 0.25)) : 0;
      K.person({ x: 470, y: GROUND, h: 840, mood: 'determined', look: [1, 0.3], blink: blink(t), arms: { L: [-6, 14], R: [75, 20] }, hold: p > 0 ? (x, y) => paper(x + 80, y - 40, 1.25 * p, false) : null });
      K.stepCard(3, 'LIKHIT MEIN', 540, 300, lt > th ? eob(seg(lt, th, th + 0.25)) : 0);
    } });
    cue(st, 'whoosh'); cue(st + th, 'pop'); cue(st + lk, 'slide', { dur: 0.4, gain: 0.5 }); }

  // 8 · when back, how much cut → thought bubble: calendar, then rupee, then check
  { const st = cut(7), wa = Wd('wapas', 7) - st, ka = Wd('katega', 7) - st;
    add({ id: 'S08', at: st, cam: [540, 1000], zoom: 0.08, note: 'thought bubble: calendar on "wapas", ₹ on "katega", then green check; paper gets signed', draw(lt, d, t) {
      K.livingRoom({});
      const sgn = lt > ka + 0.5;
      K.person({ x: 330, y: GROUND, h: 840, mood: sgn ? 'happy' : 'calm', look: [1, -0.8], blink: blink(t), arms: { L: [-6, 14], R: [75, 20] }, hold: (x, y) => paper(x + 80, y - 40, 1.25, sgn) });
      K.thought(720, 600, eob(seg(lt, 0, 0.3)), () => {
        if (lt > wa) calendar(640, 600, eob(seg(lt, wa, wa + 0.25)) * 1.2);
        if (lt > ka) rupee(800, 600, eob(seg(lt, ka, ka + 0.25)) * 1.1);
      }, 470, 760);
      K.check(880, 960, sgn ? eob(seg(lt, ka + 0.5, ka + 0.75)) : 0);
    } });
    cue(st, 'whoosh'); cue(st + wa, 'pop'); cue(st + ka, 'pop'); cue(st + ka + 0.5, 'sparkle', { dur: 0.6 }); }

  // 9 · step four: night rule, gate band kab?
  { const st = cut(8), fo = Wd('four', 8) - st, bd = Wd('band', 8) - st;
    add({ id: 'S09', at: st, cam: [540, 1050], note: 'hallway at night, card 4 on "four", GATE BAND 10:30 PM pill on "band"', draw(lt, d, t) {
      K.hallway({ night: true, a: 'PG 1', b: 'GATE' });
      K.person({ glow: true, x: 470, y: GROUND, h: 840, mood: lt > bd ? 'worried' : 'calm', look: [1, -0.2], blink: blink(t) });
      K.stepCard(4, 'RAAT KA RULE', 540, 300, lt > fo ? eob(seg(lt, fo, fo + 0.25)) : 0);
      K.counterPill('GATE BAND: 10:30 PM', 540, 520, lt > bd ? eob(seg(lt, bd, bd + 0.25)) : 0);
    } });
    cue(st, 'whoosh'); cue(st + fo, 'pop'); cue(st + bd, 'slam', { gain: 0.5 }); }

  // 10 · room pasand aata hai 10 minute mein
  { const st = cut(9), mi = Wd('minute', 9) - st, pa = Wd('pasand', 9) - st;
    add({ id: 'S10', at: st, cam: [540, 1050], zoom: 0.08, note: 'daylight living room, hero happy, 10 MINUTE pill, check on "pasand"', draw(lt, d, t) {
      K.livingRoom({});
      K.person({ x: 470, y: GROUND, h: 860, mood: 'happy', look: [0, 0], arms: { L: [150, 10], R: [150, 10] } });
      K.counterPill('10 MINUTE', 540, 330, lt > mi ? eob(seg(lt, mi, mi + 0.25)) : 0);
      K.check(830, 760, lt > pa ? eob(seg(lt, pa, pa + 0.25)) : 0);
    } });
    cue(st, 'whoosh'); cue(st + mi, 'pop'); cue(st + pa, 'sparkle', { dur: 0.6 }); }

  // 11 · but the mistake lasts 11 months (close-up)
  { const st = cut(10), ma = Wd('mahine', 10) - st;
    add({ id: 'S11', at: st, cam: [540, 950], zoom: 0.14, note: 'big worried head close-up at night, 11 MAHINE pill on "mahine"', draw(lt, d, t) {
      ctx.fillStyle = P.nWall; ctx.fillRect(-300, -300, W + 600, H + 600);
      K.bigHead(540, 1000, 330, { mood: lt > ma ? 'scared' : 'worried', look: [0, 0.4] });
      K.counterPill('11 MAHINE', 540, 420, lt > ma ? eob(seg(lt, ma, ma + 0.25)) * 1.3 : 0);
      K.cinemaBars(lt > ma ? eo(seg(lt, ma, ma + 0.3)) * 0.7 : 0);
    } });
    cue(st, 'whoosh'); cue(st + ma, 'thud'); }

  // 12 · send it to the friend who is room hunting
  { const st = cut(11), bh = Wd('bhejo', 11) - st, ds = Wd('dost', 11) - st;
    add({ id: 'S12', at: st, cam: [540, 1000], zoom: 0.06, note: 'daylight, hero sends a message on "bhejo", check + footer', draw(lt, d, t) {
      K.livingRoom({});
      const sent = lt > ds;
      K.person({ x: 470, y: GROUND, h: 860, mood: 'happy', look: [0.5, 0.6], blink: blink(t), arms: { L: [-6, 14], R: [60, 60] }, hold: (x, y) => K.phone(x + 12, y - 40, 0.6, sent) });
      K.check(820, 700, sent ? eob(seg(lt, ds, ds + 0.25)) * 1.2 : 0);
      footer(eo(seg(lt, ds + 0.3, ds + 0.8)));
    } });
    cue(st, 'whoosh'); cue(st + bh, 'tock'); cue(st + ds, 'sparkle', { dur: 1 }); }

  return { shots: S, cues: CUES };
}
