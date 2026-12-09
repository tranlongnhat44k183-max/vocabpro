// =====================================================================
// VocabPro – Tài khoản (admin tạo), điểm XP, cấp bậc, bảng xếp hạng.
// Backend: Firebase Auth (email/mật khẩu, đăng nhập bằng tên đăng nhập) + Firestore.
// Cấu hình nằm ở firebase-config.js. Chưa cấu hình thì XP vẫn tính trên máy.
// =====================================================================
const FBV = "13.4.0";
const ACC_DOMAIN = "vocabpro.app";               // tên đăng nhập "minh" -> email ảo minh@vocabpro.app
const FB = {ready: false, user: null, me: null, db: null, auth: null, board: [], boardAt: 0};

// ---------------- XP & cấp bậc ----------------
const LEVELS = [
  [0, "Trứng Cút", "🥚"], [200, "Gà Bông", "🐣"], [600, "Thỏ Chăm Chỉ", "🐰"], [1200, "Mèo Mập", "🐱"],
  [2200, "Cún Lém Lỉnh", "🐶"], [3600, "Gấu Trúc", "🐼"], [5500, "Cáo Tinh Anh", "🦊"], [8000, "Cú Thông Thái", "🦉"],
  [11500, "Cá Heo Bay", "🐬"], [16000, "Kỳ Lân", "🦄"], [22000, "Rồng Con", "🐲"], [30000, "Huyền Thoại", "🌟"]];
function levelOf(xp){ let i = 0; while (i + 1 < LEVELS.length && xp >= LEVELS[i+1][0]) i++;
  const [lo, name, ic] = LEVELS[i], hi = (LEVELS[i+1] || [lo + 10000])[0];
  return {i, n: i + 1, name, ic, lo, hi, pct: Math.min(1, (xp - lo) / (hi - lo))}; }
function weekId(d){ d = new Date(d || Date.now()); const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const day = t.getUTCDay() || 7; t.setUTCDate(t.getUTCDate() + 4 - day); const y = t.getUTCFullYear();
  return y + "-W" + String(Math.ceil(((t - Date.UTC(y, 0, 1)) / 864e5 + 1) / 7)).padStart(2, "0"); }
