/* PromptMallu website-ലെ ചലനങ്ങൾ.
   ചലനം കുറയ്ക്കാൻ phone/computer-ൽ setting ഉള്ളവർക്കും, footer-ലെ button അമർത്തിയവർക്കും ഇവ നിൽക്കും. */
(() => {
const root = document.documentElement, $ = id => document.getElementById(id);
const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
let calm = root.classList.contains("calm");
const wait = ms => new Promise(r => setTimeout(r, ms));
const rnd = (a, b) => a + Math.random() * (b - a);

/* ---------- hero-യിലെ 3D frames (x, y, വീതി, ഉയരം: ചിത്രത്തിലെ pixels) ---------- */
const V = {
  wide: { W: 1920, H: 1080, sanju: [1322, 372, 392, 478], hand: [1352, 800, 176, 58], claude: [796, 560, 352, 484], clock: [1320.5, 127.8, 40], tea: [1248, 925, 60], lamp: [1622, 696, 142, 142], body: [850, 750, 292, 280], up: 95 },
  tall: { W: 1000, H: 1060, sanju: [546, 408, 272, 340], hand: [566, 706, 124, 44], claude: [172, 544, 244, 336], clock: [560.7, 238.7, 28], tea: [478, 798, 42], lamp: [734, 624, 122, 122], body: [198, 676, 214, 200], up: 78 }
};
const GRID = { sanju: [4, 2], hand: [3, 1], claude: [3, 3] };
const scene = $("scene"), mq = matchMedia("(max-width:900px)");
let v = mq.matches ? "tall" : "wide";
const put = (el, x, y, w, h) => { const k = V[v]; el.style.cssText += `;left:${x / k.W * 100}%;top:${y / k.H * 100}%;width:${w / k.W * 100}%;height:${h / k.H * 100}%`; };
const add = (tag, cls, before) => { const e = document.createElement(tag); e.className = cls; scene.insertBefore(e, before || null); return e; };
const eyes = $("eyes"), bubble = $("bubble");
const sp = { sanju: add("i", "sp", eyes), hand: add("i", "sp", eyes), claude: add("i", "sp", bubble) };
for (const k in sp) sp[k].hidden = true;
bubble.insertAdjacentHTML("beforebegin", `<svg class="clock" viewBox="-50 -50 100 100" aria-hidden="true"><line class="h" y2="-25"/><line class="m" y2="-37" style="stroke-width:4.5"/><line class="s" y1="8" y2="-39"/></svg>
<svg class="steam" viewBox="-40 -120 80 120" aria-hidden="true"><path d="M-14 0c-12-18 12-32 0-52s8-28 2-40"/><path d="M2 0c12-20-12-34 0-54s-8-26 0-44"/><path d="M16 0c-10-16 10-30 2-48s6-26 0-38"/></svg><div class="dark"></div><div class="glow"></div>`);
const clock = scene.querySelector(".clock"), steam = scene.querySelector(".steam"), glow = scene.querySelector(".glow");
const hitC = add("button", "hit"), hitL = add("button", "hit lamp");
hitC.setAttribute("aria-label", "ബിട്ടുവിനെ തൊട്ടുനോക്കൂ"); hitL.innerHTML = "<i></i>";
const live = document.createElement("div"); live.className = "sr"; live.setAttribute("aria-live", "polite"); scene.after(live);
bubble.removeAttribute("aria-live"); bubble.setAttribute("aria-hidden", "true");

const at = {};
function show(name, i) {
  const e = sp[name]; at[name] = i;
  if (i == null) { e.hidden = true; return; }
  const [c, r] = GRID[name]; e.hidden = false;
  e.style.backgroundPosition = `${i % c * 100 / (c - 1)}% ${r > 1 ? Math.floor(i / c) * 100 / (r - 1) : 0}%`;
}
const loaded = {};
const load = src => loaded[src] ||= new Promise((ok, no) => { const i = new Image(); i.onload = () => (i.decode ? i.decode().catch(() => {}) : Promise.resolve()).then(ok); i.onerror = no; i.src = src; });
let ready = false;
async function layout() {
  v = mq.matches ? "tall" : "wide"; const k = V[v];
  put(hitC, ...k.body); put(hitL, ...k.lamp);
  const [cx, cy, r] = k.clock; put(clock, cx - r * 1.4, cy - r * 1.4, r * 2.8, r * 2.8);
  const [tx, ty, tw] = k.tea; put(steam, tx - tw, ty - tw * 3, tw * 2, tw * 3);
  const u = n => `assets/${n}-${v}.webp`;
  glow.style.backgroundImage = `url(${u("glow")})`;
  for (const n in sp) { put(sp[n], ...k[n]); const [c, rr] = GRID[n]; sp[n].style.backgroundSize = `${c * 100}% ${rr * 100}%`; sp[n].style.backgroundImage = `url(${u(n)})`; }
  ready = false;
  try { await Promise.all(["glow", "sanju", "hand", "claude"].map(n => load(u(n)))); ready = true; } catch {}
}

/* clock: കാണുന്നയാളുടെ ശരിക്കുള്ള സമയം */
function tick() {
  const d = new Date(), s = d.getSeconds(), m = d.getMinutes() + s / 60, h = d.getHours() % 12 + m / 60;
  const set = (c, a) => clock.querySelector(c).setAttribute("transform", `rotate(${a})`);
  set(".h", h * 30); set(".m", m * 6); set(".s", s * 6);
}
tick(); setInterval(tick, 1000);

/* ---------- Sanju-വും ബിട്ടുവും ---------- */
let inView = true, busy = false, turn = 0;
new IntersectionObserver(e => inView = e[0].isIntersecting).observe(scene);
const awake = () => ready && !calm && inView && !document.hidden;
const night = () => root.classList.contains("night");
async function sanjuLooks(ms = 2200, laugh = true) {
  if (!awake() || night()) return; const me = ++turn;
  for (const f of [2, 3, 4]) { if (me !== turn) return; show("sanju", f); await wait(70); }
  if (laugh) { await wait(420); for (const f of [6, 4, 6, 4]) { if (me !== turn) return; show("sanju", f); await wait(210); } }
  await wait(ms); if (me !== turn) return;
  for (const f of [5, 3, 2, 0]) { if (me !== turn) return; show("sanju", f); await wait(75); }
}
async function sanjuBlinks() {
  for (;;) { await wait(rnd(2400, 5200)); if (!awake() || night()) continue;
    const f = at.sanju ?? 0; if (f !== 0 && f !== 4) continue; const me = turn;
    show("sanju", f ? 5 : 1); await wait(120); if (me === turn) show("sanju", f); }
}
async function sanjuTypes() {
  for (;;) { await wait(rnd(900, 2600)); if (!awake() || night()) continue;
    for (let i = 0, n = 6 + Math.random() * 12; i < n && !night(); i++) { show("hand", i % 2 ? 1 : 2); await wait(rnd(70, 125)); } show("hand", 0); }
}
async function jump() {
  if (busy || !awake()) return; busy = true;
  bubble.style.setProperty("--up", -V[v].up / V[v].H * scene.clientHeight + "px");
  bubble.classList.remove("pop", "bump"); void bubble.offsetWidth; bubble.classList.add("bump");
  for (const [i, ms] of [[0, 95], [1, 60], [2, 65], [3, 80], [4, 95], [5, 65], [6, 60], [7, 95], [8, 90]]) { show("claude", i); await wait(ms); }
  show("claude", null); busy = false;
}

/* ബിട്ടുവിന്റെ വാക്കുകൾ ഓരോ അക്ഷരമായി വരും */
const NIGHT = ["Sanju, ആ lamp മേശയിലേക്കാണ് തിരിക്കേണ്ടത്. മുഖത്തേക്കല്ല.", "ഇരുട്ടത്ത് type ചെയ്താൽ prompt തെറ്റും. Lamp ഒന്നുകൂടി തൊടൂ.", "Current പോയതല്ല. നിങ്ങൾ off ആക്കിയതാണ്. ഞാൻ കണ്ടു."];
const TIP = "ആ lamp ഒന്ന് തൊട്ടുനോക്കൂ. Sanju ഞെട്ടുന്നത് കാണാം.";
const DAY = CLAUDE_SAYS.filter(s => !s.startsWith("Mouse") || matchMedia("(hover:hover)").matches); DAY.splice(2, 0, TIP);
let day = 0, dark = 0, saying = 0;
const parts = s => window.Intl && Intl.Segmenter ? [...new Intl.Segmenter("ml", { granularity: "grapheme" }).segment(s)].map(x => x.segment) : [...s];
async function speak(text, quiet) {
  const me = ++saying; if (!quiet) live.textContent = text;
  if (calm) { bubble.textContent = text; return; }
  const p = parts(text), on = document.createElement("span"), rest = document.createElement("span"); rest.className = "rest";
  bubble.replaceChildren(on, rest); bubble.classList.remove("pop"); if (!bubble.classList.contains("bump") || !busy) { bubble.classList.remove("bump"); void bubble.offsetWidth; bubble.classList.add("pop"); }
  for (let i = 0; i <= p.length; i++) { if (me !== saying) return; on.textContent = p.slice(0, i).join(""); rest.textContent = p.slice(i).join(""); await wait(24); }
}
const next = quiet => night() ? speak(NIGHT[dark++ % NIGHT.length], quiet) : speak(DAY[day++ % DAY.length], quiet);
hitC.addEventListener("click", () => { if (!night()) jump(); next(); sanjuLooks(); idle = 0; });
hitL.addEventListener("click", () => {
  root.classList.remove("waking"); const on = root.classList.toggle("night"); label(); hitL.innerHTML = ""; turn++; idle = 0;
  if (ready) show("sanju", 7);
  if (on) next(); else { speak("വെളിച്ചം വന്നു. ഇനി പണി തുടങ്ങാം."); settle(); }
});
async function settle() { const me = ++turn; await wait(calm ? 0 : 700); if (me === turn && ready) { show("sanju", 1); await wait(130); if (me === turn) show("sanju", 0); } }
const label = () => { hitL.setAttribute("aria-label", night() ? "മുറിയിലെ light on ആക്കുക" : "മുറിയിലെ light off ആക്കുക"); hitL.title = night() ? "Light on" : "Light off"; };
let idle = 0;
setInterval(() => { if (!awake() || night() || ++idle % 12 || idle > 60) return; next(true); sanjuLooks(1500, false); }, 1000);

/* തുടക്കം: ഇരുട്ട്, neon മിന്നുന്നു, light വരുന്നു */
async function start() {
  const l = layout(); label();
  if (root.classList.contains("night")) {
    await Promise.race([l, wait(1600)]);
    if (ready) { show("sanju", 7); eyes.style.backgroundPosition = "100% 100%"; root.classList.add("waking"); await wait(1000); }
    if (root.classList.contains("night") || !ready) { root.classList.remove("night", "waking"); label(); }
    root.classList.remove("boot");
    if (ready) { settle(); await wait(260); dispatchEvent(new Event("bittu-wakes")); jump(); }
    next(true);
  } else { next(true); await l; if (ready) show("sanju", 0); }
  sanjuBlinks(); sanjuTypes();
}
mq.addEventListener("change", async () => { for (const n in sp) sp[n].hidden = true; await layout(); if (ready) show("sanju", night() ? 7 : 0); });
window.pmStarted = true; start();

/* ---------- cards ---------- */
const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.querySelector(".pup")?.classList.add("in"); seen.unobserve(e.target); } }), { threshold: .3 });
const puppets = (box, sel) => { if (calm) return; box.querySelectorAll(sel).forEach(c => { const i = c.querySelector("img"); if (!i || i.classList.contains("pup")) return; i.classList.add("pup"); seen.observe(c); }); };
puppets($("grid"), ".cover"); puppets($("glist"), ".guide");
$("more").addEventListener("click", () => setTimeout(() => puppets($("grid"), ".card:nth-child(n+" + (FIRST + 1) + ") .cover")));
/* app.js card-കൾ മാറ്റി വരയ്ക്കുമ്പോൾ ഇത് വിളിക്കും */
window.swapCards = draw => {
  if (calm || !document.startViewTransition) return draw();
  const names = () => document.querySelectorAll("#grid .card").forEach(c => c.style.viewTransitionName = "c-" + c.dataset.id);
  names(); document.querySelector(".nav").style.viewTransitionName = "menu";
  document.startViewTransition(() => { draw(); names(); }).finished.finally(() => { document.querySelectorAll("#grid .card").forEach(c => c.style.viewTransitionName = ""); document.querySelector(".nav").style.viewTransitionName = ""; });
};

