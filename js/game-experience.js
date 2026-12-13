
"use strict";

/* =========================================
   HAMPTON
   GAME EXPERIENCE SYSTEM
========================================= */


/* =========================================
   01. CONFIGURATION
========================================= */

const PHOTO_FOLDER = "photoshoot";
const PHOTO_EXTENSION = "jpg";


const MUSIC_FOLDER = "music";

const GAME_MUSIC = {

    "gta-vi": "Justice - Flower in a Hurricane (320).mp3",

    "cod-mw4": "Pressing the Advantage - Official Call of Duty Modern Warfare 4 Soundtrack (Jason Graves).mp3",

    "007-first-light": "007 First Light OST – Night Out.mp3",

    "forza-horizon6": "wolfgang_gartner_-_illmerica_radio_edit_(zvukoff.ru).mp3",

    "resident-evil4": "Resident Evil 4 Remake Official Soundtrack - Save Theme Remake ver.mp3",

    "god-of-war4": "God of War  God of War OST.mp3",

    "nfs-payback": "Need For Speed Payback X Ambassadors - The Devil You Know Soundtrack.mp3",

    "nfs-rivals": "Magnetic (Game Version).mp3",

    "rayman-legends": "Rayman Legends OST - The Tower Of Babel.mp3",

    "fifa-street": "Mustard Pimp - The Amazons -  FIFA Street 2012 Soundtrack.mp3"

};

