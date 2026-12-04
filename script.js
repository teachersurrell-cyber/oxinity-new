// DARK MODE TOGGLE
const darkToggle = document.getElementById("darkToggle");
if (darkToggle) {
  const updateThemeControl = () => {
    const isDark = document.documentElement.classList.contains("dark");
    darkToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    darkToggle.setAttribute("aria-pressed", String(isDark));
  };
  updateThemeControl();
  darkToggle.onclick = () => {
    document.documentElement.classList.toggle("dark");
    updateThemeControl();
  };
}

// SCROLL REVEAL (with throttling)
const reveals = document.querySelectorAll(".reveal");
let ticking = false;

function revealOnScroll() {
  if (!reveals.length) return;
  reveals.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      el.classList.add("active");
    }
  });
}

if (reveals.length) {
  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        revealOnScroll();
        ticking = false;
      });
      ticking = true;
    }
  });
  revealOnScroll(); // initial check
}

// IMAGE ZOOM EFFECT (if .zoom-img exists)
const zoomImg = document.querySelector(".zoom-img");
if (zoomImg) {
  let zoomTicking = false;
  function activateZoom() {
    const rect = zoomImg.getBoundingClientRect();
    if (rect.top < window.innerHeight - 50) {
      zoomImg.classList.add("active");
    }
  }
  window.addEventListener("scroll", () => {
    if (!zoomTicking) {
      window.requestAnimationFrame(() => {
        activateZoom();
        zoomTicking = false;
      });
      zoomTicking = true;
    }
  });
  activateZoom();
}

// MAGNETIC BUTTON EFFECT (if .magnetic exists)
const magnetic = document.querySelector(".magnetic");
if (magnetic) {
  magnetic.addEventListener("mousemove", (e) => {
    const rect = magnetic.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    magnetic.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
  });
  magnetic.addEventListener("mouseleave", () => {
    magnetic.style.transform = "translate(0,0)";
  });
}

document.documentElement.classList.add("js");