/* Prompts-ന്റെ മുകളിൽ കയറിനിൽക്കുന്ന ബിട്ടു */
const peek = document.createElement("button"); peek.className = "peek"; peek.setAttribute("aria-label", "ആദ്യത്തെ prompt-ലേക്ക് പോകാം"); peek.innerHTML = `<img class="robot" src="assets/claude_idea.webp" alt="" loading="lazy">`;
$("prompts").prepend(peek); peek.addEventListener("click", () => $("prompts").scrollIntoView());
if (!calm) { peek.firstChild.classList.add("pup"); seen.observe(peek); }

/* ഒരു prompt തുറക്കുമ്പോൾ മറ്റേത് അടയും; അപ്പോൾ തൊട്ട വരി സ്ഥാനം മാറാതിരിക്കാൻ */
$("plist").addEventListener("click", e => {
  const s = e.target.closest("summary"); if (!s) return;
  const y = s.getBoundingClientRect().top, t0 = performance.now(); let stop = false;
  const end = () => stop = true; ["wheel", "touchmove", "keydown"].forEach(n => addEventListener(n, end, { once: true, passive: true }));
  requestAnimationFrame(function hold() { if (stop) return; const d = s.getBoundingClientRect().top - y; if (Math.abs(d) > .5) scrollBy({ top: d, behavior: "instant" }); if (performance.now() - t0 < 480) requestAnimationFrame(hold); });
});

