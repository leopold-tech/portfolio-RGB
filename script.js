document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const scaleToggle = document.getElementById("scaleToggle");
  const themeToggle = document.getElementById("themeToggle");

  const filterButtons = document.querySelectorAll(".filter-btn");
  const searchInput = document.getElementById("projectSearch");
  const printCards = document.querySelectorAll(".print-card");
  const emptyFilterMsg = document.getElementById("emptyFilterMsg");

  const caseModal = document.getElementById("caseModal");
  const closeModalBtn = document.getElementById("closeModalBtn");

  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const emailAddress = document.getElementById("emailAddress");
  const copyStatus = document.getElementById("copyStatus");

  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  let activeCategory = "all";

  // 1. Persisted Text Scale & Paper Stock Preferences
  if (localStorage.getItem("portfolio_large_type") === "true") {
    root.classList.add("large-type");
    scaleToggle.setAttribute("aria-pressed", "true");
    scaleToggle.textContent = "Text Size: Large";
  }

  if (localStorage.getItem("portfolio_darkroom") === "true") {
    root.classList.add("darkroom-mode");
    themeToggle.setAttribute("aria-pressed", "true");
    themeToggle.textContent = "Paper: Darkroom";
  }

  scaleToggle.addEventListener("click", () => {
    const isLarge = root.classList.toggle("large-type");
    scaleToggle.setAttribute("aria-pressed", String(isLarge));
    scaleToggle.textContent = isLarge
      ? "Text Size: Large"
      : "Text Size: Default";
    localStorage.setItem("portfolio_large_type", String(isLarge));
  });

  themeToggle.addEventListener("click", () => {
    const isDark = root.classList.toggle("darkroom-mode");
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.textContent = isDark
      ? "Paper: Darkroom"
      : "Paper: Yellow Stock";
    localStorage.setItem("portfolio_darkroom", String(isDark));
  });

  // 2. Combined Category Filter + Live Keyword Search
  function applyProjectFilters() {
    const query = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;

    printCards.forEach((card) => {
      const categoryMatch =
        activeCategory === "all" || card.dataset.category === activeCategory;
      const textContent = (
        card.dataset.title +
        " " +
        card.dataset.stack +
        " " +
        card.dataset.summary
      ).toLowerCase();
      const searchMatch = !query || textContent.includes(query);

      const shouldShow = categoryMatch && searchMatch;
      card.classList.toggle("is-hidden", !shouldShow);
      if (shouldShow) visibleCount += 1;
    });

    emptyFilterMsg.hidden = visibleCount > 0;
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.filter;
      filterButtons.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      applyProjectFilters();
    });
  });

  searchInput.addEventListener("input", applyProjectFilters);

  // 3. Card Squaring + Full Case Study Modal
  function openCaseStudy(card) {
    const imgEl = card.querySelector("img");
    document.getElementById("modalMeta").textContent =
      `${card.dataset.category.toUpperCase()} / ${card.dataset.year}`;
    document.getElementById("modalTitle").textContent = card.dataset.title;
    document.getElementById("modalSummary").textContent = card.dataset.summary;
    document.getElementById("modalRole").textContent = card.dataset.role;
    document.getElementById("modalStack").textContent = card.dataset.stack;
    document.getElementById("modalChallenge").textContent =
      card.dataset.challenge;
    document.getElementById("modalOutcome").textContent = card.dataset.outcome;

    const modalImg = document.getElementById("modalImg");
    modalImg.src = imgEl.src;
    modalImg.alt = imgEl.alt;

    document.getElementById("modalLiveLink").href = card.dataset.live || "#";
    document.getElementById("modalRepoLink").href = card.dataset.repo || "#";

    if (typeof caseModal.showModal === "function") {
      caseModal.showModal();
    }
  }

  printCards.forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest(".open-modal-btn")) {
        openCaseStudy(card);
        return;
      }

      const wasSquared = card.classList.contains("is-squared");
      printCards.forEach((c) => c.classList.remove("is-squared"));
      if (!wasSquared) {
        card.classList.add("is-squared");
      }
    });

    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openCaseStudy(card);
      }
    });
  });

  closeModalBtn.addEventListener("click", () => caseModal.close());
  caseModal.addEventListener("click", (e) => {
    if (e.target === caseModal) caseModal.close();
  });

  // 4. One-Click Email Copy
  copyEmailBtn.addEventListener("click", async () => {
    const email = emailAddress.textContent.trim();
    try {
      await navigator.clipboard.writeText(email);
      copyStatus.textContent = "Copied to clipboard.";
    } catch {
      copyStatus.textContent = `Copy manually: ${email}`;
    }
    setTimeout(() => {
      copyStatus.textContent = "";
    }, 3000);
  });

  // 5. Contact Form Validation
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("senderName").value.trim();
    const email = document.getElementById("senderEmail").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !email.includes("@") || !message) {
      formStatus.textContent =
        "Please complete your name, a valid email, and project details.";
      return;
    }

    formStatus.textContent = `Thanks, ${name}. Connect a backend endpoint (e.g., FormSubmit) to receive live submissions.`;
    contactForm.reset();
  });
});
