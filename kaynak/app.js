/* ---------- motor: bütün dersler tek sayfada; yeni ders eklemek için yalnızca COURSE.lessons büyür ---------- */
const LS = COURSE.lessons, UN = COURSE.units, PL = COURSE.pl, G = [], byId = {};
LS.forEach((d, L) => d.qs.forEach((q, i) => { q.L = L; q.id = (L + 1) + "-" + i; G.push(q); byId[q.id] = q; }));
PL.forEach((q, i) => { q.id = "p-" + i; q.s = 0; });
/* seviyeler ünite listesinden okunur (u.lv): LVL[lv] = {a: ilk ders, b: son hazır ders, n: plandaki ders sayısı}, LVO seviyelerin sırası.
   Tek dosyalı seviye yedeğinde COURSE.lvf o dosyanın seviyesidir: bütün derslerin metni sayfada durur ama yalnız o seviyenin dersleri görünür
   (öbür seviyelerin sesleri o dosyada yoktur). Bağlantı sürümünde lvf yoktur; her ders görünür. */
const LVL = {}, LVO = [], LVF = COURSE.lvf || "";
UN.forEach(u => { const x = LVL[u.lv]; if (!x) { LVO.push(u.lv); LVL[u.lv] = {a: u.a, b: u.b}; } else { x.a = Math.min(x.a, u.a); x.b = Math.max(x.b, u.b); } });
LVO.forEach(lv => { const x = LVL[lv]; x.n = Math.max(x.b - x.a + 1, +((COURSE.lvplan || {})[lv]) || 0); });
const unitOf = L => UN.findIndex(u => L >= u.a && L <= u.b);
const lvOf = L => { const u = UN[unitOf(L)]; return u ? u.lv : LVO[LVO.length - 1]; };
const VIS = LS.map((_, L) => !LVF || lvOf(L) === LVF), V0 = Math.max(0, VIS.indexOf(true)), NV = VIS.filter(Boolean).length;
const app = document.getElementById("app"), toastEl = document.getElementById("toast");
const KEY = "ingilizce-b1-v1", GOAL = 200, FILE = !!EMB;
const EPOCH = 1767225600; /* 1 Ocak 2026; cevap zamanı buradan saniye olarak tutulur: artı doğru, eksi yanlış */
const now = () => Math.max(1, Math.floor(Date.now() / 1000) - EPOCH);
let save = {res:{}, run:{}, snd:1, xp:0, days:{}, best:{}, bd:{}, pf:0, pl:0, start:0};
try { const j = JSON.parse(localStorage.getItem(KEY) || "null"); if (j && typeof j === "object" && j.res) save = Object.assign(save, j); } catch (e) {}
function persistLocal(){ try { localStorage.setItem(KEY, JSON.stringify(save)); } catch (e) {} }
function persist(){ persistLocal(); markDirty(); }

const isQ = q => q.t !== "info";
const TOTAL = G.filter(isQ).length;
const lqs = L => LS[L].qs.filter(isQ);
const stat = qs => ({n: qs.length, done: qs.filter(q => save.res[q.id] != null).length, ok: qs.filter(q => save.res[q.id] > 0).length});
const mistakes = () => G.filter(q => isQ(q) && VIS[q.L] && save.res[q.id] < 0);
const lessonDone = L => { const st = stat(lqs(L)); return st.done === st.n; };
const touched = L => lqs(L).some(q => save.res[q.id] != null);
const unitDone = u => { for (let L = UN[u].a; L <= UN[u].b; L++) if (!lessonDone(L)) return false; return true; };
const okCount = () => { let n = 0; for (const k in save.res) if (save.res[k] > 0) n++; return n; };
const nextLesson = () => LS.findIndex((_, L) => VIS[L] && L >= (save.start || 0) && !lessonDone(L));
const known = L => lessonDone(L) || L < (save.start || 0);       /* bitti ya da seviye testiyle "biliyorsun" sayıldı */
const chip = st => `<span class="st${st.done === 0 ? " none" : st.ok === st.n ? " full" : ""}">${st.ok}/${st.n}</span>`;
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const plain = s => String(s).replace(/<[^>]+>/g, "");
const UP = s => String(s).toLocaleUpperCase("tr");
function shuffle(a, avoidSame){
  let b = a.slice(), n = 0;
  do { for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } }
  while (avoidSame && b.length > 1 && b.every((v, i) => v === a[i]) && ++n < 20);
  return b;
}

/* ---------- puan, günlük hedef, seri, rozetler ---------- */
const dkey = d => { d = d || new Date(); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); };
const today = () => save.days[dkey()] || 0;
function streak(){
  let n = 0; const d = new Date();
  if ((save.days[dkey(d)] || 0) < GOAL) d.setDate(d.getDate() - 1);
  while ((save.days[dkey(d)] || 0) >= GOAL && n < 9999) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
const BADGES = [
  ["first", "👣", "İlk adım", "İlk dersini bitir", () => LS.some((_, L) => lessonDone(L))],
  ["perfect", "🎯", "Tam isabet", "Bir dersi hiç yanlışsız bitir", () => !!save.pf],
  ["s3", "🔥", "3 gün seri", "Üç gün üst üste günlük hedefi tut", () => streak() >= 3],
  ["s7", "⚡", "7 gün seri", "Yedi gün üst üste günlük hedefi tut", () => streak() >= 7],
  ["c100", "💯", "100 doğru", "100 soruyu doğru cevapla", () => okCount() >= 100],
  ["c400", "🏆", "400 doğru", "400 soruyu doğru cevapla", () => okCount() >= 400]
/* ünite rozetleri ünite listesinden kurulur: kimlik "u<ünite numarası>", simge, ad ve açıklama meta.py'deki BD tablosundan (u.bd).
   Bir seviyenin son ünitesinin rozeti o seviyenin "tamam" rozetidir. Seviye dosyasında yalnız o seviyenin ünite rozetleri listelenir. */
].concat(UN.map((u, i) => (!LVF || u.lv === LVF) && ["u" + (i + 1)].concat(u.bd || ["🏅", "Ünite " + (i + 1), "Ünite " + (i + 1) + " bitti"], [() => unitDone(i)])).filter(Boolean), [
  ["hiz", "🚀", "Hızlı parmak", "Hız turunda 20 doğru yap", () => (save.best.hiz || 0) >= 20],
  ["dinle", "👂", "İyi kulak", "Dinleme turunda 10'da 10 yap", () => (save.best.dinle || 0) >= 10],
  ["mem", "🧠", "Hafıza ustası", "Hafıza oyununu 10 hamlede bitir", () => (save.best.mem || 0) >= 90]
]);
const nBadges = () => BADGES.filter(b => save.bd[b[0]]).length;
let toastT = null;
function toast(msg){
  toastEl.textContent = msg; toastEl.classList.add("on");
  clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove("on"), 3200);
}
function checkBadges(quiet){
  const got = BADGES.filter(b => !save.bd[b[0]] && b[4]());
  got.forEach(b => { save.bd[b[0]] = now(); });
  if (got.length && !quiet) toast("Yeni rozet: " + got.map(b => b[1] + " " + b[2]).join(", "));
  return got.length;
}
function addXP(n){
  const k = dkey(), was = save.days[k] || 0;
  save.xp += n; save.days[k] = was + n;
  const b = checkBadges();
  if (!b && was < GOAL && was + n >= GOAL) toast("Günlük hedef tamam! 🔥 Seri: " + streak() + " gün");
}
function confetti(){
  try {
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = document.createElement("div"), cols = ["#E76F51", "#2A9D8F", "#E9B44C", "#5B6CC8", "#B56576"];
    c.className = "cf";
    for (let i = 0; i < 40; i++) {
      const s = document.createElement("i");
      s.style.cssText = `left:${Math.random() * 100}%;background:${cols[i % 5]};animation-delay:${Math.random() * .5}s;animation-duration:${1.6 + Math.random() * 1.2}s`;
      c.appendChild(s);
    }
    document.body.appendChild(c); setTimeout(() => c.remove(), 3600);
  } catch (e) {}
}

/* ---------- ses: audio/ klasöründeki kayıtlar (tek dosyalı sürümde sayfanın içine gömülü); dosya adı İngilizce metinden türetilir ---------- */
const aid = t => t[0] === "@" ? t.slice(1) : t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\?/g, "q").replace(/[^a-z0-9]/g, "");
let audioOK = true, curA = null, actx = null; const AC = {};
/* Claude bağlantısında sesler tek tek dosya değil, ders paketleri hâlinde gelir (p/<ders>.json: [[numara, base64], …]); oradaki bir sürüm en çok 512 dosya
   tutabildiği için. PK[numara] = paketin ders numarası. Paket ilk gerektiğinde indirilir, sesler bellekte blob adresi olur. GitHub sürümünde PK yoktur. */
const PB = {}, PQ = {};
function pack(n){
  return PQ[n] || (PQ[n] = fetch("p/" + n + ".json").then(r => { if (!r.ok) throw 0; return r.json(); }).then(rows => {
    rows.forEach(row => { const b = atob(row[1]), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); PB[row[0]] = URL.createObjectURL(new Blob([u], {type: "audio/mpeg"})); });
    return true;
  }).catch(() => { delete PQ[n]; return false; }));
}
const packOf = text => { const n = PK && text ? AM[aid(text)] : 0; return n && !PB[n] ? PK[n] || 0 : 0; };
function warm(texts){ if (!PK) return; const s = {}; texts.forEach(t => { const n = packOf(t); if (n) s[n] = 1; }); Object.keys(s).forEach(n => pack(+n)); }
const srcOf = id => EMB ? (EMB[id] ? "data:audio/mpeg;base64," + EMB[id] : "") : !AM[id] ? "" : PK ? (PB[AM[id]] || "") : "a/" + AM[id] + ".mp3";
let wantA = null;
/* Her ses için bir Audio öğesi saklanır (tekrar dinlemek anında olsun diye), ama en çok ACN tanesi: Chrome bir sayfada belli sayının üstünde ses öğesine
   izin vermiyor ("too many WebMediaPlayers"; 1000, eski telefonlarda daha az) ve her öğe bellek tutar. En eski kullanılan bırakılır, yeniden gerekince yeniden kurulur.
   (İkinci A2 birleştirmesinde, 7 Aralık 2026: 100 derslik denemede bir oturumda 1000 farklı ses çalınınca yeni sesler engelleniyordu.) */
const ACQ = [], ACN = 24;
function keepA(id){
  if (id === "hello") return;
  const i = ACQ.indexOf(id); if (i >= 0) ACQ.splice(i, 1); ACQ.push(id);
  while (ACQ.length > ACN) { const k = ACQ.shift(), o = AC[k]; delete AC[k]; try { o.pause(); o.removeAttribute("src"); o.load(); } catch (e) {} }
}
function play(text, rate){
  if (!text || !audioOK) return;
  try {
    const id = aid(text), pn = packOf(text);
    wantA = id;
    if (pn) { pack(pn).then(ok => { if (ok && wantA === id && PB[AM[id]]) play(text, rate); }); return; }
    const src = srcOf(id);
    if (!src) return;
    if (curA) curA.pause();
    const a = AC[id] || (AC[id] = new Audio(src));
    keepA(id);
    try { a.currentTime = 0; } catch (e) {}
    try { a.defaultPlaybackRate = a.playbackRate = rate || 1; } catch (e) {}
    curA = a;
    const p = a.play(); if (p && p.catch) p.catch(() => {});
  } catch (e) {}
}
function beep(ok){
  if (!save.snd) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    if (actx.state === "suspended") actx.resume();
    const t = actx.currentTime;
    (ok ? [[660, 0], [880, .09]] : [[196, 0]]).forEach(([f, d]) => {
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = ok ? "sine" : "triangle"; o.frequency.value = f;
      g.gain.setValueAtTime(.0001, t + d); g.gain.exponentialRampToValueAtTime(.16, t + d + .012); g.gain.exponentialRampToValueAtTime(.0001, t + d + (ok ? .16 : .24));
      o.connect(g); g.connect(actx.destination); o.start(t + d); o.stop(t + d + .3);
    });
  } catch (e) {}
}
const ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
const sayBtn = (text, label) => (text && audioOK) ? `<button class="say" data-act="say" data-id="${esc(text)}" aria-label="${esc(label || "Dinle")}">${ICON}</button>` : "";
const rowAudio = r => r[3] === null ? null : plain(r[3] || r[0]);
const qAudio = q => q.t === "info" ? q.ex.map(rowAudio) : [q.say, q.au];
const lessonAudio = L => LS[L].words.map(rowAudio).concat(...LS[L].qs.map(qAudio));
const exs = rows => `<div class="exs">` + rows.map(r => `<div class="ex"><div><div class="e">${r[0]}</div><div class="r">okunuşu: “${r[1]}”</div><div class="t">${r[2]}</div></div>${sayBtn(rowAudio(r), plain(r[0]) + " dinle")}</div>`).join("") + `</div>`;

