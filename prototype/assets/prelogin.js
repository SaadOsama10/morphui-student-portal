/* Student Hub, Version B prototype. Pre-login screens (D-17B…D-23B): sign-in, S7, S8, S9.
   SAFETY: this is a DEMO. Only the fake demo account below is accepted. Nothing typed is stored or
   sent: the form has no action, every page sets a Content-Security-Policy with form-action 'none' and
   connect-src 'none', and only a boolean "signed in" flag (no username, no password) is kept in localStorage. */

const DEMO_ACCOUNT = { user: "demo.student", pass: "Demo-1234" };   // fake, shown on the page
const AUTH_KEY = "studentHubB_auth";      // {signedIn:boolean, otherSession:boolean}, never credentials
const LANG_KEY = "studentHubB_lang";      // "en" | "tr"
const PROG_KEY = "studentHubB_prog";      // "degree" | "formation" (programme type, not personal data)

const getAuth = () => { try { return JSON.parse(localStorage.getItem(AUTH_KEY)) || {}; } catch (e) { return {}; } };
const setAuth = patch => localStorage.setItem(AUTH_KEY, JSON.stringify(Object.assign(getAuth(), patch)));

// Only allow redirects to the prototype's own hub pages (no open redirect).
const SAFE_NEXT = /^(index|courses|grades|registration|documents|services)\.html([?#][\w\-=&#%.]*)?$/;
function nextTarget() {
  const n = new URLSearchParams(location.search).get("next") || "";
  return SAFE_NEXT.test(n) ? n : "index.html";
}
// Version A screen names (Prompt 14), EN / TR
const PAGE_NAMES = {
  "index": ["Dashboard", "Gösterge paneli"], "courses#timetable": ["Schedule", "Ders programı"], "courses#exams": ["Exam calendar", "Sınav takvimi"],
  "courses#attendance": ["Attendance", "Devamsızlık"], "grades": ["Grades", "Notlar"], "registration": ["Course registration", "Ders kaydı"],
  "documents": ["Document request", "Belge talebi"], "services": ["All services A–Z", "Tüm işlemler"],
};
function pageNameFor(next){ // e.g. "courses.html#exams" → Exam calendar
  const [file, hash] = next.split("#"); const base = file.split(".")[0].split("?")[0];
  const key = base === "courses" ? "courses#" + (["timetable","exams","attendance"].includes(hash) ? hash : "timetable") : base;
  return (PAGE_NAMES[key] || PAGE_NAMES.index)[LANG === "en" ? 0 : 1];
}

const T = {
  en: {
    demoBanner: "<strong>Demo prototype. Do not enter real credentials.</strong> Only the demo account on this page works. Nothing you type is stored or sent anywhere.",
    langBtn: "Türkçe", langAria: "Switch language to Turkish",
    skip: "Skip to the login form", appName: "OBS Student Hub", appSub: "Version B prototype",
    unverified: "unverified", unverifiedTitle: "Not observed in OBS; designed from HCI principles (see 02 §5).",
    // S0
    titleSignin: "Login (demo prototype) · OBS Student Hub", titleSigninError: "Login error (demo prototype) · OBS Student Hub",
    h1Signin: "Login",
    progLegend: "Which programme are you in?",
    progDegree: "Associate / Bachelor's / Graduate programme", progDegreeHelp: "Most students (Önlisans · Lisans · Lisansüstü).",
    progForm: "Pedagogical formation (Formasyon)", progFormHelp: "Teaching-certificate programme.",
    progRemember: "This choice is remembered on this device.",
    formationNote: "Demo: both programme types open the same demo hub.",
    user: "Student number or username", pass: "Password",
    show: "Show", hide: "Hide", showAria: "Show password", hideAria: "Hide password",
    caps: "Caps Lock is on.",
    signin: "Log in", forgot: "Forgot password?", or: "or", edevlet: "Log in with e-Devlet",
    demoTitle: "Demo account", demoUser: "Username", demoPass: "Password", fillDemo: "Fill in demo account",
    demoNoteForm: "The real login form was not observed in OBS; this form is a design proposal.",
    errSummary: n => `Please fix ${n} thing${n > 1 ? "s" : ""} before signing in:`,
    errProg: "Choose your programme type.", errUser: "Enter your student number or username.", errPass: "Enter your password.",
    errWrong: "Student number or password is incorrect. Check them and try again.",
    errWrongHelp: "Forgot your password?", errWrongDemo: "In this demo only the demo account works.",
    announcements: "Announcements", ann1: "Career platform for students: read more",
    staff: "Academic staff sign-in", coord: "Programme coordinator sign-in",
    notInProto: "Not in this prototype (planned).",
    edevletDemo: "In the real system this button opens e-Devlet. In this demo, please use the demo account.",
    demoCtl: "Demo controls (prototype only)", demoOther: "Simulate: I'm still logged in on another computer",
    demoOtherOn: "On: logging in will show the \"Already signed in elsewhere\" page.", demoOtherOff: "Off",
    demoReset: "Reset all prototype data",
    signedInOk: "Logged in. Opening the hub…",
    // S7
    titleS7: "Already signed in elsewhere (demo) · OBS Student Hub",
    h1S7: "You're already signed in somewhere else",
    s7p: "For your security, OBS allows one session at a time, for example on another computer or browser.",
    s7why: "Why OBS uses a single-session rule was not observed.",
    cont: "Continue here", contHelp: "Logs the other session out and opens the hub.",
    cancel: "Cancel", cancelHelp: "Keeps the other session. Nothing changes.",
    notYou: "Don't recognise the other session? Change your password after continuing.",
    s7none: "There is nothing to resolve right now.", toSignin: "Go to Login",
    // S8
    titleS8: "Session expired (demo) · OBS Student Hub",
    h1S8: "You were logged out",
    s8p: "We logged you out after 60 minutes of inactivity to protect your account.",
    s8saved: "Your course basket is saved as a draft. An unsent document form is not saved.",
    s8note: "OBS's own timeout message was not observed; this wording is a design proposal.",
    again: "Log in again", returnTo: p => `You'll return to: ${p}`,
    // S9
    titleS9: "Signed out (demo) · OBS Student Hub",
    h1S9: "You're signed out",
    s9tip: "On a shared computer, also close the browser.",
    s9note: "OBS's own log-out screen was not observed; this page is a design proposal.",
  },
  tr: {
    demoBanner: "<strong>Demo prototip. Gerçek kullanıcı bilgilerinizi girmeyin.</strong> Yalnızca bu sayfadaki demo hesabı çalışır. Yazdıklarınız hiçbir yere kaydedilmez veya gönderilmez.",
    langBtn: "English", langAria: "Dili İngilizce olarak değiştir",
    skip: "Giriş formuna geç", appName: "OBS Öğrenci Merkezi", appSub: "Sürüm B prototipi",
    unverified: "doğrulanmadı", unverifiedTitle: "OBS'de gözlenmedi; HCI ilkelerine göre tasarlandı (bkz. 02 §5).",
    titleSignin: "Giriş (demo prototip) · OBS Öğrenci Merkezi", titleSigninError: "Giriş hatası (demo prototip) · OBS Öğrenci Merkezi",
    h1Signin: "Giriş",
    progLegend: "Hangi programdasınız?",
    progDegree: "Önlisans / Lisans / Lisansüstü programı", progDegreeHelp: "Öğrencilerin çoğu.",
    progForm: "Pedagojik formasyon", progFormHelp: "Öğretmenlik sertifika programı.",
    progRemember: "Bu seçim bu cihazda hatırlanır.",
    formationNote: "Demo: her iki program türü de aynı demo merkezini açar.",
    user: "Öğrenci numarası veya kullanıcı adı", pass: "Şifre",
    show: "Göster", hide: "Gizle", showAria: "Şifreyi göster", hideAria: "Şifreyi gizle",
    caps: "Caps Lock açık.",
    signin: "Giriş yap", forgot: "Şifremi unuttum", or: "veya", edevlet: "e-Devlet ile giriş",
    demoTitle: "Demo hesabı", demoUser: "Kullanıcı adı", demoPass: "Şifre", fillDemo: "Demo hesabını doldur",
    demoNoteForm: "Gerçek giriş formu OBS'de gözlenmedi; bu form bir tasarım önerisidir.",
    errSummary: n => `Giriş yapmadan önce ${n} şeyi düzeltin:`,
    errProg: "Program türünüzü seçin.", errUser: "Öğrenci numaranızı veya kullanıcı adınızı girin.", errPass: "Şifrenizi girin.",
    errWrong: "Öğrenci numarası veya şifre hatalı. Kontrol edip tekrar deneyin.",
    errWrongHelp: "Şifrenizi mi unuttunuz?", errWrongDemo: "Bu demoda yalnızca demo hesabı çalışır.",
    announcements: "Duyurular", ann1: "Öğrenciler için kariyer platformu: devamını okuyun",
    staff: "Akademisyen girişi", coord: "Program sorumlusu girişi",
    notInProto: "Bu prototipte yok (planlandı).",
    edevletDemo: "Gerçek sistemde bu düğme e-Devlet'i açar. Bu demoda lütfen demo hesabını kullanın.",
    demoCtl: "Demo kontrolleri (yalnızca prototip)", demoOther: "Simülasyon: başka bir bilgisayarda hâlâ oturumum açık",
    demoOtherOn: "Açık: giriş yapınca \"başka yerde oturum açık\" sayfası görünür.", demoOtherOff: "Kapalı",
    demoReset: "Tüm prototip verilerini sıfırla",
    signedInOk: "Giriş yapıldı. Merkez açılıyor…",
    titleS7: "Başka yerde oturum açık (demo) · OBS Öğrenci Merkezi",
    h1S7: "Başka bir yerde zaten oturum açıksınız",
    s7p: "Güvenliğiniz için OBS aynı anda tek oturuma izin verir; örneğin başka bir bilgisayar veya tarayıcıda.",
    s7why: "OBS'nin neden tek oturum kuralı kullandığı gözlenmedi.",
    cont: "Burada devam et", contHelp: "Diğer oturum kapatılır ve merkez açılır.",
    cancel: "Vazgeç", cancelHelp: "Diğer oturum açık kalır. Hiçbir şey değişmez.",
    notYou: "Diğer oturumu tanımıyor musunuz? Devam ettikten sonra şifrenizi değiştirin.",
    s7none: "Şu anda çözülecek bir durum yok.", toSignin: "Giriş ekranına git",
    titleS8: "Oturum süresi doldu (demo) · OBS Öğrenci Merkezi",
    h1S8: "Oturumunuz kapatıldı",
    s8p: "Hesabınızı korumak için 60 dakika işlem yapılmadığından oturumunuz kapatıldı.",
    s8saved: "Ders sepetiniz taslak olarak kaydedildi. Gönderilmemiş belge formu kaydedilmez.",
    s8note: "OBS'nin kendi zaman aşımı mesajı gözlenmedi; bu metin bir tasarım önerisidir.",
    again: "Tekrar giriş yap", returnTo: p => `Döneceğiniz sayfa: ${p}`,
    titleS9: "Çıkış yapıldı (demo) · OBS Öğrenci Merkezi",
    h1S9: "Çıkış yaptınız",
    s9tip: "Ortak bir bilgisayardaysanız tarayıcıyı da kapatın.",
    s9note: "OBS'nin kendi çıkış ekranı gözlenmedi; bu sayfa bir tasarım önerisidir.",
  },
};

let LANG = localStorage.getItem(LANG_KEY) || ((navigator.language || "en").toLowerCase().startsWith("tr") ? "tr" : "en");
const t = (k, ...a) => { const v = T[LANG][k]; return typeof v === "function" ? v(...a) : v; };
const unverifiedTag = () => `<span class="assume" title="${t("unverifiedTitle")}">${t("unverified")}</span>`;

// Shared page chrome: skip link, header with TR/EN toggle, demo notice, live region.
function preloginChrome(skipTarget) {
  document.body.insertAdjacentHTML("afterbegin", `
    <a class="skip" href="#${skipTarget}" data-t="skip"></a>
    <header class="pl-head"><div class="pl-inner">
      <span class="pl-logo"><span data-t="appName"></span> <small data-t="appSub"></small></span>
      <button type="button" class="btn secondary sm" id="langBtn" lang=""></button>
    </div></header>
    <div class="pl-demo" role="note" id="demoNotice"></div>
    <div id="toasts" role="status" aria-live="polite"></div>`);
  document.getElementById("langBtn").onclick = () => { LANG = LANG === "en" ? "tr" : "en"; localStorage.setItem(LANG_KEY, LANG); applyLang(); };
}

let onLangChange = () => {};
function applyLang() {
  document.documentElement.lang = LANG;
  document.querySelectorAll("[data-t]").forEach(el => { el.textContent = t(el.dataset.t); });
  document.querySelectorAll("[data-t-html]").forEach(el => { el.innerHTML = t(el.dataset.tHtml); });
  document.querySelectorAll("[data-unverified]").forEach(el => { el.innerHTML = unverifiedTag(); });
  document.getElementById("demoNotice").innerHTML = `<span aria-hidden="true">⚠️</span> <span>${t("demoBanner")}</span>`;
  const lb = document.getElementById("langBtn");
  lb.textContent = t("langBtn"); lb.setAttribute("aria-label", t("langAria")); lb.lang = LANG === "en" ? "tr" : "en";
  if (document.body.dataset.title) document.title = t(document.body.dataset.title);
  onLangChange();
}

function plToast(msg) {
  const box = document.getElementById("toasts"); while (box.children.length >= 2) box.firstChild.remove();
  const el = document.createElement("div"); el.className = "toast"; el.textContent = msg; box.appendChild(el);
  setTimeout(() => el.remove(), 5000);
}

// Step 16 fix: S0 and S7 restored from the back/forward cache must not show a stale page when already signed in.
window.addEventListener("pageshow", e => {
  if (e.persisted && document.body.hasAttribute("data-leave-if-signed-in") && getAuth().signedIn) location.replace(nextTarget());
});

// ---------- Prompt 17: 03 Forgot password · 04 Forgot password error · 05 Reset link sent (D-24B…D-26B) ----------
// Demo only: the reset form accepts ONLY the fake demo account below, stores nothing it was given, and sends nothing.
const DEMO_RESET_EMAIL = "demo.student@example.com";   // fake (example.com is a reserved demo domain)
const RESET_FLAG = "studentHubB_resetDemo";            // sessionStorage boolean: "a valid demo request was made"
const maskEmail = e => { const [u, d] = e.split("@"); return u[0] + "•••@" + d; };
Object.assign(T.en, {
  titleForgot: "Forgot password (demo prototype) · OBS Student Hub",
  titleForgotError: "Forgot password error (demo prototype) · OBS Student Hub",
  titleResetSent: "Reset link sent (demo prototype) · OBS Student Hub",
  h1Forgot: "Forgot password",
  forgotIntro: "Enter your student number and the e-mail address registered in OBS. If they match, we send a link to set a new password.",
  forgotNoteFlow: "OBS's real reset flow was not observed; these fields and steps are a design proposal.",
  regEmail: "Registered e-mail address",
  regEmailHint: "The address OBS has on file for you, not necessarily your university address.",
  sendLink: "Send reset link",
  backToLogin: "Back to Login",
  demoResetTitle: "Demo account for this form",
  demoResetEmail: "Registered e-mail",
  fillDemoReset: "Fill in demo details",
  errSummaryReset: n => `Please fix ${n} thing${n > 1 ? "s" : ""} before sending:`,
  errEmail: "Enter your registered e-mail address.",
  errEmailFormat: "Enter an e-mail address in the format name@example.com.",
  errNoMatch: "We couldn't verify these details. Check your student number and registered e-mail, then try again.",
  errNoMatchWhy: "For your security we don't say which detail is wrong or whether an account exists.",
  recoveryTitle: "Other ways to get back in",
  recEdevlet: "Log in with e-Devlet instead (no password needed)",
  recHelp: "Ask Student Affairs or IT help to update your registered e-mail",
  recDemo: "In this demo only the demo details work.",
  h1Sent: "Reset link sent",
  sentTo: m => `If the details match an account, a link to set a new password goes to ${m}.`,
  sentDemo: "Demo prototype: no e-mail was actually sent, and nothing you typed was stored.",
  sentNext: "Next steps",
  sentStep1: "Open the e-mail and follow the link to choose a new password.",
  sentStep2: "Can't find it? Check your spam or junk folder.",
  sentStep3: "The link only works for a limited time.",
  sentNoteFlow: "OBS's real e-mail, link lifetime and resend rules were not observed.",
  resend: "Send the link again",
  resendWait: s => `You can send it again in ${s} s`,
  resendDone: "Demo: nothing was sent. In the real system a new link would replace the old one.",
  sentNone: "There is no reset request in this session.",
  startReset: "Start a password reset",
});
Object.assign(T.tr, {
  titleForgot: "Şifremi unuttum (demo prototip) · OBS Öğrenci Merkezi",
  titleForgotError: "Şifremi unuttum hatası (demo prototip) · OBS Öğrenci Merkezi",
  titleResetSent: "Sıfırlama bağlantısı gönderildi (demo prototip) · OBS Öğrenci Merkezi",
  h1Forgot: "Şifremi unuttum",
  forgotIntro: "Öğrenci numaranızı ve OBS'de kayıtlı e-posta adresinizi girin. Bilgiler eşleşirse yeni şifre belirlemeniz için bir bağlantı göndeririz.",
  forgotNoteFlow: "OBS'nin gerçek şifre sıfırlama akışı gözlenmedi; bu alanlar ve adımlar bir tasarım önerisidir.",
  regEmail: "Kayıtlı e-posta adresi",
  regEmailHint: "OBS'de sizin için kayıtlı adres; üniversite adresiniz olmayabilir.",
  sendLink: "Sıfırlama bağlantısı gönder",
  backToLogin: "Giriş ekranına dön",
  demoResetTitle: "Bu form için demo hesabı",
  demoResetEmail: "Kayıtlı e-posta",
  fillDemoReset: "Demo bilgilerini doldur",
  errSummaryReset: n => `Göndermeden önce ${n} şeyi düzeltin:`,
  errEmail: "Kayıtlı e-posta adresinizi girin.",
  errEmailFormat: "E-posta adresini ad@ornek.com biçiminde girin.",
  errNoMatch: "Bu bilgileri doğrulayamadık. Öğrenci numaranızı ve kayıtlı e-postanızı kontrol edip tekrar deneyin.",
  errNoMatchWhy: "Güvenliğiniz için hangi bilginin yanlış olduğunu veya bir hesabın var olup olmadığını söylemiyoruz.",
  recoveryTitle: "Girişin diğer yolları",
  recEdevlet: "Bunun yerine e-Devlet ile giriş yapın (şifre gerekmez)",
  recHelp: "Kayıtlı e-postanızı güncellemek için Öğrenci İşleri veya BT destek birimine başvurun",
  recDemo: "Bu demoda yalnızca demo bilgileri çalışır.",
  h1Sent: "Sıfırlama bağlantısı gönderildi",
  sentTo: m => `Bilgiler bir hesapla eşleşirse yeni şifre bağlantısı ${m} adresine gider.`,
  sentDemo: "Demo prototip: gerçekte hiçbir e-posta gönderilmedi ve yazdıklarınız kaydedilmedi.",
  sentNext: "Sonraki adımlar",
  sentStep1: "E-postayı açın ve yeni şifre belirlemek için bağlantıyı izleyin.",
  sentStep2: "Bulamıyor musunuz? İstenmeyen (spam) klasörünüze bakın.",
  sentStep3: "Bağlantı yalnızca sınırlı bir süre geçerlidir.",
  sentNoteFlow: "OBS'nin gerçek e-postası, bağlantı süresi ve yeniden gönderme kuralları gözlenmedi.",
  resend: "Bağlantıyı tekrar gönder",
  resendWait: s => `${s} sn sonra tekrar gönderebilirsiniz`,
  resendDone: "Demo: hiçbir şey gönderilmedi. Gerçek sistemde yeni bağlantı eskisinin yerini alırdı.",
  sentNone: "Bu oturumda bir şifre sıfırlama isteği yok.",
  startReset: "Şifre sıfırlamayı başlat",
});
