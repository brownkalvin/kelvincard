# Writing an animated lesson

This is all you need to write a lesson, whether you're a person or an AI tool. A lesson is words and lines of maths in a JavaScript file. The player in this folder animates it, and `tools/voice.py` makes the voiceover, so nobody has to draw frames or record anything.

Don't use an image or video model for these. They garble equations, can't stay in time with the voice, and can't ask questions.

## What a good lesson does

1. **Checks what you need first.** `prior` holds 1 to 3 quick questions on what the lesson relies on. Leave it out only if the topic needs nothing.
2. **Teaches one idea with a picture** where a picture helps, before any rules.
3. **Works through 2 or 3 examples**, one line at a time, easy to hard. The student answers a question at the turning point of each.
4. **Has an "Another way" scene** with a second method that really is different, and says when to choose it.
5. **Has a "What examiners see" scene** (GCSE lessons). Show one or two real mistakes from the examiners' reports, and how to get those marks.
6. **Ends with "Now you try"**, with two questions. The second is harder.

Aim for 20 to 40 steps, giving each idea room to breathe.

## How to teach it

**Socratic for `al-`, `gh-` and `gx-` lessons.** Ask before you tell. Before each turning point, use a short question that makes the student spot the structure or predict the next move ("What do you notice about the top and the bottom?", "Which rule fits, and what gives it away?"). The step after it says why that move works. Two or three of these a worked example is plenty, and they should be about choosing a method, not only doing a sum. Wrong options still need a reason.

**Direct for `gf-` lessons, and for any topic Foundation also has**, whatever the file is called. Say what to do and why, show it, then ask the student to do one. Don't make them guess a method they haven't been shown.

**Use today's world, most of all in `gf-` lessons:** streaming and game plans, phone battery and data, gig tickets, delivery fees, splitting a bill, charging an electric car, running and match stats. No brand names or real people. Keep the prices and speeds believable, and don't put a story on a topic that's clearer without one.

**Keep calculator and non-calculator methods apart (GCSE).** Where a topic is done differently on each paper, write two lessons, with ids ending `-noncalc` and `-calc`. The first teaches written methods and exact answers with friendly numbers. The second teaches the keys to press, when to round, and how to check the answer is sensible.

**Walkthroughs of hard questions.** To talk through one question from the site, add `walks:["the question's id"]` to the lesson. A "Watch this question worked through" button then opens it under that question. Aim for at least one for each subtopic, starting with the hardest.

## The words

- `sub` is both the subtitle and what's spoken. Write how a kind, clear teacher talks. Use short sentences, everyday words and contractions.
- Keep each one under 130 letters, and to one idea. The screen shows the maths, so the voice says *why*, rather than reading symbols out.
- British spelling and British school terms. No dashes joining sentences. No jokes, hype or "Let's dive in".
- Never copy a real exam question, or a sentence from an examiners' report. Change the story and the numbers, and put the examiner's point in your own words.
- Work out every number twice. Wrong maths is the worst thing a lesson can have.

## The format

```js
LESSONS.push({
  id:"gf-ratio", title:"Sharing in a ratio", group:"GCSE Maths: Ratio", tier:"Foundation", subjects:"gcse-maths-",
  topics:["Ratio"],                                             // exact topic names from ../questions/*.json
  practise:[["gcse-maths-foundation", "Ratio", "Foundation"]],  // [subject id, topic, button label]; add ["gcse-maths-higher", topic, "Higher"] if Higher has that topic
  card:"3 : 2",                                                 // a short line of maths for the lesson's card
  blurb:"One sentence on what you'll be able to do.",
  prior:[{ ...type("What is 40 ÷ 5?", 8, "How many fives make 40?"), why:"5 × 8 = 40, so 40 ÷ 5 = 8." }],
  scenes:[
    scene("Example 1: share £40", 
      ["Sam and Priya share £40 in the ratio 3 to 2.", "#£40 in the ratio 3 : 2"],
      ["Add the parts first. There are five equal parts.", "3 + 2 = 5", type("How much is one part?", 8, "Share £40 between 5 parts.", { label:"£", slips:[[20, "That's sharing between 2 people equally. There are 5 parts."]] })],
      ["£40 ÷ 5 = £8 for each part.", "40 ÷ 5 = 8"],
      ["So Sam gets £24 and Priya gets £16.", "!3 × 8 = 24 | 2 × 8 = 16"]),
  ]
});
```

