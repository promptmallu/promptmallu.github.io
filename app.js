const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
/* "laptop-ൽ" പോലുള്ള വാക്കുകൾ രണ്ട് വരിയായി മുറിയാതിരിക്കാൻ */
const nb = s => esc(s).replace(/[^\s-]+(?:-[\u0D00-\u0D7F\u200C\u200D]+)+/g, m => m.length < 18 ? `<span class="nb">${m}</span>` : m);
const pic = p => `<img${p.startsWith("claude") ? ' class="robot"' : ""} src="assets/${p}.webp" alt="" loading="lazy">`;
const TOPICS = { life: "ജോലിയും ജീവിതവും", business: "ബിസിനസ് വളർത്താൻ", build: "സ്വന്തമായി ഉണ്ടാക്കാൻ", news: "പുതിയ AI അറിയാൻ", fun: "ഒന്ന് ചിരിക്കാൻ" };
const today = new Date().toLocaleDateString("en-CA");
const list = VIDEOS.filter(v => v.show !== false && !(v.until && v.until < today));
const FIRST = matchMedia("(max-width:600px)").matches ? 4 : 8;   /* ആദ്യം കാണിക്കുന്ന cards */
const SITE = LINKS.site || location.href.split(/[?#]/)[0];
const wa = (text, path) => `https://wa.me/?text=${encodeURIComponent(text + "\n" + new URL(path, SITE).href)}`;
let all = false;
let topic = "", tool = "", q = "";

/* follow buttons */
const ig = `<a class="btn hot" href="${esc(LINKS.instagram)}">${ICON.ig}Instagram-ൽ follow ചെയ്യൂ</a>`;
$("navIg").href = LINKS.instagram; $("navIg").innerHTML = ICON.ig;
$("heroActs").innerHTML = ig + `<a class="btn line" href="#videos">വീഡിയോകൾ കാണാം</a>`;
$("footActs").innerHTML = ig + `<a class="btn line" href="${esc(LINKS.youtube)}">${ICON.yt}YouTube</a>` + (LINKS.facebook ? `<a class="btn line" href="${esc(LINKS.facebook)}">${ICON.fb}Facebook</a>` : "");
$("igAll").href = LINKS.instagram; $("igAll").innerHTML = ICON.ig + "എല്ലാം Instagram-ൽ കാണാം";
$("mail").innerHTML = `<a href="mailto:${esc(LINKS.email)}">${ICON.mail}${esc(LINKS.email)}</a><button class="btn copy" data-mail>${ICON.copy}Email copy ചെയ്യൂ</button>`;

/* filters */
$("topics").innerHTML = Object.entries(TOPICS).map(([k, n]) =>
  `<button class="topic t-${k}" data-t="${k}" aria-pressed="false"><span>${n}</span><b>${list.filter(v => v.topic === k).length}<small>വീഡിയോ</small></b></button>`).join("");
const count = {};
list.forEach(v => v.tools.forEach(t => count[t] = (count[t] || 0) + 1));
$("tools").innerHTML = Object.keys(count).filter(t => count[t] > 1).map(t =>
  `<button class="chip" data-tool="${esc(t)}" aria-pressed="false">${esc(t)}</button>`).join("");

const pdf = u => /pdf$/.test(u) ? ` target="_blank" rel="noopener"` : "";
function card(v) {
  const acts = [`<a href="${esc(v.link)}">${/instagram/.test(v.link) ? ICON.ig + "Reel കാണാം" : ICON.yt + "YouTube-ൽ കാണാം"}</a>`,
    v.prompt && `<button data-open="${v.prompt}">${ICON.copy}Prompt</button>`,
    v.guide && `<a href="${v.guide}"${pdf(v.guide)}>${ICON[/pdf$/.test(v.guide) ? "pdf" : "book"]}Guide</a>`].filter(Boolean).join("");
  return `<article class="card t-${v.topic}" data-id="${list.indexOf(v)}"><a class="cover" href="${esc(v.link)}"><span class="name">${v === list[0] ? `<em>പുതിയത്</em>` : ``}${nb(v.title)}</span><i class="play" aria-hidden="true"></i>${pic(v.pose)}</a>
    <p>${nb(v.learn)}</p>${v.tools.length ? `<p class="tool">${v.tools.map(esc).join(", ")}</p>` : ""}<div class="do">${acts}</div></article>`;
}
function draw() {
  const words = q.toLowerCase().trim();
  const hit = list.filter(v => (!topic || v.topic === topic) && (!tool || v.tools.includes(tool)) &&
    (!words || (v.title + v.learn + v.tools.join(" ")).toLowerCase().includes(words)));
  $("grid").innerHTML = (all ? hit : hit.slice(0, FIRST)).map(card).join("") ||
    `<div class="none">ഇതിന് ചേരുന്ന വീഡിയോ ഇല്ല. വേറൊരു വാക്ക് തിരയൂ, അല്ലെങ്കിൽ <button data-clear>എല്ലാ വീഡിയോകളും കാണൂ</button></div>`;
  $("count").innerHTML = topic || tool || words ? `<span><b>${hit.length} വീഡിയോ</b> കിട്ടി</span><button data-clear>എല്ലാം കാണിക്കൂ</button>` : `<span><b>${list.length} വീഡിയോകൾ</b>, പുതിയത് ആദ്യം</span>`;
  $("more").hidden = all || hit.length <= FIRST;
  $("more").textContent = `ബാക്കി ${hit.length - FIRST} വീഡിയോകളും കാണാം`;
  $("topics").classList.toggle("picked", !!topic);
  document.querySelectorAll("[data-t]").forEach(b => b.setAttribute("aria-pressed", b.dataset.t === topic));
  document.querySelectorAll("[data-tool]").forEach(b => b.setAttribute("aria-pressed", b.dataset.tool === tool));
}
/* motion.js ഉണ്ടെങ്കിൽ cards നീങ്ങി മാറും */
function swap() { return window.swapCards ? swapCards(draw) : draw(); }
$("q").addEventListener("input", e => { q = e.target.value; all = false; draw(); });

/* prompts and guides */
$("plist").innerHTML = PROMPTS.map(p => `<details id="p-${p.id}" name="prompt"><summary class="name"><span>${nb(p.name)}</span></summary>
  <div class="pbody"><div class="ptxt"><pre>${esc(p.text)}</pre><button class="full" data-full hidden>മുഴുവൻ prompt കാണാം</button></div><aside><button class="btn copy" data-copy="${p.id}">${ICON.copy}Prompt copy ചെയ്യൂ</button><a class="wa" href="${wa(p.name + " (PromptMallu prompt)", "#p-" + p.id)}">${ICON.wa}WhatsApp-ൽ അയക്കാം</a>${p.guide ? `<a href="${p.guide}"${pdf(p.guide)}>${ICON.pdf}പൂർണ്ണമായ guide</a>` : ``}<span>${nb(p.use)}</span></aside></div></details>`).join("");
$("plist").firstElementChild.open = true;
$("glist").innerHTML = GUIDES.map(g => `<a class="guide t-${g.topic}" href="${g.link}"${g.pages ? ` target="_blank" rel="noopener"` : ``}><div><h3>${nb(g.title)}</h3><p>${nb(g.learn)}</p>${g.pages ? ICON.pdf : ICON.book}<b>${g.pages ? `PDF തുറക്കാം` : `Guide വായിക്കാം`}</b>${g.pages ? `<small>${g.pages} pages</small>` : ``}</div>${pic(g.pose)}</a>`).join("");

/* നീളമുള്ള prompt ആദ്യം ചുരുക്കി കാണിക്കും */
const fold = d => { const x = d.querySelector(".ptxt"), p = x.firstElementChild; if (d.open && !x.classList.contains("open")) x.lastElementChild.hidden = p.scrollHeight <= p.clientHeight + 4; };
document.querySelectorAll("#plist details").forEach(d => { d.addEventListener("toggle", () => fold(d)); fold(d); });
$("gmore").textContent = `ബാക്കി ${GUIDES.length - 4} guides-ഉം കാണാം`;
/* phone-ൽ വിഷയം തൊട്ടാൽ വീഡിയോകൾ കാണുന്നിടത്തേക്ക് നീങ്ങും */
const reveal = () => setTimeout(() => { if ($("count").getBoundingClientRect().top > innerHeight * .55) $("count").scrollIntoView(); }, 60);

let tt;
function toast(m) { $("toast").innerHTML = `<img src="assets/icon.png" alt="">${esc(m)}`; $("toast").classList.add("on"); clearTimeout(tt); tt = setTimeout(() => $("toast").classList.remove("on"), 2200); }
async function copy(text, done = "Copy ആയി. ഇനി AI-യിൽ paste ചെയ്യൂ.") {
  try { await navigator.clipboard.writeText(text); }
  catch { const a = document.createElement("textarea"); a.value = text; document.body.append(a); a.select(); const ok = document.execCommand("copy"); a.remove(); if (!ok) { toast("Copy ആയില്ല. Text select ചെയ്ത് copy ചെയ്യൂ."); return false; } }
  toast(done); return true;
}
document.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  const d = b.dataset;
  if (b.id === "more") { all = true; const n = FIRST; draw(); $("grid").children[n]?.querySelector("a").focus({ preventScroll: true }); }
  else if (d.t) { all = false; topic = topic === d.t ? "" : d.t; swap(); if (topic) reveal(); }
  else if ("full" in d) { b.parentNode.classList.add("open"); b.hidden = true; }
  else if (b.id === "gmore") { $("glist").classList.add("all"); b.hidden = true; }
  else if (d.tool) { all = false; tool = tool === d.tool ? "" : d.tool; swap(); }
  else if ("clear" in d) { topic = tool = q = $("q").value = ""; swap(); }
  else if ("mail" in d) copy(LINKS.email, "Email copy ആയി.");
  else if (d.copy) copy(PROMPTS.find(p => p.id === d.copy).text).then(ok => { if (!ok) return; const t = b.dataset.t0 ||= b.innerHTML; b.textContent = "Copy ആയി ✓"; b.classList.add("done"); clearTimeout(b.tm); b.tm = setTimeout(() => { b.innerHTML = t; b.classList.remove("done"); }, 1900); });
  else if (d.open) { const el = $("p-" + d.open); openOnly(el); el.querySelector("summary").focus({ preventScroll: true }); }
});
/* ഒരു prompt മാത്രം തുറന്ന് അവിടേക്ക് പോകാൻ */
function openOnly(el) { $("plist").classList.add("still"); document.querySelectorAll("#plist details").forEach(x => x.open = x === el); el.scrollIntoView(); setTimeout(() => $("plist").classList.remove("still"), 900); }
draw();

