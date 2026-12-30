// Memma website interactions
document.addEventListener("DOMContentLoaded", () => {
  // Footer year
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Mobile menu
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach((link) =>
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      })
    );
  }

  // Auto slider (home page)
  const slider = document.getElementById("heroSlider");
  if (slider) {
    const slides = slider.querySelectorAll(".slide");
    const dotsWrap = slider.querySelector(".slider-dots");
    let current = 0;
    let timer = null;
    slides.forEach((_, i) => {
      const dot = document.createElement("button");
      dot.className = "dot" + (i === 0 ? " active" : "");
      dot.setAttribute("aria-label", "Show slide " + (i + 1));
      dot.addEventListener("click", () => { show(i); restart(); });
      dotsWrap.appendChild(dot);
    });
    const dots = dotsWrap.querySelectorAll(".dot");
    function show(i) {
      current = (i + slides.length) % slides.length;
      slides.forEach((s, n) => s.classList.toggle("active", n === current));
      dots.forEach((d, n) => d.classList.toggle("active", n === current));
    }
    function restart() {
      clearInterval(timer);
      timer = setInterval(() => show(current + 1), 5000);
    }
    slider.querySelector(".next").addEventListener("click", () => { show(current + 1); restart(); });
    slider.querySelector(".prev").addEventListener("click", () => { show(current - 1); restart(); });
    slider.addEventListener("mouseenter", () => clearInterval(timer));
    slider.addEventListener("mouseleave", restart);
    let startX = null;
    slider.addEventListener("touchstart", (e) => { startX = e.touches[0].clientX; }, { passive: true });
    slider.addEventListener("touchend", (e) => {
      if (startX === null) return;
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) { show(current + (dx < 0 ? 1 : -1)); restart(); }
      startX = null;
    });
    restart();
  }

  // Scroll reveal
  const items = document.querySelectorAll(
    ".card, .product-card, .steps li, .about-panel, .section-head, .contact-form, .contact-list li, .gallery-item, .faq details"
  );
  items.forEach((el) => el.classList.add("reveal"));
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
      }),
      { threshold: 0.12 }
    );
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add("visible"));
  }

  // Contact form -> WhatsApp message
  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("name").value.trim();
      const service = document.getElementById("service").value;
      const message = document.getElementById("message").value.trim();
      const text = `Hi Memma, I'm ${name}.\nService: ${service}\n\n${message}`;
      window.open(`https://wa.me/9779828013263?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    });
  }
});
