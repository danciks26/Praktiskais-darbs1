# Study Hub

A multi-page student planner built with plain HTML, CSS and JavaScript.

## Pages
The site has five HTML files, one for each section of the sidebar. Each one holds its tools as tabs, and a link like `work.html#focus` opens a specific tab.


| `overview.html` | Dashboard (live Now / Next lecture card), Timetable, Calendar, Exams (revision plans) |
| `courses.html` | Courses, Attendance, Grades (target calculator), GPA calculator |
| `work.html` | Tasks, Focus timer (logged per course, weekly chart), Habits (streaks) |
| `study.html` | Notes (rich text on ruled paper, pinning, course tags, search), Flashcards (3D flip, decks per course) |
| `app.html` | Settings: export and import JSON, clear or restore sample data, shortcuts |

`index.html` simply redirects to `overview.html`.


- Dark mode and four accent colours
- Command palette: press `/` or `Ctrl+K` to jump to a page or search notes
- Installable offline app (PWA)
- Responsive, keyboard-accessible, respects reduced motion
- All data is stored in `localStorage`

The app ships with demo tasks, notes, flashcards, grades and habits. Open **Settings → Clear sample data** to start fresh, or restore it later.

Edit `js/data.js`: semester dates, `COURSES` (with weekly `slots`), `EXAMS` and holidays. Lectures in the calendar, timetable and dashboard are generated from that file.

- Run: open `overview.html`, or serve the folder (needed for the PWA)
- Test: `npm test`
- Deploy: push to GitHub, then Settings → Pages → `main` branch, root folder

overview / courses / work / study / app .html   one file per section
css/style.css   shared styles
js/common.js    helpers, sidebar, theme, command palette
js/data.js      courses, exams, sample data, event helpers
js/<page>.js    logic for each page
tests/          unit tests for the schedule logic
manifest.json, sw.js, icon.svg   PWA files
```
