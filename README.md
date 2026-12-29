# kelvincard

Free GCSE and A-Level revision with practice questions, hints, worked solutions and printable papers.

Live site: [kelvincard.co.uk](https://www.kelvincard.co.uk)

## Features

- Practice questions across GCSE and A-Level subjects and exam boards
- Senior Maths Challenge, Senior Kangaroo and British Maths Olympiad courses, with our own questions and walkthrough videos for the harder ones
- Hints and worked solutions
- Daily Extreme: a very hard A-Level Maths and Further Maths question each day, with leaderboards
- Animated GCSE and A-Level Maths lessons with a voiceover, subtitles and questions to answer by typing, tapping or speaking
- GCSE Maths Foundation revision courses with real exam dates (mocks to May, and Easter crams), built on what examiners' reports say goes wrong
- Printable practice papers with mark schemes
- 50-mark lesson plans for tutors, with a student sheet and a tutor copy
- Revision roadmaps, ready-made or from a short survey, with topics suggested from your stats
- Your own decks, with custom tags to sort them
- A coin shop with website styles, colour themes, avatars and a bundle
- Decks that fill themselves with questions you got wrong, got half marks on or got right
- A daily heatmap of questions answered, in a colour you pick
- Drawing on questions, with pen colours and an eraser
- Mobile-friendly pages and rendered maths
- No account required to practise

## Run locally

This is a static site. Serve the repository root over HTTP so the browser can load question banks from `questions/`:

```bash
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

## Repository layout

- `index.html` — application and home page
- `question-ink.js` — drawing on questions; change its `?v=` number in `index.html` when you edit it
- `extreme.js` — the Daily Extreme card. Its questions and answers are only in the database: never add them to this public folder
- `questions/` — subject question banks, loaded by subject ID
- `lessons/` — animated lessons: one script per lesson, a shared player, and sound made by `lessons/tools/voice.py`
- `courses/` — dated revision courses and examiners' tips, built by `courses/make.mjs`. Change the exam dates there each year
- `courses/paths/` — the order of topics on Learn, built by `node courses/build-paths.mjs`
- `papers/` — ready-made full papers. The competition ones (`comp-maths-…`) must only use original questions: UKMT past papers are under copyright. Competition dates are worked out in `path.js` (`defaultExam`), so check them each year
- `privacy.html` and `terms.html` — legal pages
- `CNAME` — custom domain for GitHub Pages
- `ads.txt` — advertising publisher declaration

When editing a question bank, increment `QUESTIONS_VERSION` in `index.html` so browsers fetch the updated data. Active banks are listed in `SUBJECTS` and their filenames match their subject IDs. Keep published question IDs and topic names stable because saved progress and decks use them.

The six untiered GCSE science banks in `questions/` preserve older question content. The site uses the Foundation and Higher banks.

## Contact

Questions, bug reports or suggestions: [kelvincardsupport@gmail.com](mailto:kelvincardsupport@gmail.com)

Built by Kelvin Brown, Engineering Science, University of Oxford.

## Licence

© 2026 Kelvin Brown. All rights reserved. Question content is original and written in the style of exam board papers; it is not affiliated with or endorsed by AQA, Edexcel or OCR.
