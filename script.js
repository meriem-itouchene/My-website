
"use strict";

/* =========================
   LANGUAGE SYSTEM
========================= */

// الحصول على قائمة اللغات
const languageSelect = document.getElementById("language");

// اللغة المحفوظة
let currentLanguage = localStorage.getItem("siteLanguage") || "ar";

// التأكد من صحة اللغة
if (!["ar", "fr", "en"].includes(currentLanguage)) {
    currentLanguage = "ar";
}


/* =========================
   CHANGE LANGUAGE
========================= */

function changeLanguage(language) {

    // التأكد من اللغة
    if (!["ar", "fr", "en"].includes(language)) {
        language = "ar";
    }

    currentLanguage = language;

    // تغيير لغة الصفحة واتجاهها
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

    document.body.dir = language === "ar" ? "rtl" : "ltr";

    // ترجمة العناصر النصية
    const elements = document.querySelectorAll("[data-ar]");

    elements.forEach(function(element) {

        const translation = element.getAttribute("data-" + language);

        if (translation !== null) {

            // تحديث النص دون حذف العناصر الداخلية
            if (element.children.length === 0) {
                element.textContent = translation;
            } else {
                const textNode = Array.from(element.childNodes).find(
                    node => node.nodeType === Node.TEXT_NODE && node.textContent.trim() !== ""
                );

                if (textNode) {
                    textNode.textContent = translation;
                }
            }
        }

    });

    // حفظ اللغة
    localStorage.setItem("siteLanguage", language);

    // تحديث قائمة اللغة
    if (languageSelect) {
        languageSelect.value = language;
    }

}


/* =========================
   LANGUAGE SELECT
========================= */

if (languageSelect) {

    languageSelect.addEventListener("change", function() {
        changeLanguage(this.value);
    });

}


/* =========================
   INITIAL LANGUAGE
========================= */

changeLanguage(currentLanguage);


/* =========================
   GLOBAL ACCESS
========================= */

window.changeLanguage = changeLanguage;
