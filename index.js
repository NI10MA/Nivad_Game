"use strict";

/* =========================================
   HAMPTON
   CINEMATIC GAMING EXPERIENCE
   GSAP + ScrollTrigger
========================================= */


/* =========================================
   01. CONFIGURATION
========================================= */

const FRAME_COUNT = 876;

const FRAME_FOLDER = "frames";

const FRAME_DURATION = 10;

const FRAME_PATH = (index) => {

    const number = String(index + 1).padStart(4, "0");

    return `${FRAME_FOLDER}/frame_${number}.webp`;

};


/* =========================================
   02. DOM ELEMENTS
========================================= */

const canvas = document.getElementById("frame-canvas");

const canvasWrap = document.querySelector(".canvas-wrap");

const scrollSection = document.querySelector(".scroll-section");

const loadingScreen = document.getElementById("loading-screen");

const loadingProgress = document.querySelector(".loading-progress");

const currentFrameElement = document.querySelector(".current-frame");

const gameSlides = Array.from(
    document.querySelectorAll(".game-slide")
);

const gameTitle = document.querySelector(".game-title");

const navigationLinks = Array.from(
    document.querySelectorAll(".nav-link")
);

/* =========================================
   HEADER GAME LOGOS
========================================= */

const gameLogos = Array.from(
    document.querySelectorAll(".game-header-logo")
);


/* =========================================
   03. VALIDATE ELEMENTS
========================================= */

if (
    !canvas ||
    !canvasWrap ||
    !scrollSection ||
    !loadingScreen ||
    !loadingProgress
) {

    console.error("HAMPTON: Required HTML elements are missing.");

}


/* =========================================
   04. CANVAS CONTEXT
========================================= */

const ctx = canvas?.getContext("2d", {
    alpha: false
});


/* =========================================
   05. ANIMATION DATA
========================================= */

const images = [];

const sequence = {
    frame: 0
};

let loadedCount = 0;

let scrollTimeline = null;



/* =========================================
   06. CANVAS RESIZE
========================================= */

