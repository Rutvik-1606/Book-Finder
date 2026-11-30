

const defaultBooks = [
  {
    id: "sample-1",
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    year: 1925,
    status: "Reading",
    coverUrl: "https://covers.openlibrary.org/b/id/8432047-L.jpg",
    color: "#e65c00",
    description: "A 1925 novel by American writer F. Scott Fitzgerald. Set in the Jazz Age on Long Island, near New York City, the novel depicts first-person narrator Nick Carraway's interactions with mysterious millionaire Jay Gatsby."
  },
  {
    id: "sample-2",
    title: "Pride and Prejudice",
    author: "Jane Austen",
    year: 1813,
    status: "Read",
    coverUrl: "https://covers.openlibrary.org/b/id/8231856-L.jpg",
    color: "#2e7d32",
    description: "An 1813 romantic novel of manners written by Jane Austen. The novel follows the character development of Elizabeth Bennet, the dynamic protagonist of the book who learns about the repercussions of hasty judgments."
  },
  {
    id: "sample-3",
    title: "1984",
    author: "George Orwell",
    year: 1949,
    status: "Reading",
    coverUrl: "https://covers.openlibrary.org/b/id/7222246-L.jpg",
    color: "#d84315",
    description: "A dystopian social science fiction novel and cautionary tale written by the English writer George Orwell. It centres on the consequences of totalitarianism, mass surveillance and repressive regimentation."
  },
  {
    id: "sample-4",
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    year: 1960,
    status: "Read",
    coverUrl: "https://covers.openlibrary.org/b/id/8225261-L.jpg",
    color: "#1565c0",
    description: "A novel by the American author Harper Lee. It was published in 1960 and became an instant success, exploring racial injustice and the destruction of innocence in the American South."
  },
  {
    id: "sample-5",
    title: "Moby Dick",
    author: "Herman Melville",
    year: 1851,
    status: "Reading",
    coverUrl: "https://covers.openlibrary.org/b/id/7222161-L.jpg",
    color: "#00838f",
    description: "An 1851 novel by American writer Herman Melville. The book is the sailor Ishmael's narrative of the obsessive quest of Ahab, captain of the whaling ship Pequod, for revenge against Moby Dick, the giant white whale."
  },
  {
    id: "sample-6",
    title: "Frankenstein",
    author: "Mary Shelley",
    year: 1818,
    status: "Read",
    coverUrl: "https://covers.openlibrary.org/b/id/8228691-L.jpg",
    color: "#4e342e",
    description: "An 1818 novel written by English author Mary Shelley. Frankenstein tells the story of Victor Frankenstein, a young scientist who creates a sapient creature in an unorthodox scientific experiment."
  },
  {
    id: "sample-7",
    title: "Brave New World",
    author: "Aldous Huxley",
    year: 1932,
    status: "Reading",
    coverUrl: "https://covers.openlibrary.org/b/id/8235113-L.jpg",
    color: "#6b21a8",
    description: "A dystopian novel written in 1931 by English author Aldous Huxley, anticipating futuristic developments in reproductive technology, sleep-learning, psychological manipulation and classical conditioning."
  }
];

// Current working list of books displayed in the Book Finder
let currentBooks = [...defaultBooks];

// -------------------------------------------------------------
// 2. LOCALSTORAGE INITIALIZATION (CRUD Storage)
// -------------------------------------------------------------
function getReadingListFromStorage() {
  const saved = localStorage.getItem("myReadingList");
  return saved ? JSON.parse(saved) : [];
}

function saveReadingListToStorage(list) {
  localStorage.setItem("myReadingList", JSON.stringify(list));
}

// Global in-memory reading list array
let readingList = getReadingListFromStorage();

// Add default items if storage is empty on first visit
if (readingList.length === 0) {
  readingList = [
    { ...defaultBooks[0], status: "Reading" },
    { ...defaultBooks[1], status: "Read" }
  ];
  saveReadingListToStorage(readingList);
}

