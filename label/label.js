// قراءة ملصق القيم الغذائية على الجهاز نفسه، والصورة ما تطلع منه.
// المحرك: PP-OCRv6 (Apache-2.0) مقصوص على الحروف اللاتينية والأرقام، وonnxruntime-web (MIT).
const at = f => new URL(f, import.meta.url).href;
let M;
export const boot = (say = () => {}) => M ||= (async () => {
  const ort = await import(at("ort.wasm.min.mjs")); ort.env.wasm.numThreads = 1; ort.env.wasm.wasmPaths = at("./"); ort.env.logLevel = "error";
  const size = { det: 9929594, rec: 12107400 }, all = size.det + size.rec, got = {};
  const pull = async k => {
    const r = await fetch(at(k + ".onnx")); if (!r.ok) throw r.status; const out = new Uint8Array(size[k]), rd = r.body.getReader(); let n = 0;
    for (;;) { const { done, value } = await rd.read(); if (done) break; out.set(value, n); n += value.length; got[k] = n; say(((got.det || 0) + (got.rec || 0)) / all); }
    if (n !== size[k]) throw "size"; return out;
  };
  const [d, r, chars] = await Promise.all([pull("det"), pull("rec"), fetch(at("chars.json")).then(x => x.json())]), o = { executionProviders: ["wasm"], graphOptimizationLevel: "all" };
  return { ort, det: await ort.InferenceSession.create(d, o), rec: await ort.InferenceSession.create(r, o), chars };
})().catch(e => { M = null; throw e; });

const canvas = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d", { willReadFrequently: true }); x.imageSmoothingQuality = "high"; return [c, x]; };
function tensor(ort, x, w, h) { const d = x.getImageData(0, 0, w, h).data, n = w * h, t = new Float32Array(3 * n); for (let i = 0; i < n; i++) { t[i] = d[4 * i + 2] / 127.5 - 1; t[n + i] = d[4 * i + 1] / 127.5 - 1; t[2 * n + i] = d[4 * i] / 127.5 - 1; } return new ort.Tensor("float32", t, [1, 3, h, w]); }

