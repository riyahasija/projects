/* Shared dataset used across pages */
const BOOKS = [
  { id:'midnight-library', name:'The Midnight Library', author:'Matt Haig', genre:'Fiction', price:320, cover:'https://covers.openlibrary.org/b/id/8226191-L.jpg', review: 'A gentle, moving novel about regret and second chances.' },
  { id:'atomic-habits', name:'Atomic Habits', author:'James Clear', genre:'Self-Help', price:400, cover:'https://covers.openlibrary.org/b/id/10509139-L.jpg', review: 'Clear, practical tactics to form good habits.' },
  { id:'alchemist', name:'The Alchemist', author:'Paulo Coelho', genre:'Philosophy', price:230, cover:'https://covers.openlibrary.org/b/id/8231991-L.jpg', review: 'A short, lyrical fable about following your heart.' },
  { id:'crawdads', name:'Where the Crawdads Sing', author:'Delia Owens', genre:'Mystery', price:360, cover:'https://covers.openlibrary.org/b/id/8231856-L.jpg', review: 'Nature, isolation, and a mysterious crime woven together.' },
  { id:'educated', name:'Educated', author:'Tara Westover', genre:'Memoir', price:380, cover:'https://covers.openlibrary.org/b/id/8281996-L.jpg', review: 'A powerful memoir about education and escape.' },
  { id:'becoming', name:'Becoming', author:'Michelle Obama', genre:'Memoir', price:450, cover:'https://covers.openlibrary.org/b/id/8231826-L.jpg', review: 'Intimate reflections and stories from a remarkable life.' },
  { id:'1984', name:'1984', author:'George Orwell', genre:'Dystopia', price:250, cover:'https://covers.openlibrary.org/b/id/7222246-L.jpg', review: 'A chilling classic about surveillance and control.' },
  { id:'hobbit', name:'The Hobbit', author:'J.R.R. Tolkien', genre:'Fantasy', price:280, cover:'https://covers.openlibrary.org/b/id/6979861-L.jpg', review: "Bilbo's adventure — cozy, adventurous fantasy." },
  { id:'harry1', name:"Harry Potter and the Sorcerer's Stone", author:'J.K. Rowling', genre:'Fantasy', price:350, cover:'https://covers.openlibrary.org/b/id/7888781-L.jpg', review: 'The magical beginning of Harry Potter’s story.' },
  { id:'greatgatsby', name:'The Great Gatsby', author:'F. Scott Fitzgerald', genre:'Classic', price:220, cover:'https://covers.openlibrary.org/b/id/7222276-L.jpg', review: 'A portrait of longing and excess in the Jazz Age.' }
];

/* ---------- Search suggestions (project.html) ---------- */
function handleSearch(q){
  const results = document.getElementById('search-results');
  if(!results) return;
  results.innerHTML = '';
  const val = (q||'').trim();
  if(!val) return;
  const found = BOOKS.filter(b =>
    b.name.toLowerCase().includes(val.toLowerCase()) ||
    b.author.toLowerCase().includes(val.toLowerCase()) ||
    b.genre.toLowerCase().includes(val.toLowerCase())
  );
  if(found.length === 0){
    const p = document.createElement('p'); p.textContent = 'No results'; results.appendChild(p); return;
  }
  found.slice(0,10).forEach(b=>{
    const p = document.createElement('p');
    p.innerHTML = `<strong>${b.name}</strong><span class="meta"> — ${b.author} • ${b.genre}</span>`;
    p.addEventListener('click', ()=> {
      // go to reviews page with book id
      location.href = `reviews.html?book=${encodeURIComponent(b.id)}`;
    });
    results.appendChild(p);
  });
}

/* ---------- Theme toggle (persisted) ---------- */
function toggleTheme(iconEl){
  document.body.classList.toggle('light-mode');
  iconEl.classList.toggle('fa-lightbulb');
  iconEl.classList.toggle('fa-moon');
  if(document.body.classList.contains('light-mode')) localStorage.setItem('shelfwise-theme','light');
  else localStorage.removeItem('shelfwise-theme');
}
/* apply theme on load */
document.addEventListener('DOMContentLoaded', () => {
  if(localStorage.getItem('shelfwise-theme') === 'light') document.body.classList.add('light-mode');

  // populate home page cards if present
  const recommendedEl = document.getElementById('recommended');
  const trendingEl = document.getElementById('trending');
  if(recommendedEl){
    BOOKS.slice(0,3).forEach(b => recommendedEl.appendChild(makeBookCard(b)));
  }
  if(trendingEl){
    BOOKS.slice(3,6).forEach(b => trendingEl.appendChild(makeBookCard(b)));
  }

  // close search results when clicking outside
  document.addEventListener('click', (e) => {
    const sr = document.getElementById('search-results');
    const sb = document.getElementById('searchbar');
    if(!sr) return;
    if(e.target === sb || sb && sb.contains(e.target)) return;
    if(!sr.contains(e.target)) sr.innerHTML = '';
  });
});

/* helper to create home/trending book cards */
function makeBookCard(b){
  const div = document.createElement('div');
  div.className = 'book-card';
  div.tabIndex = 0;
  div.innerHTML = `
    <img src="${b.cover}" alt="${b.name}" />
    <h3>${b.name}</h3>
    <p>By ${b.author}</p>
  `;
  div.addEventListener('click', ()=> location.href = `reviews.html?book=${encodeURIComponent(b.id)}`);
  return div;
}

/* ---------- Utility to read query param for other pages ---------- */
function queryParam(name){
  return new URLSearchParams(location.search).get(name);
}
