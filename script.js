
"use strict";

const languageSelect = document.getElementById("language");

function changeLanguage(language) {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

    const elements = document.querySelectorAll("[data-ar]");

    elements.forEach(function(element) {
        const translation = element.getAttribute("data-" + language);

        if (translation !== null) {
            element.textContent = translation;
        }
    });

    // حفظ اللغة المختارة
    localStorage.setItem("siteLanguage", language);
}

// عند تغيير اللغة
if (languageSelect) {
    languageSelect.addEventListener("change", function() {
        changeLanguage(this.value);
    });
}

// استعمال اللغة المحفوظة، أو العربية إذا ما كانتش محفوظة
const savedLanguage = localStorage.getItem("siteLanguage") || "ar";

if (languageSelect) {
    languageSelect.value = savedLanguage;
}

changeLanguage(savedLanguage);