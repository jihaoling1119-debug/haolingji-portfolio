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

(() => {
  const header = document.querySelector(".header");
  const original = header.querySelector("nav");
  const mq = matchMedia("(max-width: 61rem)");
  const toggle = document.createElement("button");
  toggle.className = "menu-toggle";
  toggle.type = "button";
  toggle.setAttribute("aria-controls","mobile-menu");
  toggle.setAttribute("aria-expanded","false");
  toggle.innerHTML = '<svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 7h18M3 12h18M3 17h18"/></svg>';
  const shade = document.createElement("div");
  shade.className = "menu-shade"; shade.hidden = true;
  const panel = document.createElement("aside");
  panel.className = "mobile-menu"; panel.id = "mobile-menu"; panel.hidden = true;
  panel.setAttribute("role","dialog"); panel.setAttribute("aria-modal","true");
  const close = document.createElement("button");
  close.type = "button"; close.className = "menu-close"; close.textContent = "×";
  const nav = original.cloneNode(true);
  panel.append(close,nav); header.append(toggle); document.body.append(shade,panel);
  header.classList.add("menu-ready");
  function sync() {
    const lang = document.documentElement.lang;
    const labels = lang === "ja" ? ["メニュー","閉じる"] : lang === "zh-Hans" ? ["菜单","关闭菜单"] : ["Menu","Close menu"];
    toggle.setAttribute("aria-label",labels[0]); panel.setAttribute("aria-label",labels[0]); close.setAttribute("aria-label",labels[1]);
    nav.setAttribute("aria-label",original.getAttribute("aria-label"));
    [...nav.querySelectorAll("a")].forEach((a,i)=>a.textContent=original.querySelectorAll("a")[i].textContent);
  }
  function setOpen(open,restore=true) {
    if(open) sync();
    panel.hidden = shade.hidden = !open;
    toggle.setAttribute("aria-expanded",String(open));
    document.body.classList.toggle("menu-open",open);
    if(open) close.focus(); else if(restore) toggle.focus();
  }
  toggle.addEventListener("click",()=>setOpen(panel.hidden));
  close.addEventListener("click",()=>setOpen(false));
  shade.addEventListener("click",()=>setOpen(false));
  nav.addEventListener("click",e=>{if(e.target.closest("a"))setOpen(false,false);});
  document.addEventListener("keydown",e=>{
    if(panel.hidden)return;
    if(e.key==="Escape"){e.preventDefault();setOpen(false);}
    if(e.key==="Tab"){const nodes=[close,...nav.querySelectorAll("a")];const first=nodes[0],last=nodes[nodes.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}
  });
  mq.addEventListener("change",e=>{if(!e.matches)setOpen(false,false);});
  new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  sync();
})();

const filters=[...document.querySelectorAll('[data-filter]')];for(const b of filters)b.addEventListener('click',()=>{for(const x of filters)x.setAttribute('aria-pressed',String(x===b));for(const row of document.querySelectorAll('.news-row'))row.hidden=b.dataset.filter!=='all'&&row.dataset.category!==b.dataset.filter;});
const contact=document.querySelector('.contact-form');if(contact)contact.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(contact);location.href='mailto:jihaoling1119@outlook.com?subject='+encodeURIComponent('Website inquiry — '+d.get('name'))+'&body='+encodeURIComponent(d.get('message')+'\n\n'+d.get('name')+'\n'+d.get('email'));});
