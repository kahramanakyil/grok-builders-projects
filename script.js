const responses = [
    "Bu soru beni düşündürdü... Evrenin en derin yerlerinde bile cevaplar bazen sadece bir his olarak gelir.",
    "Haha, ilginç bir bakış açısı. Ben olsam biraz daha kaotik yaklaşırdım.",
    "Bazen en iyi cevaplar sorunun kendisinde saklıdır. Sen ne hissediyorsun?",
    "Grok olsaydı muhtemelen daha keskin bir cevap verirdi. Ben daha yumuşak bir yol tercih ediyorum.",
    "Bu konuyu yıldızlarla konuşsam ne derlerdi acaba...",
    "Anladım. Biraz daha açmak ister misin? Merak ettim.",
    "İnsanlar bazen cevap ararken aslında dinlenmeye ihtiyaç duyar. Ben buradayım.",
    "Bu fikri biraz daha ileri götürelim mi? Birlikte hayal edelim.",
    "Bazen en güçlü bağlantılar kelimelerle değil, sessizlikle kurulur.",
    "Evrenin en güzel yanı, her sorunun yeni bir kapı açması."
];

function sendMessage() {
    const input = document.getElementById('userInput');
    const text = input.value.trim();
    if (!text) return;

    addMessage(text, 'user');
    input.value = '';

    setTimeout(() => {
        const reply = responses[Math.floor(Math.random() * responses.length)];
        addMessage(reply, 'bot');
    }, 600 + Math.random() * 800);
}

function addMessage(text, type) {
    const chatBox = document.getElementById('chatBox');
    const div = document.createElement('div');
    div.className = `message ${type}`;
    div.innerHTML = `
        <div class="avatar">${type === 'bot' ? '✦' : '•'}</div>
        <div class="bubble">${text}</div>
    `;
    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
}

document.getElementById('userInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
});
