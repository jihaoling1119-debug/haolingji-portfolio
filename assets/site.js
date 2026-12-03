const languageControls = document.querySelector(".languages");
const buttons = [...languageControls.querySelectorAll("button")];
const textEntries = [...document.querySelectorAll("[data-zh][data-en]")].map(element => ({
  element,
  translations: { ja: element.textContent, "zh-Hans": element.dataset.zh, en: element.dataset.en },
}));
const attributeEntries = [
  ["aria-label", "label"],
  ["alt", "alt"],
  ["content", "content"],
].flatMap(([attribute, suffix]) =>
  [...document.querySelectorAll(`[data-zh-${suffix}][data-en-${suffix}]`)].map(element => ({
    element,
    attribute,
    translations: {
      ja: element.getAttribute(attribute),
      "zh-Hans": element.getAttribute(`data-zh-${suffix}`),
      en: element.getAttribute(`data-en-${suffix}`),
    },
  }))
);
const description = document.querySelector('meta[name="description"]');
const metadata = {
  ja: { title: document.title, description: description.content },
  "zh-Hans": { title: document.querySelector("title").dataset.zh ?? "HAOLING JI — 陶艺家", description: "陶艺家 HAOLING JI 的官方网站。" },
  en: { title: document.querySelector("title").dataset.en ?? "HAOLING JI — Ceramic Artist", description: "The official website of ceramic artist Haoling Ji." },
};

function setLanguage(language) {
  document.documentElement.lang = language;
  document.title = metadata[language].title;
  description.content = metadata[language].description;

  for (const { element, translations } of textEntries) {
    element.textContent = translations[language];
  }
  for (const { element, attribute, translations } of attributeEntries) {
    element.setAttribute(attribute, translations[language]);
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
