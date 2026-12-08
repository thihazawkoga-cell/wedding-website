
function openInvitation() {
    const cover = document.querySelector(".cover");
    const invitation = document.getElementById("invitation");
    const music = document.getElementById("weddingMusic");

    music.volume = 0.5;
    music.play().catch(console.error);

    cover.classList.add("fade-out");

    setTimeout(function () {
        cover.style.display = "none";
        invitation.hidden = false;
        invitation.classList.add("fade-in");

        window.scrollTo(0, 0);
        initializeScrollAnimation();
    }, 800);
}

const weddingDate = new Date(
    "2027-02-14T10:00:00+09:00"
).getTime();

function updateCountdown() {

    const now = new Date().getTime();

    const distance = Math.max(0, weddingDate - now);

    const days = Math.floor(
        distance / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (distance / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (distance / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (distance / 1000) % 60
    );

    document.getElementById("days").textContent = days;

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");
}

updateCountdown();

setInterval(updateCountdown, 1000);

// Luxury Envelope Animation

function openEnvelope() {

    const envelope = document.querySelector(
        ".wedding-envelope"
    );

    const screen = document.getElementById(
        "envelope-screen"
    );

    const button = screen.querySelector("button");

    button.disabled = true;

    envelope.classList.add("open");

    const music = document.getElementById(
        "weddingMusic"
    );

    if (music) {
        music.volume = 0.5;
        music.play().catch(console.error);
    }

    setTimeout(function () {

        screen.style.opacity = "0";
        screen.style.pointerEvents = "none";

        document.querySelector(".cover")
            .style.display = "none";

        const invitation = document.getElementById(
            "invitation"
        );

        invitation.hidden = false;
        invitation.classList.add("fade-in");

        window.scrollTo(0, 0);

        setTimeout(function () {
            screen.style.display = "none";
            initializeScrollAnimation();
        }, 1000);

    }, 1500);
}

// Romantic Falling Flowers

function createFlower() {

    const container = document.getElementById(
        "flower-container"
    );

    if (!container || document.hidden) return;

    if (window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches) return;

    const flower = document.createElement("span");

    const flowers = ["🌸", "🌺", "🌷", "🤍"];

    flower.className = "falling-flower";

    flower.textContent = flowers[
        Math.floor(Math.random() * flowers.length)
    ];

    flower.style.left = Math.random() * 100 + "%";

    flower.style.fontSize =
        Math.random() * 15 + 12 + "px";

    flower.style.animationDuration =
        Math.random() * 5 + 6 + "s";

    container.appendChild(flower);

    flower.addEventListener("animationend", () => {
        flower.remove();
    });
}

setInterval(createFlower, 450);


// Wedding Photo Slideshow

const weddingPhotos = [
    "images/photo1.png",
    "images/photo2.png",
    "images/photo3.png",
    "images/photo4.png",
    "images/photo5.png"
];

let currentPhoto = 0;
let galleryTimer;

function showPhoto(index) {

    const image = document.getElementById(
        "gallery-photo"
    );

    if (!image) return;

    currentPhoto = (
        index + weddingPhotos.length
    ) % weddingPhotos.length;

    image.src = weddingPhotos[currentPhoto];

    image.classList.remove("gallery-fade");

    void image.offsetWidth;

    image.classList.add("gallery-fade");

    document.getElementById(
        "photo-counter"
    ).textContent =
        (currentPhoto + 1) + " / " +
        weddingPhotos.length;

    document.querySelectorAll(
        ".gallery-dot"
    ).forEach((dot, i) => {

        dot.classList.toggle(
            "active",
            i === currentPhoto
        );

    });
}

function changePhoto(direction) {

    showPhoto(currentPhoto + direction);

    startGalleryTimer();
}

function startGalleryTimer() {

    clearInterval(galleryTimer);

    if (window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches) return;

    galleryTimer = setInterval(() => {

        if (!document.hidden) {
            showPhoto(currentPhoto + 1);
        }

    }, 4000);
}

function initializeGallery() {

    const dots = document.getElementById(
        "gallery-dots"
    );

    if (!dots) return;

    dots.innerHTML = "";

    weddingPhotos.forEach((photo, index) => {

        const dot = document.createElement(
            "button"
        );

        dot.className = "gallery-dot";

        dot.setAttribute(
            "aria-label",
            "Show photo " + (index + 1)
        );

        dot.onclick = () => {

            showPhoto(index);

            startGalleryTimer();

        };

        dots.appendChild(dot);
    });

    showPhoto(0);

    startGalleryTimer();
}

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeGallery
    );

} else {

    initializeGallery();
}

// Floating Wedding Music Control

function toggleWeddingMusic() {

    const music = document.getElementById(
        "weddingMusic"
    );

    if (!music) return;

    if (music.paused) {

        music.volume = 0.5;

        music.play().catch(console.error);

    } else {

        music.pause();

    }
}

function updateMusicButton() {

    const music = document.getElementById(
        "weddingMusic"
    );

    const button = document.getElementById(
        "music-control"
    );

    const icon = document.getElementById(
        "music-icon"
    );

    if (!music || !button || !icon) return;

    const playing = !music.paused;

    button.classList.toggle(
        "playing",
        playing
    );

    icon.textContent = playing ? "♫" : "♪";

    button.setAttribute(
        "aria-pressed",
        String(playing)
    );

    button.setAttribute(
        "aria-label",
        playing
            ? "Pause wedding music"
            : "Play wedding music"
    );
}

function initializeMusicControl() {

    const music = document.getElementById(
        "weddingMusic"
    );

    if (!music) return;

    music.addEventListener(
        "play",
        updateMusicButton
    );

    music.addEventListener(
        "pause",
        updateMusicButton
    );

    music.addEventListener(
        "ended",
        updateMusicButton
    );

    updateMusicButton();
}

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeMusicControl
    );

} else {

    initializeMusicControl();
}


// Scroll animation: start after invitation opens, not after external frames load.
let scrollAnimationStarted = false;
function initializeScrollAnimation() {
    if (scrollAnimationStarted) return;
    scrollAnimationStarted = true;
    if (!("IntersectionObserver" in window) ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const sections = document.querySelectorAll(
        ".countdown-section, .couple-information, .wedding-gallery, .wedding-location, .wedding-schedule"
    );
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("wedding-reveal-active");
            observer.unobserve(entry.target);
        });
    }, { threshold: 0, rootMargin: "0px 0px -40px 0px" });
    sections.forEach(section => observer.observe(section));
}
