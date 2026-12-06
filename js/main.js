// MR. ROBOT fan site — интерактив без зависимостей.

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// --- Печатная машинка в шапке ---
const typedEl = document.getElementById("typed");
const phrases = [
  "Hello, friend.",
  "We are fsociety.",
  "Control is an illusion.",
  "One more hack.",
];

if (typedEl) {
  if (prefersReducedMotion) {
    typedEl.textContent = phrases[0];
  } else {
    let phraseIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const tick = () => {
      const current = phrases[phraseIndex];
      typedEl.textContent = current.slice(0, charIndex);

      if (!deleting && charIndex < current.length) {
        charIndex += 1;
        setTimeout(tick, 70);
        return;
      }

      if (!deleting) {
        deleting = true;
        setTimeout(tick, 1800);
        return;
      }

      if (charIndex > 0) {
        charIndex -= 1;
        setTimeout(tick, 35);
        return;
      }

      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      setTimeout(tick, 280);
    };

    tick();
  }
}

// --- Появление элементов при скролле ---
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !prefersReducedMotion) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  revealEls.forEach((el) => revealObserver.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("visible"));
}

// --- Подсветка активного пункта меню ---
const navLinks = Array.from(document.querySelectorAll(".nav nav a"));
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window && sections.length) {
  const spyObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      }
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((section) => spyObserver.observe(section));
}

// --- Пасхалка: набери «fsociety» в любом месте страницы ---
const overlay = document.getElementById("overlay");
let buffer = "";

const closeOverlay = () => {
  if (!overlay) return;
  overlay.classList.remove("active");
  overlay.setAttribute("aria-hidden", "true");
  buffer = "";
};

const openOverlay = () => {
  if (!overlay) return;
  overlay.classList.add("active");
  overlay.setAttribute("aria-hidden", "false");
};

window.addEventListener("keydown", (event) => {
  if (!overlay) return;

  if (overlay.classList.contains("active")) {
    closeOverlay();
    return;
  }

  if (event.key.length !== 1) return;

  buffer = (buffer + event.key.toLowerCase()).slice(-8);
  if (buffer === "fsociety") {
    openOverlay();
  }
});

if (overlay) {
  overlay.addEventListener("click", closeOverlay);
}

// --- Лёгкий сбой заголовка время от времени ---
const title = document.querySelector("h1.glitch");
if (title && !prefersReducedMotion) {
  setInterval(() => {
    if (document.hidden) return;
    title.style.transform = `translate(${(Math.random() * 6 - 3).toFixed(1)}px, ${(Math.random() * 2 - 1).toFixed(1)}px)`;
    setTimeout(() => {
      title.style.transform = "";
    }, 90);
  }, 7000);
}
