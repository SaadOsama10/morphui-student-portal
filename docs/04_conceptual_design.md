# 04: Conceptual design: "Student Hub" (Version B)

> **Revised after session 2 (Prompt 6).** Claims contradicted by OBS were fixed. Claims OBS did not confirm are marked ⚠ *unverified*. Full list: assumption register in 02 §5 (A-01B…A-42B).
>
> **Screen names aligned with Version A (Prompt 14).** Screens keep their B IDs (S0…S9, D-xxB) but use Version A's names everywhere: **S0 = 01 Login** (its error state **S0-E = 02 Login error**), **S1 = 06 Dashboard**, **S2 = 07 Schedule · 08 Exam calendar · 10 Attendance** (three tabs of one page), **S3 = 09 Grades**, **S4 = 13 Course registration**, **S5 = 11 Document request**. **B-only screens** keep their own names: S6 All services A–Z, S7 Already signed in elsewhere, S8 Session expired, S9 Signed out. All 16 Version A screens are now designed and built: **03–05** (S10, S10-E, S11) in Prompt 17, **12 Help (S12), 14 Transcript (S13), 15 Announcements (S14), 16 Account (S15)** in Prompt 18. Full mapping: 05 → *Screen names*.
>
> **Pre-login scope added (Prompt 8):** D-17B…D-23B, IA branch "Before sign-in", flows T-06B/T-07B, Scenario 4, wireframes S0, S0-E, S7, S8, S9, and new rows in the states table. OBS's normal login form, its errors and its timeout message were **not observed**, so those designs are ⚠ *unverified* (A-35B…A-41B).

## 1. Design decisions (D-xxB)