let openU = {};
let view = "course", cur = 0, run = null, wordsOf = 0, copyAll = 0, gm = null, plr = null, deferred = null;
const cq = () => run.list[run.k];
const TOP = (() => { try { return window.top === window; } catch (e) { return false; } })();
const WEB = TOP && location.protocol === "https:";
const STANDALONE = (() => { try { return TOP && ((window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true); } catch (e) { return false; } })();
const IOS = /iPad|iPhone|iPod/.test(navigator.userAgent);

/* ---------- cihazlar arası eşitleme: db varsa ilerleme kişinin kendi alanına yazılır, yoksa yalnız bu cihazda kalır ---------- */
let sync = "off", ref = null, dirty = false, pushing = false, pushTimer = null, fails = 0;
function setSync(s){ if (sync !== s) { sync = s; if (view === "course") draw(); } }
function mergeIn(d){
  let ch = false;
  if (!d || typeof d !== "object") return false;
  const rr = d.res && typeof d.res === "object" ? d.res : {};
  for (const id in rr) {
    const v = +rr[id], c = save.res[id];
    if (!byId[id] || !v) continue;
    if (c == null || Math.abs(v) > Math.abs(c)) { save.res[id] = v; ch = true; }
  }
  const ru = d.run && typeof d.run === "object" ? d.run : {};
  for (const L in ru) {
    const x = ru[L], c = save.run[L];
    if (!x || typeof x !== "object" || !LS[L]) continue;
    if (!c || (+x.t || 0) > (+c.t || 0)) { save.run[L] = JSON.parse(JSON.stringify(x)); ch = true; }
  }
  if ((+d.xp || 0) > save.xp) { save.xp = +d.xp; ch = true; }
  ["days", "best"].forEach(k => {
    const o = d[k] && typeof d[k] === "object" ? d[k] : {};
    for (const x in o) { const v = +o[x] || 0; if (v > (save[k][x] || 0)) { save[k][x] = v; ch = true; } }
  });
  const bd = d.bd && typeof d.bd === "object" ? d.bd : {};
  for (const x in bd) if (!save.bd[x]) { save.bd[x] = +bd[x] || 1; ch = true; }
  if (d.pf && !save.pf) { save.pf = 1; ch = true; }
  if (d.pl && !save.pl) { save.pl = 1; save.start = Math.min(LS.length, Math.max(0, +d.start || 0)); ch = true; }
  return ch;
}
function localAhead(d){
  const rr = (d && d.res) || {}, ru = (d && d.run) || {};
  for (const id in save.res) if (Math.abs(save.res[id]) > Math.abs(+rr[id] || 0)) return true;
  for (const L in save.run) { const x = ru[L]; if (!x || (+save.run[L].t || 0) > (+x.t || 0)) return true; }
  return save.xp > (+(d && d.xp) || 0) || (save.pl && !(d && d.pl));
}
function markDirty(){
  if (!ref) return;
  dirty = true; clearTimeout(pushTimer); pushTimer = setTimeout(push, 5000);
}
async function push(){
  clearTimeout(pushTimer); pushTimer = null;
  if (!ref || !dirty || pushing) return;
  pushing = true; dirty = false; let wait = 5000;
  try { await ref.set({v: 2, res: save.res, run: save.run, xp: save.xp, days: save.days, best: save.best, bd: save.bd, pf: save.pf, pl: save.pl, start: save.start, t: now()}); fails = 0; setSync("on"); }
  catch (e) {
    const c = e && e.code;
    if ((c === "unavailable" || c === "resource_exhausted") && ++fails < 3) { dirty = true; wait = 20000; }
    else if (c === "unavailable" || c === "resource_exhausted") { fails = 0; }
    else { ref = null; setSync("off"); }
  }
  pushing = false;
  if (dirty && ref) pushTimer = setTimeout(push, wait);
}
async function initSync(){
  try {
    if (!window.claude || typeof window.claude.use !== "function") return;
    const got = await Promise.all([window.claude.use("db"), window.claude.use("user")]);
    const db = got[0], user = got[1];
    if (!db || !user) return;
    const uid = await user.id();
    if (!uid) return;
    ref = db.doc("data/users/" + uid + "/b1");
    ref.onSnapshot(snap => {
      try {
        const d = snap.exists ? snap.data() : null, m = snap.metadata || {};
        if (d && mergeIn(d)) { checkBadges(true); persistLocal(); if (view === "course" || view === "home") draw(); }
        if (!m.fromCache) {
          setSync("on");
          if (!m.hasPendingWrites && !pushing && localAhead(d)) markDirty();
        }
      } catch (e) {}
    }, () => { ref = null; setSync("off"); });
  } catch (e) { ref = null; }
}

/* ---------- internetsiz kullanım: bütün sesler telefona (Cache Storage, SES) indirilir; sw.js internet yokken oradan çalar ----------
   Yalnız GitHub sürümünde (WEB, PK yok, sesler sayfaya gömülü değil). Dinlenen her ses zaten kendiliğinden önbelleğe girer; düğme kalanları toplu indirir.
   İndirme kaldığı yerden sürer (önbellekte olan atlanır); ?dl ile istenir ki service worker karışmasın. AMB: seslerin toplam boyutu (MB), build.py yazar.
   Yeni dersler eklenince yeni sesler eksik görünür; panel yeniden üste çıkar. (11 Aralık 2026) */
const SES = "ses-1", DLOK = WEB && !PK && !FILE && typeof caches !== "undefined" && "serviceWorker" in navigator;
const ANUMS = DLOK ? Array.from(new Set(Object.values(AM))).sort((a, b) => a - b) : [];
const DLKEY = KEY + "-dl";
const dl = {have: -1, busy: false, err: "", del: 0, on: (() => { try { return !!localStorage.getItem(DLKEY); } catch (e) { return false; } })()};
const fmt = n => (+n || 0).toLocaleString("tr-TR");
const mbLeft = () => Math.max(1, Math.round(AMB * (ANUMS.length - Math.max(0, dl.have)) / Math.max(1, ANUMS.length)));
async function dlCount(){
  const c = await caches.open(SES), s = new Set();
  (await c.keys()).forEach(r => { const m = /\/a\/(\d+)\.mp3$/.exec(r.url); if (m) s.add(+m[1]); });
  dl.have = ANUMS.filter(n => s.has(n)).length;
  return s;
}
let dlT = 0;
function dlShow(){
  const t = Date.now(); if (t - dlT < 200 && dl.have < ANUMS.length) return; dlT = t;
  const i = document.getElementById("dli"), x = document.getElementById("dlt"), pc = Math.floor(100 * dl.have / ANUMS.length);
  if (i) i.style.width = pc + "%";
  if (x) x.textContent = fmt(dl.have) + " / " + fmt(ANUMS.length) + " · %" + pc;
}
async function dlStart(){
  if (dl.busy || !DLOK) return;
  dl.busy = true; dl.err = ""; dl.del = 0; dl.on = true;
  try { localStorage.setItem(DLKEY, "1"); } catch (e) {}
  draw();
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); } catch (e) {}
  let stop = "", fail = 0;
  try {
    const c = await caches.open(SES), s = await dlCount(), todo = ANUMS.filter(n => !s.has(n));
    const k0 = todo.indexOf(AM.hello); if (k0 > 0) { todo.splice(k0, 1); todo.unshift(AM.hello); }
    let i = 0; dlShow();
    const one = async n => {
      const u = "a/" + n + ".mp3";
      for (let t = 0; t < 3 && !stop; t++) {
        try {
          const r = await fetch(u + "?dl", {cache: "no-store"});
          if (r.status !== 200) throw new Error("http " + r.status);
          await c.put(u, r); dl.have++; dlShow(); return;
        } catch (e) {
          if (e && e.name === "QuotaExceededError") { stop = "yer"; return; }
          await new Promise(ok => setTimeout(ok, 700 * (t + 1)));
        }
      }
      if (++fail >= 12) stop = stop || "ag";
    };
    const work = async () => { while (!stop && i < todo.length) await one(todo[i++]); };
    await Promise.all([work(), work(), work(), work()]);
    await dlCount();
  } catch (e) { stop = stop || "ag"; }
  if (dl.have < ANUMS.length) dl.err = stop === "yer" ? "Telefonda yer kalmadı. Biraz yer açıp yeniden dene; inen sesler silinmedi."
    : navigator.onLine === false ? "İnternet bağlantısı kesildi. Bağlanınca kaldığı yerden devam edebilirsin."
    : "Bazı sesler inmedi. Biraz sonra kaldığı yerden devam et.";
  else toast("Bütün sesler telefonda. Artık internetsiz de çalışır.");
  dl.busy = false;
  if (view === "course") draw();
}
async function dlDelete(){
  dl.del = 0;
  try { await caches.delete(SES); } catch (e) {}
  dl.on = false; try { localStorage.removeItem(DLKEY); } catch (e) {}
  try { await dlCount(); } catch (e) { dl.have = 0; }
  if (view === "course") draw();
}
function vOffline(){
  if (!DLOK || dl.have < 0) return "";
  const N = ANUMS.length, full = dl.have >= N;
  let h = `<section class="panel"><div class="lh">İnternetsiz kullanım</div>`;
  if (dl.busy) {
    const pc = Math.floor(100 * dl.have / N);
    h += `<p class="lead">Sesler telefona iniyor…</p><div class="dlb"><span class="tr"><i id="dli" style="width:${pc}%"></i></span><b id="dlt">${fmt(dl.have)} / ${fmt(N)} · %${pc}</b></div>`
      + `<p class="foot">Bu sırada ders çözebilirsin. Uygulamayı kapatırsan sonra kaldığı yerden devam eder.</p>`;
  } else if (full) {
    h += `<p class="lead">✓ Bütün sesler telefonda. İnternet olmadan da her ders sesli çalışır.</p>`;
    h += dl.del ? `<p class="foot">Sesler telefondan silinsin mi? İnternet varken dersler yine sesli çalışır; internetsiz kullanmak için yeniden indirmen gerekir.</p><div class="two"><button class="secondary" data-act="dldel2">Sil</button><button class="secondary" data-act="dlno">Vazgeç</button></div>`
      : `<button class="ghost lnk" data-act="dldel">Sesleri telefondan sil${AMB ? ` (yaklaşık ${AMB} MB yer açar)` : ""}</button>`;
  } else {
    h += dl.on ? `<p class="lead">Seslerin <b>${fmt(dl.have)} / ${fmt(N)}</b> tanesi telefonda. Kalanını da indir; internet olmadan da her ders sesli çalışsın.</p>`
      : `<p class="lead">Derslerin bütün seslerini bir kez telefona indir; sonra internet olmadan da her ders sesli çalışır.</p>`;
    if (dl.err) h += `<p class="foot err">${dl.err}</p>`;
    h += `<p class="foot">${AMB ? `İndirilecek: yaklaşık ${mbLeft()} MB. ` : ""}Wi-Fi'deyken indirmen iyi olur.${IOS && !STANDALONE ? " iPhone'da önce uygulamayı ana ekrana ekle (aşağıda anlatılıyor), sesleri ana ekrandaki uygulamadan indir." : ""}</p>`
      + `<button class="secondary" data-act="dl">${dl.on ? "Kaldığı yerden devam et" : "Sesleri telefona indir"}</button>`;
  }
  return h + `</section>`;
}

