// ========== WEB CONNECTING EFFECT (OPTIMIZED FOR MOBILE) ==========
(function initWebConnectingEffect() {
  let canvas = document.getElementById("webCanvas");
  if (!canvas) {
    canvas = document.createElement("canvas");
    canvas.id = "webCanvas";
    document.body.insertBefore(canvas, document.body.firstChild);
  }

  const ctx = canvas.getContext("2d");
  let width = window.innerWidth;
  let height = window.innerHeight;
  let points = [];
  let animationId;

  const isMobile = window.innerWidth <= 768;
  const numPoints = isMobile ? 40 : 70;
  const connectionDistance = 160;
  const mouseRadius = 200;
  let mouseX = null;
  let mouseY = null;

  function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
    generatePoints();
  }

  function generatePoints() {
    points = [];
    for (let i = 0; i < numPoints; i++) {
      points.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        radius: Math.random() * 2.5 + 1.5,
      });
    }
  }

  function updatePoints() {
    for (let i = 0; i < points.length; i++) {
      points[i].x += points[i].vx;
      points[i].y += points[i].vy;
      if (points[i].x < 10 || points[i].x > width - 10) points[i].vx *= -0.98;
      if (points[i].y < 10 || points[i].y > height - 10) points[i].vy *= -0.98;
      points[i].x = Math.max(5, Math.min(width - 5, points[i].x));
      points[i].y = Math.max(5, Math.min(height - 5, points[i].y));

      if (mouseX !== null && mouseY !== null) {
        const dx = points[i].x - mouseX;
        const dy = points[i].y - mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouseRadius) {
          const angle = Math.atan2(dy, dx);
          const force = ((mouseRadius - dist) / mouseRadius) * 1.2;
          points[i].x += Math.cos(angle) * force;
          points[i].y += Math.sin(angle) * force;
        }
      }
    }
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    const lineColor = "rgba(0, 229, 255, 0.4)";
    const dotOuter = "rgba(168, 85, 247, 0.15)";
    const dotMid = "rgba(0, 229, 255, 0.55)";
    const dotInner = "rgba(168, 85, 247, 0.85)";

    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const dx = points[i].x - points[j].x;
        const dy = points[i].y - points[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < connectionDistance) {
          const opacity = (1 - dist / connectionDistance) * 0.4;
          ctx.beginPath();
          ctx.moveTo(points[i].x, points[i].y);
          ctx.lineTo(points[j].x, points[j].y);
          ctx.strokeStyle = lineColor.replace("0.4", opacity);
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      }
    }

    for (let i = 0; i < points.length; i++) {
      ctx.beginPath();
      ctx.arc(points[i].x, points[i].y, points[i].radius + 2, 0, Math.PI * 2);
      ctx.fillStyle = dotOuter;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(points[i].x, points[i].y, points[i].radius, 0, Math.PI * 2);
      ctx.fillStyle = dotMid;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(points[i].x, points[i].y, points[i].radius / 1.5, 0, Math.PI * 2);
      ctx.fillStyle = dotInner;
      ctx.fill();
    }

    updatePoints();
    animationId = requestAnimationFrame(draw);
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      cancelAnimationFrame(animationId);
    } else {
      animationId = requestAnimationFrame(draw);
    }
  });

  window.addEventListener("resize", resizeCanvas);
  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });
  window.addEventListener("mouseleave", () => {
    mouseX = null;
    mouseY = null;
  });
  window.addEventListener(
    "touchmove",
    (e) => {
      if (e.touches[0]) {
        mouseX = e.touches[0].clientX;
        mouseY = e.touches[0].clientY;
      }
    },
    { passive: false },
  );
  window.addEventListener("touchend", () => {
    mouseX = null;
    mouseY = null;
  });

  resizeCanvas();
  draw();
})();

