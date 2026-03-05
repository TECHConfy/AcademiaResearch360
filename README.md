# Academia 360 — Research Topic Guidance

> **Elevate. Educate. Excel.**

An AI-powered research guidance web app built with plain HTML, CSS, and JavaScript.

---

## 📁 Project Structure

```
academia360/
│
├── index.html          ← Main page (all UI lives here)
│
├── css/
│   └── style.css       ← All styles (colours, layout, components)
│
├── js/
│   ├── config.js       ← ⚠️ ADD YOUR API KEY HERE
│   ├── auth.js         ← Login / Sign Up (frontend simulation)
│   ├── navigation.js   ← Page & tab switching
│   ├── api.js          ← Claude AI API helper + shared UI functions
│   ├── topics.js       ← Topic Suggester feature
│   ├── strength.js     ← Strength Checker feature
│   ├── proposal.js     ← Proposal Generator feature
│   └── flashcards.js   ← Flashcards feature
│
└── README.md           ← This file
```

---

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/YOUR-USERNAME/academia360.git
cd academia360
```

### 2. Add your API key
Open `js/config.js` and replace `YOUR-API-KEY-HERE` with your key from [console.anthropic.com](https://console.anthropic.com):
```javascript
const CONFIG = {
  API_KEY: 'sk-ant-YOUR-ACTUAL-KEY-HERE',
  ...
};
```

### 3. Run locally
- Install the **Live Server** extension in VS Code
- Right-click `index.html` → **Open with Live Server**
- Or just open `index.html` directly in your browser

> ⚠️ AI features require an internet connection and a valid API key.

---

## 👥 Team Contribution Guide

Each team member should own one file:

| File | Feature | Owner |
|------|---------|-------|
| `css/style.css` | All styling | Designer |
| `js/topics.js` | Topic Suggester | Member 1 |
| `js/strength.js` | Strength Checker | Member 2 |
| `js/proposal.js` | Proposal Generator | Member 3 |
| `js/flashcards.js` | Flashcards | Member 4 |

---

## ✨ Features

- 🔐 **Login / Sign Up** — Frontend simulation
- 💡 **Topic Suggester** — AI-generated research topics by field & level
- 🎯 **Strength Checker** — Scores your topic with detailed analysis
- 📋 **Proposal Generator** — Full 13-section research proposal
- 🗂️ **Flashcards** — Study cards with custom card creation

---

© 2026 Academia 360. Empowering research excellence.
