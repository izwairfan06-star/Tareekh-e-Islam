# 📖 Tareekh-e-Islam (تاریخ اسلام)

A modern, interactive, and responsive web archive designed to bring authentic Islamic historical events, timelines, and prominent figures to life. Built with **React** and **Vite**, this platform offers a seamless user experience with full bilingual support (English & Urdu), dynamic theme toggling (Dark/Light mode), dynamic search, and interactive detailed modal popups.

## 🔗 Quick Links

* **🚀 Live Demo:** [View Live Site](https://your-live-demo-link.vercel.app)
* **💼 LinkedIn:** [Izwa Irfan](https://www.linkedin.com/in/izwa-irfan)
## ✨ Key Features
* **🌐 Bilingual Support (English & Urdu):** Seamlessly toggle between English and Urdu with custom typography and right-to-left (RTL) layout adjustments.
* **🌓 Dark / Light Mode:** Built-in theme toggle for optimal viewing in any environment.
* **📜 Interactive History Timeline:** Step-by-step chronological navigation from early history to key Islamic eras.
* **🔍 Search & Discovery:** Global search bar to quickly filter through historical personalities, events, and categories.
* **📚 Categorized Knowledge Base:**
  * **Prophets (قصص الأنبياء):** Detailed biographical histories and Quranic references.
  * **Khulafa (خلفائے راشدین):** Comprehensive timelines and achievements of the Rightly Guided Caliphs.
  * **Battles & Empires (غزوات وسلطنتیں):** Major historic conflicts and dynasties.
  * **Scholars & Polymaths (علماء ودانشور):** Life and works of influential Islamic scholars and thinkers.
* **🪟 In-Depth Detail Modals:** Clickable cards opening modal views rich with historical overviews, primary sources, Hadith citations, and key takeaways.

## 🛠️ Tech Stack
* **Frontend:** React.js (Vite)
* **Styling:** CSS Modules (`.module.css`) for encapsulated component design
* **Data Layer:** Local JSON datasets for fast client-side performance
## 📁 Project Architecture
```text
src/
├── assets/          # Static assets and images
├── Components/      # Reusable UI components
│   ├── Card.jsx
│   ├── DetailModal.jsx
│   ├── Footer.jsx
│   ├── Hero.jsx
│   ├── Navbar.jsx
│   ├── SearchBar.jsx
│   └── Timeline.jsx
├── Data/            # Structured JSON data sources
│   ├── Battle.json
│   ├── Empires.json
│   ├── History.json
│   ├── Khulafa.json
│   ├── Prophets.json
│   ├── Scholars.json
│   └── Timeline.json
├── Pages/           # Main view components
│   ├── Battles.jsx
│   ├── Empires.jsx
│   ├── Home.jsx
│   ├── Khulafa.jsx
│   ├── Prophets.jsx
│   └── Scholars.jsx
└── Styles/          # Modular CSS files for pages and components
