{
/* ===== الحفظ: كل اسم له حفظ لحاله داخل هذا المتصفح ===== */
const KEY = 'qudurat:v1', $ = s => document.querySelector(s), app = $('#app');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let mem = null;
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || { u: {} }; } catch (e) { return mem || { u: {} }; } };
let DB = load(), S = null, canSave = true;
const save = () => { if (S) { S.at = Date.now(); const o = load(); o.u[S.k] = S; o.last = DB.last; o.dg = DB.dg; DB = o; } mem = DB; try { localStorage.setItem(KEY, JSON.stringify(DB)); canSave = true; } catch (e) { canSave = false; } };
const norm = n => n.trim().replace(/\s+/g, ' ').replace(/[أإآ]/g, 'ا').toLowerCase();
const fresh = (name, track) => ({ v: 1, k: norm(name), name: name.trim().slice(0, 40), track, lv: {}, ideas: {}, seen: {}, wr: {}, tw: {}, done: {}, log: {}, tests: [], past: [], day: 1, dx: null, plan: null, cur: null });
const toast = t => { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('on'), 3200); };
/* الأرقام بنفس شكل ورقة قياس (١٢٣ والفاصلة ٫). يتحول النص بعد ما ينرسم، والمستخدم يقدر يرجعها 123 من حسابه */
const arT = t => t.replace(/(\d)\.(?=\d)/g, '$1٫').replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]).replace(/%/g, '٪');
const arN = n => { if (n.nodeType === 3) { if (/[\d%]/.test(n.data) && !(n.parentElement && n.parentElement.closest('textarea,script,style'))) n.data = arT(n.data); } else if (n.nodeType === 1) { const w = document.createTreeWalker(n, 4), l = []; while (w.nextNode()) l.push(w.currentNode); l.forEach(arN); } };
const obs = new MutationObserver(m => m.forEach(x => x.type === 'characterData' ? arN(x.target) : x.addedNodes.forEach(arN)));
const digits = () => { const en = DB.dg === 'en'; document.body.classList.toggle('en', en); obs.disconnect(); if (!en) { arN(document.body); obs.observe(document.body, { childList: true, subtree: true, characterData: true }); } };
digits();
let tick = null; const stop = () => { clearInterval(tick); tick = null; };
const mmss = s => `<bdi dir="ltr">${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}</bdi>`;
const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
const cnt = (n, a) => n === 1 ? a[2] : n === 2 ? a[3] : n + ' ' + (n % 100 >= 3 && n % 100 <= 10 ? a[0] : a[1]);
const qs = n => cnt(n, ['أسئلة', 'سؤال', 'سؤال واحد', 'سؤالين']), idN = n => cnt(n, ['أفكار', 'فكرة', 'فكرة واحدة', 'فكرتين']), dN = n => cnt(n, ['أيام', 'يوم', 'يوم واحد', 'يومين']);
const show = (h, top = true) => { app.innerHTML = h; if (top) scrollTo(0, 0); };
const on = (s, f) => app.querySelectorAll(s).forEach(e => e.onclick = () => f(e));

/* ===== الدخول ===== */
function login() {
  stop(); S = null; $('#top').hidden = true; const us = Object.values(DB.u).sort((a, b) => (b.at || 0) - (a.at || 0));
  show(`<div class="band"><div class="wrap"><h1>خطة القدرات في 30 يوم</h1><p style="margin-top:12px;font-size:19px">للي ترك الدراسة من زمان ويبي يرجع لها. ما نفترض إنك متذكر شي: نعرف مستواك أول، ونبني الأيام عليه.</p></div></div>
  <div class="wrap two"><form class="stack" id="lf"><h2>${us.length ? 'دخول باسم جديد' : 'ادخل باسمك'}</h2>
  <div><label for="nm">الاسم</label><input id="nm" autocomplete="off" maxlength="40" required></div>
  <fieldset style="border:0;padding:0;margin:0"><legend style="padding:0;margin-bottom:6px;font-weight:500">تخصصك في الثانوي</legend><div class="chips"><label><input type="radio" name="tr" id="trs" value="s" checked>علمي</label><label><input type="radio" name="tr" id="trn" value="n">أدبي أو شرعي أو إداري</label></div></fieldset>
  <button class="go" style="width:100%">دخول</button>
  <p class="mut sm">تقدمك ينحفظ باسمك على هذا المتصفح بس. إذا بتكمل من جهاز ثاني، انقل حفظك من صفحة "حسابي" برمز. لا تستخدم التصفح الخفي لأنه يمسح الحفظ.</p></form>
  <div class="stack">${us.length ? `<h2>كمّل من حيث وقفت</h2><ul class="list">${us.map((u, i) => `<li class="row sp"><span><b>${esc(u.name)}</b><br><span class="mut sm">${u.plan ? `اليوم ${Math.min(u.day, 30)} من 30` : 'ما كمل تحديد المستوى'}</span></span><button data-u="${i}" class="pri">دخول</button></li>`).join('')}</ul>` : `<h2>كيف تمشي الخطة</h2><ol style="font-size:18px" class="stack"><li><b>تحديد مستوى</b> بدون وقت وبدون درجة، وفيه زر "ما أعرف".</li><li><b>موضوع كمي واحد ونوع لفظي واحد كل يوم</b>، شرح قصير ومثال وبعده أسئلة.</li><li><b>كل غلط له سبب:</b> ليش اختيارك غلط، وش الصح، وليش. وترجع لك نفس الفكرة بأرقام ثانية.</li></ol>`}
  <button class="txt" id="imp">عندي رمز نقل من جهاز ثاني</button></div></div>`);
  $('#lf').onsubmit = e => { e.preventDefault(); const n = $('#nm').value; if (!norm(n)) return; const k = norm(n), ex = DB.u[k]; enter(ex || fresh(n, document.querySelector('[name=tr]:checked').value)); if (ex) toast('لقينا حفظ بهذا الاسم وكملنا عليه.'); };
  on('[data-u]', e => enter(us[e.dataset.u])); $('#imp').onclick = importView;
}
function enter(u) { S = u; DB.last = S.k; S.gap = S.at ? Math.floor((Date.now() - S.at) / 864e5) : 0; if (S.cur && S.cur.items) S.cur.items.forEach((x, i) => { if (i > S.cur.p && x.r === undefined && IDEAS[x.id] && IDEAS[x.id].gens && x.s < VS) x.s = pickSeed(S, x.id); }); save(); if (!canSave) toast('المتصفح مانع الحفظ. التقدم بيضيع إذا قفلت الصفحة.'); $('#top').hidden = false; $('#who').textContent = S.name; history.replaceState(null, '', '#today'); route(); }
$('#who').onclick = () => { location.hash = 'me'; };
const b64 = u => { let r = ''; u.forEach(x => r += String.fromCharCode(x)); return btoa(r); }, pipe = async (u, T) => new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(T)).arrayBuffer());
const pack = async () => { const u = new TextEncoder().encode(JSON.stringify({ ...S, cur: null, gap: 0 })); return self.CompressionStream ? 'Z' + b64(await pipe(u, new CompressionStream('gzip'))) : 'P' + b64(u); };
const unpack = async t => { t = t.replace(/\s/g, ''); let u = Uint8Array.from(atob(t.slice(1)), c => c.charCodeAt(0)); if (t[0] === 'Z') u = await pipe(u, new DecompressionStream('gzip')); const o = JSON.parse(new TextDecoder().decode(u)); if (o.v !== 1 || typeof o.name !== 'string' || !o.ideas || !o.lv || !['s', 'n'].includes(o.track)) throw 0; for (const k of ['seen', 'wr', 'tw', 'done', 'log']) o[k] = o[k] || {}; for (const k of ['tests', 'past']) o[k] = o[k] || []; o.name = o.name.slice(0, 40); o.k = norm(o.name); return o; };
function importView() {
  show(`<div class="wrap nar stack"><h1>نقل الحفظ</h1><p>الصق الرمز اللي نسخته من الجهاز الأول.</p><label for="code">رمز النقل</label><textarea id="code" rows="6" dir="ltr"></textarea><p id="err" role="alert" style="color:var(--no);font-weight:700"></p><div class="row"><button class="go" id="ok">استرجاع</button><button id="bk">رجوع</button></div></div>`);
  $('#ok').onclick = async () => { let o; try { o = await unpack($('#code').value); } catch (e) { $('#err').textContent = 'الرمز ناقص أو مو صحيح. انسخه كامل من صفحة "حسابي" وجرّب مرة ثانية.'; return; } if (DB.u[o.k] && (DB.u[o.k].at || 0) > (o.at || 0) && !$('#ok').dataset.y) { $('#ok').dataset.y = 1; $('#ok').textContent = 'استبدل الحفظ الأحدث'; $('#err').textContent = 'فيه حفظ أحدث بنفس الاسم على هذا الجهاز. إذا كملت بينمسح ويحل مكانه المنقول.'; return; } enter(o); };
  $('#bk').onclick = () => S ? route() : login();
}

