const STORAGE_KEY = "airumian-language";
const buttons = document.querySelectorAll("[data-set-lang]");

function setLanguage(lang) {
  document.documentElement.dataset.currentLang = lang;
  document.documentElement.lang = lang;

  buttons.forEach((button) => {
    const isActive = button.dataset.setLang === lang;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  localStorage.setItem(STORAGE_KEY, lang);
}

const stored = localStorage.getItem(STORAGE_KEY);
const browserLang = navigator.language.toLowerCase().startsWith("ru") ? "ru" : "en";
setLanguage(stored || browserLang);

buttons.forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.setLang));
});