/* ---------- ilerleme yedeği: ilerleme bir koda (IB3-…) çevrilir, kişi kendine gönderir; başka telefonda yapıştırınca mergeIn ile eklenir (hiçbir şey silinmez) ----------
   Kod: {v:3, r:[[ders no, [değer…]]…], run, xp, days, best, bd, pf, pl, start} → JSON → gzip → base64url. r'de dersin her sorusu sırayla bir sayıdır:
   -1 çözülmemiş; yoksa zigzag(zaman − önceki çözülen sorunun zamanı) × 2 + (doğruysa 1). Zamanlar ardışık farkla tutulduğu için kod kısa kalır
   (5.191 sorunun hepsi çözülmüşken yaklaşık 10 bin karakter; WhatsApp mesaj sınırı 65 bin). CompressionStream yoksa sıkıştırmasız: IB3J-…
   Kod mesajın en sonundadır; geri yüklerken metnin içinden düzenli ifadeyle bulunur. (11 Aralık 2026) */
const bk = {m: 0, code: "", copy: 0, txt: "", msg: "", busy: false};
const b64u = u => { let s = ""; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
const unb64u = t => { const s = atob(t.replace(/-/g, "+").replace(/_/g, "/")), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; };
const gz = async (u, on) => new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(on ? new CompressionStream("gzip") : new DecompressionStream("gzip"))).arrayBuffer());
function bkPack(){
  const r = []; let prev = 0;
  LS.forEach((d, L) => {
    const a = [];
    d.qs.forEach(q => { const v = +save.res[q.id] || 0; if (!v) { a.push(-1); return; } const t = Math.abs(v), dd = t - prev; prev = t; a.push((dd >= 0 ? 2 * dd : -2 * dd - 1) * 2 + (v > 0 ? 1 : 0)); });
    while (a.length && a[a.length - 1] === -1) a.pop();
    if (a.length) r.push([L + 1, a]);
  });
  return {v: 3, r, run: save.run, xp: save.xp, days: save.days, best: save.best, bd: save.bd, pf: save.pf, pl: save.pl, start: save.start};
}
function bkUnpack(o){
  if (!o || o.v !== 3 || !Array.isArray(o.r)) throw new Error("biçim");
  const res = {}; let prev = 0;
  o.r.forEach(e => { const L = +e[0]; (Array.isArray(e[1]) ? e[1] : []).forEach((x, i) => { x = +x; if (!(x >= 0)) return; const ok = x % 2, z = (x - ok) / 2; prev += z % 2 ? -(z + 1) / 2 : z / 2; if (prev > 0) res[L + "-" + i] = ok ? prev : -prev; }); });
  return Object.assign({}, o, {res});
}
async function bkMake(){
  const j = new TextEncoder().encode(JSON.stringify(bkPack())), z = typeof CompressionStream !== "undefined";
  return (z ? "IB3-" : "IB3J-") + b64u(z ? await gz(j, true) : j);
}
const bkText = code => `İngilizce B1 ilerleme yedeğim (${new Date().toLocaleDateString("tr-TR")}: ${fmt(stat(G.filter(isQ)).done)} soru, ${fmt(save.xp)} puan).\nGeri yüklemek için uygulamada "Yedeği geri yükle"ye dokun ve bu mesajın tamamını yapıştır.\n\n${code}`;
async function bkLoad(txt){
  const m = /IB3(J?)-([A-Za-z0-9_-]{8,})/.exec(txt || "");
  if (!m) return "Yedek kodu bulunamadı. Kendine gönderdiğin mesajın tamamını kopyalayıp buraya yapıştır.";
  let o;
  try {
    let u = unb64u(m[2]);
    if (!m[1]) { if (typeof DecompressionStream === "undefined") return "Bu telefonun tarayıcısı yedeği açamıyor. Tarayıcıyı güncelleyip yeniden dene."; u = await gz(u, false); }
    o = bkUnpack(JSON.parse(new TextDecoder().decode(u)));
  } catch (e) { return "Kod okunamadı. Mesajın tamamını eksiksiz yapıştırdığından emin ol."; }
  const ch = mergeIn(o);
  if (ch) { checkBadges(true); persist(); }
  return ch ? "" : "Bu yedekteki ilerlemenin hepsi zaten bu telefonda var.";
}
function vBackup(){
  let h = `<section class="panel"><div class="lh">İlerleme yedeği</div>`;
  if (bk.m === 1) {
    if (!bk.code) h += `<p class="lead">Yedek hazırlanıyor…</p>`;
    else {
      h += `<p class="lead">Yedeğin hazır. Kendine WhatsApp'tan gönder ya da bir yere kaydet. Yeni telefonda "Yedeği geri yükle" ile geri gelir.</p><div class="cta">`
        + (navigator.share && TOP ? `<button class="secondary" data-act="bkshare">Kendine gönder (WhatsApp vb.)</button>` : `<a class="secondary" href="https://wa.me/?text=${encodeURIComponent(bkText(bk.code))}" target="_blank" rel="noopener">WhatsApp'ta kendine gönder</a>`)
        + `<button class="secondary" data-act="bkcopy">${bk.copy === 1 ? "Kopyalandı" : "Yedeği kopyala"}</button><button class="ghost" data-act="bkno">Kapat</button></div>`;
      if (bk.copy === 2) h += `<pre class="copybox bkc">${esc(bkText(bk.code))}</pre><p class="foot">Kopyalama izni verilmedi. Yukarıdaki metne basılı tutup tamamını seç ve kopyala.</p>`;
    }
  } else if (bk.m === 2) {
    h += `<p class="lead">Kendine gönderdiğin yedek mesajının tamamını kopyala, aşağıya yapıştır. Yedekteki ilerleme bu telefondakiyle birleşir; hiçbir şey silinmez.</p>`
      + `<textarea id="bkt" class="ti bkt" rows="4" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="Yedek mesajını buraya yapıştır">${esc(bk.txt)}</textarea>`
      + (bk.msg ? `<p class="foot err">${bk.msg}</p>` : "")
      + `<div class="two"><button class="secondary" data-act="bkload"${bk.busy ? " disabled" : ""}>${bk.busy ? "Yükleniyor…" : "Yükle"}</button><button class="secondary" data-act="bkno">Vazgeç</button></div>`;
  } else {
    h += `<p class="lead">İlerlemen bu telefonda saklanıyor. Telefon değiştirirsen ya da tarayıcı verilerini silersen kaybolmasın diye arada bir yedek al.</p>`
      + `<div class="cta"><button class="secondary" data-act="bkmake">Yedek al</button><button class="secondary" data-act="bkput">Yedeği geri yükle</button></div>`;
  }
  return h + `</section>`;
}

/* ---------- ekranlar ---------- */
/* ---------- ana ekran başlığı: seviye ödül amblemi ----------
   Yazı yok: iki defne dalı, tepede yıldız, ortada çizilerek gelen seviye adı ("A1", "A2", "B1"). Amblem, sıradaki dersin seviyesini gösterir
   (bütün dersler bittiyse son seviyeyi; seviye dosyasında o dosyanın seviyesini). Çevredeki çentiklerin her biri o seviyenin bir dersidir
   (sayısı meta.py lvplan); biten ya da seviye testiyle "biliyorsun" sayılan dersin çentiği altın yanar, henüz hazır olmayan dersin çentiği soluktur.
   Giriş hareketi sayfa açılışında ve seviye değişince bir kez oynar; sayfa o sırada yeniden çizilirse kaldığı yerden sürer (--t0).
   Yeni biten dersin çentiği dönüşte bir kez parlar. */
const GLYPH = {      /* seviye adının çizgileri: l1 harf, l2 harfin ikinci çizgisi, l3 rakam (her biri pathLength 100 ile çizilir) */
  A1: ["M-27.5 24L-10.5-24L6.5 24", "M-21.8 8H.8", "M17-13L28-24V24"],
  A2: ["M-31.5 24L-14.5-24L2.5 24", "M-25.8 8H-3.2", "M12.5-12.5C13-19.6 17.3-24 22.4-24C27.7-24 31.5-20.2 31.5-14.4C31.5-8.2 27.6-3.4 12.5 24H32.5"],
  B1: ["M-24.5 24V-24", "M-24.5-24H-11.5C-3.6-24 .4-19.5.4-12.8C.4-6-3.6-1.3-11.5-1.3H-24.5M-11.5-1.3C-1.9-1.3 2.6 3.5 2.6 11.3C2.6 19.2-1.9 24-11.5 24H-24.5", "M13.5-13L24.5-24V24"]
};
/* 11 Aralık 2026: birden çok seviye hazırsa amblem tek seviye yerine seviye aralığını gösterir ("A1 – A2"; B1 dersleri gelince "A1 – B1").
   Çentikler o aralıktaki bütün derslerdir (şimdi 100). Giriş: önce ilk seviye, sonra çizgi, sonra son seviye çizilerek gelir, yıldız açılır.
   Sonra döngü (6 sn): ilk seviye parlar, çizgi boyunca bir ışık ilk seviyeden sona yürür, son seviye parlar, ardından üstünden ışık süzülür.
   Döngü --t0 ile sürdüğü için sayfa yeniden çizilince baştan başlamaz. Hareket azaltma açıksa amblem durağandır. Tek seviyeli yedek dosyada eski hâl. */
