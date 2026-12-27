// زر التصدير: يشتغل داخل موقع التطبيق السابق بحساب صاحبه، ويقرأ صفحاته فقط ثم ينزّلها في ملف واحد.
// ما يفتح أي رابط حذف أو إضافة أو نسخ، وما يحفظ رموز الدخول.
async function exportMine() {
  if (!/(^|\.)myfitnesspal\.com$/.test(location.hostname)) return alert("افتح myfitnesspal.com وسجّل دخولك، وبعدها شغّل الزر.");
  if (window.__sahni) return; window.__sahni = 1;
  const box = document.createElement("div");
  box.style.cssText = "position:fixed;inset:auto 12px 12px;z-index:2147483647;background:#9c1539;color:#fff;padding:16px;border-radius:12px;font:16px sans-serif;direction:rtl";
  document.body.append(box); const tell = t => { box.textContent = t; };
  const out = { from: "sahni-export-1", at: new Date().toISOString(), pages: [], errors: [] }, seen = new Set();
  const wait = ms => new Promise(r => setTimeout(r, ms)), bad = /delete|remove|destroy|duplicate|copy|add|new|create|log_|logout|import/i, secret = /token|session|email|auth|passw|secret|cookie|csrf/i;
  const clean = v => Array.isArray(v) ? v.map(clean) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).filter(([k]) => !secret.test(k)).map(([k, x]) => [k, clean(x)])) : v;
  const tidy = s => (s || "").replace(/\s+/g, " ").trim();
  let halt = "";
  async function read(kind, href) {
    const u = new URL(href, location.origin); u.hash = "";
    if (halt || u.origin !== location.origin || seen.has(u.href)) return null; seen.add(u.href);
    try {
      await wait(600); const r = await fetch(u.href, { credentials: "include" });
      if (r.status === 429 || r.status === 403) { halt = "الموقع أوقف القراءة (" + r.status + ")"; out.errors.push(u.pathname + " " + r.status); return null; }
      if (!r.ok) { out.errors.push(u.pathname + " " + r.status); return null; }
      const d = new DOMParser().parseFromString(await r.text(), "text/html");
      if (/login/.test(new URL(r.url).pathname)) { halt = "سجّل دخولك أول وشغّل الزر مرة ثانية"; return null; }
      const page = { kind, url: u.pathname + u.search, title: tidy(d.title) };
      page.rows = [...d.querySelectorAll("tr")].map(x => [...x.children].map(c => tidy(c.textContent))).filter(x => x.some(Boolean));
      page.fields = [...d.querySelectorAll("input,select,textarea")].filter(x => !/hidden|password|email|submit/.test(x.type) && !secret.test(x.name)).map(x => [x.name || x.id, x.tagName === "SELECT" ? tidy(x.selectedOptions[0]?.textContent) : x.value]).filter(x => x[1]);
      const nd = d.querySelector("#__NEXT_DATA__"); if (nd) try { page.data = clean(JSON.parse(nd.textContent).props?.pageProps); } catch {}
      page.links = [...d.querySelectorAll("a[href]")].map(a => [a.getAttribute("href"), tidy(a.textContent)]).filter(a => /food|meal|recipe/i.test(a[0]) && !bad.test(a[0])).slice(0, 400);
      d.querySelectorAll("script,style,nav,header,footer").forEach(x => x.remove());
      if (!page.rows.length) page.text = tidy(d.body.textContent).slice(0, 20000);
      out.pages.push(page); return { d, page, u };
    } catch (e) { out.errors.push(u.pathname + " " + e.message); return null; }
  }
  const hrefs = d => [...d.querySelectorAll("a[href]")].map(a => { try { return new URL(a.getAttribute("href"), location.origin); } catch { return null; } }).filter(u => u && u.origin === location.origin);
  const menu = (words, guess) => [...new Set([...document.querySelectorAll("a[href]")].filter(a => words.includes(tidy(a.textContent).toLowerCase()) && !bad.test(a.pathname)).map(a => a.href).concat(guess))].slice(0, 2);
  const lists = [["foods", "أكلاتك", menu(["my foods"], "/food/mine")], ["meals", "وجباتك", menu(["my meals"], "/meal/mine")], ["recipes", "وصفاتك", menu(["recipes", "my recipes"], "/recipe_box")]];
  for (const [kind, name, starts] of lists) {
    const todo = [...starts], items = new Set(); let n = 0;
    while (todo.length && n < 80 && !halt) {
      tell(`أقرأ ${name}، صفحة ${++n}`); const g = await read(kind, todo.shift()); if (!g) continue;
      for (const u of hrefs(g.d)) { if (bad.test(u.pathname)) continue; if (u.pathname === g.u.pathname && u.searchParams.has("page")) todo.push(u.href); else if (/\/(food|meal|recipe)s?\/(edit|view|show|update|calories)/.test(u.pathname)) items.add(u.href); }
    }
    let i = 0; for (const h of [...items].slice(0, 500)) { if (halt) break; tell(`أقرأ ${name}: ${++i} من ${items.size}`); await read(kind + "-item", h); }
  }
  if (!halt) {
    const g = await read("diary-link", "/food/diary"), link = g && hrefs(g.d).find(u => /printable/.test(u.pathname)), base = link ? link.pathname : "/reports/printable_diary";
    const p = x => String(x).padStart(2, "0"), now = new Date();
    for (let y = 2024, m = 8; y * 12 + m <= now.getFullYear() * 12 + now.getMonth() + 1 && !halt; m === 12 ? (y++, m = 1) : m++) { tell(`أقرأ يومياتك: ${m}/${y}`); await read("diary", `${base}?from=${y}-${p(m)}-01&to=${y}-${p(m)}-${p(new Date(y, m, 0).getDate())}`); }
  }
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(out)], { type: "application/json" })); a.download = "sahni-export.json"; document.body.append(a); a.click(); a.remove();
  tell((halt ? halt + ". " : "خلصت. ") + `نزل ملف sahni-export.json وفيه ${out.pages.length} صفحة. اضغط هنا للإغلاق.`); box.onclick = () => { box.remove(); window.__sahni = 0; };
}
