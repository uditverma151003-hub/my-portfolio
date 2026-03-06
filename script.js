const typedTarget = document.getElementById("typedText");
const typingPhrase = "Python Developer | Web Developer";
const navLinks = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("main section[id]");
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navLinks");

let typeIndex = 0;
let deleting = false;

function typeLoop() {
  if (!typedTarget) return;

  if (!deleting) {
    typedTarget.textContent = typingPhrase.slice(0, typeIndex + 1);
    typeIndex += 1;

    if (typeIndex === typingPhrase.length) {
      deleting = true;
      setTimeout(typeLoop, 1400);
      return;
    }

    setTimeout(typeLoop, 85);
  } else {
    typedTarget.textContent = typingPhrase.slice(0, typeIndex - 1);
    typeIndex -= 1;

    if (typeIndex === 0) {
      deleting = false;
      setTimeout(typeLoop, 350);
      return;
    }

    setTimeout(typeLoop, 42);
  }
}

typeLoop();

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
);

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      }
    });
  },
  { threshold: 0.5 }
);

sections.forEach((section) => sectionObserver.observe(section));

window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  navbar.classList.toggle("scrolled", window.scrollY > 18);
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

menuBtn.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(isOpen));
});

window.addEventListener("mousemove", (event) => {
  const heroCard = document.querySelector(".hero-card-inner");
  if (!heroCard || window.innerWidth < 981) return;

  const xPercent = (event.clientX / window.innerWidth - 0.5) * 10;
  const yPercent = (event.clientY / window.innerHeight - 0.5) * -10;
  heroCard.style.transform = `rotateY(${xPercent}deg) rotateX(${yPercent}deg)`;
});
