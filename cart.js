function getCart() {
  const raw = localStorage.getItem('bgshop-cart');
  if (!raw) return [];
  return JSON.parse(raw);
}

function saveCart(cart) {
  localStorage.setItem('bgshop-cart', JSON.stringify(cart));
}

function addToCart(id, title, price, image) {
  const cart = getCart();
  const already = cart.find(function (item) {
    return item.id === id;
  });

  if (already) {
    already.quantity += 1;
  } else {
    cart.push({ id: id, title: title, price: price, image: image, quantity: 1 });
  }

  saveCart(cart);
  updateCartCount();
  showToast();
}

function removeFromCart(id) {
  const next = getCart().filter(function (item) {
    return item.id !== id;
  });
  saveCart(next);
  updateCartCount();
  if (typeof renderCart === 'function') renderCart();
}

function updateCartCount() {
  const cart = getCart();
  let n = 0;
  for (let i = 0; i < cart.length; i++) n += cart[i].quantity;
  const el = document.getElementById('cartCount');
  if (el) el.textContent = n;
}

function showToast() {
  const old = document.querySelector('.toast');
  if (old) old.remove();

  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = 'Sepete eklendi';
  document.body.appendChild(t);

  setTimeout(function () {
    t.classList.add('show');
  }, 10);

  setTimeout(function () {
    t.classList.remove('show');
    setTimeout(function () {
      t.remove();
    }, 300);
  }, 2000);
}
