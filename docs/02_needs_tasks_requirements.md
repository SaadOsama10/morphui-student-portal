# 02: User needs, priority tasks, requirements

_Derived by the LLM from the as-is analysis (01) alone. No surveys, interviews or personas were given. Every need below is an **inference**, and the "Evidence" column says what it rests on. Needs marked ⚠ rely on screens I could not open._

## 1. User groups (inferred)

| Group | Why they matter | Inferred traits |
|---|---|---|
| Undergraduate student, Turkish | Majority user | Mobile-first, checks OBS in short bursts (between classes), comfortable with Turkish jargon |
| International student | The portal has an admission-type field that includes international routes, and English-taught programmes exist (general observation, no individual data used) | Uses the English toggle or a translator, finds jargon like "AGNO", "İlişik Kesme" or "Bütünleme" opaque |
| Student at a critical moment | Registration week, exam week, graduation | High stress, time pressure, low tolerance for dead ends (P-01, P-15) |
| Student with accessibility needs | Accessibility overlay present, unlabeled links (P-12) | Screen reader or keyboard use, low vision, colour-blindness |

## 2. User needs (U-xxB)

| ID | Need ("As a student I need to…") | Evidence |
|---|---|---|
| U-01B | …see **what is happening today and this week** (classes, exams, deadlines) without opening several modules | P-06, P-10; dashboard shows only static data |
| U-02B | …have the system **already be in the current term** and never show me an empty term by default | P-01, P-02, P-03 |
| U-03B | …**know when something changes** (a new grade, an exam room change, an approval) | No change indicators observed; bell counter only |
| U-04B | …check my **grades and averages** and understand what each code means | P-08, P-09, P-13 |
| U-05B | …know **how close I am to the attendance limit** before it is too late | P-19: the table shows only raw hours; limits are hidden in a modal (✔ observed in session 2) |
| U-06B | …**register and add/drop courses** without hidden conflicts, and know whether my registration is complete and approved | Dashboard card; Registration page shows "Öğrenci Kesinleştirme" + "Danışman Onay" (✔ observed, closed window only) |
| U-07B | …**request an official document** and track it until I have it | Belge Talebi form observed (session 2); tracking after submit ⚠ not observed (P-28) |
| U-08B | …**find any service by what I want**, not by the admin category | P-05, P-07, P-18 |
| U-09B | …use the portal **like a normal website**: Back button, several tabs, links, bookmarks | P-11, P-14 |
| U-10B | …**recover from errors calmly**, with clear next steps and without losing work | P-04, P-15, P-17 |
| U-11B | …use it on **my phone** and with **assistive technology** | P-12; small low-contrast text |
| U-12B | …understand the **language** (plain Turkish, plain English, jargon explained) | P-13 |
| U-13B | …see **separate theory and practice (lab) attendance limits** and know when attendance **hasn't been entered yet**, so a blank doesn't look like a problem or a pass | P-19, P-20, P-21 *(added after session 2)* |
| U-14B | …know **my own ECTS cap and why it applies to me** (it depends on GPA and class year) before choosing courses | P-24; footer rule on the Registration page *(added after session 2)* |
| U-15B | …see the **facts I need to choose a course** (section, compulsory/elective, quota, language, teaching mode, day/time) without opening a popup per row | P-23, P-25 *(added after session 2)* |
| U-16B | …pick **the right document without decoding inconsistent names**, seeing only the documents that apply to me | P-26, P-27 *(added after session 2)* |
| U-17B | …reach the page I opened **without dismissing an announcement first** | P-08, P-29 *(added after session 2)* |
| U-18B | …see **preconditions for registration** (e.g. financial eligibility, window dates) before I start | "Mali Uygunluk Durumu" shown on the Registration page *(added after session 2)* |
| U-19B | …**start signing in from one clear entry point**, picking my programme type (degree vs pedagogical formation) by its meaning, not by guessing between two identical "Öğrenci Girişi" buttons | P-16, P-31 *(pre-login scope, Prompt 8)* |
| U-20B | …**understand and fix a failed sign-in** (empty field, typo, wrong password) without retyping everything | Design need; OBS's own login errors not observed ⚠ |
| U-21B | …**get out of an "already signed in" lockout** in a few clicks, without restarting my browser or losing my place | P-14, P-15, P-30 *(pre-login scope)* |
| U-22B | …know **why I was signed out** after a timeout and **return to the page I was on**, with drafts kept | P-17; timeout message itself not observed ⚠ *(pre-login scope)* |
| U-23B | …**sign out deliberately**, be warned if that loses unsaved work, and be sure I'm signed out (lab and shared computers) | Logout control not recorded in 01 ⚠ *(pre-login scope)* |
| U-24B | …sign in with a **password manager, keyboard or screen reader, in Turkish or English**, with **no puzzle or memory test** | P-12, P-31; WCAG 2.2 SC 3.3.8 *(pre-login scope)* |
| U-25B | …**get back into my account when I forget my password** in a few steps, without the system revealing whether an account exists, and know exactly what happens next and how to get back to Login | P-31 (no visible recovery on the observed login warning page); OBS's own reset flow **not observed** ⚠ *(Prompt 17)* |
| U-26B | …**find an answer or the right contact** for a common problem without knowing which module holds it | P-05, P-13; OBS menu label "Kullanım Kılavuzu" (user guide) observed, content not *(Prompt 18)* |
| U-27B | …**see all my completed courses and grades in one view** and get an official copy when an institution asks for one | OBS menu label "Transkript"; e-signed TR/EN delivery observed in Belge Talebi (01 §2b) *(Prompt 18)* |
| U-28B | …**read announcements when I choose**, instead of pop-ups that block the page I opened, and see which ones are new | P-08, P-29 *(Prompt 18)* |
| U-29B | …see **my profile, language and session state** in one place and **log out** from there | P-17 (small session timer); OBS labels "Özlük Bilgileri", "Kullanıcı İşlemleri" *(Prompt 18)* |

