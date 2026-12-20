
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

const TASKFREE_LANGUAGE_KEY = "taskfree_language_session";

/* GET LANGUAGE FOR CURRENT BROWSING SESSION */

function taskfreeGetSavedLanguage() {
  try {
    return sessionStorage.getItem(TASKFREE_LANGUAGE_KEY);
  } catch (error) {
    return null;
  }
}

/* SAVE LANGUAGE FOR CURRENT BROWSING SESSION */

function taskfreeSaveLanguage(code) {
  try {
    sessionStorage.setItem(TASKFREE_LANGUAGE_KEY, code);
  } catch (error) {
    console.warn("Could not save session language.");
  }
}

/* APPLY LANGUAGE */

function taskfreeApplyLanguage(code) {
  const language = TASKFREE_LANGUAGES.find(
    item => item.code === code
  );

  if (!language) return;

  document.documentElement.lang = language.code;
  document.documentElement.dir = language.direction;

  document.body.classList.toggle(
    "language-rtl",
    language.direction === "rtl"
  );

  taskfreeSaveLanguage(language.code);

  document.dispatchEvent(
    new CustomEvent("taskfreeLanguageChanged", {
      detail: {
        language: language.code,
        direction: language.direction
      }
    })
  );

  const overlay = document.getElementById("languageOverlay");

  if (overlay) {
    overlay.classList.add("hidden");
  }
}

/* CREATE LANGUAGE SELECTOR */

function taskfreeCreateLanguageSelector() {
  let overlay = document.getElementById("languageOverlay");

  if (!overlay) {
    overlay = document.createElement("div");
    overlay.id = "languageOverlay";
    overlay.className = "language-overlay hidden";

    overlay.innerHTML = `
      <div class="language-panel">
        <h2>Select Your Language</h2>
        <p>Choose your preferred language to continue.</p>
        <div class="language-grid" id="languageGrid"></div>
      </div>
    `;

    document.body.appendChild(overlay);
  }

  const grid = document.getElementById("languageGrid");

  if (!grid) return;

  grid.innerHTML = "";

  TASKFREE_LANGUAGES.forEach(language => {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "language-option";
    button.textContent = language.native;
    button.setAttribute("lang", language.code);
    button.setAttribute("dir", language.direction);

    button.addEventListener("click", () => {
      taskfreeApplyLanguage(language.code);
    });

    grid.appendChild(button);
  });
}

/* OPEN LANGUAGE SELECTOR */

function taskfreeOpenLanguageSelector() {
  const overlay = document.getElementById("languageOverlay");

  if (overlay) {
    overlay.classList.remove("hidden");
  }
}

/* INITIALIZE WEBSITE LANGUAGE */

document.addEventListener("DOMContentLoaded", () => {

  taskfreeCreateLanguageSelector();

  const savedLanguage = taskfreeGetSavedLanguage();

  const validLanguage = TASKFREE_LANGUAGES.some(
    item => item.code === savedLanguage
  );

  if (validLanguage) {
    taskfreeApplyLanguage(savedLanguage);
  } else {
    taskfreeOpenLanguageSelector();
  }

  /* LANGUAGE BUTTON IN NAVIGATION */

  document.querySelectorAll(".language-trigger").forEach(button => {

    button.addEventListener("click", event => {
      event.preventDefault();
      taskfreeOpenLanguageSelector();
    });

  });

});
