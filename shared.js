// Shared JS for all pages

// ── NAV LOGO SVG ──
const logoSVG = `
<svg viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="34" height="34" rx="8" fill="#0A0F1E"/>
  <polygon points="4,26 12,8 20,26" fill="#00C2FF"/>
  <polygon points="12,26 20,8 28,26" fill="#00C2FF" opacity="0.38"/>
  <rect x="4" y="22" width="16" height="3" rx="1.5" fill="#00C2FF"/>
</svg>`;

// ── NAV ──
function renderNav(activePage) {
  const pages = [
    { href: "index.html", label: "Home" },
    { href: "services.html", label: "Services" },
    { href: "about.html", label: "About" },
    { href: "testimonials.html", label: "Clients" },
    { href: "contact.html", label: "Contact" },
  ];
  const links = pages
    .map(
      (p) =>
        `<li><a href="${p.href}" class="${p.label === activePage ? "active" : ""}">${p.label}</a></li>`,
    )
    .join("");
  document.getElementById("nav-placeholder").innerHTML = `
  <nav id="main-nav">
    <a href="index.html" class="nav-logo">
      ${logoSVG}
      <div class="logo-text">Stack<span>Flow</span></div>
    </a>
    <ul class="nav-links">${links}</ul>
    <a href="contact.html" class="nav-cta">Get a Quote</a>
  </nav>`;
  window.addEventListener("scroll", () => {
    document
      .getElementById("main-nav")
      .classList.toggle("scrolled", window.scrollY > 40);
  });
}

// ── FOOTER ──
function renderFooter() {
  document.getElementById("footer-placeholder").innerHTML = `
  <footer>
    <div class="footer-top">
      <div class="footer-brand">
        <span class="logo-text">Stack<span>Flow</span></span>
        <p>A full-service digital agency helping businesses build, launch, and scale online. We build brands that mean business.</p>
      </div>
      <div class="footer-col">
        <h4>Services</h4>
        <ul>
          <li><a href="services.html">Web Development</a></li>
          <li><a href="services.html">App Development</a></li>
          <li><a href="services.html">Shopify Stores</a></li>
          <li><a href="services.html">Digital Marketing</a></li>
          <li><a href="services.html">Video Editing</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Company</h4>
        <ul>
          <li><a href="about.html">About Us</a></li>
          <li><a href="testimonials.html">Client Reviews</a></li>
          <li><a href="contact.html">Contact</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Connect</h4>
        <ul>
          <li><a href="mailto:stackflowofficial@gmail.com">stackflowofficial@gmail.com</a></li>
          <li><a href="https://instagram.com/StackFlow.Official" target="_blank">Instagram</a></li>
          <li><a href="https://www.linkedin.com/company/stackflow-official" target="_blank">LinkedIn</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <p>© 2025 StackFlow Digital Agency. All rights reserved.</p>
      <div class="footer-socials">
        <a href="https://instagram.com/StackFlow.Official" target="_blank">📸</a>
        <a href="https://linkedin.com/company/StackFlow.Official" target="_blank">💼</a>
        <a href="mailto:stackflowofficial@gmail.com">✉️</a>
      </div>
    </div>
  </footer>`;
}

// ── SCROLL REVEAL ──
function initScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add("visible");
      });
    },
    { threshold: 0.1 },
  );
  document.querySelectorAll(".fade-up").forEach((el) => observer.observe(el));
}

document.addEventListener("DOMContentLoaded", () => initScrollReveal());