const GX = {A1: [-27.5, 28], A2: [-31.5, 32.5], B1: [-24.5, 24.5]};      /* her seviye adının yatay sınırları (GLYPH birimiyle) */
let heroT = 0, heroLit = null, heroLv = "";
const heroLevel = () => { if (LVF) return LVF; const n = nextLesson(); return lvOf(n >= 0 ? n : LS.length - 1); };
const heroLvs = () => LVF || LVO.length < 2 ? [heroLevel()] : [LVO[0], LVO[LVO.length - 1]];
function emblem(){
  const lvs = heroLvs(), rg = lvs.length > 1, lv = lvs.join("–"), XS = rg ? LVO : lvs;
  const lit = [], na = [];
  XS.forEach(v => { const X = LVL[v] || {a: 0, b: LS.length - 1, n: LS.length}; for (let i = 0; i < X.n; i++) { const L = X.a + i; na.push(L > X.b); lit.push(L <= X.b && known(L)); } });
  const n = lit.length, k = lit.filter(Boolean).length, ready = na.filter(x => !x).length, ki = Math.min(1, 60 / n);
  if (heroLv && heroLv !== lv) { heroT = 0; heroLit = null; }       /* seviye değişti: yeni amblem baştan çizilir */
  const el = heroT ? Date.now() - heroT : 0; if (!heroT) heroT = Date.now();
  const P = (r, a) => { const t = a * Math.PI / 180; return (r * Math.cos(t)).toFixed(2) + " " + (r * Math.sin(t)).toFixed(2); };
  let tk = "";
  for (let i = 0; i < n; i++) { const a = -90 + 360 * (i + .5) / n;
    tk += `<path class="tk${lit[i] ? " on" : ""}${na[i] ? " na" : ""}${lit[i] && heroLit && !heroLit[i] ? " new" : ""}" style="--i:${+(i * ki).toFixed(1)}" d="M${P(48.5, a)}L${P(lit[i] ? 56.5 : 54.5, a)}"/>`; }
  heroLit = lit; heroLv = lv;
  const LEAF = "M0 0C4.1-4.4 4.2-11.8 0-17.5C-4.2-11.8-4.1-4.4 0 0Z", N = 9;
  let br = `<path class="stem" d="M${P(74, 99)}A74 74 0 0 1 ${P(74, 243)}"/>`;
  for (let j = 0; j < N; j++) { const a = 106 + 132 * j / (N - 1), s = 1 - .36 * j / (N - 1), f = a + 180;
    br += `<g transform="translate(${P(74, a)}) rotate(${(f - 34).toFixed(1)}) scale(${s.toFixed(3)})"><path class="lf" style="--i:${j}" d="${LEAF}"/></g>`
        + `<g transform="translate(${P(74, a)}) rotate(${(f + 34).toFixed(1)}) scale(${(s * .86).toFixed(3)})"><path class="lf in" style="--i:${j}" d="${LEAF}"/></g>`; }
  br += `<g transform="translate(${P(74, 243)}) rotate(63) scale(.62)"><path class="lf" style="--i:${N}" d="${LEAF}"/></g>`;
  let star = ""; for (let i = 0; i < 10; i++) star += (i ? "L" : "M") + P(i % 2 ? 3.9 : 9, -90 + 36 * i); star += "Z";
  const SP = "M0-6Q.9-.9 6 0Q.9.9 0 6Q-.9.9-6 0Q-.9-.9 0-6Z", ST = `fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round"`;
  let word, mask;
  if (!rg) {
    const GL = GLYPH[lv] || GLYPH.A1;
    word = GL.map((d, j) => `<path class="ln l${j + 1}" pathLength="100" d="${d}"/>`).join("");
    mask = `<path d="${GL.join("")}" ${ST} stroke-width="8.6"/>`;
  } else {             /* "A1 – A2": iki seviye adı .52 ölçekle, aralarında 8 birimlik çizgi (yuvarlak uçlarla 13), iki yanında boşluk */
    const s = .52, g = 8.5, dl = 8, lo = lvs[0], hi = lvs[1], g1 = GX[lo] || GX.A1, g2 = GX[hi] || GX.A1;
    const w1 = (g1[1] - g1[0]) * s, w2 = (g2[1] - g2[0]) * s, x0 = -(w1 + w2 + 2 * g + dl) / 2;
    const t1 = `translate(${(x0 - g1[0] * s).toFixed(2)} 0) scale(${s})`, t2 = `translate(${(x0 + w1 + 2 * g + dl - g2[0] * s).toFixed(2)} 0) scale(${s})`;
    const d1 = x0 + w1 + g, D = `M${d1.toFixed(2)} 0H${(d1 + dl).toFixed(2)}`, G1 = GLYPH[lo] || GLYPH.A1, G2 = GLYPH[hi] || GLYPH.A2;
    word = `<g transform="${t1}">${G1.map((d, j) => `<path class="ln l${j + 1}" pathLength="100" d="${d}"/>`).join("")}<path class="hl h1" d="${G1.join("")}"/></g>`
      + `<path class="ln dsh" pathLength="100" d="${D}"/><circle class="dot" cx="${d1.toFixed(2)}" cy="0" r="2.6"/>`
      + `<g transform="${t2}">${G2.map((d, j) => `<path class="ln r${j + 1}" pathLength="100" d="${d}"/>`).join("")}<path class="hl h2" d="${G2.join("")}"/></g>`;
    mask = `<g transform="${t1}"><path d="${G1.join("")}" ${ST} stroke-width="9.4"/></g><path d="${D}" ${ST} stroke-width="4.9"/><g transform="${t2}"><path d="${G2.join("")}" ${ST} stroke-width="9.4"/></g>`;
  }
  return `<header class="hero a1${rg ? " rg" : ""}${el < (rg ? 3300 : 2600) ? " go" : ""}${k === n ? " full" : ""}" data-lv="${lv}" style="--t0:-${el}ms"><h1 class="vh">İngilizce ${lv} düzeyi: ${n} dersin ${k} tanesi tamam${ready < n ? `, ${ready} ders hazır` : ""}</h1>`
    + `<svg viewBox="-112 -100 224 196" aria-hidden="true" focusable="false"><defs>`
    + `<linearGradient id="a1g" gradientUnits="userSpaceOnUse" x1="-30" y1="-28" x2="30" y2="28"><stop offset="0" stop-color="#FFEDB5"/><stop offset=".5" stop-color="#F4C95D"/><stop offset="1" stop-color="#CF952E"/></linearGradient>`
    + `<linearGradient id="a1h" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>`
    + `<radialGradient id="a1r"><stop offset="0" stop-color="#F4C95D" stop-opacity=".16"/><stop offset=".55" stop-color="#F4C95D" stop-opacity=".05"/><stop offset="1" stop-color="#F4C95D" stop-opacity="0"/></radialGradient>`
    + `<mask id="a1m" maskUnits="userSpaceOnUse" x="-52" y="-40" width="104" height="80">${mask}</mask></defs>`
    + `<circle class="glow" r="98" fill="url(#a1r)"/><g class="ring">${tk}</g><g>${br}</g><g transform="scale(-1 1)">${br}</g>`
    + `<circle class="knot" cy="74.5" r="2.7"/><g transform="translate(0 -77)"><path class="star" d="${star}"/></g>`
    + word + `<g mask="url(#a1m)"><g transform="skewX(-18)"><rect class="shn" x="-80" y="-40" width="22" height="80" fill="url(#a1h)"/></g></g>`
    + `<g transform="translate(-99 -62)"><path class="sp" style="--d:.2s" d="${SP}"/></g><g transform="translate(101 -34) scale(.7)"><path class="sp" style="--d:1.5s" d="${SP}"/></g><g transform="translate(92 66) scale(.85)"><path class="sp" style="--d:2.6s" d="${SP}"/></g>`
    + `</svg></header>`;
}
function vCourse(){
  const nextL = nextLesson(), m = mistakes().length, any = Object.keys(save.res).length > 0;
  const st = streak(), td = today(), nb = nBadges(), lastV = VIS.lastIndexOf(true), elsewhere = LVF && lastV < LS.length - 1;
  let h = emblem();
  h += `<div class="stats"><div class="stt"><b>🔥 ${st}</b><span>gün seri</span></div><div class="stt"><b>⭐ ${save.xp}</b><span>puan</span></div><button class="stt" data-act="badges"><b>🏅 ${nb}/${BADGES.length}</b><span>rozet</span></button></div>`;
  h += `<div class="goal${td >= GOAL ? " hit" : ""}"><div class="gl"><span>${td >= GOAL ? "Bugünkü hedef tamam" : "Bugünkü hedef"}</span><b>${Math.min(td, 99999)} / ${GOAL} puan</b></div><div class="tr"><i style="width:${Math.min(100, 100 * td / GOAL)}%"></i></div></div>`;
  h += `<div class="cta">`;
  if (nextL >= 0) h += `<button class="primary" data-act="lesson" data-v="${nextL}">${any ? "Devam et" : "Başla"}: Ders ${nextL + 1} · ${LS[nextL].h1}</button>`;
  else if (VIS.every((v, L) => !v || lessonDone(L))) h += `<section class="panel"><div class="lh">${elsewhere ? `${LVF} derslerinin hepsi bitti` : "Hazır derslerin hepsi bitti"}</div><p class="lead">Bütün soruları çözdün. ${elsewhere ? "Sonraki seviyenin dersleri ayrı dosyada. Bu dosyada" : "Yeni dersler eklenene kadar"} aşağıdan istediğin derse dönebilir, oyunlarla tekrar edebilirsin.</p></section>`;
  else h += `<section class="panel"><div class="lh">Seviye testi sonucu</div><p class="lead">${elsewhere ? `Bu dosyadaki ${NV} dersin konularını biliyorsun. Sonraki seviyenin dersleri ayrı dosyada; bu dosyada` : `Şu anda hazır olan ${NV} dersin konularını biliyorsun. Yeni dersler eklendiğinde buradan devam edersin; o zamana kadar`} ünite sınavlarını çözerek kendini deneyebilirsin.</p></section>`;
  if (!save.pl && !any) h += `<section class="panel"><div class="lh">Biraz İngilizcen var mı?</div><p class="lead">Beş dakikalık testle sana uygun dersten başla. Hiç bilmiyorsan teste gerek yok; doğrudan Ders 1'e geç.</p><button class="secondary" data-act="pl">Seviyemi belirle</button></section>`;
  if (m) h += `<button class="secondary" data-act="mist">Yanlışlarımı tekrar çöz (${m})</button>`;
  h += `</div>`;
  if (DLOK && dl.have >= 0 && (dl.busy || dl.have < ANUMS.length)) h += vOffline();
  h += `<div class="lh">Oyunlar</div><div class="games">`
    + `<button class="gcard" data-act="game" data-id="hiz"><span class="gi">🚀</span><b>Hız turu</b><span>60 saniyede kaç kelime?</span></button>`
    + (audioOK ? `<button class="gcard" data-act="game" data-id="dinle"><span class="gi">👂</span><b>Dinleme turu</b><span>Duyduğunu bul</span></button>` : "")
    + `<button class="gcard" data-act="game" data-id="mem"><span class="gi">🧠</span><b>Hafıza</b><span>Çiftleri eşleştir</span></button></div>`;
  /* üniteler: bütün dersleri biten (ya da seviye testiyle bilinen) ünite kapalı gelir; başlığına dokununca dersleri açılır (openU, yalnız bu oturum) */
  UN.forEach((u, ui) => {
    if (!VIS[u.a]) return;
    let fin = true; for (let L = u.a; L <= u.b; L++) if (!known(L)) { fin = false; break; }
    const shut = fin && !openU[ui], head = `<div class="lh">Ünite ${ui + 1} · ${u.lv}${fin ? ` <i class="uok">✓ tamam</i>` : ""}</div><b>${u.t}</b>${shut ? "" : `<span>${u.sub}</span>`}`;
    h += fin ? `<button class="unit fin" data-act="unit" data-v="${ui}" aria-expanded="${shut ? "false" : "true"}">${head}<i class="ut">${shut ? `${u.b - u.a + 1} dersi göster ▾` : "Dersleri gizle ▴"}</i></button>` : `<div class="unit">${head}</div>`;
    if (shut) return;
    h += `<div class="rows">`;
    for (let L = u.a; L <= u.b; L++) {
      const d = LS[L], s = stat(lqs(L));
      const c = (s.done === 0 && L < (save.start || 0)) ? `<span class="st full">biliyorsun</span>` : chip(s);
      h += `<button class="row${L === nextL ? " next" : ""}" data-act="lesson" data-v="${L}"><span class="no">${L + 1}</span><span class="w"><span class="rt">${d.h1}</span><span class="s">${d.sub}</span></span>${c}</button>`;
    }
    h += `</div>`;
  });
  const rn = LVF ? NV : LS.length, rp = LVF ? (LVL[LVF] || {n: NV}).n : COURSE.plan;
  h += `<section class="panel road"><div class="lh">Yol haritası</div><p class="lead">${COURSE.road}</p><div class="br"><span>${LVF ? `Bu dosyadaki ${LVF} dersleri` : "Hazır dersler"}</span><b>${rn} / ${rp}</b><span class="tr"><i style="width:${100 * rn / rp}%"></i></span></div><p class="foot">${LVF ? `Bu dosya yalnız ${LVF} derslerini taşır; her seviye ayrı dosyadır. ` : ""}${FILE ? "Yeni dersler hazır oldukça sana yeni dosya gönderilir." : "Yeni dersler eklendikçe bu sayfada kendiliğinden görünür."}</p></section>`;
  if (WEB && !STANDALONE) h += `<section class="panel"><div class="lh">Telefona kur</div>` + (deferred ? `<p class="lead">Uygulamayı ana ekranına ekle; bir dokunuşla açılır.</p><button class="secondary" data-act="install">Ana ekrana ekle</button>` : `<p class="lead">${IOS ? "Safari'de alttaki <b>Paylaş</b> düğmesine, sonra <b>Ana Ekrana Ekle</b>'ye dokun." : "Tarayıcı menüsünü (⋮) aç, <b>Ana ekrana ekle</b> ya da <b>Uygulamayı yükle</b>'ye dokun."} Uygulama telefonunda simge olarak durur.</p>`) + `</section>`;
  if (DLOK && !dl.busy && dl.have >= ANUMS.length) h += vOffline();
  h += vBackup();
  h += `<section class="how"><h2>Nasıl çalışılır</h2><ul>` + COURSE.how.map(t => `<li>${t}</li>`).join("") + `</ul></section>`;
  h += `<div class="cta"><button class="secondary" data-act="words" data-v="-1">Bütün kelime kartları</button><button class="secondary" data-act="copyall">${copyAll === 1 ? "Kopyalandı" : "Sonuçlarımı kopyala"}</button>` + (save.pl || any ? `<button class="secondary" data-act="pl">Seviye testini ${save.pl ? "yeniden " : ""}çöz</button>` : "") + `</div>`;
  if (copyAll === 2) h += `<pre class="copybox">${esc(allText())}</pre><p class="foot">Kopyalama izni verilmedi. Yukarıdaki metne basılı tutup kopyalayabilirsin.</p>`;
  h += `<p class="sync"><span class="dot${sync === "on" ? " on" : ""}"></span><span>${sync === "on" ? "İlerlemen hesabına kaydediliyor; telefonda ve bilgisayarda aynı görünür." : "İlerlemen bu cihazda saklanıyor."}</span></p><p class="foot">${COURSE.ver}</p>`;
  return h;
}

