// البحث في قاعدة المنتجات: db/t فهرس الكلمات، db/r المنتجات، db/c الباركود، db/f أكل عام، db/kw6 مطاعم الكويت، db/v مفردات
const Db = (() => {
  const r1 = x => Math.round(x * 10) / 10, norm = s => toks(s).join(" ");
  const J = new Map(), get = f => { if (!J.has(f)) { J.set(f, fetch("db/" + f + ".json").then(r => { if (!r.ok) throw r.status; return r.json(); }).catch(e => { J.delete(f); throw e; })); if (J.size > 90) for (const k of J.keys()) if (/^[rt]\//.test(k)) { J.delete(k); break; } } return J.get(f); };
  const AR = { "أ": "ا", "إ": "ا", "آ": "ا", "ٱ": "ا", "ى": "ي", "ة": "ه", "ؤ": "و", "ئ": "ي", "ـ": "" }, one = w => w.length > 3 && /[^s]s$/.test(w) ? w.slice(0, -1) : w;
  const toks = s => [...new Set((s.replace(/[أإآٱىةؤئـ]/g, c => AR[c]).toLowerCase().normalize("NFKD").replace(/\p{M}/gu, "").replace(/['’]/g, "").replace(/ß/g, "ss").replace(/œ/g, "oe").replace(/ø/g, "o").replace(/æ/g, "ae").replace(/ı/g, "i").match(/[a-z0-9]+|[\u0621-\u064a]+/g) || []).map(w => w >= "\u0600" ? (w.startsWith("ال") && w.length > 4 ? w.slice(2) : w) : one(w)).filter(w => w.length > 1))];
  // ماركات الخليج المشهورة: كتابتها بالعربي = اسمها على العلبة
  const ALIAS = "برولايف=prolife,برو لايف=prolife,برو بفس=pro puffs,برو بفز=pro puffs,برو شيبس=pro chips,برو جريلز=pro grills,برو قريلز=pro grills,ريتش=rych,رايتش=rych,بترا=petra,بيترا=petra,جودلي=goodly,برو بار=pro bar,تراي ون=try one,المراعي=almarai,مراعي=almarai,كي دي دي=kdd,كدد=kdd,كي دي سي=kdc,ليز=lays,لوزين=lusine,لوزن=lusine,السعودية=saudia,نادك=nadec,ندك=nadec,الصافي=al safi,الصافي دانون=al safi danone,امريكانا=americana,سنيوره=siniora,خزان=khazan,ساديا=sadia,دو=doux,الكبير=al kabeer,بوك=puck,كيري=kiri,كرافت=kraft,لافاش كيري=laughing cow,البقره الضاحكه=laughing cow,كيلوقز=kellogg,كيلوجز=kellogg,كويكر=quaker,نستله=nestle,نسكافيه=nescafe,فيتنس=fitness nestle,برينجلز=pringles,برنقلز=pringles,شيتوس=cheetos,دوريتوس=doritos,جالكسي=galaxy,جلاكسي=galaxy,كادبوري=cadbury,كندر=kinder,باونتي=bounty,مارس=mars,تويكس=twix,كيندر=kinder,هاريبو=haribo,لوتس=lotus biscoff,ريد بول=red bull,ردبول=red bull,بيبسي=pepsi,كوكاكولا=coca cola,كوكا كولا=coca cola,سفن اب=7up,سبرايت=sprite,راني=rani,سن توب=suntop,فيمتو=vimto,تانج=tang,هاينز=heinz,قودي=goody,جودي=goody,لورباك=lurpak,انكور=anchor,ابو ولد=abu walad,ديمه=deemah,كورن فليكس=corn flake,كورنفليكس=corn flake,كويست=quest,فولفيل=fulfil,جريناد=grenade,قريناد=grenade,باربيلز=barebells,بيربلز=barebells,اوبتيموم=optimum nutrition,فاج=fage,فيلادلفيا=philadelphia,بريزيدون=president,المزرعه=almazraa,الوطنيه=alwatania,هرفي=herfy,البيك=albaik,كي اف سي=kfc,كنتاكي=kfc,ماكدونالدز=mcdonald,ماكدونالد=mcdonald,برجر كنج=burger king,برقر كنق=burger king,ستاربكس=starbucks,صب واي=subway,هرشيز=hershey,اوريو=oreo,نوتيلا=nutella".split(",").map(x => x.split("=")).sort((a, b) => b[0].length - a[0].length).map(([a, b]) => [new RegExp(`(^|\\s)و?${a.replace(/[أإآٱىةؤئـ]/g, c => AR[c])}(?=\\s|$)`, "g"), b]);
  const brands = q => { q = q.replace(/[أإآٱىةؤئـ]/g, c => AR[c]); for (const [a, b] of ALIAS) q = q.replace(a, "$1" + b); return q; };
  const hash = (w, n) => { let h = 0; for (const c of w) h = (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0; return h % n; };
  const open = s => { const b = atob(s), r = []; let i = -1, v = 0, m = 1; for (let j = 0; j < b.length; j++) { const c = b.charCodeAt(j); v += (c & 127) * m; if (c > 127) m *= 128; else { i += v + 1; r.push(i); v = 0; m = 1; } } return r; };
  let V = null; const vocab = async () => V ||= (await get("v")).split(" ");
  const SKIP = new Set("مال من ماركه نوع حق مع في the of with and by from brand".split(" "));
  // الكلمة ومرادفاتها: نفسها، وبالإنجليزي، ومثل نطقها، وبداية كلمة لسه تنكتب
  async function same(w, last) {
    const voc = await vocab(), r = new Map([[w, 1]]), ar = w >= "\u0600", put = (x, s) => { if (!(r.get(x) >= s)) r.set(x, s); };
    for (const en of Speech.english(w)) toks(en).forEach(x => put(x, .95));
    if (last && w.length > 2) { let n = 0; for (const x of voc) if (x.startsWith(w) && x !== w) { put(x, .8); if (++n > 11) break; } }
    if (!/\d/.test(w)) { const H = []; voc.forEach((x, i) => { if (x === w || x.length < 3 || ar && x >= "\u0600") return; const s = Speech.near(w, x); if (s > (ar ? 0 : .93)) H.push([x, s - i / 4e5]); }); H.sort((a, b) => b[1] - a[1]).slice(0, ar && r.size < 2 ? 8 : 4).forEach(([x, s]) => put(x, (ar ? .7 : .75) * s)); }
    return r;
  }
  async function posts(M) {               // رقم المنتج ← قوة التطابق
    const m = await get("m"), P = new Map(); await Promise.all([...M].map(async ([w, s]) => { const a = (await get("t/" + hash(w, m.sh)))[w]; if (a) for (const i of open(a)) if (!(P.get(i) >= s)) P.set(i, s); })); return P;
  }
  const food = ([n, k, p, c, f, u, g]) => { const G = g || 100, v = y => Math.round(y * G) / 100; return { n: n.slice(0, 90), u: u ? `\u2068${u}\u2069، ${r1(G)} غ` : `${r1(G)} غ`, g: G, k: r1(v(k)), p: r1(v(p)), c: r1(v(c)), f: r1(v(f)), src: "usda" }; };
  // أرقام غلط في المصدر: توست البروتين قيم الشريحة (26 غ) مكتوبة كأنها لـ 100 غ، وتأكدنا من موقع المطاحن. والباقي قيمه ناقصة وما ينعرض
  const FIX = { 6271003046195: [291.9, 24.62, 19.23, 10.38] }, BAD = new Set(["6277000103398", "6277000008365"]);
  const product = x => { const [bc, n, b, , , , , q] = x, [k, p, c, f] = FIX[bc] || x.slice(3, 7), g = q || 100, v = y => r1(y * g / 100), has = b && norm(n).includes(norm(b)); return { n: (b && !has ? n + " - " + b : n).slice(0, 90), u: (q ? "حصة " : "") + r1(g) + " غ", g, k: v(k), p: v(p), c: v(c), f: v(f), bc, src: "off", ...(Math.abs(k - 4 * p - 4 * c - 9 * f) > Math.max(18, k * .2) && { odd: 1 }) }; };
  const row = async i => { const m = await get("m"); return (await get("r/" + Math.floor(i / m.rows)))[i % m.rows]; };
  const words = q => { const W = toks(q).filter(w => !SKIP.has(w)); return W.length ? W : toks(q); };
  async function find(q, max = 20) {
    q = brands(q); const W = words(q); if (!W.length) return { items: [], foods: [], local: [] };
    const M = await Promise.all(W.map((w, i) => same(w, i === W.length - 1 && !/\s$/.test(q)))), P = await Promise.all(M.map(posts));
    const need = P.filter(p => p.size), S = []; let part = need.length < W.length;
    const meet = L => { const [a, ...o] = [...L].sort((x, y) => x.size - y.size), r = []; if (a) for (const [i, s] of a) { let t = s; for (const p of o) { const z = p.get(i); if (!z) { t = 0; break; } t += z; } if (t) r.push([i, t / L.length]); } return r; };
    let H = meet(need); if (!H.length && need.length > 1) { part = true; need.forEach((_, d) => H.push(...meet(need.filter((_, i) => i !== d)))); }
    const seen = new Set(); H = H.sort((a, b) => b[1] - a[1] - (Math.log2(a[0] + 2e3) - Math.log2(b[0] + 2e3)) * -.05).filter(([i]) => !seen.has(i) && seen.add(i));
    const top = await Promise.all(H.slice(0, max * 2).map(async ([i, s]) => { const x = await row(i), t = toks(x[1] + " " + x[2]); return { x, s: s + .35 * Math.min(1, W.length / t.length) - Math.log2(i + 2e3) * .05 }; }));
    const F = await foods(M), local = await kuwait(M); top.sort((a, b) => b.s - a.s); const names = new Set();
    return { items: top.filter(t => !BAD.has(t.x[0])).map(t => product(t.x)).filter(f => { const k = norm(f.n) + "|" + f.g + "|" + f.k; return !names.has(k) && names.add(k); }).slice(0, max), foods: F, local, part, total: H.length };
  }
  let T = null; async function foods(M) {
    T ||= (await get("f")).map(x => [x, toks(x[0]), toks(x[0].split(",")[0]).length]); const r = [];
    for (const [x, t, lead] of T) { let s = 0, ok = true, first = 0; M.forEach((m, j) => { let b = 0, at = 9; t.forEach((w, i) => { const z = m.get(w) || 0; if (z > b) { b = z; at = i; } }); if (!b) ok = false; s += b; if (at === 0) first = 1; }); if (ok) r.push([x, s / M.length + .5 * M.length / t.length + .25 * first + (first && lead === 1 && /, (raw|NFS|plain)/.test(x[0]) ? .3 : 0) - (/without|substitute|imitation|baby|infant/i.test(x[0]) ? .2 : 0) + (x[7] ? .06 : 0)]); }
    return r.sort((a, b) => b[1] - a[1]).slice(0, 8).map((z, i) => ({ ...food(z[0]), ...(!i && M.length < 3 && toks(z[0][0].split(",")[0]).length === 1 && /, (raw|NFS|plain)/.test(z[0][0]) && { basic: 1 }) }));
  }
  // مطاعم الكويت: كل كلمة لازم تركب على اسم الصنف أو المطعم
  const HOUSE = { luren: ["لورين", "لورين لورن luren lauren"], fida: ["فضة", "فضه فضا مطعم fida"], pick: ["Pick", "بيك بك pick"], ananas: ["Ananas", "اناناس انناس ananas"], lean: ["Lean", "لين lean"], balance: ["Balance Kitchen", "بالانس بالنس بلانس كيتشن balance kitchen"], locarb: ["LoCarb", "لوكارب لو كارب locarb"], lineupfit: ["LineUpFit", "لاين اب فت lineupfit"], naya: ["Naya", "نايا نايه نيا naya"], portion: ["Portion", "بورشن بورشين بورتشن portion"], mates: ["Mates", "ميتس مايتس ميتز mates"], jsmk: ["JSMK", "جسمك جيسمك jsmk jismik"], tryone: ["Try One", "صيداوي سيداوي seedawi tryone"], kisr: ["", "اكل كويتي اكلات كويتيه kuwaiti"] };
  let K = null; async function kuwait(M) {
    try { K ||= (await get("kw6")).map(x => [x, toks(x[0]), toks(x[1]), toks(HOUSE[x[2]][1] + " " + x[8])]); } catch { return []; } const r = [];
    M = M.map(m => { const w = [...m.keys()][0]; return /^و[ء-ي]{3}/.test(w) ? new Map([...m, [w.slice(1), .95]]) : m; });   // واو العطف
    const one = (m, t, last) => { let b = 0; for (const w of t) { b = Math.max(b, m.get(w) || 0); if (last && last.length > 2 && w.startsWith(last)) b = Math.max(b, .85); } return b > .74 ? b : 0; };
    const heardAs = (m, t) => { const w = [...m.keys()][0]; return w >= "\u0600" && w.length > 3 && t.some(x => x.length > 3 && Speech.near(w, x) > .9) ? .8 : 0; };   // أسماء إنجليزية بس
    const en = [...M.at(-1).keys()][0] < "\u0600"; for (const [x, a, e, h] of K) { let s = 0, ok = true, own = 0; M.forEach((m, i) => { const l = i === M.length - 1 && [...m.keys()][0], n = Math.max(one(m, a, l), one(m, e, l), a.some(w => w >= "\u0600") ? 0 : heardAs(m, e)), z = Math.max(n, .9 * one(m, h, l)); if (!z) ok = false; if (n) own = 1; s += z; }); if (ok) r.push([x, s / M.length + own * .4 * Math.min(1, M.length / a.length) + (M.some(m => h.includes([...m.keys()][0])) ? 1 : 0)]); }   // اسم المطعم بالضبط: أصنافه أول
    const whole = M.some(m => [...m.keys()][0].length > 2 && Object.values(HOUSE).some(h => toks(h[1]).includes([...m.keys()][0])));   // كتب اسم المطعم: قائمته كلها
    return r.sort((a, b) => b[1] - a[1]).slice(0, whole ? 250 : 15).map(([[a, e, at, k, p, c, f, g, , u]]) => ({ n: (en ? e : a).slice(0, 80) + (HOUSE[at][0] && ` (${en && { luren: "Luren", fida: "Fida" }[at] || HOUSE[at][0]})`), u: u || (g ? (at === "kisr" ? "" : "حصة ") + g + " غ" : "وجبة"), g, k, p, c, f, src: at }));
  }
  const code = async c => { const m = await get("m"), i = (await get("c/" + Number(c) % m.sh))[Number(c)]; return i == null ? null : product(await row(i)); };
  return { find, code, get, toks, house: at => HOUSE[at]?.[0] || "", shop: at => ["mates", "jsmk", "tryone"].includes(at) };
})();