/* ===== التنقل ===== */
const NAV = { today: 'اليوم', plan: 'الخطة', bank: 'تدريب', mistakes: 'أخطائي', level: 'مستواي', about: 'الدليل' };
function route() {
  if (!S) return login(); stop(); const h = location.hash.slice(1) || 'today';
  $('#nav').innerHTML = Object.keys(NAV).map(k => `<a href="#${k}"${k === h ? ' aria-current="page"' : ''}>${NAV[k]}</a>`).join('');
  if (h === 'me') return me(); if (h === 'about') return about(); if (h === 'videos') return videos(); if (!S.plan) return S.dx ? dxRun() : dxIntro();
  ({ today: () => dayView(S.day), plan: planView, bank, mistakes, level })[h]?.() ?? 0; if (!NAV[h]) location.hash = 'today';
}
addEventListener('hashchange', route);

/* ===== تحديد المستوى ===== */
function dxIntro() {
  show(`<div class="band"><div class="wrap"><h1>نشوف وش باقي في ذاكرتك</h1><p style="margin-top:12px;font-size:19px">هذا مو اختبار ولا فيه درجة. فايدته إن الخطة ما تعيد عليك اللي تعرفه، وتعطي وقت أكثر للي نسيته.</p></div></div>
  <div class="wrap nar stack"><ul style="font-size:18px" class="stack"><li>من 40 إلى 70 سؤال، تاخذ تقريبًا ساعة. تقدر توقف وتكمل بعدين.</li><li>ما فيه وقت محسوب.</li><li>إذا ما تعرف اضغط <b>ما أعرف</b> ولا تخمّن. التخمين يخلي الخطة تفوّت موضوع تحتاجه.</li><li>طبيعي تلاقي أشياء كثيرة نسيتها. كلها داخلة في الخطة.</li></ul>
  <div class="act"><button class="go" id="st">ابدأ تحديد المستوى</button><button class="txt" id="sk">تخطيه، أبي أبدأ من الأساس</button></div></div>`);
  $('#st').onclick = () => { S.dx = { p: 0, m: 0, s: 0, res: {}, n: 0, sd: 1 + rnd(9e6) }; save(); dxRun(); };
  $('#sk').onclick = () => { S.lv = {}; finishDx(); };
}
const dxList = p => DXP[p][1].split(' ').filter(k => !(S.track === 'n' && MOD[k].cat === 'al'));
function dxRun() {
  const x = S.dx; let l = dxList(x.p); if (x.m >= l.length) { x.p++; x.m = 0; x.s = 0; x.sd = 1 + rnd(9e6); save(); if (x.p > 2) { S.lv = x.res; return finishDx(true); } return dxBreak(); }
  const k = l[x.m], id = DX[k].split(' ')[x.s]; if (!S.hr) return howView(dxRun); if (IDEAS[id].gens && x.sd < VS) { x.sd = pickSeed({ seen: {} }, id); save(); } const q = makeQ(id, x.sd), tot = [0, 1, 2].reduce((a, i) => a + dxList(i).length, 0), dn = [0, 1, 2].slice(0, x.p).reduce((a, i) => a + dxList(i).length, 0) + x.m;
  show(`<div class="run"><div class="row sp"><b>${DXP[x.p][0]}</b><button class="txt" id="ex">وقف وكمّل بعدين</button></div><div class="prog"><i style="width:${pct(dn, tot)}%"></i></div>${qBody(q)}${opts(q)}<div class="act"><button id="dk">ما أعرف</button></div></div>`);
  const go = ok => { x.n++; if (ok && x.s === 0) { x.s = 1; x.res[k] = 1; } else { x.res[k] = ok ? 2 : (x.s ? 1 : 0); x.m++; x.s = 0; } x.sd = 1 + rnd(9e6); save(); dxRun(); };
  on('.opts button', e => go(+e.dataset.i === q.k)); $('#dk').onclick = () => go(false); $('#ex').onclick = () => { S.k && save(); login(); };
}
function dxBreak() { show(`<div class="wrap nar stack"><h1>خلصنا ${DXP[S.dx.p - 1][0]}</h1><p style="font-size:19px">الجزء الجاي: ${DXP[S.dx.p][0]}. خذ لك دقيقتين إذا تبي، الحفظ شغال.</p><button class="go" id="g">كمّل</button></div>`); $('#g').onclick = dxRun; }
function finishDx(did) {
  S.dx = null; for (const k in S.lv) if (S.lv[k] === 2) MOD[k].ideas.forEach((i, j) => { if (!S.ideas[i]) S.ideas[i] = { b: 2, due: 3 + (j * 2 + rnd(5)), r: 0, w: 0 }; });
  S.day = 1; makePlan(S, 1); save(); if (!did) return route();
  const g = [2, 1, 0].map(v => Object.keys(S.lv).filter(k => S.lv[k] === v).map(k => MOD[k])), sect = (t, n, a, col) => a.length ? `<section class="panel"><h2${col ? ` style="color:var(--${col})"` : ''}>${t}</h2><p class="mut">${n}</p><p style="margin:0;font-size:18px">${a.map(m => m.t).join('، ')}.</p></section>` : '', cnt2 = {}; for (let d = 1; d < 29; d++) for (const f of ['q', 'v']) if (S.plan[d] && S.plan[d][f]) cnt2[S.plan[d][f]] = (cnt2[S.plan[d][f]] || 0) + 1; const more = Object.keys(cnt2).filter(k => cnt2[k] > 1).map(k => MOD[k].t);
  show(`<div class="band"><div class="wrap"><h1>هذي خريطتك</h1><p style="margin-top:12px;font-size:19px">من ${g.flat().length} موضوع: ${[[g[0].length, 'ثابت عندك'], [g[1].length, 'يحتاج تنشيط'], [g[2].length, 'نبنيه من جديد']].filter(x => x[0]).map(x => x.join(' ')).join('، ')}. رتبنا الـ30 يوم على هالأساس.</p></div></div>
  <div class="wrap nar stack">${g[2].length > g.flat().length / 2 ? '<p style="font-size:19px">أغلب المواضيع راحت من الذاكرة، وهذا المتوقع بعد انقطاع طويل. الخطة أصلًا مصممة لهالحالة.</p>' : ''}<div class="panel stack"><h2>من وين تبدأ</h2><p><b>اليوم الأول:</b> ${MOD[S.plan[1].q].t}، و${MOD[S.plan[1].v].t}. ساعة و50 دقيقة بس، ونوصل 3 ساعات من اليوم الثالث.</p>${more.length ? `<p><b>مواضيع لها أكثر من يوم:</b> ${more.join('، ')}.</p>` : ''}<p class="mut">كل يوم سادس مراجعة، وبعدها يعاد ترتيب الأيام الباقية حسب إجاباتك.</p><button class="go" id="g">افتح اليوم الأول</button></div>${sect('ثابت عندك', 'ما نعيد درسه، يرجع لك في المراجعات بس.', g[0], 'ok')}${sect('يحتاج تنشيط', 'تجرب السؤال أول، وبعده الشرح.', g[1], 'pri')}${sect('نبنيه من جديد', 'نبدأ بالشرح والمثال المحلول.', g[2])}</div>`);
  $('#g').onclick = () => { location.hash = 'today'; route(); };
}