// -------------------------------------------------------------
// 3. DOM ELEMENTS SELECTION
// -------------------------------------------------------------
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const btnClearSearch = document.getElementById("btnClearSearch");
const authorFilter = document.getElementById("authorFilter");
const sortYear = document.getElementById("sortYear");
const booksGrid = document.getElementById("booksGrid");
const shelfGrid = document.getElementById("shelfGrid");
const resultsCount = document.getElementById("resultsCount");
const shelfCountBadge = document.getElementById("shelfCountBadge");
const readingCount = document.getElementById("readingCount");
const completedCount = document.getElementById("completedCount");
const shelfEmptyState = document.getElementById("shelfEmptyState");

// Tabs
const tabDiscover = document.getElementById("tabDiscover");
const tabShelf = document.getElementById("tabShelf");
const discoverSection = document.getElementById("discoverSection");
const shelfSection = document.getElementById("shelfSection");
const sectionTitle = document.getElementById("sectionTitle");
const btnExploreNow = document.getElementById("btnExploreNow");

// 3D Bookshelf Elements (Scroll & Step Animation)
const showcaseStage = document.getElementById("showcaseStage");
const bookshelfViewport = document.getElementById("bookshelfViewport");
const btnPrevBook = document.getElementById("btnPrevBook");
const btnNextBook = document.getElementById("btnNextBook");
const indicatorBar = document.getElementById("indicatorBar");
const stageIndicatorTrack = document.getElementById("stageIndicatorTrack");
const activeBookTitleDisplay = document.getElementById("activeBookTitleDisplay");
const activeMetaLeft = document.getElementById("activeMetaLeft");
const activeMetaRight = document.getElementById("activeMetaRight");

// Reader Modal Elements
const readerModal = document.getElementById("readerModal");
const btnCloseModal = document.getElementById("btnCloseModal");
const modalCoverImg = document.getElementById("modalCoverImg");
const modalBookTitle = document.getElementById("modalBookTitle");
const modalBookAuthor = document.getElementById("modalBookAuthor");
const modalYearBadge = document.getElementById("modalYearBadge");
const modalReaderTitle = document.getElementById("modalReaderTitle");
const modalReaderText = document.getElementById("modalReaderText");
const modalAddToShelfBtn = document.getElementById("modalAddToShelfBtn");
const modalOpenLibraryLink = document.getElementById("modalOpenLibraryLink");

// Toast
const toast = document.getElementById("toast");

// Currently inspected book
let selectedBook = defaultBooks[0];

// Active items for 3D Bookshelf
let showcaseBooks = [];
let activeShowcaseIndex = 0;

// -------------------------------------------------------------
// 4. TOAST NOTIFICATION HELPER
// -------------------------------------------------------------
function showToast(message, type = "normal") {
  toast.textContent = message;
  toast.className = "toast show";
  if (type === "warning") toast.classList.add("warning");
  if (type === "success") toast.classList.add("success");

  setTimeout(() => {
    toast.className = "toast";
  }, 3200);
}

