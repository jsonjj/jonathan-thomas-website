document.documentElement.classList.add("js");

function initNavigation() {
  const button = document.querySelector("[data-menu-button]");
  const nav = document.querySelector("[data-site-nav]");
  if (!button || !nav) return;

  const close = () => {
    button.setAttribute("aria-expanded", "false");
    nav.removeAttribute("data-open");
  };

  button.addEventListener("click", () => {
    const open = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!open));
    nav.toggleAttribute("data-open", !open);
  });

  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) close();
  });

  document.addEventListener("keydown", (event) => {
    const open = button.getAttribute("aria-expanded") === "true";
    if (event.key === "Escape" && open) {
      close();
      button.focus();
    }
  });
}

function initReveals() {
  const items = [...document.querySelectorAll("[data-reveal]")];
  if (!("IntersectionObserver" in window) || items.length === 0) return;

  document.documentElement.dataset.enhanced = "true";
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.setAttribute("data-visible", "true");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.16 },
  );

  items.forEach((item) => observer.observe(item));
}

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initReveals();
});
