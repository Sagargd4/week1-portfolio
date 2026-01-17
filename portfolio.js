const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});
document.querySelectorAll("a[href^='#']").forEach(link => {
    link.addEventListener("click", e => {
        e.preventDefault();
        document.querySelector(link.getAttribute("href"))
            .scrollIntoView({ behavior: "smooth" });
    });
});
const form = document.querySelector(".contact-form");

form.addEventListener("submit", e => {
    if (!form.checkValidity()) {
        e.preventDefault();
        alert("Please fill all required fields");
    }
});
