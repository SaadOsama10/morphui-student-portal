<div align="center">

# 🎓 MorphUI · OBS Student Hub

**A user-centred redesign of a university student information system (OBS), built as a clickable prototype**

[![Live demo](https://img.shields.io/badge/▶_Live_demo-GitHub_Pages-1f4e8c?style=for-the-badge)](https://saadosama10.github.io/morphui-student-portal/)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![No dependencies](https://img.shields.io/badge/dependencies-none-success?style=for-the-badge)

<img src="assets/index.png" width="85%" alt="Student Hub dashboard"/>

</div>

## Overview

The university's student portal (OBS) spreads everyday tasks such as checking attendance, registering for courses or requesting a document across many separate, inconsistent pages. **MorphUI** was a team project in *Analysis and Design of User Interfaces (HCI)* at Fatih Sultan Mehmet Vakıf University. The team produced two competing redesigns:

| | Version A | **Version B (this repository)** |
|---|---|---|
| Designed by | Team members (human-designed) | An LLM (Claude), directed and reviewed by a human |
| Medium | Figma prototype | Clickable HTML/CSS/JS prototype |
| Evaluated with | Nielsen heuristics + satisfaction survey | Nielsen heuristics + satisfaction survey |

This repository holds **Version B, "Student Hub"**: the full design process from analysis to prototype, plus a complete log of every prompt and human decision.

> 🔒 **Privacy:** every name, grade, course and number in the prototype is **fictional**. No real student data is included.

## ✨ Highlights

- **20 screens** covering 16 shared screen names plus 4 extra states: sign-in, dashboard, schedule, exams, attendance, grades, course registration, documents, transcript, announcements, help, account, session-expired and signed-out
- **Task-first dashboard** with a "Needs attention" panel that surfaces attendance warnings and deadlines
- **4-step course registration** (choose → review → finalise → advisor approval) with an ECTS cap meter and an auto-saved basket
- **Bilingual EN / TR** switch, global search (`Ctrl K`), session timer and Undo toasts
- **🧪 Demo controls** for triggering system events (advisor approval, session timeout, new grade) during usability tests
- Zero dependencies: plain HTML, CSS and JavaScript, with state kept in `localStorage`

## 📸 Screens

| Sign-in | Course registration |
|---|---|
| <img src="assets/signin.png" alt="Sign-in"/> | <img src="assets/registration.png" alt="Course registration"/> |
| **Schedule / exams / attendance** | **Grades** |
| <img src="assets/courses.png" alt="Courses"/> | <img src="assets/grades.png" alt="Grades"/> |

## 🧭 Design process

| # | Document | What it contains |
|---|---|---|
| 1 | [OBS analysis](docs/01_OBS_analysis.md) | The current system: screens, navigation and **32 usability problems** |
| 2 | [Needs, tasks & requirements](docs/02_needs_tasks_requirements.md) | User groups, 29 needs, 12 priority tasks, 47 requirements and an assumption register |
| 3 | [HCI rationale](docs/03_HCI_rationale.md) | 3 design directions scored on 9 HCI principles, and why "Student Hub" won |
| 4 | [Conceptual design](docs/04_conceptual_design.md) | 31 design decisions, information architecture, task flows, scenarios and wireframes |
| 5 | [Prototype guide](docs/05_prototype_README.md) | How to run it, the test script, and what is implemented vs. planned |
| 6 | [Traceability](docs/06_traceability.md) | Need → requirement → principle → decision → screen → fixed problem |
| — | [Prompt log](docs/prompt_log.md) | Every prompt verbatim, plus human decisions, edits and the limits of LLM-based design |

## 🚀 Run locally

```bash
git clone https://github.com/SaadOsama10/morphui-student-portal.git
cd morphui-student-portal
python3 -m http.server 8765 --directory prototype
# open http://localhost:8765/signin.html
```

Sign in with the demo account shown on the page (`demo.student` / `Demo-1234`), or press **Fill in demo account**.

---

<sub>HCI course project (SEN22460E) · Fatih Sultan Mehmet Vakıf University · Fall 2026</sub>
