const languageControls = document.querySelector(".languages");
const buttons = [...languageControls.querySelectorAll("button")];
const textEntries = [...document.querySelectorAll("[data-zh]")].map(element => ({
  element,
  japanese: element.textContent,
  chinese: element.dataset.zh,
}));
const labelEntries = [...document.querySelectorAll("[data-zh-label]")].map(element => ({
  element,
  japanese: element.getAttribute("aria-label"),
  chinese: element.dataset.zhLabel,
}));
const description = document.querySelector('meta[name="description"]');

function setLanguage(language) {
  const chinese = language === "zh-Hans";
  document.documentElement.lang = language;
  document.title = chinese ? "HAOLING JI — 陶艺家" : "HAOLING JI — 陶芸作家";
  description.content = chinese ? "陶艺家 HAOLING JI 的官方网站。" : "陶芸作家 HAOLING JI の公式サイト。";

  for (const entry of textEntries) {
    entry.element.textContent = chinese ? entry.chinese : entry.japanese;
  }
  for (const entry of labelEntries) {
    entry.element.setAttribute("aria-label", chinese ? entry.chinese : entry.japanese);
  }
  for (const button of buttons) {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  }
}

const languageStorageKey = "haolingji-portfolio.language";
try {
  if (localStorage.getItem(languageStorageKey) === "zh-Hans") {
    setLanguage("zh-Hans");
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
