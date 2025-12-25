// Handle mobile navigation toggle
document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
  }

  initAssessment();
  initAnonymousSupport();
});

/**
 * Assessment logic calculates stress score and renders message.
 * Score ranges: 0-4 Low, 5-8 Moderate, 9+ High.
 */
function initAssessment() {
  const form = document.getElementById("assessmentForm");
  const resultBanner = document.getElementById("assessmentResult");
  if (!form || !resultBanner) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    let score = 0;
    for (const [, value] of formData.entries()) {
      score += Number(value);
    }

    let message = "You are doing well. Keep nurturing healthy routines.";
    let levelClass = "result-low";

    if (score >= 9) {
      message = "High stress detected. Please reach out to campus counselors, friends, or helplines today.";
      levelClass = "result-high";
    } else if (score >= 5) {
      message = "Moderate stress. Reflect on stressors and apply the resource tips.";
      levelClass = "result-moderate";
    }

    resultBanner.textContent = `Stress Level: ${levelClass.split("-")[1].toUpperCase()} - ${message}`;
    resultBanner.className = `result-banner show ${levelClass}`;
  });
}

/**
 * Anonymous support form stores note locally for demo.
 */
function initAnonymousSupport() {
  const form = document.getElementById("supportForm");
  const textarea = document.getElementById("anonymousMessage");
  const success = document.getElementById("supportSuccess");
  if (!form || !textarea || !success) return;

  const storageKey = "mindease-anon-note";
  textarea.value = localStorage.getItem(storageKey) || "";

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    localStorage.setItem(storageKey, textarea.value.trim());
    success.classList.add("show");
  });
}
