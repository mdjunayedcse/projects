// 1. Documents & Gallery Category Filtering
function setupFilter(btnSelector, cardSelector) {
  const buttons = document.querySelectorAll(btnSelector);
  const cards = document.querySelectorAll(cardSelector);
  if (!buttons.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.dataset.filter;
      buttons.forEach((b) => b.classList.remove('btn-primary'));
      btn.classList.add('btn-primary');

      cards.forEach((card) => {
        const match = selected === 'all' || card.dataset.category === selected;
        card.classList.toggle('hidden', !match);
      });
    });
  });
}

setupFilter('.doc-filter', '.doc-card');
setupFilter('.photo-filter', '.photo-card');

// 2. Gallery Image Zoom Modal (DaisyUI native dialog)
const zoomModal = document.getElementById('zoomModal');
const zoomImage = document.getElementById('zoomImage');
const zoomTitle = document.getElementById('zoomTitle');
const zoomDownload = document.getElementById('zoomDownload');

if (zoomModal) {
  document.querySelectorAll('.zoom-btn, .zoom-trigger').forEach((el) => {
    el.addEventListener('click', () => {
      const src = el.dataset.src || el.src;
      const title = el.dataset.title || 'Image Preview';
      zoomImage.src = src;
      zoomTitle.textContent = title;
      zoomDownload.href = src;
      zoomModal.showModal();
    });
  });
}

// 3. Contact Form Submission Feedback
const contactForm = document.getElementById('contactForm');
const formAlert = document.getElementById('formAlert');
const formAlertText = document.getElementById('formAlertText');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const file = document.getElementById('attachment').files[0];
    const fileNote = file ? ` with attachment "${file.name}"` : '';

    formAlertText.textContent = `Thank you, ${name}! Your submission${fileNote} has been recorded. Our archive administrators will contact you soon.`;
    formAlert.classList.remove('hidden');
    contactForm.reset();
  });
}
