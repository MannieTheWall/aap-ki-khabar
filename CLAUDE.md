# Aap ki Khabar: guide for Claude

A bilingual (English / Hindi) phone web app for older readers: a daily India news reader combined with a memory helper. The reader reads short stories, answers recall questions on them the day after and again a few days later, and keeps a three-line daily diary to recall the next morning. Served by GitHub Pages from `main`. Plain HTML/CSS/JS, no build step.

## Files

- `index.html`: layout and styles
- `app.js`: screens, unlock-by-date logic, spaced recall, localStorage progress
- `data/stories.js`: all news stories and the GK quiz (the only file the news updates touch)

## Twice-weekly news update

Two scheduled runs add stories; each commits straight to `main` (no review step needed):

| Run | Adds stories unlocking on | Count |
|---|---|---|
| Sunday | Sunday, Monday, Tuesday, Wednesday | 8 (2 per day) |
| Wednesday | Thursday, Friday, Saturday | 6 (2 per day) |

Dates are Australia/Adelaide. Before adding, check which dates already have stories and fill only the gaps, so a rerun never duplicates.

### Story mix per batch

- National politics and government, covering all parties fairly: present what the government and the opposition each say, in neutral wording, with no side taken
- Economy (prices, RBI, markets), Haryana and Ambala local news, cricket or other sport, and one lighter story (culture, science, festivals)
- At least 2 Haryana/Ambala stories per batch where news exists
- For later-unlocking days, prefer pieces that will not date: previews of scheduled events, short explainers on the week's big story, "this week in history" or Haryana heritage

### Writing rules

- Search the week's news first and use the facts found; do not write news from memory
- Write every summary fresh in plain words, never copying sentences from the source; 120–200 words, short paragraphs separated by a blank line
- Natural Hindi (Devanagari), not word-for-word translation; English and Hindi must say the same things
- 3–4 key points, a `source` with name and URL of a real article, an emoji `icon`, a `category`
- 3 multiple-choice questions, 3 options each, testing facts stated in the story; set `answer` to the index of the correct option and vary its position across questions
- Ids: `<unlock date>-a` and `<unlock date>-b`; append new stories to the end of the `stories` array
- Keep the file valid JavaScript: check it loads with `node -e "global.window={};eval(require('fs').readFileSync('data/stories.js','utf8'));console.log(window.AKK_DATA.stories.length)"` before committing

## Privacy

This repo is public. Keep it free of personal details: no names, ages, locations or any other information about the app's users or the repo owner, in files or commit messages. Commit as author `aap-ki-khabar <aap-ki-khabar@users.noreply.github.com>`.
