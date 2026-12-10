
/* =========================================
   HAMPTON
   CINEMATIC FRAME SCROLL ANIMATION
   GSAP + ScrollTrigger
========================================= */


/* =========================================
   01. REGISTER GSAP
========================================= */

gsap.registerPlugin(ScrollTrigger);


/* =========================================
   02. SELECT ELEMENTS
========================================= */

const canvas = document.getElementById("frame-canvas");
const ctx = canvas.getContext("2d");

const scrollSection = document.querySelector(".scroll-section");
const canvasWrap = document.querySelector(".canvas-wrap");
const gameTitle = document.querySelector(".game-title");

const frameCurrent = document.querySelector(
    ".frame-counter span:first-child"
);

const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");
const frameTotal = document.querySelector(
    ".frame-counter .total-frames"
);


/* =========================================
   03. FRAME SETTINGS
========================================= */

const frameCount = 876;

const framePath = (index) => {

    const frameNumber = String(index + 1).padStart(4, "0");

    return `frames/frame_${frameNumber}.webp`;

};


/* =========================================
   04. FRAME STORAGE
========================================= */

const images = [];

const sequence = {
    frame: 0
};


/* =========================================
   05. CANVAS SIZE
========================================= */

function resizeCanvas() {

    const rect = canvasWrap.getBoundingClientRect();

    const pixelRatio = Math.min(
        window.devicePixelRatio || 1,
        2
    );

    canvas.width = Math.round(rect.width * pixelRatio);
    canvas.height = Math.round(rect.height * pixelRatio);

    renderFrame();

}

/* =========================================
   GAME SLIDE SYNCHRONIZATION
   FRAME PERFECT TITLE SWITCHING
========================================= */

const gameSlides = document.querySelectorAll(".game-slide");

let activeGameIndex = -1;

/*
   Starting frame of each game.
   These values must match your actual video frames.
*/

const gameFrameRanges = [
    { start: 0,   end: 218 },  // GTA VI
    { start: 219, end: 437 },  // Call of Duty
    { start: 438, end: 656 },  // 007 First Light
    { start: 657, end: 875 }   // Forza Horizon 6
];

function syncGameWithFrame(frameIndex) {

    const gameIndex = gameFrameRanges.findIndex(game => {

        return (
            frameIndex >= game.start &&
            frameIndex <= game.end
        );

    });

    if (gameIndex === -1 || gameIndex === activeGameIndex) {
        return;
    }

    activeGameIndex = gameIndex;

    gameSlides.forEach((slide, index) => {

        slide.classList.toggle(
            "is-active",
            index === gameIndex
        );

    });

}

/* =========================================
   06. RENDER FRAME
========================================= */

function renderFrame() {

    
    const index = Math.round(sequence.frame);

    // Update game slide
    syncGameWithFrame(index);

    // Update frame counter
    if (frameCurrent) {
        frameCurrent.textContent = String(index + 1).padStart(3, "0");
    }

    const img = images[index];

    if (!img || !img.complete || !img.naturalWidth) {
        return;
    }



    if (!img || !img.complete || !img.naturalWidth) {
        return;
    }

    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;

    const imageWidth = img.naturalWidth;
    const imageHeight = img.naturalHeight;

    // Cover calculation

    const scale = Math.max(
        canvasWidth / imageWidth,
        canvasHeight / imageHeight
    );

    const width = imageWidth * scale;
    const height = imageHeight * scale;

    const x = (canvasWidth - width) / 2;
    const y = (canvasHeight - height) / 2;

    // Clear canvas

    ctx.clearRect(
        0,
        0,
        canvasWidth,
        canvasHeight
    );

    // Draw current frame

    ctx.drawImage(
        img,
        x,
        y,
        width,
        height
    );

    // UPDATE FRAME COUNTER

    if (frameCurrent) {
        frameCurrent.textContent = String(index + 1)
            .padStart(3, "0");
    }

    if (frameTotal) {
        frameTotal.textContent = String(frameCount)
            .padStart(3, "0");
    }

}

/* =========================================
   07. PRELOAD ALL FRAMES
========================================= */

function preloadFrames() {

    let loadedFrames = 0;

    for (let i = 0; i < frameCount; i++) {

        const img = new Image();

        images.push(img);
       
        img.onload = () => {

            loadedFrames++;

            // Render first frame or current scrolling frame
            if (i === Math.round(sequence.frame)) {
                renderFrame();
            }

        };

        img.onerror = () => {

            console.error(
                `Failed to load frame: ${framePath(i)}`
            );

        };

        img.src = framePath(i);

    }

}


/* =========================================
   08. SCROLL ANIMATION
========================================= */

function createScrollAnimation() {

    gsap.to(sequence, {

        frame: frameCount - 1,

        snap: "frame",

        ease: "none",

        scrollTrigger: {

            trigger: scrollSection,

            start: "top top",

            end: "bottom bottom",

            scrub: 0.6,

            pin: canvasWrap,

            invalidateOnRefresh: true

        },

        onUpdate: renderFrame

    });

}


/* =========================================
   09. NAVIGATION MENU
========================================= */

menuButton.addEventListener("click", () => {

    const isOpen = menuButton.getAttribute(
        "aria-expanded"
    ) === "true";

    menuButton.setAttribute(
        "aria-expanded",
        String(!isOpen)
    );

    navLinks.classList.toggle(
        "menu-visible",
        !isOpen
    );

});


/* =========================================
   10. CLOSE MENU AFTER CLICK
========================================= */

navLinks.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("menu-visible");

        menuButton.setAttribute(
            "aria-expanded",
            "false"
        );

    });

});


/* =========================================
   11. INITIALIZE
========================================= */

window.addEventListener("load", () => {

    resizeCanvas();

    preloadFrames();

    createScrollAnimation();

    ScrollTrigger.refresh();

});


/* =========================================
   12. RESIZE
========================================= */

window.addEventListener("resize", () => {

    resizeCanvas();

    ScrollTrigger.refresh();

});
