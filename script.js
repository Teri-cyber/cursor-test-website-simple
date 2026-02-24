document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  const backToTopBtn = document.getElementById("backToTopBtn");
  const learnMoreBtn = document.getElementById("learnMoreBtn");
  const fakeSubmitBtn = document.getElementById("fakeSubmitBtn");

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const smoothScrollTo = (selector) => {
    const target = document.querySelector(selector);
    if (!target) return;
    const top = target.getBoundingClientRect().top + window.scrollY - 64;
    window.scrollTo({ top, behavior: "smooth" });
  };

  if (learnMoreBtn) {
    learnMoreBtn.addEventListener("click", () => smoothScrollTo("#features"));
  }

  const navLinks = document.querySelectorAll(".nav a[href^='#']");
  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const href = link.getAttribute("href");
      if (href) smoothScrollTo(href);
    });
  });

  window.addEventListener("scroll", () => {
    if (!backToTopBtn) return;
    if (window.scrollY > 260) {
      backToTopBtn.classList.add("visible");
    } else {
      backToTopBtn.classList.remove("visible");
    }
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  if (fakeSubmitBtn) {
    fakeSubmitBtn.addEventListener("click", (e) => {
      e.preventDefault();
      alert("这是一个演示表单，这个按钮不会真正发送数据。\n\n你可以在 script.js 中接入真实后端或第三方表单服务。");
    });
  }
});

