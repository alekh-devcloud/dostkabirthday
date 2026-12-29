function createFloatingHearts() {
    const container = document.getElementById('heartsContainer');
    if (!container) return;

    const symbols = ['❤️', '💖', '💕', '💗', '✨', '🌸'];
    const totalHearts = 18;

    for (let i = 0; i < totalHearts; i++) {
        const heart = document.createElement('span');
        heart.className = 'floating-heart';
        heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
        heart.style.left = `${Math.random() * 100}%`;
        heart.style.fontSize = `${14 + Math.random() * 16}px`;
        heart.style.animationDuration = `${8 + Math.random() * 10}s`;
        heart.style.animationDelay = `${Math.random() * 8}s`;
        container.appendChild(heart);
    }
}

function launchHeartBurst(originX, originY) {
    const symbols = ['💖', '❤️', '🎉', '✨', '💕', '🥰'];
    const count = 22;

    for (let i = 0; i < count; i++) {
        const particle = document.createElement('span');
        particle.className = 'burst-particle';
        particle.textContent = symbols[Math.floor(Math.random() * symbols.length)];

        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
        const distance = 75 + Math.random() * 130;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance - 35;
        const rot = (Math.random() - 0.5) * 160;

        particle.style.left = `${originX}px`;
        particle.style.top = `${originY}px`;
        particle.style.fontSize = `${18 + Math.random() * 14}px`;
        particle.style.setProperty('--tx', `${tx}px`);
        particle.style.setProperty('--ty', `${ty}px`);
        particle.style.setProperty('--rot', `${rot}deg`);

        document.body.appendChild(particle);

        setTimeout(() => {
            particle.remove();
        }, 1500);
    }
}
