// Mobile menu
const menuBtn = document.querySelector(".menu-btn");
const menu = document.querySelector("#menu");

function setMenu(open) {
  menu.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
}
menuBtn.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.addEventListener("click", e => { if (e.target.tagName === "A") setMenu(false); });

// Active link and back-to-top button
const sections = document.querySelectorAll("section");
const navLinks = menu.querySelectorAll("a");
const topButton = document.querySelector("#topButton");

function onScroll() {
  let current = "";
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 140) current = s.id; });
  navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
  topButton.hidden = window.scrollY < 500;
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();
topButton.addEventListener("click", () => window.scrollTo({ top: 0 }));

// Terminal typing (runs once)
const lines = [...document.querySelectorAll(".terminal-body p")];
const sleep = ms => new Promise(done => setTimeout(done, ms));

async function typeTerminal() {
  const texts = lines.map(l => l.textContent);
  lines.forEach(l => l.classList.add("waiting"));
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.classList.contains("cmd")) {
      line.textContent = "";
      line.classList.remove("waiting");
      for (const ch of texts[i]) {
        line.textContent += ch;
        await sleep(35);
      }
      await sleep(180);
    } else {
      line.classList.remove("waiting");
      await sleep(250);
    }
  }
}
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) typeTerminal();

// Language switch: English text lives in the page, Arabic in data-ar
const langBtn = document.querySelector(".lang-btn");
const translatable = [...document.querySelectorAll("[data-ar]")];
const english = translatable.map(el => el.innerHTML);

function setLanguage(lang) {
  const ar = lang === "ar";
  document.documentElement.lang = ar ? "ar" : "en";
  document.documentElement.dir = ar ? "rtl" : "ltr";
  translatable.forEach((el, i) => {
    if (ar) el.textContent = el.dataset.ar;
    else el.innerHTML = english[i];
  });
  langBtn.textContent = ar ? "English" : "العربية";
  langBtn.lang = ar ? "en" : "ar";
  onScroll();
}

langBtn.addEventListener("click", () => {
  const next = document.documentElement.lang === "ar" ? "en" : "ar";
  setLanguage(next);
  try { localStorage.setItem("lang", next); } catch (e) {}
});

try { if (localStorage.getItem("lang") === "ar") setLanguage("ar"); } catch (e) {}
