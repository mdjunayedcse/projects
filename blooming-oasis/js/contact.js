// Contact page: demo live chat and form confirmation popup
const chatLog = document.getElementById('chat-log');
const chatForm = document.getElementById('chat-form');
const chatInput = document.getElementById('chat-input');

const REPLIES = [
  { words: ['water'], text: 'Water when the top few centimetres of soil are dry, and make sure the pot drains.' },
  { words: ['yellow'], text: 'Yellow leaves are often caused by too much water. Check the soil and the drainage.' },
  { words: ['light', 'sun'], text: 'Most houseplants like bright, indirect light. Avoid hot direct sun on the leaves.' },
  { words: ['pet', 'cat', 'dog'], text: 'Try the Plant Matchmaker quiz on the home page. It can filter for pet-friendly plants.' },
];
const DEFAULT_REPLY = 'Thanks for your question. Tell me the plant name and what you see, and I will help.';

function addMessage(text, fromUser) {
  const row = document.createElement('div');
  row.className = 'chat ' + (fromUser ? 'chat-end' : 'chat-start');
  const bubble = document.createElement('div');
  bubble.className = 'chat-bubble' + (fromUser ? ' chat-bubble-primary' : '');
  bubble.textContent = text;
  row.appendChild(bubble);
  chatLog.appendChild(row);
  chatLog.scrollTop = chatLog.scrollHeight;
}

chatForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const question = chatInput.value.trim();
  if (!question) return;
  addMessage(question, true);
  chatInput.value = '';

  const match = REPLIES.find((reply) => reply.words.some((word) => question.toLowerCase().includes(word)));
  setTimeout(() => addMessage(match ? match.text : DEFAULT_REPLY, false), 700);
});

const contactForm = document.getElementById('contact-form');
const confirmModal = document.getElementById('confirm-modal');

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  confirmModal.showModal();
  contactForm.reset();
});
