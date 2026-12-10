# Aap ki Khabar 📰

A bilingual (English / हिंदी) news-and-memory app for older readers, built for a phone.

**How it works**

1. **Padho (Read)**: two short, balanced Indian news stories unlock each day, including regional news, each with key points and a link to the source.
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

## News updates

New stories are added twice a week (Sunday and Wednesday) to `data/stories.js`, each with an `unlock` date so that two appear per day. See `CLAUDE.md` for the full content rules.
