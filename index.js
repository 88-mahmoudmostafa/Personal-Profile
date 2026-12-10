
// =====================================
// 1. NAVIGATION ACTIVE LINKS
// =====================================

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {
    link.addEventListener("click", function () {
        navLinks.forEach(item => item.classList.remove("active"));
        this.classList.add("active");
    });
});


// =====================================
// 2. ACTIVE SECTION ON SCROLL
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
// 3. LANGUAGE SWITCHER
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

    // Translate HTML elements that contain nested tags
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
// 4. LANGUAGE BUTTON CLICK
// =====================================

languageBtn.addEventListener("click", () => {

    const currentLanguage = document.documentElement.lang;

    const newLanguage = currentLanguage === "en"
        ? "ar"
        : "en";

    changeLanguage(newLanguage);

});


// =====================================
// 5. RESTORE SAVED LANGUAGE
// =====================================

const savedLanguage = localStorage.getItem("portfolioLanguage");

changeLanguage(savedLanguage === "ar" ? "ar" : "en");