// -------------------------------------------------------------
// 5. FETCH OPENLIBRARY API (Data Fetching Requirement)
// -------------------------------------------------------------
async function fetchBooksFromAPI(query) {
  const apiStatus = document.getElementById("apiStatusMessage");
  const apiStatusText = document.getElementById("apiStatusText");

  apiStatus.classList.add("loading");
  apiStatusText.textContent = `Searching OpenLibrary API for "${query}"...`;
  booksGrid.innerHTML = `
    <div style="grid-column: 1/-1; text-align: center; padding: 50px 20px;">
      <p style="font-size: 1.1rem; color: var(--text-secondary);">Searching OpenLibrary for <strong>"${query}"</strong>...</p>
    </div>
  `;

  try {
    const response = await fetch(`https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=16`);
    if (!response.ok) throw new Error("Network error contacting OpenLibrary API");

    const data = await response.json();
    apiStatus.classList.remove("loading");

    if (data.docs && data.docs.length > 0) {
      apiStatusText.textContent = `Live OpenLibrary API: Found ${data.numFound.toLocaleString()} books`;

      const apiBooks = data.docs.map((doc, index) => {
        const coverId = doc.cover_i;
        const coverUrl = coverId
          ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
          : "https://via.placeholder.com/260x380/2a2a2e/ffffff?text=No+Cover";

        const authorName = doc.author_name ? doc.author_name[0] : "Unknown Author";
        const pubYear = doc.first_publish_year || (doc.publish_year ? doc.publish_year[0] : "N/A");

        return {
          id: `ol-${doc.key ? doc.key.replace(/\//g, "-") : index}`,
          title: doc.title || "Untitled Work",
          author: authorName,
          year: typeof pubYear === 'number' ? pubYear : parseInt(pubYear) || 2020,
          status: "Reading",
          coverUrl: coverUrl,
          color: ["#1c4ed8", "#e65c00", "#2e7d32", "#c68a4c", "#4e342e", "#6b21a8"][index % 6],
          description: doc.first_sentence
            ? doc.first_sentence[0]
            : `A notable publication written by ${authorName}. First published in ${pubYear}. Indexed in the open global library catalog.`
        };
      });

      currentBooks = apiBooks;
      sectionTitle.textContent = `Search Results for "${query}"`;
      populateAuthorFilter(currentBooks);
      renderBooks(currentBooks);
      renderShowcase(currentBooks);
      showToast(`Found ${apiBooks.length} books for "${query}"!`, "success");
    } else {
      apiStatusText.textContent = `No results found for "${query}"`;
      showToast(`No books found for "${query}". Showing default books.`, "warning");
      currentBooks = [...defaultBooks];
      sectionTitle.textContent = "Popular Books";
      populateAuthorFilter(currentBooks);
      renderBooks(currentBooks);
      renderShowcase(currentBooks);
    }
  } catch (error) {
    console.error("OpenLibrary fetch error:", error);
    apiStatus.classList.remove("loading");
    apiStatusText.textContent = "Offline Mode / Fallback Active";
    showToast("OpenLibrary API unreachable. Showing sample books.", "warning");
    currentBooks = [...defaultBooks];
    renderBooks(currentBooks);
    renderShowcase(currentBooks);
  }
}

// -------------------------------------------------------------
// 6. SEARCH BOOK FUNCTION (searchBook requirement & Event Search)
// -------------------------------------------------------------
function searchBook(query) {
  const cleanQuery = query.trim();

  if (!cleanQuery) {
    currentBooks = [...defaultBooks];
    sectionTitle.textContent = "Popular Books";
    populateAuthorFilter(currentBooks);
    renderBooks(currentBooks);
    renderShowcase(currentBooks);
    return;
  }

  if (discoverSection.classList.contains("hidden")) {
    tabDiscover.click();
  }

  fetchBooksFromAPI(cleanQuery);
}

function quickSearch(keyword) {
  searchInput.value = keyword;
  searchBook(keyword);
}

// -------------------------------------------------------------
// 7. FILTER BY AUTHOR (Required Feature)
// -------------------------------------------------------------
function filterByAuthor(selectedAuthor) {
  let filtered = [...currentBooks];

  if (selectedAuthor !== "all") {
    filtered = filtered.filter(book => book.author === selectedAuthor);
  }

  applySortOrder(filtered, sortYear.value);
  renderBooks(filtered);
}

function populateAuthorFilter(booksList) {
  const authors = [...new Set(booksList.map(book => book.author))].sort();
  authorFilter.innerHTML = '<option value="all">All Authors</option>';
  authors.forEach(author => {
    const opt = document.createElement("option");
    opt.value = author;
    opt.textContent = author;
    authorFilter.appendChild(opt);
  });
}

// -------------------------------------------------------------
// 8. SORT BY YEAR (Read Requirement: sort by year)
// -------------------------------------------------------------
function applySortOrder(list, sortOrder) {
  if (sortOrder === "newest") {
    list.sort((a, b) => b.year - a.year);
  } else if (sortOrder === "oldest") {
    list.sort((a, b) => a.year - b.year);
  }
  return list;
}

// -------------------------------------------------------------
// 9. CRUD LOGIC FOR READING LIST
// -------------------------------------------------------------

// CREATE: Add to reading list with DUPLICATE CHECK
function addToReadingList(book) {
  const isDuplicate = readingList.some(item =>
    item.id === book.id || item.title.toLowerCase() === book.title.toLowerCase()
  );

  if (isDuplicate) {
    showToast(`"${book.title}" is already in your Reading List!`, "warning");
    return false;
  }

  const newEntry = {
    ...book,
    status: book.status || "Reading"
  };

  readingList.push(newEntry);
  saveReadingListToStorage(readingList);
  updateShelfBadge();
  renderReadingList();
  showToast(`Added "${book.title}" to your Reading List!`, "success");
  return true;
}