## 3. Priority tasks (T-xxB)

I picked these by **frequency × consequence of failure** (my own estimate, not measured):

| ID | Task | Frequency | Cost of failure | Needs |
|---|---|---|---|---|
| **T-01B** | **Check today's/this week's classes and the next exam (time and room)** | Daily | Medium (miss class or exam) | U-01, U-02, U-03, U-09 |
| **T-02B** | **Check newly released grades and current averages** | Weekly, spiking at exam results | Low to medium (stress, wrong decisions) | U-03, U-04, U-12 |
| **T-03B** | **Check attendance risk per course** (theory and practice separately) | Weekly | **High** (exceeding the limit has serious consequences; the exact consequence, e.g. grade "DZ" or losing exam eligibility, is ⚠ unverified) | U-05, U-03, U-13 |
| **T-04B** | **Register for / add-drop courses, finalise (*kesinleştir*) and confirm advisor approval** | 2–3 times per term, very high stakes | **Very high** (missing courses, delayed graduation) | U-06, U-10, U-02, U-14, U-15, U-18 |
| **T-05B** | **Request an official e-signed document (student certificate or transcript, TR/EN) and track it** | A few times per year | Medium (visa, residence permit, jobs; especially for international students) | U-07, U-10, U-12, U-16 |
| **T-06B** | **Sign in, including recovering from a failed sign-in or an "already signed in" lockout** *(pre-login scope, Prompt 8)* | Every visit | **High** (a lockout blocks every other task; P-15/P-30 tell users to restart all browsers) | U-19, U-20, U-21, U-24 |
| **T-07B** | **Sign out (or get signed out by timeout) safely and resume later** *(pre-login scope)* | Every visit / shared computers | Medium (privacy on shared PCs; lost drafts) | U-22, U-23 |
| **T-08B** | **Request a password reset (03 → 04 on errors → 05) and return to Login** *(Prompt 17)* | Occasional, often under time pressure | High (locked out of every other task) | U-25, U-20, U-24 |
| **T-09B** | **View my transcript and request an official copy** *(Prompt 18)* | A few times per year | Medium (deadlines for applications, visas) | U-27, U-07 |
| **T-10B** | **Read new announcements and mark them read** *(Prompt 18)* | Weekly | Low to medium (missed notices) | U-28, U-03 |
| **T-11B** | **Find help or a contact for a problem** *(Prompt 18)* | Occasional | Medium (stuck = task abandoned) | U-26, U-12 |
| **T-12B** | **Check my account and session, change language, log out** *(Prompt 18)* | Occasional | Low (privacy on shared PCs) | U-29, U-23 |

