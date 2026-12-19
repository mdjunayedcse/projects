// Current date and time (all pages)
const dateTimeEl = document.getElementById('datetime');

function showDateTime() {
  dateTimeEl.textContent = new Date().toLocaleString('en-GB', { dateStyle: 'full', timeStyle: 'medium' });
}

showDateTime();
setInterval(showDateTime, 1000);