const GAME_EXPERIENCE_DATA = {


    /* =====================================
       01. GRAND THEFT AUTO VI
    ===================================== */

    "gta-vi": {

        number: "01",

        title: "GRAND THEFT AUTO VI",

        shortName: "GTA VI",

        category: "OPEN WORLD / ACTION ADVENTURE",

        subtitle: "WELCOME TO LEONIDA",

        description:
            "Enter a vibrant open world inspired by the state of Leonida. Follow Jason and Lucia through a story of ambition, loyalty, crime and survival in a modern criminal underworld.",

        developer: "ROCKSTAR GAMES",

        meta: [
            "OPEN WORLD",
            "ACTION",
            "ADVENTURE",
            "STORY DRIVEN"
        ],

        characters: [
            {
                name: "Jason Duval",
                role: "MAIN CHARACTER"
            },
            {
                name: "Lucia Caminos",
                role: "MAIN CHARACTER"
            }
        ],

        features: [
            "Expansive open-world environment",
            "Dual protagonist storyline",
            "Dynamic criminal adventures",
            "Modern urban exploration",
            "Story-driven missions",
            "Immersive world activities"
        ],

        photos: 10

    },


    /* =====================================
       02. CALL OF DUTY MW4
    ===================================== */

    "cod-mw4": {

        number: "02",

        title: "CALL OF DUTY MW4",

        shortName: "MODERN WARFARE",

        category: "FIRST PERSON SHOOTER",

        subtitle: "ENTER THE BATTLEFIELD",

        description:
            "Experience the intensity of modern military combat through tactical operations, cinematic action and high-pressure battlefield encounters.",

        developer: "ACTIVISION",

        meta: [
            "FPS",
            "MILITARY",
            "TACTICAL",
            "ACTION"
        ],

        characters: [
            {
                name: "Captain Price",
                role: "TASK FORCE LEADER"
            },
            {
                name: "John Soap MacTavish",
                role: "OPERATIVE"
            },
            {
                name: "Simon Ghost Riley",
                role: "SPECIAL FORCES"
            }
        ],

        features: [
            "First-person combat",
            "Tactical mission design",
            "Cinematic action sequences",
            "Modern military environments",
            "Team-based operations",
            "Intense battlefield encounters"
        ],

        photos: 10

    },


    /* =====================================
       03. 007 FIRST LIGHT
    ===================================== */

    "007-first-light": {

        number: "03",

        title: "007 FIRST LIGHT",

        shortName: "007 FIRST LIGHT",

        category: "SPY ACTION / ADVENTURE",

        subtitle: "BECOME THE AGENT",

        description:
            "Discover a new James Bond origin story. Step into the world of espionage, secret operations, dangerous encounters and high-stakes international missions.",

        developer: "IO INTERACTIVE",

        meta: [
            "SPY ACTION",
            "STEALTH",
            "ADVENTURE",
            "ESPIONAGE"
        ],

        characters: [
            {
                name: "James Bond",
                role: "MAIN CHARACTER"
            }
        ],

        features: [
            "Cinematic spy adventure",
            "Stealth-based gameplay",
            "International locations",
            "Espionage operations",
            "Action and infiltration",
            "Story-focused missions"
        ],

        photos: 10

    },


    /* =====================================
       04. FORZA HORIZON 6
    ===================================== */

    "forza-horizon6": {

        number: "04",

        title: "FORZA HORIZON 6",

        shortName: "FORZA HORIZON 6",

        category: "OPEN WORLD / RACING",

        subtitle: "DRIVE BEYOND LIMITS",

        description:
            "Explore a spectacular racing world, discover new roads and experience high-speed driving with an extensive collection of performance cars.",

        developer: "PLAYGROUND GAMES",

        meta: [
            "RACING",
            "OPEN WORLD",
            "CARS",
            "EXPLORATION"
        ],

        characters: [
            {
                name: "Player Driver",
                role: "CUSTOMIZABLE DRIVER"
            }
        ],

        features: [
            "Open-world driving",
            "Extensive car collection",
            "High-speed racing",
            "Vehicle customization",
            "Exploration and discovery",
            "Competitive racing events"
        ],

        photos: 10

    },


    /* =====================================
       05. RESIDENT EVIL 4
    ===================================== */

    "resident-evil4": {

        number: "05",

        title: "RESIDENT EVIL 4",

        shortName: "RESIDENT EVIL 4",

        category: "SURVIVAL HORROR / ACTION",

        subtitle: "SURVIVE THE NIGHTMARE",

        description:
            "Follow Leon S. Kennedy on a dangerous rescue mission in a mysterious rural region. Face terrifying enemies, uncover secrets and fight to survive.",

        developer: "CAPCOM",

        meta: [
            "SURVIVAL HORROR",
            "ACTION",
            "THRILLER",
            "ADVENTURE"
        ],

        characters: [
            {
                name: "Leon S. Kennedy",
                role: "MAIN PROTAGONIST"
            },
            {
                name: "Ashley Graham",
                role: "RESCUE TARGET"
            },
            {
                name: "Ada Wong",
                role: "MYSTERIOUS AGENT"
            },
            {
                name: "Luis Serra",
                role: "KEY ALLY"
            }
        ],

        features: [
            "Atmospheric survival horror",
            "Third-person action combat",
            "Resource management",
            "Intense boss encounters",
            "Puzzle-solving sections",
            "Detailed environments"
        ],

        photos: 10

    },


    /* =====================================
       06. GOD OF WAR
    ===================================== */

    "god-of-war4": {

        number: "06",

        title: "GOD OF WAR",

        shortName: "GOD OF WAR",

        category: "ACTION / ADVENTURE",

        subtitle: "A JOURNEY OF FATHER AND SON",

        description:
            "Join Kratos and Atreus on an emotional journey through the world of Norse mythology, where dangerous creatures, powerful gods and difficult choices await.",

        developer: "SANTA MONICA STUDIO",

        meta: [
            "ACTION",
            "ADVENTURE",
            "MYTHOLOGY",
            "STORY DRIVEN"
        ],

        characters: [
            {
                name: "Kratos",
                role: "MAIN PROTAGONIST"
            },
            {
                name: "Atreus",
                role: "KRATOS' SON"
            },
            {
                name: "Freya",
                role: "IMPORTANT ALLY"
            },
            {
                name: "Mimir",
                role: "COMPANION"
            }
        ],

        features: [
            "Norse mythology setting",
            "Emotional storytelling",
            "Strategic combat",
            "Legendary weapons",
            "Exploration and puzzles",
            "Epic boss encounters"
        ],

        photos: 10

    },


    /* =====================================
       07. NEED FOR SPEED PAYBACK
    ===================================== */

    "nfs-payback": {

        number: "07",

        title: "NEED FOR SPEED PAYBACK",

        shortName: "NFS PAYBACK",

        category: "RACING / ACTION",

        subtitle: "BUILD YOUR REVENGE",

        description:
            "Enter an underground racing world filled with high-speed chases, intense competitions and a story of revenge across the streets of Fortune Valley.",

        developer: "GHOST GAMES / EA",

        meta: [
            "RACING",
            "ACTION",
            "STREET CARS",
            "CHASE"
        ],

        characters: [
            {
                name: "Tyler Morgan",
                role: "RACER"
            },
            {
                name: "Jess",
                role: "DRIVER"
            },
            {
                name: "Mac",
                role: "DRIFT SPECIALIST"
            },
            {
                name: "Rav",
                role: "MECHANIC"
            }
        ],

        features: [
            "Open-world racing",
            "High-speed police chases",
            "Car customization",
            "Street racing events",
            "Off-road competitions",
            "Story-driven progression"
        ],

        photos: 10

    },


    /* =====================================
       08. NEED FOR SPEED RIVALS
    ===================================== */

    "nfs-rivals": {

        number: "08",

        title: "NEED FOR SPEED RIVALS",

        shortName: "NFS RIVALS",

        category: "RACING / STREET ACTION",

        subtitle: "RACERS VS POLICE",

        description:
            "Choose your side in a dangerous rivalry between street racers and police forces. Compete through high-speed pursuits and intense road battles.",

        developer: "GHOST GAMES / EA",

        meta: [
            "RACING",
            "POLICE CHASE",
            "OPEN WORLD",
            "ACTION"
        ],

        characters: [
            {
                name: "Street Racers",
                role: "RACING FACTION"
            },
            {
                name: "Police Officers",
                role: "LAW ENFORCEMENT"
            }
        ],

        features: [
            "Racer and police gameplay",
            "Open-world driving",
            "High-speed pursuits",
            "Vehicle upgrades",
            "Competitive challenges",
            "Dynamic road encounters"
        ],

        photos: 10

    },


    /* =====================================
       09. RAYMAN LEGENDS
    ===================================== */

    "rayman-legends": {

        number: "09",

        title: "RAYMAN LEGENDS",

        shortName: "RAYMAN LEGENDS",

        category: "PLATFORMER / ADVENTURE",

        subtitle: "A MAGICAL ADVENTURE",

        description:
            "Enter a colorful fantasy world filled with imaginative levels, creative challenges, mysterious creatures and exciting platforming adventures.",

        developer: "UBISOFT",

        meta: [
            "PLATFORMER",
            "ADVENTURE",
            "FANTASY",
            "CO-OP"
        ],

        characters: [
            {
                name: "Rayman",
                role: "MAIN HERO"
            },
            {
                name: "Globox",
                role: "COMPANION"
            },
            {
                name: "Teensies",
                role: "MAGICAL CREATURES"
            },
            {
                name: "Barbara",
                role: "WARRIOR"
            }
        ],

        features: [
            "Creative platforming",
            "Colorful fantasy worlds",
            "Musical levels",
            "Cooperative gameplay",
            "Hidden collectibles",
            "Imaginative challenges"
        ],

        photos: 10

    },


    /* =====================================
       10. FIFA STREET
    ===================================== */

    "fifa-street": {

        number: "10",

        title: "FIFA STREET",

        shortName: "FIFA STREET",

        category: "STREET FOOTBALL / SPORTS",

        subtitle: "PLAY WITH STYLE",

        description:
            "Experience football beyond the stadium. Showcase your skills through creative tricks, street competitions and fast-paced small-sided matches.",

        developer: "EA SPORTS",

        meta: [
            "SPORTS",
            "STREET FOOTBALL",
            "SKILLS",
            "COMPETITION"
        ],

        characters: [
            {
                name: "Street Footballers",
                role: "PLAYABLE ATHLETES"
            },
            {
                name: "Custom Players",
                role: "CREATE YOUR TEAM"
            }
        ],

        features: [
            "Street football gameplay",
            "Skill moves and tricks",
            "Small-sided matches",
            "Urban football locations",
            "Team customization",
            "Fast-paced competitions"
        ],

        photos: 10

    }

};