/* Bittu looks at the pointer: 5 x 3 rendered directions + 1 blink, in a 4 x 4 sheet */
const LOOKS = {"wide": [911, 835, 197, 140, 1920, 1080], "tall": [241, 735, 140, 102, 1000, 1060]};
for (const [n, k] of [["wide", "w"], ["tall", "t"]]) {
  const [x, y, w, h, W, H] = LOOKS[n], s = $("eyes").style;
  s.setProperty(`--${n}`, `url(assets/looks-${n}.webp)`);
  s.setProperty(`--${k}x`, x / W * 100 + "%"); s.setProperty(`--${k}y`, y / H * 100 + "%");
  s.setProperty(`--${k}w`, w / W * 100 + "%"); s.setProperty(`--${k}h`, h / H * 100 + "%");
}
const eyes = $("eyes"), still = () => document.documentElement.classList.contains("calm");
let frame = 6;
const show = i => eyes.style.backgroundPosition = `${i % 4 * 100 / 3}% ${(i >> 2) * 100 / 3}%`;
function lookAt(px, py) {
  const r = eyes.getBoundingClientRect(), dx = (px - r.left - r.width / 2) / innerWidth, dy = (py - r.top - r.height / 2) / innerHeight;
  const col = dx < -.3 ? 0 : dx < -.09 ? 1 : dx < .05 ? 2 : dx < .22 ? 3 : 4, row = dy < -.12 ? 0 : dy < .13 ? 1 : 2;
  show(frame = row * 5 + col);
}
const blink = () => { show(15); setTimeout(() => show(frame), 130); };
show(frame);
for (const t of ["pointermove", "pointerdown"]) addEventListener(t, e => { if (!still()) lookAt(e.clientX, e.clientY); }, { passive: true });
setInterval(() => { if (!still() && !document.hidden && scrollY < innerHeight) blink(); }, 4300);
addEventListener("bittu-wakes", () => show(frame));
$("bubble").textContent = CLAUDE_SAYS[0];

/* #p-... ഉള്ള link തുറന്നാൽ ആ prompt തനിയെ തുറക്കും */
function openHash() {
  const el = /^#p-/.test(location.hash) && $(location.hash.slice(1)); if (!el) return;
  openOnly(el);
}
openHash(); addEventListener("hashchange", openHash);

for (const el of document.querySelectorAll("h2,h3,dt,dd,.lead,.say p,.lines p,.work p,footer small")) for (const n of [...el.childNodes]) if (n.nodeType === 3 && n.data.includes("-")) { const s = document.createElement("span"); s.innerHTML = nb(n.data); n.replaceWith(s); }

/* menu-ൽ ഇപ്പോൾ കാണുന്ന ഭാഗം അടയാളപ്പെടുത്താൻ */
const spy = new IntersectionObserver(es => es.forEach(e => {
  const l = document.querySelector(`.nav a[href="#${e.target.id}"]`);
  if (e.isIntersecting) l.setAttribute("aria-current", "true"); else l.removeAttribute("aria-current");
}), { rootMargin: "-45% 0px -54% 0px" });
document.querySelectorAll("section[id]").forEach(x => spy.observe(x));
