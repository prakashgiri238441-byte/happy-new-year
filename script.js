
/* =====================================
   ONE MOMENT 2027
   PREMIUM CELEBRATION EXPERIENCE
===================================== */

// New Year target: Japan midnight

const targetDate = new Date(
    "2027-01-01T00:00:00+09:00"
).getTime();


// PAGE NAVIGATION

function showPage(number) {

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(
        "page" + number
    ).classList.add("active");

    window.scrollTo(0, 0);
}

function goToCountdown() {
    showPage(2);
    startCountdown();
}


// JAPAN CLOCK

function updateClock() {

    const time = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Tokyo",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
    }).format(new Date());

    document.getElementById(
        "japanClock"
    ).textContent = time;
}

updateClock();
setInterval(updateClock, 1000);


// COUNTDOWN

let countdownTimer = null;
let celebrationShown = false;

function startCountdown() {

    if (countdownTimer) {
        clearInterval(countdownTimer);
    }

    updateCountdown();

    countdownTimer = setInterval(
        updateCountdown,
        250
    );
}

function updateCountdown() {

    const remaining = targetDate - Date.now();

    if (remaining <= 0) {

        clearInterval(countdownTimer);

        if (!celebrationShown) {
            celebrationShown = true;
            showPage(3);
            launchCelebration();
        }

        return;
    }

    const days = Math.floor(
        remaining / 86400000
    );

    const hours = Math.floor(
        remaining / 3600000 % 24
    );

    const minutes = Math.floor(
        remaining / 60000 % 60
    );

    const seconds = Math.floor(
        remaining / 1000 % 60
    );

    document.getElementById("days").textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");
}


// FLOATING BALLOONS

const balloonLayer = document.getElementById(
    "balloonLayer"
);

const balloonColors = [
    "#ff5d85",
    "#f5c45e",
    "#7d8cff",
    "#54d9c1",
    "#c68aff",
    "#ff8d55"
];

function createBalloon() {

    const balloon = document.createElement("div");

    balloon.className = "balloon";

    balloon.style.left =
        Math.random() * 100 + "%";

    balloon.style.background =
        balloonColors[
            Math.floor(Math.random() * balloonColors.length)
        ];

    balloon.style.animationDuration =
        (12 + Math.random() * 12) + "s";

    balloon.style.animationDelay =
        (Math.random() * 3) + "s";

    const size = 25 + Math.random() * 25;

    balloon.style.width = size + "px";
    balloon.style.height = size * 1.3 + "px";

    balloonLayer.appendChild(balloon);

    setTimeout(() => balloon.remove(), 27000);
}

for (let i = 0; i < 16; i++) {
    setTimeout(createBalloon, i * 300);
}

setInterval(createBalloon, 900);


// FIREWORKS CANVAS

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let width;
let height;

function resizeCanvas() {

    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;

}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);

let particles = [];

function createFirework(x, y) {

    const colors = [
        "#ffd36d",
        "#ff6e9d",
        "#ffffff",
        "#a88cff",
        "#66e7db"
    ];

    const color =
        colors[Math.floor(Math.random() * colors.length)];

    for (let i = 0; i < 65; i++) {

        const angle =
            Math.PI * 2 * Math.random();

        const speed =
            1.5 + Math.random() * 4;

        particles.push({

            x: x,
            y: y,

            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,

            life: 100,
            color: color,
            radius: 1 + Math.random() * 2

        });

    }
}

function animateFireworks() {

    ctx.clearRect(0, 0, width, height);

    particles.forEach((particle, index) => {

        particle.x += particle.vx;
        particle.y += particle.vy;

        particle.vy += 0.025;
        particle.vx *= 0.99;

        particle.life--;

        ctx.globalAlpha =
            Math.max(0, particle.life / 100);

        ctx.fillStyle = particle.color;

        ctx.beginPath();

        ctx.arc(
            particle.x,
            particle.y,
            particle.radius,
            0,
            Math.PI * 2
        );

        ctx.fill();

        if (particle.life <= 0) {
            particles.splice(index, 1);
        }

    });

    ctx.globalAlpha = 1;

    requestAnimationFrame(animateFireworks);
}

animateFireworks();


// FIREWORKS RANDOM SHOW

function randomFirework() {

    const x = Math.random() * width;
    const y = Math.random() * height * 0.65;

    createFirework(x, y);

}

setInterval(randomFirework, 1300);


// NEW YEAR CELEBRATION

function launchCelebration() {

    showPage(3);

    // Extra fireworks

    for (let i = 0; i < 12; i++) {

        setTimeout(() => {

            createFirework(
                Math.random() * width,
                Math.random() * height * 0.6
            );

        }, i * 350);

    }

    // Extra balloons

    for (let i = 0; i < 30; i++) {

        setTimeout(createBalloon, i * 200);

    }

}


// FINAL MESSAGE

const finalMessage = `🎉 HAPPY NEW YEAR 2027 ❤️

Dear Friend,

Thank you for coming to the countdown with us and being a part of this beautiful moment.

सन् २०२६ मा पूरा हुन नसकेका सपनाहरूले २०२७ मा नयाँ बाटो भेटून्। अधुरा रहेका कामहरू पूरा होऊन् र मनमा सजाइएका हरेक चाहनाले सफलताको गन्तव्य चुम्न पाऊन्।

हरेक नयाँ बिहानले नयाँ उत्साह ल्याओस्, हरेक प्रयासले सफलताको नजिक पुर्‍याओस्। जीवनका हरेक मोडमा सुन्दर सम्भावनाहरू भेटिँदै जाऊन्।

तपाईंका पाइला सधैँ प्रगति र सफलताको बाटोतर्फ अघि बढिरहून्। आफ्नो सपना र लक्ष्यप्रतिको विश्वास कहिल्यै कमजोर नहोस्।

पुराना दिनका अधुरा कथाहरू अब नयाँ सुरुवात बनून्।
बितेका समयका अपूरा सपनाहरू आउने वर्षका उपलब्धि बनून्।

May 2027 be your most beautiful beginning. ❤️

With lots of good wishes ✨`;


// SHARE MESSAGE

async function sendMessage() {

    const status = document.getElementById("shareStatus");

    try {

        if (navigator.share) {

            await navigator.share({
                title: "Happy New Year 2027",
                text: finalMessage
            });

            status.textContent =
                "Thank you for sharing this beautiful message! ❤️";

        } else {

            window.open(
                "https://wa.me/?text=" +
                encodeURIComponent(finalMessage),
                "_blank"
            );

            status.textContent =
                "Choose your friend in WhatsApp to send the message.";

        }

    } catch (error) {

        if (error.name !== "AbortError") {

            status.textContent =
                "Please try sharing again.";

        }

    }

}


// CHECK TARGET ON PAGE LOAD

if (Date.now() >= targetDate) {

    celebrationShown = true;

    showPage(3);

    launchCelebration();

}