/* ===== اليوم ===== */
const title = d => { const p = S.plan[d] || {}; return d === 30 ? 'آخر مراجعة' : d === 29 ? 'الاختبار المحاكي' : !isL(d) ? `مراجعة الأسبوع ${d / 6}` : `${MOD[p.q].t}${p.q2 ? ' (جولة ثانية)' : ''}`; };
const work = d => blocks(S, d).map((b, i) => ({ b, i })).filter(x => x.b[0] !== 'br');
const isDone = (d, i) => S.done[d] && S.done[d][i], dayDone = d => work(d).every(x => isDone(d, x.i)), any = d => S.done[d] && Object.keys(S.done[d]).length;
const dur = m => { const h = Math.floor(m / 60), r = m % 60; return (h ? cnt(h, ['ساعات', 'ساعة', 'ساعة', 'ساعتين']) : '') + (h && r ? ' و' : '') + (r ? r + ' دقيقة' : ''); };
function dayView(d) {
  d = Math.min(d, 30); const bl = blocks(S, d), nx = bl.findIndex((b, i) => !isDone(d, i) && b[0] !== 'br'), tot = bl.reduce((a, b) => a + b[2], 0), p = S.plan[d], lg = S.log[d], cur = S.cur && S.cur.d === d && !S.cur.bank;
  show(`<div class="band"><div class="wrap"><p>اليوم ${d} من 30</p><h1>${title(d)}</h1>${p && p.v ? `<p style="font-size:19px;margin-top:6px">واللفظي: ${MOD[p.v].t}</p>` : ''}
  <div class="row" style="margin:16px 0">${nx < 0 ? `<b style="font-size:19px">خلصت هذا اليوم${lg ? `: ${qs(lg.q)}، ${pct(lg.r, lg.q)}% صح` : ''}.</b>${d < 30 ? '<button class="go" id="nd">افتح اليوم التالي</button>' : ''}` : `<button class="go" id="go">${cur ? 'كمّل' : any(d) ? 'التالي' : 'ابدأ'}: ${bl[nx][1]}</button>`}</div>
  <div class="strip" role="img" aria-label="خلصت ${Object.keys(S.done).filter(x => dayDone(+x)).length} من 30 يوم">${[...Array(30)].map((_, i) => `<i class="${dayDone(i + 1) ? 'done' : i + 1 === d ? 'now' : ''}"></i>`).join('')}</div></div></div>
  <div class="wrap stack">${S.gap > 2 && d === S.day ? `<div class="panel"><h3>رجعت بعد ${dN(S.gap)}</h3><p>عادي، الخطة ما تحركت من مكانها. الأحسن تبدأ بـ8 أسئلة خفيفة على اللي مر عليك قبل ما تكمل.</p><button class="pri" id="warm">8 أسئلة تنشيط</button></div>` : ''}
  <div class="row sp"><h2>أجزاء اليوم</h2><span class="mut">${dur(tot)}${bl.some(b => b[0] === 'br') ? `، منها ${bl.filter(b => b[0] === 'br').reduce((a, b) => a + b[2], 0)} دقيقة راحة` : ''}</span></div>
  <ol class="steps">${bl.map((b, i) => b[0] === 'br' ? `<li class="br"><span class="o"></span><span>راحة ${b[2]} دقائق</span></li>` : `<li class="${isDone(d, i) ? 'd' : i === nx ? 'n' : ''}"><span class="o" aria-hidden="true"></span><span><b>${b[1]}</b><span class="mut sm">${b[2]} دقيقة${isDone(d, i) ? '، خلص' : ''}</span></span><button data-b="${i}"${i === nx ? ' class="pri"' : ''}>${isDone(d, i) ? 'إعادة' : i === nx ? (cur ? 'كمّل' : 'ابدأ') : 'افتح'}</button></li>`).join('')}</ol>
  ${isL(d) && nx >= 0 ? `<details><summary>اليوم صعب عليّ، أبي نسخة أقصر</summary><p style="margin-top:8px">سوِّ درس الكمي وإغلاق اليوم بس (45 دقيقة تقريبًا)، والباقي يدخل في مراجعات الأيام الجاية. يوم قصير أحسن من يوم مقطوع.</p><button id="short">خل اليوم قصير</button></details>` : ''}</div>`);
  $('#go') && ($('#go').onclick = () => openB(d, nx)); on('[data-b]', e => openB(d, +e.dataset.b)); $('#nd') && ($('#nd').onclick = () => { if (S.day <= d) S.day = d + 1; save(); dayView(d + 1); });
  $('#warm') && ($('#warm').onclick = () => { S.gap = 0; startQ({ d, bank: 1, name: 'تنشيط بعد الانقطاع', mode: 'learn', items: build(S, Math.max(d, 2), 'rev').slice(0, 8) }); });
  $('#short') && ($('#short').onclick = () => { S.done[d] = S.done[d] || {}; const keep = bl.findIndex(b => b[0] === 'ql'), cl = bl.findIndex(b => b[0] === 'cl'); bl.forEach((b, i) => { if (b[0] !== 'br' && i !== keep && i !== cl) S.done[d][i] = 1; }); MOD[p.v].ideas.forEach(i => { if (!S.ideas[i]) S.ideas[i] = { b: 0, due: d + 1, r: 0, w: 0 }; }); save(); dayView(d); toast('صار اليوم درس واحد وإغلاق.'); });
}
function planView() {
  const days = [...Array(30)].map((_, i) => i + 1);
  show(`<div class="wrap two"><div class="stack"><h1>الـ30 يوم</h1><p class="mut">الدائرة يوم درس، والمربع مراجعة أو محاكاة. المظلل خلصته، والأصفر يومك الحالي.</p><div class="sheet">${days.map(d => `<button class="bub ${dayDone(d) ? 'done' : d === S.day ? 'now' : any(d) ? 'part' : ''} ${isL(d) ? '' : 'rev'}" data-d="${d}" aria-label="اليوم ${d}: ${title(d)}">${d}</button>`).join('')}</div></div>
  <div><h2 style="margin-bottom:10px">وش في كل يوم</h2><ol class="list" style="max-height:560px;overflow:auto">${days.map(d => `<li><b>${d}. ${title(d)}</b>${S.plan[d] && S.plan[d].v ? `<br><span class="mut sm">${MOD[S.plan[d].v].t}</span>` : ''}</li>`).join('')}</ol></div></div>`);
  on('[data-d]', e => dayView(+e.dataset.d));
}

/* ===== تشغيل جزء ===== */
const EXM = { ex: 1, sec: 1, mock: 1 };
function openB(d, i) {
  const b = blocks(S, d)[i], k = b[0]; if (S.cur && S.cur.d === d && S.cur.i === i && !S.cur.bank) return run();
  if (k === 'sum') return summary(d, i); if (k === 'past') return past(d, i); if (k === 'tips') return tips(d, i); if (k === 'cl') return closeDay(d, i);
  const it = build(S, d, k); if (!it.length) { mark(d, i); toast('ما فيه أخطاء تحتاج إعادة هنا.'); return dayView(d); }
  startQ({ d, i, k, name: b[1], mode: EXM[k] ? 'exam' : 'learn', items: it });
}
function startQ(c) { S.cur = { p: 0, ...c }; if (c.mode === 'exam') S.cur.left = Math.round(c.items.length * 62.5); save(); run(); }
const mark = (d, i) => { S.done[d] = S.done[d] || {}; S.done[d][i] = 1; if (dayDone(d) && S.day === d && d < 30) { S.day = d + 1; if (REVD.includes(d)) { makePlan(S, d + 1); S.re = d; } } save(); };
const run = () => { stop(); $('#nav').innerHTML = ''; if (!S.hr && S.cur.items.some(x => IDEAS[x.id].sec === 'q')) return howView(run); S.cur.mode === 'exam' ? exam() : learn(); };
const exit = () => { stop(); save(); route(); };

const opts = (q, sel, rev) => `<ul class="opts ${q.o.some(o => o.t.replace(/<[^>]+>/g, '').length > 24) ? 'long' : ''}">${q.o.map((o, i) => `<li><button data-i="${i}" class="${rev ? (i === q.k ? 'r' : i === sel ? 'x' : '') : i === sel ? 'sel' : ''}"${rev ? ' disabled' : ''}><i>${rev && i === q.k ? '✓' : rev && i === sel ? '✕' : 'أبجد'[i]}</i><span>${o.t}${rev && i === sel ? `<span class="sm"> (اختيارك)</span>` : ''}</span></button></li>`).join('')}</ul>`;
const qBody = (q, closed) => `${q.pas !== undefined ? `<details class="pas"${closed ? '' : ' open'}><summary>النص: ${RP[q.pas].t}</summary><p>${RP[q.pas].x}</p></details>` : ''}<p class="qt">${q.q}</p>${q.cmp ? `<div class="cmp"><div><small>القيمة الأولى</small>${q.cmp[0]}</div><div><small>القيمة الثانية</small>${q.cmp[1]}</div></div>` : ''}${q.fig || ''}`;
const sol = q => `<ol class="sol">${q.s.map(x => `<li>${x}</li>`).join('')}</ol>`;
/* مقاطع الشرح. يشتغل المقطع داخل الصفحة، وفي نسخة Claude يفتح في يوتيوب لأنها ما تسمح بالفيديو المضمّن */
const EMB = !/claude/.test(location.hostname), min = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`, vUrl = v => `https://www.youtube.com/watch?v=${v.id}${v.a ? `&t=${v.a}s` : ''}`;
const vRow = (x, t) => { const v = vPart(x); return `<div class="vd"><a href="${vUrl(v)}" target="_blank" rel="noopener" data-vid="${x}"><i></i><span><b>${t || (v.g ? 'يشرح الموضوع عمومًا' : v.d <= 330 ? 'شرح قصير' : 'شرح أطول')}</b><small><bdi>${v.ch}</bdi>، ${min(v.d)} دقيقة${v.a ? `، يبدأ من ${min(v.a)}` : ''}</small></span></a></div>`; };
const vids = (id, t) => `<details class="vids"><summary>${t}</summary>${VID[id].map(x => vRow(x)).join('')}</details>`;
app.addEventListener('click', e => {
  const a = e.target.closest('[data-vid],[data-vx]'); if (!a) return; const box = a.closest('.vd'), x = a.dataset.vid || a.dataset.vx, t = box.dataset.t || '';
  if (a.dataset.vx) { box.innerHTML = box.old; box.querySelector('a').focus({ preventScroll: true }); return; }
  if (!EMB || e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); const v = vPart(x); app.querySelectorAll('[data-vx]').forEach(b => b.click()); box.old = box.innerHTML;
  box.innerHTML = `<div class="vf"><iframe src="https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&playsinline=1&rel=0&hl=ar${v.a ? '&start=' + v.a : ''}${v.b ? '&end=' + v.b : ''}" title="فيديو شرح من ${esc(v.ch)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div><div class="row sp sm"><a href="${vUrl(v)}" target="_blank" rel="noopener">ما اشتغل؟ افتحه في يوتيوب</a><button class="txt" data-vx="${x}">إغلاق الفيديو</button></div>`;
});
/* شرح الغلط: ليش اختيارك غلط، وش الصح، وليش */
const why = (q, sel) => { const d = IDEAS[q.id]; return `${sel >= 0 ? `<section><h4 class="no">ليش «${q.o[sel].t}» غلط؟</h4><p>${q.o[sel].y}</p></section>` : ''}<section><h4 class="ok">الصح: ${q.o[q.k].t}</h4></section><section><h4>ليش هو الصح؟</h4>${sol(q)}</section><section><h4>الفكرة اللي تمسكها</h4><p>${d.rule}</p></section>${vids(q.id, 'لسه مو واضحة؟ شوفها بفيديو')}`; };