function rect(P) {                       // أصغر مستطيل مائل يحوي النقاط
  P.sort((a, b) => a[0] - b[0] || a[1] - b[1]); const X = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const half = L => { const H = []; for (const p of L) { while (H.length > 1 && X(H.at(-2), H.at(-1), p) <= 0) H.pop(); H.push(p); } H.pop(); return H; }, H = [...half(P), ...half([...P].reverse())];
  let best; for (let i = 0; i < H.length; i++) {
    const a = H[i], b = H[(i + 1) % H.length], t = Math.atan2(b[1] - a[1], b[0] - a[0]), c = Math.cos(t), s = Math.sin(t); let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9;
    for (const [x, y] of H) { const u = x * c + y * s, v = y * c - x * s; u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); }
    const S = (u1 - u0) * (v1 - v0); if (!best || S < best.S) best = { S, t, w: u1 - u0, h: v1 - v0, x: (u0 + u1) / 2 * c - (v0 + v1) / 2 * s, y: (u0 + u1) / 2 * s + (v0 + v1) / 2 * c };
  }
  if (!best) return null; let { t, w, h } = best; while (t > Math.PI / 4) { t -= Math.PI / 2; [w, h] = [h, w]; } while (t <= -Math.PI / 4) { t += Math.PI / 2; [w, h] = [h, w]; } return { ...best, t, w, h };
}
async function detect(E, src, max) {
  const k = Math.min(max / Math.max(src.width, src.height), 3), w = Math.max(32, Math.round(src.width * k / 32) * 32), h = Math.max(32, Math.round(src.height * k / 32) * 32), [, x] = canvas(w, h); x.drawImage(src, 0, 0, w, h);
  const p = Object.values(await E.det.run({ x: tensor(E.ort, x, w, h) }))[0].data, on = new Uint8Array(w * h), out = [], kx = src.width / w, ky = src.height / h;
  for (let y = 0; y < h; y++) for (let i = 0; i < w; i++) { const o = y * w + i; if (p[o] > .3) { on[o] = 1; if (i + 1 < w) on[o + 1] = 1; if (y + 1 < h) { on[o + w] = 1; if (i + 1 < w) on[o + w + 1] = 1; } } }
  const st = new Int32Array(w * h);
  for (let s = 0; s < on.length; s++) if (on[s] === 1) {
    let n = 0, m = 0, sum = 0; const P = []; st[n++] = s; on[s] = 2;
    while (n) { const o = st[--n], i = o % w, y = (o - i) / w; m++; sum += p[o]; let e = 0; for (const [a, b, q] of [[i > 0, o - 1], [i < w - 1, o + 1], [y > 0, o - w], [y < h - 1, o + w]]) { if (!a || !on[b]) e = 1; else if (on[b] === 1) { on[b] = 2; st[n++] = b; } } if (e) P.push([i, y]); }
    if (m < 12 || sum / m < .45) continue; const r = rect(P); if (!r || Math.min(r.w, r.h) < 3) continue;
    const g = r.w * r.h * 1.6 / (2 * (r.w + r.h)); out.push({ x: r.x * kx, y: r.y * ky, t: r.t, w: (r.w + 2 * g) * kx, h: (r.h + 2 * g) * ky });
  }
  return out;
}
async function read(E, src, b) {
  const H = 48, w = Math.min(1600, Math.max(48, Math.ceil(H * b.w / b.h))), W = Math.ceil(w / 16) * 16, [, x] = canvas(W, H); x.fillStyle = "#808080"; x.fillRect(0, 0, W, H);
  x.save(); x.beginPath(); x.rect(0, 0, w, H); x.clip(); x.scale(w / b.w, H / b.h); x.translate(b.w / 2, b.h / 2); x.rotate(-b.t); x.translate(-b.x, -b.y); x.drawImage(src, 0, 0); x.restore();
  const r = Object.values(await E.rec.run({ x: tensor(E.ort, x, W, H) }))[0], [, T, C] = r.dims, d = r.data; let last = 0, s = "", q = 0, n = 0;
  for (let i = 0; i < T; i++) { let m = 0; for (let c = 1; c < C; c++) if (d[i * C + c] > d[i * C + m]) m = c; if (m && m !== last) { s += E.chars[m - 1]; q += d[i * C + m]; n++; } last = m; }
  return { ...b, s: s.trim(), q: n ? q / n : 0 };
}
export function rows(B) {                // يرجّع الكلمات لسطورها حتى لو الصورة مايلة أو العلبة منحنية
  B = B.filter(b => b.s); if (!B.length) return []; const long = B.filter(b => b.w > 4 * b.h).map(b => b.t).sort((a, b) => a - b), T = long.length ? long[long.length >> 1] : 0;
  B.forEach(b => { b.a = b.w > 4 * b.h ? b.t : T; b.L = b.x - b.w / 2; b.R = b.x + b.w / 2; b.next = b.prev = null; });
  const E = []; for (const a of B) for (const b of B) if (a !== b && b.x > a.x && b.L > a.R - .6 * Math.min(a.h, b.h) - .1 * a.w) { const s = Math.tan((a.a + b.a) / 2), dy = Math.abs(b.y - a.y - s * (b.x - a.x)), g = Math.max(0, b.L - a.R); if (dy < .45 * Math.max(Math.min(a.h, b.h), .75 * Math.max(a.h, b.h))) E.push([g + 5 * dy, a, b]); }
  E.sort((a, b) => a[0] - b[0]); for (const [, a, b] of E) if (!a.next && !b.prev) { a.next = b; b.prev = a; }
  return B.filter(b => !b.prev).sort((a, b) => (a.y - Math.tan(T) * a.x) - (b.y - Math.tan(T) * b.x)).map(b => { const r = []; for (; b; b = b.next) r.push(b); return r; });
}

