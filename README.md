# kelvincard

**Free GCSE and A-Level revision, with practice questions, hints, worked solutions and printable papers.**

🌐 Live site: [kelvincard.co.uk](https://www.kelvincard.co.uk)

---

## About

kelvincard is a free revision platform for GCSE and A-Level students. It started from tutoring: revision often felt passive, and good practice material was scattered across lots of different places. kelvincard puts exam-style questions, step-by-step help and full solutions in one place, so students can practise actively instead of just re-reading notes.

After launch, I watched how students actually used the site and reworked it around the features they relied on most.

## Features

- **Exam-style practice questions** written in the style of AQA, Edexcel and OCR papers, based on past paper questions
- **Hints** on every question, so students can get unstuck without seeing the full answer
- **Fully worked solutions** showing every step of the method
- **Printable practice papers** generated on demand, each with a mark scheme
- **Properly rendered maths** for equations and notation
- **Mobile-friendly** layout that works on phones, tablets and laptops
- **Completely free**, with no account needed to start practising

## Subjects

| GCSE | A-Level |
|------|---------|
| Maths | Maths |
| Science | Further Maths |
| Computer Science | Biology |
| | Chemistry |
| | Physics |
| | Computer Science |

## Tech stack

- HTML, CSS and JavaScript
- Maths rendering library loaded from a CDN (equations need an internet connection)
- <!-- Add your hosting, database and any frameworks here, e.g. Vercel / Netlify / Supabase -->

## Running locally

```bash
git clone https://github.com/<your-username>/kelvincard.git
cd kelvincard
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000) in your browser.

## Project structure

```
kelvincard/
├── index.html      # Home page
├── privacy.html    # Privacy notice
├── terms.html      # Site rules
└── ...
```

## Roadmap

- [ ] More subjects and exam boards
- [ ] More questions per topic
- [ ] Progress tracking

## Contact

Questions, bug reports or suggestions: [kelvincardsupport@gmail.com](mailto:kelvincardsupport@gmail.com)

Built by **Kelvin Brown**, Engineering Science, University of Oxford.

## Licence

© 2026 Kelvin Brown. All rights reserved. Question content is original and written in the style of exam board papers; it is not affiliated with or endorsed by AQA, Edexcel or OCR.