/* يحدّث حالة الفكرة: صح يبعد موعد مراجعتها، وغلط يرجعها بكرة */
const GAP = [1, 1, 3, 7, 12, 20];
function score(id, ok, seed, sel, d) {
  const x = S.ideas[id] = S.ideas[id] || { b: 0, due: 1, r: 0, w: 0 }, tw = S.tw[d] = S.tw[d] || [], lg = S.log[d] = S.log[d] || { q: 0, r: 0 }; lg.q++;
  if (ok) { lg.r++; x.r++; if (x.ld !== d || x.b === 0) { x.b = tw.includes(id) ? 1 : Math.min(5, x.b + 1); x.due = d + GAP[x.b]; } } else { x.w++; x.b = 0; x.due = d + 1; if (!tw.includes(id)) tw.push(id); S.wr[id] = { s: seed, c: sel, n: ((S.wr[id] || {}).n || 0) + 1 }; }
  x.ld = d;
}
function learn() {
  const c = S.cur, it = c.items[c.p]; if (!it) return endLearn(); it.t === 'c' ? card(it) : ask(it);
}
const head = c => `<div class="row sp"><b>${c.name}</b><button class="txt" id="ex">حفظ وخروج</button></div><div class="prog" role="progressbar" aria-valuenow="${c.p}" aria-valuemax="${c.items.length}" aria-label="التقدم"><i style="width:${pct(c.p, c.items.length)}%"></i></div>`;
const nextI = () => { S.cur.p++; save(); learn(); };
function card(it) {
  const c = S.cur, d = IDEAS[it.id], q = makeQ(it.id, it.s);
  show(`<div class="run stack">${head(c)}<div><div class="row"><span class="tag">شرح</span>${HOT.has(it.id) ? '<span class="tag hot">فكرة تتكرر في التجميعات</span>' : ''}</div><h1 style="font-size:28px;margin-top:10px">${d.name}</h1></div>
  <p class="rule">${d.rule}</p><p class="trap"><b>الفخ:</b> ${d.trap}</p>${vids(it.id, 'تفضّل الشرح بالفيديو؟')}
  <div class="ex" id="xb"></div>
  <div class="act"><button id="nx">فهمت، جرّبني</button><button class="txt" id="an">مثال ثاني</button></div></div>`);
  const step = n => { const end = n >= q.s.length; $('#xb').innerHTML = `<h3>${it.al ? 'مثال ثاني بشكل مختلف' : 'مثال محلول'}</h3>${qBody(q, n > 1)}<ol class="sol">${q.s.slice(0, n).map(x => `<li>${x}</li>`).join('')}</ol>${end ? `<p style="margin-top:10px;font-size:19px"><b>الجواب: ${q.o[q.k].t}</b></p>` : '<button id="st">الخطوة التالية</button>'}`; $('#nx').classList.toggle('go', end); $('#st') && ($('#st').onclick = () => { step(n + 1); ($('#st') || $('#nx')).focus({ preventScroll: true }); }); };
  step(1); $('#ex').onclick = exit; $('#nx').onclick = nextI; $('#an').onclick = () => { it.s = pickSeed(S, it.id); it.al = 1; save(); card(it); };
}
function ask(it) {
  const c = S.cur, q = makeQ(it.id, it.s), d = IDEAS[it.id], ans = it.r !== undefined, ok = it.r === q.k, prev = c.items[c.p - 1], sameP = prev && prev.t === 'q' && q.pas !== undefined && makeQ(prev.id, prev.s).pas === q.pas;
  show(`<div class="run">${head(c)}<div class="row"><span class="tag">${it.x ? 'نفس الفكرة بسؤال ثاني' : ans ? d.name : it.mx ? 'خليط الدرس: أي قاعدة تنطبق هنا؟' : IDEAS[it.id].sec === 'q' ? 'كمي' : 'لفظي'}</span></div>${qBody(q, sameP && !ans)}${opts(q, it.r, ans)}
  ${ans ? `<div class="fb ${ok ? '' : it.r < 0 ? 'unk' : 'bad'}" id="fb" tabindex="-1">${ok ? `<h3 class="ok">صح</h3><details${it.x ? ' open' : ''}><summary>قارن طريقتك بهذي</summary>${sol(q)}<p style="margin-top:8px"><b>القاعدة:</b> ${d.rule}</p></details>` : `<h3>${it.r < 0 ? 'تمام، نتعلمها الحين' : 'مو هذي'}</h3>${why(q, it.r)}`}</div>
  <div class="act"><button class="go" id="nx">التالي</button>${ok && !it.g ? '<button class="txt" id="gs">كنت أخمّن</button>' : ''}</div>` : '<div class="act"><button id="dk">ما أعرف</button></div>'}</div>`, !ans);
  $('#ex').onclick = exit;
  const again = () => { const t = c.items.filter(y => y.id === it.id && y.x).length; if (t > (it.id[0] === 'r' ? 0 : 1)) return; const ins = [{ ...Q(S, it.id), x: 1 }]; if (t === 1) ins.unshift({ t: 'c', id: it.id, s: pickSeed(S, it.id) }); c.items.splice(Math.min(c.items.length, c.p + (t ? 1 : 3)), 0, ...ins); };
  const pick = i => { it.r = i; const r = i === q.k; score(it.id, r, it.s, i, c.d); if (!r) again(); save(); ask(it); const f = $('#fb'); f.focus({ preventScroll: true }); f.scrollIntoView({ block: 'nearest' }); };
  if (!ans) { on('.opts button', e => pick(+e.dataset.i)); $('#dk').onclick = () => pick(-1); }
  else { $('#nx').onclick = nextI; $('#gs') && ($('#gs').onclick = () => { it.g = 1; const x = S.ideas[it.id]; x.b = 0; x.due = c.d + 1; if (!S.tw[c.d].includes(it.id)) S.tw[c.d].push(it.id); again(); save(); ask(it); toast('ترجع لك نفس الفكرة بعد شوي بسؤال ثاني.'); }); }
}
document.addEventListener('keydown', e => { if (e.ctrlKey || e.metaKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return; const n = '1234'.indexOf(e.key); if (n >= 0) { const b = app.querySelectorAll('.opts button')[n]; b && !b.disabled && b.click(); } });
function endLearn() {
  const c = S.cur, a = c.items.filter(x => x.t === 'q'), r = a.filter(x => x.r === makeQ(x.id, x.s).k).length, bad = [...new Set(a.filter(x => x.r !== makeQ(x.id, x.s).k).map(x => x.id))];
  S.cur = null; if (!c.bank) mark(c.d, c.i); else save();
  show(`<div class="wrap nar stack"><h1>${c.name}: خلصت</h1><p style="font-size:20px">${r} من ${a.length} صح.</p>${bad.length ? `<h2>${idN(bad.length)} ترجع لك في المراجعة</h2><ul class="list">${bad.map(i => `<li><b>${IDEAS[i].name}</b><br><span class="mut">${IDEAS[i].rule}</span></li>`).join('')}</ul>` : '<p>ما فيه فكرة تحتاج إعادة من هذا الجزء.</p>'}${after(c)}</div>`); bindAfter(c);
}
/* بعد كل جزء: راحة أو الجزء اللي بعده */
const after = c => { if (c.bank) return '<button class="go" id="af">رجوع</button>'; const b = blocks(S, c.d), n = b[c.i + 1]; return dayDone(c.d) ? '<button class="go" id="af">شوف ملخص اليوم</button>' : `<div class="act"><button class="go" id="af">${n && n[0] === 'br' ? `خذ راحة ${n[2]} دقائق` : n ? 'التالي: ' + n[1] : 'رجوع لليوم'}</button><button class="txt" id="bd">رجوع لليوم</button></div>`; };
function bindAfter(c) { $('#bd') && ($('#bd').onclick = () => { route(); dayView(c.d); }); $('#af').onclick = () => { if (c.bank) return route(); const b = blocks(S, c.d), n = b[c.i + 1]; if (dayDone(c.d) || !n) { route(); return dayView(c.d); } n[0] === 'br' ? rest(c.d, c.i + 1) : openB(c.d, c.i + 1); }; }
function rest(d, i) {
  stop(); const end = Date.now() + blocks(S, d)[i][2] * 6e4, nx = blocks(S, d)[i + 1];
  show(`<div class="wrap nar stack" style="text-align:center"><h1>راحة</h1><p style="margin-inline:auto;font-size:19px">قم من مكانك واشرب ماء. لو قدرت خل الجوال بعيد، الراحة تنفع أكثر بدون شاشة.</p><p class="big" id="t" style="margin-inline:auto"></p><button class="go" id="g">كمّل: ${nx[1]}</button></div>`);
  const f = () => { const l = Math.max(0, (end - Date.now()) / 1000); if (!$('#t')) return stop(); $('#t').innerHTML = mmss(l); if (!l) stop(); }; f(); tick = setInterval(f, 500); $('#g').onclick = () => openB(d, i + 1);
}

/* ===== الاختبار بالوقت ===== */
function exam() {
  const c = S.cur; if (!c.on) {
    show(`<div class="wrap nar stack"><h1>${c.name}</h1><p style="font-size:19px">${qs(c.items.length)} في ${Math.round(c.left / 60)} دقيقة، نفس سرعة الاختبار الحقيقي (دقيقة تقريبًا لكل سؤال). بدون آلة حاسبة، والورقة والقلم مسموحة.</p><p>التصحيح والشرح يطلعون في الأخير. إذا علقت في سؤال أكثر من دقيقة ونص، تجاوزه وارجع له.</p><div class="act"><button class="go" id="g">ابدأ الوقت</button><button id="ex">مو الحين</button></div></div>`);
    $('#g').onclick = () => { c.on = 1; save(); exam(); }; $('#ex').onclick = () => { S.cur = null; exit(); }; return;
  }
  const it = c.items[c.p], q = makeQ(it.id, it.s), un = c.items.filter(x => x.r === undefined).length;
  show(`<div class="run"><div class="row sp"><b>سؤال ${c.p + 1} من ${c.items.length}</b><span class="time" id="t" role="timer"></span></div><div class="prog"><i style="width:${pct(c.p + 1, c.items.length)}%"></i></div>${qBody(q)}${opts(q, it.r)}
  <div class="act"><button id="pv"${c.p ? '' : ' disabled'}>السابق</button>${c.p < c.items.length - 1 ? '<button class="pri" id="nx">التالي</button>' : ''}<button class="${c.p === c.items.length - 1 ? 'go' : 'txt'}" id="fn">إنهاء وتصحيح</button></div><p class="mut sm" id="un" style="margin-top:12px">${un ? `باقي ${qs(un)} بدون إجابة.` : 'جاوبت على كل الأسئلة.'}</p></div>`);
  const f = () => { const e = $('#t'); if (!e) return stop(); e.innerHTML = mmss(c.left); e.classList.toggle('low', c.left < 120); }; f(); stop(); tick = setInterval(() => { c.left--; if (c.left <= 0) { stop(); toast('انتهى الوقت.'); return grade(); } if (c.left % 5 === 0) save(); f(); }, 1000);
  on('.opts button', e => { it.r = +e.dataset.i; save(); app.querySelectorAll('.opts button').forEach((b, i) => b.classList.toggle('sel', i === it.r)); const u = c.items.filter(x => x.r === undefined).length; $('#un').textContent = u ? `باقي ${qs(u)} بدون إجابة.` : 'جاوبت على كل الأسئلة.'; });
  const mv = n => { c.p += n; save(); exam(); }; $('#pv').onclick = () => mv(-1); $('#nx') && ($('#nx').onclick = () => mv(1));
  $('#fn').onclick = () => { const u = c.items.filter(x => x.r === undefined).length; if (u && !$('#fn').dataset.y) { $('#fn').dataset.y = 1; $('#fn').textContent = `باقي ${qs(u)}. اضغط مرة ثانية للإنهاء`; return; } grade(); };
}
function grade() {
  stop(); const c = S.cur, rs = c.items.map(x => { const q = makeQ(x.id, x.s), ok = x.r === q.k; score(x.id, ok, x.s, x.r === undefined ? -1 : x.r, c.d); return { x, q, ok }; }), sec = f => rs.filter(o => IDEAS[o.x.id].sec === f), bad = rs.filter(o => !o.ok), g = a => a.filter(o => o.ok).length, md = {};
  rs.forEach(o => { const m = MOD[IDEAS[o.x.id].mod].t; md[m] = md[m] || [0, 0]; md[m][1]++; if (o.ok) md[m][0]++; }); const weak = Object.entries(md).filter(([, v]) => v[0] / v[1] < .6).sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1]);
  S.tests.push({ k: c.bank ? 'bank' : c.k, d: c.d, r: g(rs), n: rs.length, q: [g(sec('q')), sec('q').length], v: [g(sec('v')), sec('v').length], sec: Math.round(rs.length * 62.5 - c.left), at: Date.now(), bad: [...new Set(bad.map(o => o.x.id))] }); if (S.tests.length > 80) S.tests.shift(); S.cur = null; if (!c.bank) mark(c.d, c.i); else save();
  show(`<div class="wrap nar stack"><h1>${g(rs)} من ${rs.length} صح</h1><p style="font-size:19px">الكمي ${g(sec('q'))} من ${sec('q').length}، واللفظي ${g(sec('v'))} من ${sec('v').length}. الوقت المستخدم ${dur(Math.max(1, Math.round((rs.length * 62.5 - c.left) / 60)))}.</p><p class="mut">هذا عدد إجاباتك الصحيحة، مو درجة قياس. قياس يحسب الدرجة بمقارنتك بباقي المختبرين.</p>
  ${weak.length ? `<h2>وين تركز</h2><ul>${weak.slice(0, 5).map(([m, v]) => `<li>${m}: ${v[0]} من ${v[1]}</li>`).join('')}</ul>` : ''}
  ${bad.length ? `<h2>الأسئلة اللي راحت عليك</h2><ul class="list">${bad.map(o => `<li><details><summary>${IDEAS[o.x.id].name}</summary>${qBody(o.q, true)}${opts(o.q, o.x.r, true)}<div class="fb ${o.x.r === undefined ? 'unk' : 'bad'}">${why(o.q, o.x.r === undefined ? -1 : o.x.r)}</div></details></li>`).join('')}</ul>` : ''}${after(c)}</div>`); bindAfter(c);
}

