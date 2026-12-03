
/* =========================
   1. Language Settings
========================= */

// Default language
let currentLanguage = "en";

// Read saved language safely
function getSavedLanguage() {
    try {
        return localStorage.getItem("websiteLanguage") || "en";
    } catch (error) {
        return "en";
    }
}

// Save language safely
function saveLanguage(language) {
    try {
        localStorage.setItem("websiteLanguage", language);
    } catch (error) {
        console.log("Language preference could not be saved.");
    }
}

// Load saved language
const savedLanguage = getSavedLanguage();

if (savedLanguage === "zh" || savedLanguage === "en") {
    currentLanguage = savedLanguage;
}

// Find bilingual elements
const languageElements = document.querySelectorAll(
    "[data-en][data-zh]"
);

// Find language button
const languageButton = document.getElementById("languageBtn");

// Switch language
function switchLanguage(language) {

    currentLanguage = language;

    languageElements.forEach(element => {

        if (language === "zh") {
            element.textContent = element.dataset.zh;
        } else {
            element.textContent = element.dataset.en;
        }

    });

    // Update HTML language
    document.documentElement.lang =
        language === "zh" ? "zh-CN" : "en";

    // Update button text
    if (languageButton) {
        languageButton.textContent =
            language === "zh" ? "English" : "中文";
    }

    // Save language preference
    saveLanguage(language);

    // Clear quiz result when language changes
    const quizResult = document.getElementById("quizResult");

    if (quizResult) {
        quizResult.textContent = "";
    }
}

// Language button click event
if (languageButton) {

    languageButton.addEventListener("click", function () {

        const newLanguage =
            currentLanguage === "en" ? "zh" : "en";

        switchLanguage(newLanguage);

    });

}

// Apply language when page loads
switchLanguage(currentLanguage);


/* =========================
   2. AI Knowledge Quiz
========================= */

const answerButtons = document.querySelectorAll(".answer-btn");

answerButtons.forEach(button => {

    button.addEventListener("click", function () {

        const result = document.getElementById("quizResult");

        if (!result) return;

        const isCorrect =
            button.dataset.answer === "correct";

        if (isCorrect) {

            result.textContent =
                currentLanguage === "zh"
                ? "✓ 回答正确！太棒了！"
                : "✓ Correct! Great job!";

            result.style.color = "#4ade80";

        } else {

            result.textContent =
                currentLanguage === "zh"
                ? "✗ 回答错误，请再试一次！"
                : "✗ Incorrect. Please try again!";

            result.style.color = "#f87171";

        }

    });

});

