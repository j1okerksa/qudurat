/* يحوّل (الفكرة + رقم) إلى سؤال كامل. نفس الرقم يرجّع نفس السؤال، ورقم جديد يعطي أرقام جديدة. */
const rng = sd => { let s = (sd * 2654435761) >>> 0; const f = () => { s = (s + 0x6D2B79F5) >>> 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; return { i: (a, b) => a + Math.floor(f() * (b - a + 1)), p: a => a[Math.floor(f() * a.length)], sh: a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; } }; };
const okOpt = v => typeof v !== 'number' || (Number.isInteger(v) && v > 0);
function makeQ(id, seed) {
  const d = IDEAS[id], r = rng(seed + 1); let last;
  for (let t = 0; t < 80; t++) {
    const g = d.gen(r, seed); if (!g) continue;
    const u = g.u || '', a = String(g.a), seen = new Set([a]), w = [];
    for (const [v, y] of r.sh(g.w)) { const s = String(v); if (!okOpt(v) || /NaN|Infinity|undefined/.test(s) || seen.has(s)) continue; seen.add(s); w.push({ t: s + u, y }); }
    last = { id, seed, q: g.q, fig: g.fig, cmp: g.cmp, pas: g.pas, s: g.s, n: w.length };
    if (w.length < 3) continue;
    const right = { t: a + u, ok: 1 }; let o = [right, ...w.slice(0, 3)];
    o = g.fixed ? g.fixed.map(x => x === a ? right : w.find(y => y.t === x)) : r.sh(o);
    return Object.assign(last, { o, k: o.indexOf(right) });
  }
  throw new Error('لا يمكن توليد ' + id);
}
