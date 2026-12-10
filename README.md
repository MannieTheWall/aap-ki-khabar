# Aap ki Khabar 📰

A bilingual (English / हिंदी) news-and-memory app for older readers, built for a phone.

**How it works**

1. **Padho (Read)**: a handful of short, balanced Indian news stories each week, including a regional story, each with key points and a link to the source.
2. **Yaad Karo (Recall)**: questions on each story arrive the day after it is read, then again four days after reading. Answering from memory, with a gap, strengthens recall.
3. **Aaj ka Din (Diary)**: write three short lines in the evening and try to recall them the next morning.
4. **GK Quiz**: a bonus general-knowledge round on Indian civics and history.

Streaks, a weekly score and a WhatsApp share button keep it going. Large text with a size toggle, big buttons, no sign-in. Progress is stored only on the device (browser localStorage).

## Tech

Plain HTML, CSS and JavaScript with no build step and no dependencies, served by GitHub Pages. Can be added to the phone's home screen.

```
index.html          layout and styles
app.js              screens, spaced-recall logic, storage
data/stories.js     weekly news batches and GK questions
```

## Weekly update

Add a new week object at the top of `weeks` in `data/stories.js`:

- 5–7 stories: national politics (covering all parties fairly), economy, the regional story, cricket or sport, and one lighter story
- Summaries are written fresh in both languages, never copied from the source, and each links to its source
- 3 multiple-choice questions per story with `answer` set to the index of the correct option (options are shuffled in the app)
- Changes land through a pull request
