# Version B (LLM-based design): FSMVU OBS "Student Hub"

HCI group project, **Version B**: designed by an LLM (Claude Opus 5.5, `claude-opus-5-5`) from scratch, independently of the human-designed Version A. Every prompt, step, human decision and limitation is in [`prompt_log.md`](prompt_log.md).

**Privacy:** all data in these files and in the prototype is **fictional**. No name, student number, ID number, grade, GPA, course list, advisor or instructor name from the real OBS account is included (final sweep: Step 15 in the log).

## 1. Index of files

| # | File | Contents |
|---|---|---|
| 1 | [`01_OBS_analysis.md`](01_OBS_analysis.md) | As-is OBS, from two read-only sessions: screens, navigation, **32 usability problems (P-01…P-32)**, what works, confirmed/contradicted assumptions, what was **not observed** |
| 2 | [`02_needs_tasks_requirements.md`](02_needs_tasks_requirements.md) | User groups, needs **U-01B…U-29B**, priority tasks **T-01B…T-12B**, requirements **R-01B…R-47B**, **assumption register A-01B…A-56B** (confirmed / contradicted / unverified / design choice) |
| 3 | [`03_HCI_rationale.md`](03_HCI_rationale.md) | 3 design directions scored on 9 HCI principles → **"Student Hub"** chosen; §5 pre-login alternatives (sign-in entry, session conflict, timeout, sign-out) and decision |
| 4 | [`04_conceptual_design.md`](04_conceptual_design.md) | Design decisions **D-01B…D-31B**, information architecture (incl. "Before sign-in"), task flows T-01B…T-12B, 4 usage scenarios, annotated wireframes and descriptions S0–S15, states/errors/feedback/recovery table |
| 5 | [`05_prototype_README.md`](05_prototype_README.md) | How to run the prototype, test script, **implemented vs planned**, known limitations, demo sign-in safety |
| 6 | [`06_traceability.md`](06_traceability.md) | U/T → R → HCI principle → D → prototype screen → fixed OBS problem → status, with a script-verified coverage check |
| — | [`prompt_log.md`](prompt_log.md) | Model and version, all prompts verbatim with timestamps, step log, human decisions and edits, limitations of using an LLM |
| — | `prototype/` | Clickable HTML prototype (below) |

**Screen names (Version A ↔ Version B):** Version B uses Version A's names (supplied by the human). Version B's own IDs (S0…S15) are unchanged. All 16 are built, plus 4 B-only screens.

| A no. | Version A name | B screen | File |
|---|---|---|---|
| 01 | Login | S0 | `signin.html` |
| 02 | Login error | S0-E (state of S0) | `signin.html` |
| 03 | Forgot password | S10 | `forgot-password.html` |
| 04 | Forgot password error | S10-E (state of S10) | `forgot-password.html` |
| 05 | Reset link sent | S11 | `reset-link-sent.html` |
| 06 | Dashboard | S1 | `index.html` |
| 07 | Schedule | S2 tab | `courses.html#timetable` |
| 08 | Exam calendar | S2 tab | `courses.html#exams` |
| 09 | Grades | S3 | `grades.html` |
| 10 | Attendance | S2 tab | `courses.html#attendance` |
| 11 | Document request | S5 | `documents.html` |
| 12 | Help | S12 | `help.html` |
| 13 | Course registration | S4 | `registration.html` |
| 14 | Transcript | S13 | `transcript.html` |
| 15 | Announcements | S14 | `announcements.html` |
| 16 | Account | S15 | `account.html` |
| B only | All services A–Z · Already signed in elsewhere · Session expired · Signed out | S6 · S7 · S8 · S9 | `services.html` · `already-signed-in.html` · `session-expired.html` · `signed-out.html` |

### Prototype files
| File | Screen |
|---|---|
| `prototype/signin.html` | **01 Login** (S0), with its error state **02 Login error** (S0-E) |
| `prototype/already-signed-in.html` | **Already signed in elsewhere** (S7, B only, pre-login) |
| `prototype/session-expired.html` | **Session expired** (S8, B only, pre-login) |
| `prototype/signed-out.html` | **Signed out** (S9, B only, pre-login) |
| `prototype/index.html` | **06 Dashboard** (S1) |
| `prototype/courses.html` | **07 Schedule · 08 Exam calendar · 10 Attendance** (S2, three tabs) |
| `prototype/grades.html` | **09 Grades** (S3) |
| `prototype/registration.html` | **13 Course registration** (S4: basket, review, finalise, status) |
| `prototype/documents.html` | **11 Document request** (S5: request, track) |
| `prototype/services.html` | **All services A–Z** (S6, B only) |
| `prototype/assets/app.js`, `style.css` | Shared hub shell, fictional data, styles |
| `prototype/forgot-password.html` | **03 Forgot password** (S10), with its error state **04 Forgot password error** (S10-E) |
| `prototype/reset-link-sent.html` | **05 Reset link sent** (S11) |
| `prototype/help.html` | **12 Help** (S12) |
| `prototype/transcript.html` | **14 Transcript** (S13) |
| `prototype/announcements.html` | **15 Announcements** (S14) |
| `prototype/account.html` | **16 Account** (S15) |
| `prototype/assets/prelogin.js`, `guard.js` | Pre-login TR/EN texts and sign-in flag; sign-in guard for hub pages |

