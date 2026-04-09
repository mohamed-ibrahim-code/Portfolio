

/* ─── 1. THEME TOGGLE ───────────────────────── */
(function initTheme() {
  const saved = localStorage.getItem("portfolio-theme") || "dark";
  document.documentElement.setAttribute("data-theme", saved);
})();

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("portfolio-theme", next);

  const btn = document.getElementById("theme-btn");
  if (btn) btn.textContent = next === "dark" ? "☀️" : "🌙";

  // Re-init particles for new theme colors
  initParticles();
}

/* ─── 2. CUSTOM CURSOR ──────────────────────── */
// (function initCursor() {
//   const dot  = document.getElementById("cursor-dot");
//   const ring = document.getElementById("cursor-ring");
//   if (!dot || !ring) return;

//   let mouseX = 0, mouseY = 0;
//   let ringX  = 0, ringY  = 0;
//   let rafId;

//   document.addEventListener("mousemove", (e) => {
//     mouseX = e.clientX;
//     mouseY = e.clientY;
//     dot.style.left = mouseX + "px";
//     dot.style.top  = mouseY + "px";
//   });

//   function animateRing() {
//     ringX += (mouseX - ringX) * 0.12;
//     ringY += (mouseY - ringY) * 0.12;
//     ring.style.left = ringX + "px";
//     ring.style.top  = ringY + "px";
//     rafId = requestAnimationFrame(animateRing);
//   }
//   animateRing();

//   // Hover state
//   document.addEventListener("mouseover", (e) => {
//     const el = e.target;
//     const isHoverable = el.matches("a, button, .filter-btn, .ctrl-btn, .portfolio-item, .social-btn, .footer-social")
//       || el.closest("a, button, .filter-btn, .ctrl-btn, .portfolio-item");
//     document.body.classList.toggle("hovering", !!isHoverable);
//   });

//   document.addEventListener("mouseleave", () => cancelAnimationFrame(rafId));
// })();

/* ─── 3. PARTICLE BACKGROUND ───────────────── */
let particleAnim;

function initParticles() {
  if (particleAnim) cancelAnimationFrame(particleAnim);

  const canvas = document.getElementById("particle-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";

  const PARTICLE_COLOR = isDark ? "rgba(193,232,255,0.45)" : "rgba(84,131,179,0.25)";
  const LINE_COLOR_BASE = isDark ? "193,232,255" : "84,131,179";
  const MAX_DIST = 130;

  let particles = [];

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
    buildParticles();
  }

  function buildParticles() {
    particles = [];
    const count = Math.floor((canvas.width * canvas.height) / 14000);
    for (let i = 0; i < count; i++) {
      particles.push({
        x:  Math.random() * canvas.width,
        y:  Math.random() * canvas.height,
        r:  Math.random() * 2 + 0.5,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Update & draw dots
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = canvas.width;
      else if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      else if (p.y > canvas.height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = PARTICLE_COLOR;
      ctx.fill();
    });

    // Draw connections
    for (let a = 0; a < particles.length; a++) {
      for (let b = a + 1; b < particles.length; b++) {
        const dx = particles[a].x - particles[b].x;
        const dy = particles[a].y - particles[b].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < MAX_DIST) {
          const alpha = (1 - dist / MAX_DIST) * (isDark ? 0.18 : 0.1);
          ctx.beginPath();
          ctx.strokeStyle = `rgba(${LINE_COLOR_BASE},${alpha})`;
          ctx.lineWidth = 1;
          ctx.moveTo(particles[a].x, particles[a].y);
          ctx.lineTo(particles[b].x, particles[b].y);
          ctx.stroke();
        }
      }
    }

    particleAnim = requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  resize();
  draw();
}

/* ─── 4. NAVBAR ─────────────────────────────── */
function initNavbar() {
  const navbar = document.getElementById("navbar");
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-links a, .mobile-menu a");

  function onScroll() {
    // Scrolled class
    navbar.classList.toggle("scrolled", window.scrollY > 60);

    // Active link
    let current = "";
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
    });
    navLinks.forEach(a => {
      a.classList.toggle("active", a.getAttribute("href") === "#" + current);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Smooth scroll on nav clicks
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener("click", (e) => {
      const target = document.querySelector(a.getAttribute("href"));
      if (!target) return;
      e.preventDefault();
      closeMobileMenu();
      window.scrollTo({ top: target.offsetTop, behavior: "smooth" });
    });
  });
}

/* ─── 5. MOBILE MENU ────────────────────────── */
function initMobileMenu() {
  const hamburger   = document.getElementById("hamburger");
  const mobileMenu  = document.getElementById("mobile-menu");

  hamburger.addEventListener("click", () => {
    const open = mobileMenu.classList.toggle("open");
    hamburger.classList.toggle("open", open);
    document.body.style.overflow = open ? "hidden" : "";
  });
}

function closeMobileMenu() {
  const hamburger  = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobile-menu");
  if (!mobileMenu) return;
  mobileMenu.classList.remove("open");
  hamburger.classList.remove("open");
  document.body.style.overflow = "";
}

/* ─── 6. SCROLL REVEAL ──────────────────────── */
function initScrollReveal() {
  const revealEls = document.querySelectorAll(".reveal, .reveal-left, .reveal-right");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger children if parent has data-stagger
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => entry.target.classList.add("visible"), delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "-40px" });

  revealEls.forEach(el => observer.observe(el));
}

