/* ===================== TYPING EFFECT ===================== */

const roles = [
  "Java Developer",
  "Frontend Developer",
  "Python Programmer"
];

let roleIndex = 0;
let charIndex = 0;
const typingElement = document.getElementById("typing");

function typeEffect() {
  if (!typingElement) return;

  if (charIndex < roles[roleIndex].length) {
    typingElement.textContent += roles[roleIndex][charIndex++];
    setTimeout(typeEffect, 80);
  } else {
    setTimeout(eraseEffect, 1500);
  }
}

function eraseEffect() {
  if (charIndex > 0) {
    typingElement.textContent = roles[roleIndex].substring(0, --charIndex);
    setTimeout(eraseEffect, 40);
  } else {
    roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(typeEffect, 400);
  }
}

/* ===================== DARK MODE ===================== */

const toggleBtn = document.getElementById("themeToggle");

if (toggleBtn) {
  toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    toggleBtn.innerHTML = document.body.classList.contains("dark")
      ? '<i class="fa-solid fa-sun"></i>'
      : '<i class="fa-solid fa-moon"></i>';
  });
}

/* ===================== REVEAL + SKILLS ===================== */

const revealElements = document.querySelectorAll(".reveal");
const skillCards = document.querySelectorAll(".skill-card");

function handleScrollAnimations() {
  const windowHeight = window.innerHeight;

  /* Reveal sections */
  revealElements.forEach(el => {
    if (el.getBoundingClientRect().top < windowHeight - 100) {
      el.classList.add("active");
    }
  });

  /* Skills animation */
  skillCards.forEach(card => {
    if (
      card.getBoundingClientRect().top < windowHeight - 80 &&
      !card.classList.contains("visible")
    ) {
      card.classList.add("visible");

      const bar = card.querySelector(".skill-bar-fill");
      const percent = card.getAttribute("data-percentage");
      if (bar && percent) {
        bar.style.width = percent + "%";
      }
    }
  });
}

/* ===================== NAV ACTIVE LINK ===================== */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

function updateActiveNav() {
  let current = "";

  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === `#${current}`
    );
  });
}

/* ===================== EMAIL JS ===================== */

function initEmailJS() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  emailjs.init("TWN66oTOGYbJtW4UW");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    emailjs
      .sendForm("service_h6dk1zr", "template_dnqmcaf", this)
      .then(() => {
        const status = document.getElementById("form-status");
        status.textContent = "Message sent successfully!";
        status.className = "text-success";
        form.reset();
      })
      .catch(() => {
        const status = document.getElementById("form-status");
        status.textContent = "Failed to send message!";
        status.className = "text-danger";
      });
  });
}

/* ===================== INIT ===================== */

document.addEventListener("DOMContentLoaded", () => {
  typeEffect();
  handleScrollAnimations();
  updateActiveNav();
  initEmailJS();
});

window.addEventListener("scroll", () => {
  handleScrollAnimations();
  updateActiveNav();
});
