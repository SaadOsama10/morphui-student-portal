# 03: HCI rationale: alternative directions and choice

## 1. Three alternative design directions

### Direction 1: "Clean Reskin" (keep the structure, fix the surface)
Keep OBS's module menu and pages exactly as they are. Add a modern visual style, fix the term defaults and ordering, add labels, rename duplicates, and replace modals with inline messages.
- *Pro:* cheapest; no relearning for current users; low organisational risk.
- *Con:* the core problem stays. Students still have to know which of about 50 admin modules answers their question. The dashboard still has no "today" view.

### Direction 2: "Student Hub" (task-centred re-architecture)
Rebuild the information architecture around **student questions**, with five primary sections: **Today · Courses · Grades · Registration · Documents**. Home becomes an actionable "Today" feed (classes, next exam, deadlines, what's new, attendance alerts). A **global search / command palette** with synonyms covers everything, and an **"All services A–Z"** page keeps the long tail reachable. Status timelines are used for anything with a process (registration, documents).
- *Pro:* answers the top tasks in 0–2 taps; status is visible; works on mobile.
- *Con:* bigger change, so current users must relearn where things are (reduced by search and the A–Z page). It needs data integration (what's new, attendance thresholds).

### Direction 3: "Ask OBS" (conversational assistant first)
The home screen is a chat box: "When is my next exam?", "Request a student certificate in English". The assistant answers with cards and runs the forms.
- *Pro:* the most natural language; zero menu learning; strong for international students with translation.
- *Con:* weak **visibility** (the user can't see what's possible). Hallucination and trust risk for official data such as grades or registration. Poor **error prevention** for high-stakes transactions. Hard to make accessible and consistent. Recall is needed (the user must know what to ask).

## 2. Evaluation against the HCI principles

Scale: ++ strong · + good · 0 neutral · − weak · −− poor. "Why" gives the main reason.

| Principle | D1 Reskin | D2 Student Hub | D3 Ask OBS | Why |
|---|---|---|---|---|
| Visibility & feedback | + | **++** | − | D2 puts status, deadlines and changes on Home; D3 hides the system behind a text box |
| Consistency | + | **++** | 0 | D2 has one five-section nav and one naming scheme; D1 keeps the inconsistent groupings; LLM answers in D3 vary in format |
| Recognition over recall | − | **++** | −− | D1 keeps "remember which module"; D2 offers cards, nav and searchable synonyms; D3 is pure recall (what do I type?) |
| Error prevention & reversal | + | **++** | −− | D2 has a basket with live validation, review steps and undo; D3's free-text transactions are error-prone and hard to review |
| Familiar language | 0 | **+** | ++ | D3 is best at natural language; D2 uses plain labels plus glosses; D1 keeps jargon |
| Accessibility | + | **++** | − | D1/D2 can meet WCAG with semantic HTML; chat UIs are harder with screen readers (dynamic streaming content) |
| Cognitive load | − | **++** | + | D2 shows only what is relevant now; D1 keeps about 50 menu items |
| User control & freedom | + | **++** | − | D2 offers deep links, Back, undo and cancel pending requests; D3 conversation state is fragile |
| System / real-world match | 0 | **++** | + | D2 maps to the student's week (today, this week, deadlines); D1 maps to the database |
| **Score (++=2, +=1, 0=0, −=−1, −−=−2)** | **3** | **17** | **−3** | |

Non-principle factors: implementation cost (D1 low, D2 medium, D3 high, plus ongoing AI risk); trust and legal risk for official data (D3 high).

## 3. Decision

**Chosen: Direction 2, "Student Hub"**, with two ideas borrowed:
- from **D1**: keep every existing function reachable ("All services A–Z") and keep the good parts of OBS (diacritic-insensitive search, the "eligible to sit exam" chip, session extend);
- from **D3**: the search accepts **natural phrases and synonyms in TR/EN** ("grades", "notlarım", "certificate"), but results are always **deterministic links to real screens**, never generated answers.

**Justification.** The analysis (01) showed that OBS's deepest problems are structural (module-centred IA, wrong defaults, no status visibility, hostile recovery), not cosmetic, so D1 can't reach the priority tasks' goals. D3 scores best on language but fails the principles that matter most for **high-stakes, official** tasks (error prevention, visibility, trust). D2 scores highest on 8 of 9 principles and directly supports all five priority tasks within ≤ 2 taps (R-21B).

**Risks of the choice, and how they are reduced.**
| Risk | Mitigation |
|---|---|
| Existing users can't find familiar items | Global search includes the old OBS labels as synonyms; an A–Z page; transition labels like "Grades (formerly *Not Listesi*)" |
| Home feed gets crowded | Max 3 "Needs attention" items, the rest collapse; items ordered by deadline |
| Limits differ by course and component (attendance: theory 30% / practice 20%; ECTS cap per student from GPA and class year) | Show the limits OBS provides, never hard-coded; the label states the rule *(revised after session 2)* |

## 4. Rejected alternatives (summary)
- **D1 Reskin**, rejected: it fixes symptoms (P-01…P-04, P-12, P-13) but not the cause (P-05, P-06). The top tasks would still take 3–5 clicks and term switching.
- **D3 Ask OBS as primary UI**, rejected: low visibility and recognition, hallucination risk on grades and registration, hard to make WCAG-compliant. Kept only as the synonym search idea.
- **A native mobile app only** (briefly considered), rejected: excludes desktop use during registration (wide timetables). A responsive web app covers both.

## 5. Pre-login scope: sign-in, lockout, timeout, sign-out (added for Prompt 8)

**Evidence base.** Observed in 01:
- the landing page: vague title ".:: Bilgi Sistemleri ::.", banner text only inside an image, 5 links/buttons with no accessible name, and two identical "Öğrenci Girişi" buttons leading to different systems (P-16, P-31);
- the "already logged in" warning, whose recovery is to restart all browsers, and which even fires inside the single allowed tab (P-14, P-15, P-30);
- the session countdown (P-17);
- an "E-Devlet İle Giriş" option.

**Not observed:** the normal login form, its validation and wrong-credential errors, the session-timeout message, and the logout control. Everything designed for those is marked **⚠ unverified** and derived from HCI principles and WCAG 2.2, not from OBS behaviour (assumptions A-35B…A-42B in 02 §5).

### 5.1 Sign-in entry: alternatives
| | P1 "Tidy two-step" | **P2 "One sign-in page"** | P3 "e-Devlet only" |
|---|---|---|---|
| Idea | Keep the landing page with 6 buttons; fix titles, labels and alt text; the login page stays separate | Landing and login merged: one student sign-in with a labelled programme-type choice (remembered), password form + e-Devlet button side by side, TR/EN toggle | Remove passwords; sign in only through e-Devlet SSO |
| Visibility & feedback | + | **++** (choice and both methods visible on one screen) | + |
| Consistency | 0 | **+** | + |
| Recognition over recall | − (still two identical "Öğrenci Girişi") | **++** (options say what they mean) | + |
| Error prevention & reversal | − (wrong system is easy to pick) | **++** (choice explained, remembered, changeable) | + |
| Familiar language | 0 | **+** | + |
| Accessibility | + | **++** | − (depends on an external site we can't control; ⚠ unverified accessibility) |
| Cognitive load | − | **+** | ++ |
| User control & freedom | 0 | **+** | −− (international students without e-Devlet access would be excluded ⚠ unverified) |
| System/real-world match | 0 | **+** | + |
| **Score** (++=2 … −−=−2) | **−1** | **13** | **5** |

### 5.2 "Already signed in" conflict: alternatives
| | C1 "Hard block" (today) | **C2 "Explain and take over"** | C3 "Allow parallel sessions" |
|---|---|---|---|
| Idea | Keep OBS's block and its "restart your browser" message, just reworded | Tabs and navigation in the same browser share one session, so they never trigger the block. A real conflict (another device or browser) shows an explanation plus "Continue here (sign out the other session)" / "Cancel" | Several sessions at once, with a "your active sessions" list |
| Visibility & feedback | − | **++** | + |
| Consistency | − (fires unpredictably, P-30) | **++** | + |
| Recognition over recall | 0 | **+** | + |
| Error prevention & reversal | −− (no recovery) | **++** (one click; Cancel keeps the other session) | + |
| Familiar language | − | **+** | + |
| Accessibility | 0 | **+** | + |
| Cognitive load | − | **+** | 0 (session list to manage) |
| User control & freedom | −− | **++** | ++ |
| System/real-world match | − | **+** (like banking apps) | + |
| **Score** | **−9** | **13** | **9** |

C3 scores well but may break a one-session **security policy** whose reason is unknown (A-38B, ⚠ unverified). C2 keeps that policy possible while removing the "restart your browser" dead end.

### 5.3 Timeout and sign-out: alternatives (short)
- **Timeout:**
  - E1, silent redirect to the login page: the user doesn't know why it happened, and the page they were on is lost.
  - **E2, an "expired" page with the reason, "drafts saved", and sign-in that returns to the same page.** Chosen: it gives feedback and recovery and keeps the user in control. Builds on the 2-minute warning (D-13B).
- **Sign-out:**
  - L1, instant sign-out with no feedback: risky on shared PCs, and the user can't tell it worked.
  - L3, always confirm: confirmation fatigue, and users learn to click "yes" without reading.
  - **L2, confirm only when unsaved or unfinalised work would be lost, then a "You're signed out" page.** Chosen: it prevents errors without adding friction when there is nothing to lose.

### 5.4 Decision for the pre-login scope
**P2 + C2 + E2 + L2.** These fit the main direction (D2 Student Hub):
- a single, clear entry (recognition over recall);
- recovery paths instead of dead ends (error prevention and reversal, user control);
- plain bilingual messages (familiar language).

Accessibility is a hard constraint, not a trade-off:
- visible labels;
- visible focus;
- errors tied to their fields;
- show/hide password;
- `autocomplete` and paste for password managers;
- a TR/EN toggle;
- **no cognitive tests** (no CAPTCHA, no memory puzzles), per WCAG 2.2 SC 3.3.8.

**Rejected:**
- P1, because it keeps P-16's error trap.
- P3 as the *only* method, because it excludes users who can't use e-Devlet. It stays as an *option* (R-37B).
- C1, because it is the observed failure itself.
- C3, because of the possible security-policy conflict. It is recorded as future work, if the university confirms there is no such policy.
- Adding a CAPTCHA "for security", because it fails SC 3.3.8 and is not needed for the threat model we know of.

## 6. Password reset: 03 Forgot password · 04 Forgot password error · 05 Reset link sent (added for Prompt 17)

**Evidence base.** OBS's real reset flow was **not observed**. On the observed login (warning) page the only alternative route was "E-Devlet İle Giriş" (01 §2b). Everything below comes from HCI principles and security practice and is labelled **⚠ unverified** where it assumes OBS behaviour (A-43B…A-49B).

### 6.1 Alternatives for the "unknown account" case
| | F1 "Always says sent" | F2 "Account not found" | **F3 "Two details, generic mismatch"** |
|---|---|---|---|
| Idea | One field; every request goes to 05 "If an account exists, a link was sent" | One field; an unknown username gets "No account with this number" | Student number + registered e-mail; if the pair doesn't match, one message: "We couldn't verify these details", without saying which detail is wrong or whether an account exists |
| Visibility & feedback | − (a typo looks like success) | ++ | **+** |
| Consistency | 0 | + | **+** |
| Recognition over recall | + | + | **0** (needs the registered e-mail; a hint explains which one) |
| Error prevention & reversal | − (typos go unnoticed; the student waits for a mail that never comes) | + | **+** (format checks + mismatch message) |
| Familiar language | + | + | **+** |
| Accessibility | + | + | **+** |
| Cognitive load | ++ | ++ | **+** |
| User control & freedom | − | + | **++** (recovery paths: e-Devlet, help, back to Login) |
| System/real-world match | + | + | **+** |
| **Score** | **3** | **11** | **9** |
| **Security (hard constraint)** | ✅ no account enumeration | ❌ **reveals which accounts exist** | ✅ doesn't reveal whether an account exists |

### 6.2 Decision
**F3.** F2 scores highest on usability but fails the security constraint: it lets anyone test which student numbers exist. Like accessibility, security is treated as a constraint, not a trade-off. F1 is secure but gives no feedback on typos. F3 keeps the security and still catches mistakes. Its recovery paths (e-Devlet, which is confirmed in OBS; help desk; back to Login) give the user control when they can't remember the registered e-mail.

**Also decided:**
- 04 is a **state of 03** (same page, title "Forgot password error"), like 02 Login error, so the typed username is kept.
- 05 says plainly that **no e-mail is sent in this demo**, uses a **masked** address, and offers **resend with a 30 s cooldown**.
- **Back to Login** appears on every screen and keeps the page the student was going to.

**Rejected:**
- F2 (account enumeration).
- F1 (silent typos).
- A CAPTCHA on the reset form (fails WCAG 2.2 SC 3.3.8, as in §5).
- Security questions (memory test, weak security).
- An SMS code (OBS phone data not observed; it would add an unverified channel).
- Designing the "set a new password" screen. It is not one of Version A's screens and was not requested.

## 7. Help, Transcript, Announcements, Account (added for Prompt 18)

**Evidence base (01):**
- **Observed:** menu labels *Kullanım Kılavuzu, Transkript, Transkript Senaryosu, Duyuru/Mesaj Arşivi, Genel Duyurular, Özlük Bilgileri, Genel Bilgiler, Kullanıcı İşlemleri*; announcement **pop-ups on page entry** (P-08, P-29); e-signed TR/EN document delivery; the 60-minute session timer; the single-session rule.
- **Not observed:** the content of any of these screens. Those parts are tagged ⚠ unverified (A-50B…A-56B).

### 7.1 Announcements: how notices reach the student
| | N1 Keep pop-ups, add "don't show again" | N2 Dashboard banner only | **N3 One list + unread count** |
|---|---|---|---|
| Visibility & feedback | + | + | **++** (count on the bell and Dashboard; unread marked) |
| Consistency | − | + | **++** |
| Recognition over recall | 0 | − (old notices disappear) | **++** (history kept, filter) |
| Error prevention & reversal | − | 0 | **+** (Undo on read/unread) |
| Familiar language | 0 | 0 | **0** |
| Accessibility | −− (focus stolen on entry) | + | **++** (unread by text + dot + border, not colour alone) |
| Cognitive load | −− (blocks the task) | + | **+** |
| User control & freedom | − | 0 | **++** (read when I choose) |
| System/real-world match | 0 | + | **+** (like an inbox) |
| **Score** | **−6** | **4** | **13** |
**Chosen: N3.** It removes P-29 at its root: nothing interrupts on entry, and nothing gets lost.

### 7.2 Help: what kind of help
| | H1 Static FAQ page | H2 Chat assistant | **H3 Searchable topics that link to the fixing screen** |
|---|---|---|---|
| Visibility & feedback | + | − | **++** |
| Consistency | + | 0 | **+** |
| Recognition over recall | + | −− (must know what to ask) | **++** (browse or search, TR/EN synonyms) |
| Error prevention & reversal | 0 | − (may give wrong official info) | **+** (answers only state observed/built behaviour) |
| Familiar language | + | ++ | **++** (TR/EN) |
| Accessibility | + | − | **+** |
| Cognitive load | 0 | + | **+** |
| User control & freedom | 0 | + | **+** |
| System/real-world match | + | + | **+** |
| **Score** | **6** | **0** | **12** |
**Chosen: H3.** It's the same reasoning that rejected the conversational direction D3 in §1: official information must not be generated.

### 7.3 Transcript and Account: short decisions
- **Transcript.** Shown as an *unofficial view* of data. The only route to an *official* copy is the observed e-signed TR/EN Document request, reused instead of creating a second request form.
  - **Rejected:** a "graduation progress" or pass/fail summary, because no such rules were observed ("do not invent rules"); a downloadable PDF from this page, which could be confused with an official document.
- **Account.** A read-only profile with fictional data; one language setting shared by the Login and Help screens; session time, Extend and Log out in one place.
  - **Rejected:** editable personal fields (OBS's editing rights not observed, A-54B); a password-change form (not observed, A-55B; the built Forgot password route is used instead); showing the real student number format (privacy: fictional "000000 (demo)").
