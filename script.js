/* =========================================
   SHAFEEQ & ARABELLE
   1ST MENSIVE | PINK ROMANTIC THEME
========================================= */

const openBtn = document.getElementById("openBtn");
const opening = document.getElementById("opening");
const mainContent = document.getElementById("mainContent");

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

const memoryBtn = document.getElementById("memoryBtn");

let musicStarted = false;

/* =========================================
   OPEN WEBSITE
========================================= */

openBtn.addEventListener("click", async () => {

    /* PLAY MUSIC */

    try {
        await music.play();
        musicStarted = true;
        musicBtn.innerHTML = "⏸ Pause Music";
    } catch (error) {
        musicStarted = false;
        musicBtn.innerHTML = "🎵 Play Music";
    }

    /* PINK HEART + FLOWER FALLING */

    for(let i = 0; i < 80; i++){

        const item = document.createElement("div");

        const icons = [
            "💗",
            "💕",
            "🌸",
            "✨",
            "♡",
            "💖"
        ];

        item.innerHTML =
        icons[Math.floor(Math.random() * icons.length)];

        item.classList.add("falling");

        item.style.left =
        Math.random() * 100 + "vw";

        item.style.fontSize =
        (Math.random() * 20 + 18) + "px";

        item.style.animationDuration =
        (Math.random() * 2 + 2) + "s";

        document.body.appendChild(item);

        setTimeout(() => {
            item.remove();
        }, 4500);

    }

    /* OPENING TRANSITION */

    setTimeout(() => {

        opening.style.opacity = "0";
        opening.style.transform = "scale(1.05)";
        opening.style.transition = "1s ease";

        setTimeout(() => {

            opening.style.display = "none";

            mainContent.style.display = "block";

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }, 1000);

    }, 1500);

});


/* =========================================
   MEMORY BUTTON
========================================= */

memoryBtn.addEventListener("click", () => {

    document.getElementById("memories")
    .scrollIntoView({
        behavior: "smooth"
    });

});


/* =========================================
   MUSIC BUTTON
========================================= */

musicBtn.addEventListener("click", async () => {

    if(music.paused){

        try {

            await music.play();

            musicStarted = true;
            musicBtn.innerHTML = "⏸ Pause Music";

        } catch(error) {

            musicBtn.innerHTML = "🎵 Play Music";

        }

    } else {

        music.pause();

        musicStarted = false;
        musicBtn.innerHTML = "🎵 Play Music";

    }

});


/* =========================================
   AUTO SLIDER
========================================= */

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

let currentSlide = 0;

function showSlide(index){

    slides.forEach((slide) => {
        slide.classList.remove("active");
    });

    dots.forEach((dot) => {
        dot.classList.remove("active");
    });

    if(slides.length > 0){

        slides[index].classList.add("active");

        if(dots[index]){
            dots[index].classList.add("active");
        }

    }

}

/* AUTO CHANGE EVERY 3 SECONDS */

setInterval(() => {

    if(slides.length === 0) return;

    currentSlide++;

    if(currentSlide >= slides.length){
        currentSlide = 0;
    }

    showSlide(currentSlide);

}, 3000);


/* =========================================
   FLOATING PINK HEARTS
========================================= */

const heartsContainer = document.querySelector(".hearts");

function createHeart(){

    const heart = document.createElement("div");

    heart.classList.add("heart");

    const icons = [
        "💗",
        "💕",
        "♡",
        "♥",
        "🌸"
    ];

    heart.innerHTML =
    icons[Math.floor(Math.random() * icons.length)];

    heart.style.left =
    Math.random() * 100 + "%";

    heart.style.fontSize =
    (Math.random() * 20 + 18) + "px";

    heart.style.animationDuration =
    (Math.random() * 5 + 8) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 13000);

}

/* CREATE HEART EVERY 700MS */

setInterval(createHeart, 700);


/* =========================================
   INITIALIZATION
========================================= */

showSlide(0);

/* INITIAL MUSIC BUTTON */

musicBtn.innerHTML = "🎵 Pause Music";

/* =========================================
   END
   MADE WITH LOVE FOR ARABELLE 💗
========================================= */