// UPDATE: Toggle Read / Reading status
function toggleReadingStatus(bookId) {
  const targetBook = readingList.find(b => b.id === bookId);
  if (targetBook) {
    targetBook.status = targetBook.status === "Reading" ? "Read" : "Reading";
    saveReadingListToStorage(readingList);
    renderReadingList();
    showToast(`"${targetBook.title}" marked as ${targetBook.status}`);
  }
}

// DELETE: Remove from reading list (Delete requirement)
function removeFromReadingList(bookId) {
  const removedBook = readingList.find(b => b.id === bookId);
  readingList = readingList.filter(b => b.id !== bookId);
  saveReadingListToStorage(readingList);
  updateShelfBadge();
  renderReadingList();

  if (removedBook) {
    showToast(`Removed "${removedBook.title}" from your list.`, "warning");
  }
}

// -------------------------------------------------------------
// 10. DOM CARD RENDERING (DOM book cards requirement)
// -------------------------------------------------------------
function createBookCard(book, isShelf = false) {
  const card = document.createElement("div");
  card.className = "book-card";

  const isInShelf = readingList.some(item => item.id === book.id || item.title === book.title);

  card.innerHTML = `
    <div class="card-cover-wrapper" onclick="openReaderModal('${book.id}')">
      <img src="${book.coverUrl}" alt="${book.title}" onerror="this.src='https://via.placeholder.com/260x380/222226/ffffff?text=Cover+Unavailable'">
      <!-- Show Author / Year feature -->
      <span class="card-year-tag">Year: ${book.year}</span>
      <div class="card-quick-read">
        <button class="btn-open-preview">View Details</button>
      </div>
    </div>
    <div class="card-content">
      <h4 class="card-title" title="${book.title}">${book.title}</h4>
      <!-- Show Author feature -->
      <p class="card-author">By <strong>${book.author}</strong></p>
      
      ${isShelf ? `
        <!-- CRUD Update: Toggle status badge -->
        <span class="card-status-badge ${book.status === 'Reading' ? 'status-reading' : 'status-completed'}" 
              onclick="toggleReadingStatus('${book.id}')" title="Click to toggle status">
          ${book.status === 'Reading' ? '⏳ Reading' : '✓ Read'}
        </span>
      ` : ''}

      <div class="card-actions">
        ${isShelf ? `
          <button class="btn-card btn-toggle-status" onclick="toggleReadingStatus('${book.id}')">
            Toggle Status
          </button>
          <!-- CRUD Delete feature -->
          <button class="btn-card btn-delete-shelf" onclick="removeFromReadingList('${book.id}')" title="Delete from list">
            ✕
          </button>
        ` : `
          <!-- CRUD Create feature -->
          <button class="btn-card btn-add-shelf" onclick="handleCardAdd('${book.id}')">
            ${isInShelf ? "✓ In List" : "+ Add to List"}
          </button>
          <button class="btn-card btn-read-now" onclick="openReaderModal('${book.id}')">
            Details
          </button>
        `}
      </div>
    </div>
  `;

  return card;
}

function renderBooks(booksToRender) {
  booksGrid.innerHTML = "";
  if (booksToRender.length === 0) {
    booksGrid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 40px;">No books found matching criteria.</p>`;
    resultsCount.textContent = "Showing 0 books";
    return;
  }

  booksToRender.forEach(book => {
    booksGrid.appendChild(createBookCard(book, false));
  });

  resultsCount.textContent = `Showing ${booksToRender.length} book${booksToRender.length === 1 ? '' : 's'}`;
}

function renderReadingList() {
  shelfGrid.innerHTML = "";
  const sortedList = [...readingList];
  applySortOrder(sortedList, sortYear.value);

  updateShelfBadge();

  if (sortedList.length === 0) {
    shelfEmptyState.classList.remove("hidden");
    shelfGrid.classList.add("hidden");
    return;
  }

  shelfEmptyState.classList.add("hidden");
  shelfGrid.classList.remove("hidden");

  sortedList.forEach(book => {
    shelfGrid.appendChild(createBookCard(book, true));
  });
}

