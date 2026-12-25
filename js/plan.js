/* المواضيع والخطة المتكيفة */
const MOD = {
  q1: ['أساس الحساب', 'ops neg common rev bus'], q2: ['الحساب الذهني ومسائل العد', 'est n99 place posts cuts week'], q3: ['الكسور', 'addf divf fof spend tank'],
  q4: ['الأعداد العشرية ومقارنة الكسور', 'cmpf dmul d2f tele cfr'], q5: ['القواسم والمضاعفات', 'div9 lcm gcdq cons remq'], q6: ['النسبة والتناسب', 'dir split rdiff rcomb shadow'],
  q7: ['التناسب العكسي', 'inv leave taps food'], q8: ['النسبة المئوية', 'pof pwhole remcap pwhat peq'], q9: ['الخصم والربح', 'disc orig succ updown back gain'],
  q10: ['القوى', 'pmul psum last expeq half pdiff'], q11: ['الجذور', 'rsimp rbet rmul radd rdec'], q12: ['الأنماط', 'sdiff sgeo snth stwo match'],
  q13: ['المتوسط والوسيط', 'avgm avgadd avgc med wavg'], q14: ['الاحتمال والعد', 'prob hand outfit both'], q15: ['السرعة والمسافة', 'spd rtrip train meet unit'], q16: ['مسائل الأعمار', 'ages birth ages2'],
  q17: ['المعادلات', 'lin lin2 sumd expr wordeq', 'al'], q18: ['المتباينات والمتطابقات', 'ineq dsq sq2 recip fact', 'al'], q19: ['الزوايا', 'angr iso line clock ext para', 'ge'],
  q20: ['فيثاغورس والتشابه', 'pyth ladder sim walk diag', 'ge'], q21: ['المساحات', 'rect triin circ shade scal tile', 'ge'], q22: ['الحجوم والمضلعات', 'box cube poly reg dist surf', 'ge'],
  q23: ['الرسوم البيانية', 'bdiff bpct pieang piepct linec', 'da'], q24: ['أسئلة المقارنة', 'cvar cpow cpct cdis croot cneg csq'],
  v1: ['استيعاب: الفكرة والتفاصيل', 'r_main r_detail', 'r', [0, 1]], v2: ['تناظر: المعنى والضد والتدرج', 'a_syn a_ant a_grade a_rev', 'a'], v3: ['تناظر: الجزء والفرد والنوع', 'a_part a_mem a_type', 'a'],
  v4: ['إكمال الجمل: الاستدراك والسبب', 'c_but c_cause', 'c'], v5: ['تناظر: المهن والأدوات', 'a_tool a_craft a_place a_make', 'a'], v6: ['الخطأ السياقي: عكس المعنى', 'e_flip', 'e'],
  v7: ['تناظر: السبب والمادة والمراحل', 'a_cause a_mat a_seq a_need', 'a'], v8: ['إكمال الجمل: النتيجة والشرط', 'c_res c_cond', 'c'], v9: ['استيعاب: معنى الكلمة والاستنتاج', 'r_vocab r_infer', 'r', [2, 3]],
  v10: ['الخطأ السياقي: الكلمة والحكمة', 'e_fit e_wis', 'e'], v11: ['تناظر: الحيوانات والصفات والأوعية', 'a_sound a_young a_home a_attr a_cont', 'a'], v12: ['إكمال الجمل: فراغين', 'c_two', 'c'],
  v13: ['المفردة الشاذة', 'odd', 'a'], v14: ['استيعاب: نصوص متنوعة', 'r_main r_vocab r_infer', 'r', [4, 5]], v15: ['استيعاب: نصوص أطول نفسًا', 'r_detail r_infer r_main', 'r', [6, 7, 8]]
};
for (const k in MOD) { const m = MOD[k]; MOD[k] = { id: k, t: m[0], ideas: m[1].split(' '), cat: m[2] || 'ar', pas: m[3], q: k[0] === 'q' }; for (const i of MOD[k].ideas) IDEAS[i].mod = IDEAS[i].mod || k; }
/* أفكار ذكرتها مصادر التجميعات ضمن الأنماط المتكررة */
const HOT = new Set('split rdiff dir inv pof pwhole remcap succ updown back sdiff stwo snth ages birth avgm avgadd wavg med cuts lcm gcdq prob spd rtrip angr line rect cfr cpct cdis wordeq a_part a_cause a_tool a_grade a_ant a_place a_mat a_rev c_but c_two e_flip odd'.split(' '));
/* سؤالين لكل موضوع في تحديد المستوى: الثاني يطلع بس إذا جاوب الأول صح */
const DX = { q1: 'ops rev', q2: 'cuts posts', q3: 'addf spend', q4: 'dmul cmpf', q5: 'lcm cons', q6: 'split rdiff', q7: 'inv taps', q8: 'pof pwhole', q9: 'disc succ', q10: 'pmul half', q11: 'rsimp radd', q12: 'sdiff snth', q13: 'avgm avgadd', q14: 'prob hand', q15: 'spd rtrip', q16: 'ages ages2', q17: 'lin wordeq', q18: 'dsq ineq', q23: 'bdiff pieang', q24: 'cfr cvar', q19: 'iso angr', q20: 'pyth sim', q21: 'rect shade', q22: 'box poly', v2: 'a_ant a_grade', v3: 'a_part a_type', v5: 'a_tool a_make', v7: 'a_cause a_mat', v11: 'a_sound a_attr', v13: 'odd odd', v4: 'c_but c_cause', v8: 'c_res c_cond', v12: 'c_two c_two', v6: 'e_flip e_flip', v10: 'e_fit e_wis', v1: 'r_main r_detail', v9: 'r_vocab r_infer' };
const DXP = [['الحساب', 'q1 q2 q3 q4 q5 q6 q7 q8 q9 q10 q11 q12 q13 q14 q15 q16'], ['الجبر والهندسة والرسوم', 'q17 q18 q19 q20 q21 q22 q23 q24'], ['اللفظي', 'v2 v3 v5 v7 v11 v13 v4 v8 v12 v6 v10 v1 v9']];
const REVD = [6, 12, 18, 24], LAST = 30, isL = d => d < 29 && !REVD.includes(d);
const mods = (tr, q) => Object.values(MOD).filter(m => m.q === q && !(tr === 'n' && m.cat === 'al'));
const WT = { ar: 3, ge: 2, da: 2, al: 1, r: 5, a: 4, e: 3, c: 2 };
/* درجة إتقان الموضوع من 0 إلى 1: مستوى البداية + إجاباته بعدها */
const mastery = (S, k) => { let r = (S.lv[k] || 0) * 1.2, n = 2.4; for (const i of MOD[k].ideas) { const x = S.ideas[i]; if (x) { r += x.r; n += x.r + x.w; } } return r / n; };
/* يبني الأيام من يوم معين لآخر الخطة: أول شي المواضيع اللي ما انشرحت، بعدين جولة ثانية للأضعف */
function makePlan(S, from) {
  const p = S.plan = S.plan || {}, days = []; for (let d = from; d < 29; d++) if (isL(d)) days.push(d);
  for (const q of [true, false]) {
    const f = q ? 'q' : 'v', all = mods(S.track, q), used = {}; for (let d = 1; d < from; d++) if (p[d]) used[p[d][f]] = d;
    const need = all.filter(m => !used[m.id] && (S.lv[m.id] || 0) < 2), again = all.filter(m => used[m.id] || !need.includes(m)).concat(need), out = need.map(m => m.id);
    const score = m => (1 - mastery(S, m.id)) * (WT[m.cat] + 1), rank = [...again].sort((a, b) => score(b) - score(a)).map(m => m.id); let i = 0;
    while (out.length < days.length) { const c = rank[i++ % rank.length]; if (out[out.length - 1] !== c) out.push(c); }
    days.forEach((d, j) => { p[d] = p[d] || {}; p[d][f] = out[j]; p[d][f + '2'] = !!used[out[j]] || out.indexOf(out[j]) < j || (S.lv[out[j]] || 0) === 2; });
  }
}
const REST = m => ['br', 'راحة', m];
function blocks(S, d) {
  const p = S.plan[d] || {}, q = p.q && MOD[p.q].t, v = p.v && MOD[p.v].t;
  if (d === 30) return [['rev', 'مراجعة خفيفة أخيرة', 20], ['past', 'النموذج الرسمي من قياس', 60], ['tips', 'ليلة الاختبار ويومه', 10]];
  if (d === 29) return [['mock', 'اختبار محاكي كامل: 120 سؤال', 125], REST(15), ['mk', 'تحليل أخطاء المحاكي', 30], ['cl', 'إغلاق اليوم', 10]];
  if (!isL(d)) return [['sum', 'ملخص أفكار الأسبوع', 25], ['rq', 'مراجعة الكمي مخلوطة', 40], REST(10), ['rv', 'مراجعة اللفظي', 30], REST(5), ['sec', 'قسم بالوقت: 24 سؤال', 25], ['past', 'أسئلة اختبارات سابقة من مصدرها', 35], ['cl', 'إغلاق الأسبوع', 10]];
  if (d === 1) return [['ql', 'درس الكمي: ' + q, 35], REST(5), ['qp', 'تدريب كمي', 20], REST(10), ['vl', 'درس اللفظي: ' + v, 30], ['cl', 'إغلاق اليوم', 10]];
  if (d === 2) return [['rev', 'تسخين ومراجعة', 15], ['ql', 'درس الكمي: ' + q, 35], REST(5), ['qp', 'تدريب كمي مخلوط', 25], REST(10), ['vl', 'درس اللفظي: ' + v, 30], ['vp', 'تدريب لفظي', 15], ['cl', 'إغلاق اليوم', 10]];
  return [['rev', 'تسخين ومراجعة', 20], ['ql', 'درس الكمي: ' + q, 35], REST(5), ['qp', 'تدريب كمي مخلوط', 30], REST(10), ['vl', 'درس اللفظي: ' + v, 30], ['vp', 'تدريب لفظي', 20], REST(5), ['ex', 'اختبار اليوم بالوقت', 15], ['cl', 'إغلاق اليوم', 10]];
}
/* ===== اختيار الأسئلة ===== */
const rnd = n => Math.floor(Math.random() * n), shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1);[a[i], a[j]] = [a[j], a[i]]; } return a; };
/* يختار الشكل الأقل ظهورًا عشان ما يحفظ: في الكمي تركيب السؤال (والأرقام عشوائية)، وفي اللفظي السؤال نفسه.
   أول مثال لفكرة جديدة يكون الشكل الأساسي (first) */
