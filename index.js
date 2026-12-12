
// =====================================
// 1. NAVIGATION ACTIVE LINKS
// =====================================

const navLinks = document.querySelectorAll(".nav-links a");

const navbar = document.querySelector(".navbar");
const menuToggle = document.getElementById("menuToggle");

navLinks.forEach(link => {
    link.addEventListener("click", function () {

        navLinks.forEach(item => item.classList.remove("active"));

        this.classList.add("active");

        // Close mobile menu after clicking a link
        closeMenu();
    });
});


// =====================================
// 2. MOBILE MENU OPEN / CLOSE
// =====================================

function openMenu() {
    navbar.classList.add("menu-open");

    menuToggle.innerHTML = '<i class="fa-solid fa-xmark"></i>';

    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close navigation");
}

function closeMenu() {
    navbar.classList.remove("menu-open");

    menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
}

menuToggle.addEventListener("click", () => {

    const isOpen = navbar.classList.contains("menu-open");

    if (isOpen) {
        closeMenu();
    } else {
        openMenu();
    }

});


// Close menu when clicking outside
document.addEventListener("click", (event) => {

    if (
        !navbar.contains(event.target) &&
        navbar.classList.contains("menu-open")
    ) {
        closeMenu();
    }

});


// Close menu with Escape key
document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        closeMenu();
    }

});


// Close menu when returning to desktop
window.addEventListener("resize", () => {

    if (window.innerWidth > 768) {
        closeMenu();
    }

});


// =====================================
// 3. ACTIVE SECTION ON SCROLL
// =====================================

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});


// =====================================
// 4. LANGUAGE SWITCHER
// =====================================

const languageBtn = document.getElementById("languageBtn");

function changeLanguage(language) {

    const isArabic = language === "ar";

    // Change page direction and language
    document.documentElement.lang = language;
    document.documentElement.dir = isArabic ? "rtl" : "ltr";

    // Change page font
    document.body.style.fontFamily = isArabic
        ? "'Cairo', sans-serif"
        : "'Poppins', sans-serif";

    // Translate normal text
    document.querySelectorAll("[data-en][data-ar]").forEach(element => {

        element.textContent = element.getAttribute(
            isArabic ? "data-ar" : "data-en"
        );

    });

    // Translate HTML elements
    document.querySelectorAll("[data-en-html][data-ar-html]").forEach(element => {

        element.innerHTML = element.getAttribute(
            isArabic ? "data-ar-html" : "data-en-html"
        );

    });

    // Translate image alt text
    document.querySelectorAll("[data-en-alt][data-ar-alt]").forEach(element => {

        element.alt = element.getAttribute(
            isArabic ? "data-ar-alt" : "data-en-alt"
        );

    });

    // Change page title
    document.title = isArabic
        ? "محمود مصطفى | معرض الأعمال"
        : "Mahmoud Mostafa | Portfolio";

    // Change button text
    languageBtn.textContent = isArabic
        ? "English 🇬🇧"
        : "العربية 🇪🇬";

    // Save selected language
    localStorage.setItem("portfolioLanguage", language);

}


// =====================================
// 5. LANGUAGE BUTTON CLICK
// =====================================

languageBtn.addEventListener("click", () => {

    const currentLanguage = document.documentElement.lang;

    const newLanguage = currentLanguage === "en"
        ? "ar"
        : "en";

    changeLanguage(newLanguage);

});


// =====================================
// 6. RESTORE SAVED LANGUAGE
// =====================================

const savedLanguage = localStorage.getItem("portfolioLanguage");

changeLanguage(savedLanguage === "ar" ? "ar" : "en");