/* menu-ലെ ബിട്ടു: പുതിയ ഭാഗത്തെത്തുമ്പോൾ ഒന്ന് ചാടും */
const brand = document.querySelector(".brand");
brand.addEventListener("animationend", () => brand.classList.remove("hop"));
new MutationObserver(m => { if (!calm && m.some(x => x.target.hasAttribute("aria-current"))) brand.classList.add("hop"); }).observe(document.querySelector(".nav"), { subtree: true, attributeFilter: ["aria-current"] });

/* ---------- About-ലെ സംസാരം ---------- */
const lines = [...document.querySelectorAll(".lines p")], who = { cl: document.querySelector(".talk figure:first-child"), sj: document.querySelector(".talk figure:last-child") };
if (!calm) {
  lines.forEach(p => p.classList.add("wait"));
  new IntersectionObserver(async (e, o) => {
    if (!e[0].isIntersecting) return; o.disconnect();
    for (const p of lines) {
      const f = who[p.classList.contains("cl") ? "cl" : "sj"];
      if (!calm) { p.classList.replace("wait", "typing"); await wait(620); p.classList.add("said"); f.classList.add("talks"); }
      p.classList.remove("wait", "typing"); await wait(calm ? 0 : 700 + p.textContent.length * 16); f.classList.remove("talks");
    }
    who.cl.querySelector("img").src = "assets/claude_smile.webp"; who.sj.querySelector("img").src = "assets/sanju_happy.webp";
  }, { threshold: .35 }).observe(document.querySelector(".lines"));
}

