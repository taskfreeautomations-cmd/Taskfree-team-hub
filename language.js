const TASKFREE_LANGUAGES = [
  { code: "en", native: "English", direction: "ltr" },
  { code: "mr", native: "मराठी", direction: "ltr" },
  { code: "hi", native: "हिन्दी", direction: "ltr" },
  { code: "ja", native: "日本語", direction: "ltr" },
  { code: "ur", native: "اردو", direction: "rtl" },
  { code: "fr", native: "Français", direction: "ltr" },
  { code: "es", native: "Español", direction: "ltr" },
  { code: "de", native: "Deutsch", direction: "ltr" },
  { code: "zh", native: "中文", direction: "ltr" },
  { code: "bn", native: "বাংলা", direction: "ltr" },
  { code: "ta", native: "தமிழ்", direction: "ltr" },
  { code: "te", native: "తెలుగు", direction: "ltr" }
];

const TASKFREE_DEFAULT_LANGUAGE = "en";
const TASKFREE_LANGUAGE_KEY = "taskfree_language";

function taskfreeApplyLanguage(code) {
  const language = TASKFREE_LANGUAGES.find(item => item.code === code);

  if (!language) return;

  document.documentElement.lang = language.code;
  document.documentElement.dir = language.direction;

  document.body.classList.toggle(
    "language-rtl",
    language.direction === "rtl"
  );

  localStorage.setItem(TASKFREE_LANGUAGE_KEY, language.code);

  const overlay = document.getElementById("languageOverlay");

  if (overlay) {
    overlay.classList.add("hidden");
  }
}

function taskfreeShowLanguageSelector() {
  const grid = document.getElementById("languageGrid");
  const overlay = document.getElementById("languageOverlay");

  if (!grid || !overlay) return;

  grid.innerHTML = "";

  TASKFREE_LANGUAGES.forEach(language => {
    const button = document.createElement("button");

    button.className = "language-option";
    button.type = "button";
    button.textContent = language.native;

    button.addEventListener("click", () => {
      taskfreeApplyLanguage(language.code);
    });

    grid.appendChild(button);
  });

  overlay.classList.remove("hidden");
}

document.addEventListener("DOMContentLoaded", () => {
  const savedLanguage = localStorage.getItem(TASKFREE_LANGUAGE_KEY);

  if (savedLanguage) {
    taskfreeApplyLanguage(savedLanguage);
  } else {
    taskfreeShowLanguageSelector();
  }
});