function updateShelfBadge() {
  shelfCountBadge.textContent = readingList.length;

  const reading = readingList.filter(b => b.status === "Reading").length;
  const completed = readingList.filter(b => b.status === "Read").length;

  if (readingCount) readingCount.textContent = reading;
  if (completedCount) completedCount.textContent = completed;
}

// -------------------------------------------------------------
// 11. 3D BOOKSHELF WHERE EACH SCROLL STEP PULLS NEXT BOOK OUT COVER-FIRST
// (Exact match to reference thecornerandco.com)
// -------------------------------------------------------------
function renderShowcase(booksList) {
  showcaseBooks = booksList.slice(0, 7);
  activeShowcaseIndex = Math.floor(showcaseBooks.length / 2);

  // Build the 3D shelf DOM elements once
  showcaseStage.innerHTML = "";

  showcaseBooks.forEach((book, index) => {
    const bookEl = document.createElement("div");
    bookEl.className = "book-3d";
    bookEl.dataset.index = index;

    bookEl.innerHTML = `
      <!-- Front Cover Face (Pulled Out Cover-First) -->
      <div class="book-cover-face">
        <img src="${book.coverUrl}" alt="${book.title}" onerror="this.src='https://via.placeholder.com/260x380/222226/ffffff?text=Cover'">
        <div class="book-cover-overlay">
          <span>FEATURED &bull; TAP TO OPEN</span>
          <strong>${book.title}</strong>
        </div>
      </div>
      <!-- Spine Face (Standing Upright on Shelf) -->
      <div class="book-spine-face" style="background-color: ${book.color || '#333'};">
        <span>${book.title}</span>
      </div>
    `;

    // Click handler:
    // If clicked book is already active in center, open the reader modal!
    // If clicked book is standing on the shelf, step and pull it out cover-first!
    bookEl.addEventListener("click", () => {
      if (index === activeShowcaseIndex) {
        openReaderModal(book.id);
      } else {
        setActiveShowcaseIndex(index);
      }
    });

    showcaseStage.appendChild(bookEl);
  });

  // Apply smooth 3D transform positions
  updateShowcasePositions();
}

function setActiveShowcaseIndex(index) {
  if (showcaseBooks.length === 0) return;
  // Circular wrapping
  if (index < 0) {
    index = showcaseBooks.length - 1;
  } else if (index >= showcaseBooks.length) {
    index = 0;
  }

  activeShowcaseIndex = index;
  updateShowcasePositions();
}

function updateShowcasePositions() {
  const bookElements = showcaseStage.querySelectorAll(".book-3d");
  if (bookElements.length === 0) return;

  bookElements.forEach((el, i) => {
    const diff = i - activeShowcaseIndex;

    if (diff === 0) {
      // CENTER ACTIVE BOOK: Pulled forward out of the shelf, flat facing camera!
      el.classList.add("is-active");
      el.style.transform = "translateX(0px) translateY(-14px) translateZ(80px) rotateY(0deg) scale(1.15)";
      el.style.zIndex = "25";
    } else if (diff < 0) {
      // LEFT STACK OF STANDING BOOKS: Spines standing in line
      el.classList.remove("is-active");
      const xOffset = -155 + (diff + 1) * 36;
      el.style.transform = `translateX(${xOffset}px) translateY(0px) translateZ(0px) rotateY(70deg) scale(0.95)`;
      el.style.zIndex = `${15 + diff}`;
    } else {
      // RIGHT STACK OF STANDING BOOKS: Spines standing in line
      el.classList.remove("is-active");
      const xOffset = 155 + (diff - 1) * 36;
      el.style.transform = `translateX(${xOffset}px) translateY(0px) translateZ(0px) rotateY(-70deg) scale(0.95)`;
      el.style.zIndex = `${15 - diff}`;
    }
  });

  // Update top metadata
  const activeBook = showcaseBooks[activeShowcaseIndex];
  if (activeBook) {
    activeBookTitleDisplay.textContent = activeBook.title;
    activeMetaLeft.textContent = activeBook.author.toUpperCase();
    activeMetaRight.textContent = `PUBLISHED ${activeBook.year}`;
  }

  // Update bottom progress bar indicator
  if (showcaseBooks.length > 1) {
    const progressPercent = (activeShowcaseIndex / (showcaseBooks.length - 1)) * 72;
    indicatorBar.style.setProperty("--indicator-pos", `${progressPercent}%`);
  }
}

