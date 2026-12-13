# 🇭🇰 Cantonese Vocabulary Learner (廣東話學習)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![CI Pipeline](https://github.com/alexfraser-scotch/cantonese-learner/actions/workflows/ci.yml/badge.svg)](https://github.com/alexfraser-scotch/cantonese-learner/actions)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)](https://nodejs.org/)
[![Live Demo](https://img.shields.io/badge/Live_Demo-cantonese.swiftflowdigital.com-orange)](https://cantonese.swiftflowdigital.com)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

An interactive, open-source Cantonese Vocabulary Learning platform featuring **3D flip flashcards**, **Jyutping (粵拼) 6-tone notation**, **Web Speech API audio pronunciation**, **Leitner Spaced Repetition (SRS)**, and **crowdsourced public deck sharing**.

🌐 **Live Application:** [https://cantonese.swiftflowdigital.com](https://cantonese.swiftflowdigital.com)  
📦 **GitHub Repository:** [https://github.com/alexfraser-scotch/cantonese-learner](https://github.com/alexfraser-scotch/cantonese-learner)

---

## ✨ Features

- 📖 **Grade 1 Chinese Reading Category with Dual-Language (Cantonese & Mandarin) Audio (小學一年級課文朗讀與普通話拼音):** Dedicated reading section featuring 12 classic Grade 1 textbook chapters (Chapters 1–6, 8–13) with full-chapter continuous read-aloud and click-to-read single sentence listening. Includes:
  - **🔊 Dual-Language Audio:** Toggle effortlessly between authentic **Cantonese (zh-HK)** and standard **Mandarin (zh-CN)** speech.
  - **✨ Dynamic Ruby Character Annotations:** Live switcher between **Mandarin Pinyin with tone marks (<ruby rt> in sky blue)**, **Cantonese Jyutping (<ruby rt> in purple)**, and **Plain Characters (純漢字)**.
  - **📏 Typography Scaler & Carousel:** 4-level text sizing (A- / A+: 小 / 中 / 大 / 特大) for optimal reading comfort, along with quick-switching chapter selector pills and previous/next chapter navigation.
  - **➕ Community Reading Contributions, Upvoting & Deck Export:** Learners and teachers can publish new chapters (e.g., missing Chapter 7 or colloquial Cantonese stories) with automatic Pinyin/Jyutping tokenization, upvote chapters (❤️), and export chapter vocabulary directly into a 3D Flashcard/SRS/Dictation study deck in one click.
- 💬 **Community Example Sentences & Colloquial Notes Contributor (社區例句與文化註釋眾包):** Public learners and native speakers can contribute colloquial sentences, real-life conversation tips, and cultural usage notes for any vocabulary item in the word detail inspector. Features full LSHK 6-tone colorization, native TTS audio playback, and peer upvoting (👍).
- 🔥 **Hong Kong Slang, Idioms & Xiehouyu Deck (香港地道潮語與歇後語):** Curated culture deck packed with vibrant local Cantonese slang (食死貓, 炒魷魚, 賣大包, 執生, 放飛機, 搞掂) and classic two-part allegorical sayings (泥菩薩過江 — 自身難保, 單眼佬睇榜 — 一目了然) complete with Jyutping tone numbers and contextual definitions.
- 🎨 **Granular Jyutping 6-Tone Colorization (粵拼六聲色彩標記):** Syllable-level token parser that color-codes each Cantonese word by pitch contour numbers 1–6 (陰平 High Level, 陰上 High Rising, 陰去 Mid Level, 陽平 Low Falling, 陽上 Low Rising, 陽去 Low Level) across all flashcards, modal inspectors, and dialogue turns.
- 🎤 **Interactive Dialogue Audio Karaoke Mode (情景對話跟讀高亮):** Real-time visual speaker focus animation with smooth auto-scroll and glow effects during turn-by-turn dialogue listening.
- 📱 **Progressive Web App (PWA) & Offline Mode (離線 PWA 支援):** Installable web application with dark-theme manifest, native app icon, Service Worker caching (`sw.js`), "📲 Install App" prompt, and real-time offline status indicator allowing uninterrupted study even without internet connection.
- ⚡ **Universal Audio Playback Speed Control (語音速度調節):** One-click toggle between **0.75x (Slow - Tone Practice)**, **0.9x (Standard)**, and **1.1x (Fast - Conversational)** controlling both native Web Speech Synthesis and high-fidelity Cloud Audio Streams.
- 💬 **Real-World Scenario Dialogues & Roleplay (情景對話模擬器):** Interactive roleplay simulator covering authentic Hong Kong scenarios (茶餐廳點餐 Ordering at Cha Chaan Teng, 搭的士過海 Taking a Taxi, 旺角買嘢講價 Mong Kok Shopping, 睇醫生 Visiting the Clinic, 飲茶搭檯 Dim Sum Etiquette, 港鐵問路, 買蛋撻菠蘿油). Features turn-by-turn native Cantonese speech, roleplay practice mode (hide lines to test speaking), 1-click vocabulary deck export, community topic upvoting (❤️) with popularity sorting, and **Custom Scenario Topic Creation & JSON Upload** allowing community members to publish custom dialogue topics or upload `.json` scenario decks via interactive form builder!
- 🧩 **Cantonese Sentence Builder & Grammar Scrambler (造句組句練習):** Dynamic sentence scrambler game designed to master Cantonese syntax and core aspect markers (`咗` zo2 - completed action, `緊` gan2 - continuous, `曬` saai3 - complete, `過` gwo3 - experiential, `埋` maai4 - convergence). Features clickable word chips, real-time grammar feedback, and audio playback.
- 🎯 **Cantonese Tone Ear Training Quiz:** Interactive listening drills to practice distinguishing the 6 Cantonese pitch contours (Tone 1 – Tone 6).
- 🧠 **Leitner Spaced Repetition (SRS):** Smart 5-box memory retention algorithm (1, 3, 7, 14, 30 days) with review ratings (🔴 Again, 🟡 Good, 🟢 Easy).
- 🎵 **Cantonese 6-Tone Pronunciation Chart:** Interactive audio pitch guide covering all 6 Jyutping tones (詩 `si1`, 史 `si2`, 試 `si3`, 時 `si4`, 市 `si5`, 事 `si6`).
- 🎙️ **Voice Recording & Audio Comparison:** Live microphone recording using HTML5 `MediaRecorder` API allowing learners to record their own Cantonese pronunciation and compare it against native TTS audio.
- 🎯 **Daily Learning Target (每日學習目標 & 連續打卡 Streak):** Set custom daily study routines with flexible deck scope (**All Profiles 跨詞庫** or specific profile), word list type (**Learning 學習中**, **All Words**, **Mastered**, or **⭐ Favorites**), and daily word goal (e.g. 5, 10, 20, 30 words/day). Features live progress bars, real-time study tracking, and daily streak counters 🔥.
- ✍️ **Cantonese Dictation Mode (默書模式):** Comprehensive listening dictation system with custom word list selection (**All Words**, **Learning**, **Mastered**, or **⭐ Favorites**). Features instant word list randomization, hidden details by default, real-time stopwatch session timer, audio playback, flip-to-check answers, previous/next navigation, configurable auto-play interval timer, full end-of-session review summary, persistent session result history retrieval ("📋 Review Last Dictation"), **💾 In-Progress Progress Auto-Save & Manual "Save & Exit"** allowing learners to pause midway and resume anytime from the exact word and elapsed time, and **🎙️ Hands-Free Voice Control** supporting continuous speech recognition commands (`"next"` / `"下一個"`, `"repeat"` / `"再聽"`, `"flip"` / `"睇答案"`, `"back"` / `"上一個"`).
- 🖼️ **Thematic Curated HD Image Auto-Matcher & Gallery Picker:** Precision word-boundary token matching to auto-pair Cantonese flashcards with relevant Unsplash photography, plus an interactive manual gallery picker.
- 🛡️ **Role-Based Access Control (RBAC) & Admin Control Portal:** Enterprise-ready user management (`root`, `admin`, `user`), immutable superadmin security guards, and community deck moderation (pin featured decks / remove spam).
- 📊 **SRS Retention Analytics Bar:** Dashboard stats bar visualizing card distribution across Leitner Box 1–5 retention tiers and tracking cards due for review today.
- 🖨️ **Printable Flashcard Sheet Generator:** Generate beautifully formatted 3x3 print-ready physical flashcard sheets with cut-lines and `@media print` CSS rules for offline study or classroom handouts.
- 📥 **Anki Deck Export (.csv / .txt):** Export any custom vocabulary profile into Anki-compatible TSV/CSV format with custom tags (`Cantonese::Category`) and formatted card notes for seamless import into Anki and CrowdAnki.
- 🌐 **Crowdsourced Deck & Profile Sharing:** Public community REST API allowing users to create, upvote (👍), upload, and share custom Cantonese vocabulary decks.
- ⚡ **Lightweight & Dependency-Free:** Built with vanilla modern JavaScript, HTML5/CSS3, and native Node.js HTTP API server.

---

## 🚀 Quick Start

### Prerequisites
- [Node.js](https://nodejs.org/) (v18.0.0 or higher)

### Installation & Running Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/alexfraser-scotch/cantonese-learner.git
   cd cantonese-learner
   ```

2. **Start the server:**
   ```bash
   npm start
   ```

3. **Open in Browser:**
   Navigate to `http://localhost:8080` in your web browser.

---

## 🛠️ API Reference (`/api/profiles`)

The backend provides RESTful endpoints to read, create, update, and manage public community vocabulary profiles:

### Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/profiles` | Fetch all public Cantonese vocabulary decks & user profiles |
| `POST` | `/api/profiles` | Create a new community deck or modify existing deck data |

#### Example Request Body (Create Deck)
```json
{
  "action": "create",
  "profile": {
    "id": "prof-custom-01",
    "name": "Dim Sum Delights (飲茶點心)",
    "category": "Food",
    "description": "Essential vocabulary for ordering Dim Sum in Hong Kong.",
    "createdAt": "2026-08-15T00:00:00.000Z",
    "items": [
      {
        "id": "w-dim-1",
        "word": "蝦餃",
        "jyutping": "haa1 gaau2",
        "meaning": "Shrimp Dumpling (Har Gow)",
        "example": "唔該一籠蝦餃！",
        "example_meaning": "One basket of shrimp dumplings, please!",
        "mastered": false,
        "favorite": true
      }
    ]
  }
}
```

---

## 🏗️ Architecture & Technical Highlights

```
┌─────────────────────────────────────────────────────────────┐
│                       Client (SPA)                          │
├───────────────────┬─────────────────────┬───────────────────┤
│  3D Flashcards    │ Leitner 5-Box SRS   │ Tone Pitch Chart  │
│  CSS3 Transforms  │ Interval Engine     │ 6-Tone Drills     │
├───────────────────┼─────────────────────┼───────────────────┤
│ Web Speech TTS    │ MediaRecorder API   │ Anki & Print Gen  │
│ (zh-HK synthesis) │ (Voice Comparison)  │ (TSV / @media)    │
└───────────────────┴──────────┬──────────┴───────────────────┘
                               │ HTTP / REST
                               ▼
┌─────────────────────────────────────────────────────────────┐
│                 Node.js Native HTTP Server                  │
│              (Zero External Runtime Dependencies)           │
├─────────────────────────────────────────────────────────────┤
│  REST API Routing (/api/profiles) & Static File Server      │
│  Atomic Data Persistence (data/profiles.json)               │
│  Payload Validation, Sanitization & CORS Handling           │
└─────────────────────────────────────────────────────────────┘
```

* **Zero External Dependencies:** Built entirely with vanilla modern JavaScript, HTML5/CSS3, and native Node.js standard libraries (`http`, `fs`, `path`). No heavy framework bloat, fast load times, and minimal maintenance overhead.
* **Dual Audio Architecture:** Combines native browser `window.speechSynthesis` configured with the Cantonese `zh-HK` voice engine alongside the HTML5 `MediaRecorder` API for real-time learner voice playback.
* **Leitner SRS Engine:** Mathematically scheduled review intervals (1, 3, 7, 14, 30 days) with retention analytics and daily due-card queues.
* **Data Portability:** Full two-way support for digital export (Anki `.txt`/TSV with tags) and physical study (3x3 grid printable flashcards).

---

## 🧪 Testing & CI/CD

The repository maintains an automated native test suite verified across Node.js versions:

```bash
npm test
```

### Continuous Integration
All pull requests and commits trigger automated GitHub Actions workflows running across **Node.js 18.x, 20.x, and 22.x** to verify:
* REST API payload handling and data persistence.
* Spaced Repetition (SRS) interval calculations.
* Tone extraction algorithms.
* Open-source governance files (`LICENSE`, `SECURITY.md`, `CODE_OF_CONDUCT.md`, `.github/`).

---

## 🤝 Contributing & Community Roadmap

We welcome contributions from language learners, linguists, and software engineers! Please see [CONTRIBUTING.md](CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) for contribution guidelines.

### 🌟 Project Roadmap
- [x] 3D Flip Flashcards & Jyutping 6-tone notation
- [x] Community REST API for Shared Decks (`/api/profiles`)
- [x] Spaced Repetition Algorithm (Leitner 5-Box SRS Engine)
- [x] Cantonese 6-Tone Ear Training Quiz & Tone Pitch Chart
- [x] Voice Recording & Audio Pronunciation Comparison (`MediaRecorder`)
- [x] Printable Flashcard Handout Generator (`@media print` 3x3 layout)
- [x] Anki Deck TSV/CSV Export with `Cantonese::Category` tagging
- [x] Automated GitHub Actions CI Matrix (`18.x`, `20.x`, `22.x`)
- [x] Security Policy (`SECURITY.md`) and Code of Conduct (`CODE_OF_CONDUCT.md`)
- [x] High-Fidelity Cantonese TTS Audio Stream Proxy (`/api/tts` with in-memory cache & fallback)
- [x] Interactive Real-World Scenario Dialogue Player with sequential audio stream and bubble highlighting
- [x] Dictation Mode Result History & Re-inspection Engine (Persistent Session Storage)
- [x] Hands-Free Voice Control Dictation Assistant (Continuous Web Speech API recognition for "Next" / "下一個")
- [x] Custom Scenario Dialogue Topic Creator & JSON Uploader (`/api/scenarios`, Visual Form Builder & Importer)
- [ ] Progressive Web App (PWA) offline service worker caching
- [ ] AI-assisted example sentence & tone generation (OpenAI Codex API)

---

## 🛡️ Security

For vulnerability disclosures and reporting procedures, please refer to [SECURITY.md](SECURITY.md).

---

## 📜 License

This project is open-source and licensed under the [MIT License](LICENSE).
