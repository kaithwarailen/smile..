const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const container = document.getElementById('main-card');
const successScreen = document.getElementById('success-screen');

let noCount = 0;
const messages = [
    "No 💔",
    "Are you sure? 🥺",
    "Think again! 💔",
    "Plllease? 🙏",
    "Don't do this... 😭",
    "You're breaking my heart! ❤️‍🩹",
    "Last chance! 😰",
    "Surely not? 🌧️",
    "Is that your final answer? 😿",
    "You might regret this! 🥀",
    "Have a heart! ❤️",
    "Don't be so cold! ❄️",
    "Change your mind? ✨",
    "I'm gonna cry... 😿",
    "Please say yes! 🙏",
    "Ok, I give up... (just kidding, click YES!)"
];

noBtn.addEventListener('click', () => {
    noCount++;

    // 1. Yes button gets larger
    const currentScale = 1 + (noCount * 0.4);
    yesBtn.style.transform = `scale(${currentScale})`;

    // 2. Adjust No button style to look like evolving guilt text
    noBtn.style.backgroundColor = 'transparent';
    noBtn.style.color = '#ff4d6d';
    noBtn.style.boxShadow = 'none';
    noBtn.style.fontSize = (1 + (noCount * 0.1)) + 'rem';

    // Update text continuously
    if (noCount < messages.length) {
        noBtn.innerText = messages[noCount];
    } else {
        noBtn.innerText = "Just say Yes! ❤️";
    }
});

yesBtn.addEventListener('click', () => {
    // 3. Page changes to success screen
    container.classList.add('hidden');
    successScreen.classList.remove('hidden');
    startLoveAnimations();
});

function startLoveAnimations() {
    // Heart rain for "love animations"
    setInterval(() => {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.innerHTML = '❤️';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.fontSize = (Math.random() * 1.5 + 1) + 'rem';
        heart.style.animationDuration = (Math.random() * 2 + 3) + 's';
        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 5000);
    }, 200);
}
