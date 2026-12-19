# 01: Analysis of the current OBS (as-is)

_Version B (LLM-based design). Observed read-only on 2026-11-24 in a logged-in student session at `obs.fsm.edu.tr`. No forms were submitted, no settings changed, no passwords entered. All personal data seen on screen (name, student number, ID number, GPA, advisor, grades) has been left out of this document on purpose._

## 1. Method and coverage

| Screen | How it was seen | Coverage |
|---|---|---|
| Public landing page (`/`) | Screenshot | Full |
| Student dashboard ("Ana Sayfa") | Screenshot and accessibility tree | Full |
| Side menu (all groups and sub-items) | DOM text extraction (labels only) | Full list, last group cut off |
| Menu search ("Menüde Ara…") | Typed two search terms | Partial |
| Weekly timetable ("Ders Programı") | Screenshot, term dropdown options | Full |
| Exam calendar ("Sınav Takvimi") | Screenshot | Full |
| Grade list ("Not Listesi") | Screenshot (layout only, no values recorded) | Partial: a modal covered it |
| Second tab / re-entry | Screenshot | Full (see P-14, P-15) |
| **Session 2 (2026-11-24 ~12:15 +03, human-opened tab, Prompt 2)** | | |
| Dashboard (again) | Screenshot | Full |
| Attendance ("Devamsızlık Durumu") + one ⓘ detail | Screenshot, zoom | Full |
| Course Registration ("Ders Kayıt"), closed-window state | Screenshot, zoom, options dropdown opened and closed, one "Diğer Bilgiler" popup | Full for the closed state |
| Document Request ("Belge Talebi") | Screenshot, zoom, dropdown options read without changing them | Form only, not submitted |
| Public landing page | Screenshot, page text, image alt texts and link targets | Full |
| Student login page | Screenshot | **Only the "multiple login" warning variant** (see P-30) |

**Session 1** ended in a lockout (P-15). **Session 2** (after the human restarted Chrome and logged in themselves) covered Attendance, Course Registration and Document Request. It also ended in the same lockout warning (P-30), after which I stopped.

**Still not observed:**
- Course Registration *while the window is open*: course catalogue, adding or dropping a course, conflict/prerequisite/quota errors, the "Kesinleştir" (finalise) step.
- Add/Drop ("Ders Ekle/Bırak").
- What happens after a document request is submitted (confirmation, status, download).
- Validation errors on the document form (I did not press "Belge Talebi Gönder").
- The normal student login form (only its warning variant was seen).
- The **session-timeout** message (I did not wait for a 60-minute timeout).
- Transcript, Academic Calendar, messages.

## 2. Main screens and navigation (as-is)

**Landing page.** A card with six buttons in two groups, "Önlisans / Lisans / Lisansüstü" and "Formasyon". Each group has *Öğrenci Girişi*, *Akademisyen Girişi* and *Program Sorumlusu*, so there are two identical-looking "Öğrenci Girişi" buttons. There is an English toggle and an advertising banner.

**Shell.** A dark left sidebar with the menu, a top bar showing the term badge, a home icon, an announcements bell with a counter, and the user chip. A session countdown sits bottom-right (about 60:00, and clicking it extends the session). There is also a floating accessibility widget button. Content loads in an **iframe**, so the URL stays `index.aspx?curOp=0` on every page.

**Dashboard.** A green banner reports the number of approved courses for the current term. Eight summary cards follow: identity, programme, enrolment status, duration, course registration, advisor, academic summary, extra info. Below them is a "Hızlı Erişim" (Quick Access) grid of 13 tiles: Genel Bilgiler, Akademik Takvim, Sınav Takvimi, Ders Programı, Ders Kayıt Süreçleri, Dönem Ortalamaları, Transkript, Müfredat Durum, Devamsızlık Durumu, Anketler, Belge Talebi, Yapılacaklar Listesi, Gelen Mesajlar.

**Menu tree.** The menu has 10 or more top-level groups and **about 50 leaf items**:
- *Genel İşlemler* (16): Kullanım Kılavuzu, Özlük Bilgileri, Genel Bilgiler, Akademik Takvim, Danışman Bilgileri, Alınan Dersler, Açılan Bölüm Dersleri, Sınav Takvimi, Ders Programı, Bölüm Ders Programı, Harç Bilgileri, Staj Bilgileri, Genel Duyurular, Mezuniyet Onay Bilgileri, Mezuniyet İlerleme Durumu…
- *Ders ve Dönem İşlemleri* (13): Ders Kayıt, Ders Ekle/Bırak, Bütünleme Kayıt, Dönem Ortalamaları, Not Listesi, Transkript, Transkript Senaryosu, Diğer Belgeler, Müfredat Durum, Müfredat Bilgi Paketi, Staj Başvurusu, Devamsızlık Durumu
- *Form İşlemleri* (3), *Belge Talebi* (1), *İlişik Kesme Talebi* (1), *Sosyal Transkript İşlemleri* (6), *Hazırlık İşlemleri*, *Başvuru İşlemleri* (Mazeret Sınavı, Ek Sınav Başvuru V2, Ek Sınav Başvuru İşlemleri…), *Kullanıcı İşlemleri*