// -------------------------------------------------------------
// 12. INTERACTIVE BOOK DETAILS & READER MODAL
// -------------------------------------------------------------
function openReaderModal(bookId) {
  const book = currentBooks.find(b => b.id === bookId) ||
    readingList.find(b => b.id === bookId) ||
    defaultBooks.find(b => b.id === bookId);

  if (!book) return;

  selectedBook = book;
  modalCoverImg.src = book.coverUrl;
  modalBookTitle.textContent = book.title;
  modalBookAuthor.textContent = `By ${book.author}`;
  modalYearBadge.textContent = `Year: ${book.year}`;
  modalReaderTitle.textContent = `${book.title} — Book Summary`;

  modalReaderText.innerHTML = `
    <p><strong>Synopsis:</strong> ${book.description || 'A timeless piece of literature cataloged in OpenLibrary.'}</p>
    <p>Published in the year <strong>${book.year}</strong> by <strong>${book.author}</strong>. This title is part of the worldwide open archive catalog.</p>
    <p><em>Use the button below to add this book to your personal reading list or explore its full entry on OpenLibrary.</em></p>
  `;

  const alreadyInShelf = readingList.some(item => item.id === book.id || item.title === book.title);
  if (alreadyInShelf) {
    modalAddToShelfBtn.textContent = "✓ In Reading List";
    modalAddToShelfBtn.disabled = true;
    modalAddToShelfBtn.style.opacity = "0.7";
  } else {
    modalAddToShelfBtn.textContent = "+ Add to Reading List";
    modalAddToShelfBtn.disabled = false;
    modalAddToShelfBtn.style.opacity = "1";
  }

  modalOpenLibraryLink.href = `https://openlibrary.org/search?q=${encodeURIComponent(book.title)}`;
  readerModal.classList.remove("hidden");
}

function closeModal() {
  readerModal.classList.add("hidden");
}

function handleCardAdd(bookId) {
  const book = currentBooks.find(b => b.id === bookId) || defaultBooks.find(b => b.id === bookId);
  if (book) {
    addToReadingList(book);
    renderBooks(currentBooks);
  }
}

// -------------------------------------------------------------
// 13. EVENT LISTENERS SETUP
// -------------------------------------------------------------

// 3D Bookshelf Navigation Arrows (Scroll / Step)
btnPrevBook.addEventListener("click", () => {
  setActiveShowcaseIndex(activeShowcaseIndex - 1);
});

btnNextBook.addEventListener("click", () => {
  setActiveShowcaseIndex(activeShowcaseIndex + 1);
});

// Horizontal Wheel / Trackpad Scroll Step on 3D Bookshelf
let wheelDebounce = false;
const heroSection = document.getElementById("heroExhibition") || bookshelfViewport;

heroSection.addEventListener("wheel", (e) => {
  if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || Math.abs(e.deltaY) > 20) {
    e.preventDefault();
    if (wheelDebounce) return;
    wheelDebounce = true;
    setTimeout(() => { wheelDebounce = false; }, 280);

    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (delta > 0) {
      setActiveShowcaseIndex(activeShowcaseIndex + 1);
    } else {
      setActiveShowcaseIndex(activeShowcaseIndex - 1);
    }
  }
}, { passive: false });

// Pointer Drag Support for Mouse & Touch on 3D Shelf
let isPointerDragging = false;
let startPointerX = 0;

bookshelfViewport.addEventListener("pointerdown", (e) => {
  isPointerDragging = true;
  startPointerX = e.clientX;
});

window.addEventListener("pointerup", (e) => {
  if (!isPointerDragging) return;
  isPointerDragging = false;
  const deltaX = e.clientX - startPointerX;
  if (Math.abs(deltaX) > 40) {
    if (deltaX < 0) {
      setActiveShowcaseIndex(activeShowcaseIndex + 1);
    } else {
      setActiveShowcaseIndex(activeShowcaseIndex - 1);
    }
  }
});