/* ===== ملخص الأسبوع والإغلاق ===== */
function summary(d, i) {
  const ids = []; for (let k = Math.max(1, d - 5); k < d; k++) { const p = S.plan[k]; if (p && p.q) ids.push(...MOD[p.q].ideas); } for (let k = Math.max(1, d - 5); k < d; k++) { const p = S.plan[k]; if (p && p.v) ids.push(...MOD[p.v].ideas); } const l = [...new Set(ids)];
  show(`<div class="wrap nar stack"><h1>ملخص أفكار الأسبوع</h1><p style="font-size:18px">اقرأ اسم الفكرة وحاول تقول قاعدتها من ذاكرتك قبل ما تفتحها. اللي ما تذكرته علّم عليه ويجيك أول واحد في المراجعة.</p><ul class="list">${l.map(k => `<li><details><summary>${IDEAS[k].name}</summary><p class="rule">${IDEAS[k].rule}</p><p><b>الفخ:</b> ${IDEAS[k].trap}</p><button data-f="${k}">ما تذكرتها</button></details></li>`).join('')}</ul><button class="go" id="g">خلصت الملخص</button></div>`);
  on('[data-f]', e => { const x = S.ideas[e.dataset.f] = S.ideas[e.dataset.f] || { r: 0, w: 0 }; x.b = 0; x.due = d; save(); e.disabled = true; e.textContent = 'تجيك في المراجعة'; }); $('#g').onclick = () => { mark(d, i); openB(d, i + 1); };
}
function closeDay(d, i) {
  const lg = S.log[d] || { q: 0, r: 0 }, w = [...new Set(S.tw[d] || [])];
  show(`<div class="wrap nar stack"><h1>إغلاق اليوم ${d}</h1><p style="font-size:20px">${lg.q ? `حليت ${qs(lg.q)}، ${pct(lg.r, lg.q)}% منها صح.` : 'ما حليت أسئلة اليوم.'}</p>${w.length ? `<h2>أفكار غلطت فيها اليوم</h2><ul class="list">${w.map(k => `<li><b>${IDEAS[k].name}</b><br>${IDEAS[k].trap}</li>`).join('')}</ul>` : ''}
  <fieldset style="border:0;padding:0;margin:0"><legend style="padding:0;margin-bottom:8px"><h2>كيف كان اليوم عليك؟</h2></legend><div class="chips">${['خفيف', 'مناسب', 'ثقيل'].map((t, k) => `<label><input type="radio" name="fl" id="fl${k}" value="${k}"${(S.feel || {})[d] === k ? ' checked' : ''}>${t}</label>`).join('')}</div></fieldset><p id="fn" role="status"></p>
  <button class="go" id="g">${w.length ? `أعد ${idN(Math.min(8, w.length))} بأسئلة جديدة ثم أقفل اليوم` : 'أقفل اليوم'}</button>${w.length ? '<button class="txt" id="sk">أقفل بدون إعادة</button>' : ''}</div>`);
  app.querySelectorAll('[name=fl]').forEach(e => e.onchange = () => { S.feel = S.feel || {}; S.feel[d] = +e.value; save(); $('#fn').textContent = +e.value === 2 ? (S.feel[d - 1] === 2 ? 'يومين ثقيلة ورا بعض. بكرة استخدم النسخة القصيرة من صفحة اليوم، ما بيأثر على الخطة.' : 'طبيعي في البداية. إذا تكرر، فيه نسخة أقصر لكل يوم في صفحته.') : ''; });
  $('#g').onclick = () => { const it = build(S, d, 'cl'); if (!it.length) { mark(d, i); route(); return dayView(d); } startQ({ d, i, k: 'cl', name: 'إعادة أخطاء اليوم', mode: 'learn', items: it }); }; $('#sk') && ($('#sk').onclick = () => { mark(d, i); route(); dayView(d); });
}