**Timetable.** Has a term dropdown, view toggles (Detaylı / Sade / Yazdır), and a Mon–Sun grid.
**Exam calendar.** Has filters for term, exam type and date, plus a table: exam name, date/time, weight (%), "eligible to sit?" chip, room codes.
**Grade list.** Has a term dropdown, a "Özet Not Durumu" tab, and a legend of grade codes in red and blue text.

## 2b. Session 2 observations (2026-11-24, Prompt 2)

_Only what was visible on screen. Personal values (courses taken, totals, instructor and advisor names, status values) are left out._

### Dashboard (again)
- This time the top-bar term badge read **"2026-2027 Güz Dönemi"** (Fall, the current term), and the registration summary card showed a different state from session 1 (same day), when the badge read *Bahar* (Spring). The same screen showed different term states in two sessions (P-32).

### Attendance ("Devamsızlık Durumu")
- **Layout:** a term dropdown (defaulted to the current Fall term this time), then a table with columns *Ders Kodu, Ders Adı, T+U, Krd, Snf, Program, Toplam Devamsızlık Saati*, and an ⓘ icon at the end of each row.
- **Values in "Toplam Devamsızlık Saati":** either the text **"Yoklama Girişi Yapılmamış"** (attendance not entered) or a raw string such as **"[Teorik:N] [Uygulama:M]"** (theory/practice hours missed).
- **No limit, percentage, remaining hours or risk level** appears in the table.
- **ⓘ opens a modal "Bilgi"** with text like: *"Toplam 12 Hafta (… Saat).\nTeorik Toplamı: … Saat, Devamsızlık Oranı (%30)/… Saat.\n Uygulama Toplamı … Saat, Devamsızlık Oranı (%20)/… Saat."* (the hour figures belong to one of the account's own courses and are left out) The **literal "\n" characters are shown on screen**. Observed rules: **theory absence limit 30%, practice (lab) absence limit 20%, counted separately**, with the allowed hours given per course.

### Course Registration ("Ders Kayıt"), registration window closed
- Opening the page shows a **blocking modal "Uyarı"**: *"… Akademik takvime göre, Ders Kayıt işlemleri 18.09.2026 17:00 tarihinde kapatılmıştır(!)."* The **same text is repeated** in a red banner at the top of the page.
- **Header row:** "Ders Kayıt" (collapsible) and a **"Ders Kayıt Seçenekleri"** dropdown containing only navigation shortcuts: *Ders Programı, Bölüm Ders Programı, Müfredat Durumu, Ders Kayıt Geçmişi, Yazdır, Ders Kayıt Mesajları*.
- **Status lines:** *"Mali Uygunluk Durumu"* (financial eligibility), then a box **"Ders Kayıt Durumu"** with two fields: **"Öğrenci Kesinleştirme Durumu"** (student has finalised) and **"Danışman Onay Durumu"** (advisor approval). Registration is a **two-step process: the student finalises, then the advisor approves.**
- **"Seçilen Dersler" table** with columns *Şb., Ders Kodu, Ders Adı, Z/S, T+U, Krd, AKTS, Snf, Alış, Aç.Neden*, plus a **"Diğer Bilgiler"** button per row.
  - *Z/S* is shown as a red "Z" (zorunlu, compulsory) or a green "S" (seçmeli, elective).
  - One row had a pink background, with no legend explaining it.
  - None of the abbreviations is explained on screen.
- **Footer totals:** *Kredi x/N*, *AKTS x/N* followed by the rule that set the cap, in the form *"(Genel Ort. … ve Sınıfı … Olduğundan Alınabilecek en fazla AKTS: N)"*. So the **ECTS cap depends on GPA and class year**. Also shown: *Saat* (hours) and *Ders Sayısı* (number of courses). **All totals are printed in red**, even when within limits.
- **"Diğer Bilgiler" popup:** faculty/department/programme of the course, **"Dersin Kontenjan Durumu"** (quota as taken/total), lecturer(s), **course language**, **teaching mode** (e.g. remote). It shows no time slots and no prerequisites.
- **Not visible in closed state:** any course catalogue, Add/Drop controls, or "Kesinleştir" button.

### Document Request ("Belge Talebi")
- Opening the page shows a **blocking modal "Duyuru"**: student and transcript documents can be obtained **in Turkish and English, e-signed, through OBS**; *"the first four documents"* in the list are for associate/bachelor students, and items marked *Enstitü* are for graduate students.
- **Form fields (label → control):**
  - *Dönem* → dropdown with **one** option (current term)
  - *Belge Türü* → dropdown with **12 options**: Öğrenci Belgesi Yeni · Hazırlık Transkript Belgesi · Hazırlık Transkript Belgesi (İngilizce) · Öğrenci Belgesi Yeni (İngilizce) Karekod · Transkript Belgesi Yeni · Transkript Belgesi Yeni (İngilizce) Karekod · four "(Ens)" graduate variants · Arapça Hazırlık Transkript Belgesi
  - *Belge Tipi* → dropdown with **one** real option: "Elektronik imzalı" (after "Seçiniz")
  - *Talep Eden Kurum Adı* (requesting institution) → text, max 70 characters, no hint
  - *Talep Nedeni* (reason) → text, max 100 characters, no hint
  - Button **"Belge Talebi Gönder"** (grey, low emphasis)
- **Required fields are not marked.** Character limits are not shown.
- **Below the form:** the text **"Belge Yok"** (no documents). This is the only sign of a request history or download area.
- The list order **does not match the modal's guidance**: of the "first four" items, two are preparatory-school transcripts, and the regular transcript is 5th.

### Public landing page
- Page title **".:: Bilgi Sistemleri ::."**.
- A card with the university name, an "English" toggle (a postback link), and two groups ("Önlisans / Lisans / Lisansüstü", "Formasyon"), each with *Öğrenci Girişi / Akademisyen Girişi / Program Sorumlusu*. The two "Öğrenci Girişi" buttons lead to **different systems** (`/oibs/std/` vs `/foroibs/std/`).
- **Promotional banner:** an image whose alt text is only "Duyuru görseli". The text inside the image is not available to screen readers. There is a zoom button.
- Accessibility check: **5 links/buttons have no accessible name**.

### Login page and "already logged in" message
- From the landing page, clicking the first "Öğrenci Girişi" **in the same, only OBS tab, during an active session** opened `oibs/std/login.aspx` showing:
  - **"UYARI!! Aynı tarayıcıdan birden fazla giriş yapılamaz. Lütfen tüm açık tarayıcıları kapatın ve tarayıcınızı yeniden başlatın."**
  - an "E-Devlet İle Giriş" option
  - a "Sayfayı Yenile" button
  - a "Duyurular için tıklayınız" link
  - the English toggle
- **No username/password fields were visible** in this state. I clicked nothing on it and stopped browsing.
- In session 1, the same click path had returned to the dashboard. The behaviour is **not consistent**.
- **Session-timeout message: not observed.** The only timeout-related UI seen is the countdown in the bottom-right corner with the tooltip "Kalan oturum süresi — uzatmak için tıklayın".

### Confirmed vs. contradicted design assumptions (for Version B)
| Assumption in prototype | What OBS shows | Consequence |
|---|---|---|
| Registration = submit → advisor approves | ✔ Confirmed: "Öğrenci Kesinleştirme" + "Danışman Onay" | Keep the timeline (D-10B) |
| Documents can be e-signed PDFs in TR/EN | ✔ Confirmed ("Elektronik imzalı", "Karekod", İngilizce) | Keep |
| Single 30% attendance limit | ✘ **Theory 30% and practice 20%, counted separately** | Update D-08B / prototype |
| Fixed 30 ECTS cap | ✘ **Cap varies with GPA and class year** (value not recorded) | Update D-09B: show the student's own cap and its reason |
| Printed pickup option for documents | ✘ Only "Elektronik imzalı" offered | Remove or mark as planned |
| Purpose dropdown for certificate | ~ OBS uses free text "Talep Eden Kurum Adı" + "Talep Nedeni" | Adapt the form |

## 3. Usability problems found (P-xx)

Severity uses Nielsen's 0–4 scale.

| ID | Where | Problem | Principle violated | Sev. |
|---|---|---|---|---|
| P-01 | Timetable, Grade list | **The wrong term is selected by default.** Both pages open on the *next* term (2026-27 Spring), which has no data, instead of the current Fall term. The timetable opens with a blocking modal, "Ders programı tanımlı değil" (no schedule defined), and then shows an empty grid with no explanation. | System/real-world match, cognitive load | 4 |
| P-02 | Shell vs. dashboard | **Contradictory term indicators.** The top-bar badge says "2026-2027 Bahar Dönemi" (Spring) while the dashboard banner talks about Fall 2026-2027. The exam calendar defaults to Fall but the timetable defaults to Spring. | Consistency, visibility | 3 |
| P-03 | Term dropdowns | **The term list is not in order.** It runs 26-27 Spring, 25-26 Fall, 25-26 Spring, 25-26 Summer, 26-27 Fall, so the current term is *last*. | Recognition, consistency | 2 |
| P-04 | Empty states | Empty data shows as a modal plus a blank page. It doesn't say *why* or *when* data will appear, and doesn't link to the right term. | Feedback, error recovery | 3 |
| P-05 | Menu | About 50 items in admin-centred groups ("Genel İşlemler" = "general operations"). Related things are split: *Sınav Takvimi* is under General but *Not Listesi* is under Course & Term; "Belge Talebi" is a group holding one item of the same name; three near-duplicate exam-application items exist ("Ek Sınav Başvuru V2"). | Recognition over recall, cognitive load | 3 |
| P-06 | Dashboard | **The dashboard shows data but not actions or deadlines.** The cards repeat static identity data (ID, faculty printed twice, "Ek Akademik Bilgiler: **-1**", a raw value). Nothing answers "what do I have today / what's due / what changed?" | Visibility, cognitive load | 3 |
| P-07 | Dashboard / Quick Access | Quick Access tiles duplicate menu items with different names ("Ders Kayıt Süreçleri" vs. "Ders Kayıt"). | Consistency | 2 |
| P-08 | Grade list | **An interruptive modal** (a data-privacy notice about surveys) pops up on the grades page and has nothing to do with grades. | User control, cognitive load | 2 |
| P-09 | Grade list | The meaning of grade codes is explained in a long block of red and blue text (colour-coded meaning), not inline where the codes appear. | Accessibility (colour only), recognition | 2 |
| P-10 | Exam calendar | Past and upcoming exams look the same. There's no "next exam", no countdown, no add-to-calendar, and rooms appear as raw code lists ("[T-H309] Amfi,[T-H310]…") with no building or map. | Visibility, real-world match | 2 |
| P-11 | Navigation | Because of the iframe, the **URL never changes**: no deep links, the browser Back button leaves the system, and pages can't be bookmarked or shared (for example "send me the exam calendar link"). | User control, real-world match | 3 |
| P-12 | Accessibility | The menu and top-bar links have **no accessible names** (the accessibility tree shows 9 or more unnamed `link` elements). Many labels are very small grey text on white. An overlay widget stands in for built-in accessibility. | Accessibility | 3 |
| P-13 | Language | Text-encoding error in the menu ("Duyuru/Mesaj **Arivi**" for *Arşivi*). Labels mix Turkish and English. Labels use institutional jargon ("İlişik Kesme", "Transkript Senaryosu", "AGNO") with no explanation. This matters for international students. | Familiar language | 2 |
| P-14 | Multi-tab | **Only one tab is allowed.** Opening OBS in a second tab gives "Otomasyon başka bir sekmede açık…" (already open in another tab, close this one). Students can't compare the timetable and registration side by side. | User control, flexibility | 3 |
| P-15 | Session recovery | After that, re-entering from the landing page shows **"UYARI!! Aynı tarayıcıdan birden fazla giriş yapılamaz. Lütfen tüm açık tarayıcıları kapatın ve tarayıcınızı yeniden başlatın"**, which tells the user to close *all browsers* and restart. The recovery is disproportionate, the message is all-caps and alarming, and it blames the user. | Error recovery, familiar language | 4 |
| P-16 | Landing | Two identical "Öğrenci Girişi" buttons (degree vs. pedagogical-formation students) are told apart only by a small heading. | Error prevention | 2 |
| P-17 | Session | The session timer is small and in a corner. No warning before it expires was observed. | Visibility, error prevention | 2 |
| P-18 | Menu search | **Positive:** the search ignores diacritics ("sinav" finds "Sınav"). **But** it only matches labels: "not" finds the Grade List but not Transcript or Semester Averages, and English words or synonyms don't work. | Recognition over recall | 1 |
| P-19 | Attendance | The table shows only raw missed hours ("[Teorik:N] [Uygulama:M]"). **The limit, remaining hours and risk are hidden** behind an ⓘ modal per course, so students can't see who is close to failing. | Visibility, cognitive load | 3 |
| P-20 | Attendance ⓘ | The modal shows **literal "\n" escape characters**. It explains two different limits (theory 30%, practice 20%) in one run-on line. | Familiar language, aesthetic/clarity | 2 |
| P-21 | Attendance | "Yoklama Girişi Yapılmamış" (attendance not entered) is ambiguous. It looks like an error or a zero, and doesn't say that the *instructor* hasn't entered attendance yet. | Familiar language, feedback | 2 |
| P-22 | Registration | The closed-window message appears **twice** (blocking modal + red banner), with "(!)". It does not say when the next window (add/drop) opens or what the student can do now. | Feedback, error recovery | 2 |
| P-23 | Registration | **Unexplained abbreviations** (Şb., Z/S, T+U, Krd, AKTS, Snf, Alış, Aç.Neden). Z/S is shown with red/green colour. A row is highlighted pink with **no legend**. | Recognition over recall, accessibility (colour-only meaning), familiar language | 3 |
| P-24 | Registration | **All totals are red**, even when within limits. Red stops working as a warning signal. The cap rule is a long run-on sentence in the same red. | Visibility, consistency | 2 |
| P-25 | Registration | Key course facts (quota, teaching mode, language) sit in a per-row "Diğer Bilgiler" popup. The selected-course table shows no day/time. | Visibility, cognitive load | 2 |
| P-26 | Document request | **12 document types with inconsistent names** ("Yeni", "Karekod", "(Ens)", "Enstitü Öğr. İçin" vs "Enstitü Öğrencileri İçin"). The modal's "first four are for undergraduates" **does not match the list order**. | Familiar language, consistency, error prevention | 3 |
| P-27 | Document request | "Belge **Türü**" vs "Belge **Tipi**" are near-identical labels. "Belge Tipi" and "Dönem" each have only one real option but must still be handled. Required fields aren't marked. Free-text limits (70/100 characters) aren't shown. There are no hints. | Error prevention, familiar language, cognitive load | 2 |
| P-28 | Document request | The history area shows only **"Belge Yok"**. It doesn't explain where requested documents, their status or downloads will appear. (After-submit behaviour: not observed.) | Visibility, feedback | 2 |
| P-29 | Several pages | **A modal on page entry is a recurring pattern** (Timetable, Grade list, Registration, Document request). Each must be dismissed before the page can be used, and some repeat what is already on the page. | User control, cognitive load | 3 |
| P-30 | Login / session | A normal navigation in the **single allowed tab** (landing page → "Öğrenci Girişi" during an active session) triggers "UYARI!! … birden fazla giriş yapılamaz … tarayıcınızı yeniden başlatın". In session 1 the same path worked. The user can't predict what triggers the lockout, and the recovery is to restart *all browsers*. | Error prevention, error recovery, consistency | 4 |
| P-31 | Landing page | Vague page title ".:: Bilgi Sistemleri ::."; promo banner text is locked inside an image (alt "Duyuru görseli"); 5 unnamed links/buttons; two identical "Öğrenci Girişi" buttons go to different systems (extends P-16). | Accessibility, error prevention | 2 |
| P-32 | Dashboard | The term badge and registration summary card showed **different states in two sessions on the same day** (Spring badge vs Fall badge, with different registration-card values). Users can't trust the summary. | Consistency, visibility | 2 |

### What works (keep)
- The menu search box and its diacritic-insensitive matching.
- The "eligible to sit the exam?" chip in the exam calendar: useful status at a glance.
- The session-extend control (but it should be more visible).
- The dashboard banner pattern (a single status sentence) is a good idea; it needs to be about things the student can act on.
- *(Session 2)* Registration status is split into **student finalisation** and **advisor approval**, which is clear and matches students' mental model.
- *(Session 2)* The attendance ⓘ gives exact per-course limits in hours. The data exists; it just needs to be shown in the table.
- *(Session 2)* E-signed documents with a QR verification code ("Karekod") in Turkish and English, self-service.
- *(Session 2)* The ECTS cap is shown **with the reason** it applies to the student. A good idea, presented poorly (P-24).

## 4. Key insight

OBS is organised around **administrative modules** (the database's view), not around **student questions**: "Where do I need to be today?", "Did my grade come in?", "Am I close to failing on attendance?", "Is my registration done?", "Where is my document?". Every one of those questions needs the student to remember which module holds the answer, then pick the right term (P-01, P-03), and the system punishes ordinary browser behaviour (P-11, P-14, P-15).
