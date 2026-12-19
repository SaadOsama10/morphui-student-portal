# 05: Clickable prototype: "Student Hub" (Version B)

> **Revised after session 2 (Prompt 6).** The prototype now follows what OBS showed: separate theory (30%) and practice (20%) attendance limits; an ECTS cap that comes from the student record with its reason (GPA, class year), not a fixed rule; e-signed delivery only; institution + reason text fields. Claims OBS did not confirm show a purple dashed **`unverified`** tag (hover for the reason; see the assumption register in 02 §5). Local data was reset (storage key v2) because the data model changed.
>
> **Pre-login screens added (Prompt 10):** sign-in (S0) with all its error states, "already signed in elsewhere" (S7), session expired (S8), sign-out confirmation and signed-out page (S9), TR/EN on all of them. **Demo only:** just the fake demo account works; nothing typed is stored or sent (details under *Demo sign-in safety*).

## How to open
- **Easiest:** double-click `prototype/index.html`. You land on **sign-in** first: use the **demo account** shown on the page (`demo.student` / `Demo-1234`) or press *Fill in demo account*. It uses plain HTML/CSS/JS with no external libraries, fetches or internet, so it should run straight from the file system. (I tested it through the local server below; opening it as a file was not tested.)
- Local server (tested): `python3 -m http.server 8765 --directory prototype`, then open http://localhost:8765
- Use **🧪 Demo controls** (bottom-right) to trigger system events (advisor approval, session timeout, new grade, and so on). Use **↺ Reset all prototype data** before each test session (hub demo panel or the Login screen's *Demo controls*).

Data is saved in the browser's `localStorage`, so a flow continues across pages (basket, submitted registration, document requests). **All data is fictional**; the demo date is fixed at Tue 24 Nov 2026, 13:05.

## Screen names (Version A ↔ Version B)
Version B uses **Version A's screen names** (supplied by the human, Prompt 14) in page titles, headings, navigation, docs 04–06 and README. Version B's own IDs (S0…S9, D-xxB, R-xxB) are unchanged. In the prototype, the **🧪 Demo controls** panel shows "This screen: NN Name" so evaluators can match screens.

| A no. | Version A name | Version B screen (ID) | File | Status in Version B |
|---|---|---|---|---|
| 01 | Login | S0 | `signin.html` | ✅ built |
| 02 | Login error | S0-E (error state of S0) | `signin.html` (errors showing; title becomes "Login error") | ✅ built |
| 03 | Forgot password | S10 | `forgot-password.html` | ✅ built (Prompt 17) |
| 04 | Forgot password error | S10-E (error state of S10) | `forgot-password.html` (errors showing) | ✅ built |
| 05 | Reset link sent | S11 | `reset-link-sent.html` | ✅ built |
| 06 | Dashboard | S1 | `index.html` | ✅ built |
| 07 | Schedule | S2, tab 1 | `courses.html#timetable` | ✅ built |
| 08 | Exam calendar | S2, tab 2 | `courses.html#exams` | ✅ built |
| 09 | Grades | S3 | `grades.html` | ✅ built |
| 10 | Attendance | S2, tab 3 | `courses.html#attendance` | ✅ built |
| 11 | Document request | S5 | `documents.html` | ✅ built |
| 12 | Help | S12 | `help.html` | ✅ built (Prompt 18) |
| 13 | Course registration | S4 | `registration.html` | ✅ built |
| 14 | Transcript | S13 | `transcript.html` | ✅ built (Prompt 18) |
| 15 | Announcements | S14 | `announcements.html` | ✅ built (Prompt 18) |
| 16 | Account | S15 | `account.html` | ✅ built (Prompt 18) |
| B only | All services A–Z | S6 | `services.html` | ✅ built |
| B only | Already signed in elsewhere | S7 | `already-signed-in.html` | ✅ built |
| B only | Session expired | S8 | `session-expired.html` | ✅ built |
| B only | Signed out | S9 | `signed-out.html` | ✅ built |

## Files
| File | Screen | Tasks |
|---|---|---|
| `prototype/index.html` | S1 · 06 Dashboard | T-01, T-02, T-03 entry |
| `prototype/courses.html` (`#timetable`, `#exams`, `#attendance`) | S2 · 07 Schedule / 08 Exam calendar / 10 Attendance (tabs) | T-01, T-03 |
| `prototype/grades.html` | S3 · 09 Grades | T-02 |
| `prototype/registration.html` (`#review`, `#status`) | S4 · 13 Course registration | T-04 |
| `prototype/documents.html` (`?type=cert`, `#mine`) | S5 · 11 Document request | T-05 |
| `prototype/services.html` | S6 · All services A–Z (B only) | long tail |
| `prototype/assets/app.js` | Shared shell: nav, **footer (All services · Search · Dashboard · Log out)**, screen-name tag in the demo panel, search palette, toasts/undo, dialogs, session guard, demo panel, fictional data | all |
| `prototype/assets/style.css` | Shared styles | all |
| `prototype/signin.html` (`?next=…`) | **S0 · 01 Login** + **S0-E · 02 Login error** (D-17B…D-19B, D-23B) | T-06 |
| `prototype/already-signed-in.html` | **S7** Already signed in elsewhere, B only (D-20B) | T-06 |
| `prototype/session-expired.html` (`?next=…`) | **S8** Session expired, B only (D-21B) | T-07 |
| `prototype/signed-out.html` | **S9** Signed out, B only (D-22B) | T-07 |
| `prototype/assets/prelogin.js` | Pre-login TR/EN strings, language toggle, demo notice, sign-in flag helpers | T-06, T-07 |
| `prototype/assets/guard.js` | In `<head>` of hub pages: no demo session → sign-in with `?next=` (also on Back from cache) | T-06, T-07 |
| `prototype/forgot-password.html` (`?next=…`) | **03 Forgot password** (S10) + **04 Forgot password error** (S10-E) | T-08 |
| `prototype/reset-link-sent.html` | **05 Reset link sent** (S11) | T-08 |
| `prototype/help.html` (`#h-…`) | **12 Help** (S12) | T-11 |
| `prototype/transcript.html` | **14 Transcript** (S13) | T-09 |
| `prototype/announcements.html` | **15 Announcements** (S14) | T-10 |
| `prototype/account.html` | **16 Account** (S15) | T-12 |

## Evaluator walkthrough (one connected flow, same for every participant)

**Before each participant (facilitator):** open `prototype/index.html`. On **Login**, open **Demo controls**, press **Reset all prototype data**, and check that *"I'm still logged in on another computer"* is **unticked**. From then on the participant **only clicks and types on the page**: no typed URLs, no bookmarks. *Italics* = the screen you should see (Version A names). Steps marked *(facilitator)* simulate system events with the purple Demo controls. Covers T-01B…T-12B and all 16 Version A screens plus the four B-only screens.

| # | Task | Participant does (on-page only) | Expected screen |
|---|---|---|---|
| 1 | T-06B log in (errors) | Press **Log in** with everything empty → read the errors → choose **Associate / Bachelor's / Graduate** → type any wrong username and password → **Log in** | *02 Login error (3 field errors)* → *02 Login error ("incorrect")* |
| 2 | T-08B forgot password | In the error message press **Forgot your password?** → **Send reset link** with both fields empty → type any student number and `x@example.org` → **Send reset link** → **Fill in demo details** → **Send reset link** → **Back to Login** | *03 Forgot password* → *04 (2 field errors)* → *04 (generic "couldn't verify" + recovery links)* → *05 Reset link sent ("no e-mail was actually sent", resend countdown)* → *01 Login* |
| 3 | T-06B log in | **Fill in demo account** → **Log in** | *06 Dashboard* |
| 4 | T-01B today and next exam | Find the class happening **now** and its room → in *Next exam* press **Exam calendar** → **📆 Add** on the first exam → **Schedule** tab → **Dashboard** (nav) | *08 Exam calendar* → *toast* → *07 Schedule* → *06 Dashboard* |
| 5 | T-02B + T-09B grade and transcript | In *What's new* press **See grade** → press **ⓘ** next to *AGNO* → **Got it** → at the bottom press **See all completed terms in Transcript →** → **Request an official transcript** | *09 Grades (Linear Algebra open, "New")* → *help dialog* → *14 Transcript (unofficial view)* → *11 Document request (Transcript selected)* |
| 6 | T-05B document request | Choose **English** → **Continue to review** → **Send request** → in *My requests* press **Cancel request** → **Cancel request** → **Undo** → *(facilitator: Demo controls → Advance newest document request, twice)* → **Dashboard** → in *What's new* press **Download** → **⬇ Download PDF** | *review dialog* → *"Received"* → *"Cancelled"* → *"Received"* → *"Ready"* → *06 Dashboard* → *11 Document request › My requests* → *toast* |
| 7 | T-03B attendance | **Dashboard** → in *Needs attention* press **View** → find the lab hours left for Physics II → **Advisor information →** → browser **Back** | *10 Attendance* → *All services A–Z (Advisor row highlighted)* → *10 Attendance* |
| 8 | T-04B course registration | **Course registration** (nav) → **+ Add** *Software Engineering II* → **+ Add** *Operating Systems S1* (read the conflict) → **+ Add** *Operating Systems S2* → **Review & finalise** → browser **Back** → **Review & finalise** → **Finalise & send to advisor** → **Yes, finalise** → **Withdraw to make changes** → **Withdraw** (leave it withdrawn) | *13 Course registration: basket* → *row error* → *review* → *basket* → *review* → *dialog* → *status timeline* → *basket, 2 courses, not finalised* |
| 9 | T-10B announcements | **Dashboard** → card **📣 Announcements** → on the first notice press **Mark as read** → **Undo** → **Unread** → **✓ Mark all as read** → **Show all announcements** → on the first notice press **Open Course registration →** | *15 Announcements (2 unread)* → *"Read", bell count drops* → *"Unread" again* → *Unread list* → *empty state* → *all 5* → *13 Course registration* |
| 10 | T-11B help | Footer **❓ Help** → search `şifre` → open the question → **Open →** | *12 Help (1 topic shown)* → *answer* → *16 Account* |
| 11 | T-12B account, log out | Choose **Türkçe** (toast) → choose **English** again → **◷ Extend session** → **🚪 Log out** → read what would be lost → **Log out anyway** → **Log in again** | *16 Account* → *toasts* → *time back to 60 min* → *confirm dialog (unfinalised basket named)* → *Signed out (B only)* → *01 Login* |
| 12 | T-06B lockout recovery | *(facilitator: on Login open Demo controls, tick "I'm still logged in on another computer")* → **Fill in demo account** → **Log in** → **Cancel** → **Fill in demo account** → **Log in** → **Continue here** | *Already signed in elsewhere (B only)* → *01 Login* → *Already signed in elsewhere* → *06 Dashboard* |
| 13 | T-07B timeout | **Grades** (nav) → *(facilitator: hub Demo controls → ⌛ Expire session now)* → read the page → **Log in again** → **Fill in demo account** → **Log in** | *09 Grades* → *Session expired, B only ("You'll return to: Grades")* → *01 Login* → *09 Grades* (end) |

**Every screen is connected.** This was checked by clicking only, in Step 16 of the prompt log:

| Screen | Reached from (on-page) | Forward | Back / out |
|---|---|---|---|
| S0 · 01 Login (+ 02 Login error) | first visit to any page; S9 "Log in again"; S8 "Log in again"; S7 "Cancel" | Log in → S1 (or the page you came from); → S7 if another session is simulated | entry point; not kept in history after signing in |
| S10 · 03 Forgot password (+ S10-E · 04 error) | Login "Forgot password?" and the wrong-credentials message | Send → S11 (or S10-E) | ← Back to Login (top and bottom) |
| S11 · 05 Reset link sent | S10 with the demo details | Send the link again; Back to Login | browser Back → S10 |
| S12 · 12 Help | nav, footer, Dashboard card, Account, search, All services | Open → the fixing screen; contacts | Back to Dashboard, nav |
| S13 · 14 Transcript | nav, footer, Grades link, Document request link, search, All services | Request an official transcript → S5 | Back to Dashboard, nav |
| S14 · 15 Announcements | nav, footer, Dashboard card, bell dialog, search, All services | each notice's Open link | Back to Dashboard, nav |
| S15 · 16 Account | header 👤, nav, footer, Help contacts, search, All services | Log out → S9; Help links | Back to Dashboard, nav |
| S7 · Already signed in elsewhere (B only) | S0 sign-in while the demo "other session" box is ticked | Continue here → S1 | Cancel → S0; Back while signed in → hub |
| S8 · Session expired (B only) | timer / demo "Expire session now" on any hub page | Log in again → S0 → same page | Back while signed in → hub |
| S9 · Signed out (B only) | 🚪 Log out (header or footer), timeout warning "Log out now" | Log in again → S0 | Back while signed in → hub; Back while signed out → S0 |
| S1 · 06 Dashboard | nav, footer, logo, after sign-in | cards and links to S2, S3, S4, S5, S6 | nav to any section |
| S2 · 07 Schedule / 08 Exam calendar / 10 Attendance (3 tabs) | nav (each has its own item); Dashboard "Schedule →", "Exam calendar →", attendance "View"; What's new "Open Schedule" | Advisor information → S6; Back to Dashboard | nav, footer, browser Back |
| S3 · 09 Grades | nav; What's new "See grade"; search | "Request transcript" → S5 | nav, footer, browser Back |
| S4 · 13 Course registration (basket → review → status) | nav; Dashboard attention "Start"/"Status" | Review → Finalise → Status; Withdraw → basket | "Back to basket" button and browser Back (Review → basket) |
| S5 · 11 Document request | nav; Dashboard certificate card; Grades transcript link; What's new "Download" | Send → My requests | nav, footer, browser Back |
| S6 · All services A–Z (B only) | **footer on every hub page** (incl. phones), Dashboard card, search, attendance "Advisor information" | in-prototype items → S2/S3/S4/S5 | nav, footer, browser Back |

> **Note for evaluators reopening an updated copy:** browsers may cache the old HTML pages. If something looks out of date, do a hard reload (Ctrl/⌘ + Shift + R) or reset the prototype data.

## Suggested test script (end to end)
0. **T-06 sign-in** (start from a reset):
   - Open `index.html`; you're redirected to S0.
   - Press *Log in* with everything empty: an error summary appears (focus moves to it) with 3 messages, and each field gets its own inline error (`aria-invalid`, `aria-describedby`).
   - Choose the programme type and type any wrong username/password: a generic *wrong credentials* message appears; the username is kept, the password is cleared and focused.
   - Try *Show/Hide* on the password, Caps Lock (a hint appears), and **Türkçe/English** (every text, the title and `lang` switch, and the choice is remembered).
   - *Fill in demo account* → *Log in* → Dashboard.
   - With a session active, open `signin.html` again: it goes straight to the hub (no same-browser lockout).
1. **T-06 lockout recovery:**
   - Sign out, open *Demo controls* on S0 and tick *"I'm still logged in on another computer"*, then sign in with the demo account → S7.
   - *Cancel* → back to S0, nothing changed.
   - Log in again → *Continue here* → hub.
1. **T-01:** On *Dashboard*, read the "Now" class and room, and the next exam countdown → *Exam calendar* → *📆 Add* (feedback toast). Switch the term to *Spring 2026-27* to see the empty state, then *Back to current term*.
2. **T-02:** *What's new* → *See grade* → Linear Algebra is open with a **New** badge → ⓘ next to AGNO. Demo: *Release Physics II midterm grade* → the bell count rises → Grades.
3. **T-03:** *Needs attention* → *View* → Physics II: theory ✓ OK, practice (lab) ⚠ Warning (4 of 5 h). Linear Algebra shows "– Not entered yet". Demo: *Add 1 lab absence hour to Physics II* → ⛔ Critical (5/5), once more → ✕ Limit exceeded. Demo: *Toggle "attendance not entered"* for Data Structures.
4. **T-04:** Course registration → add *Software Engineering II*, then *Operating Systems S1* (**time conflict** error with a suggestion) → add *S2*, *Database*, *Networks*, *Academic Writing* (27 ECTS) → try *Probability* (**over the student's ECTS cap**; the cap is a labelled demo value), *Machine Learning* (**prerequisite**), *Turkish Culture* (**quota full**) → *Remove* + *Undo* → *Review & finalise* → confirm → status timeline (Finalised → Advisor approval) → *Withdraw* → confirm → *Undo*. Demo: *Advisor approves* → ✅ Approved, plus a Home and bell notification. Demo: *Toggle registration window* → locked state.
5. **T-05:** Document request → *Continue* with an empty form (**error summary** + inline errors, focus moves to the summary) → choose Student certificate, English (delivery is fixed: e-signed PDF), optionally type an institution (one character triggers the "write the name or leave empty" error) → review dialog → *Send* → tracking timeline → *Cancel request* → *Undo*. Demo: *Advance newest document request* twice → *Ready* → *Download PDF*.
6. **Global:** `Ctrl/⌘ K` → try "certificate", "notlarım", "sınav", "devamsızlık", "xyzzy" (no-results state). Demo: *Jump session to 2:05* → the warning dialog appears → *Stay logged in*.
7. **Mobile:** make the window narrower than 768 px → bottom tab bar, Schedule becomes a day list, Course registration and Document request stack into one column; pre-login pages fit 375 px.
8. **T-07 sign-out and timeout:**
   - With an unfinalised basket (or text in the document form), press **🚪 Log out**: a dialog names the work, focus is on *Stay logged in*, and Esc stays.
   - *Log out anyway* → S9. Press browser **Back**: you land on sign-in, not the hub page.
   - Sign in and open Document request → demo **⌛ Expire session now** → S8 ("You'll return to: Document request") → *Log in again* → back on the same page.

## Implemented vs. only planned

| Feature | Status |
|---|---|
| 06 Dashboard: needs attention, today's classes with now/next, next exam countdown, what's new | ✅ Implemented |
| Current-term default, newest-first term list, empty states for future/past terms | ✅ Implemented (past terms show a "not filled in prototype" state) |
| 07 Schedule (grid on desktop, list on mobile), room changes; 08 Exam calendar upcoming/past, eligibility chip | ✅ Implemented |
| Add to calendar (.ics) | 🟡 Simulated: feedback only, no file generated |
| Attendance meters per component (theory 30% / practice 20%), text+icon+colour risk levels, "not entered yet" state | ✅ Implemented |
| Grades with components, released/not graded, New badges, glossary | ✅ Implemented |
| 13 Course registration: basket, 5 validation rules, review, confirm, status timeline, withdraw, undo, autosave, closed window | ✅ Implemented |
| Advisor approval | 🟡 Simulated via demo control |
| Document request (certificate/transcript × TR/EN, e-signed only, institution + reason fields with limits), validation, error summary, review | ✅ Implemented |
| Request tracking steps and cancel + undo | ✅ Implemented as a **design proposal** (OBS behaviour after submit unverified) |
| `unverified` tags on claims OBS did not confirm | ✅ Implemented (prototype-only marker) |
| Document processing and PDF download | 🟡 Simulated (demo control; no real PDF) |
| Command palette search with TR/EN synonyms and old OBS names | ✅ Implemented (fixed index of 20 entries) |
| All services A–Z with old names | ✅ Implemented as a list; most targets are **planned** |
| Session timeout warning, extend | ✅ Implemented (simulated timer) |
| **S0 sign-in**: one page, programme-type choice (remembered), visible labels, `autocomplete`, paste allowed, Show/Hide password (`aria-pressed`), Caps Lock hint, e-Devlet button, text announcements, descriptive titles | ✅ Implemented; real OBS login form **unverified** (tagged) |
| **S0-E states**: empty fields (summary + inline errors tied to fields), wrong credentials (generic message, username kept, password cleared) | ✅ Implemented; OBS's own errors **unverified** (tagged) |
| **S7 already signed in elsewhere**: Continue here / Cancel; no same-browser lockout | ✅ Implemented; other session **simulated** by a demo checkbox; policy reason unverified (tagged) |
| **S8 session expired**: reason, basket saved, *Log in again* returns to the same page | ✅ Implemented; wording unverified (tagged) |
| **Log out**: header button; confirm only if unfinalised basket or unsent document form; **S9** signed-out page; Back doesn't reopen hub pages | ✅ Implemented; OBS logout unverified (tagged) |
| TR/EN on pre-login screens (remembered, `lang` switches) | ✅ Implemented |
| e-Devlet sign-in, "Forgot password", staff/coordinator links, announcement link | 🟡 Shown; clicking explains it's not in the prototype |
| Attempt limit / account lockout after failed sign-ins | ❌ Not implemented (policy unverified, A-37B) |
| **03 Forgot password / 04 error / 05 Reset link sent**: two fields, field errors + focused summary, generic non-revealing mismatch message with recovery paths, masked address, honest "no e-mail sent", resend cooldown, Back to Login keeps `?next=` | ✅ Implemented; OBS's reset flow **unverified** (tagged) |
| Setting a new password (after the e-mail link) | ❌ Not designed (not a Version A screen) |
| **12 Help**: searchable TR/EN topics with links to the fixing screen, contact paths | ✅ Implemented; contact details **unverified**, user guide content not included |
| **14 Transcript**: unofficial view of completed terms (fictional), Print, request official copy via 11 | ✅ Implemented; OBS's transcript layout **unverified** |
| **15 Announcements**: one list, read/unread with Undo, filter, mark all, bell and Dashboard counts | ✅ Implemented; texts fictional, types observed |
| **16 Account**: fictional read-only profile, language for Login/Help, session time/Extend, Log out | ✅ Implemented; editing and password change **planned / unverified** |
| Toasts with `aria-live`, Undo | ✅ Implemented |
| Accessibility: skip link, landmarks, labels, focus ring, keyboard tabs, dialog focus trap and Esc, meters with ARIA | ✅ Implemented (not formally audited) |
| Turkish UI for the **hub** pages | ❌ Planned: the hub's EN \| TR button only shows a message (pre-login screens are bilingual) |
| Transcript view, past term archives, academic calendar, internship, fees, make-up exams, social transcript… | ❌ Planned (listed in A–Z) |
| Real authentication, real data, notifications by e-mail/push | ❌ Out of scope for a prototype |
| Loading skeletons, network-error states | ❌ Planned (described in 04 §6) |

## Known limitations
- **Fictional data only**, and a fixed demo clock. Attendance limits (theory 30%, practice 20%) and the existence of a per-student ECTS cap are **confirmed by OBS**. The **cap value used in the demo is fictional** and labelled "demo value". Risk cut-offs (70%/90%) and the 2-minute session warning are **design choices**. Window dates, advisor-withdraw, conflict/prerequisite checks, document statuses and grade-code meanings are **unverified** (tagged in the UI).
- Of the real OBS, Registration was seen only with its **window closed**, and Document Request only **before submitting** (01 §2b). The **normal login form, login errors, timeout message and logout** were **not observed**. Those flows are designed from HCI principles and are tagged `unverified`.
- The search uses a hand-made keyword list, not real search. Hub pages are English-only; pre-login pages are TR/EN.
- Mobile tab bar has 5 sections. On phones, *All services* is reached through the footer on every hub page, the Dashboard quick card, or search.
- Accessibility follows WCAG patterns but has **not** been tested with a real screen reader or an automated audit tool.
- State lives in `localStorage` of one browser. Clearing it or using another browser resets the data.
- The prototype has **not been tested with users**. All usability claims are hypotheses for the evaluation phase.

## Demo sign-in safety
- **Password reset (03–05):** only the fake pair `demo.student` / `demo.student@example.com` works; nothing is sent (same CSP); the typed e-mail is cleared; 05 says no e-mail is sent in this demo.
- **Only the fake demo account works** (`demo.student` / `Demo-1234`, shown on the page). Any other input gives the "incorrect" message.
- **Nothing typed is stored or sent:**
  - the form has no action and its submit is cancelled in JavaScript;
  - every pre-login page sets a Content-Security-Policy `form-action 'none'; connect-src 'none'`, so the browser itself blocks any form post or network request;
  - the password field is cleared right after the check, whatever the result;
  - `localStorage` only holds a **true/false "signed in" flag**, the chosen language and the programme type, never a username or password;
  - the S7 hand-off uses a single `sessionStorage` flag, not credentials.
- Every pre-login page shows a dashed **"Demo prototype. Do not enter real credentials."** notice (TR/EN). Page titles say "(demo prototype)", and pages carry `noindex`.
- The page **does not use the university's logo or name** in its title or header ("OBS Student Hub · Version B prototype"), so it can't be mistaken for the real OBS sign-in.
- This is **not real security**: the "sign-in" is a client-side flag for demonstrating flows. Anyone can bypass it by editing `localStorage`. That is acceptable for a prototype and would be wrong in production.
