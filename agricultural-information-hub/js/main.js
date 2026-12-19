// 1. Farming Guides Category Filter
const filterButtons = document.querySelectorAll('.guide-filter');
const guideCards = document.querySelectorAll('.guide-card');

if (filterButtons.length > 0) {
  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selected = button.dataset.filter;

      filterButtons.forEach((btn) => btn.classList.remove('btn-primary'));
      button.classList.add('btn-primary');

      guideCards.forEach((card) => {
        const match = selected === 'all' || card.dataset.category === selected;
        card.classList.toggle('hidden', !match);
      });
    });
  });
}

// 2. Contact Form Submission Feedback
const contactForm = document.getElementById('contactForm');
const formAlert = document.getElementById('formAlert');
const formAlertText = document.getElementById('formAlertText');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const attachment = document.getElementById('attachment').files[0];
    const fileNote = attachment ? ` with attachment "${attachment.name}"` : '';

    formAlertText.textContent = `Thank you, ${name}! Your inquiry${fileNote} has been submitted successfully. Our experts will reply soon.`;
    formAlert.classList.remove('hidden');
    contactForm.reset();
  });
}
