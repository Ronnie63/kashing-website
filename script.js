const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuToggle.textContent = isOpen ? "×" : "☰";
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    menuToggle.textContent = "☰";
  });
});

// Interactive sample alert. This only changes the demonstration on this page.
const alertButton = document.getElementById("alertButton");
const demoTitle = document.getElementById("demoTitle");
const demoText = document.getElementById("demoText");
const demoFeedback = document.getElementById("demoFeedback");

let alertSent = false;
alertButton.addEventListener("click", () => {
  alertSent = !alertSent;

  if (alertSent) {
    demoTitle.textContent = "I’m running low on funds";
    demoText.textContent = "James shared an early alert with you. You can now check in and plan the next step.";
    demoFeedback.textContent = "Demo alert shown. No SMS or real notification was sent.";
    alertButton.textContent = "Reset demo alert";
  } else {
    demoTitle.textContent = "I’m doing okay";
    demoText.textContent = "No update needed right now.";
    demoFeedback.textContent = "Demo reset. Tap the button to preview an early alert.";
    alertButton.textContent = "Send a “running low” demo alert";
  }
});

// Demonstration waitlist form: saves locally in this browser only.
const waitlistForm = document.getElementById("waitlistForm");
const formMessage = document.getElementById("formMessage");

waitlistForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!waitlistForm.reportValidity()) return;

  const entry = {
    name: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim(),
    submittedAt: new Date().toISOString()
  };

  const savedEntries = JSON.parse(localStorage.getItem("kashingWaitlistDemo") || "[]");
  savedEntries.push(entry);
  localStorage.setItem("kashingWaitlistDemo", JSON.stringify(savedEntries));

  formMessage.textContent = "Thanks, " + entry.name + "! Your sample entry was saved in this browser only. This demo does not send it to Kashing.";
  waitlistForm.reset();
});

document.getElementById("year").textContent = new Date().getFullYear();