Global supporting task (not a priority task, but used by all): **find a service by search** (U-08).

_No new priority task was added after session 2 (the new needs refined T-03B…T-05B). T-06B and T-07B were added later for the pre-login scope (Prompt 8)._

## 4. Requirements (R-xxB)

Priorities: **M** = must, **S** = should, **C** = could.

### Functional
| ID | Requirement | Pri | From |
|---|---|---|---|
| R-01B | The home screen shows a **"Today"** summary: today's classes in time order (with room), the next exam with a countdown, and open deadlines. | M | U-01, T-01 |
| R-02B | Every term-dependent page **defaults to the current term**. The term selector lists terms **newest first** and marks "Current". | M | U-02 |
| R-03B | A **"What's new"** feed or badges show changes since the last visit (new grade, room change, approval) and link straight to the item. | M | U-03, T-02 |
| R-04B | The grades page shows each course's assessment components, weight, status (*not graded yet / released*), letter grade and term/cumulative GPA, with **inline explanations of codes**. | M | U-04, T-02 |
| R-05B | *(revised after session 2)* Attendance is shown per course **and per component (theory, practice)** as **used / allowed hours**. Allowed hours come from OBS's own per-course figures, not from a fixed rule in the UI. The course status is the worst component. Risk levels use text + icon + colour; the cut-offs (warning ≥ 70%, critical ≥ 90% of allowed hours) are a **design choice**, not an OBS rule. | M | U-05, U-13, T-03 |
| R-06B | *(revised after session 2)* Registration uses a **course basket** with **live validation before finalising**: the student's **own ECTS cap as provided by OBS** (never a hard-coded number), quota full, and time conflicts and prerequisites (⚠ unverified whether OBS checks these). | M | U-06, U-14, T-04 |
| R-07B | *(revised after session 2)* Finalising shows a **review step**, then a **confirmation** with a status timeline that uses OBS's two observed steps: **Student finalised (*Öğrenci Kesinleştirme*) → Advisor approved (*Danışman Onay*)**, plus the deadline. **Withdraw/edit before advisor approval** is kept as a design proposal (⚠ unverified that OBS allows it). | M | U-06, U-10, T-04 |
| R-08B | *(revised after session 2)* Document request is a short form: **document** (student certificate / transcript), **language** (TR/EN), **requesting institution** (≤ 70 characters) and **reason** (≤ 100 characters), with inline validation. **Delivery is e-signed only** (the only option OBS offers), so it is shown as information, not a choice. After submit: a tracking view and, while pending, **Cancel**. Both are ⚠ unverified, since after-submit behaviour wasn't observed. | M | U-07, U-16, T-05 |
| R-09B | A **global search / command palette** (button and `Ctrl/⌘ K`) matches service names, **synonyms and English words** (e.g. "grades" → Grade list, Transcript, GPA). | M | U-08 |
| R-10B | An **"All services A–Z"** page keeps every existing OBS function reachable (long tail). | S | U-08 |
| R-11B | Each screen has its own **URL**. Back/forward and **multiple tabs** work. | M | U-09 (technical, for the real build) |

### Feedback, errors, recovery
| ID | Requirement | Pri | From |
|---|---|---|---|
| R-12B | **Empty states** explain *why* data is missing and *what to do* (e.g. "Spring timetable is published after registration closes, [view current term]"). There are no blocking modals for information. | M | U-10, P-04 |
| R-13B | Error messages are **plain-language, non-blaming, specific and actionable**, placed next to the cause, and never tell the user to restart the browser. | M | U-10, U-12 |
| R-14B | A **session-expiry warning** appears 2 minutes before timeout with a one-click "Stay signed in"; unsaved work (basket, form) is kept. | M | U-10, P-17 |
| R-15B | Every action that changes data gives **immediate feedback** (a toast with an `aria-live` announcement) and, where possible, **Undo**. | M | U-10 |
| R-16B | Irreversible or high-stakes actions (submit registration, submit document request) require an explicit **review/confirm** that names the consequences. | M | U-06, U-07 |