/* =========================================
   02. SELECT ELEMENTS
========================================= */

const experience = document.getElementById("game-experience");

const experienceClose = document.getElementById("experience-close");

const experienceTitle = document.getElementById("experience-title");
const experienceCategory = document.getElementById("experience-category");
const experienceSubtitle = document.getElementById("experience-subtitle");
const experienceDescription = document.getElementById("experience-description");

const experienceIndex = document.getElementById("experience-index");
const experienceDeveloper = document.getElementById("experience-developer");

const experienceMeta = document.getElementById("experience-meta");
const experienceCharacters = document.getElementById("experience-characters");
const experienceFeatures = document.getElementById("experience-features");

const visualNumber = document.getElementById("visual-number");
const visualGameName = document.getElementById("visual-game-name");

const galleryImage = document.getElementById("gallery-image");
const galleryCurrent = document.getElementById("gallery-current");
const galleryTotal = document.getElementById("gallery-total");
const galleryCaption = document.getElementById("gallery-caption");

const galleryThumbnails = document.getElementById("gallery-thumbnails");
const galleryProgressBar = document.getElementById("gallery-progress-bar");

const galleryPrev = document.getElementById("gallery-prev");
const galleryNext = document.getElementById("gallery-next");


/* =========================================
   03. STATE
========================================= */

