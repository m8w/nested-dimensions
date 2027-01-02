/* Many-dimensional beings: the living world, without any page around it.
   Six-dimensional bodies with five possible forms, three kinds of time, memory,
   famines that come with an omen, and work that each being becomes good at by doing it.
   The same file runs the "Many-dimensional beings" page and the Beings picture in Nested Dimensions.
   The forms and the changes between them follow the five resolutions in Aspinwall, Greene and Morrison,
   arXiv:hep-th/9301043. An artwork: the beings follow simple rules and nothing here shows that they feel. */
const R = Math.random, TAU = Math.PI * 2, G = () => (R() + R() + R() - 1.5) * 0.8;
const cl = (x, a, b) => (x < a ? a : x > b ? b : x);

export const FORMS = ['Hub', 'Ember', 'Tide', 'Fern', 'Orchid'];
export const LIGHT = { bg: '#ffc91f', ink: '#24100a', food: '#fff0a8', now: '#fff3c4', forms: ['#24100a', '#c8102e', '#1238b8', '#04704a', '#a3128c'] };
export const DARK = { bg: '#000000', ink: '#ffffff', food: '#5a4300', now: '#4a3800', forms: ['#ffe3b0', '#ff5b4d', '#6f9bff', '#4fdc9a', '#ff78dc'] };
// how a being lives in time: 0 its own clock (Rovelli), 1 the real present (Smolin), 2 no flow (Barbour)
export const TIMES = ['Own clock', 'Real present', 'No flow'];
// the work a being can do; it gets better at what it does and worse at the rest, so each one specializes in its own life
export const WORK = ['Gatherer', 'Watcher', 'Storer', 'Carer'];
export const workOf = (b) => { let k = 0; for (let i = 1; i < 4; i++) if (b.sk[i] > b.sk[k]) k = i; return b.sk[k] > 0.45 ? k : -1; };
// modes of the world: 0 and 1 give everyone that one kind of time, 2 stops and lays out every moment, 3 mixes all three
export const TOGETHER = 3;

// the form reached when loop k (0-3) closes, from the walls the paper's five cones share
export const EDGE = [[1, 2, 3, -1], [0, -1, -1, -1], [-1, 0, -1, -1], [-1, -1, 0, 4], [-1, -1, -1, 3]];
// each loop: two of the six axes, and how many times it winds
const LOOP = [
  [[0, 1, 1], [2, 3, 2], [4, 5, 3], [0, 3, 5]], [[1, 4, 4], [2, 3, 2], [4, 5, 3], [0, 3, 5]], [[0, 1, 1], [0, 5, 6], [4, 5, 3], [0, 3, 5]],
  [[0, 1, 1], [2, 3, 2], [1, 2, 7], [0, 3, 5]], [[0, 1, 1], [2, 3, 2], [1, 2, 7], [3, 4, 4]]];
// each loop's tone, as a ratio of the being's own pitch
export const RATIO = [[1, 1.5, 2.25, 3.02], [1.189, 1.5, 2.25, 3.02], [1, 1.682, 2.25, 3.02], [1, 1.5, 2.52, 3.02], [1, 1.5, 2.52, 3.364]];
const SAME = 1.1, OTHER = 0.1;
const SIX = [0, 1, 2, 3, 4, 5], FIVE = [0, 1, 2, 3, 4];
const freshLaw = () => FIVE.map((f) => FIVE.map((k) => (f === k ? 1 : 0.22)));
const d2 = (a, b) => { let d = 0; for (let i = 0; i < 6; i++) d += (a[i] - b[i]) ** 2; return d; };

