
const CATALOG = BOOKS; // reuse shared dataset
let CART = JSON.parse(localStorage.getItem('shelfwise-cart') || '[]');

document.addEventListener('DOMContentLoaded', () => {
  const catalogEl = document.getElementById('catalog');
  if(!catalogEl) return;
  renderCatalog();
  renderCart();

  document.getElementById('clear-cart').addEventListener('click', () => {
    CART = []; syncCart(); renderCart();
  });
  document.getElementById('checkout').addEventListener('click', () => {
    if(CART.length===0){ alert('Cart empty'); return; }
    alert('Checkout simulated. Thank you!');
    CART = []; syncCart(); renderCart();
  });

  // If a book query param provided (from reviews detail buy button), optionally pre-add
  const pre = queryParam('book');
  if(pre){
    const b = CATALOG.find(x => x.id===pre);
    if(b){ /* show highlight but do not auto-add */ }
  }
});

function renderCatalog(){
  const catalogEl = document.getElementById('catalog');
  catalogEl.innerHTML = '';
  CATALOG.forEach(b => {
    const div = document.createElement('div'); div.className='catalog-card';
    div.innerHTML = `
      <img src="${b.cover}" alt="${b.name}" />
      <h4>${b.name}</h4>
      <p>${b.author}</p>
      <p>₹${b.price}</p>
      <div class="catalog-actions">
        <button class="buy-btn" data-id="${b.id}">Buy</button>
        <button class="rent-btn" data-id="${b.id}">Rent</button>
        <button class="detail-btn" data-id="${b.id}">Details</button>
      </div>
    `;
    catalogEl.appendChild(div);
  });

  catalogEl.querySelectorAll('.buy-btn').forEach(b => b.addEventListener('click', ()=> addToCart(b.dataset.id,'buy')));
  catalogEl.querySelectorAll('.rent-btn').forEach(b => b.addEventListener('click', ()=> addToCart(b.dataset.id,'rent')));
  catalogEl.querySelectorAll('.detail-btn').forEach(b => b.addEventListener('click', ()=> location.href = `reviews.html?book=${encodeURIComponent(b.dataset.id)}`));
}

function addToCart(id,mode){
  const item = CATALOG.find(x => x.id === id);
  if(!item) return;
  CART.push({ id:item.id, name:item.name, price:item.price, mode });
  syncCart(); renderCart();
}

function syncCart(){ localStorage.setItem('shelfwise-cart', JSON.stringify(CART)); }

function renderCart(){
  const ul = document.getElementById('cart-list');
  ul.innerHTML = '';
  if(CART.length===0){ ul.innerHTML = '<li>Your cart is empty</li>'; return; }
  CART.forEach((c, idx) => {
    const li = document.createElement('li');
    li.innerHTML = `<span>${c.name} <small style="color:var(--muted)">(${c.mode})</small></span><span>₹${c.price}</span><button data-idx="${idx}" class="remove" style="background:transparent;border:none;color:var(--muted);cursor:pointer">✕</button>`;
    ul.appendChild(li);
  });
  ul.querySelectorAll('.remove').forEach(btn => btn.addEventListener('click', ()=> {
    CART.splice(parseInt(btn.dataset.idx),1);
    syncCart(); renderCart();
  }));
}