let activeGame = null;

let activeGalleryIndex = 0;

let previousFocusedElement = null;

let touchStartX = 0;



/* =========================================
   GAME BACKGROUND MUSIC SYSTEM
========================================= */

const gameAudio = new Audio();

gameAudio.loop = true;

gameAudio.volume = 0.35;


function playGameMusic(gameKey) {

    const musicFile = GAME_MUSIC[gameKey];

    if (!musicFile) return;

    gameAudio.pause();

    gameAudio.currentTime = 0;

    gameAudio.src = `${MUSIC_FOLDER}/${musicFile}`;

    gameAudio.load();

    gameAudio.play().catch((error) => {

        console.warn("Music playback failed:", error);

    });

}

function stopGameMusic() {

    gameAudio.pause();

    gameAudio.currentTime = 0;

    gameAudio.removeAttribute("src");

    gameAudio.load();

}

/* =========================================
   04. HELPERS
========================================= */

const formatNumber = (number) => {

    return String(number).padStart(2, "0");

};


const createPhotoPath = (gameKey, index) => {

    return `${PHOTO_FOLDER}/${gameKey}-p${index + 1}.${PHOTO_EXTENSION}`;

};


const preloadGalleryImage = (src) => {

    return new Promise((resolve, reject) => {

        const image = new Image();

        image.onload = () => resolve(image);

        image.onerror = () => reject(
            new Error(`Image not found: ${src}`)
        );

        image.src = src;

    });

};


/* =========================================
   05. RENDER GAME META
========================================= */

function renderGameMeta(game) {

    experienceMeta.innerHTML = "";

    game.meta.forEach((item) => {

        const element = document.createElement("span");

        element.className = "meta-item";

        element.textContent = item;

        experienceMeta.appendChild(element);

    });

}


/* =========================================
   06. RENDER CHARACTERS
========================================= */