/* ─── 7. STATS COUNTER ──────────────────────── */
function initCounters() {
  const counters = document.querySelectorAll(".stat-number[data-target]");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el     = entry.target;
      const target = parseInt(el.dataset.target, 10);
      const suffix = el.dataset.suffix || "";
      const duration = 1800;
      let start = null;

      function step(ts) {
        if (!start) start = ts;
        const progress = Math.min((ts - start) / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(ease * target) + suffix;
        if (progress < 1) requestAnimationFrame(step);
      }

      requestAnimationFrame(step);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

/* ─── 8. PORTFOLIO FILTER ───────────────────── */
function initPortfolioFilter() {
  const btns  = document.querySelectorAll(".filter-btn");
  const items = document.querySelectorAll(".portfolio-item");

  btns.forEach(btn => {
    btn.addEventListener("click", () => {
      btns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;

      items.forEach(item => {
        const show = filter === "all" || item.dataset.cat === filter;
        item.style.transition = "opacity 0.35s, transform 0.35s";

        if (show) {
          item.style.display = "";
          requestAnimationFrame(() => {
            item.style.opacity = "1";
            item.style.transform = "scale(1)";
          });
        } else {
          item.style.opacity = "0";
          item.style.transform = "scale(0.92)";
          setTimeout(() => { if (item.style.opacity === "0") item.style.display = "none"; }, 350);
        }
      });
    });
  });
}



/* ─── 10. CONTACT FORM ──────────────────────── */
function initContactForm() {
  const form   = document.getElementById("contact-form");
  const submit = document.getElementById("submit-btn");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    submit.disabled = true;
    submit.textContent = "Sending…";

    setTimeout(() => {
      submit.textContent = "Message Sent!";
      submit.style.background = "linear-gradient(135deg, #22c55e, #16a34a)";
      form.reset();

      setTimeout(() => {
        submit.disabled = false;
        submit.textContent = "Send Message";
        submit.style.background = "";
      }, 3000);
    }, 1500);
  });
}

/* ─── 11. MAGNETIC BUTTONS ──────────────────── */
function initMagneticButtons() {
  document.querySelectorAll(".magnetic").forEach(btn => {
    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width  / 2) * 0.35;
      const y = (e.clientY - rect.top  - rect.height / 2) * 0.35;
      btn.style.transform = `translate(${x}px, ${y}px)`;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "translate(0, 0)";
    });
  });
}

/* ─── 12. THEME BUTTON ICON ─────────────────── */
function updateThemeIcon() {
  const btn = document.getElementById("theme-btn");
  if (!btn) return;
  const dark = document.documentElement.getAttribute("data-theme") === "dark";
  btn.textContent = dark ? "☀️" : "🌙";
}

/* ─── INIT ALL ───────────────────────────────── */
document.addEventListener("DOMContentLoaded", () => {
  updateThemeIcon();
  initParticles();
  initNavbar();
  initMobileMenu();
  initScrollReveal();
  initCounters();
  initPortfolioFilter();
  initTestimonials();
  initContactForm();
  initMagneticButtons();
});


// 


var btn = document.getElementById("btn");
var cards = document.querySelectorAll(".cardd");



cards.forEach((cardd) => {
  btn.addEventListener("click", () => {
    cardd.style.display = "block";
  });
});

