(() => {
  const header = document.querySelector(".site-header");
  const toast = document.getElementById("nav-toast");
  const upcomingLinks = document.querySelectorAll("[data-upcoming]");
  let toastTimer = null;

  const updateHeaderState = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };

  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    requestAnimationFrame(() => toast.classList.add("is-visible"));

    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
      window.setTimeout(() => {
        if (!toast.classList.contains("is-visible")) {
          toast.hidden = true;
        }
      }, 220);
    }, 3000);
  };

  window.addEventListener("scroll", updateHeaderState, { passive: true });
  updateHeaderState();

  upcomingLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const label = link.getAttribute("data-upcoming") || "This section";
      showToast(`${label} section is coming soon. Scroll below to get in touch.`);
    });
  });
})();