function monthId(d){ d = new Date(d || Date.now()); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0"); }
function weekEnd(){ const d = new Date(); const day = d.getDay() || 7; d.setDate(d.getDate() + (8 - day)); d.setHours(0,0,0,0); return d; }

let XP = Object.assign({total: 0, wk: "", week: 0, mo: "", month: 0, pending: 0, lessons: {}, goals: {}, reads: {}, days: {}}, LS.get("xp", {}));
function xpRoll(){ const w = weekId(), m = monthId(); if (XP.wk !== w){ XP.wk = w; XP.week = 0; } if (XP.mo !== m){ XP.mo = m; XP.month = 0; } }
function addXP(n, why, el){
  if (!n) return; xpRoll();
  const before = levelOf(XP.total).n;
  XP.total += n; XP.week += n; XP.month += n; XP.pending += n; XP.days[today()] = (XP.days[today()] || 0) + n; XP.unc = XP.unc || {}; XP.unc[today()] = (XP.unc[today()] || 0) + n;
  LS.set("xp", XP); xpFloat("+" + n + " XP", why); renderXpChip();
  const after = levelOf(XP.total);
  if (after.n > before){ setTimeout(() => { toast(`Lên cấp ${after.n}: ${after.ic} ${after.name}!`, "ok"); celebrate(); sfxPlay("done"); }, 400); }
  pushXPSoon();
}
function xpFloat(txt, why){
  const d = document.createElement("div"); d.className = "xp-float"; d.innerHTML = `<b>${txt}</b>${why ? `<span>${esc(why)}</span>` : ""}`;
  document.body.appendChild(d); setTimeout(() => d.remove(), 1300);
}
function renderXpChip(){
  xpRoll(); const L = levelOf(XP.total);
  document.querySelectorAll(".xp-chip").forEach(e => e.innerHTML = `<span>${L.ic}</span><b>${XP.total.toLocaleString("vi-VN")}</b><span class="opacity-70">XP</span>`);
  const sb = document.getElementById("sbAcc"); if (sb) sb.innerHTML = accSidebar();
  if (typeof gdBadge === "function") gdBadge();
}
// Thưởng: mục tiêu ngày, hoàn thành bài, đọc bài
function checkDailyGoal(){
  const l = log[today()] || {n:0, r:0}, goalN = Math.max(10, settings.newPerDay || 15);
  if (!XP.goals[today()] && (l.n + l.r) >= goalN){ XP.goals[today()] = 1; const s = streak();
    addXP(30 + 5 * Math.min(s, 10), `Đạt mục tiêu ngày · chuỗi ${s} ngày`); }
}
function checkLessonDone(c){
  if (typeof lessonsOf !== "function") return;
  const tid = topicOfCard(c), L = lessonsOf(tid), i = L.findIndex(cs => cs.some(x => x.id === c.id)); if (i < 0) return;
  const key = tid + ":" + i;
  if (!XP.lessons[key] && L[i].every(x => prog[x.id])){ XP.lessons[key] = today(); LS.set("xp", XP); addXP(50, "Hoàn thành " + (topicList().find(t => t.id === tid) || {}).name + " · Bài " + (i + 1)); celebrate(); }
}
// gắn vào các hàm sẵn có
(function hookXP(){
  const _grade = grade;
  grade = function(g){
    if (!cur || !flipped) return _grade(g);
    const c = cur.c, wasNew = !prog[c.id];
    _grade(g);
    addXP(({0:2, 1:5, 2:10, 3:10})[g] + (wasNew ? 5 : 0), wasNew ? "Từ mới" : "Ôn thẻ");
    checkLessonDone(c); checkDailyGoal();
  };
  const _launch = launchQuiz;
  launchQuiz = function(qs){ _launch(qs); quiz._xpScore = 0; quiz._xpN = 0; };
  const _gPick = gPick;
  gPick = function(n){ const was = gq.answered, sc = gq.score; _gPick(n); if (!was && gq.score > sc) addXP(8, "Ngữ pháp"); };
  const _openReading = openReading;
  openReading = function(id){ _openReading(id); if (!XP.reads[id]){ XP.reads[id] = today(); LS.set("xp", XP); setTimeout(() => addXP(20, "Đọc bài mới"), 600); } };
})();
// quiz: theo dõi điểm sau mỗi câu
setInterval(() => {
  if (typeof quiz === "undefined" || !quiz || !quiz.qs) return;
  if (quiz._xpScore === undefined){ quiz._xpScore = quiz.score; quiz._xpN = quiz.i; return; }
  if (quiz.score > quiz._xpScore){ const k = quiz.score - quiz._xpScore; quiz._xpScore = quiz.score; addXP(k * (quiz.combo >= 3 ? 15 : 10), quiz.combo >= 3 ? `Combo x${quiz.combo}` : "Trả lời đúng"); }
}, 250);

// ---------------- Firebase ----------------
function loadScript(src){ return new Promise((res, rej) => { const s = document.createElement("script"); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); }
async function fbInit(){
  const cfg = window.FIREBASE_CONFIG;
  if (!cfg || !cfg.apiKey){ renderXpChip(); return; }
  try{
    for (const m of ["app", "auth", "firestore"]) await loadScript(`https://www.gstatic.com/firebasejs/${FBV}/firebase-${m}-compat.js`);
  }catch(e){ console.warn("Không tải được Firebase (offline?)"); renderXpChip(); return; }
  firebase.initializeApp(cfg);
  FB.auth = firebase.auth(); FB.db = firebase.firestore();
  try{ FB.db.enablePersistence({synchronizeTabs: true}).catch(() => {}); }catch(e){}
  FB.ready = true;
  FB.auth.onAuthStateChanged(async u => {
    FB.user = u; FB.me = null;
    if (u){
      const ref = FB.db.collection("users").doc(u.uid);
      let snap = await ref.get().catch(() => null);
      if ((!snap || !snap.exists) && isAdminEmail(u.email)){
        await ref.set({name: settings.accName || "Admin", username: u.email.split("@")[0], role: "admin", active: true,
          xp: 0, wk: weekId(), week: 0, mo: monthId(), month: 0, streak: 0, words: 0, lessons: 0, avatar: 0,
          createdAt: firebase.firestore.FieldValue.serverTimestamp(), createdBy: u.uid});
        snap = await ref.get();
      }
      FB.me = snap && snap.exists ? Object.assign({uid: u.uid}, snap.data()) : null;
      if (!FB.me){ toast("Tài khoản chưa được admin kích hoạt.", "bad"); }
      else {
        // máy dùng chung: XP trên máy thuộc người khác -> lấy theo server
        if (XP.uid && XP.uid !== u.uid){ XP = {total: 0, wk: weekId(), week: 0, mo: monthId(), month: 0, pending: 0, lessons: {}, goals: {}, reads: {}, days: {}, unc: {}, pet: null}; }
        XP.uid = u.uid;
        // gộp XP: lấy max giữa máy và server rồi đẩy phần chênh
        if ((FB.me.xp || 0) > XP.total){ XP.total = FB.me.xp; if (FB.me.wk === weekId()) XP.week = Math.max(XP.week, FB.me.week || 0); if (FB.me.mo === monthId()) XP.month = Math.max(XP.month, FB.me.month || 0); XP.pending = 0; LS.set("xp", XP); }
        else XP.pending = XP.total - (FB.me.xp || 0);
        if (typeof petMerge === "function") petMerge(FB.me.pet);
        pushXP(true); syncNow(false);
      }
    }
    renderXpChip(); renderAccountBox();
    if (!document.getElementById("t-rank").classList.contains("hide")) renderRank();
  });
  renderXpChip();
}
function isAdminEmail(e){ return (window.FIREBASE_ADMINS || []).map(x => (x.includes("@") ? x : x + "@" + ACC_DOMAIN).toLowerCase()).includes(String(e).toLowerCase()); }
let xpTimer = null;
function pushXPSoon(){ clearTimeout(xpTimer); xpTimer = setTimeout(() => pushXP(), 8000); }
async function pushXP(force){
  if (!FB.ready || !FB.me) return; xpRoll();
  if (!XP.pending && !force) return;
  const inc = Math.min(XP.pending, 3000), ref = FB.db.collection("users").doc(FB.user.uid), F = firebase.firestore.FieldValue;
  const learned = Object.keys(prog).filter(k => !k.startsWith("gram::")).length;
  const upd = {xp: F.increment(inc), streak: streak(), words: learned, lessons: Object.keys(XP.lessons).length, lastActive: today(), updatedAt: F.serverTimestamp()};
  if (typeof petPublic === "function"){ const pp = petPublic(); if (pp) upd.pet = pp; }
  if (FB.me.wk === XP.wk){ upd.week = F.increment(inc); } else { upd.wk = XP.wk; upd.week = XP.week; }
  if (FB.me.mo === XP.mo){ upd.month = F.increment(inc); } else { upd.mo = XP.mo; upd.month = XP.month; }
  try{ await ref.update(upd); XP.pending -= inc; LS.set("xp", XP);
    FB.me.xp = (FB.me.xp || 0) + inc; FB.me.wk = XP.wk; FB.me.mo = XP.mo;
    if (XP.pending > 0) pushXPSoon();
  }catch(e){ console.warn("pushXP", e.message); }
}
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") pushXP(); });

// Đồng bộ tiến độ qua Firestore khi đã đăng nhập (thay cho Gist)
async function fbSync(manual){
  const ref = FB.db.collection("progress").doc(FB.user.uid);
  syncUI && syncUI("Đang đồng bộ với tài khoản…");
  try{
    const snap = await ref.get(); let changed = false;
    if (snap.exists){ try{ changed = mergeInto(JSON.parse(snap.data().data)); }catch(e){} }
    let data = snapshot(), s = JSON.stringify(data);
    if (s.length > 900000){ data.articles = data.articles.map(a => Object.assign({}, a, {text: a.text.slice(0, 2000), vi: []})); s = JSON.stringify(data); }
    await ref.set({data: s, at: Date.now()});
    syncCfg.last = Date.now(); syncCfg.err = ""; LS.set("sync", syncCfg);
    if (changed){ buildCards(); renderSidebar(); }
    if (manual) toast(changed ? "Đã đồng bộ và cập nhật tiến độ" : "Đã đồng bộ", "ok");
  }catch(e){ syncCfg.err = e.message; if (manual) toast("Chưa đồng bộ được: " + e.message, "bad"); }
  syncUI && syncUI();
}
(function hookSync(){
  const _sync = syncNow;
  syncNow = async function(manual){ if (FB.ready && FB.me) return fbSync(manual); return _sync(manual); };
})();

// ---------------- Đăng nhập / tài khoản ----------------
function toEmail(u){ u = u.trim().toLowerCase(); return u.includes("@") ? u : u.replace(/[^a-z0-9._-]/g, "") + "@" + ACC_DOMAIN; }
function openLogin(){
  if (!FB.ready){ toast(window.FIREBASE_CONFIG && window.FIREBASE_CONFIG.apiKey ? "Đang kết nối máy chủ, thử lại sau vài giây" : "Tính năng tài khoản chưa được bật (thiếu cấu hình Firebase)", "bad"); return; }
  const m = document.getElementById("accModal"); m.classList.remove("hide");
  document.getElementById("accBody").innerHTML = `<div class="text-center"><div class="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white flex items-center justify-center shadow-glow text-2xl">🏆</div>
      <h3 class="text-xl font-extrabold mt-3">Đăng nhập VocabPro</h3><p class="text-sm text-slate-500 mt-1">Tài khoản do quản trị viên cấp. Đăng nhập để vào bảng xếp hạng và đồng bộ tiến độ.</p></div>
    <form class="space-y-3 mt-5" onsubmit="event.preventDefault();doLogin()">
      <input id="lgUser" type="text" autocomplete="username" placeholder="Tên đăng nhập" required class="w-full">
      <input id="lgPass" type="password" autocomplete="current-password" placeholder="Mật khẩu" required class="w-full">
      <button class="btn pri w-full justify-center" id="lgBtn">Đăng nhập</button>
      <p id="lgErr" class="text-sm text-rose-600 text-center"></p></form>`;
  setTimeout(() => document.getElementById("lgUser").focus(), 50);
}
function closeAcc(){ document.getElementById("accModal").classList.add("hide"); }
async function doLogin(){
  const u = document.getElementById("lgUser").value, p = document.getElementById("lgPass").value, b = document.getElementById("lgBtn"), er = document.getElementById("lgErr");
  b.disabled = true; b.textContent = "Đang đăng nhập…"; er.textContent = "";
  try{ await FB.auth.signInWithEmailAndPassword(toEmail(u), p); closeAcc(); toast("Chào mừng trở lại!", "ok"); sfxPlay("combo"); }
  catch(e){ er.textContent = /invalid|wrong|not-found|credential/i.test(e.code || e.message) ? "Sai tên đăng nhập hoặc mật khẩu." : /too-many/.test(e.code) ? "Thử sai quá nhiều lần, đợi vài phút." : "Không đăng nhập được: " + (e.code || e.message); }
  b.disabled = false; b.textContent = "Đăng nhập";
}
async function doLogout(){ await pushXP(); await FB.auth.signOut(); toast("Đã đăng xuất", "ok"); go("home"); }
async function changePass(){
  const p1 = document.getElementById("cpNew").value; if (p1.length < 6){ toast("Mật khẩu tối thiểu 6 ký tự", "bad"); return; }
  try{ await FB.user.updatePassword(p1); document.getElementById("cpNew").value = ""; toast("Đã đổi mật khẩu", "ok"); }
  catch(e){ toast(/recent/.test(e.code) ? "Hãy đăng xuất, đăng nhập lại rồi đổi mật khẩu" : "Lỗi: " + (e.code || e.message), "bad"); }
}
async function saveProfile(){
  const n = document.getElementById("pfName").value.trim().slice(0, 30); if (!n) return;
  const av = +document.querySelector('input[name="pfAv"]:checked')?.value || 0;
  await FB.db.collection("users").doc(FB.user.uid).update({name: n, avatar: av}); FB.me.name = n; FB.me.avatar = av;
  toast("Đã lưu hồ sơ", "ok"); renderXpChip(); renderAccountBox();
}
// Admin: tạo tài khoản cho thành viên (dùng app phụ để không bị đăng xuất)
async function adminCreate(){
  const name = document.getElementById("adName").value.trim(), user = document.getElementById("adUser").value.trim().toLowerCase(), pass = document.getElementById("adPass").value;
  if (!name || !/^[a-z0-9._-]{3,20}$/.test(user)){ toast("Tên đăng nhập 3–20 ký tự: chữ thường, số, . _ -", "bad"); return; }
  if (pass.length < 6){ toast("Mật khẩu tối thiểu 6 ký tự", "bad"); return; }
  const btn = document.getElementById("adBtn"); btn.disabled = true;
  let app2 = firebase.apps.find(a => a.name === "admin2") || firebase.initializeApp(window.FIREBASE_CONFIG, "admin2");
  try{
    const cr = await app2.auth().createUserWithEmailAndPassword(toEmail(user), pass);
    await FB.db.collection("users").doc(cr.user.uid).set({name, username: user, role: "member", active: true,
      xp: 0, wk: weekId(), week: 0, mo: monthId(), month: 0, streak: 0, words: 0, lessons: 0, avatar: Math.floor(Math.random() * 8),
      createdAt: firebase.firestore.FieldValue.serverTimestamp(), createdBy: FB.user.uid});
    await app2.auth().signOut();
    document.getElementById("adOut").innerHTML = `<div class="rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 p-3 text-sm">Đã tạo tài khoản cho <b>${esc(name)}</b>. Gửi cho họ:<br>
      Link: <code>${esc(location.origin + location.pathname)}</code><br>Tên đăng nhập: <code>${esc(user)}</code> · Mật khẩu: <code>${esc(pass)}</code><br><span class="text-slate-500">Nhắc họ đổi mật khẩu sau lần đăng nhập đầu.</span></div>`;
    ["adName","adUser","adPass"].forEach(id => document.getElementById(id).value = "");
    renderMembers();
  }catch(e){ toast(/email-already/.test(e.code) ? "Tên đăng nhập đã tồn tại" : "Lỗi: " + (e.code || e.message), "bad"); }
  btn.disabled = false;
}
async function renderMembers(){
  const el = document.getElementById("adList"); if (!el) return;
  const qs = await FB.db.collection("users").get(); const L = qs.docs.map(d => Object.assign({uid: d.id}, d.data())).sort((a, b) => (b.xp || 0) - (a.xp || 0));
  el.innerHTML = L.map(u => `<div class="flex items-center gap-3 py-2 border-b border-slate-100 dark:border-slate-800 text-sm">${avatarHtml(u, "w-8 h-8 text-xs")}
    <div class="min-w-0 flex-1"><b>${esc(u.name)}</b> <span class="text-slate-500">@${esc(u.username)}</span>${u.role === "admin" ? ' <span class="tag mat">admin</span>' : ""}<div class="text-xs text-slate-500">${(u.xp || 0).toLocaleString("vi-VN")} XP · ${u.words || 0} từ · hoạt động ${esc(u.lastActive || "chưa")}</div></div>
    ${u.role === "admin" ? "" : `<button class="btn !py-1 !px-2.5 !text-xs" onclick="toggleMember('${u.uid}',${u.active === false})">${u.active === false ? "Kích hoạt lại" : "Tạm khóa"}</button>`}</div>`).join("");
}
async function toggleMember(uid, on){ await FB.db.collection("users").doc(uid).update({active: on}); toast(on ? "Đã kích hoạt" : "Đã tạm khóa (ẩn khỏi bảng xếp hạng)", "ok"); renderMembers(); }

const AV = [["from-indigo-500","to-violet-600"],["from-rose-500","to-orange-400"],["from-emerald-500","to-teal-400"],["from-sky-500","to-cyan-400"],["from-amber-500","to-yellow-400"],["from-fuchsia-500","to-pink-500"],["from-slate-700","to-slate-500"],["from-lime-500","to-green-600"]];
function avatarHtml(u, cls){ const a = AV[(u.avatar || 0) % AV.length], ini = String(u.name || u.username || "?").trim().split(/\s+/).map(w => w[0]).slice(-2).join("").toUpperCase();
  return `<span class="inline-flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${a[0]} ${a[1]} text-white font-extrabold ${cls || "w-10 h-10 text-sm"}">${esc(ini)}</span>`; }
function accSidebar(){
  const L = levelOf(XP.total);
  if (FB.me) return `<button type="button" onclick="go('rank')" class="w-full flex items-center gap-2.5 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60 text-left">
      ${avatarHtml(FB.me, "w-9 h-9 text-xs")}<span class="min-w-0 flex-1"><b class="block text-sm truncate">${esc(FB.me.name)}</b><span class="text-[11px] text-slate-500">${L.ic} ${L.name} · ${XP.total.toLocaleString("vi-VN")} XP</span></span></button>`;
  return `<button type="button" onclick="openLogin()" class="w-full flex items-center gap-2.5 p-2.5 rounded-xl border border-dashed border-indigo-300 dark:border-indigo-500/40 hover:bg-indigo-50/60 dark:hover:bg-indigo-500/10 text-left">
      <span class="w-9 h-9 rounded-full bg-indigo-50 dark:bg-indigo-500/15 flex items-center justify-center text-indigo-600"><i data-lucide="log-in" class="w-4 h-4"></i></span>
      <span class="min-w-0"><b class="block text-sm">Đăng nhập</b><span class="text-[11px] text-slate-500">${L.ic} ${XP.total.toLocaleString("vi-VN")} XP trên máy này</span></span></button>`;
}
function renderAccountBox(){
  const el = document.getElementById("accBox"); if (!el) return;
  if (!window.FIREBASE_CONFIG || !window.FIREBASE_CONFIG.apiKey){ el.innerHTML = `<p class="small mute">Tính năng tài khoản & xếp hạng chưa bật: cần cấu hình Firebase (file firebase-config.js).</p>`; return; }
  if (!FB.me){ el.innerHTML = `<p class="small mute">Chưa đăng nhập. Tài khoản do quản trị viên tạo.</p><button class="btn pri mt-2" onclick="openLogin()">Đăng nhập</button>`; return; }
  const admin = FB.me.role === "admin";
  el.innerHTML = `<div class="flex items-center gap-3">${avatarHtml(FB.me)}<div><b>${esc(FB.me.name)}</b> <span class="text-slate-500 text-sm">@${esc(FB.me.username)}</span>${admin ? ' <span class="tag mat">admin</span>' : ""}</div>
      <button class="btn ml-auto" onclick="doLogout()">Đăng xuất</button></div>
    <div class="grid sm:grid-cols-2 gap-4 mt-4">
      <div class="space-y-2"><b class="text-sm">Hồ sơ</b><input id="pfName" type="text" value="${esc(FB.me.name)}" placeholder="Tên hiển thị" class="w-full">
        <div class="flex gap-1.5">${AV.map((a, i) => `<label class="cursor-pointer"><input type="radio" name="pfAv" value="${i}" class="hidden peer" ${i === (FB.me.avatar || 0) ? "checked" : ""}><span class="block w-7 h-7 rounded-full bg-gradient-to-br ${a[0]} ${a[1]} ring-offset-2 peer-checked:ring-2 ring-indigo-500"></span></label>`).join("")}</div>
        <button class="btn" onclick="saveProfile()">Lưu hồ sơ</button></div>
      <div class="space-y-2"><b class="text-sm">Đổi mật khẩu</b><input id="cpNew" type="password" autocomplete="new-password" placeholder="Mật khẩu mới (≥ 6 ký tự)" class="w-full"><button class="btn" onclick="changePass()">Đổi mật khẩu</button></div></div>
    ${admin ? `<div class="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800"><b>Quản trị: tạo tài khoản thành viên</b>
      <div class="grid sm:grid-cols-3 gap-2 mt-2"><input id="adName" type="text" placeholder="Họ tên hiển thị"><input id="adUser" type="text" placeholder="Tên đăng nhập (vd: minh.tran)" autocomplete="off"><input id="adPass" type="text" placeholder="Mật khẩu tạm (≥ 6)" autocomplete="off"></div>
      <button class="btn pri mt-2" id="adBtn" onclick="adminCreate()"><i data-lucide="user-plus" class="w-4 h-4"></i>Tạo tài khoản</button><div id="adOut" class="mt-3"></div>
      <div class="mt-4"><b class="text-sm">Thành viên</b><div id="adList" class="mt-1"></div></div></div>` : ""}`;
  if (admin) renderMembers();
}

// ---------------- Bảng xếp hạng ----------------
let rankTab = "week";
async function loadBoard(force){
  if (!FB.ready || !FB.me) return [];
  if (!force && Date.now() - FB.boardAt < 20000) return FB.board;
  await pushXP();
  const qs = await FB.db.collection("users").get();
  FB.board = qs.docs.map(d => Object.assign({uid: d.id}, d.data())).filter(u => u.active !== false); FB.boardAt = Date.now();
  return FB.board;
}
function scoreOf(u, tab){ if (tab === "week") return u.wk === weekId() ? (u.week || 0) : 0; if (tab === "month") return u.mo === monthId() ? (u.month || 0) : 0; return u.xp || 0; }
function countdown(){ const ms = weekEnd() - Date.now(), d = Math.floor(ms / 864e5), h = Math.floor(ms % 864e5 / 36e5); return (d ? d + " ngày " : "") + h + " giờ"; }
async function renderRank(force){
  const v = document.getElementById("rkView"); xpRoll();
  const L = levelOf(XP.total), s = streak();
  const hero = (rk, n) => `<div class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 text-white p-6 shadow-glow">
    <div class="absolute -right-10 -top-10 w-48 h-48 rounded-full bg-white/10"></div><div class="absolute right-16 -bottom-16 w-40 h-40 rounded-full bg-white/10"></div>
    <div class="relative flex flex-wrap items-center gap-5">
      <div class="relative w-24 h-24 shrink-0"><svg viewBox="0 0 100 100" class="w-24 h-24 -rotate-90"><circle cx="50" cy="50" r="44" fill="none" stroke="rgba(255,255,255,.2)" stroke-width="8"/><circle cx="50" cy="50" r="44" fill="none" stroke="#fde68a" stroke-width="8" stroke-linecap="round" stroke-dasharray="${2*Math.PI*44}" stroke-dashoffset="${2*Math.PI*44*(1-L.pct)}"/></svg>
        <div class="absolute inset-0 flex flex-col items-center justify-center"><span class="text-3xl leading-none">${L.ic}</span><span class="text-[11px] font-bold mt-1">Cấp ${L.n}</span></div></div>
      <div class="min-w-0"><div class="text-xs uppercase tracking-widest text-indigo-100 font-bold">${FB.me ? esc(FB.me.name) : "Bạn"}</div>
        <div class="text-3xl font-extrabold tracking-tight">${L.name}</div>
        <div class="text-sm text-indigo-100 mt-0.5">${(L.hi - XP.total).toLocaleString("vi-VN")} XP nữa lên <b>${(LEVELS[L.i+1] || ["", "đỉnh"])[1]}</b></div></div>
      <div class="ml-auto grid grid-cols-3 gap-2 text-center">
        <div class="rounded-2xl bg-white/15 px-4 py-2.5"><div class="text-2xl font-extrabold">${XP.week.toLocaleString("vi-VN")}</div><div class="text-[11px] text-indigo-100">XP tuần</div></div>
        <div class="rounded-2xl bg-white/15 px-4 py-2.5"><div class="text-2xl font-extrabold">🔥${s}</div><div class="text-[11px] text-indigo-100">ngày liên tiếp</div></div>
        <div class="rounded-2xl bg-white/15 px-4 py-2.5"><div class="text-2xl font-extrabold">${rk ? "#" + rk : "–"}</div><div class="text-[11px] text-indigo-100">${n ? "trên " + n + " người" : "hạng"}</div></div></div></div></div>`;
  const howXP = `<div class="box"><h3 style="margin-top:0">Cách kiếm XP</h3><div class="grid sm:grid-cols-3 gap-2 text-sm">
    ${[["layers","Ôn 1 thẻ","+10 (Khó +5, Lại +2)"],["sparkles","Học từ mới","+5 thêm"],["zap","Quiz đúng","+10, combo ≥3: +15"],["spell-check","Ngữ pháp đúng","+8"],["book-check","Xong 1 bài 10 từ","+50"],["target","Đạt mục tiêu ngày","+30 + 5×chuỗi ngày (tối đa +50)"],["newspaper","Đọc bài mới","+20"]].map(([i,a,b]) => `<div class="flex items-center gap-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 px-3 py-2"><i data-lucide="${i}" class="w-4 h-4 text-indigo-500"></i><span class="flex-1">${a}</span><b class="text-indigo-600 dark:text-indigo-300">${b}</b></div>`).join("")}</div>
    <p class="small mute mt-3">Giải tuần reset sáng thứ Hai. Cấp bậc: 🥚 Trứng Cút → 🐣 Gà Bông → 🐰 Thỏ Chăm Chỉ → 🐱 Mèo Mập → 🐶 Cún → 🐼 Gấu Trúc → 🦊 Cáo → 🦉 Cú → 🐬 Cá Heo Bay → 🦄 Kỳ Lân → 🐲 Rồng Con → 🌟 Huyền Thoại. XP kiếm được phải vào Vườn thu hoạch để nuôi bé.</p></div>`;
  if (!FB.me){
    v.innerHTML = hero(0, 0) + `<div class="box text-center"><div class="text-4xl">🏁</div><h3>Đăng nhập để vào bảng xếp hạng</h3><p class="small mute">XP bạn kiếm trên máy này vẫn được giữ và cộng vào tài khoản khi đăng nhập.</p>
      <button class="btn pri mt-2" onclick="openLogin()">Đăng nhập</button></div>` + howXP; return;
  }
  v.innerHTML = hero(0, 0) + `<div class="box">Đang tải bảng xếp hạng…</div>`;
  let B = []; try{ B = await loadBoard(force); }catch(e){ v.innerHTML = hero(0,0) + `<div class="box">Không tải được bảng xếp hạng: ${esc(e.message)}</div>` + howXP; return; }
  const me = FB.user.uid;
  const mine = B.find(u => u.uid === me); if (mine){ mine.xp = Math.max(mine.xp || 0, XP.total); mine.week = XP.week; mine.wk = XP.wk; mine.month = XP.month; mine.mo = XP.mo; }
  const R = B.map(u => Object.assign({}, u, {sc: scoreOf(u, rankTab)})).sort((a, b) => b.sc - a.sc || (b.xp || 0) - (a.xp || 0));
  const myRank = R.findIndex(u => u.uid === me) + 1, top = R[0] ? R[0].sc : 0;
  const prevKey = "rk_" + rankTab + "_" + (rankTab === "week" ? weekId() : rankTab === "month" ? monthId() : "all"), prev = LS.get(prevKey, 0);
  LS.set(prevKey, myRank);
  if (prev && myRank && myRank < prev){ setTimeout(() => { toast(`Bạn vừa leo lên hạng #${myRank}!`, "ok"); celebrate(); }, 300); }
  const ahead = myRank > 1 ? R[myRank - 2] : null, gap = ahead ? ahead.sc - R[myRank - 1].sc + 1 : 0;
  const tabs = [["week","Tuần này"],["month","Tháng này"],["all","Mọi thời đại"]].map(([k, t]) => `<button class="px-4 py-2 rounded-xl text-sm font-bold ${k === rankTab ? "bg-indigo-600 text-white shadow" : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"}" onclick="rankTab='${k}';renderRank()">${t}</button>`).join("");
  const pod = [R[1], R[0], R[2]].map((u, j) => { if (!u) return `<div></div>`; const place = [2, 1, 3][j], h = ["h-24", "h-32", "h-20"][j], col = ["from-slate-300 to-slate-400", "from-amber-300 to-yellow-500", "from-orange-300 to-amber-600"][j];
    return `<div class="flex flex-col items-center ${u.uid === me ? "rk-me" : ""}">${place === 1 ? '<div class="text-3xl rk-crown">👑</div>' : ""}
      <div class="relative">${avatarHtml(u, place === 1 ? "w-20 h-20 text-2xl ring-4 ring-amber-300" : "w-16 h-16 text-lg ring-4 ring-white dark:ring-slate-900")}<span class="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-white dark:bg-slate-900 shadow flex items-center justify-center text-sm font-extrabold">${place}</span></div>
      <b class="mt-2 text-sm text-center leading-tight max-w-[110px] truncate">${esc(u.name)}</b>${u.pet && typeof petMini === "function" ? `<span class="-mt-0.5">${petMini(u.pet, 30)}</span>` : ""}<span class="text-xs text-slate-500">${levelOf(u.xp || 0).ic} ${levelOf(u.xp || 0).name}</span>
      <div class="mt-2 w-full max-w-[120px] ${h} rounded-t-2xl bg-gradient-to-b ${col} flex items-start justify-center pt-2 text-white font-extrabold shadow-inner">${u.sc.toLocaleString("vi-VN")}<span class="text-[10px] font-semibold ml-0.5 mt-1">XP</span></div></div>`; }).join("");
  const rows = R.slice(3).map((u, k) => { const r = k + 4, isMe = u.uid === me;
    return `<div class="flex items-center gap-3 px-3 py-2.5 rounded-2xl ${isMe ? "bg-indigo-50 dark:bg-indigo-500/15 ring-2 ring-indigo-300 dark:ring-indigo-500/40" : "hover:bg-slate-50 dark:hover:bg-slate-800/50"}">
      <span class="w-7 text-center font-extrabold text-slate-400">${r}</span>${avatarHtml(u, "w-10 h-10 text-sm")}
      <div class="min-w-0 flex-1"><div class="flex items-center gap-2"><b class="truncate">${esc(u.name)}${isMe ? " (bạn)" : ""}</b>${u.pet && typeof petMini === "function" ? petMini(u.pet) : ""}<span class="text-xs text-slate-500 shrink-0">${levelOf(u.xp || 0).ic}<span class="hidden sm:inline"> ${levelOf(u.xp || 0).name}</span></span></div>
        <div class="bar mt-1.5"><i style="width:${top ? 100 * u.sc / top : 0}%"></i></div></div>
      <div class="text-right shrink-0"><b>${u.sc.toLocaleString("vi-VN")}</b><div class="text-[11px] text-slate-500">${u.streak ? "🔥" + u.streak : ""}</div></div></div>`; }).join("");
  v.innerHTML = hero(myRank, R.length) +
    `<div class="box"><div class="flex flex-wrap items-center gap-2"><div class="flex gap-1 p-1 rounded-2xl bg-slate-100/70 dark:bg-slate-800/60">${tabs}</div>
      ${rankTab === "week" ? `<span class="ml-auto text-sm text-slate-500"><i data-lucide="timer" class="w-4 h-4 inline -mt-0.5"></i> Giải tuần kết thúc sau <b>${countdown()}</b></span>` : ""}
      <button class="btn !py-1.5 !px-3" onclick="renderRank(true)" title="Làm mới"><i data-lucide="refresh-cw" class="w-4 h-4"></i></button></div>
    ${ahead ? `<div class="mt-4 flex flex-wrap items-center gap-3 rounded-2xl bg-gradient-to-r from-amber-50 to-rose-50 dark:from-amber-500/10 dark:to-rose-500/10 border border-amber-200 dark:border-amber-500/30 px-4 py-3">
        <span class="text-2xl">⚔️</span><span class="flex-1 text-sm">Còn <b class="text-rose-600">${gap.toLocaleString("vi-VN")} XP</b> nữa để vượt <b>${esc(ahead.name)}</b> lên hạng <b>#${myRank - 1}</b>. Khoảng ${Math.ceil(gap / 10)} thẻ ôn.</span>
        <button class="btn pri" onclick="go('topics')">Học ngay</button></div>`
      : myRank === 1 && R.length > 1 ? `<div class="mt-4 rounded-2xl bg-gradient-to-r from-amber-100 to-yellow-50 dark:from-amber-500/15 dark:to-yellow-500/10 border border-amber-300/60 px-4 py-3 text-sm">👑 Bạn đang dẫn đầu, hơn người thứ 2 <b>${(R[0].sc - R[1].sc).toLocaleString("vi-VN")} XP</b>. Giữ vững!</div>` : ""}
    <div class="grid grid-cols-3 items-end gap-3 mt-6 max-w-xl mx-auto">${pod}</div>
    <div class="mt-5 space-y-1.5">${rows || (R.length <= 3 ? '<p class="small mute text-center">Mời thêm bạn bè để cuộc đua sôi động hơn.</p>' : "")}</div></div>` + howXP;
}
// ---------------- khởi động ----------------
renderXpChip(); fbInit();
