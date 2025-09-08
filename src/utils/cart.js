export function getCart(email) {
  const carts = JSON.parse(localStorage.getItem("carts")) || {};
  return carts[email] || [];
}

export function saveCart(email, cart) {
  const carts = JSON.parse(localStorage.getItem("carts")) || {};
  carts[email] = cart;
  localStorage.setItem("carts", JSON.stringify(carts));
}

export function addToCart(email, product) {
  const cart = getCart(email);
  cart.push(product);
  saveCart(email, cart);
}

export function removeFromCart(email, index) {
  const cart = getCart(email);
  cart.splice(index, 1);
  saveCart(email, cart);
}
