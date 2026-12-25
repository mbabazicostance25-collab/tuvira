const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

document.querySelector(".contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const button = event.currentTarget.querySelector("button");
  button.innerHTML = "Brief received <span>✓</span>";
  button.disabled = true;
});

const blinkAd = document.querySelector(".blink-ad");
document.querySelector(".blink-ad-close").addEventListener("click", () => {
  blinkAd.classList.add("hidden");
  sessionStorage.setItem("blinkAdDismissed", "true");
});

if (sessionStorage.getItem("blinkAdDismissed")) {
  blinkAd.classList.add("hidden");
}

const backToTop = document.querySelector(".back-to-top");

window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 500);
}, { passive: true });