/* ===== أسئلة سابقة من مصدرها ===== */
const SRC = { os: ['النموذج التجريبي العلمي من قياس', 'https://media.etec.gov.sa/media/wu5lwhvf/%D8%A7%D8%AE%D8%AA%D8%A8%D8%A7%D8%B1-%D8%A7%D9%84%D9%82%D8%AF%D8%B1%D8%A7%D8%AA-%D8%A7%D9%84%D8%B9%D8%A7%D9%85%D8%A9-%D8%A7%D9%84%D8%B9%D9%84%D9%85%D9%8A-%D8%A7%D8%AE%D8%AA%D8%A8%D8%A7%D8%B1-%D8%AA%D8%AC%D8%B1%D9%8A%D8%A8%D9%8A.pdf', 'رسمي'], on: ['النموذج التجريبي النظري من قياس', 'https://media.etec.gov.sa/media/u1rjvsaq/%D8%A7%D8%AE%D8%AA%D8%A8%D8%A7%D8%B1-%D8%A7%D9%84%D9%82%D8%AF%D8%B1%D8%A7%D8%AA-%D8%A7%D9%84%D8%B9%D8%A7%D9%85%D8%A9-%D8%A7%D9%84%D9%86%D8%B8%D8%B1%D9%8A-%D8%A7%D8%AE%D8%AA%D8%A8%D8%A7%D8%B1-%D8%AA%D8%AC%D8%B1%D9%8A%D8%A8%D9%8A.pdf', 'رسمي'], t10: ['10 أسئلة من تجميعات الورقي، ديسمبر 2026', 'https://abdihqt.com/blog/tajmeeat-qudrat-warqi-alkhamis-10-december-2026', 'محلولة، من موقع أبدع'], war: ['تجميعات الورقي في موقع أبدع', 'https://abdihqt.com/qudrat/warqi', 'مجموعة كبيرة'], dal: ['تجميعات القدرات 1448 في موقع دال', 'https://dalqdrat.com/blog/qudrat-collections-1448', 'جزء مجاني وجزء باشتراك'], oth: ['مصدر ثاني عندي (كتاب أو تطبيق)', '', ''] };
function past(d, i) {
  const o = S.track === 's' ? 'os' : 'on', rec = d === 30 ? [o] : d === 6 ? ['t10', 'dal'] : d === 24 ? [S.track === 's' ? 'on' : 'os', 'war'] : ['war', 'dal'], li = k => `<li><a href="${SRC[k][1]}" target="_blank" rel="noopener"><b>${SRC[k][0]}</b></a><br><span class="mut sm">${SRC[k][2]}</span></li>`;
  show(`<div class="wrap nar stack"><h1>أسئلة اختبارات سابقة</h1><p style="font-size:18px">${d === 30 ? 'حل النموذج الرسمي بورقة وقلم وبدون آلة حاسبة.' : 'افتح المصدر وحل 15 إلى 20 سؤال بنفسك قبل ما تشوف الحل.'} اسأل نفسك بعد كل سؤال: أي فكرة من أفكاري هذي؟ بعدها سجل نتيجتك هنا عشان تدخل في خطتك.</p><ul class="list">${rec.map(li).join('')}</ul><details><summary>كل المصادر</summary><ul class="list">${Object.keys(SRC).filter(k => SRC[k][1]).map(li).join('')}</ul></details>
  <form id="pf" class="panel stack"><h2>سجّل نتيجتك</h2><div><label for="sr">المصدر</label><select id="sr">${Object.keys(SRC).map(k => `<option value="${k}"${k === rec[0] ? ' selected' : ''}>${SRC[k][0]}</option>`).join('')}</select></div><div class="row" style="flex-wrap:nowrap"><div style="flex:1"><label for="pn">كم سؤال حليت</label><input id="pn" type="number" inputmode="numeric" min="1" max="200" required></div><div style="flex:1"><label for="pr">كم صح</label><input id="pr" type="number" inputmode="numeric" min="0" max="200" required></div></div>
  <fieldset style="border:0;padding:0;margin:0"><legend style="padding:0;margin-bottom:8px;font-weight:500">المواضيع اللي غلطت فيها</legend><div class="chips">${[...mods(S.track, true), ...mods(S.track, false).filter(m => !['v14', 'v15'].includes(m.id))].map(m => `<label class="sm"><input type="checkbox" id="c${m.id}" value="${m.id}">${m.t}</label>`).join('')}</div></fieldset><p id="pe" role="alert" style="color:var(--no);font-weight:700"></p><button class="go">احفظ وكمّل</button></form><button class="txt" id="sk">ما حليت منها اليوم</button></div>`);
  const done = () => { mark(d, i); const n = blocks(S, d)[i + 1]; n ? openB(d, i + 1) : (route(), dayView(d)); };
  $('#pf').onsubmit = e => { e.preventDefault(); const n = +$('#pn').value, r = +$('#pr').value; if (r > n) { $('#pe').textContent = 'عدد الصح أكبر من عدد الأسئلة.'; return; } const t = [...app.querySelectorAll('#pf [type=checkbox]:checked')].map(x => x.value); S.past.push({ d, s: $('#sr').value, n, r, t }); t.forEach(k => MOD[k].ideas.forEach(id => { const x = S.ideas[id] = S.ideas[id] || { r: 0, w: 0 }; x.b = 0; x.due = d; x.w++; })); save(); toast(t.length ? 'انحفظت، والمواضيع اللي علمتها تجيك في المراجعات الجاية.' : 'انحفظت.'); done(); }; $('#sk').onclick = done;
}
function tips(d, i) { show(`<div class="wrap nar stack"><h1>ليلة الاختبار ويومه</h1><h2>الليلة</h2><ul style="font-size:18px" class="stack"><li>لا تفتح موضوع جديد. مر على قواعد "أخطائي" بس.</li><li>جهّز الهوية وموقع المركز ووقت الطريق.</li><li>نم بدري. النوم يثبت اللي ذاكرته، والسهر يضعف تركيزك.</li></ul><h2>في القاعة</h2><ul style="font-size:18px" class="stack"><li>عندك دقيقة تقريبًا لكل سؤال. اللي يعلق معك تجاوزه وارجع له.</li><li>لا تترك سؤال بدون إجابة في آخر القسم، استبعد خيارين واختر.</li><li>في الكمي جرّب الخيارات إذا كان الحل المباشر طويل.</li><li>في اللفظي الجواب من النص والجملة، مو من معلوماتك.</li></ul><p class="mut">تأكد من تعليمات المركز وموعدك من <a href="https://etec.gov.sa/ar/centers/qiyas" target="_blank" rel="noopener">موقع قياس</a>.</p><button class="go" id="g">خلصت الخطة</button></div>`); $('#g').onclick = () => { mark(d, i); route(); dayView(d); }; }

/* ===== تدريب حر ===== */
function bank() {
  const m = q => mods(S.track, q).map(x => `<option value="${x.id}">${x.t}</option>`).join('');
  show(`<div class="wrap nar stack"><h1>تدريب حر</h1><p class="mut" style="font-size:18px">غير مربوط بالأيام. الأسئلة تتغير أرقامها وشكلها كل مرة، وأخطاؤك هنا تدخل في مراجعاتك.</p><p><a href="#videos">مقاطع شرح لكل فكرة</a>، إذا تبي تراجع الشرح قبل ما تتدرب.</p><form id="bf" class="panel stack"><div><label for="bm">الموضوع</label><select id="bm"><option value="weak">أضعف أفكاري</option><option value="hot">الأفكار اللي تتكرر في التجميعات</option><option value="mix">قسم كامل مخلوط مثل الاختبار (24 سؤال)</option><optgroup label="الكمي">${m(true)}</optgroup><optgroup label="اللفظي">${m(false)}</optgroup></select></div><div><label for="bn">عدد الأسئلة</label><select id="bn"><option>10</option><option>15</option><option>20</option><option>30</option></select></div><fieldset style="border:0;padding:0;margin:0"><legend style="padding:0;margin-bottom:6px;font-weight:500">الطريقة</legend><div class="chips"><label><input type="radio" name="bk" id="bk1" value="learn" checked>شرح بعد كل سؤال</label><label><input type="radio" name="bk" id="bk2" value="exam">بالوقت والتصحيح في الأخير</label></div></fieldset><button class="go">ابدأ</button></form></div>`);
  $('#bf').onsubmit = e => { e.preventDefault(); const v = $('#bm').value, n = +$('#bn').value, u = new Set(); let it; const okT = i => !(S.track === 'n' && MOD[IDEAS[i].mod].cat === 'al'); if (v === 'mix') it = section(S, u, freshPass(S, 1)[0]); else if (v === 'hot') it = weave(many(S, [...HOT].filter(okT), n, u)); else if (v === 'weak') { const w = Object.keys(S.ideas).filter(i => S.ideas[i].w && okT(i)).sort((a, b) => S.ideas[a].b - S.ideas[b].b || S.ideas[b].w - S.ideas[a].w).slice(0, 10); if (!w.length) return toast('ما عندك أخطاء مسجلة للحين. اختر موضوع ثاني.'); it = weave(many(S, w, n, u)); } else it = MOD[v].cat === 'r' ? freshPass(S, Math.ceil(n / 4)).flatMap(p => passage(S, p)).slice(0, n) : MOD[v].q ? weave(many(S, MOD[v].ideas, n, u)) : many(S, MOD[v].ideas, n, u); startQ({ d: Math.min(S.day, 30), bank: 1, name: $('#bm').selectedOptions[0].textContent, mode: document.querySelector('[name=bk]:checked').value, items: it }); };
}

