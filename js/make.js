/* يحوّل (الفكرة + رقم) إلى سؤال كامل. نفس الرقم يرجّع نفس السؤال، ورقم جديد يعطي أرقام جديدة.
   خانة العشرة ملايين في الرقم تحدد تركيب السؤال (gens)، والباقي يحدد أرقامه. */
const VS = 1e7, vCount = id => (IDEAS[id].gens || [0]).length;
const rng = sd => { let s = (sd * 2654435761) >>> 0; const f = () => { s = (s + 0x6D2B79F5) >>> 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; return { i: (a, b) => a + Math.floor(f() * (b - a + 1)), p: a => a[Math.floor(f() * a.length)], sh: a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; } }; };
const okOpt = v => typeof v !== 'number' || (Number.isInteger(v) && v > 0);
/* يضبط تمييز العدد: 5 ريالات، 15 ريالًا، 100 ريال، وانسحب عاملان */
const NOUN = {}; for (const k in WORD) for (const f of WORD[k].slice(0, 3)) NOUN[f] = k.replace(/\d/, '');
const nRe = new RegExp('(^|[^\\d.,/])(\\d+) (' + Object.keys(NOUN).sort((a, b) => b.length - a.length).join('|') + ')(?![\\u0600-\\u06FF])', 'g');
const fixN = t => typeof t !== 'string' ? t : t.replace(nRe, (m, p, n, w) => +n < 3 ? m : p + C(+n, NOUN[w])).replace(/(انسحب|انضم إليهم|غادر منهم|غاب منهم) ([\u0600-\u06FF]+)ين(?![\u0600-\u06FF])/g, '$1 $2ان');
function makeQ(id, seed) {
  const d = IDEAS[id], g0 = d.gens ? d.gens[Math.floor(seed / VS) % d.gens.length] : d.gen, r = rng(seed + 1); let last;
  for (let t = 0; t < 80; t++) {
    const g = g0(r, seed); if (!g) continue;
    const u = g.u || '', a = String(g.a), seen = new Set([a]), w = [];
    for (const [v, y] of r.sh(g.w)) { const s = String(v); if (!okOpt(v) || /NaN|Infinity|undefined/.test(s) || seen.has(s) || (seed >= VS && /^\d+$/.test(a) && /\.\d{3}/.test(s))) continue; seen.add(s); w.push({ t: fixN(s + u), y: fixN(y) }); }
    last = { id, seed, q: fixN(g.q), fig: g.fig, cmp: g.cmp, pas: g.pas, s: g.s.map(fixN), n: w.length };
    if (w.length < 3) continue;
    const right = { t: fixN(a + u), ok: 1 }; let o = [right, ...w.slice(0, 3)];
    o = g.fixed ? g.fixed.map(x => x === a ? right : w.find(y => y.t === x)) : r.sh(o);
    return Object.assign(last, { o, k: o.indexOf(right) });
  }
  throw new Error('لا يمكن توليد ' + id + ' ' + seed);
}