## 2. How to open the prototype
1. Double-click **`prototype/index.html`** (plain HTML/CSS/JS, no internet or libraries needed). Opening it straight from a file was not tested; it was tested through a local server:
   ```bash
   python3 -m http.server 8765 --directory prototype
   ```
   then open http://localhost:8765
2. You land on **01 Login** first.
3. Inside the hub, the purple **🧪 Demo controls** button (bottom-right) simulates system events: advisor approval, new grade, absences, session timeout, registration window. Use **↺ Reset all prototype data** before each test session.
4. A step-by-step test script is in [`05_prototype_README.md`](05_prototype_README.md).

## 3. Demo credentials
| | |
|---|---|
| Username | `demo.student` |
| Password | `Demo-1234` |

- These are **fake demo values**, shown on the 01 Login screen (with a *Fill in demo account* button). **Do not enter real credentials.**
- Only this account works; anything else shows the "incorrect" message.
- **Forgot password (03–05):** the demo pair is `demo.student` / `demo.student@example.com` (fake). No e-mail is ever sent.
- Nothing typed is stored or sent: the form never submits, a Content-Security-Policy blocks form posts and network requests, the password is cleared after each try, and only a true/false "signed in" flag is kept in the browser.
- To see the "already signed in elsewhere" page, tick the checkbox under *Demo controls* on 01 Login before signing in.

## 4. What is unverified
The design rests partly on OBS behaviour that was **not observed**. In the prototype these places carry a purple dashed **`unverified`** tag (hover for the reason). The full list, with evidence, is the assumption register in 02 §5.

| Not observed in OBS | Where it matters |
|---|---|
| The normal **login form**, its **validation and wrong-credential errors**, any **attempt limit** | 01 Login / 02 Login error (A-35B…A-37B) |
| **Why** OBS allows only one session | Already signed in elsewhere (A-38B) |
| OBS's **session-timeout message** and **logout** screen | Session expired, Signed out (A-39B, A-41B) |
| Registration with an **open window**: adding/dropping, conflict and prerequisite checks, withdrawing before advisor approval | 13 Course registration (A-07B, A-09B) |
| What happens **after a document request is sent** (statuses, cancelling, lead time); which fields are required | 11 Document request (A-17B, A-20B, A-21B) |
| Consequence of exceeding attendance (e.g. DZ), grade-code meanings, grade-release timing | 10 Attendance, 09 Grades (A-02B, A-24B, A-25B) |
| Window and add/drop **dates** (fictional demo dates), room → building/floor mapping, term length | Several screens (A-14B, A-27B, A-30B) |

| OBS's **password reset** (whether it exists, its fields, e-mail link, link lifetime, attempt limits) | 03 Forgot password, 04 error, 05 Reset link sent (A-43B…A-46B, A-49B) |
| Layout of OBS's **transcript** screen | 14 Transcript (A-50B) |
| How OBS **archives announcements** | 15 Announcements (A-51B) |
| **Contact details** for Student Affairs and IT help; the user guide's content | 12 Help (A-53B, A-56B) |
| Whether students can **edit personal details** or **change the password** while logged in | 16 Account (A-54B, A-55B) |

**Confirmed by OBS** (examples):
- two-step registration (student finalises, advisor approves);
- separate attendance limits, **theory 30% / practice 20%**;
- an **ECTS cap that depends on GPA and class year** (the demo uses a labelled fictional value);
- e-signed TR/EN documents only;
- a 60-minute extendable session;
- the e-Devlet sign-in option;
- the announcement **types** that OBS showed as pop-ups (registration closed, e-signed documents, survey data notice);
- the menu labels behind Help, Transcript, Announcements and Account.

**Design choices, not OBS rules:** the 70%/90% risk cut-offs, the 2-minute timeout warning, and filtering documents by student level.