/* ===== مقاطع الشرح ===== */
function videos() {
  const sec = q => mods(S.track, q).filter(m => !['v14', 'v15'].includes(m.id)).map(m => `<li><details><summary>${m.t}</summary>${VMOD[m.id] ? vRow(VMOD[m.id], 'درس عن الموضوع كامل') : ''}${m.ideas.map(i => `<section class="vi"><div class="row sp"><h3>${IDEAS[i].name}</h3><button class="txt sm" data-try="${i}">جرّبني عليها</button></div>${VID[i].map(x => vRow(x)).join('')}</section>`).join('')}</details></li>`).join('');
  show(`<div class="wrap nar stack"><h1>مقاطع الشرح</h1><p style="font-size:18px">لكل فكرة في الخطة مقطع أو اثنين من يوتيوب، كلها عن القدرات. ابدأ بالأول لأنه غالبًا أقصر، والثاني إذا بغيت زيادة. وبعد المقطع حل عليه أسئلة على طول، لأن المشاهدة لحالها تنتسى.</p><h2>الكمي</h2><ul class="list">${sec(true)}</ul><h2>اللفظي</h2><ul class="list">${sec(false)}</ul><p class="mut sm">المقاطع ملك قنواتها. لو لقيت مقطع محذوف، خذ الثاني اللي تحته.</p></div>`);
  on('[data-try]', e => startQ({ d: Math.min(S.day, 30), bank: 1, name: IDEAS[e.dataset.try].name, mode: 'learn', items: weave(many(S, [e.dataset.try], 5, new Set())) }));
}

/* ===== أخطائي ===== */
function mistakes() {
  const l = Object.keys(S.wr).filter(i => IDEAS[i]).sort((a, b) => (S.ideas[a] || { b: 0 }).b - (S.ideas[b] || { b: 0 }).b || S.wr[b].n - S.wr[a].n), op = l.filter(i => (S.ideas[i] || { b: 0 }).b < 3), cl = l.length - op.length;
  show(`<div class="wrap nar stack"><h1>أخطائي</h1>${!l.length ? '<p style="font-size:18px">فاضي للحين. كل سؤال تغلط فيه ينحفظ هنا مع سببه، ويطلع من القائمة لما تجاوب فكرته صح في أكثر من يوم.</p>' : `<p style="font-size:18px">${op.length ? `${idN(op.length)} مفتوحة` : 'ما فيه أفكار مفتوحة'}${cl ? `، و${cl} انقفلت بعد ما جاوبتها صح في أيام مختلفة` : ''}.</p>${op.length ? '<button class="go" id="all">درّبني على الأخطاء المفتوحة</button>' : ''}<ul class="list">${op.map(i => `<li><details data-m="${i}"><summary>${IDEAS[i].name} <span class="mut sm" style="margin-inline-start:8px;font-weight:400">${S.wr[i].n > 1 ? `غلطت فيها ${cnt(S.wr[i].n, ['مرات', 'مرة', 'مرة', 'مرتين'])}` : ''}</span></summary><div></div></details></li>`).join('')}</ul>`}</div>`);
  app.querySelectorAll('[data-m]').forEach(e => e.ontoggle = () => { if (!e.open || e.dataset.f) return; e.dataset.f = 1; const i = e.dataset.m, w = S.wr[i], q = makeQ(i, w.s); e.lastElementChild.innerHTML = `<p class="trap"><b>الفخ:</b> ${IDEAS[i].trap}</p><h3 style="margin-top:14px">آخر سؤال غلطت فيه</h3>${qBody(q, true)}${opts(q, w.c, true)}<div class="fb bad">${why(q, w.c)}</div><div class="act"><button class="pri">5 أسئلة جديدة على هذي الفكرة</button></div>`; e.querySelector('.act button').onclick = () => go([i], 5, IDEAS[i].name); });
  const go = (ids, n, name) => startQ({ d: Math.min(S.day, 30), bank: 1, name, mode: 'learn', items: weave(many(S, ids, n, new Set())) }); $('#all') && ($('#all').onclick = () => go(op.slice(0, 12), Math.min(20, op.length * 2), 'تدريب على أخطائي'));
}

/* ===== مستواي ===== */
function level() {
  const bar = m => { const t = m.ideas.reduce((a, i) => a + (S.ideas[i] ? S.ideas[i].r + S.ideas[i].w : 0), 0), v = Math.round(mastery(S, m.id) * 100), nw = !t, st = nw ? (S.lv[m.id] === 2 ? 'ثابت من قبل' : S.lv[m.id] === 1 ? 'نتذكر بعضه' : 'جاي في الخطة') : v >= 75 ? 'قوي' : v >= 50 ? 'متوسط' : 'يحتاج شغل'; return `<li><span>${m.t}</span><span class="mut sm">${st}</span><span class="t"><i class="${nw ? '' : v >= 75 ? 'g' : v < 50 ? 'z' : ''}" style="width:${nw ? (S.lv[m.id] || 0) * 45 : Math.max(4, v)}%"></i></span></li>`; }, tq = Object.values(S.log).reduce((a, x) => [a[0] + x.r, a[1] + x.q], [0, 0]), ts = S.tests.filter(t => ['sec', 'mock', 'ex'].includes(t.k));
  show(`<div class="wrap stack"><h1>مستواي</h1><p style="font-size:18px">${tq[1] ? `حليت ${qs(tq[1])}، ${pct(...tq)}% صح.` : 'الأشرطة هنا من تحديد المستوى. تتحرك مع إجاباتك.'} ${S.re ? `آخر مرة تعدلت الخطة بعد مراجعة اليوم ${S.re}.` : ''}</p><div class="cols"><section style="margin-bottom:28px"><h2>الكمي</h2><ul class="lv">${mods(S.track, true).map(bar).join('')}</ul></section><section><h2>اللفظي</h2><ul class="lv">${mods(S.track, false).map(bar).join('')}</ul></section></div>
  ${ts.length ? `<h2>اختباراتك بالوقت</h2><div class="scroll"><table><thead><tr><th>اليوم</th><th>النوع</th><th>الصح</th><th>النسبة</th></tr></thead><tbody>${ts.slice(-12).reverse().map(t => `<tr><td>${t.d}</td><td>${{ sec: 'قسم 24 سؤال', mock: 'محاكي كامل', ex: 'اختبار اليوم' }[t.k]}</td><td>${t.r} من ${t.n}</td><td>${pct(t.r, t.n)}%</td></tr>`).join('')}</tbody></table></div>` : ''}
  <div class="panel"><h2>تعديل الخطة</h2><p style="margin-top:6px">الأيام الباقية يعاد ترتيبها لوحدها بعد كل مراجعة أسبوعية. تقدر تسويها الحين إذا حسيت الترتيب ما يناسبك.</p><button id="rp">أعد ترتيب الأيام الباقية</button></div></div>`);
  $('#rp').onclick = () => { if (S.day > 27) return toast('ما بقي أيام دروس تترتب.'); const f = any(S.day) ? S.day + 1 : S.day; makePlan(S, f); S.re = S.day; if (S.cur && S.cur.d >= f) S.cur = null; save(); toast('ترتبت الأيام الباقية حسب مستواك الحين.'); level(); };
}

/* ===== حسابي ===== */
function me() {
  show(`<div class="wrap nar stack"><h1 id="mn"></h1><p style="font-size:18px">${S.track === 's' ? 'المسار العلمي' : 'المسار النظري'}. الحفظ على هذا المتصفح بس.</p><div class="panel stack"><h2>نقل الحفظ لجهاز ثاني</h2><p>انسخ الرمز وأرسله لنفسك، وافتح الموقع من الجهاز الثاني واختر "عندي رمز نقل". انسخه من فترة لفترة كنسخة احتياطية.</p><button class="go" id="cp">نسخ رمز النقل</button><textarea id="cd" rows="3" dir="ltr" readonly aria-label="رمز النقل" hidden></textarea><button class="txt" id="im">استرجاع من رمز</button></div>
  <div class="panel stack"><h2>شكل الأرقام</h2><p>نموذج قياس مكتوب بأرقام <bdo dir="rtl">١٢٣</bdo>، فخلها كذا عشان تتعود عينك. اتجاه القراءة من اليمين في الحالتين.</p><div class="chips"><label><input type="radio" name="dg" id="dga" value="ar"${DB.dg === 'en' ? '' : ' checked'}>مثل الاختبار</label><label><input type="radio" name="dg" id="dge" value="en"${DB.dg === 'en' ? ' checked' : ''}>أرقام إنجليزية</label></div></div>
  <div class="panel stack"><h2>المسار</h2><p>النظري ما فيه جبر، وثلاثة أرباعه لفظي. التغيير يعيد ترتيب الأيام الباقية.</p><button id="tr">غيّره إلى ${S.track === 's' ? 'النظري' : 'العلمي'}</button></div>
  <div class="row"><button class="pri" id="out">تبديل المستخدم</button><button class="txt" id="rs">ابدأ من جديد</button></div></div>`);
  $('#mn').textContent = S.name; app.querySelectorAll('[name=dg]').forEach(e => e.onchange = () => { DB.dg = e.value; save(); digits(); me(); }); $('#cp').onclick = async () => { const t = await pack(), a = $('#cd'); a.value = t; a.hidden = false; try { await navigator.clipboard.writeText(t); toast('تم نسخ الرمز.'); } catch (e) { a.focus(); a.select(); toast('ما قدرنا ننسخه تلقائيًا. انسخه من المربع.'); } };
  $('#im').onclick = importView; $('#out').onclick = () => { save(); history.replaceState(null, '', '#today'); login(); }; $('#tr').onclick = () => { S.track = S.track === 's' ? 'n' : 's'; S.cur = null; if (S.dx) S.dx = null; if (S.plan && S.day < 29) makePlan(S, any(S.day) ? S.day + 1 : S.day); save(); me(); toast('تغير المسار.'); };
  $('#rs').onclick = e => { const b = e.currentTarget; if (!b.dataset.y) { b.dataset.y = 1; b.textContent = `اضغط مرة ثانية لمسح تقدم ${S.name} كله`; return; } S = fresh(S.name, S.track); save(); location.hash = 'today'; };
}

