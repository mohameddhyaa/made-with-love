const quotes = [
    "You're the girl of my dreams. — TV Girl",
    "I'll give you the moon, the stars, and the sun. — Chase Atlantic",
    "You're the only one I want. — Cigarettes After Sex",
    "I'm falling for you, every single day. — Chase Atlantic",
    "Your voice is like my favorite song on repeat. — TV Girl",
    "Heaven is whenever I’m with you. — Cigarettes After Sex",
    "You're a dream that I never want to wake up from. — TV Girl",
    "You’re the high that I never want to come down from. — Chase Atlantic",
    "You've got that something I can't explain. — TV Girl",
    "I'd go anywhere just to be where you are. — Chase Atlantic",
    "I'm obsessed with the way you look at me. — TV Girl",
    "You're the melody I've been looking for. — Chase Atlantic",
    "Every time I see you, it’s like the first time. — TV Girl",
    "You are the poetry I never knew I could write. — Cigarettes After Sex",
    "You're my favorite place to be. — Chase Atlantic",
    "Just a girl who makes the whole world feel bright. — TV Girl",
    "My heart is safe whenever it's with you. — Sailor Songs",
    "You're the sweetest memory I’ve ever had. — Cigarettes After Sex",
    "You're the main character in every song I hear. — TV Girl",
    "You’re the sunshine even on the cloudiest days. — Sailor Songs",
    "Being with you feels like a Sunday morning.",
    "You're the best part of every day.",
    "I'm so proud of the person you are.",
    "You make the world a better place just by being in it.",
    "You're the most beautiful person I know, inside and out.",
    "You are my favorite kind of magic.",
    "You're the first thing I think about when I wake up.",
    "Your happiness is my favorite thing to see.",
    "You're my safe haven.",
    "You make my heart feel so full.",
    "You're a rare find, and I'm glad I found you.",
    "You are more than enough, exactly as you are.",
    "You're the greatest gift I've ever received.",
    "You're simply unforgettable. — TV Girl",
    "I think I’d miss you even if we’d never met.",
    "You’re the only star I see.",
    "I’m much more 'me' when I’m with you.",
    "Your smile is my favorite destination.",
    "You're the highlight of my life.",
    "I love you for your beautiful heart.",
    "You're the reason I believe in good things.",
    "I'll always choose you, every single time.",
    "You are so loved, more than you know.",
    "Everything is better when we're together.",
    "I'm so grateful for our connection.",
    "You're my favorite thought.",
    "I'll never get tired of looking at you.",
    "You're my dream come true.",
    "I promise to always value you.",
    "You're the best thing that ever happened to me.",
    "I love you more than words can say.",
    "I'm so happy we share the same world.",
    "You make me smile without even trying.",
    "You're a dream I never want to end. — TV Girl",
    "You're the star of my life's movie.",
    "You're the most special person I've ever known.",
    "I love every little thing about you.",
    "I'll always be here to hold your hand.",
    "I'm so glad our paths crossed.",
    "I love the way you see the world.",
    "You're my beautiful mystery.",
    "I'll always adore you.",
    "You're my world, my everything.",
    "You are simply perfect."
];

let isRunning = false;

function nextInspire() {
    if (isRunning) return;
    isRunning = true;

    const display = document.getElementById('quote-text');
    const btn = document.getElementById('action-btn');
    
    btn.disabled = true;
    display.classList.add('shuffling');

    let shuffleCount = 0;
    const shuffleInterval = setInterval(() => {
        const tempRandom = quotes[Math.floor(Math.random() * quotes.length)];
        display.innerText = tempRandom;
        shuffleCount++;

        if (shuffleCount > 12) {
            clearInterval(shuffleInterval);
            finalizeChoice(display, btn);
        }
    }, 100);
}

function finalizeChoice(display, btn) {
    const finalRandom = quotes[Math.floor(Math.random() * quotes.length)];
    display.innerText = finalRandom;
    display.classList.remove('shuffling');

    for(let i = 0; i < 8; i++) {
        setTimeout(() => createHeart(), i * 100);
    }

    setTimeout(() => {
        btn.disabled = false;
        isRunning = false;
    }, 1000);
}

function createHeart() {
    const h = document.createElement('div');
    h.className = 'heart';
    h.innerText = '❤';
    h.style.left = Math.random() * 90 + 5 + 'vw';
    h.style.bottom = '-50px';
    h.style.fontSize = (Math.random() * 15 + 15) + 'px';
    h.style.animation = `floatHeart ${Math.random() * 2 + 3}s ease-in forwards`;
    document.body.appendChild(h);
    
    setTimeout(() => h.remove(), 4000);
}