function vBadges(){
  let h = `<div class="bar"><button class="ghost" data-act="course">‹ Ana ekran</button><span class="cnt">${nBadges()} / ${BADGES.length} rozet</span></div><h2 class="q" style="margin-top:0">Rozetler</h2><div class="bgs">`;
  h += BADGES.map(b => `<div class="bg${save.bd[b[0]] ? "" : " off"}"><span class="gi">${b[1]}</span><b>${b[2]}</b><span>${b[3]}</span></div>`).join("") + `</div>`;
  h += `<p class="foot">Günlük hedef ${GOAL} puan. Her doğru cevap 10 puan; hedefi tuttuğun her gün serine eklenir.</p>`;
  return h;
}

function vHome(){
  const D = LS[cur], r = save.run[cur], canResume = r && r.ids && r.k > 0 && r.k < r.ids.length;
  let h = `<div class="bar"><button class="ghost" data-act="course">‹ Dersler</button><span class="cnt">Ders ${cur + 1} / ${LS.length}</span></div>`;
  h += `<header class="hero"><div class="kick">İNGİLİZCE · DERS ${cur + 1}</div><h1>${D.h1}</h1><p>${D.sub}</p><p class="meta">${lqs(cur).length} soru · yaklaşık ${D.minutes} dakika</p></header>`;
  h += `<section class="how"><h2>Bu ders nasıl çalışır</h2><ul>` + D.how.map(t => `<li>${t}</li>`).join("") + `</ul></section>`;
  h += `<div class="cta">` + (canResume
    ? `<button class="primary" data-act="resume">Kaldığın yerden devam et</button><button class="secondary" data-act="all">Baştan başla</button>`
    : `<button class="primary" data-act="all">Derse başla</button>`)
    + `<button class="secondary" data-act="words" data-v="${cur}">Kelime kartları</button></div>`;
  h += `<div class="lh">Bölümler</div><div class="rows">` + D.secs.map((t, s) =>
    `<button class="row" data-act="sec" data-v="${s}"><span class="rt">${t}</span>${chip(stat(lqs(cur).filter(q => q.s === s)))}</button>`).join("") + `</div>`;
  return h;
}

function vWords(){
  const all = wordsOf < 0, n = all ? LS.reduce((a, d, L) => a + (VIS[L] ? d.words.length : 0), 0) : LS[wordsOf].words.length;
  let h = `<div class="bar"><button class="ghost" data-act="${all ? "course" : "home"}">‹ ${all ? "Dersler" : "Bölümler"}</button><span class="cnt">${n} kelime ve kalıp</span></div>
    <h2 class="q" style="margin-top:0">Kelime kartları</h2>
    <p class="hint">${audioOK ? "Hoparlöre dokun, dinle, sesli tekrar et." : "Okunuşa bak ve sesli söyle."}</p>`;
  if (all) LS.forEach((d, L) => { if (VIS[L]) h += `<div class="lh">Ders ${L + 1} · ${d.h1}</div>` + exs(d.words); });
  else h += exs(LS[wordsOf].words);
  return h;
}

function start(mode, arg){
  let list, L = cur, base = "home";
  if (mode === "all") {
    const mine = G.filter(q => q.L < cur && VIS[q.L] && isQ(q) && save.res[q.id] < 0).slice(-6);
    list = mine.concat(LS[cur].qs);
    save.run[cur] = {ids: list.map(q => q.id), k: 0, t: now()};
    persist();
  }
  else if (mode === "sec") list = LS[cur].qs.filter(q => q.s === arg);
  else if (mode === "mist") { list = mistakes(); L = -1; base = "course"; }
  else if (mode === "pl") { list = plStages()[0]; L = -1; base = "course"; }
  else { list = arg; L = run ? run.L : cur; base = run ? run.base : "home"; }
  if (!list || !list.length) return;
  run = {mode, s: arg, L, base, list, k: 0, right: [], wrong: [], st: null, copy: 0, xp: 0, rp: 0, pr: {}};
  view = "run"; enter(); draw(true);
}
function resume(){
  const r = save.run[cur], list = r && r.ids ? r.ids.map(id => byId[id]).filter(Boolean) : [];
  if (!list.length || !(r.k > 0) || r.k >= list.length) { start("all"); return; }
  run = {mode: "all", L: cur, base: "home", list, k: r.k, right: [], wrong: [], st: null, copy: 0, xp: 0, rp: 0, pr: {}};
  for (let j = 0; j < run.k; j++) { const q = list[j]; if (isQ(q) && save.res[q.id] != null) (save.res[q.id] > 0 ? run.right : run.wrong).push(q); }
  view = "run"; enter(); draw(true);
}
function enter(){
  const q = cq(), st = {done: false, ok: false};
  if (q.t === "mc") { const ix = q.o.map((_, i) => i); st.ord = q.fix ? ix : shuffle(ix); st.pick = null; }
  else if (q.t === "match") { st.R = shuffle(q.p.map((_, i) => i), true); st.pairs = {}; st.sel = 0; }
  else if (q.t === "build" || q.t === "order") { st.toks = q.it.concat(q.x || []); st.pool = shuffle(st.toks.map((_, i) => i), true); st.seq = []; }
  else if (q.t === "type" || q.t === "fill") { st.val = ""; }
  run.st = st; run.rp = 0;
  warm(qAudio(q).concat(run.list[run.k + 1] ? qAudio(run.list[run.k + 1]) : []));
  if (q.au && isQ(q) && save.snd) play(q.au);
}
const secName = q => run.mode === "pl" ? "Seviye belirleme testi" + (plStages().length > 1 ? " · " + lvOf(q.L) : "") : q.L === run.L ? LS[q.L].secs[q.s] : run.mode === "all" ? `Senin yanlışların · Ders ${q.L + 1}` : `Ders ${q.L + 1} · ${LS[q.L].secs[q.s]}`;

/* ---------- A2 türleri ----------
   Okuma parçası: soru "ctx" ile dersin "reads" sözlüğündeki bir metne bağlanır; metin sorunun üstünde, sorular boyunca ekranda kalır.
   Uzun dinleme: "ll" işaretli soruda "Yavaş dinle" düğmesi çıkar; "tr" işaretli soruda cevaptan sonra kaydın metni açılabilir (dersin "tr" sözlüğü).
   Yazarak boşluk doldurma: tür "fill"; sessiz soru, cevap klavyeyle yazılır ("ans" kabul edilen cevaplar), cevaptan sonra "say" cümlesi dinlenir. */
