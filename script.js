function hamburg() {
    const dropdown = document.querySelector(".dropdown");
    if (dropdown) {
        dropdown.style.transform = "translateY(0)";
    }
}

function cancel() {
    const dropdown = document.querySelector(".dropdown");
    if (dropdown) {
        dropdown.style.transform = "translateY(-110%)";
    }
}

function initPortfolioIntro() {
    const intro = document.getElementById("portfolioIntro");
    if (!intro || sessionStorage.getItem("vishnuPortfolioIntroSeen") === "true") return;

    sessionStorage.setItem("vishnuPortfolioIntroSeen", "true");
    intro.hidden = false;
    document.body.classList.add("intro-active");

    let exitTimer;
    let cleanupTimer;
    let isExiting = false;

    const removeIntro = () => {
        if (!intro.isConnected) return;
        window.clearTimeout(cleanupTimer);
        intro.removeEventListener("animationend", handleExitAnimation);
        intro.remove();
        document.body.classList.remove("intro-active");
    };

    const handleExitAnimation = (event) => {
        if (event.target === intro && event.animationName === "introFadeOut") {
            removeIntro();
        }
    };

    const dismissIntro = () => {
        if (isExiting) return;
        isExiting = true;
        window.clearTimeout(exitTimer);
        intro.classList.add("is-exiting");
        cleanupTimer = window.setTimeout(removeIntro, 600);
    };

    intro.addEventListener("animationend", handleExitAnimation);

    const introDuration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 1200 : 5200;
    exitTimer = window.setTimeout(dismissIntro, introDuration);
}

// Close mobile dropdown automatically when clicking any nav link inside it
document.querySelectorAll(".dropdown .links a").forEach((link) => {
    link.addEventListener("click", cancel);
});

// Typewriter Effect
const texts = [
    "Full Stack Developer",
    "AI & ML Builder",
    "Data Analyst",
    "Problem Solver",
    "Turning Ideas into Code"
];

const speed = 90;
const eraseSpeed = 45;
const delayBetween = 1500;

const textElement = document.querySelector(".typewriter-text");

let textIndex = 0;
let characterIndex = 0;

function typeWriter() {
    if (!textElement) return;

    if (characterIndex < texts[textIndex].length) {
        textElement.textContent += texts[textIndex].charAt(characterIndex);
        characterIndex++;
        setTimeout(typeWriter, speed);
    } else {
        setTimeout(eraseText, delayBetween);
    }
}

function eraseText() {
    if (!textElement) return;

    if (characterIndex > 0) {
        textElement.textContent = texts[textIndex].substring(0, characterIndex - 1);
        characterIndex--;
        setTimeout(eraseText, eraseSpeed);
    } else {
        textIndex = (textIndex + 1) % texts.length;
        setTimeout(typeWriter, 420);
    }
}

function initScrollReveals() {
    const revealItems = document.querySelectorAll(".reveal-on-scroll");
    if (!revealItems.length) return;

    if (!("IntersectionObserver" in window)) {
        revealItems.forEach((item) => item.classList.add("is-visible"));
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    revealItems.forEach((item) => observer.observe(item));
}

function initPortraitTilt() {
    const stage = document.getElementById("portraitStage");
    if (!stage) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    stage.addEventListener("pointermove", (event) => {
        const bounds = stage.getBoundingClientRect();
        const relX = (event.clientX - bounds.left) / bounds.width - 0.5;
        const relY = (event.clientY - bounds.top) / bounds.height - 0.5;
        stage.style.setProperty("--tilt-x", `${relY * -8}deg`);
        stage.style.setProperty("--tilt-y", `${relX * 8}deg`);
    });

    stage.addEventListener("pointerleave", () => {
        stage.style.setProperty("--tilt-x", "0deg");
        stage.style.setProperty("--tilt-y", "0deg");
    });
}

window.addEventListener("load", () => {
    typeWriter();
    initScrollReveals();
    initPortraitTilt();
});

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPortfolioIntro, { once: true });
} else {
    initPortfolioIntro();
}
