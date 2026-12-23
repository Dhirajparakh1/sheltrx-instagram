// SALARY 1 KO AAYI, 20 TAK GAYAB? : the shot list (Stick Story, @sheltrx).
// One picture per clause. cut(i) = just before line i, Wd('word', i) = when the word is said.
// Hero = plain ink person. Friend = same, with a blue cap.
import { ctx, W, H, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
const { P, GROUND, FLOOR } = K;
const CAP = '#4A90E2';
const NOTE = '#7DBE8A', NOTE_D = '#4E8F5C';
const HEADY = (h) => GROUND - h * 0.888;          // head centre of a standing person of height h

// ── set pieces for this story ──
function note(x, y, s, rot = 0, wings = 0, legs = null) {   // a rupee note; wings > 0 flaps; legs = walk phase
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  if (legs != null) { const sw = Math.sin(legs); line([[-20, 40], [-20 + sw * 18, 100]], P.ink, 9); line([[20, 40], [20 - sw * 18, 100]], P.ink, 9); }
  if (wings > 0) for (const sd of [-1, 1]) { ctx.save(); ctx.translate(sd * 30, -40); ctx.rotate(sd * (0.4 + Math.sin(wings * 20) * 0.4)); ell(sd * 50, -20, 60, 26, P.white); ctx.restore(); }
  rr(-90, -48, 180, 96, 10); ctx.fillStyle = NOTE; ctx.fill(); ctx.strokeStyle = NOTE_D; ctx.lineWidth = 6; ctx.stroke();
  circle(0, 0, 30, NOTE_D); ctx.font = '900 40px Inter'; ctx.fillStyle = NOTE; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('₹', 0, 2);
  if (legs != null) { circle(-14, -8, 7, P.white); circle(14, -8, 7, P.white); circle(-12, -8, 3, P.ink); circle(16, -8, 3, P.ink); }
  ctx.restore();
}
function crown(x, y, s) {
  if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-70, 30); ctx.lineTo(-80, -40); ctx.lineTo(-40, 0); ctx.lineTo(0, -55); ctx.lineTo(40, 0); ctx.lineTo(80, -40); ctx.lineTo(70, 30); ctx.closePath();
  ctx.fillStyle = P.gold; ctx.fill(); ctx.strokeStyle = P.goldDark; ctx.lineWidth = 6; ctx.stroke(); circle(0, 8, 10, P.red); ctx.restore();
}
function calendar(x, y, s, day, red) {
  if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-120, -130, 240, 260, 18); ctx.fillStyle = P.white; ctx.fill(); ctx.strokeStyle = P.ink; ctx.lineWidth = 6; ctx.stroke();
  ctx.fillStyle = red ? P.red : P.gold; ctx.fillRect(-117, -127, 234, 70);
  ctx.font = '900 34px Inter'; ctx.fillStyle = P.white; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('TAARIKH', 0, -92);
  ctx.font = '900 120px Inter'; ctx.fillStyle = P.navy; ctx.fillText(String(day), 0, 45); ctx.restore();
}
function jar(x, y, s, label, fill, lid = 0) {      // glass jar with notes inside; fill 0..1; lid 0..1 closes
  if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-120, -200, 240, 260, 40); ctx.fillStyle = 'rgba(200,228,240,0.65)'; ctx.fill(); ctx.strokeStyle = P.ink; ctx.lineWidth = 7; ctx.stroke();
  const fh = 230 * clamp(fill); if (fh > 0) { rr(-100, 45 - fh, 200, fh, 22); ctx.fillStyle = NOTE; ctx.fill(); for (let k = 0; k < fh / 40; k++) line([[-80, 40 - k * 40], [80, 40 - k * 40]], NOTE_D, 5); }
  if (lid > 0) { ctx.globalAlpha = lid; rr(-130, -228 - (1 - lid) * 120, 260, 40, 14); ctx.fillStyle = P.navy; ctx.fill(); ctx.globalAlpha = 1; }
  ctx.font = '900 40px Inter'; const tw = ctx.measureText(label).width + 40;
  rr(-tw / 2, -110, tw, 70, 14); ctx.fillStyle = P.white; ctx.fill(); ctx.fillStyle = P.navy; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(label, 0, -73);
  ctx.restore();
}
function balancePhone(x, y, s, amt, red) {          // big phone with a bank balance
  if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-200, -340, 400, 680, 50); ctx.fillStyle = P.ink; ctx.fill(); rr(-180, -320, 360, 640, 36); ctx.fillStyle = '#F4F6FA'; ctx.fill();
  ctx.font = '800 34px Inter'; ctx.fillStyle = '#6B7686'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('BALANCE', 0, -120);
  ctx.font = '900 96px Inter'; ctx.fillStyle = red ? P.red : P.green; ctx.fillText(amt, 0, 0);
  rr(-140, 120, 280, 70, 35); ctx.fillStyle = red ? P.red : P.green; ctx.fill(); ctx.font = '900 32px Inter'; ctx.fillStyle = P.white; ctx.fillText(red ? 'LOW BALANCE' : 'CREDITED', 0, 156);
  ctx.restore();
}
function upiPhone(x, y, s, n, total) {              // phone with small UPI payments stacking up
  if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-260, -440, 520, 880, 60); ctx.fillStyle = P.ink; ctx.fill(); rr(-236, -416, 472, 832, 44); ctx.fillStyle = '#F4F6FA'; ctx.fill();
  rr(-236, -416, 472, 110, 44); ctx.fillStyle = P.navy; ctx.fill(); ctx.fillRect(-236, -360, 472, 54);
  ctx.font = '900 40px Inter'; ctx.fillStyle = P.white; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('UPI HISTORY', 0, -360);
  const items = [['Chai', '₹20'], ['Samosa', '₹30'], ['Auto', '₹60'], ['Chips', '₹40'], ['Late-night order', '₹180']];
  for (let i = 0; i < n; i++) { const yy = -250 + i * 105; rr(-210, yy - 42, 420, 84, 18); ctx.fillStyle = P.white; ctx.fill(); ctx.font = '800 34px Inter'; ctx.textAlign = 'left'; ctx.fillStyle = P.ink; ctx.fillText(items[i][0], -185, yy + 2); ctx.textAlign = 'right'; ctx.fillStyle = P.red; ctx.fillText('-' + items[i][1], 185, yy + 2); }
  if (total > 0) { ctx.globalAlpha = total; rr(-210, 300, 420, 90, 24); ctx.fillStyle = P.red; ctx.fill(); ctx.font = '900 40px Inter'; ctx.fillStyle = P.white; ctx.textAlign = 'center'; ctx.fillText('AAJ: ₹330', 0, 347); ctx.globalAlpha = 1; }
  ctx.restore();
}
function notebook(x, y, s, lines) {
  if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-0.04);
  rr(-150, -110, 300, 220, 12); ctx.fillStyle = P.white; ctx.fill(); ctx.strokeStyle = P.ink; ctx.lineWidth = 6; ctx.stroke();
  for (let k = 0; k < 4; k++) { const len = 220 * clamp(lines - k); if (len > 0) line([[-110, -60 + k * 42], [-110 + len, -60 + k * 42]], k === 3 ? P.green : '#8A93A3', 8); }
  ctx.restore();
}
function moneyBag(x, y, s) {
  if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ell(0, 40, 150, 140, '#D9B26A'); ctx.beginPath(); ctx.moveTo(-50, -90); ctx.lineTo(50, -90); ctx.lineTo(80, -150); ctx.lineTo(-80, -150); ctx.closePath(); ctx.fillStyle = '#D9B26A'; ctx.fill();
  line([[-60, -90], [60, -90]], P.wood, 14); ctx.font = '900 120px Inter'; ctx.fillStyle = P.navy; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('₹', 0, 50); ctx.restore();
}
function footer(a) { if (a <= 0) return; K.counterPill('sheltrx', 540, 300, eob(a) * 1.2); K.counterPill('adulting ka unofficial guide', 540, 410, eob(a) * 0.8); }

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const blink = (t) => ((t % 3.1) < 0.12 ? 1 : 0);
  const blink2 = (t) => (((t + 1.4) % 3.4) < 0.12 ? 1 : 0);

  // 1 · salary day: phone pings on "salary", notes rain, crown lands on "king"
  { const sa = Wd('salary', 0), kg = Wd('king', 0);
    add({ id: 'S01', at: 0, cam: [540, 1100], note: 'living room day; calendar 1; phone + notes rain on "salary"; crown on "king"', draw(lt, d, t) {
      K.livingRoom({});
      calendar(860, 560, 0.9, 1, false);
      const rain = lt > sa ? lt - sa : -1;
      if (rain >= 0) for (let k = 0; k < 9; k++) { const yy = -120 + ((rain * 420 + k * 170) % 1500); note(90 + (k * 137) % 900, yy, 0.6, Math.sin(k + rain * 2) * 0.5); }
      K.person({ x: 400, y: GROUND, h: 840, mood: lt > sa ? 'happy' : 'calm', look: [0.4, 0.6], blink: blink(t), arms: { L: [-8, 12], R: [60, 60] }, hold: (x, y) => K.phone(x + 12, y - 40, 0.6, lt > sa) });
      const cr = lt > kg ? eob(seg(lt, kg, kg + 0.3)) : 0;
      crown(400 + 7, lerp(HEADY(840) - 260, HEADY(840) - 110, cr), cr);
      K.counterPill('SALARY DAY', 540, 300, lt > sa ? eob(seg(lt, sa, sa + 0.25)) : 0);
    } });
    cue(0.15, 'slide', { dur: 0.8, gain: 0.3 }); cue(sa, 'pop'); cue(sa + 0.1, 'sparkle', { dur: 0.6 }); cue(kg, 'pop'); }

  // 2 · twentieth: night, calendar 20, balance ₹200 in red, bars
  { const st = cut(1), ta = Wd('taarikh', 1) - st, ds = Wd('do', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 1050], zoom: 0.08, note: 'night; red calendar 20 on "taarikh"; big phone balance ₹200 on "do"; hero scared; cinema bars', draw(lt, d, t) {
      K.livingRoom({ night: true });
      calendar(860, 560, lt > ta ? eob(seg(lt, ta, ta + 0.3)) * 0.9 : 0, 20, true);
      const ph = lt > ds - 0.15 ? eob(seg(lt, ds - 0.15, ds + 0.2)) : 0;
      K.person({ glow: true, x: 260, y: GROUND, h: 820, mood: ph > 0 ? 'scared' : 'worried', look: [1, -0.2], blink: ph > 0 ? 0 : blink(t), arms: ph > 0 ? { L: [-30, 40], R: [-30, 40] } : undefined });
      balancePhone(700, 1000, ph * 0.85, '₹200', true);
      K.cinemaBars(ph > 0 ? eo(seg(lt, ds, ds + 0.3)) : 0);
    } });
    cue(st, 'whoosh'); cue(st + ta, 'pop'); cue(st + ds, 'thud'); }

  // 3 · every month? close-up, worried then determined
  { const st = cut(2), mh = Wd('mahine', 2) - st, su = Wd('suno', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 950], zoom: 0.12, note: 'big head close-up; HAR MAHINE pill on "mahine" (worried); turns determined on "suno"', draw(lt, d, t) {
      ctx.fillStyle = P.wall; ctx.fillRect(-300, -300, W + 600, H + 600);
      K.bigHead(540, 1000, 320, { mood: lt > su ? 'determined' : 'worried', look: [lt > su ? 0 : -0.7, lt > su ? 0 : 0.3] });
      K.counterPill('HAR MAHINE?', 540, 420, lt > mh ? eob(seg(lt, mh, mh + 0.25)) * 1.2 : 0);
    } });
    cue(st, 'whoosh'); cue(st + mh, 'pop'); cue(st + su, 'tock'); }

  // 4 · step one: rent and bills into their own jar
  { const st = cut(3), on = Wd('one', 3) - st, rn = Wd('rent', 3) - st, al = Wd('alag', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 1100], note: 'kitchen day; card 1; RENT+BILLS jar on "rent"; notes fly from hand into it on "alag"', draw(lt, d, t) {
      K.kitchen({});
      const jv = lt > rn ? eob(seg(lt, rn, rn + 0.3)) : 0;
      const fl = lt > al ? clamp((lt - al) / 0.9) : 0;
      jar(780, 1080, jv * 1.3, 'RENT+BILLS', fl * 0.7);
      for (let k = 0; k < 3; k++) { const p = clamp(fl * 3 - k); if (p > 0 && p < 1) note(lerp(470, 780, p), lerp(900, 950, p) - Math.sin(p * Math.PI) * 200, 0.55, p * 2); }
      K.person({ x: 300, y: GROUND, h: 820, mood: 'determined', look: [1, 0], blink: blink(t), arms: { L: [-6, 12], R: [80, 20] } });
      K.stepCard(1, 'RENT ALAG', 540, 300, lt > on ? eob(seg(lt, on, on + 0.25)) : 0);
    } });
    cue(st, 'whoosh'); cue(st + on, 'pop'); cue(st + rn, 'plop'); for (let k = 0; k < 3; k++) cue(st + al + k * 0.3, 'pop', { gain: 0.3 }); }

  // 5 · what you don't see doesn't fly: jar lid closes on "dikhta", loose notes fly off on "udta"
  { const st = cut(4), dk = Wd('dikhta', 4) - st, ud = Wd('udta', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 1080], note: 'day; jar (left) lid closes on "dikhta" + check; loose notes on the right sprout wings and fly on "udta" + cross', draw(lt, d, t) {
      K.livingRoom({});
      const lid = lt > dk ? eo(seg(lt, dk, dk + 0.3)) : 0;
      jar(250, 1230, 1.2, 'RENT', 0.7, lid);
      K.check(250, 860, lt > dk + 0.2 ? eob(seg(lt, dk + 0.2, dk + 0.45)) : 0);
      const fly = lt > ud ? lt - ud : 0;
      for (let k = 0; k < 3; k++) note(720 + k * 110 + Math.sin(fly * 4 + k) * 30 * (fly > 0), 1240 - k * 30 - fly * (380 + k * 90), 0.6, -0.15 + k * 0.1, fly > 0 ? fly + k : 0);
      K.cross(830, 720, lt > ud + 0.3 ? eob(seg(lt, ud + 0.3, ud + 0.55)) : 0);
      K.person({ x: 520, y: GROUND, h: 760, mood: fly > 0 ? 'worried' : 'calm', look: [fly > 0 ? 0.6 : -0.6, -0.6], blink: blink(t) });
    } });
    cue(st, 'whoosh'); cue(st + dk, 'tock'); cue(st + dk + 0.2, 'pop', { gain: 0.4 }); cue(st + ud, 'whoosh', { gain: 0.4 }); cue(st + ud + 0.3, 'boing', { gain: 0.4 }); }

  // 6 · step two: save first, even ten percent
  { const st = cut(5), tw = Wd('two', 5) - st, bc = Wd('bachat', 5) - st, pc = Wd('percent', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 1100], note: 'living room; card 2; BACHAT jar pops on "bachat" and fills a little; 10% pill on "percent"', draw(lt, d, t) {
      K.livingRoom({});
      const jv = lt > bc ? eob(seg(lt, bc, bc + 0.3)) : 0;
      jar(760, 1180, jv, 'BACHAT', clamp((lt - bc) / 1.6) * 0.35);
      K.person({ x: 330, y: GROUND, h: 820, mood: lt > bc ? 'happy' : 'determined', look: [1, 0], blink: blink(t), arms: { L: [-6, 12], R: lt > bc ? [70, 10] : [10, 16] }, hold: lt > bc ? (x, y) => note(x + 30, y, 0.5, -0.3) : null });
      K.counterPill('10%', 760, 760, lt > pc ? eob(seg(lt, pc, pc + 0.25)) * 1.3 : 0);
      K.stepCard(2, 'PEHLE BACHAT', 540, 300, lt > tw ? eob(seg(lt, tw, tw + 0.25)) : 0);
    } });
    cue(st, 'whoosh'); cue(st + tw, 'pop'); cue(st + bc, 'plop'); cue(st + pc, 'pop'); }

  // 7 · step three: a daily limit
  { const st = cut(6), th = Wd('three', 6) - st, lm = Wd('limit', 6) - st;
    add({ id: 'S07', at: st, cam: [540, 1100], note: 'hallway day; card 3; hero holds phone, LIMIT ₹300 / DIN pill on "limit"', draw(lt, d, t) {
      K.hallway({ a: '4A', b: '4B' });
      K.person({ x: 540, y: GROUND, h: 840, mood: 'determined', look: [0.4, 0.6], blink: blink(t), arms: { L: [-8, 12], R: [60, 60] }, hold: (x, y) => K.phone(x + 12, y - 40, 0.6, true) });
      K.counterPill('LIMIT: ₹300 / DIN', 540, 560, lt > lm ? eob(seg(lt, lm, lm + 0.25)) * 1.1 : 0);
      K.stepCard(3, 'ROZ KA LIMIT', 540, 300, lt > th ? eob(seg(lt, th, th + 0.25)) : 0);
    } });
    cue(st, 'whoosh'); cue(st + th, 'pop'); cue(st + lm, 'tock'); }

  // 8 · the real thief: small UPI payments stacking up
  { const st = cut(7), ch = Wd('chor', 7) - st, up = Wd('upi', 7) - st, pm = Wd('payment', 7) - st;
    add({ id: 'S08', at: st, cam: [540, 900], note: 'navy bg; ASLI CHOR pill on "chor"; UPI phone, items stack from "upi"; red total on "payment"', draw(lt, d, t) {
      ctx.fillStyle = P.navy; ctx.fillRect(-300, -300, W + 600, H + 600);
      const c0 = Wd('chhote', 7) - st, n = lt > c0 ? Math.min(5, 1 + Math.floor((lt - c0) / ((pm - c0) / 5))) : 0;
      upiPhone(540, 930, eob(seg(lt, 0, 0.3)) * 1.05, n, lt > pm ? eo(seg(lt, pm, pm + 0.25)) : 0);
      K.counterPill('ASLI CHOR?', 540, 330, lt > ch ? eob(seg(lt, ch, ch + 0.25)) * 1.2 : 0);
    } });
    cue(st, 'whoosh'); cue(st + ch, 'pop'); { const c0 = Wd('chhote', 7) - st; for (let i = 0; i < 5; i++) cue(st + c0 + i * (pm - c0) / 5, 'pop', { gain: 0.3 }); } cue(st + pm, 'thud', { gain: 0.5 }); }

  // 9 · step four: five-minute check at month end
  { const st = cut(8), fo = Wd('four', 8) - st, mn = Wd('minute', 8) - st, hs = Wd('hisaab', 8) - st;
    add({ id: 'S09', at: st, cam: [540, 1100], note: 'night living room, lamp on; card 4; hero + notebook; 5 MIN pill on "minute"; lines fill on "hisaab"', draw(lt, d, t) {
      K.livingRoom({ night: true, lampOn: true });
      notebook(720, 1060, 1.1, lt > hs ? (lt - hs) * 3 : 0);
      K.person({ glow: true, x: 380, y: GROUND, h: 820, mood: 'determined', look: [1, 0.6], blink: blink(t), arms: { L: [-6, 12], R: [70, 30] } });
      K.counterPill('5 MIN', 720, 800, lt > mn ? eob(seg(lt, mn, mn + 0.25)) * 1.1 : 0);
      K.stepCard(4, 'MAHINE KA HISAAB', 540, 300, lt > fo ? eob(seg(lt, fo, fo + 0.25)) : 0);
    } });
    cue(st, 'whoosh'); cue(st + fo, 'pop'); cue(st + mn, 'tock'); cue(st + hs, 'slide', { dur: 0.6, gain: 0.3 }); }

  // 10 · salary isn't small: money bag, CHHOTI? pill crossed out on "nahi"
  { const st = cut(9), ch = Wd('chhoti', 9) - st, nh = Wd('nahi', 9) - st;
    add({ id: 'S10', at: st, cam: [540, 1050], note: 'day; money bag next to hero; CHHOTI? pill on "chhoti", cross on "nahi"', draw(lt, d, t) {
      K.livingRoom({});
      K.person({ x: 300, y: GROUND, h: 820, mood: lt > nh ? 'determined' : 'calm', look: [1, 0.2], blink: blink(t) });
      moneyBag(720, 1260, eob(seg(lt, 0, 0.3)) * 1.1);
      K.counterPill('CHHOTI?', 720, 820, lt > ch ? eob(seg(lt, ch, ch + 0.25)) * 1.1 : 0);
      K.cross(910, 740, lt > nh ? eob(seg(lt, nh, nh + 0.25)) : 0);
    } });
    cue(st, 'whoosh'); cue(st + ch, 'pop'); cue(st + nh, 'boing', { gain: 0.45 }); }

  // 11 · without a plan it runs away: notes with legs run out the open door, hero chases
  { const st = cut(10), pl = Wd('plan', 10) - st, bh = Wd('bhaag', 10) - st;
    add({ id: 'S11', at: st, cam: [600, 1080], note: 'hallway; door 4B opens on "plan"; notes with legs run out on "bhaag"; hero scared', draw(lt, d, t) {
      const op = eio(seg(lt, pl - 0.1, pl + 0.3));
      K.hallway({ a: '4A', b: '4B', openB: op });
      const run = lt > bh ? lt - bh : 0;
      for (let k = 0; k < 3; k++) note(Math.min(880, 470 + k * 100 + run * 520), GROUND - 130 - (k % 2) * 30, 0.8, 0, 0, lt * 14 + k);
      K.person({ x: 250, y: GROUND, h: 820, mood: run > 0 ? 'scared' : 'worried', look: [1, 0], blink: blink(t), arms: run > 0 ? { L: [100, 10], R: [110, 10] } : undefined });
      K.counterPill('BINA PLAN', 540, 360, lt > pl ? eob(seg(lt, pl, pl + 0.25)) : 0);
    } });
    cue(st, 'whoosh'); cue(st + pl, 'pop'); cue(st + bh, 'slide', { dur: 0.6, gain: 0.4 }); }

  // 12 · send it to the friend who asks for a loan every 20th
  { const st = cut(11), bh = Wd('bhejo', 11) - st, ud = Wd('udhaar', 11) - st;
    add({ id: 'S12', at: st, cam: [540, 1000], zoom: 0.06, note: 'day; hero sends on "bhejo"; friend (cap) holds out palm, UDHAAR? pill on "udhaar"; footer at end', draw(lt, d, t) {
      K.livingRoom({});
      const sent = lt > bh + 0.3;
      K.person({ x: 260, y: GROUND, h: 840, mood: 'happy', look: [0.5, 0.6], blink: blink(t), arms: { L: [-6, 14], R: [60, 60] }, hold: (x, y) => K.phone(x + 12, y - 40, 0.6, sent) });
      const ask = lt > ud;
      K.person({ x: 840, y: GROUND, h: 840, dir: -1, cap: CAP, mood: ask ? 'happy' : 'calm', look: [-1, 0], blink: blink2(t), arms: ask ? { L: [-6, 14], R: [80, 10] } : undefined });
      K.counterPill('20 TAARIKH: UDHAAR?', 540, 620, ask ? eob(seg(lt, ud, ud + 0.25)) : 0);
      footer(eo(seg(lt, ud + 0.6, ud + 1.1)));
    } });
    cue(st, 'whoosh'); cue(st + bh, 'tock'); cue(st + ud, 'pop'); cue(st + ud + 0.6, 'sparkle', { dur: 1 }); }

  return { shots: S, cues: CUES };
}
