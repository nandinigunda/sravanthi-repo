
function openSurprise() {
    document.getElementById("message").scrollIntoView({
        behavior: "smooth"
    });

    createHearts();
}

function makeWish() {
    document.getElementById("wish-text").innerHTML =
        "✨ May all your beautiful dreams come true, Sravanthi! 💜";

    createHearts();
}

function createHearts() {
    for (let i = 0; i < 15; i++) {
        let heart = document.createElement("div");

        heart.className = "heart";
        heart.innerHTML = ["💜", "💗", "✨", "💕"][
            Math.floor(Math.random() * 4)
        ];

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.fontSize = (15 + Math.random() * 25) + "px";
        heart.style.animationDuration = (4 + Math.random() * 4) + "s";

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 8000);
    }
}

// Floating hearts automatically
setInterval(() => {
    let heart = document.createElement("div");

    heart.className = "heart";
    heart.innerHTML = "💜";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = "20px";

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 7000);
}, 1200);

let birthdayAudio = null;

function playBirthdayMusic() {

    const AudioContext =
        window.AudioContext || window.webkitAudioContext;

    if (!AudioContext) {
        alert("Your browser does not support birthday music.");
        return;
    }

    birthdayAudio = new AudioContext();

    const notes = [
        [392, 0.4], [392, 0.4], [440, 0.8],
        [392, 0.8], [523.25, 0.8], [493.88, 1.2],

        [392, 0.4], [392, 0.4], [440, 0.8],
        [392, 0.8], [587.33, 0.8], [523.25, 1.2],

        [392, 0.4], [392, 0.4], [783.99, 0.8],
        [659.25, 0.8], [523.25, 0.8], [493.88, 0.8],
        [440, 1.2],

        [698.46, 0.4], [698.46, 0.4],
        [659.25, 0.8], [523.25, 0.8],
        [587.33, 0.8], [523.25, 1.5]
    ];

    let startTime = birthdayAudio.currentTime + 0.1;

    notes.forEach(([frequency, duration]) => {

        const oscillator = birthdayAudio.createOscillator();
        const gain = birthdayAudio.createGain();

        oscillator.type = "sine";
        oscillator.frequency.value = frequency;

        gain.gain.setValueAtTime(0.0001, startTime);
        gain.gain.exponentialRampToValueAtTime(
            0.18, startTime + 0.04
        );
        gain.gain.setValueAtTime(
            0.18, startTime + duration * 0.7
        );
        gain.gain.exponentialRampToValueAtTime(
            0.0001, startTime + duration
        );

        oscillator.connect(gain);
        gain.connect(birthdayAudio.destination);

        oscillator.start(startTime);
        oscillator.stop(startTime + duration);

        startTime += duration + 0.06;
    });
}

async function blowCandle() {

    const flame = document.getElementById("flame");
    const button = document.getElementById("blowButton");

    if (flame.classList.contains("off")) {
        return;
    }

    flame.classList.add("off");

    button.disabled = true;
    button.innerText = "💜 Happy Birthday!";

    document.getElementById("birthdayMessage").innerText =
        "🎉 Happy Birthday Sravanthi! 🎉";

    document.getElementById("wish-text").innerText =
        "May all your dreams come true! 💜✨";

    createHearts();

    try {
        playBirthdayMusic();
    } catch (error) {
        console.log("Music could not play:", error);
    }
}