const readOf = q => (q.ctx && q.L != null && LS[q.L] && LS[q.L].reads && LS[q.L].reads[q.ctx]) || null;
const trOf = q => (q.tr && q.au && q.L != null && LS[q.L] && LS[q.L].tr && LS[q.L].tr[aid(q.au)]) || null;
function readBox(q){
  const r = readOf(q); if (!r) return "";
  return `<section class="rd${run.rd ? " open" : ""}"><div class="rdh"><span>Okuma metni</span><button class="ghost" data-act="rd">${run.rd ? "Küçült" : "Tamamını göster"}</button></div>`
    + `<div class="rdb">${r.h ? `<b class="rdt">${r.h}</b>` : ""}${r.p.map(p => `<p>${p}</p>`).join("")}</div></section>`;
}
function trBox(q){
  const t = trOf(q); if (!t) return "";
  if (!run.st.tr) return `<button class="secondary" data-act="tr">Dinlediğin metni gör</button>`;
  const two = new Set(t.map(r => r[0])).size > 1, nm = {}; let k = 0;
  return `<section class="panel trb"><div class="lh">Dinlediğin metin</div>` + t.map(r => { if (!(r[0] in nm)) nm[r[0]] = "ABCD"[k++] || "?"; return `<p>${two ? `<b>${nm[r[0]]}:</b> ` : ""}${esc(r[1])}</p>`; }).join("") + `</section>`;
}
function fb(q, ok, ansHtml){
  const hear = (q.say || q.au) && audioOK ? `<div class="hear">${sayBtn(q.say || q.au)}<span>Dinle ve sesli tekrar et</span></div>` : "";
  return `<div class="fb ${ok ? "good" : "bad"}"><div class="verdict">${ok ? "Doğru" + (run.mode === "pl" ? "" : " · +10 puan") : "Yanlış"}</div>${ansHtml || ""}<p class="exp">${q.e}</p>${hear}</div>` + trBox(q);
}
const nextBtn = () => `<button class="primary" id="nx" data-act="next">${run.k === run.list.length - 1 ? "Sonucu gör" : "Devam"}</button>`;
const normT = s => String(s).toLowerCase().replace(/[’‘`´']/g, "").replace(/[.,!?;:"“”-]/g, " ").replace(/\s+/g, " ").trim();
const typeAns = q => q.ans || [q.au];

function vRun(){
  const q = cq(), st = run.st;
  const nQ = run.list.filter(isQ).length, kQ = run.list.slice(0, run.k + 1).filter(isQ).length;
  const pct = Math.round(100 * run.k / run.list.length), listen = q.au && audioOK;
  let h = `<div class="bar"><button class="ghost" data-act="${run.base}">‹ ${run.base === "course" ? "Ana ekran" : "Bölümler"}</button><span class="cnt">${isQ(q) ? `Soru ${kQ} / ${nQ}` : "Mini anlatım"}</span>`
    + (audioOK ? `<button class="ghost snd" data-act="snd" aria-pressed="${save.snd ? "true" : "false"}">${save.snd ? "Ses açık" : "Ses kapalı"}</button>` : `<span></span>`) + `</div>`;
  h += `<div class="prog"><i style="width:${pct}%"></i></div><div class="sec">${secName(q)}</div>`;
  h += readBox(q);
  const sayBig = `<button class="say big" data-act="say" data-id="${esc(q.au)}">${ICON}<span>Dinle</span></button>`;
  const bigSay = !listen ? "" : q.ll ? `<div class="says">${sayBig}<button class="say big slow" data-act="say" data-r="0.8" data-id="${esc(q.au)}"><span>Yavaş dinle</span></button></div>` : sayBig;

  if (q.t === "info") {
    h += `<h2 class="q">${q.h}</h2>` + q.p.map(p => `<p class="lead">${p}</p>`).join("") + exs(q.ex)
      + `<button class="primary" id="nx" data-act="next">${q.btn || "Anladım, sorulara geç"}</button>`;
  }
  else if (q.t === "mc") {
    const a = q.a || 0;
    h += `<h2 class="q">${listen ? q.q : (q.qf || q.q)}</h2>` + bigSay;
    h += `<div class="opts">` + st.ord.map((oi, pos) => {
      let c = "opt";
      if (st.done) c += oi === a ? " right" : pos === st.pick ? " wrong" : " dim";
      return `<button class="${c}" data-act="pick" data-v="${pos}"><span class="key">${"ABCD"[pos]}</span><span>${esc(q.o[oi])}</span></button>`;
    }).join("") + `</div>`;
    if (st.done) h += fb(q, st.ok, st.ok ? "" : `<p class="ans">Doğru cevap: <b>${esc(q.o[a])}</b></p>`) + nextBtn();
  }
  else if (q.t === "match") {
    const owner = r => Object.keys(st.pairs).find(k => st.pairs[k] === r);
    h += `<h2 class="q">${q.q}</h2>`;
    if (!st.done) h += `<p class="hint">Çerçeveli kelimenin karşılığına sağdan dokun. Değiştirmek için kelimeye yeniden dokun.</p>`;
    h += `<div class="match"><div class="col">` + q.p.map((p, l) => {
      const r = st.pairs[l]; let c = "mi";
      if (r != null) c += " p" + l;
      if (!st.done && st.sel === l) c += " sel";
      const mk = st.done ? `<span class="mk ${r === l ? "ok" : "no"}">${r === l ? "✓" : "✗"}</span>` : "";
      return `<button class="${c}" data-act="l" data-v="${l}"><span class="tg">${l + 1}</span><span>${esc(p[0])}</span>${mk}</button>`;
    }).join("") + `</div><div class="col">` + st.R.map(r => {
      const l = owner(r);
      return `<button class="mi${l != null ? " p" + l : ""}" data-act="r" data-v="${r}"><span class="tg">${l != null ? +l + 1 : ""}</span><span>${esc(q.p[r][1])}</span></button>`;
    }).join("") + `</div></div>`;
    if (!st.done) h += `<button class="primary" data-act="check"${Object.keys(st.pairs).length === q.p.length ? "" : " disabled"}>Kontrol et</button>`;
    else h += fb(q, st.ok, `<ul class="pairs">` + q.p.map(p => `<li><b>${esc(p[0])}</b> <span>→</span> ${esc(p[1])}</li>`).join("") + `</ul>`) + nextBtn();
  }
  else if (q.t === "type" || q.t === "fill") {
    h += `<h2 class="q">${q.t === "fill" ? q.q : listen ? q.q : q.qf}</h2>` + bigSay;
    h += `<input id="ti" class="ti${st.done ? (st.ok ? " right" : " wrong") : ""}" type="text" inputmode="text" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="Buraya yaz" value="${esc(st.val)}"${st.done ? " disabled" : ""}>`;
    if (!st.done) h += `<button class="primary" data-act="check">Kontrol et</button>`;
    else h += fb(q, st.ok, `<p class="ans">Doğrusu: <b>${esc(typeAns(q)[0])}</b></p>`) + nextBtn();
  }
  else {
    const isOrder = q.t === "order";
    h += `<h2 class="q">${listen ? "Dinle ve duyduğun cümleyi kur." : q.q}</h2>` + bigSay;
    if (!st.done) h += `<p class="hint">${isOrder ? "Satırlara" : "Kelimelere"} sırayla dokun. Geri almak için seçtiğine dokun.</p>`;
    if (isOrder) {
      h += `<ol class="seq">` + (st.seq.length ? st.seq.map((ti, pos) => {
        const c = st.done ? (st.toks[ti] === q.it[pos] ? " right" : " wrong") : "";
        return `<li><button class="oi${c}" data-act="del" data-v="${pos}"><span class="no">${pos + 1}</span><span>${esc(st.toks[ti])}</span></button></li>`;
      }).join("") : `<li class="empty">Sıraladıkların burada görünecek</li>`) + `</ol>`;
    } else {
      h += `<div class="line">` + (st.seq.length ? st.seq.map((ti, pos) => {
        const c = st.done ? (st.toks[ti] === q.it[pos] ? " right" : " wrong") : " on";
        return `<button class="chip${c}" data-act="del" data-v="${pos}">${esc(st.toks[ti])}</button>`;
      }).join("") : `<span class="empty">Cümlen burada oluşacak</span>`) + `</div>`;
    }
    if (!st.done) {
      h += `<div class="pool">` + st.pool.filter(ti => !st.seq.includes(ti)).map(ti =>
        isOrder ? `<button class="oi" style="border-color:var(--line)" data-act="add" data-v="${ti}"><span>${esc(st.toks[ti])}</span></button>`
                : `<button class="chip" data-act="add" data-v="${ti}">${esc(st.toks[ti])}</button>`).join("") + `</div>`;
      h += `<button class="primary" data-act="check"${st.seq.length === q.it.length ? "" : " disabled"}>Kontrol et</button>`;
    } else {
      const ans = isOrder ? `<ol class="pairs">` + q.it.map(t => `<li>${esc(t)}</li>`).join("") + `</ol>` : `<p class="ans">Doğrusu: <b>${esc(q.it.join(" "))}</b></p>`;
      h += fb(q, st.ok, st.ok && !isOrder && !listen ? "" : ans) + nextBtn();
    }
  }
  h += `<button class="rpt" data-act="report">Bu soruda hata mı var? Bildir</button>`;
  if (run.rp) {
    const t = reportText(q);
    h += `<section class="panel"><div class="lh">Hata bildir</div><p class="foot">Aşağıdaki metnin sonuna gördüğün hatayı yaz ve uygulamayı sana gönderen kişiye ilet.</p><pre class="copybox">${esc(t)}</pre><div class="cta"><a class="secondary" href="https://wa.me/?text=${encodeURIComponent(t)}" target="_blank" rel="noopener">WhatsApp'ta aç</a><button class="secondary" data-act="rcopy">${run.rp === 2 ? "Kopyalandı" : "Metni kopyala"}</button></div></section>`;
  }
  return h;
}

function ansText(q){
  if (q.t === "mc") return q.o[q.a || 0];
  if (q.t === "match") return q.p.map(p => p[0] + " = " + p[1]).join(", ");
  if (q.t === "type" || q.t === "fill") return typeAns(q)[0];
  return q.it.join(" ");
}
const qText = q => plain(q.t === "type" ? q.qf : (q.qf || q.q || q.h || ""));
const missLine = q => "- (Ders " + (q.L + 1) + ") " + qText(q) + " → " + ansText(q);
function reportText(q){
  return "İngilizce B1 uygulaması · hata bildirimi\nSoru no: " + q.id + " (Ders " + (q.L + 1) + ")\nSoru: " + qText(q) + (isQ(q) ? "\nUygulamadaki cevap: " + ansText(q) : "") + "\nGördüğüm hata: ";
}
function resultText(){
  const r = run.right.length, n = r + run.wrong.length;
  let t = `İngilizce Ders ${run.L + 1} sonucum: ${r}/${n}\n`;
  t += run.wrong.length ? "Yanlışlarım:\n" + run.wrong.map(missLine).join("\n") : "Yanlışım yok.";
  return t;
}
function allText(){
  const m = mistakes();
  let t = "İngilizce B1 uygulaması sonuçlarım\nPuan: " + save.xp + " · Seri: " + streak() + " gün\n" + LS.map((d, L) => {
    if (!VIS[L]) return null;
    const st = stat(lqs(L));
    return `Ders ${L + 1} (${d.h1}): ` + (st.done ? `${st.ok}/${st.n} doğru` + (st.done < st.n ? `, ${st.n - st.done} soru çözülmedi` : "") : "başlamadım");
  }).filter(x => x != null).join("\n");
  t += m.length ? "\nŞu anki yanlışlarım:\n" + m.slice(0, 40).map(missLine).join("\n") + (m.length > 40 ? `\n… ve ${m.length - 40} soru daha` : "") : "\nŞu anda yanlışım yok.";
  return t;
}

function vScore(){
  const r = run.right.length, w = run.wrong.length, n = r + w, pct = n ? Math.round(100 * r / n) : 0;
  const all = run.mode === "all", last = !(run.L + 1 < LS.length && VIS[run.L + 1]);
  const kick = all ? `DERS ${run.L + 1} BİTTİ` : run.mode === "sec" ? "BÖLÜM BİTTİ" : "TEKRAR BİTTİ";
  const msg = !all ? (w ? `${r} doğru, ${w} yanlış. Yanlışlarını bir kez daha çözebilirsin.` : "Hepsi doğru.")
    : pct >= 90 ? (last ? (run.L < LS.length - 1 ? "Bu dosyanın son dersini de bitirdin. Sonraki seviyenin dersleri ayrı dosyada." : "Hazır derslerin sonuncusunu da bitirdin. Yeni dersler eklenene kadar oyunlarla ve yanlışlarınla tekrar et.") : "Bu dersi cebine koydun. Sıradaki ders, bu dersten tekrar sorularıyla başlayacak.")
    : pct >= 70 ? "İyi gidiyor. Yanlışlarını bir kez daha çöz, sonra devam et."
    : "Yarın bu dersi bir kez daha çöz. Tekrar etmek, öğrenmenin kendisidir.";
  let h = `<header class="score"><div class="kick">${kick}</div><div class="big">${r}<small> / ${n}</small></div><p>${msg}</p><p class="xp">+${run.xp} puan${run.bonus ? ` (${run.bonus} puanı ders bonusu)` : ""}</p></header>`;
  if (all) {
    const mine = run.list.filter(q => isQ(q) && q.L !== run.L);
    const groups = (mine.length ? [["Senin yanlışların (eski dersler)", mine]] : []).concat(LS[run.L].secs.map((t, s) => [t, run.list.filter(q => q.L === run.L && q.s === s && isQ(q))]));
    h += `<section class="panel"><div class="lh">Bölüm bölüm</div>` + groups.map(g => {
      const ok = g[1].filter(q => run.right.includes(q)).length, m = g[1].length;
      return `<div class="br"><span>${g[0]}</span><b>${ok}/${m}</b><span class="tr"><i style="width:${m ? 100 * ok / m : 0}%"></i></span></div>`;
    }).join("") + `</section>`;
  }
  if (w) h += `<section class="panel"><div class="lh">Yanlışların</div><ul class="miss">` + run.wrong.map(q => `<li>${qText(q)} <b>${esc(ansText(q))}</b></li>`).join("") + `</ul></section>`;
  h += `<div class="cta">`;
  if (w) h += `<button class="primary" data-act="review">Yanlışları tekrar çöz</button>`;
  if (all && !last) h += `<button class="${w ? "secondary" : "primary"}" data-act="lesson" data-v="${run.L + 1}">Sıradaki ders: Ders ${run.L + 2} · ${LS[run.L + 1].h1}</button>`;
  if (run.mode === "sec" && run.s < LS[run.L].secs.length - 1) h += `<button class="${w ? "secondary" : "primary"}" data-act="sec" data-v="${run.s + 1}">Sonraki bölüme geç</button>`;
  if (all) h += `<a class="secondary" href="https://wa.me/?text=${encodeURIComponent(resultText())}" target="_blank" rel="noopener">Sonucu WhatsApp'ta gönder</a><button class="secondary" data-act="copy">${run.copy === 1 ? "Kopyalandı" : "Sonucu kopyala"}</button>`;
  h += `<button class="secondary" data-act="${run.base}">${run.base === "course" ? "Ana ekrana dön" : "Bölümlere dön"}</button></div>`;
  if (all && run.copy === 2) h += `<pre class="copybox">${esc(resultText())}</pre><p class="foot">Kopyalama izni verilmedi. Yukarıdaki metne basılı tutup kopyalayabilirsin.</p>`;
  if (all && w) h += `<p class="foot">Yanlış bıraktığın sorular sıradaki dersin başında yeniden sorulacak.</p>`;
  return h;
}

/* ---------- seviye belirleme: her konu dersinden iki soru; ikisi de doğruysa o ders bilinir sayılır ----------
   Test seviye seviye sorulur (plStages): önce A1 soruları. Bir seviyenin sorularının hepsi doğruysa ara ekran çıkar (plr.mid);
   istenirse sonraki seviyenin sorularına geçilir (plmore), istenmezse o seviyenin bitiminden başlanır (pldone). Böylece A1'i bilmeyen biri
   sonraki seviyelerin sorularını hiç görmez. Seviye dosyasında yalnız o dosyanın seviyesinin soruları sorulur. */
