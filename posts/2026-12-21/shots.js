// PG KE AD KA ASLI MATLAB : the shot list (Stick Story, @sheltrx).
// One picture per clause. cut(i) = just before line i, Wd('word', i) = when the word is said.
// Hero = plain ink person. Friend = same, with a blue cap.
import { ctx, W, H, clamp, lerp, seg, eo, eio, eob, rnd, rr, circle, ell, line } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
const { P, GROUND, FLOOR } = K;
const CAP = '#4A90E2';

// ── set pieces for this story ──
function txt(s, x, y, font, fill, align = 'center') { ctx.font = font; ctx.fillStyle = fill; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); }
function tick(x, y, s, col = P.green) { ctx.beginPath(); ctx.moveTo(x - 14 * s, y); ctx.lineTo(x - 3 * s, y + 12 * s); ctx.lineTo(x + 16 * s, y - 12 * s); ctx.strokeStyle = col; ctx.lineWidth = 7 * s; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); }

/** the "ad" sticker: white card, red AD badge, the ad's promise in navy. Auto-shrinks to fit. */
function adTag(label, x, y, sc) {
  if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
  ctx.font = '900 58px Inter'; const tw = ctx.measureText(label).width, w = tw + 210, fit = Math.min(1, 980 / w); ctx.scale(fit, fit);
  rr(-w / 2 + 8, -60, w, 128, 30); ctx.fillStyle = 'rgba(0,0,0,0.22)'; ctx.fill();
  rr(-w / 2, -68, w, 128, 30); ctx.fillStyle = P.white; ctx.fill(); ctx.strokeStyle = P.navy; ctx.lineWidth = 6; ctx.stroke();
  rr(-w / 2 + 22, -40, 110, 72, 16); ctx.fillStyle = P.red; ctx.fill(); txt('AD', -w / 2 + 77, -2, '900 46px Inter', P.white);
  txt(label, -w / 2 + 160, -2, '900 58px Inter', P.navy, 'left');
  ctx.restore();
}
/** the glossy PG listing poster */
function poster(x, y, s, n = 5, t = 0) {
  if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-262, -312, 540, 640, 26); ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fill();
  rr(-270, -320, 540, 640, 26); ctx.fillStyle = P.white; ctx.fill(); ctx.strokeStyle = P.ink; ctx.lineWidth = 7; ctx.stroke();
  rr(-270, -320, 540, 120, [26, 26, 0, 0]); ctx.fillStyle = P.gold; ctx.fill();
  txt('PG FOR RENT', 0, -258, '900 54px Inter', P.navy);
  const items = ['FULLY FURNISHED', 'HOMELY FOOD', '24x7 PAANI', 'HIGH SPEED WIFI', 'METRO PAAS'];
  for (let i = 0; i < Math.min(n, 5); i++) { const yy = -140 + i * 92; tick(-200, yy, 1.4); txt(items[i], -160, yy, '800 38px Inter', P.ink, 'left'); }
  for (let k = 0; k < 3; k++) { const a = (t * 2 + k * 0.33) % 1; ctx.globalAlpha = Math.sin(a * Math.PI); star(-230 + k * 230, -360 + (k % 2) * 30, 22); ctx.globalAlpha = 1; }
  ctx.restore();
}
function star(x, y, r) { ctx.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, rr2 = i % 2 ? r * 0.35 : r; ctx.lineTo(x + Math.cos(a) * rr2, y + Math.sin(a) * rr2); } ctx.closePath(); ctx.fillStyle = P.gold; ctx.fill(); }
/** an empty PG room: plain walls, small window, bare floor */
function pgRoom(night) {
  ctx.fillStyle = night ? P.nWall : '#E6DCC8'; ctx.fillRect(-300, -300, W + 600, FLOOR + 300);
  ctx.fillStyle = night ? P.nWallShade : '#D6C9B0'; ctx.fillRect(-300, FLOOR - 60, W + 600, 60);
  ctx.fillStyle = night ? P.nFloor : '#B9A58E'; ctx.fillRect(-300, FLOOR, W + 600, H - FLOOR + 300);
  K.windowPane(110, 560, 220, 260, night);
  // a damp patch, because PG
  ell(900, 640, 90, 60, night ? '#262C3F' : '#D3C6AA'); ell(950, 690, 50, 40, night ? '#262C3F' : '#D3C6AA');
}
function gadda(x, y, s, night) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-230, -50, 460, 60, 18); ctx.fillStyle = night ? '#6A6F8C' : '#E8E1D0'; ctx.fill(); ctx.strokeStyle = P.ink; ctx.lineWidth = 5; ctx.stroke(); for (let i = -2; i <= 2; i++) circle(i * 80, -20, 6, '#B5AC98'); rr(-200, -86, 120, 40, 16); ctx.fillStyle = P.white; ctx.fill(); ctx.restore(); }
function almari(x, y, s) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-110, -560, 220, 560, 10); ctx.fillStyle = '#8E9AA6'; ctx.fill(); ctx.strokeStyle = '#6B7682'; ctx.lineWidth = 6; ctx.stroke(); line([[0, -540], [0, -20]], '#6B7682', 6); rr(-26, -320, 14, 70, 6); ctx.fillStyle = '#5A636E'; ctx.fill(); rr(12, -320, 14, 70, 6); ctx.fill(); ctx.restore(); }
function fan(x, y, s, ang) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); line([[0, -600], [0, 0]], P.ink, 10); ctx.save(); ctx.scale(1, 0.3); for (let k = 0; k < 3; k++) { const a = ang + k * 2.094; ctx.save(); ctx.rotate(a); rr(20, -22, 230, 44, 20); ctx.fillStyle = '#7C8792'; ctx.fill(); ctx.restore(); } ctx.restore(); circle(0, 0, 40, '#5A636E'); ctx.restore(); }
function plate(x, y, r, day, aloo, stamp) {
  circle(x, y + 6, r, 'rgba(0,0,0,0.15)'); circle(x, y, r, P.white); circle(x, y, r * 0.78, '#F4F1EA');
  if (aloo > 0) for (let k = 0; k < 4; k++) { const a = k * 1.7 + 0.4; ell(x + Math.cos(a) * r * 0.32, y + Math.sin(a) * r * 0.32, r * 0.2 * aloo, r * 0.16 * aloo, '#E8B54A', a); }
  txt(day, x, y + r + 38, '900 34px Inter', P.navy);
  if (stamp > 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(-0.25); ctx.scale(eob(stamp), eob(stamp)); rr(-74, -26, 148, 52, 10); ctx.strokeStyle = P.red; ctx.lineWidth = 6; ctx.stroke(); txt('ALOO', 0, 2, '900 34px Inter', P.red); ctx.restore(); }
}
function tap(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-90, -30, 120, 50, 14); ctx.fillStyle = '#AEB8C2'; ctx.fill(); rr(10, -10, 40, 90, 12); ctx.fill(); rr(-60, -70, 50, 44, 10); ctx.fillStyle = '#8994A0'; ctx.fill(); ctx.restore(); }
function bucket(x, y, s, fill) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-130, -220); ctx.lineTo(130, -220); ctx.lineTo(100, 0); ctx.lineTo(-100, 0); ctx.closePath(); ctx.fillStyle = '#3F7FB5'; ctx.fill(); ell(0, -220, 130, 26, '#2E5F8A'); if (fill > 0) ell(0, -220 + 6, 118 * fill, 20 * fill, '#9FD3EC'); ctx.beginPath(); ctx.arc(0, -220, 150, Math.PI * 1.1, Math.PI * 1.9); ctx.strokeStyle = '#2E5F8A'; ctx.lineWidth = 8; ctx.stroke(); ctx.restore(); }
function clock(x, y, r, hr) { circle(x, y, r + 10, P.ink); circle(x, y, r, P.white); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; circle(x + Math.sin(a) * r * 0.82, y - Math.cos(a) * r * 0.82, 6, P.ink); } const ha = hr / 12 * Math.PI * 2; line([[x, y], [x + Math.sin(ha) * r * 0.5, y - Math.cos(ha) * r * 0.5]], P.ink, 12); line([[x, y], [x, y - r * 0.75]], P.ink, 7); circle(x, y, 10, P.red); }
function router(x, y, s, t) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); line([[-80, -40], [-110, -170]], '#E9EEF2', 12); line([[80, -40], [110, -170]], '#E9EEF2', 12); rr(-160, -50, 320, 100, 24); ctx.fillStyle = '#E9EEF2'; ctx.fill(); ctx.strokeStyle = P.ink; ctx.lineWidth = 5; ctx.stroke(); for (let i = 0; i < 4; i++) circle(-90 + i * 60, 0, 10, Math.sin(t * 9 + i * 1.7) > 0 ? P.green : '#2C3F5E'); ctx.restore(); }
function wifiArcs(x, y, s, bars, col = P.navy) { for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(x, y, (30 + i * 32) * s, Math.PI * 1.25, Math.PI * 1.75); ctx.strokeStyle = i < bars ? col : 'rgba(34,48,74,0.25)'; ctx.lineWidth = 14 * s; ctx.lineCap = 'round'; ctx.stroke(); } circle(x, y, 10 * s, col); }
function spinner(x, y, r, t) { for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 + Math.floor(t * 10) * Math.PI / 4; ctx.globalAlpha = 0.2 + 0.8 * (k / 8); circle(x + Math.cos(a) * r, y + Math.sin(a) * r, r * 0.22, P.white); } ctx.globalAlpha = 1; }
function metroSign(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); line([[0, 0], [0, 260]], P.ink, 12); circle(0, 0, 70, P.red); txt('M', 0, 4, '900 80px Inter', P.white); ctx.restore(); }
function building(x, w, h, col) { ctx.fillStyle = col; ctx.fillRect(x, FLOOR - h, w, h); for (let r = 0; r < Math.floor(h / 110); r++) for (let c = 0; c < Math.floor(w / 90); c++) { ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.fillRect(x + 30 + c * 90, FLOOR - h + 40 + r * 110, 44, 56); } }
function sweat(x, y, t) { for (let k = 0; k < 2; k++) { const o = (t * 1.5 + k * 0.5) % 1; ctx.globalAlpha = 1 - o; ell(x + k * 40, y + o * 60, 10, 15, '#7CC4E8'); ctx.globalAlpha = 1; } }
function spoon(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-0.5); line([[0, 0], [0, -110]], '#AEB8C2', 12); ell(0, -140, 26, 36, '#AEB8C2'); ctx.restore(); }
function bigPhone(x, y, s, draw) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-280, -500, 560, 1000, 60); ctx.fillStyle = P.ink; ctx.fill(); rr(-254, -474, 508, 948, 44); ctx.save(); ctx.clip(); draw(); ctx.restore(); ctx.restore(); }
function palace(a) {           // drawn inside the phone screen (origin = phone centre)
  ctx.fillStyle = '#F7C9A9'; ctx.fillRect(-260, -480, 520, 960); ctx.fillStyle = '#FBE3B8'; ctx.fillRect(-260, -100, 520, 600);
  txt('LUXURY PG', 0, -380, '900 56px Inter', P.navy); txt('★★★★★', 0, -310, '900 44px Inter', P.goldDark);
  if (a <= 0) return; ctx.save(); ctx.translate(0, 300); ctx.scale(a, a);
  ctx.fillStyle = '#FFF8EC'; ctx.fillRect(-220, -260, 440, 260); ctx.fillRect(-60, -420, 120, 180);
  for (const [dx, r] of [[-160, 60], [160, 60], [0, 110]]) { const by = dx === 0 ? -420 : -260; ctx.beginPath(); ctx.arc(dx, by, r, Math.PI, 0); ctx.fillStyle = P.gold; ctx.fill(); line([[dx, by - r], [dx, by - r - 40]], P.goldDark, 8); }
  for (let i = 0; i < 5; i++) { rr(-190 + i * 84, -190, 40, 120, [20, 20, 0, 0]); ctx.fillStyle = '#C98A1C'; ctx.fill(); }
  ctx.restore();
}
function footer(a) { if (a <= 0) return; K.counterPill('sheltrx', 540, 300, eob(a) * 1.2); K.counterPill('adulting ka unofficial guide', 540, 410, eob(a) * 0.8); }

