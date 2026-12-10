# Aap ki Khabar 📰

A bilingual (English / हिंदी) news-and-memory app for older readers, built for a phone.

**How it works**

1. **Padho (Read)**: five short, balanced top Indian news stories every morning, including regional news, each with key points and a link to the source.
2. **Yaad Karo (Recall)**: a question on each story read arrives the next day, and a different one four days after reading (up to 10 a day). Answering from memory, with a gap, strengthens recall.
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

## News updates

A scheduled run adds five stories to `data/stories.js` every morning before 9am (Adelaide). See `CLAUDE.md` for the full content rules.