function resizeCanvas() {

    if (!canvas || !canvasWrap || !ctx) {
        return;
    }

    const width = canvasWrap.clientWidth;
    const height = canvasWrap.clientHeight;

    if (!width || !height) {
        return;
    }

    const pixelRatio = Math.min(
        window.devicePixelRatio || 1,
        2
    );

    const pixelWidth = Math.round(width * pixelRatio);
    const pixelHeight = Math.round(height * pixelRatio);

    if (
        canvas.width !== pixelWidth ||
        canvas.height !== pixelHeight
    ) {

        canvas.width = pixelWidth;
        canvas.height = pixelHeight;

    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    renderFrame();

}


/* =========================================
   07. FRAME RENDERING
========================================= */

function renderFrame() {

    if (!ctx || !canvas) {
        return;
    }

    const index = Math.min(
        FRAME_COUNT - 1,
        Math.max(0, Math.round(sequence.frame))
    );

    const image = images[index];

    if (!image || !image.complete || !image.naturalWidth) {
        return;
    }

    const canvasWidth = canvas.width;

    const canvasHeight = canvas.height;

    const imageWidth = image.naturalWidth;

    const imageHeight = image.naturalHeight;


    // Calculate cover scale

    const scale = Math.max(
        canvasWidth / imageWidth,
        canvasHeight / imageHeight
    );


    // Calculate final dimensions

    const width = imageWidth * scale;

    const height = imageHeight * scale;


    // Center image

    const x = (canvasWidth - width) / 2;

    const y = (canvasHeight - height) / 2;


    // Draw image

    ctx.clearRect(
        0,
        0,
        canvasWidth,
        canvasHeight
    );

    ctx.drawImage(
        image,
        x,
        y,
        width,
        height
    );


    // Update frame counter

    if (currentFrameElement) {

        currentFrameElement.textContent = String(index + 1)
            .padStart(3, "0");

    }

}


/* =========================================
   08. LOADING PROGRESS
========================================= */

function updateLoadingProgress() {

    const percentage = Math.round(
        (loadedCount / FRAME_COUNT) * 100
    );

    loadingProgress.style.width = `${percentage}%`;

}


/* =========================================
   09. PRELOAD FRAMES
========================================= */

function preloadFrames() {

    const promises = [];

    for (let i = 0; i < FRAME_COUNT; i++) {

        const image = new Image();

        images[i] = image;

        image.decoding = "async";

        image.onload = () => {

            loadedCount++;

            updateLoadingProgress();

            // Render current frame when available

            if (i === Math.round(sequence.frame)) {

                renderFrame();

            }

        };


        image.onerror = () => {

            loadedCount++;

            updateLoadingProgress();

            console.error(
                `HAMPTON: Unable to load ${FRAME_PATH(i)}`
            );

        };


        image.src = FRAME_PATH(i);


        promises.push(

            new Promise((resolve) => {

                image.onload = () => {

                    loadedCount++;

                    updateLoadingProgress();

                    if (i === Math.round(sequence.frame)) {

                        renderFrame();

                    }

                    resolve(true);

                };


                image.onerror = () => {

                    loadedCount++;

                    updateLoadingProgress();

                    console.error(
                        `HAMPTON: Frame ${i + 1} failed to load.`
                    );

                    resolve(false);

                };

            })

        );

    }

    return Promise.all(promises);

}


/* =========================================
   10. LOADING SCREEN
========================================= */

function hideLoadingScreen() {

    if (!loadingScreen) {
        return;
    }

    gsap.to(loadingScreen, {

        autoAlpha: 0,

        duration: 0.8,

        ease: "power2.out",

        onComplete: () => {

            loadingScreen.style.display = "none";

        }

    });

}



/* =========================================
   11. ACTIVE GAME + TITLE COLOR
========================================= */

function setActiveGame(index) {

    if (index < 0 || index >= gameSlides.length) return;

    gameSlides.forEach((slide, i) => {

        // فعال کردن اسلاید فعلی
        slide.classList.toggle("is-active", i === index);

        // هماهنگ کردن عنوان با شماره بازی
        const title = slide.querySelector(".game-title");

        if (title) {
            title.dataset.game = slide.dataset.game || String(i);
        }

    });

}


/* =========================================
   HEADER GAME LOGO SWITCHER
========================================= */

function updateHeaderLogo(index) {

    const activeLogo = gameLogos.find(
        logo => logo.dataset.gameLogo === String(index)
    );

    gameLogos.forEach(logo => {
        logo.classList.remove("is-visible");
    });

    if (activeLogo) {
        activeLogo.classList.add("is-visible");
    } else {
        const defaultLogo = gameLogos.find(
            logo => logo.dataset.gameLogo === "default"
        );

        defaultLogo?.classList.add("is-visible");
    }

}

/* =========================================
   12. GAME SLIDE ANIMATION
========================================= */

function animateGameSlides(timeline) {

    if (!gameSlides.length) {
        return;
    }

    // Hide all slides initially

    gsap.set(gameSlides, {

        autoAlpha: 0,

        y: 30

    });


    // Show first game

    gsap.set(gameSlides[0], {

        autoAlpha: 1,

        y: 0

    });


    setActiveGame(0);

    // Animate between games

    for (let i = 1; i < gameSlides.length; i++) {

        const previousSlide = gameSlides[i - 1];

        const currentSlide = gameSlides[i];

        const position = i * 0.9;


        // Previous game exits

        timeline.to(previousSlide, {

            autoAlpha: 0,

            y: -25,

            duration: 0.22,

            ease: "power2.in"

        }, position);


        // Next game enters

        timeline.fromTo(

            currentSlide,

            {

                autoAlpha: 0,

                y: 30

            },

            {

                autoAlpha: 1,

                y: 0,

                duration: 0.35,

                ease: "power3.out"

            },

            position + 0.15

        );


        // Update navigation and header logo

        timeline.call(

            () => {

                setActiveGame(i);

            },

            null,

            position + 0.15

        );
    }
}

/* =========================================
   13. SCROLL ANIMATION
========================================= */

function createScrollAnimation() {

    if (!gameSlides.length) {
        return;
    }

    scrollTimeline = gsap.timeline({

        scrollTrigger: {

            id: "hampton-scroll",

            trigger: scrollSection,

            start: "top top",

            end: "bottom bottom",

            scrub: 0.5,

            pin: canvasWrap,

            invalidateOnRefresh: true

        }

    });


    // Animate all frames

    scrollTimeline.to(sequence, {

        frame: FRAME_COUNT - 1,

        duration: FRAME_DURATION,

        ease: "none",

        snap: {

            frame: 1

        },

        onUpdate: renderFrame

    }, 0);


    // Animate game information

    animateGameSlides(scrollTimeline);


    // Hide scroll indicator gradually

    const scrollGuide = document.querySelector(".scroll-guide");

    if (scrollGuide) {

        scrollTimeline.to(scrollGuide, {

            autoAlpha: 0,

            duration: 0.25

        }, 0.3);

    }


    ScrollTrigger.refresh();

}


/* =========================================
   14. NAVIGATION SCROLL CONTROL
========================================= */

function setupNavigation() {

    navigationLinks.forEach((link) => {

        link.addEventListener("click", (event) => {

            event.preventDefault();

            const targetIndex = Number(
                link.dataset.gameTarget
            );

            const trigger = scrollTimeline?.scrollTrigger;

            if (!trigger || !Number.isFinite(targetIndex)) {
                return;
            }

            const lastIndex = gameSlides.length - 1;

            const progress = lastIndex > 0
                ? targetIndex / lastIndex
                : 0;

            const targetPosition =
                trigger.start +
                (trigger.end - trigger.start) * progress;


            window.scrollTo({

                top: targetPosition,

                behavior: "smooth"

            });

        });

    });

}


/* =========================================
   15. RESIZE HANDLING
========================================= */

function setupResize() {

    let resizeFrame = null;

    const resizeObserver = new ResizeObserver(() => {

        cancelAnimationFrame(resizeFrame);

        resizeFrame = requestAnimationFrame(() => {

            resizeCanvas();

            ScrollTrigger.refresh();

        });

    });

    resizeObserver.observe(canvasWrap);

    window.addEventListener("resize", () => {

        cancelAnimationFrame(resizeFrame);

        resizeFrame = requestAnimationFrame(() => {

            resizeCanvas();

            ScrollTrigger.refresh();

        });

    });

}


/* =========================================
   16. INITIALIZE HAMPTON
========================================= */

async function initializeHampton() {

    // Validate dependencies

    if (
        !canvas ||
        !ctx ||
        !canvasWrap ||
        !scrollSection ||
        !loadingScreen ||
        typeof gsap === "undefined" ||
        typeof ScrollTrigger === "undefined"
    ) {

        console.error(
            "HAMPTON: GSAP or required elements are unavailable."
        );

        return;

    }


    // Register ScrollTrigger

    gsap.registerPlugin(ScrollTrigger);


    // Prepare canvas

    resizeCanvas();


    // Load all frames

    const results = await preloadFrames();


    // Check first frame

    if (!results[0]) {

        console.error(
            "HAMPTON: The first frame could not be loaded."
        );

        loadingScreen.style.display = "none";

        return;

    }


    // Render initial frame

    sequence.frame = 0;

    renderFrame();


    // Create scroll animation

    createScrollAnimation();


    // Setup navigation

    setupNavigation();


    // Setup responsive canvas

    setupResize();


    // Hide loading screen

    hideLoadingScreen();

}


/* =========================================
   17. START APPLICATION
========================================= */

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeHampton,
        { once: true }
    );

} else {

    initializeHampton();

}


