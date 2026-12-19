// Product page: price total, add to cart popup, plant parent tips
const cartForm = document.getElementById('cart-form');
const totalEl = document.getElementById('total');
const cartModal = document.getElementById('cart-modal');
const cartSummary = document.getElementById('cart-summary');
const SELECTED = 'input[data-price]:checked, option[data-price]:checked';

function getTotal() {
  let total = 0;
  cartForm.querySelectorAll(SELECTED).forEach((item) => {
    total += Number(item.dataset.price);
  });
  return total;
}

function updateTotal() {
  totalEl.textContent = '$' + getTotal().toFixed(2);
}

cartForm.addEventListener('change', updateTotal);
updateTotal();

cartForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const items = [...cartForm.querySelectorAll(SELECTED)].map((item) => item.dataset.label);
  cartSummary.textContent = 'Monstera deliciosa: ' + items.join(', ') + '. Total ' + totalEl.textContent + '.';
  cartModal.showModal();
});

// Plant Parent Tips: add a new tip to the list (stays on this page only)
const tipForm = document.getElementById('tip-form');
const tipsList = document.getElementById('tips-list');

tipForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(tipForm);
  const photo = data.get('photo');

  const row = document.createElement('div');
  row.className = 'chat chat-start';

  const header = document.createElement('div');
  header.className = 'chat-header';
  header.textContent = data.get('author');

  const bubble = document.createElement('div');
  bubble.className = 'chat-bubble';
  bubble.textContent = data.get('tip');

  if (photo && photo.size > 0) {
    const picture = document.createElement('img');
    picture.src = URL.createObjectURL(photo);
    picture.alt = 'Photo shared by ' + data.get('author');
    picture.className = 'mt-2 rounded-box max-h-40';
    bubble.appendChild(picture);
  }

  row.append(header, bubble);
  tipsList.prepend(row);
  tipForm.reset();
});
