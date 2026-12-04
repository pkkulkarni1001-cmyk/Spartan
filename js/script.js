
(() => {
  const CONFIG = {
    WHATSAPP_NUMBER: "919089550018",
    DEFAULT_MESSAGE: "Hello Spartan Fitness! I'm interested in learning more about your training programs and membership options."
  };
  const whatsappUrl = (message = CONFIG.DEFAULT_MESSAGE) =>
    `https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  document.querySelectorAll("[data-whatsapp]").forEach(link => {
    link.href = whatsappUrl();
    link.target = "_blank";
    link.rel = "noopener";
  });
  document.querySelectorAll("[data-whatsapp-message]").forEach(link => {
    link.href = whatsappUrl(link.dataset.whatsappMessage);
    link.target = "_blank";
    link.rel = "noopener";
  });

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    });
    nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    }));
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
      }
    });
  }

  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());
  const backTop = document.querySelector(".back-top");
  if (backTop) {
    window.addEventListener("scroll", () => backTop.classList.toggle("visible", window.scrollY > 500), {passive:true});
    backTop.addEventListener("click", () => window.scrollTo({top:0, behavior:"smooth"}));
  }

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, {threshold:0.12});
    revealItems.forEach(el => observer.observe(el));
  } else revealItems.forEach(el => el.classList.add("is-visible"));

  document.querySelectorAll(".whatsapp-form").forEach(form => {
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const lines = ["Hello Spartan Fitness! I'd like to make an enquiry."];
      for (const [key, value] of data.entries()) {
        if (String(value).trim()) lines.push(`${key.replace(/_/g," ")}: ${value}`);
      }
      lines.push("", "I understand this is an enquiry and not a confirmed booking.");
      window.open(whatsappUrl(lines.join("\n")), "_blank", "noopener");
      const status = form.querySelector('[role="status"]');
      if (status) status.textContent = "WhatsApp has opened in a new tab. Review your message and press Send to contact the gym.";
    });
  });

  // Gallery category filters and accessible lightbox.
  const galleryItems = [...document.querySelectorAll(".gallery-item")];
  const filters = document.querySelectorAll(".filter-btn");
  filters.forEach(btn => btn.addEventListener("click", () => {
    filters.forEach(f => f.classList.remove("active"));
    btn.classList.add("active");
    galleryItems.forEach(item => item.hidden = !(btn.dataset.filter === "all" || item.dataset.category === btn.dataset.filter));
  }));
  const lightbox = document.querySelector(".lightbox");
  if (lightbox && galleryItems.length) {
    const image = lightbox.querySelector("img");
    let current = 0;
    const visibleItems = () => galleryItems.filter(item => !item.hidden);
    const show = index => {
      const items = visibleItems();
      current = (index + items.length) % items.length;
      image.src = items[current].dataset.full;
      image.alt = items[current].querySelector("img").alt;
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    };
    const close = () => {
      lightbox.classList.remove("open");
      lightbox.setAttribute("aria-hidden", "true");
      image.src = "";
      document.body.style.overflow = "";
    };
    galleryItems.forEach(item => item.addEventListener("click", () => show(visibleItems().indexOf(item))));
    lightbox.querySelector(".lightbox-close").addEventListener("click", close);
    lightbox.querySelector(".lightbox-prev").addEventListener("click", () => show(current - 1));
    lightbox.querySelector(".lightbox-next").addEventListener("click", () => show(current + 1));
    lightbox.addEventListener("click", e => { if (e.target === lightbox) close(); });
    document.addEventListener("keydown", e => {
      if (!lightbox.classList.contains("open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(current - 1);
      if (e.key === "ArrowRight") show(current + 1);
    });
  }
})();
