const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const container = document.querySelector(".container");
const message = document.getElementById("message");
const question = document.getElementById("question");

const playfulPhrases = [
    "Are you sure? 🥺",
    "Really? 💔",
    "Think again! 🧐",
    "You're breaking my heart... 😭",
    "Wait, don't! 😱",
    "Give me another chance! 🙏",
    "Is that your final answer? 😰",
    "I'll be very sad... 😞",
    "But I love you! ❤️",
    "Pretty please? ✨"
];

const noButtonTexts = [
    "No",
    "Maybe?",
    "Not really",
    "Error 404",
    "Try again",
    "Nope",
    "Can't click me!",
    "Wrong button",
    "I'm stubborn",
    "Try 'Yes'!"
];

const flowers = ["🌸", "🌹", "🌺", "🌻", "🌼", "🌷"];

let yesScale = 1;

noBtn.addEventListener("mouseover", () => {
    // Move the No button
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
    
    noBtn.style.position = "absolute";
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;

    // Make the Yes button bigger
    yesScale += 0.15;
    yesBtn.style.transform = `scale(${yesScale})`;

    // Change texts playfully
    question.innerHTML = playfulPhrases[Math.floor(Math.random() * playfulPhrases.length)];
    noBtn.innerText = noButtonTexts[Math.floor(Math.random() * noButtonTexts.length)];
});

yesBtn.addEventListener("click", () => {
    container.classList.add("hidden");
    message.classList.remove("hidden");
    createCelebration();
});

function createCelebration() {
    const totalItems = 100;
    for (let i = 0; i < totalItems; i++) {
        const item = document.createElement("div");
        item.classList.add("celebration-item");
        
        if (Math.random() > 0.5) {
            // It's a heart
            item.innerHTML = "❤️";
        } else {
            // It's a flower
            item.innerHTML = flowers[Math.floor(Math.random() * flowers.length)];
        }
        
        item.style.left = `${Math.random() * 100}vw`;
        item.style.top = `${Math.random() * 100 + 100}vh`; // Start below screen
        item.style.animationDuration = `${Math.random() * 2 + 3}s`;
        item.style.animationDelay = `${Math.random() * 2}s`;
        
        document.body.appendChild(item);
    }
}
