// === Book data (extended with genres & description) ===
const books = [
  { id: 'midnight-library', name: "The Midnight Library", author: "Matt Haig", price: 320, genre: "Fiction", cover: "https://covers.openlibrary.org/b/id/8226191-L.jpg", desc: "A novel about regret, choices and second chances." },
  { id: 'atomic-habits', name: "Atomic Habits", author: "James Clear", price: 400, genre: "Self-Help", cover: "https://covers.openlibrary.org/b/id/10509139-L.jpg", desc: "A practical guide to building good habits and breaking bad ones." },
  { id: 'alchemist', name: "The Alchemist", author: "Paulo Coelho", price: 230, genre: "Philosophy", cover: "https://covers.openlibrary.org/b/id/8231991-L.jpg", desc: "A fable about following your dream and listening to your heart." },
  { id: 'crawdads', name: "Where the Crawdads Sing", author: "Delia Owens", price: 360, genre: "Mystery", cover: "https://covers.openlibrary.org/b/id/8231856-L.jpg", desc: "Nature, solitude and a decades-old mystery." },
  { id: 'educated', name: "Educated", author: "Tara Westover", price: 380, genre: "Memoir", cover: "https://covers.openlibrary.org/b/id/8281996-L.jpg", desc: "A memoir about a woman who leaves her survivalist family to pursue education." },
  { id: 'becoming', name: "Becoming", author: "Michelle Obama", price: 450, genre: "Memoir", cover: "https://covers.openlibrary.org/b/id/8231826-L.jpg", desc: "Reflections on upbringing, work, and public life." },
  { id: '1984', name: "1984", author: "George Orwell", price: 250, genre: "Dystopia", cover: "https://covers.openlibrary.org/b/id/7222246-L.jpg", desc: "A classic dystopian novel about surveillance and control." },
  { id: 'hobbit', name: "The Hobbit", author: "J.R.R. Tolkien", price: 280, genre: "Fantasy", cover: "https://covers.openlibrary.org/b/id/6979861-L.jpg", desc: "Bilbo's unexpected journey and adventure." },
  { id: 'harry1', name: "Harry Potter and the Sorcerer's Stone", author: "J.K. Rowling", price: 350, genre: "Fantasy", cover: "https://covers.openlibrary.org/b/id/7888781-L.jpg", desc: "The start of Harry Potter's magical journey." },
  { id: 'greatgatsby', name: "The Great Gatsby", author: "F. Scott Fitzgerald", price: 220, genre: "Classic", cover: "https://covers.openlibrary.org/b/id/7222276-L.jpg", desc: "A portrait of the Roaring Twenties and lost love." }
];

// Populate recommended and trending sections on load
document.addEventListener('DOMContentLoaded', () => {
  const recommendedDiv = document.getElementById('recommended');
  const trendingDiv = document.getElementById('trending');

  // pick first 3 for recommended and next 3 for trending (simple)
  const recommended = books.slice(0,3);
  const trending = books.slice(3,6);

  recommended.forEach(b => recommendedDiv.appendChild(createBookCard(b)));
  trending.forEach(b => trendingDiv.appendChild(createBookCard(b)));

  // load saved theme
  const savedTheme = localStorage.getItem('shelfwise-theme');
  if (savedTheme === 'light') document.body.classList.add('light-mode');
});

function createBookCard(book) {
  const div = document.createElement('div');
  div.className = 'book-card';
  div.tabIndex = 0;
  div.innerHTML = `
    <img src="${book.cover}" alt="${book.name} cover" />
    <h3>${book.name}</h3>
    <p>By ${book.author}</p>
  `;
  div.addEventListener('click', () => {
    // navigate to review/detail page passing id
    window.location.href = `reviews.html?book=${encodeURIComponent(book.id)}`;
  });
  // keyboard friendly
  div.addEventListener('keypress', (e) => { if (e.key === 'Enter') div.click(); });
  return div;
}

// === Search suggestions ===
function handleSearch(value) {
  const resultsDiv = document.getElementById('search-results');
  resultsDiv.innerHTML = '';
  const q = (value || '').trim();
  if (!q) return;

  const filtered = books.filter(book =>
    book.name.toLowerCase().includes(q.toLowerCase()) ||
    book.author.toLowerCase().includes(q.toLowerCase()) ||
    book.genre.toLowerCase().includes(q.toLowerCase())
  );

  if (filtered.length === 0) {
    const p = document.createElement('p');
    p.textContent = 'No results';
    resultsDiv.appendChild(p);
    return;
  }

  filtered.slice(0,10).forEach(book => {
    const p = document.createElement('p');
    p.innerHTML = `<strong>${book.name}</strong><span class="meta"> — ${book.author} • ${book.genre}</span>`;
    p.addEventListener('click', () => {
      // go to detailed review page with book id
      window.location.href = `reviews.html?book=${encodeURIComponent(book.id)}`;
    });
    resultsDiv.appendChild(p);
  });
}

// === Theme toggle helper ===
function toggleTheme(iconEl) {
  document.body.classList.toggle('light-mode');
  // toggle icon style - keep behavior from your original
  iconEl.classList.toggle('fa-lightbulb');
  iconEl.classList.toggle('fa-moon');
  // persist
  if (document.body.classList.contains('light-mode')) localStorage.setItem('shelfwise-theme','light');
  else localStorage.removeItem('shelfwise-theme');
}
