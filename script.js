let language = "sq";

const texts = {
    sq: [
        "Ramazani nuk është vetëm uri, është qetësi.",
        "Allahu i do zemrat që falin në heshtje.",
        "Durimi është adhurim kur askush nuk të sheh.",
        "Një lutje e sinqertë vlen më shumë se fjalët.",
        "Ramazani të mëson të ndalosh."
    ],
    en: [
        "Ramadan is not hunger, it is peace.",
        "Allah loves hearts that forgive in silence.",
        "Patience is worship when unseen.",
        "One sincere prayer is enough.",
        "Ramadan teaches stillness."
    ]
};

function getDailyText() {
    const day = new Date().getDate();
    document.getElementById("dailyText").innerText =
        texts[language][day % texts[language].length];
}

function toggleDarkMode() {
    document.body.classList.toggle("dark");
}

function toggleLanguage() {
    language = language === "sq" ? "en" : "sq";

    document.getElementById("subtitle").innerText =
        language === "sq"
            ? "Një muaj për të pastruar zemrën"
            : "A month to cleanse the heart";

    document.getElementById("calendarTitle").innerText =
        language === "sq"
            ? "Ramazani – 30 ditë"
            : "Ramadan – 30 days";

    document.getElementById("v1").innerText =
        language === "sq" ? "Durimi" : "Patience";
    document.getElementById("v2").innerText =
        language === "sq" ? "Falja" : "Forgiveness";
    document.getElementById("v3").innerText =
        language === "sq" ? "Heshtja" : "Silence";

    getDailyText();
}

const calendar = document.getElementById("calendar");
for (let i = 1; i <= 30; i++) {
    const d = document.createElement("div");
    d.innerText = (language === "sq" ? "Dita " : "Day ") + i;
    calendar.appendChild(d);
}

const audio = document.getElementById("duaAudio");
function toggleAudio() {
    audio.paused ? audio.play() : audio.pause();
}

const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let stars = Array.from({ length: 120 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.5 + 0.5,
    s: Math.random() * 0.5 + 0.2
}));

function animateStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "rgba(255,255,255,0.6)";
    stars.forEach(star => {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fill();
        star.y += star.s;
        if (star.y > canvas.height) star.y = 0;
    });
    requestAnimationFrame(animateStars);
}

getDailyText();
animateStars();