function renderCharacters(game) {

    experienceCharacters.innerHTML = "";

    game.characters.forEach((character) => {

        const item = document.createElement("div");

        item.className = "character-item";

        const name = document.createElement("span");

        name.className = "character-name";

        name.textContent = character.name;

        const role = document.createElement("span");

        role.className = "character-role";

        role.textContent = character.role;

        item.append(name, role);

        experienceCharacters.appendChild(item);

    });

}


/* =========================================
   07. RENDER FEATURES
========================================= */

function renderFeatures(game) {

    experienceFeatures.innerHTML = "";

    game.features.forEach((feature) => {

        const item = document.createElement("div");

        item.className = "feature-item";

        item.textContent = feature;

        experienceFeatures.appendChild(item);

    });

}


/* =========================================
   08. RENDER GALLERY THUMBNAILS
========================================= */

function renderGalleryThumbnails(gameKey, game) {

    galleryThumbnails.innerHTML = "";

    for (let index = 0; index < game.photos; index++) {

        const button = document.createElement("button");

        button.type = "button";

        button.className = "gallery-thumbnail";

        button.setAttribute(
            "aria-label",
            `Show image ${index + 1}`
        );

        const image = document.createElement("img");

        image.src = createPhotoPath(gameKey, index);

        image.alt = `${game.shortName} image ${index + 1}`;

        image.loading = "lazy";

        button.appendChild(image);

        button.addEventListener("click", () => {

            showGalleryImage(index);

        });

        galleryThumbnails.appendChild(button);

    }

}


/* =========================================
   09. SHOW GALLERY IMAGE
========================================= */

async function showGalleryImage(index) {

    if (!activeGame) return;

    const game = GAME_EXPERIENCE_DATA[activeGame];

    const safeIndex =
    (index + game.photos) % game.photos;

    activeGalleryIndex = safeIndex;

    const imagePath = createPhotoPath(activeGame, safeIndex);

    try {

        const loadedImage = await preloadGalleryImage(imagePath);

        if (!activeGame || !experience.classList.contains("is-open")) {
            return;
        }

        // Ignore an older image request if a newer one was selected.
        if (safeIndex !== activeGalleryIndex) {
            return;
        }

        galleryImage.classList.remove("is-loaded");

        galleryImage.src = loadedImage.src;

        galleryImage.alt =
            `${game.shortName} gallery image ${formatNumber(safeIndex + 1)}`;

        requestAnimationFrame(() => {

            galleryImage.classList.add("is-loaded");

        });

        galleryCurrent.textContent = formatNumber(safeIndex + 1);

        galleryTotal.textContent = formatNumber(game.photos);

        galleryCaption.textContent =
            `${game.shortName} / IMAGE ${formatNumber(safeIndex + 1)}`;

        galleryProgressBar.style.width =
            `${((safeIndex + 1) / game.photos) * 100}%`;

        const thumbnails =
            galleryThumbnails.querySelectorAll(".gallery-thumbnail");

        thumbnails.forEach((thumbnail, thumbnailIndex) => {

            thumbnail.classList.toggle(
                "is-selected",
                thumbnailIndex === safeIndex
            );

        });

        thumbnails[safeIndex]?.scrollIntoView({
            behavior: "smooth",
            block: "nearest",
            inline: "nearest"
        });

    } catch (error) {

        console.error(error);

        galleryImage.classList.remove("is-loaded");

        galleryCaption.textContent = "IMAGE COULD NOT BE LOADED";

    }

}


/* =========================================
   10. RENDER GAME
========================================= */

function renderGame(gameKey) {

    const game = GAME_EXPERIENCE_DATA[gameKey];

    if (!game) return;

    activeGame = gameKey;

    activeGalleryIndex = 0;

    experience.dataset.game = gameKey;

    experienceTitle.textContent = game.title;

    experienceCategory.textContent = game.category;

    experienceSubtitle.textContent = game.subtitle;

    experienceDescription.textContent = game.description;

    experienceIndex.textContent = game.number;

    experienceDeveloper.textContent = game.developer;

    visualNumber.textContent = game.number;

    visualGameName.textContent = game.shortName;

    renderGameMeta(game);

    renderCharacters(game);

    renderFeatures(game);

    renderGalleryThumbnails(gameKey, game);

    showGalleryImage(0);

}