// Stage Indicator Click Jump
stageIndicatorTrack.addEventListener("click", (e) => {
  const rect = stageIndicatorTrack.getBoundingClientRect();
  const clickX = e.clientX - rect.left;
  const percentage = clickX / rect.width;
  const targetIndex = Math.round(percentage * (showcaseBooks.length - 1));
  setActiveShowcaseIndex(targetIndex);
});

// Form submission for search (Event search)
searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  searchBook(searchInput.value);
});

// Clear search button
btnClearSearch.addEventListener("click", () => {
  searchInput.value = "";
  currentBooks = [...defaultBooks];
  sectionTitle.textContent = "Popular Books";
  populateAuthorFilter(currentBooks);
  renderBooks(currentBooks);
  renderShowcase(currentBooks);
});

// Author filter change event
authorFilter.addEventListener("change", (e) => {
  filterByAuthor(e.target.value);
});

// Sort year change event
sortYear.addEventListener("change", (e) => {
  applySortOrder(currentBooks, e.target.value);
  renderBooks(currentBooks);
  if (!shelfSection.classList.contains("hidden")) {
    renderReadingList();
  }
});

// Navigation Tab Switching
tabDiscover.addEventListener("click", () => {
  tabDiscover.classList.add("active");
  tabShelf.classList.remove("active");
  discoverSection.classList.remove("hidden");
  shelfSection.classList.add("hidden");
  renderBooks(currentBooks);
});

tabShelf.addEventListener("click", () => {
  tabShelf.classList.add("active");
  tabDiscover.classList.remove("active");
  shelfSection.classList.remove("hidden");
  discoverSection.classList.add("hidden");
  renderReadingList();
});

btnExploreNow.addEventListener("click", () => {
  tabDiscover.click();
});

// Modal close events
btnCloseModal.addEventListener("click", closeModal);
readerModal.addEventListener("click", (e) => {
  if (e.target === readerModal) closeModal();
});

// Add from inside reader modal
modalAddToShelfBtn.addEventListener("click", () => {
  if (selectedBook) {
    const added = addToReadingList(selectedBook);
    if (added) {
      modalAddToShelfBtn.textContent = "✓ In Reading List";
      modalAddToShelfBtn.disabled = true;
    }
  }
});

// Font size controls
let currentFontSize = 16;
document.getElementById("btnFontLarger").addEventListener("click", () => {
  if (currentFontSize < 24) {
    currentFontSize += 2;
    modalReaderText.style.fontSize = `${currentFontSize}px`;
  }
});

document.getElementById("btnFontSmaller").addEventListener("click", () => {
  if (currentFontSize > 12) {
    currentFontSize -= 2;
    modalReaderText.style.fontSize = `${currentFontSize}px`;
  }
});

// Reader Theme Switcher
const themeLight = document.getElementById("themeLight");
const themeSepia = document.getElementById("themeSepia");
const themeDark = document.getElementById("themeDark");

function setReaderTheme(themeClass, activeBtn) {
  readerModal.classList.remove("theme-sepia", "theme-dark");
  if (themeClass) readerModal.classList.add(themeClass);
  [themeLight, themeSepia, themeDark].forEach(btn => btn.classList.remove("active"));
  activeBtn.classList.add("active");
}

themeLight.addEventListener("click", () => setReaderTheme("", themeLight));
themeSepia.addEventListener("click", () => setReaderTheme("theme-sepia", themeSepia));
themeDark.addEventListener("click", () => setReaderTheme("theme-dark", themeDark));

// Keyboard arrow navigation for 3D shelf
document.addEventListener("keydown", (e) => {
  if (readerModal.classList.contains("hidden")) {
    if (e.key === "ArrowLeft") {
      setActiveShowcaseIndex(activeShowcaseIndex - 1);
    } else if (e.key === "ArrowRight") {
      setActiveShowcaseIndex(activeShowcaseIndex + 1);
    }
  }
});

// -------------------------------------------------------------
// 14. INITIAL APP LAUNCH
// -------------------------------------------------------------
function initApp() {
  populateAuthorFilter(currentBooks);
  renderBooks(currentBooks);
  renderShowcase(currentBooks);
  renderReadingList();
  updateShelfBadge();
}

// Start application when DOM is loaded
document.addEventListener("DOMContentLoaded", initApp);