### Non-functional
| ID | Requirement | Pri | From |
|---|---|---|---|
| R-17B | Meets **WCAG 2.2 AA**: all controls have accessible names, contrast ≥ 4.5:1, a visible focus ring, full keyboard operation, a skip link, and status is never shown by colour alone. | M | U-11, P-12 |
| R-18B | **Responsive**, mobile first: a bottom tab bar under 768 px, top navigation on desktop. | M | U-11 |
| R-19B | **Plain language** with jargon glossed on first use (e.g. "GPA (AGNO)", "Make-up exam (Bütünleme)"). TR/EN switch. | S | U-12 |
| R-20B | Navigation is **consistent**: the same 5 primary sections on every page, the same name for the same thing everywhere (no "Ders Kayıt" vs. "Ders Kayıt Süreçleri"). | M | U-08, P-07 |
| R-21B | Common tasks take **≤ 2 taps from Home** (T-01 to T-03 in 0–1 taps). | S | U-01, U-08 |

### Added after session 2 (R-22B onwards)
| ID | Requirement | Pri | From |
|---|---|---|---|
| R-22B | An attendance record that hasn't been entered is shown as its own neutral state ("No attendance entered yet"), never as 0 or as an error. | M | U-13, P-21 |
| R-23B | The ECTS cap is shown **with the reason OBS gives** (GPA, class year), next to the basket total. The UI **never contains a cap number of its own**. Whether OBS also enforces a separate *Kredi* cap is ⚠ unverified, so show both totals if both exist. | M | U-14, P-24 |
| R-24B | Each course row shows section, **compulsory/elective as text** (not only red/green), ECTS, quota (taken/total or seats left), language, teaching mode and day/time, with no per-row popup needed. | M | U-15, P-23, P-25 |
| R-25B | Document types use one naming scheme (*document* × *language*). **Only types that apply to the student's level are listed** (e.g. graduate "(Ens)" and preparatory-school transcripts are hidden for undergraduates). | M | U-16, P-26 |
| R-26B | Free-text fields show their **character limit** and whether they are **required**. Labels are distinct (no "Türü" vs "Tipi"). Single-option fields are shown as fixed text, not dropdowns. | M | U-16, P-27 |
| R-27B | **No information modals on page entry.** Announcements become an inline, dismissible notice or a *What's new* item. Blocking dialogs are only for confirming the user's own actions. | M | U-17, P-08, P-29 |
| R-28B | The Registration page shows preconditions first: **window dates** and **financial eligibility (*Mali Uygunluk*)**. Whether ineligibility blocks registration is ⚠ unverified. | S | U-18 |
| R-29B | OBS's own process terms are kept and glossed: "Finalise (*Kesinleştir*)", "Advisor approval (*Danışman Onayı*)", so students can match the new UI to official instructions. | S | U-12, U-06 |

### Added for the pre-login scope (R-30B onwards, Prompt 8)
_The normal login form, its validation errors and the session-timeout message were **not observed** in OBS. Requirements R-31B, R-32B and R-34B are therefore derived from HCI principles and WCAG, not from OBS behaviour (see A-35B…A-41B)._

