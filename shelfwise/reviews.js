
const books = [
  { title: "The Midnight Library", genre: "Fiction", review: "A beautiful exploration of choices and regrets." , cover:"https://covers.openlibrary.org/b/id/8226191-L.jpg"},
  { title: "Educated", genre: "Non-Fiction", review: "A memoir about family and the transformative power of education.", cover:"https://covers.openlibrary.org/b/id/8281996-L.jpg"},
  { title: "Harry Potter and the Sorcerer's Stone", genre: "Fantasy", review: "The start of an epic magical adventure.", cover:"https://covers.openlibrary.org/b/id/7984916-L.jpg"},
  { title: "Atomic Habits", genre: "Self-Help", review: "Practical advice on building good habits and breaking bad ones.", cover:"https://covers.openlibrary.org/b/id/10509139-L.jpg"},
  { title: "The Alchemist", genre: "Fiction", review: "A journey of self-discovery and following your dreams.", cover:"https://covers.openlibrary.org/b/id/8231991-L.jpg"}
];

// Initial render
filterBooks('Fiction');

function filterBooks(genre) {
  const container = document.getElementById('books-container');
  container.innerHTML = '';

  const filtered = books.filter(book => book.genre === genre);

  filtered.forEach(book => {
    const card = document.createElement('div');
    card.className = 'book-card';

    const img = document.createElement('img');
    img.src = book.cover;

    const title = document.createElement('h4');
    title.textContent = book.title;

    const btn = document.createElement('button');
    btn.textContent = 'Yes';
    btn.onclick = () => showReview(book);

    card.appendChild(img);
    card.appendChild(title);
    card.appendChild(btn);

    container.appendChild(card);
  });
}

function showReview(book) {
  document.getElementById('modal-title').textContent = book.title;
  document.getElementById('modal-review').textContent = book.review;
  document.getElementById('review-modal').style.display = 'block';
}

function closeModal() {
  document.getElementById('review-modal').style.display = 'none';
}
