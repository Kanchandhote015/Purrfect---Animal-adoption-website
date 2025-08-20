// NAVBAR STICKY
const navbar = document.querySelector("nav");
window.addEventListener("scroll", () =>
    navbar.classList.toggle("sticky", window.scrollY > 0)
);

// MOBILE MENU TOGGLE
const menu = document.querySelector(".menu");
const toggleMenu = () => menu.classList.toggle("active");

document.querySelector(".menu-btn").addEventListener("click", toggleMenu);
document.querySelector(".close-btn").addEventListener("click", toggleMenu);

// Close menu when a menu link is clicked
document.querySelectorAll(".menu a").forEach((link) =>
    link.addEventListener("click", toggleMenu)
);

// LENIS FOR SMOOTH SCROLLING
const lenis = new Lenis();
function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

// SCROLL REVEAL ANIMATIONS
const sr = ScrollReveal({
    origin: "bottom",
    distance: "40px",
    duration: 800,
    delay: 200,
    easing: "ease-in-out",
});

gsap.to("nav", { opacity: 1, duration: 2 });
sr.reveal(".hero-headlines h1");
sr.reveal(".hero-headlines p", { delay: 500 });
sr.reveal(".hero-headlines-buttons", { delay: 1000 });
gsap.from(".hero-images img", { opacity: 0, duration: 1, stagger: 0.5 });

sr.reveal(".requirements-headlines h1");
sr.reveal(".requirements-headlines p", { delay: 500 });
sr.reveal(".requirements img", { delay: 500 });
sr.reveal(".r-item-container", { delay: 1000 });

sr.reveal(".pets-headlines");
sr.reveal(".pet-item h3");

sr.reveal(".about-headlines");
sr.reveal(".about img");

sr.reveal(".testimonials h1", { delay: 500 });
sr.reveal(".testimonials h6");
sr.reveal(".testimony-item", { delay: 1000 });

sr.reveal(".footer-brand");
sr.reveal(".footer-links", { delay: 500, origin: "left" });
sr.reveal(".footer-contact-info", { delay: 500, origin: "right" });
sr.reveal(".copyright", { delay: 600 });

// GSAP SCROLL TRIGGER FOR HERO IMAGES ANIMATION
gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.create({
    trigger: ".heropage",
    start: "top center",
    end: "center center",
    scrub: 1,
    onToggle: (self) => {
        if (self.isActive) {
            gsap.to(".hero-images", { gap: "64px", duration: 0.5 });
            gsap.to(".hero-images img", { scale: 1, duration: 0.5 });
        } else {
            gsap.to(".hero-images", { gap: "35px", duration: 0.5 });
            gsap.to(".hero-images img", { scale: 1.2, duration: 0.5 });
        }
    },
});

// ABOUT SECTION SPLIT-TYPE ANIMATION
const splitElements = document.querySelectorAll(".reveal-type");
splitElements.forEach((char) => {
    const bg = char.dataset.bgColor;
    const fg = char.dataset.fgColor;

    const text = new SplitType(char, { types: "chars" });

    gsap.fromTo(
        text.chars,
        { color: bg },
        {
            color: fg,
            duration: 0.3,
            stagger: 0.02,
            scrollTrigger: {
                trigger: char,
                start: "top 80%",
                end: "top 20%",
                scrub: true,
                toggleActions: "play play reverse reverse",
            },
        }
    );
});

// NAVBAR CONTACT US BUTTON FUNCTIONALITY
document.querySelector(".btn-2").addEventListener("click", () => {
    document.querySelector("#footer").scrollIntoView({ behavior: "smooth" });
});

// HERO BUTTONS FUNCTIONALITY
const heroButtons = document.querySelectorAll(".hero-headlines-buttons .btn-3");

// "Our Pets" button scrolls to pets section
heroButtons[0].addEventListener("click", () => {
    document.querySelector("#pets").scrollIntoView({ behavior: "smooth" });
});

// "Contact Us" button scrolls to footer
heroButtons[1].addEventListener("click", () => {
    document.querySelector("#footer").scrollIntoView({ behavior: "smooth" });
});

// "Find More" button in pets section
document.querySelector(".btn-pets").addEventListener("click", () => {
    alert("More pets coming soon! 🐶🐱");
});