/* =========================================
   11. OPEN GAME EXPERIENCE
========================================= */

function openGameExperience(gameKey) {

    if (!GAME_EXPERIENCE_DATA[gameKey]) return;

    previousFocusedElement = document.activeElement;

    renderGame(gameKey);

    playGameMusic(gameKey);

    experience.classList.add("is-open");

    experience.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    experience.scrollTop = 0;

    experienceClose.focus();

}


/* =========================================
   12. CLOSE GAME EXPERIENCE
========================================= */

function closeGameExperience() {

    experience.classList.remove("is-open");

    experience.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

    activeGame = null;

    stopGameMusic();

    if (previousFocusedElement?.isConnected) {

        previousFocusedElement.focus();

    }

}


/* =========================================
   13. GALLERY NAVIGATION
========================================= */

function nextGalleryImage() {

    if (!activeGame) return;

    const game = GAME_EXPERIENCE_DATA[activeGame];

    activeGalleryIndex =
        (activeGalleryIndex + 1) % game.photos;

    showGalleryImage(activeGalleryIndex);

}


function previousGalleryImage() {

    if (!activeGame) return;

    const game = GAME_EXPERIENCE_DATA[activeGame];

    activeGalleryIndex =
        (activeGalleryIndex - 1 + game.photos) % game.photos;

    showGalleryImage(activeGalleryIndex);

}


/* =========================================
   14. CARD CLICK EVENTS
========================================= */

document.querySelectorAll(".collection-game[data-game]").forEach((card) => {

    card.addEventListener("click", () => {

        const gameKey = card.dataset.game;

        openGameExperience(gameKey);

    });


    card.addEventListener("keydown", (event) => {

        if (
            event.key === "Enter" ||
            event.key === " "
        ) {

            event.preventDefault();

            openGameExperience(card.dataset.game);

        }

    });

});


/* =========================================
   15. BUTTON EVENTS
========================================= */

experienceClose.addEventListener("click", closeGameExperience);

galleryNext.addEventListener("click", nextGalleryImage);

galleryPrev.addEventListener("click", previousGalleryImage);


/* =========================================
   NAVIGATION INSIDE GAME EXPERIENCE
========================================= */

document.querySelectorAll(".main-header a[href^='#']").forEach((link) => {

    link.addEventListener("click", (event) => {

        if (!experience.classList.contains("is-open")) return;

        // Close the active game experience.
        closeGameExperience();

        // Allow the browser to navigate to the selected section.

    });

});

/* =========================================
   16. KEYBOARD CONTROLS
========================================= */

document.addEventListener("keydown", (event) => {

    if (!experience.classList.contains("is-open")) return;

    if (event.key === "Escape") {

        closeGameExperience();

    }

    if (event.key === "ArrowRight") {

        nextGalleryImage();

    }

    if (event.key === "ArrowLeft") {

        previousGalleryImage();

    }

});


/* =========================================
   17. TOUCH SWIPE
========================================= */

const galleryStage = document.querySelector(".gallery-stage");

galleryStage.addEventListener("touchstart", (event) => {

    touchStartX = event.changedTouches[0].clientX;

}, { passive: true });


galleryStage.addEventListener("touchend", (event) => {

    const touchEndX = event.changedTouches[0].clientX;

    const difference = touchEndX - touchStartX;

    if (Math.abs(difference) < 45) return;

    if (difference < 0) {

        nextGalleryImage();

    } else {

        previousGalleryImage();

    }

}, { passive: true });


/* =========================================
   18. INITIALIZATION
========================================= */

if (!experience || !experienceClose) {

    console.error("Game Experience HTML elements are missing.");

}
