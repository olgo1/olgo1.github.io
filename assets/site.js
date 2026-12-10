document.addEventListener("DOMContentLoaded", () => {
  const button = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");

  if (button && nav) {
    button.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      button.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const ogeToggle = document.querySelector("[data-oge-toggle]");
  const ogeSection = document.querySelector("#oge");

  if (ogeToggle && ogeSection) {
    const syncOge = () => {
      const isOpen = window.location.hash === "#oge";
      ogeSection.hidden = !isOpen;
      ogeToggle.setAttribute("aria-expanded", String(isOpen));
    };

    syncOge();

    ogeToggle.addEventListener("click", (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();

      const url = new URL(window.location.href);
      url.hash = ogeSection.hidden ? "oge" : "";
      window.history.pushState(null, "", url);
      syncOge();
    });

    window.addEventListener("hashchange", syncOge);
    window.addEventListener("popstate", syncOge);
  }

  const formToggle = document.querySelector("[data-course-form-toggle]");
  const formSection = document.querySelector("#course-interest-form");

  if (formToggle && formSection) {
    const syncForm = () => {
      const isOpen = window.location.hash === `#${formSection.id}`;
      formSection.hidden = !isOpen;
      formToggle.setAttribute("aria-expanded", String(isOpen));
      if (isOpen) formSection.scrollIntoView({ block: "start" });
    };

    syncForm();

    formToggle.addEventListener("click", (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();

      const url = new URL(window.location.href);
      url.hash = formSection.hidden ? formSection.id : "";
      window.history.pushState(null, "", url);
      syncForm();
    });

    window.addEventListener("hashchange", syncForm);
    window.addEventListener("popstate", syncForm);
  }
});
