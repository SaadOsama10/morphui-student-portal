/* Student Hub, Version B prototype. Shared shell, fictional data, state, feedback.
   ALL DATA IS FICTIONAL. No real student data is used. */

// ---------- Demo clock (fixed, so every scenario is reproducible) ----------
const DEMO_NOW = new Date(2026, 10, 24, 13, 5); // Tue 24 Nov 2026, 13:05
const DAYS = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const fmtDate = d => `${DAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
const daysBetween = (a,b) => Math.round((new Date(b.getFullYear(),b.getMonth(),b.getDate()) - new Date(a.getFullYear(),a.getMonth(),a.getDate()))/86400000);

// ---------- Fictional data ----------
const TERMS = [ // newest first (D-04B)
  {id:"2026-2027-spring", label:"Spring 2026-27", future:true},
  {id:"2026-2027-fall",   label:"Fall 2026-27", current:true},
  {id:"2025-2026-summer", label:"Summer 2025-26"},
  {id:"2025-2026-spring", label:"Spring 2025-26"},
  {id:"2025-2026-fall",   label:"Fall 2025-26"},
];
// Attendance structure follows what OBS shows (01 §2b): per course, theory (T) and practice (U) hours over the
// term, each with its OWN allowed absence (theory 30%, practice 20%). Allowed hours are stored as data, as OBS
// provides them; the prototype does not compute them (rounding rule unverified, A-34B). Hours are fictional.
const COURSES = [
  {code:"CS201",   name:"Data Structures",              ects:6, T:42, tAllow:13, U:28, uAllow:6},
  {code:"PHYS102", name:"Physics II",                   ects:6, T:24, tAllow:7,  U:24, uAllow:5},
  {code:"SE201",   name:"Software Engineering",         ects:5, T:24, tAllow:7,  U:12, uAllow:2},
  {code:"MATH201", name:"Linear Algebra",               ects:6, T:42, tAllow:13, U:0,  uAllow:0},
  {code:"ENG201",  name:"Technical English",            ects:3, T:24, tAllow:7,  U:0,  uAllow:0},
  {code:"ISG101",  name:"Occupational Health & Safety", ects:4, T:30, tAllow:9,  U:0,  uAllow:0},
];
// Building/floor names are a planned feature: OBS shows room codes only (A-30B, unverified mapping, fictional)
const BUILDINGS = {H:"Engineering bldg.", B:"Basic Sciences bldg.", A:"Main bldg.", L:"Lab block"};
const roomLabel = r => { const b = BUILDINGS[r[0]]; const floor = r.match(/-(\d)/); return `${r} · ${b||""}${floor?`, floor ${floor[1]}`:""}`; };
const TIMETABLE = [ // day: 1=Mon … 5=Fri
  {code:"MATH201", day:1, start:"10:00", end:"12:00", room:"B-104"},
  {code:"ENG201",  day:1, start:"13:00", end:"15:00", room:"A-201"},
  {code:"CS201",   day:2, start:"09:00", end:"11:00", room:"H-309"},
  {code:"PHYS102", day:2, start:"13:00", end:"15:00", room:"H-310"},
  {code:"SE201",   day:2, start:"15:00", end:"17:00", room:"H-212", changed:"was H-205"},
  {code:"CS201",   day:3, start:"09:00", end:"12:00", room:"L-2", note:"Lab"},
  {code:"PHYS102", day:4, start:"10:00", end:"12:00", room:"H-310"},
  {code:"MATH201", day:4, start:"13:00", end:"15:00", room:"B-104"},
  {code:"ISG101",  day:5, start:"10:00", end:"12:00", room:"H-101"},
];
const EXAMS = [
  {code:"CS201", type:"Midterm", date:new Date(2026,10,3,9,0), room:"H-309", weight:40},
  {code:"MATH201", type:"Midterm", date:new Date(2026,10,4,10,0), room:"B-104", weight:40},
  {code:"ISG101", type:"Midterm", date:new Date(2026,10,2,13,0), room:"B-201", weight:40},
  {code:"PHYS102", type:"Midterm", date:new Date(2026,10,6,13,0), room:"H-310", weight:40},
  {code:"CS201", type:"Final", date:new Date(2027,0,4,9,0), room:"H-309", weight:60},
  {code:"MATH201", type:"Final", date:new Date(2027,0,6,10,0), room:"B-104", weight:60},
  {code:"PHYS102", type:"Final", date:new Date(2027,0,8,13,0), room:"H-310", weight:60},
  {code:"SE201", type:"Project presentation", date:new Date(2027,0,11,15,0), room:"H-212", weight:50},
  {code:"ISG101", type:"Final", date:new Date(2027,0,13,9,0), room:"H-101", weight:60},
  {code:"ENG201", type:"Final", date:new Date(2027,0,15,13,0), room:"A-201", weight:60},
];
const CATALOG = [ // Spring 2026-27 offer (fictional). Fields mirror OBS: section, compulsory/elective, quota, language, mode (A-10B…A-12B)
  {id:"SE302-1", code:"SE302", name:"Software Engineering II", sec:1, day:2, start:"10:00", end:"12:00", ects:6, seats:18, req:"Compulsory", lang:"English", mode:"Face-to-face"},
  {id:"CS202-1", code:"CS202", name:"Operating Systems", sec:1, day:2, start:"10:00", end:"12:00", ects:6, seats:7, req:"Compulsory", lang:"English", mode:"Face-to-face"},
  {id:"CS202-2", code:"CS202", name:"Operating Systems", sec:2, day:4, start:"13:00", end:"15:00", ects:6, seats:22, req:"Compulsory", lang:"English", mode:"Face-to-face"},
  {id:"CS204-1", code:"CS204", name:"Database Systems", sec:1, day:1, start:"13:00", end:"15:00", ects:6, seats:11, req:"Compulsory", lang:"English", mode:"Face-to-face"},
  {id:"CS206-1", code:"CS206", name:"Computer Networks", sec:1, day:3, start:"09:00", end:"11:00", ects:6, seats:30, req:"Compulsory", lang:"English", mode:"Face-to-face"},
  {id:"MATH204-1", code:"MATH204", name:"Probability & Statistics", sec:1, day:5, start:"10:00", end:"12:00", ects:5, seats:15, req:"Compulsory", lang:"English", mode:"Face-to-face"},
  {id:"CS301-1", code:"CS301", name:"Machine Learning", sec:1, day:3, start:"13:00", end:"15:00", ects:6, seats:9, prereq:"MATH204", req:"Elective", lang:"English", mode:"Face-to-face"},
  {id:"HUM110-1", code:"HUM110", name:"Turkish Culture", sec:1, day:5, start:"13:00", end:"15:00", ects:3, seats:0, req:"Elective", lang:"English", mode:"Remote"},
  {id:"ENG202-1", code:"ENG202", name:"Academic Writing", sec:1, day:4, start:"10:00", end:"12:00", ects:3, seats:25, req:"Elective", lang:"English", mode:"Remote"},
];
const PASSED = ["CS201","MATH201","PHYS101"]; // fictional completed courses (prerequisite check)
// ECTS cap: OBS sets it per student from GPA and class year (A-04B). No rule value lives in the UI; the fictional
// student record below carries a DEMO value only so the "over cap" error can be demonstrated.
const STUDENT = {ectsCap:30, ectsCapReason:"set by OBS from your GPA and class year", capIsDemo:true, financialOK:true};
const ECTS_LIMIT = STUDENT.ectsCap;
// Document types for an undergraduate (graduate "(Ens)" and prep-school types hidden: R-25B). Delivery is e-signed only (A-16B).
const DOC_TYPES = {
  cert:{label:"Student certificate", tr:"Öğrenci Belgesi"},
  transcript:{label:"Transcript", tr:"Transkript Belgesi"},
};

// ---------- Announcements (15, Prompt 18): one list instead of pop-ups on entry (P-29). Texts are fictional;
// "observedType" marks announcement TYPES that OBS showed as pop-ups (01 §2b), not their wording. ----------
const ANNOUNCEMENTS = [
  {id:"a1", date:"23 Nov 2026", cat:"Course registration", title:"Spring 2026-27 course registration is open", body:"You can choose courses and finalise them until Fri 4 Dec 2026, 23:59 (fictional demo date). Your advisor then approves your list.", link:"registration.html", linkText:"Open Course registration", observedType:true},
  {id:"a2", date:"20 Nov 2026", cat:"Exams", title:"Fall 2026-27 final exam calendar published", body:"Final exams run from 4 to 15 January 2027 (fictional). Check your rooms and add the dates to your calendar.", link:"courses.html#exams", linkText:"Open Exam calendar", observedType:false},
  {id:"a3", date:"18 Nov 2026", cat:"Documents", title:"Student certificates and transcripts: e-signed, in Turkish and English", body:"You can request these documents as e-signed PDFs with a QR verification code. No paper copy is needed.", link:"documents.html", linkText:"Open Document request", observedType:true},
  {id:"a4", date:"10 Nov 2026", cat:"Surveys", title:"How data from course surveys is processed", body:"A notice explains how answers to course surveys are processed. The full text is planned for this prototype.", link:"services.html#anket", linkText:"Surveys in All services", observedType:true},
  {id:"a5", date:"2 Nov 2026", cat:"Campus", title:"Library opening hours during the exam period", body:"Fictional example: longer opening hours during the final exam weeks.", link:null, linkText:"", observedType:false},
];

// ---------- State (localStorage, so flows continue across pages) ----------
const KEY = "studentHubB_v2"; // v2: data model changed after the assumption re-check
const DEFAULT_STATE = () => ({
  basket: [], regStatus: "draft", regWindowOpen: true, regSubmittedAt: null,
  grades: {
    CS201:{Midterm:{score:78, released:true}},
    MATH201:{Midterm:{score:64, released:true, isNew:true}},
    PHYS102:{Midterm:{released:false}},
    SE201:{"Project report":{score:85, released:true}},
    ENG201:{Midterm:{score:90, released:true}},
    ISG101:{Midterm:{score:72, released:true}},
  },
  // used absence hours per component; null = "no attendance entered yet" (OBS: "Yoklama Girişi Yapılmamış")
  attendance: {CS201:{t:3,u:2}, PHYS102:{t:2,u:4}, SE201:{t:1,u:0}, MATH201:null, ENG201:{t:2,u:0}, ISG101:null},
  docs: [{id:"R-2041", type:"transcript", lang:"en", inst:"", reason:"", created:"12 Oct 2026", status:"ready"}],
  noClassesToday: false,
  annRead: ["a3","a4","a5"],   // read/unread state for 15 Announcements
  lastSeenRoomChange: false,
});
function load(){ try{ return Object.assign(DEFAULT_STATE(), JSON.parse(localStorage.getItem(KEY))||{}); }catch(e){ return DEFAULT_STATE(); } }
let S = load();
function save(){ localStorage.setItem(KEY, JSON.stringify(S)); }
function resetState(){ localStorage.removeItem(KEY); S = load(); location.reload(); }

const course = code => COURSES.find(c=>c.code===code) || {code, name:code};
// Attendance: theory (30%) and practice (20%) are separate limits (OBS, 01 §2b). Cut-offs 70%/90% are a design choice.
function compLevel(used, max){
  const r = max ? used/max : 0;
  if (used > max) return {lvl:"bad", rank:3, label:"✕ Limit exceeded", cls:"bad", r};
  if (r >= .9)   return {lvl:"bad", rank:2, label:"⛔ Critical", cls:"bad", r};
  if (r >= .7)   return {lvl:"warn", rank:1, label:"⚠ Warning", cls:"warn", r};
  return {lvl:"ok", rank:0, label:"✓ OK", cls:"ok", r};
}
function attnComponents(code){
  const c = course(code), a = S.attendance[code];
  if (!a) return null;
  const out = [{key:"t", name:"Theory", rate:"30%", used:a.t||0, max:c.tAllow, total:c.T}];
  if (c.U) out.push({key:"u", name:"Practice (lab)", rate:"20%", used:a.u||0, max:c.uAllow, total:c.U});
  return out.map(x=>Object.assign(x, compLevel(x.used, x.max)));
}
function attnLevel(code){ // course status = worst component
  const comps = attnComponents(code);
  if (!comps) return {lvl:"none", label:"– Not entered yet", cls:"neutral", comps:null};
  const w = comps.reduce((a,b)=>b.rank>a.rank?b:a);
  return Object.assign({}, w, {comps, worst:w});
}
// Prototype-only marker for claims that OBS did not confirm (see 02 §5 assumption register)
const UNVERIFIED = (why) => `<span class="assume" title="${why||"Not confirmed on an OBS screen. See the assumption register in 02."}">unverified</span>`;

// ---------- Screen names: Version A's numbering/naming (Prompt 14). One name per screen, used everywhere. ----------
const SCREENS = {
  "index.html": "06 Dashboard",
  "courses.html#timetable": "07 Schedule", "courses.html#exams": "08 Exam calendar", "courses.html#attendance": "10 Attendance",
  "grades.html": "09 Grades", "documents.html": "11 Document request", "registration.html": "13 Course registration",
  "services.html": "B only · All services A–Z",
  "help.html": "12 Help", "transcript.html": "14 Transcript", "announcements.html": "15 Announcements", "account.html": "16 Account",
};
function currentScreenKey(){
  const page = location.pathname.split("/").pop() || "index.html";
  if (page === "courses.html") { const h = (location.hash||"#timetable").split("#")[1]; return "courses.html#" + (["timetable","exams","attendance"].includes(h) ? h : "timetable"); }
  return page;
}
const screenName = () => (SCREENS[currentScreenKey()] || "").replace(/^\d\d /, "").replace(/^B only · /, "");

// ---------- Search index (D-03B): synonyms, English + Turkish + old OBS names ----------
const SEARCH = [
  {t:"Dashboard", s:"06", u:"index.html", k:"home dashboard ana sayfa today bugün gösterge paneli"},
  {t:"Schedule", s:"07", u:"courses.html#timetable", k:"timetable schedule courses classes ders programı program dersler haftalık rooms derslik"},
  {t:"Exam calendar", s:"08", u:"courses.html#exams", k:"exam exams exam calendar courses final midterm sınav sınav takvimi vize final ara sınav"},
  {t:"Attendance", s:"10", u:"courses.html#attendance", k:"attendance absence devamsızlık devamsızlık durumu yoklama absent"},
  {t:"Grades", s:"09", u:"grades.html", k:"grades grade notes marks not not listesi notlarım results sonuç"},
  {t:"GPA & averages", s:"09 Grades", u:"grades.html#gpa", k:"gpa average agno ortalama dönem ortalamaları cgpa"},
  {t:"Transcript: request an official copy", s:"11 Document request", u:"documents.html?type=transcript", k:"transcript transkript official grades belge"},
  {t:"Course registration", s:"13", u:"registration.html", k:"registration course registration register enroll ders kayıt ders ekle bırak add drop basket kayıt"},
  {t:"Course registration status", s:"13 Course registration", u:"registration.html#status", k:"approval advisor onay danışman onayı status"},
  {t:"Student certificate", s:"11 Document request", u:"documents.html?type=cert", k:"certificate student certificate öğrenci belgesi belge talebi document residence permit ikamet visa e-signed e-imzalı karekod"},
  {t:"Document request", s:"11", u:"documents.html", k:"document documents document request belge belge talebi request diğer belgeler"},
  {t:"My document requests", s:"11 Document request", u:"documents.html#mine", k:"track tracking my requests taleplerim"},
  {t:"Transcript", s:"14", u:"transcript.html", k:"transcript transkript grades all terms courses taken official copy"},
  {t:"Announcements", s:"15", u:"announcements.html", k:"announcements duyurular duyuru news notices messages mesajlar"},
  {t:"Help", s:"12", u:"help.html", k:"help yardım faq how to contact support destek kullanım kılavuzu user guide"},
  {t:"Account", s:"16", u:"account.html", k:"account hesap profile profil personal information özlük bilgileri language dil session oturum log out çıkış"},
  {t:"All services A–Z", s:"B only", u:"services.html", k:"all services menu tüm işlemler more"},
  {t:"Academic calendar", s:"More", u:"services.html#akademik", k:"academic calendar akademik takvim holidays tatil dates"},
  {t:"Advisor information", s:"More", u:"services.html#danisman", k:"advisor danışman danışman bilgileri"},
  {t:"Tuition / fees", s:"More", u:"services.html#harc", k:"fees tuition harç harç bilgileri payment"},
  {t:"Internship", s:"More", u:"services.html#staj", k:"internship staj staj başvurusu staj bilgileri"},
  {t:"Make-up exam application", s:"More", u:"services.html#mazeret", k:"make-up mazeret sınavı excuse exam bütünleme resit"},
  {t:"Graduation progress", s:"More", u:"services.html#mezuniyet", k:"graduation mezuniyet ilerleme müfredat curriculum"},
  {t:"Surveys", s:"More", u:"services.html#anket", k:"survey anket anketler evaluation"},
];
function searchFn(q){
  const n = s => s.toLocaleLowerCase("tr").normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/ı/g,"i");
  const words = n(q).split(/\s+/).filter(Boolean);
  if(!words.length) return SEARCH.slice(0,8);
  return SEARCH.map(e=>{ const hay = n(e.t+" "+e.k); let sc=0; words.forEach(w=>{ if(hay.includes(w)) sc+= n(e.t).includes(w)?2:1; }); return {e,sc}; })
    .filter(x=>x.sc>0).sort((a,b)=>b.sc-a.sc).map(x=>x.e);
}

// ---------- Shell (D-02B) ----------
const NAV = [ // key = SCREENS key; m = also in the phone tab bar
  {k:"index.html", u:"index.html", t:"Dashboard", i:"🏠", m:1},
  {k:"courses.html#timetable", u:"courses.html#timetable", t:"Schedule", i:"📅", m:1},
  {k:"courses.html#exams", u:"courses.html#exams", t:"Exam calendar", i:"📝"},
  {k:"courses.html#attendance", u:"courses.html#attendance", t:"Attendance", i:"⏱"},
  {k:"grades.html", u:"grades.html", t:"Grades", i:"🎓", m:1},
  {k:"registration.html", u:"registration.html", t:"Course registration", i:"🧺", m:1},
  {k:"documents.html", u:"documents.html", t:"Document request", i:"📄", m:1},
  {k:"transcript.html", u:"transcript.html", t:"Transcript", i:"📜"},
  {k:"announcements.html", u:"announcements.html", t:"Announcements", i:"📣"},
  {k:"help.html", u:"help.html", t:"Help", i:"❓"},
  {k:"account.html", u:"account.html", t:"Account", i:"👤"},
];
const unreadAnnouncements = () => ANNOUNCEMENTS.filter(a=>!S.annRead.includes(a.id));
// Marks the current screen in both navs (also called when the Schedule/Exam calendar/Attendance tabs switch)
function markNav(){
  const key = currentScreenKey(), page = key.split("#")[0];
  document.querySelectorAll(".mainnav a[data-k]").forEach(a=>{ if(a.dataset.k===key) a.setAttribute("aria-current","page"); else a.removeAttribute("aria-current"); });
  document.querySelectorAll(".tabbar a[data-k]").forEach(a=>{ const on = a.dataset.k===key || (page==="courses.html" && a.dataset.k.startsWith("courses.html")); if(on) a.setAttribute("aria-current","page"); else a.removeAttribute("aria-current"); });
  const tag = document.getElementById("screenTag"); if (tag) tag.textContent = SCREENS[key] || "";
}
function shell(){
  const page = location.pathname.split("/").pop() || "index.html";
  const newCount = whatsNew().length + unreadAnnouncements().length;
  document.body.insertAdjacentHTML("afterbegin", `
  <a class="skip" href="#main">Skip to content</a>
  <header class="topbar"><div class="inner">
    <a class="logo" href="index.html">OBS <small>Student Hub</small></a>
    <nav class="mainnav" aria-label="Main">${NAV.map(n=>`<a href="${n.u}" data-k="${n.k}">${n.t}</a>`).join("")}</nav>
    <div class="tools">
      <button class="iconbtn" id="searchBtn" aria-label="Search services (Ctrl+K)">🔎 <span class="hide-sm">Search</span> <span class="kbd hide-sm" aria-hidden="true">Ctrl K</span></button>
      <button class="iconbtn" id="bellBtn" aria-label="What's new and announcements: ${newCount} unread">🔔 ${newCount?`<span class="badge">${newCount}</span>`:""}</button>
      <button class="iconbtn hide-sm" id="langBtn" aria-label="Language: English. Switch to Türkçe">EN | TR</button>
      <button class="iconbtn" id="timerBtn" aria-label="Session time left. Click to extend"><span aria-hidden="true">◷</span> <span class="timer" id="timer">60:00</span></button>
      <a class="iconbtn" id="accountBtn" href="account.html" aria-label="Account (demo student)"><span aria-hidden="true">👤</span> <span class="hide-sm">Account</span></a>
      <button class="iconbtn" id="signOutBtn" aria-label="Log out (demo student)"><span aria-hidden="true">🚪</span> <span class="hide-sm">Log out</span></button>
    </div></div></header>
  <nav class="tabbar" aria-label="Main (mobile)">${NAV.filter(n=>n.m).map(n=>`<a href="${n.u}" data-k="${n.k}"><span aria-hidden="true">${n.i}</span>${n.t}</a>`).join("")}</nav>
  <div id="toasts" role="status" aria-live="polite"></div>`);
  document.body.insertAdjacentHTML("beforeend", `<footer class="hubfoot" aria-label="More"><div class="inner">
    <a href="services.html">☰ All services A–Z</a> · <a href="#" id="footSearch">🔎 Search</a> · <a href="index.html">🏠 Dashboard</a> · <a href="transcript.html">📜 Transcript</a> · <a href="announcements.html">📣 Announcements</a> · <a href="help.html">❓ Help</a> · <a href="account.html">👤 Account</a> · <a href="#" id="footSignOut">🚪 Log out</a></div></footer>`);
  document.getElementById("footSearch").onclick = e => { e.preventDefault(); openPalette(); };
  document.getElementById("footSignOut").onclick = e => { e.preventDefault(); requestSignOut(); };
  document.getElementById("searchBtn").onclick = openPalette;
  document.getElementById("bellBtn").onclick = openWhatsNew;
  document.getElementById("langBtn").onclick = () => toast("Türkçe: giriş ekranlarında var; merkez için planlandı. Turkish is available on the Login screens; the Turkish hub UI is planned.");
  document.getElementById("timerBtn").onclick = () => { session.left = 3600; toast("Session extended to 60 minutes."); };
  document.getElementById("signOutBtn").onclick = requestSignOut;
  document.addEventListener("keydown", e=>{ if((e.ctrlKey||e.metaKey) && e.key.toLowerCase()==="k"){ e.preventDefault(); openPalette(); } });
  demoPanel();
  markNav();
  window.addEventListener("hashchange", markNav);
  session.start();
}

// ---------- What's new (R-03B) ----------
function whatsNew(){
  const items=[];
  Object.entries(S.grades).forEach(([c,comps])=>Object.entries(comps).forEach(([k,v])=>{ if(v.isNew) items.push({t:`New grade: ${k}, ${course(c).name}`, u:`grades.html#${c}`, a:"See grade"}); }));
  if(!S.lastSeenRoomChange) items.push({t:"Room changed: Software Engineering (Tue 15:00) → H-212", u:"courses.html#timetable", a:"Open Schedule"});
  if(S.regStatus==="approved") items.push({t:"Your advisor approved your Spring registration (Danışman onayı)", u:"registration.html#status", a:"See status"});
  S.docs.filter(d=>d.status==="ready" && d.fresh).forEach(d=>items.push({t:`Document ready: ${DOC_TYPES[d.type].label} (${d.id})`, u:"documents.html#mine", a:"Download"}));
  return items;
}
function openWhatsNew(){
  const items = whatsNew(); const un = unreadAnnouncements().length;
  dialog(`<h2 id="dlgT">What's new since your last visit</h2>
    <p class="row" style="margin:0 0 8px"><span>📣 Announcements: <strong>${un} unread</strong></span><span class="spacer"></span><a class="btn sm secondary" href="announcements.html">Open Announcements</a></p>${items.length?`<ul class="clean">${items.map(i=>`<li class="row"><span>${i.t}</span><span class="spacer"></span><a class="btn sm secondary" href="${i.u}">${i.a}</a></li>`).join("")}</ul>`:`<div class="empty"><div class="big" aria-hidden="true">✓</div><h3>You're all caught up</h3><p>New grades, room changes and approvals will appear here.</p></div>`}<div class="row" style="margin-top:14px"><span class="spacer"></span><button class="btn secondary" data-close>Close</button></div>`);
}

// ---------- Dialog (accessible: focus, Esc, return focus) ----------
let lastFocus=null;
function dialog(html, {label="dlgT", onClose}={}){
  closeDialog();
  lastFocus = document.activeElement;
  const bd = document.createElement("div"); bd.className="backdrop"; bd.id="backdrop";
  bd.innerHTML = `<div class="dialog" role="dialog" aria-modal="true" aria-labelledby="${label}">${html}</div>`;
  document.body.appendChild(bd);
  bd.addEventListener("click", e=>{ if(e.target===bd || e.target.closest("[data-close]")){ closeDialog(); onClose&&onClose(); } });
  bd.addEventListener("keydown", e=>{ if(e.key==="Escape"){ closeDialog(); onClose&&onClose(); } trapTab(e, bd); });
  const f = bd.querySelector("input,button,a,select"); f&&f.focus();
  return bd;
}
function trapTab(e, root){ if(e.key!=="Tab") return; const f=[...root.querySelectorAll("a,button,input,select,textarea")].filter(x=>!x.disabled); if(!f.length) return; const first=f[0], last=f[f.length-1]; if(e.shiftKey && document.activeElement===first){ e.preventDefault(); last.focus(); } else if(!e.shiftKey && document.activeElement===last){ e.preventDefault(); first.focus(); } }
function closeDialog(){ const b=document.getElementById("backdrop"); if(b){ b.remove(); lastFocus&&lastFocus.focus&&lastFocus.focus(); } }
function confirmDialog({title, body, ok="Confirm", cancel="Cancel", danger=false}){
  return new Promise(res=>{
    const bd = dialog(`<h2 id="dlgT">${title}</h2><div>${body}</div><div class="row" style="margin-top:16px;justify-content:flex-end"><button class="btn secondary" data-close>${cancel}</button><button class="btn ${danger?"danger":""}" id="dlgOk">${ok}</button></div>`, {onClose:()=>res(false)});
    bd.querySelector("#dlgOk").onclick = ()=>{ closeDialog(); res(true); };
  });
}

// ---------- Command palette (D-03B) ----------
function openPalette(){
  const bd = dialog(`<div class="palette"><h2 id="dlgT" class="sr-only">Search services</h2>
    <label for="palQ" class="sr-only">Search services</label>
    <input id="palQ" type="search" placeholder="Try: grades, sınav, certificate, attendance…" autocomplete="off" role="combobox" aria-expanded="true" aria-controls="palList" aria-autocomplete="list">
    <ul id="palList" role="listbox" aria-label="Results"></ul>
    <p class="small muted" style="margin:8px 0 0">↑↓ to move · Enter to open · Esc to close. Works with Turkish, English and old OBS names.</p></div>`);
  const q = bd.querySelector("#palQ"), list = bd.querySelector("#palList"); let sel=0, res=[];
  const render = ()=>{ res = searchFn(q.value); sel=Math.min(sel,Math.max(res.length-1,0));
    list.innerHTML = res.length ? res.map((r,i)=>`<li role="option" id="opt${i}" aria-selected="${i===sel}"><a href="${r.u}">${r.t} <small>· ${r.s}</small></a></li>`).join("")
      : `<li><div class="empty" style="padding:16px"><h3>No matches for “${q.value.replace(/</g,"&lt;")}”</h3><p>Try “grades”, “exam”, “certificate”, or <a href="services.html">browse all services A–Z</a>.</p></div></li>`;
    q.setAttribute("aria-activedescendant", res.length?`opt${sel}`:""); };
  q.addEventListener("input", ()=>{ sel=0; render(); });
  q.addEventListener("keydown", e=>{ if(e.key==="ArrowDown"){ sel=Math.min(sel+1,res.length-1); render(); e.preventDefault(); } if(e.key==="ArrowUp"){ sel=Math.max(sel-1,0); render(); e.preventDefault(); } if(e.key==="Enter" && res[sel]){ location.href = res[sel].u; } });
  render();
}

// ---------- Toasts with Undo (D-12B) ----------
function toast(msg, {undo, ms=6000}={}){
  const box = document.getElementById("toasts"); while(box.children.length>=2) box.firstChild.remove();
  const t = document.createElement("div"); t.className="toast";
  t.innerHTML = `<span>${msg}</span>${undo?`<button type="button">Undo</button>`:""}`;
  box.appendChild(t);
  const kill = ()=>t.remove(); const timer = setTimeout(kill, ms);
  if(undo) t.querySelector("button").onclick = ()=>{ clearTimeout(timer); kill(); undo(); toast("Undone."); };
}

// ---------- Session guard (D-13B) ----------
const session = {
  left: 3600, warned:false, iv:null,
  start(){ this.iv = setInterval(()=>this.tick(), 1000); this.paint(); },
  paint(){ const el=document.getElementById("timer"); if(el){ const m=Math.floor(this.left/60), s=this.left%60; el.textContent=`${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`; } },
  tick(){ this.left--; this.paint();
    if(this.left===120 && !this.warned){ this.warned=true; this.warn(); }
    if(this.left<=0){ clearInterval(this.iv); this.expired(); } },
  warn(){
    const bd = dialog(`<h2 id="dlgT">You'll be logged out in <span id="sesLeft">2:00</span></h2><p>For your security, inactive sessions end after 60 minutes. <strong>Your course basket is saved as a draft.</strong> An unsent document form is not saved.</p><div class="row" style="justify-content:flex-end"><button class="btn secondary" data-close id="sesLater">Log out now</button><button class="btn" id="sesStay">Stay logged in</button></div>`);
    bd.querySelector("#sesStay").onclick = ()=>{ this.left=3600; this.warned=false; closeDialog(); toast("You're still logged in. Session extended to 60 minutes."); };
    bd.querySelector("#sesLater").onclick = ()=>{ clearInterval(this.iv); signOutNow(); };
    const upd = setInterval(()=>{ const e=document.getElementById("sesLeft"); if(!e){clearInterval(upd);return;} e.textContent=`${Math.floor(this.left/60)}:${String(this.left%60).padStart(2,"0")}`; },500);
  },
  expired(){ // D-21B: go to the session-expired page, remembering where the student was
    closeDialog();
    const here = (location.pathname.split("/").pop()||"index.html") + location.hash;
    signOutNow("session-expired.html?next="+encodeURIComponent(here));
  }
};

// ---------- Sign out (D-22B): confirm only if work would be lost ----------
const AUTH_KEY_HUB = "studentHubB_auth";
function signOutNow(target){
  let a={}; try{ a=JSON.parse(localStorage.getItem(AUTH_KEY_HUB))||{}; }catch(e){}
  a.signedIn=false; localStorage.setItem(AUTH_KEY_HUB, JSON.stringify(a));
  location.replace(target||"signed-out.html");
}
function unsavedWork(){
  const items=[];
  if (S.basket.length && S.regStatus==="draft") items.push(`Your course basket (${S.basket.length} course${S.basket.length>1?"s":""}) is saved as a draft but <strong>not finalised</strong>. The deadline is Fri 4 Dec, 23:59.`);
  if (typeof window.unsentFormWork==="function" && window.unsentFormWork()) items.push(`Your document request form is <strong>not sent</strong>. What you typed in it will be lost.`);
  return items;
}
async function requestSignOut(){
  const items=unsavedWork();
  if(!items.length){ signOutNow(); return; }
  const ok = await confirmDialog({title:"Log out?", body:`<ul style="padding-left:18px;margin:0">${items.map(i=>`<li>${i}</li>`).join("")}</ul>`, ok:"Log out anyway", cancel:"Stay logged in"});
  if(ok) signOutNow();
}

// ---------- Term selector (D-04B) ----------
function termSelect(id, onChange){
  return `<div class="termsel"><label for="${id}">Term</label><select id="${id}">${TERMS.map(t=>`<option value="${t.id}" ${t.current?"selected":""}>${t.label}${t.current?" (current)":t.future?" (not published yet)":""}</option>`).join("")}</select></div>`;
}
function emptyFutureTerm(what){
  return `<div class="empty"><div class="big" aria-hidden="true">📅</div><h3>The Spring 2026-27 ${what} isn't published yet</h3><p>It appears after course registration closes (expected around 20 Feb 2027).</p><button class="btn" data-backcurrent>Back to current term (Fall 2026-27)</button></div>`;
}
function emptyPastTerm(what){
  return `<div class="empty"><div class="big" aria-hidden="true">🗂️</div><h3>Past term ${what}</h3><p>Past terms are not filled in this prototype (planned: read-only archive).</p><button class="btn secondary" data-backcurrent>Back to current term</button></div>`;
}

// ---------- Demo panel (prototype-only controls to show states) ----------
function demoPanel(){
  const d = document.createElement("div"); d.className="demo";
  d.innerHTML = `<button aria-expanded="false" aria-controls="demoP">🧪 Demo controls</button><div class="panel" id="demoP" hidden>
    <strong>Prototype only</strong>. These simulate system events for testing.
    <div style="margin:6px 0;padding:4px 6px;background:#f3ecfa;border-radius:6px">This screen: <strong id="screenTag"></strong></div>
    <button data-a="session">⏱ Jump session to 2:05 left</button>
    <button data-a="expire">⌛ Expire session now</button>
    <button data-a="window">🧺 Toggle registration window open/closed</button>
    <button data-a="approve">✅ Advisor approves registration</button>
    <button data-a="docadv">📄 Advance newest document request</button>
    <button data-a="grade">🎓 Release Physics II midterm grade</button>
    <button data-a="absent">⛔ Add 1 lab absence hour to Physics II</button>
    <button data-a="noentry">– Toggle "attendance not entered" for Data Structures</button>
    <button data-a="noclass">🌙 Toggle "no classes today"</button>
    <button data-a="reset">↺ Reset all prototype data</button></div>`;
  document.body.appendChild(d);
  const btn=d.querySelector("button"), p=d.querySelector(".panel");
  btn.onclick=()=>{ p.hidden=!p.hidden; btn.setAttribute("aria-expanded", String(!p.hidden)); };
  p.addEventListener("click", e=>{ const a=e.target.dataset.a; if(!a) return;
    if(a==="session"){ session.left=125; session.warned=false; toast("Demo: session set to 2:05. A warning will appear in 5 s."); }
    if(a==="expire"){ session.left=1; }
    if(a==="window"){ S.regWindowOpen=!S.regWindowOpen; save(); location.reload(); }
    if(a==="approve"){ if(S.regStatus!=="submitted"){ toast("Demo: submit a registration first."); return;} S.regStatus="approved"; save(); location.reload(); }
    if(a==="docadv"){ const r=[...S.docs].reverse().find(x=>x.status==="received"||x.status==="preparing"); if(!r){toast("Demo: no pending request. Create one first.");return;} r.status = r.status==="received"?"preparing":"ready"; if(r.status==="ready") r.fresh=true; save(); location.reload(); }
    if(a==="grade"){ S.grades.PHYS102.Midterm={score:58, released:true, isNew:true}; save(); location.reload(); }
    if(a==="absent"){ S.attendance.PHYS102.u+=1; save(); location.reload(); }
    if(a==="noentry"){ S.attendance.CS201 = S.attendance.CS201 ? null : {t:3,u:2}; save(); location.reload(); }
    if(a==="noclass"){ S.noClassesToday=!S.noClassesToday; save(); location.reload(); }
    if(a==="reset"){ resetState(); }
  });
}

const esc = s => String(s).replace(/[&<>"]/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
document.addEventListener("DOMContentLoaded", shell);
