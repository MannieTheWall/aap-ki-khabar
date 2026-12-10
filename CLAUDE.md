# Aap ki Khabar: guide for Claude

A bilingual (English / Hindi) phone web app for older readers: a daily India news reader combined with a memory helper. The reader reads the day's top stories, answers a recall question on each the day after and again a few days later, and keeps a three-line daily diary to recall the next morning. Served by GitHub Pages from `main`. Plain HTML/CSS/JS, no build step.

## Files

- `index.html`: layout and styles
- `app.js`: screens, unlock-by-date logic, spaced recall, localStorage progress
- `data/stories.js`: all news stories and the GK quiz (the only file the news updates touch)

## Daily news update

A scheduled run each morning (before 9am Australia/Adelaide) adds **5 top stories** with today's date as `unlock`, and commits straight to `main` (no review step). If today already has 5 stories, do nothing. Also remove stories whose `unlock` is more than 30 days old, to keep the file small.

### Story mix per day

- The day's most important Indian news, chosen like a newspaper front page
- National politics and government, covering all parties fairly: present what the government and the opposition each say, in neutral wording, with no side taken
- Across the five, aim for a mix of: national, economy (prices, RBI, markets), a regional story, cricket or other sport, and one lighter story (culture, science, festivals)
- Regional story: use the region named in the update task's own instructions; include one most days when there is real news

### Writing rules

- Search the last 24 hours of Indian news first and use the facts found; do not write news from memory
- Don't repeat a story already in the file unless there is a real new development
- Write every summary fresh in plain words, never copying sentences from the source; 120–200 words, short paragraphs separated by a blank line
- Natural Hindi (Devanagari), not word-for-word translation; English and Hindi must say the same things
- 3–4 key points, a `source` with name and URL of a real article, an emoji `icon`, a `category`
- 3 multiple-choice questions, 3 options each, testing facts stated in the story; set `answer` to the index of the correct option and vary its position across questions
- Ids: `<unlock date>-a` to `<unlock date>-e`; append new stories to the end of the `stories` array
- Keep the file valid JavaScript: check it loads with `node -e "global.window={};eval(require('fs').readFileSync('data/stories.js','utf8'));console.log(window.AKK_DATA.stories.length)"` before committing

## Privacy

This repo is public. Keep it free of personal details: no names, ages, locations or any other information about the app's users or the repo owner, in files or commit messages. Commit as author `aap-ki-khabar <aap-ki-khabar@users.noreply.github.com>`.
