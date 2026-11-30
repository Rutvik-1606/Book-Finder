# [ the corner ] — Universal Book Finder Project Guide

Welcome to **[ the corner ] — Universal Book Finder**, a modern, responsive web application that allows users to find **any book in the world** using the OpenLibrary API and manage a personal reading list. Built with pure **HTML5**, **CSS3**, and **JavaScript (ES6)**.

---

## 📌 Checklist of Core Concepts & Features

| Feature / Concept | Implementation in Code | Location |
| :--- | :--- | :--- |
| **Search book** | `function searchBook(query)` & quick search tags | `script.js` (line 180) |
| **Show author / year** | Rendered on each book card & modal (`card-author`, `card-year-tag`) | `script.js` (line 280), `index.html` |
| **Filter by author** | `function filterByAuthor(author)` + `<select id="authorFilter">` | `script.js` (line 205) |
| **Add to reading list** | `function addToReadingList(book)` with duplicate check | `script.js` (line 235) |
| **Delete from list** | `function removeFromReadingList(bookId)` | `script.js` (line 265) |
| **Fetch OpenLibrary API** | `async function fetchBooksFromAPI(query)` fetching `https://openlibrary.org/search.json?q=...` | `script.js` (line 120) |
| **Object structure** | `{ id, title, author, year, status, coverUrl, description }` | `script.js` (lines 10–68) |
| **Array usage** | `defaultBooks`, `currentBooks`, `readingList` | `script.js` |
| **DOM book cards** | `createBookCard(book, isShelf)` & `renderBooks()` | `script.js` (line 275) |
| **Event search** | `searchForm.addEventListener("submit", ...)` | `script.js` (line 395) |
| **LocalStorage** | `localStorage.getItem("myReadingList")` & `setItem()` | `script.js` (line 72) |

---

## 🔄 CRUD Logic Walkthrough

1. **Create (Reading List Duplicate Check):**
   ```javascript
   const isDuplicate = readingList.some(item => 
     item.id === book.id || item.title.toLowerCase() === book.title.toLowerCase()
   );
   if (isDuplicate) {
     showToast(`"${book.title}" is already in your Reading List!`, "warning");
     return false;
   }
   ```

2. **Read (Sort by Year):**
   ```javascript
   function applySortOrder(list, sortOrder) {
     if (sortOrder === "newest") list.sort((a, b) => b.year - a.year);
     if (sortOrder === "oldest") list.sort((a, b) => a.year - b.year);
     return list;
   }
   ```

3. **Update (Toggle Reading Status):**
   ```javascript
   function toggleReadingStatus(bookId) {
     const targetBook = readingList.find(b => b.id === bookId);
     if (targetBook) {
       targetBook.status = targetBook.status === "Reading" ? "Read" : "Reading";
       saveReadingListToStorage(readingList);
       renderReadingList();
     }
   }
   ```

4. **Delete (Remove from List):**
   ```javascript
   function removeFromReadingList(bookId) {
     readingList = readingList.filter(b => b.id !== bookId);
     saveReadingListToStorage(readingList);
     renderReadingList();
   }
   ```

---

## 🌐 How the Universal Book Finder Works
1. Type **any book title, author, or keyword** into the search bar (e.g. *Harry Potter*, *Psychology*, *Atomic Habits*, *Dune*, *C++*).
2. Press **Enter** or click **Search Book** (or click any of the popular suggestion buttons).
3. The app fetches live records from the **OpenLibrary Search API**:
   - Parses the returned books into clean JavaScript objects.
   - Dynamically extracts all author names and populates the **Filter by Author** dropdown.
   - Shows publication year and book covers directly from `covers.openlibrary.org`.
4. Click **+ Add to List** to save any book with automatic duplicate detection.
5. Switch to **My Reading List** to toggle reading status, sort by year, or delete items.