Wrap the whole file in `{ ... }` if you declare any constants, so they don't clash with other files.

### `scene(title, step, step, ...)`

Each step is `["What the voice says.", "line of maths", extra]`. The maths goes on the next free line by itself. Use `""` for no maths.

- Start the maths with `#` for the problem, `!` for the answer, `~` for a side note. Put ` | ` with spaces round it between two things that go side by side.
- 3 to 5 steps a scene, and no more than 5 lines of maths.
- `scene({ title:"...", fig:true }, ...)` keeps the left half (x from 15 to 295, y from 65 to 370) free for a drawing, and puts the maths on the right. Keep those lines short, as they shrink to fit.

**A question can't be the last step of a scene. The next step must explain its answer**, because that's what plays once they've answered.

### Marks for the maths line

`^{2}` power, `_{1}` index, `@f{3}{4}` fraction, `@r{16}` square root, `@c{3}{-2}` column vector, `@b{a}` bold vector, `"words"` upright words (anything not in quotes goes italic, like algebra). Use − (not a hyphen) for minus, × and ÷. These marks only work in the maths line. In subtitles and questions, write x², √16, 3/4 or "three quarters".

### `extra`: a question, a drawing, or both

- `pick("Question?", "right answer", "wrong 1", "why it's wrong", "wrong 2", "why it's wrong")`. The wrong answers should be mistakes people really make.
- `type("Question?", 42, "a hint", { unit:"cm", label:"£", slips:[[24, "what they did wrong"]], within:.005 })`. The answer is always a number. `within` allows for rounding. `slips` spot common wrong answers.
- `type("What are x and y?", { "x =":5, "y =":4 }, "a hint", { slips:[[[4, 5], "what they did wrong"]] })` gives each unknown its own box. Use it whenever a question has more than one answer, such as simultaneous equations. A slip lists one number for each box, in order.
- `s=>{ ...drawing... }`
- `{ draw:s=>{...}, ask:pick(...), say:"What the voice says instead", at:.5 }`

**Spoken answers** work on every `pick` and `type` question without any extra writing (`voice.js`). After adding lessons, run `node tools/voice-test.mjs` from the lessons folder: it checks that reading each option out picks that option.

**The voice** reads `sub` through `tools/spoken.js`, which knows x², £5, 3/4, %, cm, = and so on. Add `say` when that would sound wrong, such as for times, ratios (say "3 to 2"), coordinates (say "three, two"), a negative number or an unusual unit. In `say`, spell the letter A as "Eh".

### Drawing

The stage is 640 wide and 400 high. Every thing you draw has an id, and later steps in the same scene can change it. Each scene starts blank. Drawing with an id that's already there replaces the old thing, and `w0`, `w1`, `w2` and so on are taken by the maths lines.

```js
s.line("id", x1, y1, x2, y2, { stroke:"a", width:3, dash:"6 6" })
s.arrow("id", x1, y1, x2, y2, { stroke:"b" })
s.rect("id", x, y, w, h, { fill:"a", fade:.25, stroke:"a", width:3 })
s.shape("id", [[x, y], [x, y], [x, y]], { fill:"a", fade:.2 })
s.dot("id", x, y, radius, { fill:"b" })
s.path("id", "M10 10L50 50", { stroke:"ink", width:3 })      // any SVG path
s.text("id", "words", x, y, { size:24, c:"b", bold:true, align:"left" })
s.math("id", "@f{1}{2}", x, y, { size:26, c:"a" })
s.at(.5, ()=>{ ... })                 // do this half-way through the sentence
s.to("id", { x:20, y:0, w:100, o:1 }, 600)   // move or change it over 600 ms. x and y are a shift for lines, paths and shapes, and the position for rect, dot, text and math
s.hide("id"); s.show("id"); s.dim("id"); s.colour("id", "c"); s.pulse("id")

// Eye-tracking pointers (grouped so s.hide("id") hides the whole pointer):
s.spot("id", "w1", { c:"b", fade:.16, pad:8, pulse:true })        // highlight box around an existing element id or [x, y, w, h]
s.point("id", x, y, fx, fy, "label", { c:"b", width:2.8, size:19 }) // pointer arrow from (fx, fy) to target dot at (x, y)
s.arc("id", x1, y1, x2, y2, -36, "× 2", { c:"b", width:2.8, size:19 }) // curved transfer arrow bowed by bend px
s.ring("id", x, y, 18, { stroke:"b", width:3.2, pulse:true })     // animated attention ring around (x, y)
s.callout("id", x, y, "same base", { c:"b", size:19 })            // rounded pill badge centered at (x, y)

const g = graph(s, "g", [30, 80, 250, 260], [-1, 5], [-2, 8]);   // [left, top, width, height], x from and to, y from and to
g.curve("c", x=>2*x+1, { stroke:"a" }); g.dot("p", 2, 5, "(2, 5)", { c:"c" }); g.X(2); g.Y(5);
```