const plStages = () => LVO.filter(lv => !LVF || lv === LVF).map(lv => PL.filter(q => lvOf(q.L) === lv)).filter(a => a.length);
function plStop(){
  const bad = Object.keys(run.pr).filter(L => run.pr[L].includes(false));
  const nx = run.list[run.k];
  return bad.length >= 2 && (!nx || nx.L !== run.list[run.k - 1].L);
}
function plFinish(end){
  const S = plStages(), st = run.stg || 0, bad = Object.keys(run.pr).some(L => run.pr[L].includes(false));
  if (end && !bad && st + 1 < S.length) {
    const lv = lvOf(run.list[0].L);
    plr = {mid: 1, run, lv, nx: lvOf(S[st + 1][0].L), n2: S[st + 1].length, s: LVL[lv].b + 1, r: run.right.length, n: run.right.length + run.wrong.length};
    view = "plres"; run = null; draw(true); return;
  }
  plDone();
}
function plDone(){
  const asked = Object.keys(run.pr).map(Number).sort((a, b) => a - b);
  let s = -1;
  for (const L of asked) if (run.pr[L].includes(false) || run.pr[L].length < 2) { s = L; break; }
  if (s < 0) s = (LVL[lvOf(run.list[0].L)] || {b: LS.length - 1}).b + 1;       /* sorulan seviyenin hepsi doğru: o seviyenin son hazır dersinden sonrası */
  save.pl = 1; save.start = Math.min(s, LS.length); persist();
  plr = {s: save.start, r: run.right.length, n: run.right.length + run.wrong.length};
  view = "plres"; run = null; draw(true);
}
function vPlres(){
  if (plr.mid) {
    const min = Math.max(1, Math.round(plr.n2 / 13));
    let h = `<header class="score"><div class="kick">SEVİYE TESTİ · ${plr.lv} BÖLÜMÜ BİTTİ</div><div class="big">${plr.r}<small> / ${plr.n}</small></div><p>${plr.lv} sorularının hepsini doğru cevapladın. İstersen ${plr.nx} sorularıyla devam et: ${plr.n2} soru, yaklaşık ${min} dakika.</p></header>`;
    h += `<div class="cta"><button class="primary" data-act="plmore">${plr.nx} sorularına geç</button><button class="secondary" data-act="pldone">Burada bitir, Ders ${plr.s + 1} ile başla</button></div>`;
    h += `<p class="foot">Burada bitirirsen ${plr.lv} dersleri “biliyorsun” olarak işaretlenir. İşaretlenen dersler kilitli değil; istediğin zaman açıp çözebilirsin.</p>`;
    return h;
  }
  const s = plr.s, allKnown = s >= LS.length || !VIS[s];
  let h = `<header class="score"><div class="kick">SEVİYE TESTİ BİTTİ</div><div class="big">${allKnown ? "Tebrikler" : "Ders " + (s + 1)}</div><p>${allKnown ? (s < LS.length ? `Bu dosyadaki ${NV} dersin konularını biliyorsun. Sonraki seviyenin dersleri ayrı dosyada.` : `Şu anda hazır olan ${NV} dersin konularını biliyorsun.`) : s === 0 ? "Baştan başlamak en sağlamı. Bildiğin yerler hızlı geçer, eksik kalan yer olmaz." : `Önerilen başlangıç: Ders ${s + 1} · ${LS[s].h1}. Ondan önceki dersler “biliyorsun” olarak işaretlendi.`}</p><p class="xp">${plr.r} / ${plr.n} doğru</p></header>`;
  h += `<div class="cta">`;
  if (!allKnown) h += `<button class="primary" data-act="lesson" data-v="${s}">Ders ${s + 1}'e git</button>`;
  h += `<button class="secondary" data-act="course">Ana ekrana dön</button></div>`;
  h += `<p class="foot">${allKnown ? "Yeni dersler eklendiğinde kaldığın yerden devam edersin. O zamana kadar ünite sınavlarını ve oyunları deneyebilirsin." : "İşaretlenen dersler kilitli değil; istediğin zaman açıp çözebilirsin."}</p>`;
  return h;
}

/* ---------- oyunlar: sorular, başladığın derslerin kelime kartlarından kendiliğinden üretilir ---------- */
function pool(){
  const rows = [], seen = {};
  LS.forEach((d, L) => {
    if (!VIS[L] || !(L === V0 || L < (save.start || 0) || touched(L))) return;
    d.words.forEach(w => {
      const e = plain(w[0]), t = plain(w[2]), k = e.toLowerCase();
      if (e.length > 22 || t.length > 26 || /…/.test(e + t) || /^(I am|You are|He is|She is|It is|We are|They are|is not|are not)\b/.test(t) || seen[k]) return;
      seen[k] = 1; rows.push({e, t, a: rowAudio(w)});
    });
  });
  return rows;
}
function gQuit(){ if (gm) { clearInterval(gm.iv); gm = null; } }
function gNew(type){
  gQuit();
  let P = pool();
  if (type === "dinle") P = P.filter(r => r.a);
  gm = {type, P, score: 0, wrong: 0, n: 0, done: false, lock: false, cur: null, iv: null};
  if (type === "mem") {
    const pick = [], used = {};
    shuffle(P).forEach(r => { if (pick.length < 6 && !used[r.t]) { used[r.t] = 1; pick.push(r); } });
    gm.cards = shuffle([].concat(...pick.map((r, k) => [{k, s: 0, x: r.e, a: r.a}, {k, s: 1, x: r.t}])));
    gm.np = pick.length; gm.open = []; gm.hit = {}; gm.moves = 0; warm(pick.map(r => r.a));
  } else {
    gm.total = 10; gNextQ();
    if (type === "hiz") { gm.end = Date.now() + 60000; gm.iv = setInterval(gTick, 250); }
  }
  view = "game"; draw(true);
  if (type === "dinle") play(gm.cur.r.a);
}
function gNextQ(){
  const P = gm.P, key = gm.type === "hiz" ? "t" : "e"; let r, n = 0;
  do { r = P[Math.floor(Math.random() * P.length)]; } while (gm.cur && r === gm.cur.r && ++n < 20);
  const ds = [], used = {}; used[r[key]] = 1;
  const sp = x => /\s/.test(x.e), want = gm.type === "hiz" ? 2 : 3, S = shuffle(P);
  S.filter(x => sp(x) === sp(r)).concat(S.filter(x => sp(x) !== sp(r))).forEach(x => { if (ds.length < want && !used[x[key]] && x.t !== r.t) { used[x[key]] = 1; ds.push(x); } });
  gm.cur = {r, opts: shuffle([r].concat(ds)), pick: null}; gm.lock = false;
  if (gm.type === "dinle") warm([r.a]);
}
function gPick(i){
  if (!gm || gm.lock || gm.done || gm.type === "mem") return;
  const c = gm.cur, ok = c.opts[i] === c.r;
  c.pick = i; gm.lock = true; gm.n++; if (ok) gm.score++; else gm.wrong++;
  beep(ok); draw();
  setTimeout(() => {
    if (!gm || gm.done || gm.cur !== c || view !== "game") return;
    if (gm.type === "dinle" && gm.n >= gm.total) { gEnd(); return; }
    gNextQ(); draw();
    if (gm.type === "dinle") play(gm.cur.r.a);
  }, ok ? 380 : 1200);
}
function gTick(){
  if (!gm || gm.type !== "hiz" || gm.done) return;
  const left = Math.max(0, Math.ceil((gm.end - Date.now()) / 1000)), el = document.getElementById("gt");
  if (el) el.textContent = left;
  if (left <= 0) gEnd();
}
function gFlip(i){
  if (!gm || gm.type !== "mem" || gm.lock || gm.done) return;
  const c = gm.cards[i];
  if (gm.hit[c.k] || gm.open.includes(i)) return;
  gm.open.push(i);
  if (c.s === 0 && c.a && save.snd) play(c.a);
  if (gm.open.length === 2) {
    gm.moves++;
    const a = gm.cards[gm.open[0]], b = gm.cards[gm.open[1]];
    if (a.k === b.k) {
      gm.hit[a.k] = 1; gm.open = [];
      if (Object.keys(gm.hit).length === gm.np) { gm.lock = true; draw(); setTimeout(() => { if (gm && view === "game") gEnd(); }, 700); return; }
    } else {
      gm.lock = true;
      setTimeout(() => { if (gm && !gm.done) { gm.open = []; gm.lock = false; if (view === "game") draw(); } }, 950);
    }
  }
  draw();
}
function gEnd(){
  clearInterval(gm.iv); gm.done = true;
  const sc = gm.type === "mem" ? Math.max(1, 100 - gm.moves) : gm.score;
  const prev = save.best[gm.type] || 0;
  gm.rec = sc > prev; if (gm.rec) save.best[gm.type] = sc;
  gm.xp = gm.type === "hiz" ? gm.score * 2 : gm.type === "dinle" ? gm.score * 5 : 30;
  addXP(gm.xp); persist();
  if (gm.rec && prev > 0) confetti();
  draw(true);
}
function vGame(){
  const T = {hiz: "Hız turu", dinle: "Dinleme turu", mem: "Hafıza"}[gm.type];
  let h = `<div class="bar"><button class="ghost" data-act="course">‹ Ana ekran</button><span class="cnt">${T}</span>` + (audioOK ? `<button class="ghost snd" data-act="snd" aria-pressed="${save.snd ? "true" : "false"}">${save.snd ? "Ses açık" : "Ses kapalı"}</button>` : `<span></span>`) + `</div>`;
  if (gm.done) {
    const b = save.best[gm.type] || 0;
    const big = gm.type === "mem" ? `${gm.moves}<small> hamle</small>` : gm.type === "dinle" ? `${gm.score}<small> / ${gm.total}</small>` : `${gm.score}<small> doğru</small>`;
    const bt = gm.type === "mem" ? (100 - b) + " hamle" : gm.type === "dinle" ? b + " / " + gm.total : b + " doğru";
    h += `<header class="score"><div class="kick">${UP(T)} BİTTİ</div><div class="big">${big}</div><p>${gm.rec ? "Yeni rekor!" : "Rekorun: " + bt}${gm.type === "hiz" && gm.wrong ? ` · ${gm.wrong} yanlış` : ""}</p><p class="xp">+${gm.xp} puan</p></header>`;
    h += `<div class="cta"><button class="primary" data-act="game" data-id="${gm.type}">Tekrar oyna</button><button class="secondary" data-act="course">Ana ekrana dön</button></div>`;
  }
  else if (gm.type === "mem") {
    h += `<div class="gtop"><div><span>Hamle</span>${gm.moves}</div><div><span>Bulunan</span>${Object.keys(gm.hit).length} / ${gm.np}</div></div>`;
    h += `<p class="hint" style="margin-top:0">İki karta dokun: İngilizce kelimeyi Türkçesiyle eşleştir.</p><div class="mem">` + gm.cards.map((c, i) => {
      const hit = gm.hit[c.k], up = hit || gm.open.includes(i);
      return `<button class="mc${c.s ? " tr" : ""}${hit ? " hit" : up ? " up" : ""}" data-act="flip" data-v="${i}" aria-label="${up ? esc(c.x) : "Kapalı kart"}">${up ? esc(c.x) : "?"}</button>`;
    }).join("") + `</div>`;
  }
  else {
    const c = gm.cur, hz = gm.type === "hiz";
    h += hz ? `<div class="gtop"><div><span>Süre</span><b id="gt">${Math.max(0, Math.ceil((gm.end - Date.now()) / 1000))}</b></div><div><span>Doğru</span>${gm.score}</div></div>`
            : `<div class="gtop"><div><span>Soru</span>${Math.min(gm.n + 1, gm.total)} / ${gm.total}</div><div><span>Doğru</span>${gm.score}</div></div>`;
    h += hz ? `<div class="gq">${esc(c.r.e)}</div>` : `<button class="say big" data-act="say" data-id="${esc(c.r.a)}">${ICON}<span>Yeniden dinle</span></button>`;
    h += `<div class="opts">` + c.opts.map((o, i) => {
      let k = "opt";
      if (c.pick != null) k += o === c.r ? " right" : i === c.pick ? " wrong" : " dim";
      return `<button class="${k}" data-act="gpick" data-v="${i}"><span class="key">${"ABCD"[i]}</span><span>${esc(hz ? o.t : o.e)}</span></button>`;
    }).join("") + `</div>`;
  }
  return h;
}