export function createBeings({ max = 130, mode = TOGETHER } = {}) {
  const S = {
    b: [], t: 0, mode, dims: 6, food: 1, tear: false, flops: 0, torn: 0, starved: 0, born: 0, pulse: 0,
    famine: true, learn: true, fam: { phase: 0, left: 35, real: true }, fed: 1, omen: 0, famines: 0, last: null,
    law: freshLaw(), nows: [], id: 0, tick: 0, nt: 0,
    src: FIVE.map((i) => ({ p: SIX.map(G), v: SIX.map(() => G() * 0.1), ph: i * TAU / 5, sup: 1, g: [0, 0, 0] })),
  };
  const nature = (b) => (S.mode === TOGETHER ? b.tm : S.mode === 1 ? 1 : 0);

  function being(o) {
    let b;
    if (o) {
      b = { ...o, p: o.p.map((x) => x + G() * 0.08), v: o.v.map((x) => -x), sen: o.sen.slice(), tg: o.tg.map((x) => cl(x + G() * 0.12, 0.35, 1.3)),
        sz: o.sz.slice(), ph: o.ph.slice(), rec: o.rec.map((r) => ({ ...r })), bel: o.bel.slice(), tr: o.tr.slice(), th: o.th.map((x) => cl(x + G() * 0.35, 0.4, 1.7)), fear: o.fear * 0.9 };
      if (R() < 0.15) { const k = R() * 6 | 0; b.sen[k] = !b.sen[k]; }
      if (R() < 0.05) b.tm = R() * 3 | 0;
      b.nerve = cl(b.nerve + G() * 0.08, 0.15, 0.9);
      b.pitch = cl(b.pitch + G() * 0.25, 0, 3);
      b.look = cl(b.look + G() * 3, 0, 25);
    } else {
      b = { p: SIX.map(G), v: SIX.map(() => 0), f: R() * 5 | 0, tm: S.id % 3, sen: SIX.map(() => R() < 0.6), tg: [0, 0, 0, 0].map(() => 0.6 + R() * 0.5),
        nerve: 0.4 + R() * 0.3, pitch: R() * 3, e: 0.9, look: R() * 12, rec: [], bel: FIVE.map(() => 0.6), tr: FIVE.map(() => 0), th: [0, 0, 0, 0].map(() => 0.6 + R() * 0.8), fear: 0.1, lag: 8 };
      b.sz = b.tg.slice(); b.ph = [0, 0, 0, 0].map(() => R() * TAU);
    }
    return Object.assign(b, { id: ++S.id, age: 0, ch: o ? o.ch : 0, k: R() * 4 | 0, rest: 3, rate: 1, near: 0, links: [], push: null, stay: R() * 4, vis: 1, err: 0.3, pend: null, eat: 0, g: [0, 0, 0, 0, 0], best: 0,
      sk: [0.25, 0.25, 0.25, 0.25], job: 0, st: 0, seen: -1, prep: false, was: false, call: 0, gift: null, caught: false, owe: null, thanks: 0 });
  }
  function seed(n = 36) { while (n--) S.b.push(being()); }
  // mixed together, beings compete hardest with those who share their kind of time, which leaves room for the others
  const load = (s, tm) => (S.mode === TOGETHER ? s.g[tm] * SAME + (s.g[0] + s.g[1] + s.g[2] - s.g[tm]) * OTHER : s.g[tm]);
  const supplyAt = (s, t) => S.food * S.fed * (0.55 + 0.45 * Math.sin(t * 0.11 + s.ph)) * 1.15;
  // what a being thinks food k will give, as far ahead as it looks
  const expects = (b, k) => cl(b.bel[k] + b.tr[k] * b.look, 0, 1.6);

  function foods(dt) {
    for (const s of S.src) {
      s.g = [0, 0, 0]; s.sup = supplyAt(s, S.t);
      const rr = Math.hypot(...s.p) || 1;
      for (let i = 0; i < 6; i++) s.v[i] += s.p[i] / rr * (1.05 - rr) * 0.25 * dt;
      for (const o of S.src) if (o !== s) { const d = 0.15 + d2(s.p, o.p); for (let i = 0; i < 6; i++) s.v[i] += (s.p[i] - o.p[i]) / d * 0.05 * dt; }
      for (let i = 0; i < 6; i++) { s.v[i] = (s.v[i] + G() * 0.3 * dt) * (1 - 0.1 * dt); s.p[i] += s.v[i] * dt; if (i >= S.dims) s.p[i] *= 1 - dt; }
    }
  }
  /* Calm, then an omen, then a famine. One omen in five is false. Nobody is born knowing what an omen means. */
  function weather(dt) {
    const F = S.fam;
    if (!S.famine) { F.phase = 0; F.left = 30; }
    else if ((F.left -= dt) <= 0) {
      if (F.phase === 0) { F.phase = 1; F.left = 12; F.real = R() > 0.2; }
      else if (F.phase === 1 && F.real) {
        F.phase = 2; F.left = 15; S.famines++;
        S.last = { ready: 0, unready: 0, readyLived: 0, unreadyLived: 0 };
        for (const b of S.b) {
          b.caught = true; b.was = b.st > 0.15; S.last[b.was ? 'ready' : 'unready']++;
          if (b.seen >= 0 && S.learn) { b.fear += (1 - b.fear) * 0.4; b.lag += (b.seen - b.lag) * 0.4; }
        }
      } else {
        if (F.phase === 2) { for (const b of S.b) if (b.caught) { S.last[b.was ? 'readyLived' : 'unreadyLived']++; b.caught = false; } }
        else for (const b of S.b) if (b.seen >= 0) b.fear *= 0.85;      // a false omen: trust it a little less
        for (const b of S.b) b.seen = -1;
        F.phase = 0; F.left = 35 + R() * 30;
      }
    }
    S.fed += ((F.phase === 2 ? 0.18 : 1) - S.fed) * Math.min(1, dt * 0.8);
    S.omen += ((F.phase === 1 ? 1 : 0) - S.omen) * Math.min(1, dt * 1.5);
  }
  function choose(b) {
    // every job calls with its own need; what a being is used to doing, it hears louder
    let w = 0, needy = null;
    for (const o of b.links) { if (o.job === 1) w++; if (!o.dead && o.e < 0.65 && (!needy || o.e < needy.e)) needy = o; }
    const need = [cl(1.3 - b.e, 0.2, 0.9), 0.55 / (1 + 1.5 * w), b.prep ? 1.3 : 0.6 * cl(1 - b.st / 0.7, 0, 1), needy && b.e + b.st > 0.75 ? 2 : 0.25 * cl(b.e + b.st - 0.7, 0, 1)];
    let k = 0, top = -1; for (let i = 0; i < 4; i++) { const q = need[i] * b.th[i] * (0.3 + 2 * b.sk[i]); if (q > top) { top = q; k = i; } }
    b.job = k; b.gift = k === 3 ? needy : null;
  }
  function work(b, eat, tm, d, dt) {
    const k = b.job, sk = b.sk;
    for (let i = 0; i < 4; i++) sk[i] += ((i === k ? 1 : 0) - sk[i]) * Math.min(1, 0.03 * d);
    b.call = Math.max(0, b.call - dt * 0.7);
    if (S.fam.phase === 1 && b.seen < 0) {
      // watchers notice; the rest mostly hear of it from someone near
      let p = k === 1 ? 0.15 + sk[1] * 0.9 : 0.015;
      for (const o of b.links) if (o.seen >= 0) p += (o.job === 1 ? 0.5 : 0.12) * (tm === 1 && nature(o) === 1 ? 2 : 1);   // those who share one present hear each other best
      if (R() < p * dt) { b.seen = 0; b.call = 1; }
    } else if (b.seen >= 0) b.seen += d;
    // it prepares when the famine it expects comes inside the distance it looks ahead; the timeless have no ahead, so they act at once
    b.prep = S.fam.phase === 1 && b.seen >= 0 && b.fear > 0.3 && (tm === 2 || b.lag - b.seen < b.look);
    if (b.prep) b.st = Math.min(1.2, b.st + eat * (k === 2 ? 1 + 2.2 * sk[2] : 0.7) * d);
    else if (k === 2) b.st = Math.min(0.7, b.st + eat * (0.15 + 0.7 * sk[2]) * d);   // a storer puts a little by in good times too
    if (b.e < 0.5 && b.st > 0) { const x = Math.min(b.st, 0.09 * d); b.st -= x; b.e += x; }
    b.st *= 1 - 0.006 * d;
    // whoever was fed in need shares its meals with the one who fed it, for a while
    if (b.thanks > 0) { b.thanks -= dt; if (b.owe.dead) b.thanks = 0; else { const x = eat * 0.22 * d; b.e -= x; b.owe.e += x; } }
    const o = b.gift;
    if (o && !o.dead && b.e + b.st > 0.65) {
      const x = 0.05 * dt * (0.5 + sk[3]); if (b.st > x) b.st -= x; else b.e -= x;
      o.e += x * (0.6 + 0.4 * sk[3]); o.owe = b; o.thanks = 30;
    } else b.gift = null;
  }
  function remember(b, d) {
    // sensing a food close by corrects the belief about it; the change becomes a trend, and a trend becomes a forecast
    for (let k = 0; k < 5; k++) {
      const s = S.src[k]; let q = 0;
      for (let i = 0; i < 6; i++) if (b.sen[i]) q += (b.p[i] - s.p[i]) ** 2;
      const w = Math.exp(-q / 1.1), was = b.bel[k];
      b.bel[k] += (s.sup - was) * w * Math.min(1, d * 0.9) + (0.6 - was) * (1 - w) * d * 0.015;
      b.tr[k] += ((b.bel[k] - was) / Math.max(d, 1e-4) - b.tr[k]) * Math.min(1, d * 0.4);
    }
    if (b.pend) { b.pend.due -= d; if (b.pend.due <= 0) { b.err += (Math.abs(S.src[b.pend.k].sup - b.pend.v) - b.err) * 0.25; b.pend = null; } }
    else b.pend = { k: b.best, v: expects(b, b.best), due: Math.max(1, b.look) };
  }
  function keep(b) {
    b.rec.push({ p: b.p.slice(), f: b.f, v: b.eat });
    if (b.rec.length > 6) { let w = 0; b.rec.forEach((r, i) => { if (r.v < b.rec[w].v) w = i; }); b.rec.splice(w, 1); }
  }
  function timeless(b, dt) {
    // no motion: it is in one of its remembered Nows, then in another
    b.stay -= dt;
    b.vis = cl(b.stay < 0.5 ? b.stay * 2 : b.vis + dt * 2, 0, 1);
    if (b.stay > 0) return;
    keep(b); b.stay = 2.5 + R() * 2.5; b.vis = 0;
    let to = null, best = -1;
    for (const r of b.rec) { const q = r.v * (0.6 + R() * 0.8); if (q > best) { best = q; to = r.p; } }
    if (best < 0.045 || R() < 0.2) {
      // a Now it has no record of: part of the way to a food it can sense
      const s = S.src[R() < 0.65 ? b.f : R() * 5 | 0]; to = b.p.map((x, i) => (b.sen[i] ? x + (s.p[i] - x) * (0.5 + R() * 0.5) : x + G() * 0.2));
    }
    b.p = to.map((x) => x + G() * 0.1); b.v.fill(0);
  }

  function step(dt) {
    if (!(dt > 0)) return;
    S.t += dt; S.tick++; S.pulse *= Math.exp(-dt * 1.5);
    const B = S.b, nb = S.tick % 6 === 0;
    weather(dt); foods(dt);
    for (const b of B) { const tm = nature(b); for (let k = 0; k < 5; k++) S.src[k].g[tm] += b.g[k] = Math.exp(-d2(b.p, S.src[k].p) / 0.8) * S.law[b.f][k]; }
    if (nb) for (const b of B) {
      b.near = 0; b.push = [0, 0, 0, 0, 0, 0]; b.links = [];
      for (const o of B) if (o !== b) {
        const d = d2(b.p, o.p);
        if (d < 0.25) { b.near++; if (b.links.length < 3) b.links.push(o); }
        if (d < 0.3) for (let i = 0; i < 6; i++) b.push[i] += (b.p[i] - o.p[i]) * (0.3 - d) * 3;
      }
      choose(b);
    }
    const a = [0, 0, 0, 0, 0, 0];
    for (const b of B) {
      const tm = nature(b); let eat = 0, bk = 0;
      for (let k = 0; k < 5; k++) { eat += S.src[k].sup * b.g[k] / (load(S.src[k], tm) + 1.5); if (b.g[k] > b.g[bk]) bk = k; }
      eat *= [0.8 + 0.5 * b.sk[0], 0.8, 0.95, 0.9][b.job];   // practised gatherers get more from the same food
      b.eat = eat; b.best = bk;
      b.rate += ((tm === 0 ? cl(0.3 + eat * 8 + b.near * 0.07, 0.3, 2.2) : 1) - b.rate) * 0.1;
      const d = dt * b.rate; let sn = 0; for (const x of b.sen) sn += x;
      if (tm !== 2) { b.age += d; b.vis = 1; }
      b.rest -= d;
      b.e += (eat - [0.034, 0.029, 0.0185][tm] -   // keeping still costs least; an own clock pays less by slowing down
         0.0045 * sn - b.look * 0.00015 - b.age * 0.00012) * d;
      if (tm === 1 && S.mode !== 0) S.law[b.f][bk] += eat * dt * 0.01;
      remember(b, d); work(b, eat, tm, d, dt);
      if (tm === 2) timeless(b, dt);
      else {
        a.fill(0);
        for (let k = 0; k < 5; k++) {
          const s = S.src[k]; let q = 0;
          for (let i = 0; i < 6; i++) if (b.sen[i]) q += (b.p[i] - s.p[i]) ** 2;
          const w = S.law[b.f][k] * (0.15 + expects(b, k) * 1.2) * Math.exp(-q / 1.8);
          for (let i = 0; i < 6; i++) if (b.sen[i]) a[i] += (s.p[i] - b.p[i]) * w;
        }
        let r = 0; for (const x of b.p) r += x * x;
        const out = r > 1.7 ? 0.5 : 0;
        for (let i = 0; i < 6; i++) {
          b.v[i] += (a[i] * 0.35 + (b.push ? b.push[i] : 0) + G() * 0.35 - b.p[i] * out) * d;
          b.v[i] *= 1 - 0.9 * d; b.p[i] += b.v[i] * d;
        }
      }
      for (let i = S.dims; i < 6; i++) b.p[i] *= 1 - 0.8 * dt;
      const hungry = b.e < b.nerve && b.rest < 0;
      for (let k = 0; k < 4; k++) {
        if (tm !== 2) b.ph[k] = (b.ph[k] + d * (0.25 + 0.13 * k) * (k % 2 ? -1 : 1)) % TAU;
        if (!(hungry && k === b.k)) b.sz[k] += (b.tg[k] - b.sz[k]) * Math.min(1, 0.35 * d);
      }
      if (hungry && (b.sz[b.k] -= 0.13 * d) <= 0) {
        b.sz[b.k] = 0;
        const to = EDGE[b.f][b.k];
        if (S.tear) { b.dead = 1; S.torn++; } else if (to >= 0) { b.f = to; b.ch++; S.flops++; S.pulse = Math.min(1, S.pulse + 0.35); b.rest = 9; } else b.rest = 1;
        b.k = R() * 4 | 0;
      }
      if (b.e <= 0 && !b.dead) { b.dead = 1; S.starved++; }
    }
    if (S.mode === 1 || S.mode === TOGETHER) for (const r of S.law) { const m = r.reduce((x, y) => x + y, 0) / 1.88; for (let k = 0; k < 5; k++) r[k] = cl(r[k] / m + G() * 0.004 * dt, 0.04, 1.5); }
    const kids = [];
    for (const b of B) if (b.e > 1.5 && !b.prep && B.length + kids.length < max) { b.e *= 0.48; kids.push(being(b)); S.born++; }
    S.b = B.filter((b) => !b.dead).concat(kids);
    S.nt += dt; if (S.nt > 2.5 && S.b.length) { S.nt = 0; snap(); }
  }
  const shares = () => { const n = [0, 0, 0, 0, 0]; for (const b of S.b) n[b.f]++; return n; };
  const times = () => { const n = [0, 0, 0]; for (const b of S.b) n[nature(b)]++; return n; };
  function snap() {
    const n = shares(), N = S.b.length; let x = 0, y = 0;
    n.forEach((c, i) => { x += c / N * Math.cos(i * TAU / 5 - 1.57); y += c / N * Math.sin(i * TAU / 5 - 1.57); });
    S.nows.push({ x, y, N, rec: S.b.reduce((a, b) => a + b.ch, 0), d: S.b.map((b) => [b.p[0] + b.p[3] * 0.3, b.p[1] + b.p[4] * 0.3, b.f]),
      v: S.b.slice().sort((a, b) => b.e - a.e).slice(0, 7).map((b) => ({ f: b.f, sz: b.sz.slice(), pitch: b.pitch, p: b.p.slice(), id: 'n' + b.id })) });
    if (S.nows.length > 150) S.nows.splice(R() * 150 | 0, 1);
  }
  function setMode(m) { S.mode = m; if (m === 0) S.law = freshLaw(); }

  /* ---- the view: rows of an orthonormal 6x6 matrix; rows 0 and 1 are the screen, 3 to 5 are hidden */
  const M = SIX.map((i) => SIX.map((j) => +(i === j)));
  function rot(i, j, a) { const c = Math.cos(a), s = Math.sin(a), A = M[i], B = M[j]; for (let k = 0; k < 6; k++) { const x = A[k], y = B[k]; A[k] = c * x - s * y; B[k] = s * x + c * y; } }
  function turn(d) { rot(0, 3, d * 0.22); rot(1, 4, d * 0.17); rot(2, 5, d * 0.13); rot(0, 1, d * 0.03); }
  rot(0, 3, 0.7); rot(1, 4, 0.9); rot(0, 5, 0.5);
  const dot = (r, p) => r[0] * p[0] + r[1] * p[1] + r[2] * p[2] + r[3] * p[3] + r[4] * p[4] + r[5] * p[5];

  function draw(g, W, H, { pal = LIGHT, sel = null, now = null, nows = S.mode === 2, fine = 1 } = {}) {
    const C = pal.forms, disc = (x, y, r) => { g.beginPath(); g.arc(x, y, r, 0, TAU); };
    g.globalAlpha = 1; g.fillStyle = pal.bg; g.fillRect(0, 0, W, H);
    if (nows) { drawNows(g, W, H, pal, now, disc, fine); return; }
    const base = Math.min(W, H) * 0.072 + 6, lw = Math.max(1, base / 34) * fine;
    const at = (p) => [W / 2 + dot(M[0], p) * W * 0.43, H / 2 + dot(M[1], p) * H * 0.43];
    const hid = (p) => Math.hypot(dot(M[3], p), dot(M[4], p), dot(M[5], p));
    S.src.forEach((s, k) => {
      const [x, y] = at(s.p);
      g.fillStyle = pal.food; g.globalAlpha = cl(0.75 - hid(s.p) * 0.45, 0.12, 0.75); disc(x, y, base * (1 + s.sup * 1.6)); g.fill();
      g.strokeStyle = C[k]; g.lineWidth = lw * 1.4; g.setLineDash([3, 6]); g.stroke(); g.setLineDash([]);
    });
    const body = (b, x, y, s, al) => {
      const q = LOOP[b.f].map(([i, j, f], k) => { const z = b.sz[k] * s * [1, 0.62, 0.42, 0.3][k]; return [M[0][i] * z, M[1][i] * z, M[0][j] * z, M[1][j] * z, f, b.ph[k]]; });
      g.beginPath();
      for (let t = 0; t < 84; t++) {
        let X = x, Y = y; const th = t / 84 * TAU;
        for (const o of q) { const c = Math.cos(o[4] * th + o[5]), d = Math.sin(o[4] * th + o[5]); X += c * o[0] + d * o[2]; Y += c * o[1] + d * o[3]; }
        if (t) g.lineTo(X, Y); else g.moveTo(X, Y);
      }
      g.closePath(); g.globalAlpha = al * 0.3; g.fill('evenodd'); g.globalAlpha = al; g.stroke();
    };
    if (S.omen > 0.02) {   // the omen: rings closing in from the edge
      g.strokeStyle = pal.ink; g.lineWidth = lw * 2;
      for (let k = 0; k < 3; k++) { const u = (S.t * 0.25 + k / 3) % 1; g.globalAlpha = S.omen * 0.45 * u; g.beginPath(); g.ellipse(W / 2, H / 2, W * (0.72 - u * 0.24), H * (0.72 - u * 0.24), 0, 0, TAU); g.stroke(); }
    }
    for (const b of S.b) { [b.sx, b.sy] = at(b.p); b.h = hid(b.p); }
    for (const b of S.b) {
      const al = cl(1.05 - b.h * 0.75, 0.13, 0.95), s = base * (0.55 + 0.5 * cl(b.e, 0, 1.5)), tm = nature(b);
      g.fillStyle = g.strokeStyle = C[b.f]; g.lineWidth = lw;
      if (S.mode === TOGETHER || b === sel) {
        g.globalAlpha = al * 0.55;
        if (tm === 0) { g.beginPath(); for (const o of b.links) if (!o.dead) { g.moveTo(b.sx, b.sy); g.lineTo(o.sx, o.sy); } g.stroke(); }            // its time is its ties to others
        else if (tm === 1) { const [fx, fy] = at(b.p.map((x, i) => x + b.v[i] * 2.5)); g.lineWidth = lw * 2.6; g.beginPath(); g.moveTo(b.sx, b.sy); g.lineTo(fx, fy); g.stroke(); disc(fx, fy, lw * 2.6); g.fill(); g.lineWidth = lw; }   // the present, pushing forward
        else for (const r of b.rec.slice(-4)) { const [x, y] = at(r.p); g.globalAlpha = al * 0.5; disc(x, y, s * 0.28); g.stroke(); }          // its other Nows, all still there
      }
      body(b, b.sx, b.sy, s, al * (tm === 2 ? 0.15 + 0.85 * b.vis : 1));
      if (b.st > 0.05) { g.globalAlpha = al; disc(b.sx, b.sy, s * 0.42 * Math.sqrt(b.st)); g.fill(); }                                  // what it has stored
      if (b.call > 0) { g.globalAlpha = al * b.call; g.lineWidth = lw * 1.6; disc(b.sx, b.sy, base * (0.6 + 2 * (1 - b.call))); g.stroke(); }   // a warning call
      if (b.gift && !b.gift.dead) { g.globalAlpha = al; g.lineWidth = lw * 2; g.setLineDash([lw * 3, lw * 3]); g.beginPath(); g.moveTo(b.sx, b.sy); g.lineTo(b.gift.sx, b.gift.sy); g.stroke(); g.setLineDash([]); }
      if (b === sel) { g.globalAlpha = 1; g.lineWidth = lw * 2.4; g.strokeStyle = pal.ink; disc(b.sx, b.sy, base * 1.7); g.stroke(); }
    }
    g.globalAlpha = 1;
  }
  function drawNows(g, W, H, pal, now, disc, fine) {
    const C = pal.forms, r = Math.min(W, H) * 0.06; let X = [9, -9], Y = [9, -9];
    for (const n of S.nows) { X = [Math.min(X[0], n.x), Math.max(X[1], n.x)]; Y = [Math.min(Y[0], n.y), Math.max(Y[1], n.y)]; }
    for (const n of S.nows) {
      n.sx = r * 1.6 + (n.x - X[0]) / (X[1] - X[0] || 1) * (W - r * 3.2); n.sy = r * 1.6 + (n.y - Y[0]) / (Y[1] - Y[0] || 1) * (H - r * 3.2);
      if (n === now) continue;
      g.globalAlpha = pal === DARK ? 0.35 : 0.16; g.fillStyle = pal.now; disc(n.sx, n.sy, r * 1.25); g.fill(); g.globalAlpha = 0.7;
      for (const [a, b, f] of n.d) { g.fillStyle = C[f]; g.fillRect(n.sx + a * r * 0.7 - 1, n.sy + b * r * 0.7 - 1, 2.4 * fine, 2.4 * fine); }
    }
    if (now) {
      const q = Math.min(W, H) * 0.27, x = cl(now.sx, q, W - q), y = cl(now.sy, q, H - q);
      g.globalAlpha = 0.96; g.fillStyle = pal.now; disc(x, y, q); g.fill(); g.globalAlpha = 0.85;
      for (const [a, b, f] of now.d) { g.fillStyle = C[f]; disc(x + a * q * 0.6, y + b * q * 0.6, q * 0.03 + 1); g.fill(); }
    }
    g.globalAlpha = 1;
  }
  const works = () => { const n = [0, 0, 0, 0, 0]; for (const b of S.b) { const k = workOf(b); n[k < 0 ? 4 : k]++; } return n; };
  return { S, M, works, step, seed, setMode, shares, times, nature, expects, rot, turn, draw };
}