Colours change with light and dark mode, so only use these names: `ink`, `sub` (grey), `a` (blue), `b` (orange), `c` (green), `d` (purple), `bad` (red). Never colour with hex codes. Don't let anything depend on colour alone.

Drawings must be right. Compute positions from the numbers, so a 60° angle measures 60° and a bar for 8 is twice as tall as a bar for 4. Write "not drawn to scale" if it isn't.

## Check it

From the `lessons` folder:

```
node tools/check.mjs myfile.js      missing parts, broken questions, wrong sums, things the voice can't say
node tools/look.mjs myfile.js       draws every step on one picture for each lesson, and finds words that overlap
```

Fix everything both of them say (a sum the checker misreads is the only thing you can leave). Then **open each picture and look at every step**: is the drawing right, do the labels touch the right thing, and does it match the words?

## Put it on the site

1. Add `<script src="myfile.js?v=1"></script>` to `index.html` in this folder, above `cues.js`. If you changed the shop's themes, run `node tools/themes.mjs` too.
2. `node tools/list.mjs` lists the lessons on the main site, so they appear in Learn and in roadmaps.
3. `python tools/voice.py gf-ratio` makes the voiceover (see the top of that file for what it needs). Until then the lesson plays with subtitles only. The same goes for a lesson whose steps have changed since it was recorded: the old voice is switched off until you record it again.

## Prompts to paste into Antigravity

Open the `revision-site` folder in Antigravity and paste one of these. One prompt makes about four or five lessons. Check the maths yourself, or ask a second model to, before you publish.

**Write a batch**

> Read `lessons/AUTHORING.md` all the way through, then read `lessons/gf-ratio-graphs.js` as an example of the style. Write animated lessons for these topics: **[TOPICS]**, for **[SUBJECT, e.g. GCSE Maths Higher]**. Put them all in a new file, `lessons/[NAME].js`. Take the exact topic names and the level from `questions/[SUBJECT ID].json`, but make up your own examples and numbers. Every lesson needs a prior knowledge quiz, a picture where one helps, 2 or 3 worked examples, an "Another way" scene and a "Now you try" scene. Run `node tools/check.mjs` and `node tools/look.mjs` from the `lessons` folder, fix what they find, and open every picture to check it. Don't change any other file, and don't commit or push.

**Check a batch with a second model**

> You're checking maths lessons that someone else wrote, in `lessons/[NAME].js`. Read `lessons/AUTHORING.md` for the format. Work out every answer yourself before you look at theirs. List anything wrong: sums, answers, hints, slips that would mark a right answer wrong, drawings that don't match the numbers, or explanations that would confuse a student. Give the lesson, the step and the fix. Don't change the file.

**What to do next** (topics with no lesson yet; `node tools/list.mjs --todo` prints the up-to-date list)

1. GCSE Maths Higher, the topics Foundation doesn't have
2. A-Level Maths sampling and data presentation, then Further Maths
3. GCSE and A-Level Physics, Chemistry and Biology calculations
4. Computer Science

Never paste private university notes, past papers or a student's details into Antigravity.
