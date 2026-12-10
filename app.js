(function () {
  "use strict";

  const DATA = window.AKK_DATA || { stories: [], gk: [] };
  const KEY = "akk-v1";

  // ---------- Text ----------
  const T = {
    en: {
      greetMorning: "Good morning 🙏", greetDay: "Namaste 🙏", greetEvening: "Good evening 🙏",
      streak: "day streak", weekScore: "correct this week", read: "stories read",
      tRead: "Padho: Read", dRead: "This week's news",
      tRecall: "Yaad Karo: Recall", dRecall: "Questions on stories you read",
      tDiary: "Aaj ka Din: Diary", dDiary: "Write 3 lines, recall them tomorrow",
      tGk: "GK Quiz", dGk: "India and Haryana general knowledge",
      newStories: "new", newToday: "new stories today", today: "Today", yesterday: "Yesterday",
      comingTomorrow: "New stories every morning at 9 🌅", olderNote: "Showing the last 7 days.",
      readTitle: "News", readSub: "Today's top stories, fresh every morning. Each story you read comes back as a question tomorrow and again a few days later.",
      keyPoints: "Key points", source: "Source", markRead: "I've read this ✓", alreadyRead: "Read ✓",
      readToast: "Well done! Questions on this story come tomorrow.",
      recallTitle: "Yaad Karo", recallSub: "Answer from memory. No peeking!",
      nothingRead: "Read a story first. Its questions will come the next day.",
      nothingDue: "No questions due today. 👍",
      nextDue: "Next questions on",
      goRead: "Go to news", tryGk: "Try the GK quiz",
      question: "Question", of: "of", correct: "Correct! ✓", wrong: "Not quite. The answer is:",
      next: "Next →", finish: "See score",
      resultTitle: "Shabash! 🎉", resultGood: "Well done!", resultTry: "Keep going! Tomorrow will be better.", resultScore: "You got", share: "Share on WhatsApp", home: "Home",
      round1: "Day after reading", round2: "A few days later",
      seeStory: "See the story again",
      diaryTitle: "Aaj ka Din", diarySub: "Write a few words for each. Tomorrow morning you'll try to recall them.",
      dq1: "Who did you talk to today?", dq2: "What did you eat for lunch?", dq3: "One thing you did or saw today",
      micHint: "Tip: tap the 🎤 on your keyboard to speak instead of typing.",
      save: "Save today's diary", saved: "Saved! Try to recall it tomorrow.",
      updated: "Diary updated.",
      yRecallTitle: "Remember yesterday?", yRecallSub: "Think first, then tap Show.",
      show: "Show what I wrote", remembered: "Remembered", partly: "Partly", forgot: "Forgot",
      yDone: "Yesterday's recall done ✓",
      todayEntry: "Today's diary",
      gkTitle: "GK Quiz",
      shareText: (c, t, s) => `📰 Aap ki Khabar: ${c}/${t} correct today. 🔥 ${s}-day streak!`,
      empty: "No stories yet."
    },
    hi: {
      greetMorning: "सुप्रभात 🙏", greetDay: "नमस्ते 🙏", greetEvening: "शुभ संध्या 🙏",
      streak: "दिन लगातार", weekScore: "इस सप्ताह सही", read: "खबरें पढ़ीं",
      tRead: "पढ़ो", dRead: "इस सप्ताह की खबरें",
      tRecall: "याद करो", dRecall: "पढ़ी हुई खबरों पर सवाल",
      tDiary: "आज का दिन", dDiary: "3 बातें लिखें, कल याद करें",
      tGk: "सामान्य ज्ञान", dGk: "भारत और हरियाणा का सामान्य ज्ञान",
      newStories: "नई", newToday: "नई खबरें आज", today: "आज", yesterday: "कल",
      comingTomorrow: "हर सुबह 9 बजे नई खबरें 🌅", olderNote: "पिछले 7 दिन की खबरें।",
      readTitle: "खबरें", readSub: "आज की मुख्य खबरें, हर सुबह नई। जो खबर आप पढ़ेंगे, उस पर कल और कुछ दिन बाद एक सवाल आएगा।",
      keyPoints: "मुख्य बातें", source: "स्रोत", markRead: "मैंने पढ़ ली ✓", alreadyRead: "पढ़ ली ✓",
      readToast: "बहुत बढ़िया! इस खबर के सवाल कल आएँगे।",
      recallTitle: "याद करो", recallSub: "याद से जवाब दें। खबर देखे बिना!",
      nothingRead: "पहले कोई खबर पढ़ें। उसके सवाल अगले दिन आएँगे।",
      nothingDue: "आज कोई सवाल बाकी नहीं। 👍",
      nextDue: "अगले सवाल",
      goRead: "खबरें पढ़ें", tryGk: "सामान्य ज्ञान क्विज़ खेलें",
      question: "सवाल", of: "में से", correct: "सही! ✓", wrong: "सही जवाब है:",
      next: "आगे →", finish: "स्कोर देखें",
      resultTitle: "शाबाश! 🎉", resultGood: "बहुत बढ़िया!", resultTry: "कोशिश जारी रखें! कल और अच्छा होगा।", resultScore: "आपके सही जवाब", share: "WhatsApp पर भेजें", home: "होम",
      round1: "पढ़ने के अगले दिन", round2: "कुछ दिन बाद",
      seeStory: "खबर फिर से देखें",
      diaryTitle: "आज का दिन", diarySub: "हर सवाल पर कुछ शब्द लिखें। कल सुबह इन्हें याद करने की कोशिश करेंगे।",
      dq1: "आज आपने किससे बात की?", dq2: "दोपहर के खाने में क्या खाया?", dq3: "आज की एक बात जो आपने की या देखी",
      micHint: "सुझाव: टाइप करने के बजाय कीबोर्ड पर 🎤 दबाकर बोलें।",
      save: "आज की डायरी सेव करें", saved: "सेव हो गया! कल इसे याद करने की कोशिश करें।",
      updated: "डायरी अपडेट हो गई।",
      yRecallTitle: "कल की बातें याद हैं?", yRecallSub: "पहले सोचें, फिर 'दिखाओ' दबाएँ।",
      show: "मैंने क्या लिखा था, दिखाओ", remembered: "याद था", partly: "थोड़ा", forgot: "भूल गया",
      yDone: "कल की बातें याद कर लीं ✓",
      todayEntry: "आज की डायरी",
      gkTitle: "सामान्य ज्ञान",
      shareText: (c, t, s) => `📰 आप की खबर: आज ${t} में से ${c} सही। 🔥 ${s} दिन लगातार!`,
      empty: "अभी कोई खबर नहीं।"
    }
  };

  // ---------- State ----------
  function load() {
    let s = {};
    try { s = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { s = {}; }
    return Object.assign({ lang: "en", font: 20, read: {}, reviews: {}, diary: {}, diaryRecall: {}, activity: [], scores: {} }, s);
  }
  let S = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage unavailable */ } }
  const t = (k) => T[S.lang][k];
  const L = (obj) => (obj && (obj[S.lang] || obj.en)) || "";

  // ---------- Dates ----------
  function ymd(d) {
    const z = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`;
  }
  const today = () => ymd(new Date());
  function addDays(s, n) { const d = new Date(s + "T12:00:00"); d.setDate(d.getDate() + n); return ymd(d); }
  function daysBetween(a, b) { return Math.round((new Date(b + "T12:00:00") - new Date(a + "T12:00:00")) / 86400000); }
  function prettyDate(s) {
    const d = new Date(s + "T12:00:00");
    return d.toLocaleDateString(S.lang === "hi" ? "hi-IN" : "en-IN", { weekday: "long", day: "numeric", month: "long" });
  }

  function markActive() {
    const d = today();
    if (!S.activity.includes(d)) { S.activity.push(d); S.activity = S.activity.slice(-120); }
  }
  function streak() {
    const set = new Set(S.activity);
    let d = today();
    if (!set.has(d)) d = addDays(d, -1);
    let n = 0;
    while (set.has(d)) { n++; d = addDays(d, -1); }
    return n;
  }
  function weekCorrect() {
    const from = addDays(today(), -6);
    return Object.entries(S.scores).filter(([d]) => d >= from).reduce((a, [, v]) => a + v.c, 0);
  }
  function addScore(c, total) {
    const d = today();
    const cur = S.scores[d] || { c: 0, t: 0 };
    S.scores[d] = { c: cur.c + c, t: cur.t + total };
  }

  // ---------- Stories ----------
  const allStories = () => DATA.stories || [];
  // Only stories whose unlock date has arrived are shown (2 new each day).
  const visibleStories = () => allStories().filter((s) => !s.unlock || s.unlock <= today());
  const storyById = (id) => allStories().find((s) => s.id === id);

  // Spaced recall: round 1 the day after reading, round 2 four days after reading.
  function dueList() {
    const d = today();
    const due = [];
    Object.entries(S.read).forEach(([id, readOn]) => {
      const st = storyById(id); if (!st) return;
      const r = S.reviews[id] || {};
      const age = daysBetween(readOn, d);
      if (!r.r1 && age >= 1) due.push({ id, round: 1 });
      else if (r.r1 && !r.r2 && age >= 4 && r.r1 !== d) due.push({ id, round: 2 });
    });
    return due;
  }
  function nextDueDate() {
    let best = null;
    Object.entries(S.read).forEach(([id, readOn]) => {
      const r = S.reviews[id] || {};
      let when = null;
      if (!r.r1) when = addDays(readOn, 1);
      else if (!r.r2) when = addDays(readOn, 4);
      if (when && (!best || when < best)) best = when;
    });
    return best;
  }

  function shuffle(a) {
    const b = a.slice();
    for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; }
    return b;
  }

  // ---------- UI helpers ----------
  const app = document.getElementById("app");
  const backBtn = document.getElementById("backBtn");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  function toast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg; el.classList.add("show");
    clearTimeout(toast._t); toast._t = setTimeout(() => el.classList.remove("show"), 2600);
  }
  function applyPrefs() {
    document.documentElement.style.fontSize = S.font + "px";
    document.documentElement.lang = S.lang;
    document.getElementById("langBtn").textContent = S.lang === "en" ? "हिंदी" : "English";
    document.getElementById("brand").textContent = S.lang === "en" ? "📰 Aap ki Khabar" : "📰 आप की खबर";
    document.getElementById("backLbl").textContent = S.lang === "en" ? "Back" : "वापस";
  }

  // ---------- Router ----------
  let route = { name: "home" };
  const stack = [];
  function go(r, push = true) {
    if (push) stack.push(route);
    route = r; render(); window.scrollTo(0, 0);
  }
  function back() { route = stack.pop() || { name: "home" }; render(); window.scrollTo(0, 0); }
  backBtn.addEventListener("click", back);

  function render() {
    applyPrefs();
    backBtn.hidden = route.name === "home";
    ({ home, readList, story, recall, diary, gk, result }[route.name] || home)();
  }

  // ---------- Screens ----------
  function home() {
    const h = new Date().getHours();
    const greet = h < 12 ? t("greetMorning") : h < 17 ? t("greetDay") : t("greetEvening");
    const unread = visibleStories().filter((s) => !S.read[s.id]).length;
    const newToday = visibleStories().filter((s) => s.unlock === today()).length;
    const due = dueList();
    const dueQ = Math.min(due.length, 10);
    const y = addDays(today(), -1);
    const diaryBadge = (S.diary[y] && !S.diaryRecall[y]) ? "1" : (!S.diary[today()] ? "✎" : "");
    app.innerHTML = `
      <h1>${greet}</h1>
      <p class="sub">${esc(prettyDate(today()))}</p>
      <div class="stats">
        <div class="stat"><b>🔥 ${streak()}</b><span>${t("streak")}</span></div>
        <div class="stat"><b>✓ ${weekCorrect()}</b><span>${t("weekScore")}</span></div>
        <div class="stat"><b>📖 ${Object.keys(S.read).length}</b><span>${t("read")}</span></div>
      </div>
      ${tile("read", "📰", t("tRead"), newToday ? `${newToday} ${t("newToday")}` : t("dRead"), unread ? unread : "")}
      ${tile("recall", "🧠", t("tRecall"), t("dRecall"), dueQ ? dueQ : "")}
      ${tile("diary", "📝", t("tDiary"), t("dDiary"), diaryBadge)}
      ${tile("gk", "🇮🇳", t("tGk"), t("dGk"), "")}
      <p class="footer">Aap ki Khabar · v1</p>`;
    app.querySelectorAll("[data-go]").forEach((b) => b.addEventListener("click", () => {
      const g = b.dataset.go;
      if (g === "read") go({ name: "readList" });
      if (g === "recall") go({ name: "recall" });
      if (g === "diary") go({ name: "diary" });
      if (g === "gk") go({ name: "gk" });
    }));
  }
  function tile(go_, ic, title, desc, badge) {
    return `<button class="tile" data-go="${go_}"><span class="ic">${ic}</span><span><span class="t">${esc(title)}</span><span class="d">${esc(desc)}</span></span>${badge !== "" ? `<span class="badge">${esc(badge)}</span>` : ""}</button>`;
  }

  function readList() {
    const from = addDays(today(), -6);
    const list = visibleStories().filter((s) => !s.unlock || s.unlock >= from);
    if (!list.length) { app.innerHTML = `<h1>${t("readTitle")}</h1><p>${t("empty")}</p>`; return; }
    const groups = {};
    list.forEach((s) => { const k = s.unlock || "0000-00-00"; (groups[k] = groups[k] || []).push(s); });
    let html = `<h1>${t("readTitle")}</h1><p class="sub">${t("readSub")}</p>`;
    Object.keys(groups).sort().reverse().forEach((d) => {
      const label = d === today() ? t("today") : d === addDays(today(), -1) ? t("yesterday") : prettyDate(d);
      html += `<h2>${esc(label)}</h2>`;
      groups[d].forEach((s) => {
        html += `<button class="tile story-row" data-id="${s.id}">
          <span class="ic">${s.icon || "📰"}</span>
          <span><span class="cat">${esc(L(s.category))}</span><span class="t">${esc(L(s.title))}</span></span>
          ${S.read[s.id] ? `<span class="done">✓</span>` : ""}
        </button>`;
      });
    });
    html += `<p class="sub center" style="margin-top:20px">${t("comingTomorrow")}</p>`;
    app.innerHTML = html;
    app.querySelectorAll("[data-id]").forEach((b) => b.addEventListener("click", () => go({ name: "story", id: b.dataset.id })));
  }

  function story() {
    const s = storyById(route.id); if (!s) return back();
    const paras = L(s.body).split(/\n\n+/).map((p) => `<p>${esc(p)}</p>`).join("");
    const kp = (s.keyPoints && (s.keyPoints[S.lang] || s.keyPoints.en)) || [];
    const isRead = !!S.read[s.id];
    app.innerHTML = `
      <p class="cat" style="margin-top:20px">${s.icon || ""} ${esc(L(s.category))}</p>
      <h1 style="margin-top:4px">${esc(L(s.title))}</h1>
      <div class="story-body">${paras}</div>
      ${kp.length ? `<div class="keypoints"><h3>📌 ${t("keyPoints")}</h3><ul>${kp.map((k) => `<li>${esc(k)}</li>`).join("")}</ul></div>` : ""}
      ${s.source ? `<p class="src">${t("source")}: <a href="${esc(s.source.url)}" target="_blank" rel="noopener">${esc(s.source.name)}</a></p>` : ""}
      ${route.fromQuiz ? "" : `<button class="btn ${isRead ? "secondary" : "good"}" id="markRead" ${isRead ? "disabled" : ""}>${isRead ? t("alreadyRead") : t("markRead")}</button>`}`;
    const mr = document.getElementById("markRead");
    if (mr && !isRead) mr.addEventListener("click", () => {
      S.read[s.id] = today(); markActive(); save();
      toast(t("readToast")); back();
    });
  }

  // Generic quiz runner. items: [{q, options, answer, storyId?, round?}]
  function runQuiz(title, sub, items, onDone) {
    let i = 0, correct = 0, picked = null;
    const prepared = items.map((it) => {
      const idx = shuffle(it.options.en.map((_, k) => k));
      return Object.assign({}, it, { order: idx });
    });
    function show() {
      const it = prepared[i];
      const opts = it.options[S.lang] || it.options.en;
      const st = it.storyId ? storyById(it.storyId) : null;
      app.innerHTML = `
        <h1>${esc(title)}</h1>
        <p class="sub">${esc(sub)}</p>
        <div class="progress"><i style="width:${(i / prepared.length) * 100}%"></i></div>
        <div class="qmeta">${t("question")} ${i + 1} ${t("of")} ${prepared.length}${st ? ` · ${st.icon || ""} ${esc(L(st.category))} · ${it.round === 2 ? t("round2") : t("round1")}` : ""}</div>
        <div class="qtext">${esc(L(it.q))}</div>
        <div id="opts">${it.order.map((k) => `<button class="opt" data-k="${k}">${esc(opts[k])}</button>`).join("")}</div>
        <div id="after"></div>`;
      app.querySelectorAll(".opt").forEach((b) => b.addEventListener("click", () => pick(+b.dataset.k)));
      if (picked !== null) pick(picked, true);
    }
    function pick(k, replay) {
      const it = prepared[i];
      const opts = it.options[S.lang] || it.options.en;
      const ok = k === it.answer;
      if (!replay) { if (picked !== null) return; picked = k; if (ok) correct++; }
      app.querySelectorAll(".opt").forEach((b) => {
        b.disabled = true;
        const bk = +b.dataset.k;
        if (bk === it.answer) b.classList.add("correct");
        else if (bk === k) b.classList.add("wrong");
      });
      const last = i === prepared.length - 1;
      document.getElementById("after").innerHTML = `
        <p class="feedback ${ok ? "good" : "bad"}">${ok ? t("correct") : `${t("wrong")} ${esc(opts[it.answer])}`}</p>
        ${!ok && it.storyId ? `<button class="btn secondary" id="peek">📖 ${t("seeStory")}</button>` : ""}
        <button class="btn" id="nextQ">${last ? t("finish") : t("next")}</button>`;
      const peek = document.getElementById("peek");
      if (peek) peek.addEventListener("click", () => { stack.push(route); route = { name: "story", id: it.storyId, fromQuiz: true }; story(); backBtn.hidden = false; window.scrollTo(0, 0); });
      document.getElementById("nextQ").addEventListener("click", () => {
        i++; picked = null;
        if (i < prepared.length) { show(); window.scrollTo(0, 0); }
        else onDone(correct, prepared.length);
      });
      if (!replay) document.getElementById("after").scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
    // When returning from "see story" mid-quiz, keep the quiz on screen.
    route.resume = () => show();
    show();
  }

  function recall() {
    if (route.resume && route.started) { route.resume(); return; }
    const due = dueList();
    if (!due.length) {
      const nd = nextDueDate();
      const nothing = Object.keys(S.read).length === 0;
      app.innerHTML = `
        <h1>${t("recallTitle")}</h1>
        <div class="card center">
          <div class="big">${nothing ? "📰" : "✅"}</div>
          <p>${nothing ? t("nothingRead") : t("nothingDue")}</p>
          ${!nothing && nd ? `<p class="sub">${t("nextDue")}: <b>${esc(prettyDate(nd))}</b></p>` : ""}
        </div>
        <button class="btn" id="goRead">${t("goRead")}</button>
        <button class="btn secondary" id="goGk">${t("tryGk")}</button>`;
      document.getElementById("goRead").addEventListener("click", () => go({ name: "readList" }));
      document.getElementById("goGk").addEventListener("click", () => go({ name: "gk" }));
      return;
    }
    const items = [];
    // One question per story per round (a different one in round 2), at most 10 a day; the rest wait until tomorrow.
    const todays = due.slice(0, 10);
    todays.forEach((d) => {
      const qs = storyById(d.id).questions || [];
      if (!qs.length) return;
      const used = (S.reviews[d.id] || {}).q1;
      const pool = qs.map((_, k) => k).filter((k) => k !== used);
      const k = pool[Math.floor(Math.random() * pool.length)];
      items.push(Object.assign({ storyId: d.id, round: d.round, qIndex: k }, qs[k]));
    });
    route.started = true;
    runQuiz(t("recallTitle"), t("recallSub"), items, (c, n) => {
      const d = today();
      items.forEach((x) => {
        S.reviews[x.storyId] = S.reviews[x.storyId] || {};
        S.reviews[x.storyId]["r" + x.round] = d;
        if (x.round === 1) S.reviews[x.storyId].q1 = x.qIndex;
      });
      addScore(c, n); markActive(); save();
      route.started = false;
      go({ name: "result", c, n }, false);
    });
  }

  function gk() {
    if (route.resume && route.started) { route.resume(); return; }
    const items = shuffle(DATA.gk || []).slice(0, 6);
    route.started = true;
    runQuiz(t("gkTitle"), "", items, (c, n) => {
      addScore(c, n); markActive(); save();
      route.started = false;
      go({ name: "result", c, n }, false);
    });
  }

  function result() {
    const { c, n } = route;
    const sc = S.scores[today()] || { c, t: n };
    const msg = T[S.lang].shareText(sc.c, sc.t, streak());
    app.innerHTML = `
      <div class="card center" style="margin-top:28px">
        <div class="big">${c === n ? "🏆" : c >= n / 2 ? "🌟" : "💪"}</div>
        <h1 style="margin-top:0">${c === n ? t("resultTitle") : c >= n / 2 ? t("resultGood") : t("resultTry")}</h1>
        <p style="font-size:1.3rem">${t("resultScore")}: <b>${c} / ${n}</b></p>
        <p class="sub">🔥 ${streak()} ${t("streak")}</p>
      </div>
      <a class="btn good" style="text-align:center;text-decoration:none" href="https://wa.me/?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">💬 ${t("share")}</a>
      <button class="btn secondary" id="homeBtn">🏠 ${t("home")}</button>`;
    document.getElementById("homeBtn").addEventListener("click", () => { stack.length = 0; go({ name: "home" }, false); });
  }

  function diary() {
    const d = today();
    const y = addDays(d, -1);
    const qs = ["dq1", "dq2", "dq3"];
    let html = "";

    // Morning recall of yesterday's entry
    if (S.diary[y] && !S.diaryRecall[y]) {
      html += `<h1>${t("yRecallTitle")}</h1><p class="sub">${t("yRecallSub")}</p>`;
      qs.forEach((k, idx) => {
        html += `<div class="card" data-idx="${idx}">
          <p class="qtext" style="margin:0 0 8px;font-size:1.15rem">${t(k)}</p>
          <button class="btn secondary showBtn">👀 ${t("show")}</button>
          <div class="ans" hidden>
            <div class="reveal">${esc(S.diary[y][idx] || "—")}</div>
            <div class="row3">
              <button class="btn good" data-v="2">${t("remembered")}</button>
              <button class="btn secondary" data-v="1">${t("partly")}</button>
              <button class="btn secondary" data-v="0">${t("forgot")}</button>
            </div>
          </div>
        </div>`;
      });
      html += `<hr style="border:none;border-top:1px solid var(--line);margin:28px 0">`;
    } else if (S.diaryRecall[y]) {
      html += `<p class="sub" style="margin-top:16px">${t("yDone")}</p>`;
    }

    const entry = S.diary[d] || ["", "", ""];
    html += `<h1>${t("diaryTitle")}</h1><p class="sub">${t("diarySub")}</p>`;
    qs.forEach((k, idx) => {
      html += `<label class="q" for="dq${idx}">${t(k)}</label><textarea id="dq${idx}" rows="2">${esc(entry[idx] || "")}</textarea>`;
    });
    html += `<p class="hint">${t("micHint")}</p><button class="btn" id="saveDiary">💾 ${t("save")}</button>`;
    app.innerHTML = html;

    let marks = {};
    app.querySelectorAll("[data-idx]").forEach((card) => {
      card.querySelector(".showBtn").addEventListener("click", (e) => {
        e.currentTarget.hidden = true; card.querySelector(".ans").hidden = false;
      });
      card.querySelectorAll("[data-v]").forEach((b) => b.addEventListener("click", () => {
        marks[card.dataset.idx] = +b.dataset.v;
        card.querySelectorAll("[data-v]").forEach((x) => { x.className = "btn " + (x === b ? "good" : "secondary"); });
        if (Object.keys(marks).length === 3) {
          const got = Object.values(marks).filter((v) => v === 2).length;
          S.diaryRecall[y] = marks; addScore(got, 3); markActive(); save();
          toast(t("yDone"));
          setTimeout(() => { if (route.name === "diary") diary(); }, 900);
        }
      }));
    });

    document.getElementById("saveDiary").addEventListener("click", () => {
      const vals = qs.map((_, idx) => document.getElementById("dq" + idx).value.trim());
      if (!vals.some(Boolean)) return;
      const existed = !!S.diary[d];
      S.diary[d] = vals; markActive();
      // keep ~60 days of diary
      const keys = Object.keys(S.diary).sort();
      while (keys.length > 60) delete S.diary[keys.shift()];
      save();
      toast(existed ? t("updated") : t("saved"));
    });
  }

  // ---------- Top bar controls ----------
  document.getElementById("langBtn").addEventListener("click", () => {
    S.lang = S.lang === "en" ? "hi" : "en"; save();
    if (route.started && route.resume) { applyPrefs(); route.resume(); return; } // keep quiz position
    render();
  });
  document.getElementById("fontBtn").addEventListener("click", () => {
    const sizes = [18, 20, 23, 26];
    const i = sizes.indexOf(S.font);
    S.font = sizes[(i + 1) % sizes.length]; save(); applyPrefs();
    toast(S.lang === "en" ? "Text size changed" : "अक्षरों का आकार बदला");
  });

  // Back from "see story" during a quiz should return to the same question.
  const _back = back;
  backBtn.removeEventListener("click", back);
  backBtn.addEventListener("click", () => {
    const prev = stack[stack.length - 1];
    if (route.fromQuiz && prev && prev.resume) {
      route = stack.pop(); applyPrefs(); backBtn.hidden = false; prev.resume(); window.scrollTo(0, 0); return;
    }
    _back();
  });

  render();
})();
