(function () {
  const navToggle = document.getElementById("nav-toggle");
  const siteNav = document.getElementById("site-nav");
  const darkModeBtn = document.getElementById("dark-mode-btn");
  const greetingEl = document.getElementById("greeting");
  const datetimeEl = document.getElementById("datetime");
  const form = document.getElementById("contact-form");
  const formMessage = document.getElementById("form-message");

  function setActiveNav() {
    const path = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".site-nav a").forEach(function (link) {
      const href = link.getAttribute("href");
      if (href === path || (path === "" && href === "index.html")) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
      }
    });
  }

  function updateDateTime() {
    if (!datetimeEl) return;
    const now = new Date();
    datetimeEl.textContent = now.toLocaleString(undefined, {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  }

  function setGreeting() {
    if (!greetingEl) return;
    const hour = new Date().getHours();
    let greeting = "Hello";
    if (hour < 12) greeting = "Good morning";
    else if (hour < 18) greeting = "Good afternoon";
    else greeting = "Good evening";
    greetingEl.textContent = greeting + ", welcome to the Brainrot Hub.";
  }

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      const open = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  if (darkModeBtn) {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") {
      document.body.classList.add("dark-mode");
      darkModeBtn.textContent = "Light Mode";
    }

    darkModeBtn.addEventListener("click", function () {
      document.body.classList.toggle("dark-mode");
      const isDark = document.body.classList.contains("dark-mode");
      darkModeBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
      localStorage.setItem("theme", isDark ? "dark" : "light");
    });
  }

  if (form && formMessage) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

      formMessage.className = "";
      formMessage.textContent = "";

      if (!name || !email || !message) {
        formMessage.textContent = "All fields are required.";
        formMessage.classList.add("error");
        return;
      }

      if (!email.includes("@") || email.indexOf(".") < email.indexOf("@") + 2) {
        formMessage.textContent = "Please enter a valid e-mail address.";
        formMessage.classList.add("error");
        return;
      }

      formMessage.textContent = "Form submitted successfully. Thanks, " + name + "!";
      formMessage.classList.add("success");
      form.reset();
    });
  }

  setActiveNav();
  setGreeting();
  updateDateTime();
  if (datetimeEl) {
    setInterval(updateDateTime, 30000);
  }
})();
