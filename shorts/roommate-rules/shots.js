// NAYA ROOMMATE AAYA? PEHLE DIN YE 4 BAATEIN TAY KARO : the shot list (Stick Story, @sheltrx).
// One picture per clause. cut(i) = just before line i, Wd('word', i) = when the word is said.
// Hero = plain ink person. Roommate = same, with a blue cap.
import { ctx, W, H, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
const { P, GROUND, FLOOR } = K;
const CAP = '#4A90E2';

// ── set pieces for this story ──
function bill(x, y, s, amt = '₹ 3,840') {   // electricity bill sheet
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(0.05);
  rr(-110, -150, 220, 300, 12); ctx.fillStyle = P.white; ctx.fill(); ctx.strokeStyle = P.ink; ctx.lineWidth = 6; ctx.stroke();
  ctx.fillStyle = P.gold; ctx.fillRect(-110, -150, 220, 60);
  ctx.font = '900 34px Inter'; ctx.fillStyle = P.navy; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('BIJLI BILL', 0, -118);
  for (let i = 0; i < 3; i++) line([[-75, -50 + i * 34], [75, -50 + i * 34]], '#C9BFA9', 8);
  ctx.font = '900 46px Inter'; ctx.fillStyle = P.red; ctx.fillText(amt, 0, 90);
  ctx.restore();
}
function ac(x, y, on, t) {                     // wall AC unit, top-left at (x, y)
  rr(x, y, 340, 120, 22); ctx.fillStyle = '#F4F6F8'; ctx.fill(); ctx.strokeStyle = '#B9C2CC'; ctx.lineWidth = 6; ctx.stroke();
  ctx.fillStyle = '#C9D2DA'; ctx.fillRect(x + 30, y + 86, 280, 10); circle(x + 300, y + 34, 8, on ? P.green : '#9AA6B2');
  if (on) for (let k = 0; k < 3; k++) { const o = (t * 1.6 + k / 3) % 1; ctx.globalAlpha = 1 - o; line([[x + 70 + k * 90, y + 130 + o * 120], [x + 100 + k * 90, y + 160 + o * 120], [x + 70 + k * 90, y + 190 + o * 120]], '#9FD3EC', 8); ctx.globalAlpha = 1; }
}
function scale(x, y, s, tilt) {                // balance scale (barabar?)
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  line([[0, -160], [0, 60]], P.navy, 12); rr(-70, 50, 140, 24, 10); ctx.fillStyle = P.navy; ctx.fill();
  ctx.save(); ctx.translate(0, -150); ctx.rotate(tilt);
  line([[-130, 0], [130, 0]], P.navy, 12);
  for (const sx of [-130, 130]) { line([[sx, 0], [sx - 40, 80]], P.navy, 4); line([[sx, 0], [sx + 40, 80]], P.navy, 4); ctx.save(); ctx.translate(sx, 80); ctx.rotate(-tilt); ell(0, 0, 60, 14, P.gold); ctx.restore(); }
  ctx.restore(); ctx.restore();
}
function choreChart(x, y, s, fill) {           // cleaning chart on the wall, fill 0..1 ticks appear
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-200, -190, 400, 380, 18); ctx.fillStyle = P.white; ctx.fill(); ctx.strokeStyle = P.ink; ctx.lineWidth = 6; ctx.stroke();
  ctx.font = '900 40px Inter'; ctx.fillStyle = P.navy; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('SAFAI CHART', 0, -148);
  const days = ['SOM', 'MANGAL', 'BUDH', 'GURU'];
  for (let i = 0; i < 4; i++) {
    const yy = -80 + i * 72; ctx.font = '800 32px Inter'; ctx.textAlign = 'left'; ctx.fillStyle = P.ink; ctx.fillText(days[i], -170, yy);
    if (fill > i / 4) circle(110, yy, 24, i % 2 ? CAP : P.ink);
  }
  ctx.restore();
}
function broom(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(0.25); line([[0, -40], [0, 260]], P.wood, 12); ctx.beginPath(); ctx.moveTo(-50, 330); ctx.lineTo(-14, 250); ctx.lineTo(14, 250); ctx.lineTo(50, 330); ctx.closePath(); ctx.fillStyle = P.gold; ctx.fill(); ctx.restore(); }
function bed(x, y, w, night) { rr(x, y - 160, w, 100, 20); ctx.fillStyle = night ? '#4C5A7A' : P.sofa; ctx.fill(); rr(x, y - 260, 40, 200, 12); ctx.fillStyle = P.wood; ctx.fill(); rr(x + 50, y - 200, 150, 50, 22); ctx.fillStyle = P.white; ctx.fill(); ctx.fillStyle = P.wood; ctx.fillRect(x + 10, y - 60, 20, 60); ctx.fillRect(x + w - 30, y - 60, 20, 60); }
function moon(x, y, r) { circle(x, y, r, '#F4E3A1'); circle(x + r * 0.4, y - r * 0.2, r * 0.85, P.nSky); }
function sun(x, y, r, t) { for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 + t * 0.4; line([[x + Math.cos(a) * r * 1.25, y + Math.sin(a) * r * 1.25], [x + Math.cos(a) * r * 1.6, y + Math.sin(a) * r * 1.6]], P.gold, 12); } circle(x, y, r, P.gold); }
function bigPhone(x, y, s, n, pinned) {        // group chat screen: n bubbles shown, pin banner
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-260, -480, 520, 960, 60); ctx.fillStyle = P.ink; ctx.fill(); rr(-236, -456, 472, 912, 44); ctx.fillStyle = '#ECE5DD'; ctx.fill();
  rr(-236, -456, 472, 110, 44); ctx.fillStyle = '#2E7D5B'; ctx.fill(); ctx.fillStyle = '#2E7D5B'; ctx.fillRect(-236, -400, 472, 54);
  ctx.font = '900 38px Inter'; ctx.fillStyle = P.white; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('FLAT 4B RULES', 0, -400);
  if (pinned > 0) { ctx.globalAlpha = pinned; ctx.fillStyle = '#FFF3C4'; ctx.fillRect(-236, -346, 472, 70); ctx.font = '800 30px Inter'; ctx.fillStyle = P.navy; ctx.fillText('PINNED: 4 rules', 20, -311); circle(-150, -311, 14, P.red); line([[-150, -311], [-140, -290]], P.ink, 5); ctx.globalAlpha = 1; }
  const msgs = ['1. Bill: AC wala +₹500', '2. Safai: Som / Mangal', '3. Guest: pehle pucho', '4. 11 baje lights off'];
  for (let i = 0; i < n; i++) { const yy = -200 + i * 130, me = i % 2 === 0; rr(me ? -210 : -150, yy - 45, 360, 90, 22); ctx.fillStyle = me ? '#DCF8C6' : P.white; ctx.fill(); ctx.font = '700 30px Inter'; ctx.fillStyle = P.ink; ctx.textAlign = 'left'; ctx.fillText(msgs[i], me ? -190 : -130, yy + 2); }
  ctx.restore();
}
function footer(a) { if (a <= 0) return; K.counterPill('sheltrx', 540, 300, eob(a) * 1.2); K.counterPill('adulting ka unofficial guide', 540, 410, eob(a) * 0.8); }

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const blink = (t) => ((t % 3.1) < 0.12 ? 1 : 0);
  const blink2 = (t) => (((t + 1.4) % 3.4) < 0.12 ? 1 : 0);

  // 1 · new roommate walks in with a backpack, both happy
  { const rm = Wd('roommate', 0), ms = Wd('mast', 0);
    add({ id: 'S01', at: 0, cam: [540, 1100], note: 'living room day; roommate (blue cap) walks in on "roommate", both wave on "mast"', draw(lt, d, t) {
      K.livingRoom({});
      const walk = clamp(lt / rm), x = lerp(1200, 760, eo(walk));
      K.person({ x: 300, y: GROUND, h: 820, mood: lt > ms ? 'happy' : 'calm', look: [1, 0], blink: blink(t), arms: lt > ms ? { L: [-8, 12], R: [150, 10 + Math.sin(lt * 10) * 15] } : undefined });
      K.backpack(x + 60, GROUND - 470, 0.8);
      K.person({ x, y: GROUND, h: 820, dir: -1, cap: CAP, walk: walk < 1 ? lt * 9 : null, mood: lt > ms ? 'happy' : 'calm', look: [-1, 0], blink: blink2(t) });
      K.counterPill('NAYA ROOMMATE', 540, 300, lt > rm - 0.1 ? eob(seg(lt, rm - 0.1, rm + 0.2)) : 0);
    } });
    cue(0.15, 'slide', { dur: 1.0, gain: 0.35 }); cue(rm, 'pop'); cue(ms, 'sparkle', { dur: 0.5 }); }

  // 2 · end of month: the bill lands, friendship over
  { const st = cut(1), bl = Wd('bill', 1) - st, kh = Wd('khatam', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 1050], zoom: 0.08, note: 'night living room; bill drops in on "bill"; both turn away on "khatam"; cross + bars', draw(lt, d, t) {
      K.livingRoom({ night: true });
      const b = lt > bl ? eob(seg(lt, bl, bl + 0.3)) : 0, fight = lt > kh;
      K.person({ glow: true, x: 240, y: GROUND, h: 820, dir: fight ? -1 : 1, mood: b > 0 ? (fight ? 'determined' : 'scared') : 'calm', look: [fight ? -1 : 1, -0.3], blink: b > 0 ? 0 : blink(t), arms: b > 0 && !fight ? { L: [-30, 40], R: [-30, 40] } : undefined });
      K.person({ glow: true, x: 840, y: GROUND, h: 820, dir: fight ? 1 : -1, cap: CAP, mood: b > 0 ? (fight ? 'determined' : 'scared') : 'calm', look: [fight ? 1 : -1, -0.3], blink: blink2(t) });
      bill(540, lerp(300, 760, b), b * 1.1);
      K.cross(540, 1080, fight ? eob(seg(lt, kh, kh + 0.25)) : 0);
      K.cinemaBars(fight ? eo(seg(lt, kh, kh + 0.3)) : 0);
    } });
    cue(st, 'whoosh'); cue(st + bl, 'plop'); cue(st + kh, 'thud'); }

  // 3 · so on day one, settle four things
  { const st = cut(2), dn = Wd('din', 2) - st, ch = Wd('chaar', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 1100], note: 'day living room; hero points up; PEHLE DIN pill on "din", four gold numbers pop on "chaar"', draw(lt, d, t) {
      K.livingRoom({});
      K.person({ x: 540, y: GROUND, h: 840, mood: 'determined', look: [0, -0.8], blink: blink(t), arms: { L: [-8, 12], R: [165, 0] } });
      K.counterPill('PEHLE DIN', 540, 300, lt > dn ? eob(seg(lt, dn, dn + 0.25)) : 0);
      for (let i = 0; i < 4; i++) { const a = lt > ch + i * 0.12 ? eob(seg(lt, ch + i * 0.12, ch + i * 0.12 + 0.25)) : 0; if (a > 0) { ctx.save(); ctx.translate(195 + i * 230, 480); ctx.scale(a, a); circle(0, 0, 70, P.gold); ctx.font = '900 80px Inter'; ctx.fillStyle = P.navy; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(String(i + 1), 0, 5); ctx.restore(); } }
    } });
    cue(st, 'whoosh'); cue(st + dn, 'pop'); for (let i = 0; i < 4; i++) cue(st + ch + i * 0.12, 'pop', { gain: 0.4 }); }

  // 4 · step one: bill split, AC user pays more or equal?
  { const st = cut(3), on = Wd('one', 3) - st, a = Wd('ac', 3) - st, zy = Wd('zyada', 3) - st, br = Wd('barabar', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 1100], note: 'living room; card 1; AC switches on at "AC"; scale tips on "zyada", levels on "barabar"', draw(lt, d, t) {
      K.livingRoom({});
      ac(620, 560, lt > a, t);
      K.person({ x: 200, y: GROUND, h: 800, mood: lt > zy ? 'worried' : 'calm', look: [1, -0.4], blink: blink(t) });
      K.person({ x: 880, y: GROUND, h: 800, dir: -1, cap: CAP, mood: lt > a ? 'happy' : 'calm', look: [-0.3, -0.8], blink: blink2(t) });
      const sv = lt > zy - 0.1 ? eob(seg(lt, zy - 0.1, zy + 0.2)) : 0;
      const tilt = lt < br ? 0.28 * eio(seg(lt, zy, zy + 0.3)) : lerp(0.28, 0, eio(seg(lt, br, br + 0.4)));
      if (sv > 0) scale(540, 1080, sv * 1.1, tilt);
      K.stepCard(1, 'BILL KA HISAAB', 540, 300, lt > on ? eob(seg(lt, on, on + 0.25)) : 0);
    } });
    cue(st, 'whoosh'); cue(st + on, 'pop'); cue(st + a, 'tock'); cue(st + zy, 'boing', { gain: 0.4 }); cue(st + br, 'pop', { gain: 0.4 }); }

  // 5 · step two: cleaning chart, who sweeps which day
  { const st = cut(4), tw = Wd('two', 4) - st, ch = Wd('chart', 4) - st, jh = Wd('jhaadu', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 1100], note: 'kitchen; card 2; chore chart pops on "chart" and fills; hero grabs broom on "jhaadu"', draw(lt, d, t) {
      K.kitchen({});
      const cv = lt > ch ? eob(seg(lt, ch, ch + 0.3)) : 0;
      if (cv > 0) choreChart(780, 760, cv * 0.9, clamp((lt - ch - 0.3) / 1.2));
      const hb = lt > jh;
      K.person({ x: 380, y: GROUND, h: 820, mood: hb ? 'determined' : 'calm', look: [1, -0.2], blink: blink(t), arms: { L: [-6, 12], R: hb ? [40, 30] : [10, 16] }, hold: hb ? (x, y) => broom(x, y, 1) : null });
      K.stepCard(2, 'SAFAI KA CHART', 540, 300, lt > tw ? eob(seg(lt, tw, tw + 0.25)) : 0);
    } });
    cue(st, 'whoosh'); cue(st + tw, 'pop'); cue(st + ch, 'slide', { dur: 0.4, gain: 0.5 }); cue(st + jh, 'tock'); }

  // 6 · step three: guest rule, does someone stay over at night?
  { const st = cut(5), th = Wd('three', 5) - st, gu = Wd('guests', 5) - st, rk = Wd('rukega', 5) - st;
    add({ id: 'S06', at: st, cam: [600, 1080], note: 'hallway night; card 3; door 4B opens on "guests", guest with a pillow; hero worried on "rukega"', draw(lt, d, t) {
      const op = eio(seg(lt, gu - 0.15, gu + 0.25));
      K.hallway({ night: true, a: '4A', b: '4B', openB: op });
      if (op > 0.3) K.person({ glow: true, x: 810, y: GROUND, h: 800, dir: -1, mood: 'happy', look: [-1, 0], cap: P.red, arms: { L: [-8, 12], R: [60, 40] }, hold: (x, y) => { rr(x - 70, y - 40, 140, 80, 30); ctx.fillStyle = P.white; ctx.fill(); } });
      K.person({ glow: true, x: 330, y: GROUND, h: 820, mood: lt > rk ? 'worried' : 'calm', look: [1, 0], blink: blink(t) });
      K.stepCard(3, 'GUESTS KA RULE', 540, 300, lt > th ? eob(seg(lt, th, th + 0.25)) : 0);
      K.counterPill('RAAT KO RUKEGA?', 540, 520, lt > rk ? eob(seg(lt, rk, rk + 0.25)) : 0);
    } });
    cue(st, 'whoosh'); cue(st + th, 'pop'); cue(st + gu, 'slam', { gain: 0.35 }); cue(st + rk, 'pop'); }

  // 7 · step four: sleep time
  { const st = cut(6), fo = Wd('four', 6) - st, tm = Wd('time', 6) - st;
    add({ id: 'S07', at: st, cam: [540, 1100], note: 'night room; card 4; hero sleepy in bed, roommate up on phone; 11 PM pill on "time"', draw(lt, d, t) {
      K.livingRoom({ night: true, lampOn: true });
      bed(100, GROUND, 520, true);
      K.bigHead(250, GROUND - 230, 60, { mood: 'sleepy', look: [0, 0] });
      K.person({ glow: true, x: 850, y: GROUND, h: 820, dir: -1, cap: CAP, mood: 'happy', look: [-0.5, 0.6], blink: blink2(t), arms: { L: [-6, 12], R: [60, 60] }, hold: (x, y) => K.phone(x + 10, y - 40, 0.6, true) });
      K.stepCard(4, 'SONE KA TIME', 540, 300, lt > fo ? eob(seg(lt, fo, fo + 0.25)) : 0);
      K.counterPill('LIGHTS OFF: 11 PM?', 540, 520, lt > tm ? eob(seg(lt, tm, tm + 0.25)) : 0);
    } });
    cue(st, 'whoosh'); cue(st + fo, 'pop'); cue(st + tm, 'tock'); }

  // 8 · one's night is the other's morning: split screen
  { const st = cut(7), rt = Wd('raat', 7) - st, sb = Wd('subah', 7) - st;
    add({ id: 'S08', at: st, cam: [540, 960], note: 'split: left night (moon, hero sleepy) on "raat", right turns day (sun, roommate stretching) on "subah"', draw(lt, d, t) {
      const lv = lt > rt - 0.1 ? eo(seg(lt, rt - 0.1, rt + 0.2)) : 0, rv = lt > sb - 0.1 ? eo(seg(lt, sb - 0.1, sb + 0.2)) : 0;
      ctx.fillStyle = P.nSky; ctx.fillRect(-300, -300, 840, H + 600);
      ctx.fillStyle = rv > 0 ? P.sky : '#5B6B80'; ctx.fillRect(540, -300, 840, H + 600);
      ctx.fillStyle = P.nFloor; ctx.fillRect(-300, FLOOR + 40, 840, 800); ctx.fillStyle = rv > 0 ? P.floor : P.nFloor; ctx.fillRect(540, FLOOR + 40, 840, 800);
      line([[540, -300], [540, H + 300]], P.ink, 12);
      moon(270, 620, 90);
      if (rv > 0) sun(810, 620, 90 * rv, t);
      K.person({ glow: true, x: 270, y: GROUND, h: 760, mood: 'sleepy', look: [0, 0.4] });
      K.person({ glow: rv <= 0, x: 810, y: GROUND, h: 760, dir: -1, cap: CAP, mood: rv > 0 ? 'happy' : 'sleepy', look: [0, -0.5], arms: rv > 0 ? { L: [170, 10], R: [170, 10] } : undefined });
      K.counterPill('RAAT', 270, 330, lv);
      K.counterPill('SUBAH', 810, 330, rv > 0 ? eob(seg(lt, sb, sb + 0.25)) : 0);
    } });
    cue(st, 'whoosh'); cue(st + rt, 'pop'); cue(st + sb, 'sparkle', { dur: 0.5 }); }

  // 9 · write it all in the group chat and pin it
  { const st = cut(8), lk = Wd('likh', 8) - st, pn = Wd('pin', 8) - st;
    add({ id: 'S09', at: st, cam: [540, 900], note: 'big phone: group chat; 4 rule bubbles appear from "likh"; pinned banner on "pin"', draw(lt, d, t) {
      ctx.fillStyle = P.navy; ctx.fillRect(-300, -300, W + 600, H + 600);
      const b0 = Math.min(0.35, lk - 0.4), n = lt > b0 ? Math.min(4, 1 + Math.floor((lt - b0) / 0.35)) : 0;
      bigPhone(540, 860, eob(seg(lt, 0, 0.3)) * 1.25, n, lt > pn ? eob(seg(lt, pn, pn + 0.25)) : 0);
    } });
    cue(st, 'whoosh'); { const b0 = Math.min(0.35, lk - 0.4); for (let i = 0; i < 4; i++) cue(st + b0 + i * 0.35, 'pop', { gain: 0.35 }); } cue(st + pn, 'tock'); }

  // 10 · fights aren't about the bill
  { const st = cut(9), bl = Wd('bill', 9) - st, nh = Wd('nahi', 9) - st;
    add({ id: 'S10', at: st, cam: [540, 1050], zoom: 0.06, note: 'night; both face each other, bill between; cross over the bill on "nahi"', draw(lt, d, t) {
      K.livingRoom({ night: true });
      K.person({ glow: true, x: 240, y: GROUND, h: 820, mood: 'calm', look: [1, 0], blink: blink(t) });
      K.person({ glow: true, x: 840, y: GROUND, h: 820, dir: -1, cap: CAP, mood: 'calm', look: [-1, 0], blink: blink2(t) });
      bill(540, 820, lt > bl - 0.2 ? eob(seg(lt, bl - 0.2, bl + 0.1)) : 0);
      K.cross(540, 820, lt > nh ? eob(seg(lt, nh, nh + 0.25)) * 1.1 : 0);
    } });
    cue(st, 'whoosh'); cue(st + bl, 'pop'); cue(st + nh, 'boing', { gain: 0.45 }); }

  // 11 · it's about the things never said (close-up)
  { const st = cut(10), an = Wd('ansuni', 10) - st;
    add({ id: 'S11', at: st, cam: [540, 950], zoom: 0.14, note: 'big worried head close-up at night, ANSUNI BAATEIN pill on "ansuni" + bars', draw(lt, d, t) {
      ctx.fillStyle = P.nWall; ctx.fillRect(-300, -300, W + 600, H + 600);
      K.bigHead(540, 1000, 330, { mood: lt > an ? 'worried' : 'calm', look: [lt > an ? -0.8 : 0, 0.3] });
      K.counterPill('ANSUNI BAATEIN', 540, 420, lt > an ? eob(seg(lt, an, an + 0.25)) * 1.2 : 0);
      K.cinemaBars(lt > an ? eo(seg(lt, an, an + 0.3)) * 0.7 : 0);
    } });
    cue(st, 'whoosh'); cue(st + an, 'thud'); }

  // 12 · send it to your roommate, talk today
  { const st = cut(11), bh = Wd('bhejo', 11) - st, bt = Wd('baat', 11) - st;
    add({ id: 'S12', at: st, cam: [540, 1000], zoom: 0.06, note: 'day; hero sends on "bhejo", roommate gets it, both happy; check + footer on "baat"', draw(lt, d, t) {
      K.livingRoom({});
      const sent = lt > bh + 0.3;
      K.person({ x: 260, y: GROUND, h: 840, mood: 'happy', look: [0.5, 0.6], blink: blink(t), arms: { L: [-6, 14], R: [60, 60] }, hold: (x, y) => K.phone(x + 12, y - 40, 0.6, sent) });
      K.person({ x: 840, y: GROUND, h: 840, dir: -1, cap: CAP, mood: sent ? 'happy' : 'calm', look: [-0.5, 0.6], blink: blink2(t), arms: { L: [-6, 14], R: [60, 60] }, hold: (x, y) => K.phone(x + 12, y - 40, 0.6, sent) });
      K.check(540, 900, lt > bt ? eob(seg(lt, bt, bt + 0.25)) : 0);
      footer(eo(seg(lt, bt + 0.3, bt + 0.8)));
    } });
    cue(st, 'whoosh'); cue(st + bh, 'tock'); cue(st + bt, 'sparkle', { dur: 1 }); }

  return { shots: S, cues: CUES };
}
