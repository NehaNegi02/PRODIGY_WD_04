// ============================================
// 1. Mobile menu toggle
// ============================================
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
  nav.classList.toggle("open");
});

// Close the menu automatically when a link is clicked (mobile)
nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
  });
});

// ============================================
// 2. Contact form - simple validation + message
// ============================================
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault(); // stop the page from reloading

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name === "" || email === "" || message === "") {
    formStatus.textContent = "Please fill in all fields.";
    formStatus.style.color = "#e74c3c";
    return;
  }

  // In a real project, you would send this data to a server here.
  formStatus.textContent = `Thanks, ${name}! Your message has been received.`;
  formStatus.style.color = "#22a6a1";

  contactForm.reset();
});

// ============================================
// 3. Auto-update footer year
// ============================================
document.getElementById("year").textContent = new Date().getFullYear();
