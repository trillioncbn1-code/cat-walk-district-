const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
  navLinks.classList.toggle("is-open", !isOpen);
});

navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    navLinks.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  }
});

document.querySelectorAll(".year").forEach((year) => {
  year.textContent = new Date().getFullYear();
});

const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    document.querySelector("#form-note").textContent = "Thanks for reaching out. Email us directly at hello@catwalkdistrict.com to send your message.";
    contactForm.reset();
  });
}

const auditionForm = document.querySelector("#audition-form");
if (auditionForm) {
  auditionForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(auditionForm);
    const fields = ["name", "email", "city", "portfolio", "about"];
    const body = fields
      .map((field) => `${field[0].toUpperCase()}${field.slice(1)}: ${formData.get(field) || "Not provided"}`)
      .join("\n\n");
    const subject = encodeURIComponent(`Audition application — ${formData.get("name")}`);
    const message = encodeURIComponent(body);
    window.location.href = `mailto:hello@catwalkdistrict.com?subject=${subject}&body=${message}`;
    document.querySelector("#application-note").textContent =
      "Your email app should open with your application. Review it and press Send to submit.";
  });
}
