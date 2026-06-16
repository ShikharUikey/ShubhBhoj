// =========================
// Navbar Background on Scroll
// =========================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){
        navbar.style.background = "rgba(45,0,18,0.98)";
        navbar.style.boxShadow = "0 4px 20px rgba(0,0,0,0.2)";
    } else {
        navbar.style.background = "rgba(64,0,24,.95)";
        navbar.style.boxShadow = "none";
    }

});


// =========================
// Smooth Reveal Animation
// =========================

const revealElements = document.querySelectorAll(
    ".service-card, .theme-card, .gallery-item, .why-card"
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(el => {
    observer.observe(el);
});


// =========================
// Contact Form
// =========================

const form = document.querySelector(".contact-form");

form.addEventListener("submit", (e) => {

    e.preventDefault();

    alert(
        "Thank you for contacting Shubh Bhoj! We will get back to you shortly."
    );

    form.reset();

});


// =========================
// Active Navbar Link
// =========================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if(window.scrollY >= sectionTop){
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if(link.getAttribute("href") === `#${current}`){
            link.classList.add("active");
        }

    });

});
