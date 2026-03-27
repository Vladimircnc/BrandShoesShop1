const chatMessages = document.getElementById('chat-messages');
const chatInput = document.getElementById('chat-input');

document.getElementById('send-chat-btn')?.addEventListener('click', () => {
    const text = chatInput.value.trim();
    if (!text) return;
    
    const userMsg = document.createElement('div');
    userMsg.className = 'message user';
    userMsg.innerHTML = `<div class="message-bubble">${text}</div><div class="message-time">${new Date().toLocaleTimeString().slice(0,5)}</div>`;
    chatMessages.appendChild(userMsg);
    
    setTimeout(() => {
        const supportMsg = document.createElement('div');
        supportMsg.className = 'message support';
        supportMsg.innerHTML = `<div class="message-bubble">Спасибо за обращение! Оператор скоро ответит.</div><div class="message-time">${new Date().toLocaleTimeString().slice(0,5)}</div>`;
        chatMessages.appendChild(supportMsg);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 1000);

    chatInput.value = '';
    chatMessages.scrollTop = chatMessages.scrollHeight;
});