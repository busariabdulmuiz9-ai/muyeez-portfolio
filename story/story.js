// REVEAL
function reveal() {
    document.querySelectorAll('.reveal').forEach(el => {
        const top = el.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (top < windowHeight - 100) {
            el.classList.add('active');
        }
    });
}

window.addEventListener('scroll', reveal);

// SKILL ANIMATION
function animateSkills() {
    document.querySelectorAll('.progress').forEach(bar => {
        const top = bar.getBoundingClientRect().top;

        if (top < window.innerHeight - 50) {
            bar.style.width = bar.dataset.width;
        }
    });
}

window.addEventListener('scroll', animateSkills);

// PARALLAX EFFECT
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    let scroll = window.scrollY;

    hero.style.transform = `translateY(${scroll * 0.3}px)`;
});

const cursor = document.querySelector('.cursor');

document.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

function pageTransition() {
    const overlay = document.querySelector('.transition');

    overlay.classList.add('active');

    setTimeout(() => {
        overlay.classList.remove('active');
    }, 600);
}

const sound = document.getElementById("hoverSound");

document.querySelectorAll("button, .project-card").forEach(el => {
    el.addEventListener("mouseenter", () => {
        sound.currentTime = 0;
        sound.play();
    });
});

window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    loader.style.display = 'none';
});