| ID | Requirement | Pri | From |
|---|---|---|---|
| R-30B | **Landing/sign-in page**: a descriptive title (e.g. "Sign in · Student Information System (OBS) · FSMVÜ"); **one** student sign-in entry where the programme type is chosen by labelled options ("Associate / Bachelor's / Graduate" vs "Pedagogical formation"), each with one-line help, and the choice is remembered; announcements as **real text** (an image needs alt text that carries its message); **every link and button has an accessible name**. | M | U-19, U-24, P-16, P-31 |
| R-31B | **Login form** ⚠ unverified that a username/password form exists besides e-Devlet: visible `<label>`s (never placeholder-only); `autocomplete="username"` / `"current-password"`; **paste allowed**; **show/hide password** toggle (a button with `aria-pressed` and a text label); Caps Lock hint; submit always enabled; visible focus ring; **no CAPTCHA or other cognitive test** (WCAG 2.2 SC 3.3.8). | M | U-20, U-24 |
| R-32B | **Login errors** ⚠ unverified: empty fields → inline error per field (`aria-describedby`) plus an error summary that takes focus; wrong credentials → one plain, non-blaming message that **does not reveal which field was wrong**, keeps the typed username, clears only the password, and links to "Forgot password?". Remaining attempts/lockout are shown only if the policy exists (⚠ unverified). | M | U-20, U-24 |
| R-33B | **Single-session conflict**: (a) navigating inside the same browser (tabs, Back, landing page → sign in) **must never** trigger the lockout (P-30); (b) if a session really is active elsewhere, show a calm page that explains it and offers **"Continue here (sign out the other session)"** and **"Cancel"**, with no all-caps, no "(!)" and **never "restart your browser"**. Whether OBS must keep a one-session policy is ⚠ unverified (could be a security rule). | M | U-21, P-14, P-15, P-30 |
| R-34B | **Session expired page** ⚠ unverified (OBS's message not observed): says the session ended **because of inactivity, to protect the account**; says drafts are saved; **"Sign in again" returns to the same page** (keeps the deep link). Builds on R-14B (2-minute warning). | M | U-22 |
| R-35B | **Sign out**: always reachable from the profile menu on every page; if there is unsaved or unfinalised work (e.g. basket), a **confirmation dialog** names it and offers "Sign out anyway" / "Stay"; after sign-out a **"You're signed out"** page confirms it, suggests closing the browser on shared computers, and offers "Sign in again". Back must not show cached personal pages. Where OBS places logout is ⚠ not recorded in 01. | M | U-23 |
| R-36B | **TR/EN toggle on every pre-login screen**, as a real link or button with an accessible name, remembered across visits; the page's `lang` attribute changes with it. | M | U-24, U-12 |
| R-37B | **e-Devlet sign-in** (observed in OBS as "E-Devlet İle Giriş") is offered as a clearly labelled alternative on the same page, not hidden. | S | U-19 |
| R-38B | Pre-login messages follow the error style of D-14B: what happened, why, what to do, in TR and EN. | M | U-20, U-21, U-22 |

### Added for the password reset (R-39B onwards, Prompt 17)
_OBS's real reset flow was **not observed**. These requirements come from HCI principles and security practice (A-43B…A-49B)._

| ID | Requirement | Pri | From |
|---|---|---|---|
| R-39B | **03 Forgot password**, reached from Login's "Forgot password?" link (and from the wrong-credentials message): visible labels for *Student number or username* and *Registered e-mail address* (with a hint), submit always enabled, a **"Back to Login"** link at the top and next to the button, the TR/EN toggle and visible focus. | M | U-25, U-24 |
| R-40B | **04 Forgot password error** (state of 03): empty or badly formatted fields → inline error per field (`aria-invalid`, `aria-describedby`) plus a summary that receives focus; details that don't match → **one generic message that does not say which detail is wrong or whether an account exists**, with recovery paths (log in with e-Devlet, ask Student Affairs/IT help, back to Login). The username is kept; the e-mail is cleared. | M | U-25, U-20 |
| R-41B | **05 Reset link sent**: confirms where the link went using a **masked** address, wording that doesn't confirm the account exists, numbered next steps (open the e-mail, check spam, the link is time-limited), **resend with a cooldown** and feedback, and a **Back to Login** that keeps the page the student came from. A direct visit shows a neutral "no request" state with ways forward. | M | U-25 |
| R-42B | **Demo safety for the reset flow:** only the fake demo pair (`demo.student` / `demo.student@example.com`) is accepted; nothing is sent (CSP `form-action 'none'; connect-src 'none'`, no network code); the typed e-mail is cleared after every check; only a yes/no flag is kept for the browser tab's session; a demo notice on every screen, and 05 says plainly that **no e-mail is sent in this demo**. | M | U-25 |

### Added for Help, Transcript, Announcements and Account (R-43B onwards, Prompt 18)
| ID | Requirement | Pri | From |
|---|---|---|---|
| R-43B | **12 Help**: searchable topics (TR/EN, diacritic-insensitive), each with a short answer and a link to the screen that solves it; answers state only behaviour observed in OBS or built in the prototype (anything else tagged); contact paths (advisor, Student Affairs, IT help, user guide) with unverified details tagged; a TR/EN switch shared with the Login screens; no-results state. | M | U-26, U-12 |
| R-44B | **14 Transcript**: completed terms with code, course, ECTS and letter grade; term and cumulative GPA shown as **data** (fictional), no invented pass/fail or graduation rules; marked as an *unofficial view* with Print; **"Request an official transcript"** opens Document request with Transcript selected (e-signed TR/EN only, as observed). | M | U-27, U-07 |
| R-45B | **15 Announcements**: one list, newest first, each with date, category, title, body and a link to the related screen; **unread state shown by text + dot + border** (not colour alone); mark read/unread with Undo; "Mark all as read"; an Unread filter with an empty state; the unread count is shown on the 🔔 bell and the Dashboard card. **No announcement opens as a pop-up on page entry.** | M | U-28, P-29 |
| R-46B | **16 Account**: read-only profile with fictional data (masked e-mail, financial eligibility, advisor); a language setting for the Login and Help screens; session state with live time left, *Extend session* and the one-session rule; **Log out**; password change marked as planned. | M | U-29 |
| R-47B | All four screens are reachable from the **desktop nav**, the **footer on every hub page** (incl. phones), **search**, **All services A–Z** and related screens (Dashboard cards; Grades and Document request → Transcript; header 👤 → Account; bell → Announcements; Help ↔ Account). Each has *Back to Dashboard* and a way forward. | M | U-08, U-09 |

## 5. Assumption register (re-checked after session 2)

Every factual assumption in my earlier work (01–06 and the prototype), checked **only against what 01_OBS_analysis.md records**. No new browsing was done.
- **Confirmed** = observed on an OBS screen.
- **Contradicted** = OBS shows something different (fixed in docs and prototype).
- **Unverified** = not observed; kept only where needed and labelled.
- *Design choice* = not a claim about OBS at all.

| ID | Assumption (where it was used) | Status | Evidence in 01 | Action taken |
|---|---|---|---|---|
| A-01B | A single attendance limit of **30% of course hours** (prototype `allowedHours`, Attendance tab, 04 Scenario 1, 05) | ❌ **Contradicted** | §2b Attendance: theory **30%**, practice **20%**, counted separately, with allowed hours given per course | Fixed: separate theory/practice limits from per-course data (R-05B, R-22B) |
| A-02B | Exceeding the attendance limit → course failed with grade **DZ** and no final exam (glossary, Attendance tab) | ⚠ Unverified | Grade legend was hidden behind a modal; DZ not observed | Labelled "unverified" in prototype and docs |
| A-03B | Risk cut-offs 70% / 90% | *Design choice* | — | Labelled as a design choice in R-05B |
| A-04B | A fixed ECTS cap of **30** (prototype `ECTS_LIMIT`, error messages, 04 Scenario 3, wireframe, 05) | ❌ **Contradicted** | §2b Registration footer: cap depends on **GPA and class year** | Fixed: no cap value in any document; the prototype reads a per-student value labelled "demo value from OBS record" (R-23B) |
| A-05B | "Full-time students usually take at least 20 ECTS" (prototype review warning) | ⚠ Unverified (invented) | Not shown in OBS | **Removed** |
| A-06B | Registration steps: draft → submit → advisor review → approved | ✅ **Confirmed** (two steps) | "Öğrenci Kesinleştirme Durumu" + "Danışman Onay Durumu" | Kept; renamed to OBS terms (R-07B, R-29B) |
| A-07B | Student can **withdraw** a finalised registration before advisor approval | ⚠ Unverified | Only the closed state was observed | Kept as a design proposal, labelled |
| A-08B | Advisors respond "**usually within 2 working days**" | ⚠ Unverified (invented) | Not shown | **Removed** from UI and docs |
| A-09B | OBS checks **time conflicts** and **prerequisites** | ⚠ Unverified | Registration with an open window not observed | Kept as design proposal (Version B validates them), labelled |
| A-10B | Courses have a **quota** | ✅ Confirmed | "Dersin Kontenjan Durumu" (taken/total) | Kept |
| A-11B | Courses have **sections** | ✅ Confirmed | "Şb." column | Kept |
| A-12B | Course **compulsory/elective**, **language**, **teaching mode** exist | ✅ Confirmed (new) | Z/S, Alış, Ders Dili, Öğretim Şekli | Added to course rows (R-24B) |
| A-13B | Registration has **financial eligibility** status | ✅ Confirmed (new) | "Mali Uygunluk Durumu" | Shown in banner (R-28B); blocking effect unverified |
| A-14B | Registration and add/drop **window dates** used in the prototype (closes Fri 4 Dec 2026; add/drop 22 Feb 2027; Spring timetable ~20 Feb 2027) | ⚠ Unverified, **fictional demo dates** | OBS showed only that Fall registration closed 18.09.2026 | Labelled "demo date" in the prototype |
| A-15B | Documents available as **e-signed PDFs in TR and EN** | ✅ Confirmed | "Elektronik imzalı", "(İngilizce) Karekod" types, announcement modal | Kept |
| A-16B | **Printed pickup** at Student Affairs (2–3 working days, Mon–Fri 09:00–16:30, Main bldg.) | ❌ **Contradicted** | "Belge Tipi" offers only "Elektronik imzalı" | **Removed** delivery choice, pickup text and hours |
| A-17B | e-signed PDF "**usually within 1 working day**" | ⚠ Unverified (invented) | Not shown | **Removed** |
| A-18B | Document type "**Course contents (Ders İçerikleri)**" | ❌ **Contradicted** | Not in the 12 observed "Belge Türü" options | **Removed** |
| A-19B | A **purpose dropdown** printed on the certificate (Residence permit, KYK, Bank…) | ❌ **Contradicted** (form) / ⚠ unverified (printing) | OBS has free-text "Talep Eden Kurum Adı" (≤ 70) + "Talep Nedeni" (≤ 100) | Replaced by the two text fields with visible limits (R-08B, R-26B) |
| A-20B | Whether institution/reason are **required** | ⚠ Unverified | Required fields aren't marked in OBS (P-27) | Optional in the prototype, labelled |
| A-21B | Request status **Received → Preparing → Ready** and **Cancel while Received** | ⚠ Unverified | After-submit not observed (P-28) | Kept as design proposal, labelled |
| A-22B | Session length **60 minutes**, extendable | ✅ Confirmed | Countdown ~60:00, tooltip "uzatmak için tıklayın" | Kept |
| A-23B | Warning **2 minutes** before timeout | *Design choice* (OBS's own timeout message ⚠ not observed) | — | Kept, labelled as design |
| A-24B | Grade results "**usually within 2 weeks** of the exam" | ⚠ Unverified (invented) | Not shown | **Removed** |
| A-25B | Letter scale **AA–FF**; "DC/DD may count as conditional pass" | ⚠ Unverified | Grade legend not readable (modal) | Labelled; the conditional-pass sentence **removed** |
| A-26B | "**AGNO**" = cumulative GPA | ✅ Confirmed (term on dashboard) | Dashboard card "AGNO" | Kept |
| A-27B | Term of **14 weeks** ("Week 10 of 14") | ⚠ Unverified, partly contradicted | Attendance ⓘ example: "Toplam 12 Hafta" for one course | "of 14" and the week number **removed** from Home |
| A-28B | Exam **eligibility** status exists | ✅ Confirmed | "Sınava Girebilir?" chip | Kept |
| A-29B | Exam **weight** shown per exam | ✅ Confirmed | "E.Oran" column | Kept |
| A-30B | Room codes decoded to **building and floor** ("Engineering bldg., floor 3") | ⚠ Unverified | OBS shows codes only ("[T-H309] Amfi") | Labelled as planned (needs a room directory) |
| A-31B | Course hours in the prototype (40/42/56 h…) | Fictional data | Attendance ⓘ shows the real per-course pattern (weeks × weekly T and U hours) | Replaced with T/U hours over 12 weeks (fictional values, same structure as OBS) |
| A-32B | Undergraduates see a **document list filtered** to their level | *Design choice* | OBS lists all 12 types (P-26) | R-25B |
| A-33B | Multi-tab and Back button work | *Design requirement* (OBS contradicts it today: P-14, P-30) | — | Unchanged (R-11B) |
| A-34B | Rounding of allowed absence hours | ⚠ Unverified | In the one observed course, fractional limits (30% / 20% of the hours) were shown as whole hours, consistent with rounding to the nearest or rounding up; the course's figures are not recorded (privacy) | Prototype stores allowed hours as data instead of computing them |
| A-35B | A **username + password form** exists besides e-Devlet | ⚠ Unverified | Only the warning variant of `login.aspx` was seen; it showed "E-Devlet İle Giriş" and no password fields (01 §2b) | Login form designed from principles, labelled (R-31B) |
| A-36B | OBS shows **field validation and wrong-credential errors** in some form | ⚠ Unverified | Not observed | Designed from principles (R-32B) |
| A-37B | A **lockout/attempt limit** exists after failed sign-ins | ⚠ Unverified | Not observed | Shown only "if the policy exists" (R-32B) |
| A-38B | The **one-session-per-user rule** is a deliberate security policy (not a bug) | ⚠ Unverified | OBS enforces it (P-14, P-15, P-30) but gives no reason | Design keeps the rule possible but adds recovery (R-33B) |
| A-39B | OBS shows a **session-timeout / expired message** | ⚠ Unverified | Only the countdown + "uzatmak için tıklayın" were seen | Designed from principles (R-34B) |
| A-40B | **e-Devlet** sign-in exists | ✅ Confirmed | "E-Devlet İle Giriş" on `login.aspx` | Kept (R-37B) |
| A-41B | Location and behaviour of OBS's **logout** control | ⚠ Unverified | Not recorded in 01 | Designed from principles (R-35B) |
| A-42B | The **two "Öğrenci Girişi" buttons** serve degree vs pedagogical-formation students | ✅ Confirmed (groups "Önlisans / Lisans / Lisansüstü" and "Formasyon"; targets `/oibs/` vs `/foroibs/`) | 01 §2b Landing | One entry with a labelled choice (R-30B) |
| A-43B | OBS offers a **self-service password reset** at all | ⚠ Unverified | Not observed; only the e-Devlet option was seen on the login page (01 §2b) | 03–05 designed from principles, labelled (R-39B) |
| A-44B | The reset asks for **student number + registered e-mail** | ⚠ Unverified | Not observed | Design choice to allow a non-revealing "doesn't match" error (R-40B) |
| A-45B | The reset is delivered as an **e-mail link** (not SMS, not e-Devlet) | ⚠ Unverified | Not observed | Labelled on 05 (R-41B) |
| A-46B | The link is **time-limited** (lifetime unknown, no number stated) | ⚠ Unverified | Not observed | Labelled on 05 |
| A-47B | A **30-second resend cooldown** | *Design choice* | — | Prevents repeated requests; feedback shown |
| A-48B | **Generic "doesn't match" message** for unknown accounts | *Design choice* (security practice: no account enumeration) | — | R-40B |
| A-49B | An **attempt limit** for reset requests | ⚠ Unverified | Not observed | Not implemented (like A-37B) |
| A-50B | Layout and content of OBS's own **transcript screen** | ⚠ Unverified | Only the menu labels "Transkript" / "Transkript Senaryosu" observed | 14 designed from principles; values fictional; no rules invented (R-44B) |
| A-51B | How OBS **stores or archives announcements** (read state, history) | ⚠ Unverified | Only labels "Duyuru/Mesaj Arşivi", "Genel Duyurular" and the bell counter observed | 15 designed from principles (R-45B) |
| A-52B | Announcement **types** used in the list (registration closed, e-signed documents, survey data notice) | ✅ Confirmed (as pop-up types) | Pop-ups observed on Ders Kayıt, Belge Talebi and Not Listesi (01 §2b, P-08, P-29) | Texts and dates are fictional; types marked "shown as a pop-up in OBS" |
| A-53B | **Contact channels** (Student Affairs, IT help) and their details | ⚠ Unverified | Not observed | Listed without details, tagged (R-43B) |
| A-54B | Students can **edit personal details** in OBS | ⚠ Unverified | Only labels "Özlük Bilgileri", "Genel Bilgiler", "Kullanıcı İşlemleri" observed | Profile is read-only, editing tagged as planned (R-46B) |
| A-55B | **Password change while logged in** | ⚠ Unverified | Not observed | Marked planned; Forgot password (03) is the built route (R-46B) |
| A-56B | OBS has a **user guide** ("Kullanım Kılavuzu") | ✅ Confirmed (label) / content ⚠ unverified | Menu label observed (01 §2) | Listed as a contact path in Help without content |

