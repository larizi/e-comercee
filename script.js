
const cartBtn = document.getElementById('cartBtn');
const cartModal = new bootstrap.Modal(document.getElementById('cartModal'));
const cartItemsList = document.getElementById('cartItems');
const cartTotalEl = document.getElementById('cartTotal');
const cartCount = document.getElementById('cartCount');
const clearCartBtn = document.getElementById('clearCartBtn');
const checkoutBtn = document.getElementById('checkoutBtn');
let cart = [];

function updateCartUI() {
  cartItemsList.innerHTML = '';
  let total = 0;
  cart.forEach((item, index) => {
    total += item.price;
    const li = document.createElement('li');
    li.className = 'list-group-item d-flex justify-content-between align-items-center';
    li.textContent = `${item.name} - R$ ${item.price.toFixed(2)}`;
    const removeBtn = document.createElement('button');
    removeBtn.className = 'btn btn-sm btn-danger';
    removeBtn.textContent = 'Remover';
    removeBtn.addEventListener('click', () => {
      cart.splice(index, 1);
      updateCartUI();
    });
    li.appendChild(removeBtn);
    cartItemsList.appendChild(li);
  });
  cartTotalEl.textContent = total.toFixed(2);
  cartCount.textContent = cart.length;
  cartCount.style.display = cart.length === 0 ? 'none' : 'inline-block';
}

document.querySelectorAll('.buy-btn').forEach(button => {
  button.addEventListener('click', () => {
    const name = button.getAttribute('data-name');
    const price = parseFloat(button.getAttribute('data-price'));
    cart.push({ name, price });
    updateCartUI();
    alert(`${name} adicionado ao carrinho!`);
  });
});

cartBtn.addEventListener('click', () => {
  updateCartUI();
  cartModal.show();
});

clearCartBtn.addEventListener('click', () => {
  if (confirm('Deseja realmente limpar o carrinho?')) {
    cart = [];
    updateCartUI();
  }
});

checkoutBtn.addEventListener('click', () => {
  if (cart.length === 0) {
    alert('Seu carrinho está vazio!');
    return;
  }
  alert('Compra finalizada! Obrigado pela preferência.');
  cart = [];
  updateCartUI();
  cartModal.hide();
});


updateCartUI();
