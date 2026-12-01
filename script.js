const canvas = document.getElementById('stars');
const ctx = canvas.getContext('2d');
let stars = [];
const settings = {
    starCount: 800,
    starSize: 2,
    starColor: "#fafbfb",
    twinkleSpeed: 0.05,
    backgroundColor: "#0B0C10"
}

// change background color
document.getElementById("stars").style.backgroundColor = settings.backgroundColor;

// canvas resize
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    createStars();
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

// create starts
function createStars() {
    stars = [];
for (let i = 0; i < settings.starCount; i++) {
    stars.push({X: Math.random() * canvas.width, Y: Math.random() * canvas.height, opacity: Math.random()});
    }
}

// draw stars
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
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
    settings.starCount = starCountInput.value;
    createStars();
});

//star color
const starColorInput = document.getElementById("starColor");
starColorInput.addEventListener("input", () => {
    settings.starColor = starColorInput.value;
});

// star size
const starSizeInput = document.getElementById("starSize");
starSizeInput.addEventListener("input", () => {
    settings.starSize = Number(starSizeInput.value);
});

// twinkle speed
const twinkleSpeedInput = document.getElementById("twinkleSpeed");
twinkleSpeedInput.addEventListener("input", () => {
    settings.twinkleSpeed = Number(twinkleSpeedInput.value);
});

// background color
const backgroundColorInput = document.getElementById("backgroundColor");
backgroundColorInput.addEventListener("input", () => {
    settings.backgroundColor = backgroundColorInput.value;
    document.getElementById("stars").style.backgroundColor = settings.backgroundColor;
});