import "./styles.css";

const navToggle = document.querySelector<HTMLButtonElement>("[data-nav-toggle]");
const nav = document.querySelector<HTMLElement>("[data-nav]");
const lightbox = document.querySelector<HTMLElement>("#lightbox");
const openLightbox = document.querySelector<HTMLButtonElement>("[data-lightbox-open]");
const closeButtons = document.querySelectorAll<HTMLElement>("[data-lightbox-close]");

function setNavOpen(open: boolean) {
  if (!navToggle || !nav) return;
  navToggle.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("is-open", open);
  document.body.classList.toggle("nav-open", open);
}

navToggle?.addEventListener("click", () => {
  const open = navToggle.getAttribute("aria-expanded") !== "true";
  setNavOpen(open);
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setNavOpen(false));
});

function setLightbox(open: boolean) {
  if (!lightbox) return;
  lightbox.hidden = !open;
  document.body.classList.toggle("lightbox-open", open);
  if (open) {
    lightbox.querySelector<HTMLButtonElement>(".lightbox-close")?.focus();
  } else {
    openLightbox?.focus();
  }
}

openLightbox?.addEventListener("click", () => setLightbox(true));
closeButtons.forEach((button) => {
  button.addEventListener("click", () => setLightbox(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setLightbox(false);
    setNavOpen(false);
  }
});