function pickSeed(S, id, used, first) {
  const gn = IDEAS[id].gens, n = gn ? gn.length : IDEAS[id].n; if (!n) return 1 + rnd(9e6);
  const ix = shuf([...Array(n).keys()]).sort((a, b) => (S.seen[id + a] || 0) - (S.seen[id + b] || 0)), i = first && !S.seen[id + 0] ? 0 : ix.find(x => !used || !used.has(id + x)) ?? ix[0]; if (used) used.add(id + i);
  S.seen[id + i] = (S.seen[id + i] || 0) + 1; return gn ? (i + n) * VS + 1 + rnd(9e6) : i + n * rnd(9999);
}
const Q = (S, id, used) => ({ t: 'q', id, s: pickSeed(S, id, used) });
/* نص كامل مع أسئلته */
const passage = (S, p) => RQ.map((x, i) => ({ x, i })).filter(o => o.x.p === p).map(o => { const id = 'r_' + o.x.k, b = RQ.filter(x => x.k === o.x.k), ix = b.indexOf(o.x); S.seen[id + ix] = (S.seen[id + ix] || 0) + 1; return { t: 'q', id, s: ix + b.length * rnd(9999) }; });
const passSeen = (S, p) => { const o = RQ.filter(x => x.p === p)[0], b = RQ.filter(x => x.k === o.k); return S.seen['r_' + o.k + b.indexOf(o)] || 0; };
const freshPass = (S, n) => shuf([...RP.keys()]).sort((a, b) => passSeen(S, a) - passSeen(S, b)).slice(0, n);
/* يخلط بحيث ما يجي سؤالين ورا بعض من نفس الموضوع */
function weave(a) { a = shuf(a); const o = []; while (a.length) { const l = o[o.length - 1]; let i = a.findIndex(x => !l || IDEAS[x.id].mod !== IDEAS[l.id].mod); if (i < 0) i = 0; o.push(a.splice(i, 1)[0]); } return o; }
/* خليط بدون ما تتكرر نفس الفكرة ورا بعض */
function apart(a, last) { a = shuf(a); const o = []; while (a.length) { const l = o[o.length - 1] || last; let i = a.findIndex(x => !l || x.id !== l.id); if (i < 0) i = 0; o.push(a.splice(i, 1)[0]); } return o; }
const many = (S, ids, n, used) => { const o = []; let b = []; while (o.length < n && ids.length) { if (!b.length) b = shuf(ids); o.push(Q(S, b.pop(), used)); } return o; };
const due = (S, d, f) => Object.keys(S.ideas).filter(i => IDEAS[i] && (!f || IDEAS[i].sec === f) && S.ideas[i].due <= d && !(S.track === 'n' && MOD[IDEAS[i].mod].cat === 'al')).sort((a, b) => S.ideas[a].b - S.ideas[b].b || S.ideas[a].due - S.ideas[b].due);
const taught = (S, d, q) => { const o = new Set(); for (let i = 1; i < d; i++) if (S.plan[i] && S.plan[i][q ? 'q' : 'v']) MOD[S.plan[i][q ? 'q' : 'v']].ideas.forEach(x => o.add(x)); return [...o]; };
function lesson(S, k, again) {
  const m = MOD[k], out = [], used = new Set(), know = again || (S.lv[k] || 0) > 0, n = m.q ? (m.ideas.length > 4 ? 2 : 3) : Math.max(2, Math.round(10 / m.ideas.length));
  if (m.cat === 'r') { m.ideas.forEach(i => out.push({ t: 'c', id: i, s: pickSeed(S, i, used) })); return out.concat(...(again ? freshPass(S, 2) : m.pas).map(p => passage(S, p))); }
  /* اللي يعرف شوي يجرب أول بعدين يشوف الشرح، واللي ناسي يشوف مثال محلول أول.
     بعد الشرح سؤال أو اثنين على نفس الفكرة، والباقي خليط آخر الدرس: لازم يقرر بنفسه أي قاعدة تنطبق */
  const tail = [], near = m.ideas.length < 2 ? 99 : m.q ? 1 : Math.max(1, n - 2);
  for (const i of m.ideas) { const c = { t: 'c', id: i, s: pickSeed(S, i, used, 1) }, q = many(S, [i], Math.min(n, IDEAS[i].n || 99), used); out.push(...(know ? [q[0], c, ...q.slice(1, near)] : [c, ...q.slice(0, near)])); tail.push(...q.slice(near)); }
  return out.concat(apart(tail, out[out.length - 1]).map(x => ({ ...x, mx: 1 })));
}
const BP = { s: { r: 1, a: 5, e: 2, c: 2, ar: 6, ge: 2, da: 2, al: 1 }, n: { r: 1, a: 7, e: 4, c: 3, ar: 3, ge: 2, da: 1 } };
function section(S, used, ps) {
  const b = BP[S.track], out = []; for (const c of ['a', 'c', 'e']) out.push(...many(S, Object.values(MOD).filter(m => m.cat === c).flatMap(m => m.ideas), b[c], used));
  out.push(...passage(S, ps)); const qs = []; for (const c of ['ar', 'al', 'ge', 'da']) if (b[c]) qs.push(...many(S, Object.values(MOD).filter(m => m.q && m.cat === c).flatMap(m => m.ideas), b[c], used)); return out.concat(weave(qs));
}
function build(S, d, b) {
  const p = S.plan[d] || {}, used = new Set(), mq = p.q && MOD[p.q].ideas, mv = p.v && MOD[p.v].ideas, old = taught(S, d, true), oldv = taught(S, d, false);
  if (b === 'rev') { const ids = [...new Set([...due(S, d), ...shuf([...old, ...oldv])])].slice(0, 10), q = weave(ids.filter(i => IDEAS[i].sec === 'q').map(i => Q(S, i, used))), v = ids.filter(i => IDEAS[i].sec === 'v').sort().map(i => Q(S, i, used)); q.sort((x, y) => 0); const e = q.findIndex(x => S.ideas[x.id] && S.ideas[x.id].b > 1); if (e > 0) q.unshift(q.splice(e, 1)[0]); return q.concat(v); }
  if (b === 'ql') return lesson(S, p.q, p.q2);
  if (b === 'vl') return lesson(S, p.v, p.v2);
  if (b === 'qp') { const o = [...new Set([...due(S, d, 'q'), ...shuf(old)])].filter(i => !mq.includes(i)).slice(0, d === 1 ? 0 : 6); return weave([...many(S, mq, 8, used), ...o.map(i => Q(S, i, used))]); }
  if (b === 'vp') { if (MOD[p.v].cat === 'r') return passage(S, freshPass(S, 1)[0]).concat(many(S, oldv.length ? shuf(oldv.filter(i => IDEAS[i].sec === 'v' && i[0] !== 'r')).slice(0, 3).concat(oldv.length ? [] : mv) : ['a_syn', 'a_ant'], 6, used)); return many(S, mv, 12, used).sort((a, b) => mv.indexOf(a.id) - mv.indexOf(b.id)); }
  if (b === 'ex') { const v = mv.filter(i => i[0] !== 'r'); return [...many(S, v.length ? v : ['a_part', 'a_type', 'c_but'], 5, used), ...weave([...many(S, mq, 3, used), ...many(S, old.length ? old : mq, 2, used)])]; }
  if (b === 'cl') return weave([...new Set(S.tw[d] || [])].slice(0, 8).map(i => Q(S, i, used)));
  if (b === 'mk') { const l = S.tests.filter(t => t.k === 'mock').pop(); return weave([...new Set(l ? l.bad : [])].slice(0, 20).map(i => Q(S, i, used))); }
  if (b === 'rq') { const wk = []; for (let i = Math.max(1, d - 5); i < d; i++) if (S.plan[i] && S.plan[i].q) wk.push(...MOD[S.plan[i].q].ideas); const dq = due(S, d, 'q').slice(0, 10); return weave([...dq.map(i => Q(S, i, used)), ...many(S, wk, 20 - dq.length, used)]); }
  if (b === 'rv') { const wk = []; for (let i = Math.max(1, d - 5); i < d; i++) if (S.plan[i] && S.plan[i].v) wk.push(...MOD[S.plan[i].v].ideas.filter(x => x[0] !== 'r')); const dv = due(S, d, 'v').filter(x => x[0] !== 'r').slice(0, 6); return [...dv.map(i => Q(S, i, used)), ...many(S, wk.length ? wk : ['a_part', 'a_type', 'c_but', 'e_flip'], 16 - dv.length, used)].sort((a, b) => a.id < b.id ? -1 : 1).concat(passage(S, freshPass(S, 1)[0])); }
  if (b === 'sec') return section(S, used, freshPass(S, 1)[0]);
  if (b === 'mock') { const ps = freshPass(S, 5); return ps.flatMap(x => section(S, used, x)); }
  return [];
}