// ========== MAIN SCRIPT ==========
(function () {
  "use strict";

  // TYPING
  function initTyping() {
    const typed = document.querySelector(".typed-text");
    if (!typed) return;
    const roles = ["Software Developer", "Problem Solver", "Quick Learner"];
    let roleIndex = 0,
      charIndex = 0,
      isDeleting = false;

    function typeEffect() {
      const current = roles[roleIndex];
      if (isDeleting) {
        typed.textContent = current.substring(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
          isDeleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          setTimeout(typeEffect, 500);
          return;
        }
        setTimeout(typeEffect, 60);
      } else {
        typed.textContent = current.substring(0, charIndex + 1);
        charIndex++;
        if (charIndex === current.length) {
          isDeleting = true;
          setTimeout(typeEffect, 2000);
          return;
        }
        setTimeout(typeEffect, 100);
      }
    }
    setTimeout(typeEffect, 500);
  }

  // SLIDE ANIMATIONS
  function initSlideAnimations() {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -50px 0px" },
    );
    document
      .querySelectorAll(".slide-section")
      .forEach((el) => obs.observe(el));

    const tObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px -30px 0px" },
    );
    document
      .querySelectorAll(
        ".timeline-item, .card-cert.animate-left, .achieve-item.animate-right",
      )
      .forEach((el) => tObs.observe(el));

    function updateTimelineProgress() {
      document.querySelectorAll(".timeline-wrapper").forEach((wrapper) => {
        const line = wrapper.querySelector(".timeline-progress-line");
        if (!line) return;
        const rect = wrapper.getBoundingClientRect();
        const total = rect.height + window.innerHeight;
        const scrolled = Math.max(0, window.innerHeight - rect.top);
        const progress = Math.min(100, Math.max(0, (scrolled / total) * 100));
        line.style.height = progress + "%";
      });
    }
    window.addEventListener("scroll", updateTimelineProgress, {
      passive: true,
    });
    window.addEventListener("resize", updateTimelineProgress, {
      passive: true,
    });
    setTimeout(updateTimelineProgress, 100);
  }

  // ACTIVE NAV (DESKTOP + MOBILE BOTTOM)
  function initActiveNav() {
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-link");
    const bottomNavItems = document.querySelectorAll(".bottom-nav-item");

    bottomNavItems.forEach((item) => {
      item.addEventListener("click", function () {
        bottomNavItems.forEach((nav) => nav.classList.remove("active"));
        navLinks.forEach((nav) => nav.classList.remove("active"));
        this.classList.add("active");
      });
    });

    function updateActive() {
      let current = "";
      const scrollPos = window.scrollY + 150;
      sections.forEach((s) => {
        const top = s.offsetTop;
        const h = s.clientHeight;
        if (scrollPos >= top && scrollPos < top + h)
          current = s.getAttribute("id");
      });

      navLinks.forEach((link) => {
        link.classList.toggle(
          "active",
          link.getAttribute("href").substring(1) === current,
        );
      });
      bottomNavItems.forEach((item) => {
        item.classList.toggle(
          "active",
          item.getAttribute("href").substring(1) === current,
        );
      });
    }

    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive, { passive: true });
    updateActive();
  }

  // FLIP PROJECT CARDS
  function initFlipCards() {
    const cards = document.querySelectorAll(".flip-card");
    if (!cards.length) return;

    cards.forEach((card) => {
      card.addEventListener("click", (e) => {
        // Let the project link/button redirect normally — don't flip
        if (e.target.closest(".project-btn")) return;

        // Close any other open card (only one flipped at a time)
        cards.forEach((c) => {
          if (c !== card) c.classList.remove("flipped");
        });

        // Toggle this card
        card.classList.toggle("flipped");
      });
    });
  }

  // LOADER
  function initLoader() {
    const loader = document.getElementById("loader");
    if (!loader) return;
    window.addEventListener("load", () => {
      setTimeout(() => loader.classList.add("hidden"), 600);
    });
  }

  // CONTACT FORM (EmailJS)
  function initContactForm() {
    const form = document.getElementById("contactForm");
    const feedback = document.getElementById("formFeedback");
    if (!form) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

      if (!name || !email || !message) {
        feedback.textContent = "Please fill in all fields.";
        feedback.className = "form-message error";
        return;
      }

      // If you have EmailJS configured, replace the block below with emailjs.send(...)
      feedback.textContent = "Thanks! Your message has been noted.";
      feedback.className = "form-message success";
      form.reset();
    });
  }

  // INIT
  initLoader();
  initTyping();
  initSlideAnimations();
  initActiveNav();
  initFlipCards();
  initContactForm();
})();

(function () {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Scroll progress bar
  const bar = document.createElement("div");
  bar.className = "scroll-progress";
  document.body.appendChild(bar);
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
  };
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();

  // Inertia scrolling (falls back to native if the library fails to load)
  if (!reduced && window.Lenis) {
    const lenis = new Lenis({ lerp: 0.1 });
    const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);

    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener("click", (e) => {
        const id = a.getAttribute("href");
        const target = id.length > 1 && document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        lenis.scrollTo(target, { offset: -70, duration: 1.1 });
        history.pushState(null, "", id);
      });
    });
  }

  // Contact form: open the visitor's email app with the message filled in
  document.addEventListener("submit", (e) => {
    if (e.target.id !== "contactForm") return;
    e.preventDefault();
    e.stopPropagation();
    const val = (id) => document.getElementById(id).value.trim();
    const subject = encodeURIComponent(`Portfolio message from ${val("name")}`);
    const body = encodeURIComponent(`${val("message")}\n\nReply to: ${val("email")}`);
    window.location.href = `mailto:madhankumar8874@gmail.com?subject=${subject}&body=${body}`;
    const note = document.getElementById("formFeedback");
    note.textContent = "Press send in your email app to deliver the message.";
    note.className = "form-message success";
  }, true);
})();