export function buildShots() {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const blink = (t) => ((t % 3.1) < 0.12 ? 1 : 0);
  const blink2 = (t) => (((t + 1.4) % 3.4) < 0.12 ? 1 : 0);
  const pop = (lt, w, d = 0.25) => (lt > w ? eob(seg(lt, w, w + d)) : 0);

  // 1 · hero scrolls a glossy PG ad; poster pops on "ad", ASLI MATLAB? on "matlab"
  { const ad = Wd('ad', 0), mt = Wd('matlab', 0);
    add({ id: 'S01', at: 0, cam: [540, 1050], note: 'living room day; hero with phone; PG FOR RENT poster pops on "ad" with ticks; hero looks at camera + ASLI MATLAB? pill on "matlab"', draw(lt, d, t) {
      K.livingRoom({});
      const pv = lt > ad - 0.15 ? eob(seg(lt, ad - 0.15, ad + 0.2)) : 0;
      poster(720, 800, pv * 0.92, clamp((lt - ad) / 0.18 + 1, 0, 5), t);
      const sly = lt > mt;
      K.person({ x: 220, y: GROUND, h: 820, mood: sly ? 'determined' : 'happy', look: sly ? [0, 0.2] : [0.6, 0.6], blink: blink(t), arms: { L: [-8, 12], R: [55, 60] }, hold: (x, y) => K.phone(x + 10, y - 40, 0.55, true) });
      K.counterPill('ASLI MATLAB?', 540, 300, pop(lt, mt));
    } });
    cue(0.15, 'slide', { dur: 0.8, gain: 0.3 }); cue(ad - 0.15, 'pop'); for (let i = 0; i < 5; i++) cue(ad + i * 0.18, 'pop', { gain: 0.25 }); cue(mt, 'tock'); }

  // 2 · fully furnished = one mattress, one almirah, one tired fan
  { const st = cut(1), gd = Wd('gadda', 1) - st, al = Wd('almari', 1) - st, pk = Wd('pankha', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 1080], note: 'bare PG room; AD FULLY FURNISHED tag; gadda slides in on "gadda", almari pops on "almari", slow wobbly fan on "pankha"; hero worried', draw(lt, d, t) {
      pgRoom(false);
      almari(870, FLOOR + 40, pop(lt, al));
      gadda(lerp(-300, 330, eo(seg(lt, gd - 0.1, gd + 0.25))), FLOOR + 170, lt > gd - 0.1 ? 1.05 : 0, false);
      fan(540, 470, pop(lt, pk), t * 1.2 + Math.sin(t * 3) * 0.15);
      K.person({ x: 560, y: GROUND + 40, h: 800, mood: lt > pk ? 'worried' : 'calm', look: lt > pk ? [0, -1] : lt > al ? [1, 0] : [-1, 0.4], blink: blink(t) });
      adTag('FULLY FURNISHED', 540, 220, pop(lt, 0.05, 0.3));
    } });
    cue(st, 'whoosh'); cue(st + 0.05, 'pop'); cue(st + gd - 0.1, 'slide', { dur: 0.35, gain: 0.4 }); cue(st + al, 'tock'); cue(st + pk, 'boing', { gain: 0.35 }); }

  // 3 · homely food = Monday to Sunday aloo
  { const st = cut(2), mo = Wd('monday', 2) - st, su = Wd('sunday', 2) - st, al = Wd('aloo', 2) - st;
    const days = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'], pos = [[180, 600], [400, 600], [620, 600], [840, 600], [290, 900], [510, 900], [730, 900]];
    const step = Math.max(0.12, (su - mo) / 6);
    add({ id: 'S03', at: st, cam: [540, 1000], note: 'wall bg; AD HOMELY FOOD tag; 7 plates pop MON..SUN between "monday" and "sunday", each with aloo; ALOO stamps on "aloo"; bored big head', draw(lt, d, t) {
      ctx.fillStyle = P.wall; ctx.fillRect(-300, -300, W + 600, H + 600);
      rr(60, 470, 960, 600, 40); ctx.fillStyle = '#E2D5BE'; ctx.fill();
      for (let i = 0; i < 7; i++) { const a = lt > mo + i * step - 0.05 ? eob(seg(lt, mo + i * step - 0.05, mo + i * step + 0.2)) : 0; if (a > 0) { ctx.save(); ctx.translate(pos[i][0], pos[i][1]); ctx.scale(a, a); plate(0, 0, 88, days[i], 1, lt > al ? seg(lt, al + i * 0.05, al + i * 0.05 + 0.25) : 0); ctx.restore(); } }
      K.bigHead(540, 1330, 150, { mood: lt > al ? 'sleepy' : 'calm', look: [0, -0.6] });
      adTag('HOMELY FOOD', 540, 220, pop(lt, 0.05, 0.3));
    } });
    cue(st, 'whoosh'); cue(st + 0.05, 'pop'); for (let i = 0; i < 7; i++) cue(st + mo + i * step - 0.05, 'plop', { gain: 0.3 }); cue(st + al, 'thud'); }

  // 4 · 24 ghante paani = 7 to 9 AM only
  { const st = cut(3), sa = Wd('saat', 3) - st, na = Wd('nau', 3) - st, bs = Wd('bas', 3) - st;
    add({ id: 'S04', at: st, cam: [540, 1080], note: 'bathroom tiles; AD 24 GHANTE PAANI tag; tap runs into bucket; clock 7 on "saat", 9 on "nau"; water stops + cross on "bas"; hero with towel worried', draw(lt, d, t) {
      ctx.fillStyle = '#CFE3EA'; ctx.fillRect(-300, -300, W + 600, FLOOR + 300);
      ctx.strokeStyle = '#B5CED8'; ctx.lineWidth = 5; for (let y = 0; y < FLOOR; y += 120) { ctx.beginPath(); ctx.moveTo(-300, y); ctx.lineTo(W + 300, y); ctx.stroke(); } for (let x = 0; x < W; x += 120) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, FLOOR); ctx.stroke(); }
      ctx.fillStyle = '#9FB7BF'; ctx.fillRect(-300, FLOOR, W + 600, H);
      const flowing = lt < bs, hr = lt < sa ? 7 : lerp(7, 9, eio(seg(lt, sa, na)));
      tap(700, 720, 1.4);
      if (flowing) { ctx.fillStyle = '#7CC4E8'; ctx.fillRect(712, 840, 26, FLOOR + 30 - 840); }
      else { const o = seg(lt, bs, bs + 0.6); ell(725, lerp(845, 1000, o), 10, 14, '#7CC4E8'); }
      bucket(725, FLOOR + 200, 1, clamp(lt / 2.5, 0.3, 1));
      clock(880, 430, 95, hr); K.counterPill('7 - 9 AM', 880, 600, pop(lt, na));
      K.person({ x: 260, y: GROUND, h: 820, mood: lt > bs ? 'scared' : 'calm', look: [1, 0], blink: blink(t), arms: { L: [-8, 12], R: [150, 20] }, hold: (x, y) => { rr(x - 20, y - 20, 70, 150, 14); ctx.fillStyle = P.red; ctx.fill(); } });
      K.cross(725, 980, pop(lt, bs));
      adTag('24 GHANTE PAANI', 540, 220, pop(lt, 0.05, 0.3));
    } });
    cue(st, 'whoosh'); cue(st + 0.05, 'pop'); cue(st + sa, 'tock'); cue(st + na, 'tock'); cue(st + bs, 'boing', { gain: 0.4 }); }

  // 5 · high speed wifi = one router, twenty people
  { const st = cut(4), ro = Wd('router', 4) - st, bz = Wd('bees', 4) - st, lg = Wd('log', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 950], note: 'night wall; AD HIGH SPEED WIFI tag; router pops center on "router"; 20 small heads ring in from "bees"; 20 LOG, 1 ROUTER pill on "log"; spinner over router', draw(lt, d, t) {
      ctx.fillStyle = P.nWall; ctx.fillRect(-300, -300, W + 600, H + 600);
      router(540, 900, pop(lt, 0.1, 0.3) * (1.1 + (lt > ro ? 0.25 * Math.sin(seg(lt, ro, ro + 0.3) * Math.PI) : 0)), t);
      if (lt > 0.5) spinner(540, 680, 46, t);
      for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2 - Math.PI / 2, ap = lt > bz + i * 0.03 ? eob(seg(lt, bz + i * 0.03, bz + i * 0.03 + 0.2)) : 0; if (ap > 0) { const hx = 540 + Math.cos(a) * 400, hy = 900 + Math.sin(a) * 330; ctx.save(); ctx.filter = 'drop-shadow(0px 0px 6px rgba(255,226,170,0.9))'; K.bigHead(hx, hy, 42 * ap, { mood: i % 3 ? 'worried' : 'calm', look: [-Math.cos(a), -Math.sin(a)] }); ctx.restore(); } }
      K.counterPill('20 LOG, 1 ROUTER', 540, 1420, pop(lt, lg));
      adTag('HIGH SPEED WIFI', 540, 220, pop(lt, 0.05, 0.3));
    } });
    cue(st, 'whoosh'); cue(st + 0.05, 'pop'); cue(st + ro, 'pop'); for (let i = 0; i < 20; i += 4) cue(st + bz + i * 0.03, 'pop', { gain: 0.2 }); cue(st + lg, 'tock'); }

  // 6 · metro walking distance = one full hour
  { const st = cut(5), gh = Wd('ghanta', 5) - st;
    add({ id: 'S06', at: st, cam: [540, 1080], note: 'street day; buildings scroll; hero walks + sweats; metro sign stays far; minute pill counts up and hits 60 MIN on "ghanta"', draw(lt, d, t) {
      ctx.fillStyle = P.sky; ctx.fillRect(-300, -300, W + 600, FLOOR + 300);
      const off = (lt * 220) % 1680;
      for (let k = 0; k < 6; k++) { const bx = ((k * 280 - off) % 1680 + 1680) % 1680 - 300; building(bx, 230, 380 + (k * 97) % 300, ['#D9826B', '#E8C27A', '#9DB4C8', '#C9A3C8'][k % 4]); }
      ctx.fillStyle = '#8A8F99'; ctx.fillRect(-300, FLOOR, W + 600, H); ctx.fillStyle = '#C9CDD4'; ctx.fillRect(-300, FLOOR, W + 600, 50);
      for (let k = 0; k < 6; k++) { const dx = ((k * 260 - off * 1.5) % 1560 + 1560) % 1560 - 300; ctx.fillStyle = P.white; ctx.fillRect(dx, FLOOR + 260, 120, 18); }
      metroSign(960, 900, 0.55);
      K.person({ x: 420, y: GROUND, h: 820, walk: lt * 9, mood: lt > gh ? 'scared' : 'worried', look: [1, -0.2], blink: blink(t) });
      sweat(470, GROUND - 760, t);
      const mins = Math.round(lerp(0, 60, clamp(lt / Math.max(0.3, gh))));
      K.counterPill(`${mins} MIN`, 540, 520, lt > 0.1 ? (lt > gh ? 1 + 0.25 * Math.sin(seg(lt, gh, gh + 0.3) * Math.PI) : 1) : 0);
      adTag('METRO WALKING DISTANCE', 540, 220, pop(lt, 0.05, 0.3));
    } });
    cue(st, 'whoosh'); cue(st + 0.05, 'pop'); cue(st + 0.2, 'slide', { dur: 1.2, gain: 0.25 }); cue(st + gh, 'thud'); }

  // 7 · trust the visit, not the ad
  { const st = cut(6), nh = Wd('nahi', 6) - st, vi = Wd('visit', 6) - st, bh = Wd('bharosa', 6) - st;
    add({ id: 'S07', at: st, cam: [540, 1080], note: 'hallway day; small poster left gets red cross on "nahi"; hero at door, door opens on "visit"; check + VISIT KARO pill on "bharosa"', draw(lt, d, t) {
      K.hallway({ a: '', b: 'PG', openB: eio(seg(lt, vi - 0.1, vi + 0.3)) });
      ctx.fillStyle = P.wall; ctx.fillRect(60, 700, 420, 700);
      poster(275, 1020, 0.55, 5, t); K.cross(275, 1020, pop(lt, nh) * 1.3);
      K.person({ x: 640, y: GROUND, h: 820, mood: lt > bh ? 'happy' : 'determined', look: [1, -0.2], blink: blink(t) });
      K.check(810, 680, pop(lt, bh)); K.counterPill('VISIT KARO', 540, 300, pop(lt, bh));
    } });
    cue(st, 'whoosh'); cue(st + nh, 'boing', { gain: 0.4 }); cue(st + vi, 'slam', { gain: 0.25 }); cue(st + bh, 'sparkle', { dur: 0.5 }); }

  // 8 · tap, wifi, taste: three checks
  { const st = cut(7), kh = Wd('kholo', 7) - st, ch = Wd('chalao', 7) - st, ck = Wd('chakh', 7) - st;
    const xs = [200, 540, 880], ws = [kh, ch, ck];
    add({ id: 'S08', at: st, cam: [540, 1080], note: 'kitchen day; three gold discs (tap, wifi, spoon) pop with green checks on "kholo", "chalao", "chakh"; hero tastes with spoon on "chakh"', draw(lt, d, t) {
      K.kitchen({});
      for (let i = 0; i < 3; i++) { const a = lt > ws[i] - 0.25 ? eob(seg(lt, ws[i] - 0.25, ws[i])) : 0; if (a <= 0) continue; ctx.save(); ctx.translate(xs[i], 330); ctx.scale(a, a); circle(0, 6, 120, 'rgba(0,0,0,0.2)'); circle(0, 0, 120, P.gold);
        if (i === 0) { tap(10, -30, 0.8); ctx.fillStyle = '#3F7FB5'; ctx.fillRect(14, 40, 18, 50); } else if (i === 1) wifiArcs(0, 50, 1.05, 3); else spoon(0, 60, 0.9);
        ctx.restore(); K.check(xs[i] + 85, 420, lt > ws[i] + 0.15 ? eob(seg(lt, ws[i] + 0.15, ws[i] + 0.4)) * 0.6 : 0); }
      const tasting = lt > ck;
      K.person({ x: 540, y: GROUND, h: 800, mood: tasting ? 'happy' : 'determined', look: [0, -0.6], blink: blink(t), arms: { L: [-8, 12], R: tasting ? [120, 80] : [10, 16] }, hold: tasting ? (x, y) => spoon(x, y, 0.7) : null });
    } });
    cue(st, 'whoosh'); for (let i = 0; i < 3; i++) cue(st + ws[i] - 0.25, 'pop'); cue(st + ck + 0.2, 'sparkle', { dur: 0.4 }); }

  // 9 · in the photo every PG is a palace
  { const st = cut(8), ph = Wd('photo', 8) - st, mh = Wd('mahal', 8) - st;
    add({ id: 'S09', at: st, cam: [540, 920], note: 'navy bg; big phone pops; palace rises in the screen from "photo"; sparkles + MAHAL pill on "mahal"', draw(lt, d, t) {
      ctx.fillStyle = P.navy; ctx.fillRect(-300, -300, W + 600, H + 600);
      bigPhone(540, 860, eob(seg(lt, 0, 0.3)) * 1.15, () => palace(eob(seg(lt, ph, mh))));
      if (lt > mh) for (let k = 0; k < 6; k++) { const a = (t * 1.5 + k / 6) % 1; ctx.globalAlpha = Math.sin(a * Math.PI); star(240 + rnd(k) * 600, 380 + rnd(k + 9) * 900, 30); ctx.globalAlpha = 1; }
      K.counterPill('MAHAL', 540, 210, pop(lt, mh));
    } });
    cue(st, 'whoosh'); cue(st + ph, 'slide', { dur: 0.5, gain: 0.35 }); cue(st + mh, 'sparkle', { dur: 0.8 }); }

  // 10 · but inside: the same single mattress
  { const st = cut(9), gd = Wd('gadda', 9) - st;
    add({ id: 'S10', at: st, cam: [540, 1080], zoom: 0.08, note: 'night bare PG room, bare bulb; hero scared; gadda drops in + WAHI GADDA pill + cinema bars on "gadda"', draw(lt, d, t) {
      pgRoom(true);
      line([[540, -300], [540, 330]], P.ink, 6); circle(540, 360, 34, P.lamp);
      ctx.save(); ctx.globalAlpha = 0.12; ctx.beginPath(); ctx.moveTo(500, 360); ctx.lineTo(580, 360); ctx.lineTo(900, GROUND); ctx.lineTo(180, GROUND); ctx.closePath(); ctx.fillStyle = P.lamp; ctx.fill(); ctx.restore();
      const g = lt > gd - 0.15 ? eob(seg(lt, gd - 0.15, gd + 0.15)) : 0;
      gadda(640, lerp(FLOOR - 200, FLOOR + 170, eo(clamp(g))), g > 0 ? 1.05 : 0, true);
      K.person({ glow: true, x: 220, y: GROUND, h: 820, mood: lt > gd ? 'scared' : 'worried', look: [1, 0.5], blink: lt > gd ? 0 : blink(t) });
      K.counterPill('WAHI GADDA', 540, 560, pop(lt, gd));
      K.cinemaBars(lt > gd ? eo(seg(lt, gd, gd + 0.3)) : 0);
    } });
    cue(st, 'whoosh'); cue(st + gd, 'thud'); }

  // 11 · tag the friend whose PG is exactly this
  { const st = cut(10), tg = Wd('tag', 10) - st, ai = Wd('aisa', 10) - st;
    add({ id: 'S11', at: st, cam: [540, 1000], zoom: 0.06, note: 'day living room; hero tags on "tag" (@ pill), friend (blue cap) laughs, phone lights; footer on "aisa"', draw(lt, d, t) {
      K.livingRoom({});
      const sent = lt > tg + 0.3;
      K.person({ x: 260, y: GROUND, h: 840, mood: 'happy', look: [0.5, 0.6], blink: blink(t), arms: { L: [-6, 14], R: [60, 60] }, hold: (x, y) => K.phone(x + 12, y - 40, 0.6, sent) });
      K.person({ x: 840, y: GROUND, h: 840, dir: -1, cap: CAP, mood: sent ? 'happy' : 'calm', lean: sent ? Math.sin(lt * 14) * 4 : 0, look: [-0.5, 0.6], blink: blink2(t), arms: { L: [-6, 14], R: [60, 60] }, hold: (x, y) => K.phone(x + 12, y - 40, 0.6, sent) });
      K.counterPill('@ PG WALA DOST', 540, 620, pop(lt, tg) * 0.9 * (1 - seg(lt, ai - 0.2, ai)));
      footer(eo(seg(lt, ai, ai + 0.5)));
    } });
    cue(st, 'whoosh'); cue(st + tg, 'pop'); cue(st + ai, 'sparkle', { dur: 1 }); }

  return { shots: S, cues: CUES };
}
