
const starsContainer = document.getElementById('stars');

// Создаём звёздное небо
if (starsContainer) {
    for (let i = 0; i < 100; i++) {
        const star = document.createElement('div');

        star.classList.add('star');

        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';

        star.style.animationDelay = Math.random() * 3 + 's';
        star.style.opacity = Math.random();

        starsContainer.appendChild(star);
    }
}

// Параллакс при движении мыши
const background = document.querySelector('.background');

document.addEventListener('mousemove', (event) => {
    if (!background) return;

    const x = (event.clientX / window.innerWidth - 0.5) * 10;
    const y = (event.clientY / window.innerHeight - 0.5) * 10;

    background.style.transform =
        `scale(1.04) translate(${x}px, ${y}px)`;
});