| ID | Design decision | Satisfies |
|---|---|---|
| D-01B | **06 Dashboard** (home): a greeting with date and current term ("Fall 2026-27 (current term)"; the week number was removed because term length is ⚠ *unverified*, A-27B), then *Needs attention* (≤ 3 items sorted by deadline), *Today's classes* (timeline with a "now / next" marker), *Next exam* card with countdown, *What's new* list | R-01, R-03, R-21 |
| D-02B | **Primary navigation with Version A names** (renamed in Prompt 14): desktop nav *Dashboard · Schedule · Exam calendar · Attendance · Grades · Course registration · Document request*; phone tab bar *Dashboard · Schedule · Grades · Course registration · Document request*; the same footer (All services A–Z · Search · Dashboard · Log out) on every page. A **"More / All services A–Z"** link | R-10, R-18, R-20 |
| D-03B | **Global search / command palette** (header button and `Ctrl/⌘ K`) matching labels, synonyms, English and old OBS names, with keyboard navigation | R-09 |
| D-04B | **Term selector** pattern: defaults to the current term, newest first, "Current" tag, future terms labelled "not published yet" | R-02 |
| D-05B | **Empty-state** pattern: an icon, a reason, an expected date, and one primary action. No modal | R-12 |
| D-06B | **07 Schedule / 08 Exam calendar / 10 Attendance**: one page with three tabs, each tab its own named screen (heading, title and nav item change with the tab). The exam calendar is split into *Upcoming* and *Past*, with a countdown, a room code (building/floor names are planned, ⚠ *unverified* A-30B), an "eligible" chip (kept from OBS), and an "Add to calendar (.ics)" action | R-01, R-02 |
| D-07B | **Grades page**: one card per course with components (weight, score, status *Released* / *Not graded yet*), a letter grade, and "New" badges for changes since the last visit. A GPA summary. **Inline glossary** (ⓘ) for codes such as DZ, FF and "AGNO" | R-03, R-04, R-19 |
| D-08B | *(revised)* **Attendance meters** per course **and per component**: theory (max 30%) and practice/lab (max 20%), as OBS defines them. Each has used/allowed hours (allowed hours taken from OBS), a bar, a risk label using **text + icon + colour** (OK ✓ / Warning ⚠ / Critical ⛔ / Exceeded ✕), and a "how many more hours" sentence. The course status is the worst component. "Not entered yet" is its own neutral state. The consequence of exceeding (DZ / exam eligibility) is ⚠ *unverified* | R-05, R-17, R-22 |
| D-09B | **13 Course registration** basket: a searchable course list with Add buttons, and a basket showing ECTS used against the **student's own cap as given by OBS** (with its reason: GPA and class year; no fixed number). Course rows show section, compulsory/elective, language, teaching mode and quota. **Live validation** blocks a full quota or going over the cap, plus conflicts and prerequisite gaps (whether OBS checks these is ⚠ *unverified*), and explains each one next to the course | R-06, R-13, R-23, R-24, R-28 |
| D-10B | **Review → Confirm → Status timeline** for registration using OBS's two observed steps: **Finalised (*Kesinleştirme*) → Advisor approval (*Danışman onayı*)**, with a deadline banner. **Withdraw** before approval is a design proposal (⚠ *unverified*) | R-07, R-16, R-29 |
| D-11B | **Document request**: *(revised)* a form with radio cards (student certificate / transcript, only types for the student's level), language (TR/EN), **requesting institution (≤ 70 chars)** and **reason (≤ 100 chars)** (required or not: ⚠ *unverified*), inline validation and a review dialog. **Delivery is fixed: e-signed PDF** (the only OBS option), shown as information. Tracking timeline and *Cancel request* while pending are design proposals (⚠ *unverified*) | R-08, R-16, R-25, R-26 |
| D-12B | **Feedback system**: toasts (`role=status`, `aria-live=polite`) with **Undo** for 6 s after add/remove/cancel; inline field errors with `aria-describedby` | R-15, R-13 |
| D-13B | **Session guard**: a warning dialog at 2:00 remaining with "Stay logged in", and a *draft autosave* of the basket and forms | R-14 |
| D-14B | **Error message style**: what happened, why, what to do, plain language, no blame, no all-caps, never "restart your browser" | R-13, R-19 |
| D-15B | **Accessibility baseline**: semantic landmarks, a skip link, a visible focus ring, labels on all icon buttons, contrast ≥ 4.5:1, status never by colour alone, reduced motion respected | R-17 |
| D-16B | **Deep-linkable screens**: every screen is its own URL (separate HTML files in the prototype), so Back, tabs and bookmarks work | R-11 |
| D-17B | **01 Login (S0)**, one page replacing the 6-button landing + separate login: page title "Login · Student Information System (OBS) · FSMVÜ"; a **programme-type choice** as two labelled radio cards ("Associate / Bachelor's / Graduate" · "Pedagogical formation (Formasyon)") with one-line help, remembered for next time; the password form and a **"Log in with e-Devlet"** button on the same page; announcements as text cards (banner images get alt text carrying their message); every control has an accessible name | R-30, R-36, R-37 |
| D-18B | **Login form (S0)** ⚠ *unverified* (form not observed): visible labels "Student number or username" and "Password"; `autocomplete` username/current-password; paste allowed; **Show/Hide password** text button (`aria-pressed`, `aria-controls`); Caps Lock hint under the field; "Forgot password?" link; submit always enabled; 3 px focus ring; **no CAPTCHA or cognitive test** | R-31, R-17 |
| D-19B | **Login error states (S0-E)** ⚠ *unverified*: empty field → inline error under that field (`aria-describedby`, `aria-invalid`) + error summary at the top that receives focus; wrong credentials → one summary message that doesn't say which field was wrong, username kept, password cleared and focused, links to "Forgot password?" and to help; attempt limit mentioned only if the policy exists | R-32, R-38 |
| D-20B | **"Already signed in" page (S7)**: replaces "UYARI!! … tarayıcınızı yeniden başlatın". Same-browser tabs share the session, so this page appears **only** for a real conflict (another browser/device). Title "You're already signed in somewhere else"; explains why (one session at a time, to protect the account); primary **"Continue here (sign out the other session)"** after authentication; secondary **"Cancel"**; no all-caps, no "(!)" | R-33, R-38 |
| D-21B | **Session expired page (S8)** ⚠ *unverified* (OBS message not observed): "You were logged out after 60 minutes of inactivity to protect your account. Your drafts are saved." → **"Log in again"** returns to the saved page URL. Follows the 2-minute warning (D-13B) | R-34, R-14 |
| D-22B | **Log out**: in the profile menu on every page; **confirm dialog only if work would be lost** (e.g. unfinalised basket, unsent document form), naming it; then **"You're signed out" page (S9)** with "Log in again" and a tip for shared computers; cache headers so Back doesn't show personal pages | R-35 |
| D-23B | **Pre-login accessibility and language**: TR/EN toggle (top right, `lang` switches, remembered); skip link; one `h1` per page; visible focus; errors linked to fields; touch targets ≥ 44 px; text contrast ≥ 4.5:1; status never by colour alone; works with 200% zoom and screen readers | R-17, R-36 |
| D-24B | **03 Forgot password (S10)**, `forgot-password.html`: reached from Login's "Forgot password?" link; *Student number or username* + *Registered e-mail address* (hint), "Send reset link", "← Back to Login" (top and bottom), demo-account box, TR/EN; real OBS flow ⚠ *unverified* (A-43B, A-44B) | R-39, R-42 |
| D-25B | **04 Forgot password error (S10-E)**, state of 03: field errors + focused summary; mismatch → one generic message (doesn't reveal account existence or which detail) + recovery list (e-Devlet, help ⚠ *unverified*, Back to Login); username kept, e-mail cleared | R-40 |
| D-26B | **05 Reset link sent (S11)**, `reset-link-sent.html`: masked address, "no e-mail is sent in this demo", next steps (link time-limited ⚠ *unverified*), resend with 30 s cooldown, Back to Login (keeps the destination page); direct visit → neutral "no request" state | R-41, R-42 |
| D-27B | **12 Help (S12)**, `help.html`: searchable topics (TR/EN, diacritic-insensitive) as expandable questions, each with a short answer and an "Open →" link to the screen that solves it; contact paths (advisor → Account, Student Affairs and IT help with details ⚠ *unverified*, user guide label); TR/EN switch shared with Login; deep links `help.html#h-…` | R-43, R-47 |
| D-28B | **14 Transcript (S13)**, `transcript.html`: an *unofficial view* of completed terms (code, course, ECTS, letter grade, fictional term GPA), a summary (cumulative GPA, ECTS completed), Print, **Request an official transcript** → 11 Document request (Transcript pre-selected, e-signed TR/EN); no rules shown; screen layout ⚠ *unverified* | R-44, R-47 |
| D-29B | **15 Announcements (S14)**, `announcements.html`: one list (date, category, title, body, link), unread = "Unread" chip + dot + left border; Mark as read/unread (+Undo), Mark all as read (+Undo), All/Unread filter, empty state; notice types that OBS showed as pop-ups are labelled; **no pop-ups on entry**; unread count on the bell and Dashboard | R-45, R-27, R-47 |
| D-30B | **16 Account (S15)**, `account.html`: read-only fictional profile (masked e-mail, financial eligibility, advisor); language setting for Login/Help; session card (logged in here, live time left, Extend, one-session rule); Log out; password change planned ⚠ *unverified*; links to Help | R-46, R-47 |
| D-31B | **Navigation extended** (Prompt 18): the desktop nav lists all 11 built Version A screens on its own wrapping row; header 👤 Account button; footer adds Transcript · Announcements · Help · Account; the bell dialog links to Announcements; Dashboard cards for Announcements and Help | R-47, R-20 |

## 2. Information architecture

```
Before sign-in (public)                                   ← added for Prompt 8
├── S0  01 Login                    ← D-17B, D-18B (one page: programme type, password form, e-Devlet, TR/EN, announcements as text)
│   └── S0-E  02 Login error         ← D-19B (empty fields, wrong credentials; inline + summary)
├── S10 03 Forgot password (+ S10-E 04 Forgot password error) ← D-24B, D-25B
├── S11 05 Reset link sent         ← D-26B
├── S7  Already signed in elsewhere (B only) ← D-20B (Continue here / Cancel)
├── S8  Session expired (B only)    ← D-21B (reason, drafts saved, Log in again → same page)
└── S9  Signed out (B only)         ← D-22B (confirmation, shared-PC tip, Log in again)

Student Hub (after sign-in)
├── S1 06 Dashboard (home)         ← D-01B
│   ├── Needs attention (deadlines, risks)
│   ├── Today's classes
│   ├── Next exam
│   └── What's new (grades, room changes, approvals)
├── S2 (one page, three tabs)       ← D-06B, D-08B
│   ├── 07 Schedule        (was: Ders Programı)
│   ├── 08 Exam calendar   (was: Sınav Takvimi)
│   └── 10 Attendance      (was: Devamsızlık Durumu)
├── S3 09 Grades                    ← D-07B
│   ├── This term's grades (was: Not Listesi)
│   ├── GPA & averages     (was: Dönem Ortalamaları)
│   └── Transcript         (was: Transkript) [planned]
├── S4 13 Course registration       ← D-09B, D-10B
│   ├── Course basket      (was: Ders Kayıt / Ders Ekle-Bırak)
│   ├── Review & submit
│   └── Status
├── S5 11 Document request          ← D-11B
│   ├── New request        (was: Belge Talebi)
│   └── My requests (tracking)
├── S12 12 Help                      ← D-27B
├── S13 14 Transcript                ← D-28B
├── S14 15 Announcements             ← D-29B
├── S15 16 Account                   ← D-30B (also header 👤)
└── S6 All services A–Z (B only)    ← D-02B (long tail: internship, make-up exam,
                                        social transcript, surveys, graduation, fees…)
Global: Search (Ctrl/⌘K) · Notifications · Profile menu (→ Log out, D-22B) · TR/EN · Session timer (→ warning D-13B → S8)
```

The 50 old menu items map onto these five sections or the A–Z page. Nothing is removed. Old names are kept as search synonyms.

## 3. Task flows

### T-01B: Check today's classes and the next exam
```
Open portal ─► 06 Dashboard
                 ├─ Today's classes visible immediately (0 taps) ── done
                 └─ "Next exam" card visible (0 taps)
                        └─ tap ─► 08 Exam calendar (Upcoming) ─► "Add to calendar" ─► toast "Calendar file downloaded" ── done
Alternative: no classes today ─► empty state "No classes today. Next: Wed 09:00 [subject]"
Alternative: future term selected ─► empty state "Not published yet" + [Go to current term]
```

### T-02B: Check new grades
```
06 Dashboard ─► "What's new: 1 new grade" ─► tap ─► 09 Grades (the course card is highlighted, "New" badge)
   ─► expand course ─► see components (Released / Not graded yet) ─► ⓘ on a code ─► inline explanation
   ─► GPA summary at the top ── done (the "New" badge clears after viewing)
Alternative: nothing released yet ─► chip "Not graded yet" (no publication-time promise; timing is ⚠ *unverified*)
```

### T-03B: Check attendance risk
```
06 Dashboard ─► "Needs attention: attendance warning in 1 course" ─► tap ─► 10 Attendance
   ─► meter "9 of 12 allowed hours used ⚠ Warning, 3 more hours allowed" ── done
Alternative: all OK ─► no attention item; Attendance page shows ✓ for all
```

### T-04B: Register / add-drop courses (high stakes)
```
13 Course registration ─► deadline banner ("Window open until …")
   ─► search/filter course list ─► [Add]
        ├─ valid ─► moves into basket, ECTS meter updates, toast "Added · Undo"
        └─ invalid ─► NOT added; inline error on the course row:
             • time conflict with X (Tue 10:00) ─► [See conflict] / choose another section
             • prerequisite missing ─► names the prerequisite
             • quota full ─► "0 seats left"
             • over the student's ECTS cap ─► "Your cap is N ECTS (set by OBS from your GPA and class year). Remove a course first."
   ─► [Review & submit] ─► review screen (list, ECTS total, warnings, consequences)
        ─► [Submit to advisor] ─► confirmation: status timeline "Submitted → Waiting for advisor"
              ├─ [Withdraw submission] (allowed until the advisor approves) ─► back to Draft, toast
              └─ (demo control) Advisor approves ─► status "Approved ✓"
Session about to expire ─► dialog "Stay logged in" ─► basket kept (autosave)
Window closed ─► empty/locked state with the next window date, basket read-only
```

### T-05B: Request a document and track it
```
11 Document request ─► [New request]
   ─► choose type (radio cards) ─► language ─► (delivery fixed: e-signed PDF) ─► institution + reason (optional? ⚠ *unverified*)
   ─► [Continue] ─► validation
        ├─ errors ─► error summary at the top + inline messages, focus moves to the first error
        └─ ok ─► review dialog ─► [Send request]
   ─► "My requests": new row with timeline Received → Preparing → Ready, toast "Request sent"
        ├─ [Cancel request] while Received ─► confirm ─► status Cancelled, toast with Undo
        └─ (demo control) advance status ─► Ready ─► [Download PDF] (e-signed)
```

### T-06B: Sign in (and recover)  *(pre-login scope; login form and errors ⚠ unverified)*
```
Open obs URL or a deep link ─► S0 01 Login (title says what it is; TR/EN toggle)
   ├─ programme type remembered? ── yes ─► pre-selected (changeable)
   │                              └─ no ─► choose "Associate / Bachelor's / Graduate" or "Pedagogical formation"
   ├─ Option A: username + password (password manager can fill; Show/Hide; paste allowed)
   │     └─ [Log in]
   │          ├─ empty field(s) ─► S0-E: inline error under each empty field + summary (focus) ─► fill ─► [Log in]
   │          ├─ wrong credentials ─► S0-E: "Student number or password is incorrect." username kept,
   │          │                       password cleared + focused, [Forgot password?] ─► retry
   │          ├─ session already active in ANOTHER browser/device ─► S7 "You're already signed in somewhere else"
   │          │        ├─ [Continue here] ─► other session ends ─► 06 Dashboard (or the deep-linked page)
   │          │        └─ [Cancel] ─► back to S0, nothing changed
   │          └─ success ─► 06 Dashboard, or the page from the deep link
   └─ Option B: [Log in with e-Devlet] ─► external e-Devlet ─► back ─► same branches as above
Same browser, other tab / Back / landing link while signed in ─► goes straight to the Hub (no lockout, R-33a)
```

### T-07B: Sign out, or be signed out by timeout  *(timeout message ⚠ unverified)*
```
Profile menu ─► [Sign out]
   ├─ nothing unsaved ─► S9 "You're signed out" (tip: close the browser on shared computers) ─► [Log in again]
   └─ unfinalised basket / unsent form ─► dialog "Log out? Your basket (5 courses) is saved as a draft but not finalised."
          ├─ [Stay logged in] ─► back where I was
          └─ [Log out anyway] ─► S9
Inactivity ─► 2:00 warning (D-13B) ─► [Stay logged in] ─► continue
                                   └─ no response ─► S8 "You were logged out after 60 minutes of inactivity… drafts saved"
                                                        └─ [Log in again] ─► S0 ─► back to the same page
```

### T-08B: Request a password reset  *(OBS reset flow ⚠ *unverified*)*
```
01 Login ─► "Forgot password?" ─► 03 Forgot password (student number + registered e-mail)
   ├─ empty / bad e-mail format ─► 04 Forgot password error: inline errors + focused summary ─► fix ─► Send
   ├─ details don't match ─► 04: ONE generic message (no hint which detail, no "account exists")
   │        └─ recovery: Log in with e-Devlet · ask Student Affairs/IT help · Back to Login
   └─ match (demo pair only) ─► 05 Reset link sent: masked address, "no e-mail is sent in this demo",
            next steps, [Send the link again] after 30 s, [Back to Login] (keeps the page you were going to)
```

### T-09B: View transcript, request an official copy
```
nav Transcript │ Grades "See all completed terms" │ Document request "Check your grades first"
   ─► 14 Transcript (unofficial view, terms, ECTS, letter grades) ─► [Request an official transcript]
   ─► 11 Document request (Transcript pre-selected; e-signed TR/EN) ─► Send ─► My requests
```

### T-10B: Read announcements
```
🔔 count │ Dashboard card "N unread" │ nav Announcements ─► 15 Announcements
   ├─ open a notice's link ─► related screen (marked read)
   ├─ Mark as read / unread (+Undo) · Mark all as read (+Undo)
   └─ filter Unread ─► empty state "No unread announcements" ─► [Show all]
```

### T-11B: Find help
```
nav Help │ footer │ Dashboard card │ Account ─► 12 Help ─► type ("şifre", "exam room"…) or browse
   ─► open a question ─► [Open →] the screen that solves it │ no match ─► contact paths
```

### T-12B: Account, language, log out
```
header 👤 │ nav Account │ footer ─► 16 Account ─► profile (read-only) · language EN/TR (+Undo) · session: time left, [Extend]
   ─► [Log out] ─► (confirm only if work would be lost) ─► Signed out
```

## 4. Usage scenarios

**Scenario 1: "Ayşe between two classes" (T-01, T-03).** Ayşe, a second-year engineering student, has 8 minutes between labs and opens the portal on her phone in the corridor. The Dashboard shows her 13:00 class is in room *H-310* (building/floor names planned, ⚠ *unverified*), so she doesn't need to open the Schedule. A yellow *Needs attention* card says: "Physics II, practice (lab): 4 of 5 allowed absence hours used, 1 hour left." She taps it and sees two meters: theory is fine, but the lab limit (max 20%, stricter than the 30% theory limit) is nearly reached. She decides not to skip Thursday's lab. The next-exam card says "Final: Data Structures in 41 days". In OBS today she would have opened three modules and switched the term in two of them.

**Scenario 2: "Omar, an international student, needs a document for his residence permit" (T-05).** Omar, an international student in an English-taught programme, has an appointment for his residence permit and needs a student certificate. He types "certificate" in search (OBS search only knows the Turkish label "Belge Talebi"). The palette shows *Document request › Student certificate (Öğrenci Belgesi)*. He forgets to pick a language and presses *Continue*; the error summary says "Choose a language for the document" and moves focus there. He picks *English*, sees that delivery is an e-signed PDF with a QR code, and types the requesting institution ("the provincial migration office") and a short reason. He reviews and sends. *My requests* shows the request and later a "Download PDF" button (the status steps are a design proposal, ⚠ *unverified*). He never sees jargon he can't decode.

**Scenario 3: "Registration night" (T-04).** Can adds four courses to the basket. The fifth (*Operating Systems, Section 1*) is refused with: "Time conflict with Software Engineering (Tue 10:00–12:00). Try Section 2 (Thu 13:00)". He adds Section 2 instead. The ECTS meter shows he is close to **his own cap**, which OBS sets from his GPA and class year (the page shows the reason next to the number). A sixth course would go over it and is refused with "Your cap is N ECTS (set by OBS from your GPA and class year). Remove a course first." He reviews, **finalises (*kesinleştirir*)**, and the timeline shows "Waiting for advisor approval". Then he realises he wanted an elective instead. In this design he can press *Withdraw* before the advisor approves (⚠ *unverified* that OBS allows this), edit, and finalise again. His session would have expired during this, but the 2-minute warning let him extend it without losing the basket.

**Scenario 4: "Elif, a pedagogical-formation student, in the library" (T-06B, T-07B).** *(Pre-login scope; the login form and its messages are ⚠ *unverified*.)*
- Elif is a graduate taking the pedagogical formation programme. On the old landing page she would have had to guess between two identical "Öğrenci Girişi" buttons. On S0 she picks **"Pedagogical formation (Formasyon)"**, whose help line says "for the teaching certificate programme". The page remembers it next time.
- Her password manager fills both fields. She types her number wrong once. The summary says "Student number or password is incorrect"; her number stays in the field, the password field is cleared and focused, and she fixes it.
- She forgot she was still signed in on the library PC from the morning. Instead of "restart all browsers", S7 says *"You're already signed in somewhere else"*. She chooses **Continue here**, and the old session ends.
- Before leaving she opens the profile menu and taps **Log out**. There's no confirmation because nothing is unsaved. S9 says "You're signed out. On a shared computer, also close the browser."

## 5. Screen descriptions (annotated wireframes)

### S0 · 01 Login (`signin.html`)  *(merges landing + login; form fields ⚠ unverified)*
```
┌──────────────────────────────────────────────────────────────┐
│ <title> Sign in · Student Information System (OBS) · FSMVÜ   │ ← R-30 descriptive title (fixes P-31)
│ [Skip to sign-in]                                  [TR | EN] │ ← D-23B, R-36 (named, remembered)
│                                                              │
│  FSMVÜ logo (alt "Fatih Sultan Mehmet Vakıf Üniversitesi")   │
│  h1  Student sign-in                                         │
│                                                              │
│  I am a student in…                         (fieldset/legend)│ ← D-17B replaces two identical buttons (P-16)
│  (•) Associate / Bachelor's / Graduate programme             │
│      Most students. Önlisans · Lisans · Lisansüstü           │
│  ( ) Pedagogical formation (Formasyon)                       │
│      Teaching-certificate programme                          │
│                                                              │
│  Student number or username                                  │ ← visible label (R-31)
│  [______________________]  autocomplete=username             │
│  Password                                                    │
│  [______________________] [Show]  autocomplete=current-pwd   │ ← show/hide toggle, aria-pressed
│  ⓘ Caps Lock is on (only when it is)                         │
│  [        Log in         ]          Forgot password?         │ ← always enabled; no CAPTCHA (SC 3.3.8)
│  ─────────────── or ───────────────                          │
│  [ Log in with e-Devlet ]                                   │ ← R-37 (observed option)
│                                                              │
│  Announcements                                               │ ← real text, not an image (P-31)
│  • Career platform for students: read more →                 │
│  Academic staff sign-in → · Programme coordinators →         │ ← secondary links, all named
└──────────────────────────────────────────────────────────────┘
```

### S0-E · 02 Login error (state of S0)  *(⚠ unverified; OBS's own errors not observed)*
```
┌ ⛔ Please fix 2 things before signing in:          (role=alert, gets focus) ┐
│   • Enter your student number or username   (link → field)                  │
│   • Enter your password                      (link → field)                 │
└─────────────────────────────────────────────────────────────────────────────┘
Student number or username
[______________________]  ← red 2 px border + aria-invalid="true"
⛔ Enter your student number or username      ← id=user-err, aria-describedby on the input

Wrong credentials (after submit):
┌ ⛔ Student number or password is incorrect. Check them and try again.        ┐
│   Forgot your password? → Reset it.   Still stuck? → Student Affairs help    │
└──────────────────────────────────────────────────────────────────────────────┘
  username kept · password cleared and focused · no hint which field was wrong (security)
```

### S7 · Already signed in elsewhere, B only (`already-signed-in.html`)
```
┌──────────────────────────────────────────────────────────────┐
│ h1  You're already signed in somewhere else                  │
│ For your security, OBS allows one session at a time          │ ← reason stated (A-38B ⚠ policy reason unverified)
│ (for example on another computer or browser).                │
│                                                              │
│ [ Continue here ]   ← signs the other session out            │ ← primary recovery (R-33b)
│ [ Cancel ]          ← keeps the other session, back to S0    │
│                                                              │
│ Not you? If you don't recognise the other session,           │
│ change your password after continuing.                       │
└──────────────────────────────────────────────────────────────┘
Never shown for tabs/Back/landing links in the same browser (R-33a, fixes P-30).
No "UYARI!!", no "(!)", no "restart your browser" (fixes P-15).
```

### S8 · Session expired, B only (`session-expired.html`)  *(⚠ unverified: OBS message not observed)*
```
┌──────────────────────────────────────────────────────────────┐
│ h1  You were logged out                                      │
│ We logged you out after 60 minutes of inactivity to          │ ← 60 min confirmed (A-22B)
│ protect your account.                                        │
│ ✓ Nothing was lost: your course basket and drafts are saved. │
│ [ Log in again ]  → returns to: Course registration                │ ← keeps the deep link (R-34)
└──────────────────────────────────────────────────────────────┘
```

### Log-out confirm dialog + S9 · Signed out, B only (`signed-out.html`)
```
Dialog (only if work would be lost):           S9 page:
┌ Log out?                              ┐    ┌──────────────────────────────────────────┐
│ Your basket (5 courses) is saved as a  │    │ h1  You're signed out                    │
│ draft but NOT finalised. The deadline  │    │ On a shared computer, also close the     │
│ is Fri 4 Dec, 23:59.                   │    │ browser.                                 │
│        [Stay logged in] [Log out anyway]│  │ [ Log in again ]                        │
└────────────────────────────────────────┘    └──────────────────────────────────────────┘
Focus starts on "Stay logged in" (the safe choice); Esc = Stay.
```

### S1 · 06 Dashboard (`index.html`)
```
┌──────────────────────────────────────────────────────────────┐
│ [≡ OBS Student Hub] Dashboard Schedule Exam calendar Attendance│ ← D-02B nav (Version A names;
│   Grades  Course registration  Document request             │    scrolls sideways if narrow)
│                               [🔎 Search  Ctrl K] [🔔2] [TR|EN] [◷ 58:12] │ ← D-03B, D-13B
├──────────────────────────────────────────────────────────────┤
│ Good afternoon · Tuesday 24 Nov · Fall 2026-27 (Current)          │ ← R-02 clear term
│ ┌ Needs attention ─────────────────────────────────────────┐ │
│ │ ⚠ Attendance: Physics II lab, 1 hour left        [View] │ │ ← D-08B
│ │ ⏰ Spring registration open, closes Fri 4 Dec (10 days) [Start] │ │
│ └──────────────────────────────────────────────────────────┘ │
│ ┌ Today's classes ───────┐ ┌ Next exam ────────────────────┐ │
│ │ 09:00 ✓ Data Struct.   │ │ Final · Data Structures       │ │
│ │ 13:00 ● NOW  Physics II│ │ in 41 days · Mon 4 Jan 09:00  │ │
│ │       H-310, Eng. 3F   │ │ Room H-309 · Eligible ✓       │ │
│ │ 15:00   Software Eng.  │ │ [All exams] [Add to calendar] │ │
│ └────────────────────────┘ └───────────────────────────────┘ │
│ ┌ What's new since your last visit ────────────────────────┐ │
│ │ • New grade: Midterm, Linear Algebra   [See grade] ● New │ │ ← D-16B / R-03
│ │ • Room changed: Software Eng. → H-212  [Open Schedule]   │ │
│ └──────────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────┘
Mobile: same cards stacked; nav becomes a bottom tab bar.
```

### S2 · 07 Schedule / 08 Exam calendar / 10 Attendance (`courses.html`, three tabs)
- Term selector (D-04B) at the top: `Fall 2026-27 (Current) ▾`. Choosing *Spring 2026-27* shows the D-05B empty state: "📅 The Spring schedule isn't published yet. It appears after registration closes (expected 20 Feb 2027, fictional demo date, ⚠ *unverified*). [Back to current term]".
- 07 Schedule: a day grid on desktop and a day-by-day list on mobile; today is highlighted.
- 08 Exam calendar: *Upcoming* (countdown, room code (+ building, planned), eligibility chip, Add to calendar) and *Past* (greyed, collapsed).
- Attendance: one meter per course (D-08B).

### S3 · 09 Grades (`grades.html`)
- GPA summary strip: "Term GPA (*Dönem Ortalaması*) –, not final yet · Cumulative GPA (*AGNO*) shown".
- Course cards: name, ECTS, and a "New" badge if something changed; expanding shows a components table (Midterm 40% · Released 78; Final 60% · *Not graded yet*); a letter grade appears only when final.
- ⓘ glossary popover for codes (AA…FF, DZ = failed due to attendance, etc.; the meanings are ⚠ *unverified* because the OBS legend was not read; AGNO is confirmed).

### S4 · 13 Course registration (`registration.html`)
- Deadline banner: "Window open: closes Fri 4 Dec 2026, 23:59 (in 10 days)" (fictional demo dates).
- Left: course list with search, a section, time, ECTS, seats and an [Add] button. Errors appear inline under the row (red border + ⛔ icon + text).
- Right: basket with an ECTS meter (`24 / N ECTS`, where N is the student's own cap from OBS, with the reason shown), each item with [Remove]; then [Review & finalise].
- Review view: summary table, "What happens next" text, [Back to basket] / [Submit to advisor].
- Status view: a timeline with four steps, the current step emphasised, and [Withdraw submission].
- Closed state: a lock icon, "Registration is closed. Next window: …", basket read-only.

### S5 · 11 Document request (`documents.html`)
- "New request" form (fieldsets with legends) and "My requests" list with timelines.
- An error summary box (`role=alert`) lists the errors as links to the fields.

### S6 · All services A–Z, B only (`services.html`)
- An A–Z list grouped by letter, each item with its old OBS name in grey; items not in the prototype are marked "(not in prototype)".

### S10 · 03 Forgot password / S10-E · 04 Forgot password error (`forgot-password.html`)  *(OBS flow ⚠ *unverified*)*
- "← Back to Login" (top), heading, intro, two labelled fields (student number or username; registered e-mail with a hint), [Send reset link], "Back to Login", demo-account box, demo notice, TR/EN.
- Error state: a summary at the top (focus) lists the field errors as links. A mismatch shows one generic message with three recovery links. The page title becomes "Forgot password error".

### S11 · 05 Reset link sent (`reset-link-sent.html`)
- Heading, masked address sentence, a **warning box saying no e-mail was sent (demo)**, numbered next steps (link time-limit ⚠ *unverified*), [Send the link again] with a live countdown, [Back to Login]. A direct visit shows "There is no reset request in this session" + [Start a password reset] + [Back to Login].

### S12 · 12 Help (`help.html`)
- "← Back to Dashboard", heading + [Türkçe/English], search field with a live result count, expandable questions (answer + [Open →]), "Still stuck? Contact" card.

### S13 · 14 Transcript (`transcript.html`)
- "← Back to Dashboard", heading ("unofficial view"), an "official transcript" card (e-signed TR/EN, [Request an official transcript], [Print this unofficial view]), summary tiles, one expandable table per completed term.

### S14 · 15 Announcements (`announcements.html`)
- "← Back to Dashboard", heading, [All] [Unread (n)] toggle buttons (`aria-pressed`), [Mark all as read], cards: status chip, date · category, "shown as a pop-up in OBS" label, title, body, [Open … →], [Mark as read/unread].

### S15 · 16 Account (`account.html`)
- "← Back to Dashboard", four cards: Profile (fictional, read-only), Language (radio cards), Session (status, time left, [Extend session], [Log out]), Password and help (links to Help).

## 6. Key states, errors, feedback, recovery

| Situation | State shown | Feedback | Recovery |
|---|---|---|---|
| Loading data | Skeleton cards (planned) | — | Auto |
| No classes today | Empty state D-05B | "No classes today. Next: Wed 09:00 …" | Link to Schedule |
| Future term selected | Empty state D-05B | Reason + expected date | [Back to current term] |
| Grade not released | Neutral chip "Not graded yet" + typical timing | — | — |
| Attendance per component (theory or practice) ≥ 70% / ≥ 90% / > 100% of allowed hours (cut-offs are a design choice) | ⚠ Warning / ⛔ Critical / ✕ Limit exceeded | Text + icon + colour; Home "Needs attention" names the component | Link to course info / advisor contact |
| Attendance not entered yet (OBS: "Yoklama Girişi Yapılmamış") | Neutral "– Not entered yet" | Allowed hours still shown | — |
| Add course: conflict / prereq / quota / ECTS | Row error, course not added | Specific message naming the cause | Suggest alternative section / remove a course |
| Add/remove course OK | Basket updates | Toast with **Undo** (6 s) | Undo |
| Submit registration | Review step first | Confirmation + timeline | **Withdraw** until approved |
| Registration window closed | Locked state | Next window date | Prepare basket as draft (planned) |
| Document form invalid | Error summary + inline messages | Focus to the first error | Fix the field; errors clear live |
| Document request sent | New row "Received" | Toast | **Cancel** while Received (with Undo) |
| Session about to expire | Modal dialog at 2:00 | Countdown | "Stay logged in"; draft autosaved |
| Session expired (see S8 below) | Full-screen message (planned) | "You were logged out to protect your account. Your basket was saved." | [Log in again], returns to the same page |
| Second tab opened | **Allowed** (R-11) | — | — (replaces OBS's "restart your browser" error P-14/P-15) |
| Search: no results | "No matches for '…'. Try 'grades', 'exam', 'certificate'… or browse All services" | — | Link to A–Z |
| **Pre-login (Prompt 8)** | | | |
| S0 first visit | Programme type not chosen yet; fields empty; TR/EN follows the browser language | — | — |
| S0 returning visit | Programme type and language pre-selected (remembered) | — | Changeable |
| Sign in with empty field(s) ⚠ *unverified* | S0-E: inline error per field + summary | Summary gets focus; `aria-invalid` on fields | Fill in; errors clear as the user types |
| Wrong credentials ⚠ *unverified* | S0-E: one message, doesn't say which field | Username kept, password cleared + focused | "Forgot password?"; help link |
| Too many attempts ⚠ *unverified* (only if the policy exists, A-37B) | Message with the wait time or unlock path | Plain language, no blame | Reset password / wait |
| Caps Lock on | Hint under the password field | Text, not colour only | Turn it off |
| Password hidden/shown | Toggle text "Show"/"Hide" | `aria-pressed` changes; announced | Toggle back |
| e-Devlet chosen | Leaves for e-Devlet, returns signed in | — | Back to S0 if cancelled there |
| Same browser: new tab / Back / landing link while signed in | Goes straight to the Hub | — | — (fixes P-30) |
| Real session conflict (other browser/device) | S7 page | Reason stated calmly | **Continue here** / **Cancel** (fixes P-15) |
| Session about to expire | Dialog at 2:00 (D-13B) | Countdown | "Stay logged in" |
| Session expired ⚠ *unverified* | S8 page | Reason + "drafts saved" | **Log in again** → same page |
| Sign out with unsaved/unfinalised work | Confirm dialog naming the work | Focus on the safe choice | Stay logged in / Log out anyway |
| Signed out | S9 page | "You're signed out" | Log in again; shared-PC tip |
| Back after sign-out | S0 (no cached personal page) | — | Log in again |
| **Password reset and Prompt 18 screens** | | | |
| 03: empty field / bad e-mail format | 04 Forgot password error | Focused summary + inline errors | Fix and send |
| 03: details don't match ⚠ *unverified* | 04 with one generic message | Doesn't reveal account existence or which detail | e-Devlet · help · Back to Login |
| 05 reached | Masked address, "no e-mail sent (demo)" | Resend disabled for 30 s with a countdown | [Send the link again] → toast "Demo: nothing was sent" |
| 05 opened directly | Neutral "no reset request" | — | Start a password reset · Back to Login |
| Help: no matching topic | "No help topics match …" | Result count announced (`aria-live`) | Contact paths below |
| Announcements: none unread (filter) | Empty state | — | [Show all announcements] |
| Announcement marked read/unread | Card updates; bell count updates | Toast with Undo | Undo |
| Account: language changed | Radio updates | Toast with Undo | Undo |
| Account: Log out with unfinalised basket | Confirm dialog (D-22B) | Focus on "Stay logged in" | Stay / Log out anyway |