const STOP = /satur|trans\s*f|chol|sodi|fib[re]|sugar|sucre|vitamin|calcium|iron|potass|prote|carbo|gluc|total|calor|energ|includ|daily|serving|salt/i;
const NUM = /(<\s*)?(?<![\d.,])(\d{1,4}(?:[.,]\s?\d{1,2})?)(?![\d])\s*(k\s?cal|kj|mg|mcg|ug|[i1l]u|g|%|9(?!\d))?/gi;
function nums(t, kcal) {
  const s = t.search(STOP); if (s >= 0) t = t.slice(0, s); const out = [];
  for (const m of t.slice(0, 110).matchAll(NUM)) {
    const u = (m[3] || "").toLowerCase().replace(/\s/g, ""), raw = m[2].replace(/\s/g, "").replace(",", "."), v = +raw; if (m[1] || /^(%|mg|mcg|ug|.u|kj)$/.test(u) || (!kcal && u === "kcal")) continue;
    const c = [[v, 0]]; if (!kcal && u !== "g") { if (/\d9$/.test(raw)) c.push([+raw.slice(0, -1), 1]); } if (!kcal && !raw.includes(".") && raw.length > 1) c.push([v / 10, 2]); out.push({ v, u, c });
  }
  const U = kcal ? "kcal" : "g", G = out.filter(z => z.u === U); return G.length ? G : out;
}
const RE = {
  kcal: [/calor[a-z]*/gi, /energy/gi, /k\s?cal/gi],
  protein: [/pr[o0]t[eao][a-z]*/gi],
  carbs: [/car[bh][a-z]{0,2}[hny][a-z]*/gi, /glucid[a-z]*/gi],
  fat: [/(?:t[o0]ta[l1i]\s*)fats?(?![a-z])/gi, /(?<![a-z])fats?(?![a-z])/gi]
};
const KEYS = ["kcal", "protein", "carbs", "fat"];
export function parse(text) {
  text = text.replace(/(?<![a-z\d.])[lI|](?=\s?g(?![a-z]))/g, "1").replace(/(?<![a-z])[oO](?=\s?g(?![a-z]))/g, "0").replace(/(\d)[oO](?=[.\dgm ])/g, "$10").replace(/\.{2,}|…|·{2,}|(?<=[a-z:]\s?)\.(?=\d)/gi, " ").replace(/(\d)\s?\.\s?(\d)/g, "$1.$2"); const got = {};
  const from = text.search(/nutrition/i), body = from > 0 && /(?:calor|energy)[^]*prot/i.test(text.slice(from)) ? text.slice(from) : text;
  for (const k of KEYS) for (const re of RE[k]) {
    if (got[k]) break;
    for (const m of body.matchAll(re)) {
      const i = m.index, tail = body.slice(i + m[0].length).replace(k === "kcal" ? /^[\s\/]*calor[a-z]*/i : k === "protein" ? /^[ \/]*prot[a-z]*/i : /^[ \/]*(?:glucid|carboh|lipid)[a-z]*/i, ""), head = body.slice(Math.max(0, i - 16), i), L = tail.split("\n");
      if (k === "kcal" && /^\W*\d+\s*serving/i.test(tail)) continue;
      if (k === "kcal" && (/^\s*(?:\/\s*calor[a-z]*\s*)?(?:from|a\s?day|diet|needs|intake)/i.test(tail) || /\d[, ]?\d{3}\s*$/.test(head))) continue;
      if (k === "fat" && (/satur[a-z]*\W*$|trans\W*$|milk\s*$|from\s*$|\d%?[ ]*$/i.test(head) || /^\s*free/i.test(tail))) continue;
      if (k === "kcal") { L[0] = L[0].replace(/^\s*(?:\(?k\s?cal\)?\s*)?per\s*(?:serving|portion)/i, ""); if (/^[^\d]*\(?\s*kj/i.test(L[0]) && /k\s?ca/i.test(L[1] || "")) L.shift(); }
      let n = nums(L[0], k === "kcal"); if (!n.length && (k === "kcal" || /^\W*$/.test(L[0]) || !/\d/.test(L[0]))) n = nums(L[1] || "", k === "kcal");
      if (!n.length && k === "kcal") for (const z of body.slice(0, i).split("\n").slice(-2).reverse()) { const e = z.match(/^\s*(\d{1,4})\s*$|(?:serving|amount)[^\d\n]*(\d{1,4})(?![\d.]*\s*(?:g|ml|%))/i); if (!n.length && e) n = [{ v: +(e[1] || e[2]), u: "", c: [[+(e[1] || e[2]), 0]] }]; }
      if (n.length) { got[k] = n; break; }
    }
  }
  const G = text.match(/(?:serving\s*size|portion)[^\n]{0,40}?(\d{1,4}(?:[.,]\d+)?)\s*(?:g|ml)/i) || text.match(/serving\s*size\s*g\s*(\d{1,4})(?!\d)/i) || text.match(/per\s*(?:serving|sandwich|portion|pack)?[^\n]{0,14}?(\d{1,4}(?:[.,]\d+)?)\s*(?:g|ml)/i) || (/(?:serving\s*size|average|per)\s*[^\n]{0,12}100/i.test(text) ? [0, "100"] : null);
  got.grams = G ? +G[1].replace(",", ".") : null; return got;
}
export const fits = (k, p, c, f) => Math.abs(4 * p + 4 * c + 9 * f - k) <= Math.max(8, .1 * k);
export function solve(g) {               // كل عمود لحاله، ويشيّك إن الماكروز تركب على السعرات
  const N = KEYS.map(k => g[k] || []), two = N.filter(n => n.length > 1).length >= 3 && N.every(n => n.length), out = [];
  for (let col = 0; col < (two ? 2 : 1); col++) {
    const L = N.map(n => (n[col] || n[0])?.c || []); let best = null;
    if (L.every(x => x.length)) for (const a of L[0]) for (const b of L[1]) for (const c of L[2]) for (const f of L[3]) if (fits(a[0], b[0], c[0], f[0])) { const s = a[1] + b[1] + c[1] + f[1]; if (!best || s < best.s) best = { s, v: [a[0], b[0], c[0], f[0]] }; }
    const v = best ? best.v : L.map(x => x[0]?.[0] ?? null), o = { fits: !!best, fixed: !!best?.s, left: v.filter(z => z == null).length }; KEYS.forEach((k, i) => o[k] = v[i]);
    if (!out.some(z => KEYS.every(k => z[k] === o[k]))) out.push(o);
  }
  return out;
}
const turn = (src, q) => { const s = q % 2, [c, x] = canvas(s ? src.height : src.width, s ? src.width : src.height); x.translate(c.width / 2, c.height / 2); x.rotate(q * Math.PI / 2); x.drawImage(src, -src.width / 2, -src.height / 2); return c; };
const grade = r => r.cols[0].fits * 10 - r.cols[0].fixed * 2 - r.cols[0].left;
export async function label(img, say = () => {}) {
  const E = await boot(p => say("load", p)), k = Math.min(1, 2600 / Math.max(img.width, img.height)); let [src, x] = canvas(Math.round(img.width * k), Math.round(img.height * k)); x.drawImage(img, 0, 0, src.width, src.height);
  const pass = async (s, max, part) => {
    const B = await detect(E, s, max), R = []; for (let i = 0; i < B.length; i++) { R.push(await read(E, s, B[i])); if (!(i % 4)) { say("read", part + i / B.length / 2); await new Promise(r => setTimeout(r)); } }
    const ok = R.filter(b => b.q > .55 || /fat|carb|prot|calor/i.test(b.s)), text = rows(ok).map(r => r.map(b => b.s).join("  ")).join("\n"), g = parse(text); return { cols: solve(g), grams: g.grams, text, B: ok.map(({ next, prev, ...b }) => b), tall: B.filter(b => b.h > 1.5 * b.w).length > B.length / 2 && B.length > 5 };
  };
  let r = await pass(src, 1280, 0); if (r.tall) for (const q of [1, 3]) { const s = turn(src, q), z = await pass(s, 1280, .2); if (grade(z) > grade(r)) { r = z; src = s; } if (r.cols[0].fits) break; }
  if (!r.cols[0].fits || r.cols[0].fixed) {   // ما ركبت: يقرّب على الجدول ويعيد
    const K = r.B.filter(b => /nutri|calor|energy|fat|carb|prot|sodium|sugar|serving/i.test(b.s)); let s = src;
    if (K.length > 1) { const X0 = Math.min(...K.map(b => b.x - b.w / 2)), X1 = Math.max(...K.map(b => b.x + b.w / 2)), Y0 = Math.min(...K.map(b => b.y - b.h)), Y1 = Math.max(...K.map(b => b.y + b.h)), W = X1 - X0, H = Y1 - Y0, x0 = Math.max(0, X0 - .15 * W), y0 = Math.max(0, Y0 - .2 * H), x1 = Math.min(src.width, X1 + .9 * W), y1 = Math.min(src.height, Y1 + .25 * H), z = Math.min(3, 2200 / Math.max(x1 - x0, y1 - y0)), [c, cx] = canvas(Math.round((x1 - x0) * z), Math.round((y1 - y0) * z)); cx.drawImage(src, x0, y0, x1 - x0, y1 - y0, 0, 0, c.width, c.height); s = c; }
    const z = await pass(s, 1760, .5); if (grade(z) > grade(r)) r = { ...z, grams: z.grams || r.grams };
  }
  say("read", 1); return r;
}
