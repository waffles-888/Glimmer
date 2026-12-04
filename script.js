const canvas = document.getElementById('stars');
const ctx = canvas.getContext('2d');
let stars = [];
const defaultSettings = {
    starCount: 800,
    starSize: 2,
    starColor: "#fafbfb",
    twinkleSpeed: 0.05,
    backgroundColor: "#0B0C10"
}
const settings = { ...defaultSettings };

// load save settings
const saved = localStorage.getItem("glimmerSettings");
if (saved) {
    Object.assign(settings, JSON.parse(saved));
}

function updateInputs() {
    starCountInput.value = settings.starCount;
    starColorInput.value = settings.starColor;
    starSizeInput.value = settings.starSize;
    twinkleSpeedInput.value = settings.twinkleSpeed;
    backgroundColorInput.value = settings.backgroundColor;
}

// canvas resize
function resizeCanvas() {
    const ratio = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * ratio;
    canvas.height = window.innerHeight * ratio;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    ctx.scale(ratio, ratio);
    createStars();
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

// create starts
function createStars() {
    stars = [];
for (let i = 0; i < settings.starCount; i++) {
    stars.push({X: Math.random() * window.innerWidth, Y: Math.random() * window.innerHeight, opacity: Math.random()});
    }
}

// draw stars
function draw() {
    ctx.globalAlpha = 1;
    ctx.fillStyle = settings.backgroundColor;
    ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);
    ctx.fillStyle = settings.starColor;
    for (const star of stars) {
    star.opacity += (Math.random() - 0.5) * settings.twinkleSpeed;
    if (star.opacity < 0) star.opacity = 0; 
    if (star.opacity > 1) star.opacity = 1;
    ctx.globalAlpha = star.opacity;
    ctx.beginPath(); ctx.arc(star.X, star.Y, settings.starSize, 0, Math.PI * 2); ctx.fill();
    }
    requestAnimationFrame(draw);
}
draw();

// settings menu
// star count
const starCountInput = document.getElementById("starCount");
starCountInput.addEventListener("input", () => {
    let count = Number(starCountInput.value);
    if (count > 100000) { 
        count = 100000;
        starCountInput.value = count;
    }
    if (count < 1 ) count = 1;
    settings.starCount = count;
    createStars();
    saveSettings();
});
starCountInput.addEventListener("change", () => {
    starCountInput.value = settings.starCount;
});

//star color
const starColorInput = document.getElementById("starColor");
starColorInput.addEventListener("input", () => {
    settings.starColor = starColorInput.value;
    saveSettings();
});

// star size
const starSizeInput = document.getElementById("starSize");
starSizeInput.addEventListener("input", () => {
    settings.starSize = Number(starSizeInput.value);
    saveSettings();
});

// twinkle speed
const twinkleSpeedInput = document.getElementById("twinkleSpeed");
twinkleSpeedInput.addEventListener("input", () => {
    settings.twinkleSpeed = Number(twinkleSpeedInput.value);
    saveSettings();
});

// background color
const backgroundColorInput = document.getElementById("backgroundColor");
backgroundColorInput.addEventListener("input", () => {
    settings.backgroundColor = backgroundColorInput.value;
    saveSettings();
});

updateInputs();
// hide/show settings
const settingsPanel = document.querySelector(".settings");

function toggleSettings() {
    settingsPanel.classList.toggle("hidden");
}


window.addEventListener("keydown", (event) => {
    if (event.key === "h" ||  event.key === "H") {
        event.preventDefault();
        toggleSettings();
    } else if (event.key === "r" || event.key === "R" ) {
        resetSettings();
        event.preventDefault();
    } else if (event.key === "d" || event.key === "D") {
        downloadImage();
        event.preventDefault();
    }
});

// reset settings
function resetSettings() {
    Object.assign(settings, defaultSettings);
    updateInputs();
    createStars();
    saveSettings();
}

// save settings
function saveSettings() {
    const text = JSON.stringify(settings);
    localStorage.setItem("glimmerSettings", text);
}

// download image
function downloadImage() {
    const image = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = image;
    link.download = "background.png";
    link.click();
}