/* ---------- footer ---------- */
const foot = document.querySelector("footer .wrap"), bye = document.createElement("div"); bye.className = "bye"; bye.setAttribute("aria-hidden", "true");
bye.innerHTML = `<img class="robot" src="assets/claude_smile.webp" alt="" loading="lazy"><img src="assets/sanju_happy.webp" alt="" loading="lazy">`; foot.append(bye);
if (!calm) { bye.querySelectorAll("img").forEach(i => i.classList.add("pup")); new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); bye.querySelectorAll("img").forEach((i, n) => setTimeout(() => i.classList.add("in"), n * 160)); } }, { threshold: .5 }).observe(document.querySelector("footer")); }
const cb = document.createElement("button"); cb.className = "calm-btn"; const cl = () => cb.textContent = calm ? "Animation തുടങ്ങുക" : "Animation നിർത്തുക"; cl();
foot.querySelector("small").after(cb);
cb.addEventListener("click", () => {
  calm = !calm; root.classList.toggle("calm", calm); store.set("pm-motion", calm ? "off" : "on"); cl();
  if (calm) { document.querySelectorAll(".pup").forEach(i => i.classList.add("in")); lines.forEach(p => p.classList.remove("wait", "typing")); turn++; if (ready) { show("sanju", night() ? 7 : 0); show("hand", null); } }
});
})();
