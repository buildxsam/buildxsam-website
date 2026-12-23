// Edit these values. Leave a value as "" until you have the real one.
const CONFIG = {
  dashboard: "https://buildxsam-nse-stocks.streamlit.app/",     // Streamlit app URL, e.g. https://your-app.streamlit.app
  github: "https://github.com/buildxsam",        // GitHub profile URL
  alertBot: "https://github.com/buildxsam/nse-telegram-bot",      // Alert bot repository URL
  morningBrief: "",  // MorningBriefAI repository URL
  email: "",         // Contact email address
  formEndpoint: ""   // Form service URL, e.g. from Formspree
};

document.documentElement.classList.add("js");

const menu = document.querySelector(".menu");
const nav = document.getElementById("nav");
function setMenu(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
}
menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) {
    setMenu(false);
    menu.focus();
  }
});

document.querySelectorAll("[data-link]").forEach((link) => {
  const key = link.dataset.link;
  const value = CONFIG[key];
  if (!value) {
    link.setAttribute("aria-disabled", "true");
    if (link.classList.contains("btn")) link.textContent += " (link coming soon)";
    else link.title = "Link coming soon";
  } else if (key === "email") {
    link.href = "mailto:" + value;
    link.textContent = value;
  } else {
    link.href = value;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
});

document.getElementById("year").textContent = new Date().getFullYear();

const form = document.getElementById("form");
if (form && CONFIG.formEndpoint) {
  form.action = CONFIG.formEndpoint;
  form.querySelector("button").disabled = false;
  document.getElementById("note").textContent = "Your message is sent through a third-party form service.";
}
