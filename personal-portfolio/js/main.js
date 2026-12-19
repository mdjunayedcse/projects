// 1. Live Date & Time in Footer (Runs on all pages)
function updateDateTime() {
  const el = document.getElementById('liveDateTime');
  if (el) {
    el.textContent = new Date().toLocaleString();
  }
}
updateDateTime();
setInterval(updateDateTime, 1000);

// 2. Contact Form Validation
const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const address = document.getElementById('address').value.trim();
    const message = document.getElementById('message').value.trim();

    const checks = [
      { id: 'nameError', valid: name.length >= 2 },
      { id: 'emailError', valid: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) },
      { id: 'phoneError', valid: /^[0-9+\-\s]{7,}$/.test(phone) },
      { id: 'addressError', valid: address.length >= 3 },
      { id: 'messageError', valid: message.length >= 10 },
    ];

    let allValid = true;
    checks.forEach(({ id, valid }) => {
      document.getElementById(id).classList.toggle('hidden', valid);
      if (!valid) allValid = false;
    });

    const alertBox = document.getElementById('formAlert');
    const alertText = document.getElementById('formAlertText');

    if (allValid) {
      alertText.textContent = `Thank you, ${name}! Your message has been submitted successfully. I will reply soon.`;
      alertBox.classList.remove('hidden');
      contactForm.reset();
    } else {
      alertBox.classList.add('hidden');
    }
  });
}
