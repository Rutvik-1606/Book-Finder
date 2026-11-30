# [ the corner ] — 3D Universal Book Finder & Reader

An interactive, responsive Book Finder and Reader built strictly using pure **HTML5**, **CSS3**, and **JavaScript (ES6)**.

Inspired by the editorial museum design of **thecornerandco.com**, featuring an interactive 3D bookshelf where each scroll step pulls the next book out cover-first with realistic lighting and shadows.

![Demo](index.html)

---

## 🌟 Key Features

- **Global Book Finder**: Search for *any* book in the world powered by the live **OpenLibrary Search API**.
- **Interactive 3D Bookshelf**: Physical 3D standing books with colored spines that rotate and smoothly pull out cover-first when navigated or scrolled.
- **Multiple Navigation Modes**:
  - Horizontal trackpad / mouse wheel scroll.
  - Left & Right arrow controls (`<` and `>`).
  - Direct click on any standing spine.
  - Pointer drag & mobile touch swipe.
  - Interactive bottom timeline scrubber.
  - Keyboard arrow keys (`←` / `→`).
- **Show Author & Year**: Displayed on all book cards and the 3D exhibition header.
- **Dynamic Author Filter**: Extracts all unique authors from search results to filter books on the fly.
- **Personal Reading Shelf (CRUD Operations)**:
  - **Create**: Add books to your personal shelf with duplicate detection (`.some()`).
  - **Read**: Display saved books and sort them by publication year (*Newest* / *Oldest*).
  - **Update**: Toggle status between `Reading` and `Read`.
  - **Delete**: Remove books from `localStorage`.
- **Distraction-Free Reader Modal**:
  - Reading preview and book metadata.
  - Adjustable font size (`A-` / `A+`).
  - Theme switcher: Light, Sepia, and Dark modes.
  - Direct link to OpenLibrary archive.
- **Zero Dependencies**: Pure Vanilla JS, HTML, and CSS.

---

## 🛠️ Tech Stack & Concepts

- **HTML5**: Semantic tags, accessible structure, responsive viewport.
- **CSS3**: 3D transforms (`preserve-3d`, `rotateY`, `translateZ`), perspective, KaTeX/editorial typography, CSS variables, flexbox, grid.
- **JavaScript (ES6)**:
  - `Object` structure: `{ id, title, author, year, status, coverUrl, description }`
  - `Array` methods: `map()`, `filter()`, `some()`, `sort()`
  - Function: `searchBook(query)`
  - Asynchronous data fetching: `fetch()` with `async/await` and error handling
  - Browser Storage: `localStorage.getItem()` and `localStorage.setItem()`
  - DOM Manipulation: Dynamic book cards and 3D transform updates

---

## 🚀 Getting Started

1. Clone or download the repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
   ```
2. Open `index.html` directly in any web browser:
   - Double-click `index.html`, or
   - Right-click and choose **Open with > Chrome / Edge / Firefox**.

No server, npm, or build step required!

---

## 📄 License
MIT License. Built for educational and portfolio demonstration.
