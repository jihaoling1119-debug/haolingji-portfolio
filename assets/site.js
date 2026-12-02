const languageControls = document.querySelector(".languages");
const buttons = [...languageControls.querySelectorAll("button")];
const textEntries = [...document.querySelectorAll("[data-zh][data-en]")].map(element => ({
  element,
  translations: { ja: element.textContent, "zh-Hans": element.dataset.zh, en: element.dataset.en },
}));
const labelEntries = [...document.querySelectorAll("[data-zh-label][data-en-label]")].map(element => ({
  element,
  translations: {
    ja: element.getAttribute("aria-label"),
    "zh-Hans": element.dataset.zhLabel,
    en: element.dataset.enLabel,
  },
}));
const description = document.querySelector('meta[name="description"]');
const metadata = {
  ja: { title: document.title, description: description.content },
  "zh-Hans": { title: "HAOLING JI — 陶艺家", description: "陶艺家 HAOLING JI 的官方网站。" },
  en: { title: "HAOLING JI — Ceramic Artist", description: "The official website of ceramic artist Haoling Ji." },
};

function setLanguage(language) {
  document.documentElement.lang = language;
  document.title = metadata[language].title;
  description.content = metadata[language].description;

  for (const { element, translations } of textEntries) {
    element.textContent = translations[language];
  }
  for (const { element, translations } of labelEntries) {
    element.setAttribute("aria-label", translations[language]);
  }
  for (const button of buttons) {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  }
}

const languageStorageKey = "haolingji-portfolio.language";
try {
  const savedLanguage = localStorage.getItem(languageStorageKey);
  if (Object.hasOwn(metadata, savedLanguage)) {
    setLanguage(savedLanguage);
  }
} catch {
  // Language switching remains available when browser storage is blocked.
}

for (const button of buttons) {
  button.addEventListener("click", () => {
    const language = button.dataset.language;
    setLanguage(language);
    try {
      localStorage.setItem(languageStorageKey, language);
    } catch {
      // Keep the current selection for this page.
    }
  });
}
languageControls.hidden = false;