/* =========================================
   HAMPTON - GAMES DROPDOWN INTERACTION
========================================= */

const gamesMenu = document.querySelector(".games-menu");
const gamesTrigger = document.querySelector(".games-trigger");
const gamesDropdown = document.querySelector(".games-dropdown");

if (gamesMenu && gamesTrigger && gamesDropdown) {

    // TOGGLE MENU

    gamesTrigger.addEventListener("click", (event) => {

        event.stopPropagation();

        const isOpen = gamesMenu.classList.toggle("is-open");

        gamesTrigger.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

    });


    // CLOSE WHEN CLICKING OUTSIDE

    document.addEventListener("click", (event) => {

        if (!gamesMenu.contains(event.target)) {

            gamesMenu.classList.remove("is-open");

            gamesTrigger.setAttribute("aria-expanded", "false");

        }

    });


    // CLOSE WITH ESCAPE

    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {

            gamesMenu.classList.remove("is-open");

            gamesTrigger.setAttribute("aria-expanded", "false");

            gamesTrigger.focus();

        }

    });


    // CLOSE AFTER SELECTING A GAME

    gamesDropdown.querySelectorAll(".dropdown-game").forEach((item) => {

        item.addEventListener("click", () => {

            gamesMenu.classList.remove("is-open");

            gamesTrigger.setAttribute("aria-expanded", "false");

        });

    });

}

/*================ MAIN-PART ========================*/


/* =========================================
   GAMES COLLECTION INTERACTION
========================================= */

const collectionGames = document.querySelectorAll(
    ".collection-game"
);

const gamesCollection = document.querySelector(
    ".games-collection"
);

collectionGames.forEach((game, index) => {

    // MOUSE HOVER

    game.addEventListener("mouseenter", () => {

        collectionGames.forEach((item) => {
            item.classList.remove("is-active");
        });

        game.classList.add("is-active");

        // Change header logo
        updateHeaderLogo(index);

    });


    // KEYBOARD FOCUS

    game.addEventListener("focus", () => {

        collectionGames.forEach((item) => {
            item.classList.remove("is-active");
        });

        game.classList.add("is-active");

        // Change header logo
        updateHeaderLogo(index);

    });


    // REMOVE ACTIVE CLASS

    game.addEventListener("mouseleave", () => {

        game.classList.remove("is-active");

    });

    game.addEventListener("blur", () => {

        game.classList.remove("is-active");

    });

});


// RETURN TO DEFAULT WHEN LEAVING THE COLLECTION

gamesCollection?.addEventListener("mouseleave", () => {

    updateHeaderLogo("default");

});