function draw(top){
  const rb = top ? null : app.querySelector(".rdb"), sc = rb ? rb.scrollTop : 0;
  app.innerHTML = view === "course" ? vCourse() : view === "home" ? vHome() : view === "words" ? vWords() : view === "score" ? vScore() : view === "badges" ? vBadges() : view === "game" ? vGame() : view === "plres" ? vPlres() : vRun();
  if (top) window.scrollTo(0, 0);
  const nb = app.querySelector(".rdb");
  if (nb) { if (sc) nb.scrollTop = sc; rdMark(nb); }
}
/* okuma kutusu: metin kutuya sığmıyorsa "Tamamını göster" düğmesi ve altta devam ettiğini gösteren solma görünür */
function rdMark(b){
  const box = b.parentNode, open = box.classList.contains("open");
  box.classList.toggle("ovf", open || b.scrollHeight > b.clientHeight + 4);
  box.classList.toggle("more", !open && b.scrollTop + b.clientHeight < b.scrollHeight - 4);
}
app.addEventListener("scroll", ev => { const t = ev.target; if (t && t.classList && t.classList.contains("rdb")) rdMark(t); }, true);
function record(ok){
  const q = cq();
  (ok ? run.right : run.wrong).push(q);
  if (run.mode === "pl") { (run.pr[q.L] = run.pr[q.L] || []).push(ok); return; }
  save.res[q.id] = ok ? now() : -now();
  if (ok) { run.xp += 10; addXP(10); }
  persist();
}
function after(q){
  beep(run.st.ok); draw();
  const t = q.say || q.au;
  if (save.snd && t) setTimeout(() => { if (run && cq() === q && view === "run") play(t); }, 420);
  const n = document.getElementById("nx");
  if (n && n.scrollIntoView) n.scrollIntoView({block: "nearest", behavior: "smooth"});
}
function pick(pos){
  const q = cq(), st = run.st; if (q.t !== "mc" || st.done || !(pos >= 0 && pos < st.ord.length)) return;
  st.pick = pos; st.done = true; st.ok = st.ord[pos] === (q.a || 0);
  record(st.ok); after(q);
}
function tapL(l){
  const st = run.st; if (st.done) return;
  if (st.pairs[l] != null) delete st.pairs[l];
  st.sel = l; draw();
}
function tapR(r){
  const q = cq(), st = run.st; if (st.done) return;
  const own = Object.keys(st.pairs).find(k => st.pairs[k] === r);
  if (own != null) delete st.pairs[own];
  if (st.sel == null) { st.sel = own != null ? +own : null; draw(); return; }
  st.pairs[st.sel] = r;
  const free = q.p.map((_, l) => l).filter(l => st.pairs[l] == null);
  st.sel = free.length ? free[0] : null;
  draw();
}
function add(ti){
  const q = cq(), st = run.st; if (st.done || st.seq.includes(ti) || st.seq.length >= q.it.length) return;
  st.seq.push(ti); draw();
}
function del(pos){
  const st = run.st; if (st.done) return;
  st.seq.splice(pos, 1); draw();
}
function check(){
  const q = cq(), st = run.st; if (st.done) return;
  if (q.t === "match") {
    if (Object.keys(st.pairs).length !== q.p.length) return;
    st.ok = q.p.every((_, l) => st.pairs[l] === l);
  } else if (q.t === "type" || q.t === "fill") {
    const v = normT(st.val);
    if (!v) { const el = document.getElementById("ti"); if (el) el.focus(); return; }
    st.ok = typeAns(q).some(a => normT(a) === v);
  } else {
    if (st.seq.length !== q.it.length) return;
    st.ok = st.seq.every((ti, pos) => st.toks[ti] === q.it[pos]);
  }
  st.done = true; record(st.ok); after(q);
}
function next(){
  if (isQ(cq()) && !run.st.done) return;
  run.k++;
  const end = run.k >= run.list.length;
  if (run.mode === "pl") { if (end || plStop()) { plFinish(end); return; } enter(); draw(true); return; }
  if (run.mode === "all") { save.run[run.L] = end ? {done: 1, t: now()} : Object.assign({}, save.run[run.L], {k: run.k, t: now()}); }
  if (end) {
    if (run.mode === "all") {
      run.bonus = 30 + (run.wrong.length ? 0 : 20);
      if (!run.wrong.length) save.pf = 1;
      run.xp += run.bonus; addXP(run.bonus);
    }
    persist();
    const n = run.right.length + run.wrong.length;
    view = "score"; draw(true);
    if (run.mode === "all" && n && run.right.length / n >= .8) confetti();
    if (dirty) push();
    return;
  }
  if (run.mode === "all") persist();
  enter(); draw(true);
}
function copyText(t, done){
  const fail = () => done(2);
  try { navigator.clipboard.writeText(t).then(() => done(1), fail); } catch (e) { fail(); }
}

app.addEventListener("click", ev => {
  const b = ev.target.closest("[data-act]");
  if (!b || b.disabled) return;
  const a = b.dataset.act, v = +b.dataset.v;
  if (a === "course") { gQuit(); view = "course"; run = null; draw(true); }
  else if (a === "lesson") { cur = v; view = "home"; run = null; draw(true); warm(lessonAudio(cur)); }
  else if (a === "home") { view = "home"; run = null; draw(true); }
  else if (a === "badges") { view = "badges"; draw(true); }
  else if (a === "unit") { openU[v] = !openU[v]; draw(); }
  else if (a === "all") start("all");
  else if (a === "sec") start("sec", v);
  else if (a === "mist") start("mist");
  else if (a === "pl") start("pl");
  else if (a === "plmore") { if (plr && plr.mid) { run = plr.run; run.stg = (run.stg || 0) + 1; run.list = plStages()[run.stg]; run.k = 0; plr = null; view = "run"; enter(); draw(true); } }
  else if (a === "pldone") { if (plr && plr.mid) { run = plr.run; plDone(); } }
  else if (a === "resume") resume();
  else if (a === "words") { wordsOf = v; view = "words"; draw(true); if (v >= 0) warm(LS[v].words.map(rowAudio)); }
  else if (a === "say") play(b.dataset.id, +b.dataset.r || 1);
  else if (a === "rd") { if (run) { run.rd = run.rd ? 0 : 1; draw(); } }
  else if (a === "tr") { if (run && run.st) { run.st.tr = 1; draw(); } }
  else if (a === "snd") { save.snd = save.snd ? 0 : 1; persistLocal(); if (!save.snd && curA) curA.pause(); draw(); }
  else if (a === "pick") pick(v);
  else if (a === "l") tapL(v);
  else if (a === "r") tapR(v);
  else if (a === "add") add(v);
  else if (a === "del") del(v);
  else if (a === "check") check();
  else if (a === "next") next();
  else if (a === "review") start("review", run.wrong.slice());
  else if (a === "copy") copyText(resultText(), s => { if (run) { run.copy = s; draw(); } });
  else if (a === "copyall") copyText(allText(), s => { copyAll = s; if (view === "course") draw(); });
  else if (a === "report") { run.rp = run.rp ? 0 : 1; draw(); const p = app.querySelector(".copybox"); if (p && p.scrollIntoView) p.scrollIntoView({block: "nearest", behavior: "smooth"}); }
  else if (a === "rcopy") copyText(reportText(cq()), s => { if (run && run.rp) { run.rp = s === 1 ? 2 : 1; draw(); } });
  else if (a === "game") gNew(b.dataset.id);
  else if (a === "gpick") gPick(v);
  else if (a === "flip") gFlip(v);
  else if (a === "dl") dlStart();
  else if (a === "dldel") { dl.del = 1; draw(); }
  else if (a === "dldel2") dlDelete();
  else if (a === "dlno") { dl.del = 0; draw(); }
  else if (a === "bkmake") { bk.m = 1; bk.code = ""; bk.copy = 0; draw(); bkMake().then(c => { bk.code = c; if (view === "course") draw(); }, () => { bk.m = 0; toast("Yedek hazırlanamadı."); if (view === "course") draw(); }); }
  else if (a === "bkput") { bk.m = 2; bk.msg = ""; draw(); const t = document.getElementById("bkt"); if (t) t.focus(); }
  else if (a === "bkno") { bk.m = 0; bk.code = ""; bk.txt = ""; bk.msg = ""; bk.copy = 0; draw(); }
  else if (a === "bkcopy") copyText(bkText(bk.code), s => { bk.copy = s; if (view === "course") draw(); });
  else if (a === "bkshare") { const cp = () => copyText(bkText(bk.code), s => { bk.copy = s; if (view === "course") draw(); }); try { navigator.share({text: bkText(bk.code)}).catch(e => { if (!e || e.name !== "AbortError") cp(); }); } catch (e) { cp(); } }   /* paylaşım engelliyse (çerçeve, izin) panoya kopyalanır */
  else if (a === "bkload") {
    const t = document.getElementById("bkt"); if (t) bk.txt = t.value;
    bk.busy = true; bk.msg = ""; draw();
    bkLoad(bk.txt).then(msg => { bk.busy = false; if (msg) bk.msg = msg; else { bk.m = 0; bk.txt = ""; toast("Yedek yüklendi. İlerlemen geri geldi."); } if (view === "course") draw(!msg); });
  }
  else if (a === "install") { if (deferred) { try { deferred.prompt(); } catch (e) {} deferred = null; draw(); } }
});
app.addEventListener("input", ev => { if (ev.target && ev.target.id === "ti" && run && run.st) run.st.val = ev.target.value; if (ev.target && ev.target.id === "bkt") bk.txt = ev.target.value; });

/* bilgisayarda klavye: A–D ya da 1–4 ile cevap, Enter ile ilerle */
document.addEventListener("keydown", ev => {
  if (ev.ctrlKey || ev.metaKey || ev.altKey || view !== "run" || !run) return;
  const q = cq(), st = run.st, k = ev.key.length === 1 ? ev.key.toLowerCase() : "";
  if (q.t === "mc" && !st.done && k) {
    const i = "abcd".indexOf(k) >= 0 ? "abcd".indexOf(k) : "1234".indexOf(k);
    if (i >= 0 && i < st.ord.length) { ev.preventDefault(); pick(i); return; }
  }
  if (ev.key === "Enter") {
    const t = document.activeElement;
    if (t && (t.tagName === "BUTTON" || t.tagName === "A")) return;
    const b = document.getElementById("nx") || app.querySelector('[data-act="check"]:not(:disabled)');
    if (b) { ev.preventDefault(); b.click(); }
  }
});
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden" && dirty) push(); });
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); deferred = e; if (view === "course") draw(); });

checkBadges(true);
draw();
try {
  const probe = new Audio();
  probe.preload = "auto";
  probe.addEventListener("error", () => { audioOK = false; draw(); });
  if (PK) pack(PK[AM.hello]).then(ok => { if (ok && PB[AM.hello]) { probe.src = PB[AM.hello]; AC.hello = probe; } else { audioOK = false; draw(); } });
  else { probe.src = srcOf("hello"); AC.hello = probe; }
} catch (e) { audioOK = false; draw(); }
if (WEB) {
  try {
    const l = document.createElement("link"); l.rel = "manifest"; l.href = "manifest.json"; document.head.appendChild(l);
    if ("serviceWorker" in navigator) {
      const had = !!navigator.serviceWorker.controller;
      navigator.serviceWorker.addEventListener("controllerchange", () => { if (had) toast("Yeni sürüm indi. Uygulamayı kapatıp açınca gelir."); });
      navigator.serviceWorker.register("sw.js").catch(() => {});
    }
  } catch (e) {}
}
initSync();
if (DLOK) dlCount().then(() => { if (view === "course") draw(); }, () => {});
