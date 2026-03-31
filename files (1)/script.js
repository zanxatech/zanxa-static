// ===== FADE-IN OBSERVER =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      const delay = entry.target.dataset.delay || 0;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, parseInt(delay));
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// ===== CONTACT MODAL =====
const contactModal = document.getElementById('contactModal');
const contactBtn = document.getElementById('contactBtn');
const closeModal = document.getElementById('closeModal');

contactBtn.addEventListener('click', () => contactModal.classList.add('active'));
closeModal.addEventListener('click', () => contactModal.classList.remove('active'));
contactModal.addEventListener('click', (e) => {
  if (e.target === contactModal) contactModal.classList.remove('active');
});

// ===== ROBOT + CHAT =====
const robot = document.getElementById('robot');
const chatPanel = document.getElementById('chatPanel');
const closeChatBtn = document.getElementById('closeChatBtn');
const chatInput = document.getElementById('chatInput');
const sendBtn = document.getElementById('sendBtn');
const chatMessages = document.getElementById('chatMessages');

robot.addEventListener('click', () => {
  chatPanel.classList.toggle('open');
});

closeChatBtn.addEventListener('click', () => {
  chatPanel.classList.remove('open');
});

function addMessage(text, isUser) {
  const msg = document.createElement('div');
  msg.className = `msg ${isUser ? 'user-msg' : 'bot-msg'}`;
  msg.innerHTML = `<p>${text}</p>`;
  chatMessages.appendChild(msg);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTyping() {
  const typing = document.createElement('div');
  typing.className = 'msg bot-msg typing-indicator';
  typing.id = 'typingIndicator';
  typing.innerHTML = '<span></span><span></span><span></span>';
  chatMessages.appendChild(typing);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function removeTyping() {
  const t = document.getElementById('typingIndicator');
  if (t) t.remove();
}

async function sendMessage() {
  const text = chatInput.value.trim();
  if (!text) return;

  chatInput.value = '';
  addMessage(text, true);
  showTyping();

  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: text })
    });

    const data = await res.json();
    removeTyping();
    addMessage(data.reply || 'Sorry, I could not process that.', false);
  } catch (err) {
    removeTyping();
    addMessage('Unable to connect right now. Please reach out via our contact options!', false);
  }
}

sendBtn.addEventListener('click', sendMessage);
chatInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') sendMessage();
});

// ===== STAGGERED CARD DELAYS =====
document.querySelectorAll('.service-card').forEach((card, i) => {
  card.style.transitionDelay = `${i * 80}ms`;
});