/* ===== كيف تقرأ المسألة ===== */
const howRead = () => { const l = (e, t) => `<li><span class="hx">${M(e)}</span><span>${t}</span></li>`; return `<ul class="how">
  ${l('9 − 4 + 2', 'ابدأ من اليمين: تسعة، ناقص أربعة، زائد اثنين. مو من اليسار مثل الإنجليزي.')}
  ${l(`8 − 3 ≠ 3 − 8`, 'الاتجاه يفرق في الطرح والقسمة. الأولى ثمانية ناقص ثلاثة، ولو قرأتها بالعكس يتغير الجواب.')}
  ${l(`${N(-5)} + 7`, 'العلامة تخص العدد اللي بعدها على يسارها. هنا الخمسة سالبة والسبعة موجبة.')}
  ${l(`${P(2, 3)} = 2 × 2 × 2`, 'الأس هو الرقم الصغير فوق على يسار العدد: اثنين أس ثلاثة.')}
  ${l(`3${R(16)} = 3 × 4`, 'الجذر مفتوح لليسار، والعدد اللي على يمينه مضروب فيه.')}
  ${l(`${F(3, 4)} من 20`, 'الكسر: البسط فوق والمقام تحت.')}</ul>`; };
function howView(next) {
  show(`<div class="wrap nar stack"><h1>كيف تقرأ المسألة في القدرات</h1><p style="font-size:19px">أرقام الاختبار واتجاهه عربي، من اليمين لليسار. خذ نصف دقيقة هنا قبل الأسئلة، لأن القراءة بالعكس تغيّر الجواب.</p>${howRead()}<p class="mut">وفي أسئلة المقارنة: القيمة الأولى على اليمين والثانية على اليسار. تلقى هذي الصفحة في "الدليل" متى ما احتجتها.</p><button class="go" id="hg">واضح، ابدأ</button></div>`);
  $('#hg').onclick = () => { S.hr = 1; save(); next(); };
}

/* ===== الدليل ===== */
function about() {
  show(`<div class="wrap nar stack"><h1>الدليل</h1>
  <h2>كيف تقرأ المسألة في القدرات</h2>${howRead()}<p class="mut sm">مأخوذ من طريقة كتابة المسائل في النموذج التجريبي لقياس: أرقام ١٢٣، والمسألة من اليمين، والأس على يسار العدد، والقيمة الأولى في المقارنة على اليمين. لو طلعت لك الأرقام بشكل 123 فالاتجاه نفسه.</p>
  <h2>ليش الخطة بهذا الشكل</h2><ul class="list" style="font-size:18px">
  <li><b>موضوع واحد للشرح، ثم تدريب مخلوط.</b> في تجربة على 787 طالب، اللي خلطوا مسائل الرياضيات جابوا 61% في اختبار بعد شهر أو أكثر، مقابل 38% للي حلوا كل موضوع لحاله (<a href="https://ies.ed.gov/ncee/wwc/Study/88770" target="_blank" rel="noopener">Rohrer وزملاؤه، 2020</a>). فكل يوم له موضوع كمي واحد عشان ما تتشتت، وبعده تدريب يخلطه مع اللي قبله.</li>
  <li><b>اللفظي نوع واحد في اليوم.</b> في تحليل جمع 59 دراسة، الخلط نفع في الرياضيات، ومع الكلمات كان التركيز على نوع واحد أفضل (<a href="https://pubmed.ncbi.nlm.nih.gov/31556629/" target="_blank" rel="noopener">Brunmair وRichter، 2019</a>). فكل يوم له نوع لفظي واحد، والخلط بين الأنواع يجي في المراجعات الأسبوعية.</li>
  <li><b>شكل السؤال يتغير، مو الأرقام بس.</b> كل فكرة كمية لها 4 أشكال أو أكثر: مرة المجهول في الأول ومرة في الأخير، ومرة حالة تكسر النمط. وآخر كل درس خليط ما نقول لك فيه أي قاعدة تستخدم، لأن الاختبار ما يقول لك.</li>
  <li><b>أسئلة ومراجعات متباعدة بدل إعادة القراءة.</b> من عشر طرق مذاكرة، أخذت اختبار النفس وتوزيع المذاكرة أعلى تقييم، وأخذت إعادة القراءة والتظليل تقييم منخفض (<a href="https://pubmed.ncbi.nlm.nih.gov/26173288/" target="_blank" rel="noopener">Dunlosky وزملاؤه، 2013</a>). الفكرة ترجع لك بعد يوم، ثم 3، ثم 7، ثم 12.</li>
  <li><b>مثال محلول قبل السؤال للي ناسي.</b> الأمثلة المحلولة ترفع أداء الرياضيات (<a href="https://doi.org/10.1007/s10648-023-09745-1" target="_blank" rel="noopener">Barbieri وزملاؤها، 2023</a>)، وفايدتها أكبر للمبتدئ. عشان كذا الموضوع اللي تعرف بعضه يبدأ معك بسؤال مو بشرح.</li></ul>
  <p>وعشان كذا مقاطع اليوتيوب هنا قصيرة واختيارية وبعدها أسئلة. في <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3631699" target="_blank" rel="noopener">تجربتين من هارفارد</a>، اللي انقطعت محاضراتهم المصورة بأسئلة قل سرحانهم وتعلموا أحسن. <a href="#videos">كل المقاطع هنا</a>.</p>
  <p class="mut">الدراسات تدل على الطريقة الأفضل في المتوسط، وما تضمن درجة معينة. في <a href="https://nber.org/system/files/working_papers/w31853/w31853.pdf" target="_blank" rel="noopener">دراسة كبيرة</a> نفع الخلط في الاختبارات القريبة وما ظهر أثره آخر السنة، فالمراجعة المستمرة مهمة.</p>
  <h2>من وين الأسئلة</h2><p>أسئلة الموقع مكتوبة له، ومبنية على الأفكار اللي تتكرر في التجميعات، بأرقام وأشكال تتغير عشان تفهم الفكرة وما تحفظ الجواب. نصوص التجميعات نفسها ما ننسخها، وتلاقي روابطها في أيام المراجعة وهنا:</p><ul class="list">${Object.values(SRC).filter(s => s[1]).map(s => `<li><a href="${s[1]}" target="_blank" rel="noopener">${s[0]}</a> <span class="mut sm">${s[2]}</span></li>`).join('')}</ul>
  <h2>عن الاختبار</h2><div class="scroll"><table><tbody><tr><th>الأسئلة والوقت</th><td>120 سؤال في 125 دقيقة، 5 أقسام، بدون آلة حاسبة</td></tr><tr><th>العلمي</th><td>55% لفظي و45% كمي</td></tr><tr><th>النظري</th><td>75% لفظي و25% كمي، بدون جبر</td></tr><tr><th>الرسوم</th><td>الرقمي 150 ريال، والورقي 100 للتسجيل المبكر و150 للمتأخر</td></tr><tr><th>المحاولات</th><td>حتى 5 خلال 3 سنوات، منها 4 رقمية، وبينها شهر على الأقل</td></tr><tr><th>صلاحية الدرجة</th><td>5 سنوات</td></tr></tbody></table></div><p class="mut sm">المصدر: <a href="https://sidaf.sa/qudrat" target="_blank" rel="noopener">سدف</a> و<a href="https://saudipedia.com/%D8%A7%D8%AE%D8%AA%D8%A8%D8%A7%D8%B1-%D8%A7%D9%84%D9%82%D8%AF%D8%B1%D8%A7%D8%AA-%D8%A7%D9%84%D8%B9%D8%A7%D9%85%D8%A9" target="_blank" rel="noopener">سعوديبيديا</a>، ديسمبر 2026. راجع <a href="https://etec.gov.sa/ar/centers/qiyas" target="_blank" rel="noopener">موقع قياس</a> قبل الحجز.</p>
  <div class="panel"><h2>إذا تخرجت من أكثر من 5 سنوات</h2><p style="margin-top:6px">القبول الموحد للجامعات <a href="https://www.moe.gov.sa/ar/knowledgecenter/eservices/Pages/unified-admission.aspx" target="_blank" rel="noopener">يشترط ألا يمر على الثانوية أكثر من 5 سنوات</a> مع استثناءات. وبعض الجامعات عندها مسار للأقدم، مثل <a href="https://uqu.edu.sa/dar/382" target="_blank" rel="noopener">السنة التأهيلية في أم القرى</a>. اسأل الجهة اللي تبيها قبل ما تدفع رسوم الاختبار.</p></div></div>`);
}

if (DB.last && DB.u[DB.last]) enter(DB.u[DB.last]); else login();
}
