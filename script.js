const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const result = document.getElementById("result");
const buttons = document.getElementById("buttons");

// YES button
yesBtn.addEventListener("click", function() {
    result.innerHTML = `
        🥹❤️ YAYYYYY!! ❤️🥹
        <br><br>
        Thank you Mayur Sir! 🧸
        <br>
        You are the best! 
        <br><br>
        No more anger please! 🥺💗
        <br>
        Sending you lots of hugs 🤗
    `;

    yesBtn.innerHTML = "THANK YOU ❤️";
    noBtn.style.display = "none";

    for(let i = 0; i < 30; i++) {
        createHeart();
    }
});

// NO button runs away
function moveNoButton() {
    const maxX = Math.max(0, buttons.clientWidth - noBtn.offsetWidth);
    const maxY = 15;

    noBtn.style.position = "absolute";
    noBtn.style.left = Math.random() * maxX + "px";
    noBtn.style.top = (Math.random() * maxY) + "px";
}

noBtn.addEventListener("mouseenter", moveNoButton);

noBtn.addEventListener("click", function() {
    result.innerHTML = "Areee please na Mayur Sir! 🥺💗";
    moveNoButton();
});

// Floating hearts
function createHeart() {
    const heart = document.createElement("div");

    heart.className = "heart";
    heart.innerHTML = ["❤️", "💕", "💗", "💖", "🥺"][
        Math.floor(Math.random() * 5)
    ];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (15 + Math.random() * 25) + "px";
    heart.style.animationDuration = (3 + Math.random() * 4) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 7000);
}

setInterval(createHeart, 400);

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

musicBtn.addEventListener("click", function() {
    if (music.paused) {
        music.play();
        musicBtn.innerHTML = "⏸ Pause Song";
    } else {
        music.pause();
        musicBtn.innerHTML = "🎵 Play Song";
    }
});
