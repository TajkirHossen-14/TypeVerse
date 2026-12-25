<div align="center">
<p align="center">
  <img src="Assets\Banner\TypeVerse_Banner.png" alt="TypeVerse Banner" width="100%">
</p>
  
  # [\<TypeVerse/\>](https://typeverse-theta.vercel.app) 

### A Dual-audience Typing Speed Test

<img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white" height="21.5"> 
<img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css&logoColor=white" height="21.5"> 
<img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black" height="21.5"> <br> <br> 

</div>

A browser-based typing speed test designed for both general users and developers. Practice with words, quotes, long-form paragraphs, or real production-ready code across 12 programming languages. TypeVerse splits into two dedicated experiences: a clean, distraction-free practice space for everyday typing, and a dark, IDE-styled arena where developers can drill real code, all built entirely with HTML, CSS, and JavaScript – no frameworks, no backend, no dependencies.

 
<img width="100%" src="https://capsule-render.vercel.app/api?type=rect&color=95cbe7&height=2&section=header"/>
 
## 📌 Table of Contents
 
- [🤔 Why TypeVerse](#-why-typeverse)
- [✨ Features](#-features)
  - [🌍 For Everyone](#-for-everyone)
  - [👨‍💻 For Developers](#-for-developers)
  - [🔗 Shared Features](#-shared-features)
- [🛠️ Tech Stack](#️-tech-stack)
- [📁 Project Structure](#-project-structure)
- [🚀 Getting Started](#-getting-started)
- [⌨️ Keyboard Shortcuts](#️-keyboard-shortcuts)
- [💻 Supported Languages](#-supported-languages-developer-mode)
- [🤝🏼 Contributing](#-contributing)
- [📜 License](#-license)

<img width="100%" src="https://capsule-render.vercel.app/api?type=rect&color=95cbe7&height=2&section=header"/>
 
## 🤔 Why TypeVerse
 
Most typing test sites treat every user the same – a casual typist and a backend engineer practicing bracket-heavy syntax get identical word lists. TypeVerse asks *who* is typing first, then adapts everything: the content, the theme, the stats that matter, and the pace.
 
- **Common users** get real words, quotes, and paragraphs with difficulty tiers.
- **Programmers** get real, meaningful code snippets across 12 languages, with proper indentation and syntax-aware display.

<img width="100%" src="https://capsule-render.vercel.app/api?type=rect&color=95cbe7&height=2&section=header"/>
 
## ✨ Features
 
### 🌍 For Everyone
 
- Word, Time, Quote, and Paragraph test modes
- Three difficulty tiers – Easy, Medium, Hard
- Clean, light, distraction-free theme
- Smooth blinking caret with live word highlighting
### 👨‍💻 For Developers
 
- Real code snippets across **12 languages** – not gibberish, actual readable syntax
- Dedicated Symbol Practice mode for brackets, operators, and special characters
- Syntax-aware, color-coded code display
- Dark, IDE-inspired theme
### 🔗 Shared Features
 
- **Live Stats** — WPM, accuracy, timer, errors, and streak, updating in real time
- **WPM Graph** — A Canvas-drawn curve showing your speed over the course of the test
- **Keyboard Heatmap** — See exactly which keys trip you up most
- **Results Breakdown** — Performance rating (Beginner → God Mode), personal best comparison, shareable result summary
- **Leaderboard** — Separate boards for General and Developer modes, with per-language filtering
- **Session History** — Your last 10 tests with mini trend charts
- **Special Modes** — Rage Mode, Zen Mode, Sudden Death
- **Custom Text Practice** — Paste your own text or code to train on
- **Sound Feedback** — Procedurally generated audio, no sound files
- **Tips & Technique Guide** — An interactive keyboard diagram and speed advice for both audiences
- **Offline & Installable** — a service worker precaches the whole app (plus Google Fonts at runtime), so TypeVerse opens and works with no internet and can be installed as an app
- Fully responsive, keyboard-shortcut-driven, and built to run entirely offline

<img width="100%" src="https://capsule-render.vercel.app/api?type=rect&color=95cbe7&height=2&section=header"/>
 
## 🛠️ Tech Stack
 
| Layer | Technology |
|---|---|
| Structure | HTML5 |
| Styling | CSS3 (custom properties, no preprocessor) |
| Logic | Vanilla JavaScript (ES6+ modules) |
| Visuals | Canvas API (WPM graph), Web Audio API (sound) |
| Storage | Browser `localStorage` (leaderboard, history, settings, personal bests) |
 
No frameworks. No build step. No external JS libraries.
 
<img width="100%" src="https://capsule-render.vercel.app/api?type=rect&color=95cbe7&height=2&section=header"/>
 
## 📁 Project Structure
 
```
TypeVerse/
│
├── index.html              
│
├── css/
│   ├── reset.css           
│   ├── variables.css       
│   ├── layout.css          
│   ├── components.css      
│   ├── themes.css          
│   ├── animations.css      
│   ├── typing.css          
│   └── tips.css            
│
├── js/
│   ├── app.js              
│   ├── engine.js           
│   ├── content.js          
│   ├── stats.js            
│   ├── timer.js            
│   ├── chart.js            
│   ├── heatmap.js          
│   ├── leaderboard.js      
│   ├── history.js          
│   ├── sound.js            
│   └── tips.js             
│
├── manifest.webmanifest    
├── sw.js                   
│
├── Assets/
│   ├── Banner/             
│   ├── Favicon/            
│   └── Icon/               
│
├── LICENSE                 
│
└── README.md               
```
 
<img width="100%" src="https://capsule-render.vercel.app/api?type=rect&color=95cbe7&height=2&section=header"/>
 
## 🚀 Getting Started
 
TypeVerse is a fully static site – no installation, no dependencies.
 
```bash
git clone https://github.com/TajkirHossen-14/TypeVerse.git
cd TypeVerse
```
 
Then simply open `index.html` in your browser, or serve it locally:
 
```bash
# Using Python
python -m http.server 8000
 
# Using Node (npx)
npx serve .
```
 
Visit `http://localhost:8000` and start typing.
 
### Deploying
 
TypeVerse is fully static, so any of the following work with no build step:
 
- **GitHub Pages** — Push to a GitHub repo, then enable it under Settings → Pages → Deploy from branch
- **Vercel** — Import the repo at [vercel.com](https://vercel.com), set Framework Preset to "Other", leave the build command and output directory blank, and deploy
- **Netlify** — Import the repo at [netlify.com](https://netlify.com), leave the build command blank, set the publish directory to `.`, and deploy
 
<img width="100%" src="https://capsule-render.vercel.app/api?type=rect&color=95cbe7&height=2&section=header"/>
 
## ⌨️ Keyboard Shortcuts
 
| Shortcut | Action |
|---|---|
| `Tab` | Restart current test |
| `Ctrl + Enter` | Load new text (same settings) |
| `Escape` | Close results overlay or settings panel |
| `Ctrl + /` | Toggle settings panel |
| `Ctrl + L` | Go to Leaderboard |
| `Ctrl + H` | Go to History |
 
<img width="100%" src="https://capsule-render.vercel.app/api?type=rect&color=95cbe7&height=2&section=header"/>
 
## 💻 Supported Languages (Developer Mode)
 
`JavaScript` · `Python` · `C++` · `C` · `Java` · `SQL` · `CSS` · `HTML` · `TypeScript` · `Go` · `Rust` · `C#`
 
Plus a dedicated **Symbols** mode for bracket and operator-heavy practice.

<img width="100%" src="https://capsule-render.vercel.app/api?type=rect&color=95cbe7&height=2&section=header"/>
 
## 🤝🏼 Contributing
 
Contributions, issues, and feature suggestions are welcome. Feel free to open an issue or submit a pull request.
 
1. Fork the repository
2. Create your feature branch (`git checkout -b feature/new-thing`)
3. Commit your changes
4. Push to the branch and open a Pull Request

<img width="100%" src="https://capsule-render.vercel.app/api?type=rect&color=95cbe7&height=2&section=header"/>

## 📜 License

This project is licensed under the [MIT License](LICENSE).