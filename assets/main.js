(() => {
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");

  if (menuToggle && mobileNav) {
    const closeMenu = () => {
      mobileNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Buka menu navigasi");
    };

    menuToggle.addEventListener("click", () => {
      const isOpen = mobileNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"
      );
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && mobileNav.classList.contains("is-open")) {
        closeMenu();
        menuToggle.focus();
      }
    });
  }

  const filterButtons = Array.from(document.querySelectorAll("[data-filter]"));
  const productCards = Array.from(document.querySelectorAll("[data-category]"));
  const productGroups = Array.from(document.querySelectorAll("[data-product-group]"));
  const filterStatus = document.getElementById("filter-status");

  if (filterButtons.length > 0 && productCards.length > 0) {
    const applyFilter = (filterKey) => {
      let visibleCount = 0;

      productCards.forEach((card) => {
        const categories = (card.getAttribute("data-category") || "").split(/\s+/);
        const status = card.getAttribute("data-status") || "";
        const matches =
          filterKey === "all" ||
          categories.includes(filterKey) ||
          status === filterKey;
        card.hidden = !matches;
        if (matches) visibleCount += 1;
      });

      productGroups.forEach((group) => {
        const hasVisible = Boolean(group.querySelector("[data-category]:not([hidden])"));
        group.hidden = !hasVisible;
      });

      filterButtons.forEach((btn) => {
        const active = btn.getAttribute("data-filter") === filterKey;
        btn.setAttribute("aria-pressed", String(active));
      });

      if (filterStatus) {
        filterStatus.textContent = `Menampilkan ${visibleCount} produk.`;
      }
    };

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        applyFilter(btn.getAttribute("data-filter") || "all");
      });
    });

    document.querySelectorAll("[data-jump-product]").forEach((anchor) => {
      anchor.addEventListener("click", () => {
        applyFilter("all");
      });
    });
  }

  const copyBtn = document.getElementById("copy-email-btn");
  const copyFeedback = document.getElementById("copy-feedback");

  if (copyBtn && copyFeedback) {
    const email = copyBtn.getAttribute("data-email") || "homenet.media.solusi@gmail.com";
    let timerId = null;

    copyBtn.addEventListener("click", async () => {
      if (timerId) window.clearTimeout(timerId);

      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
        } else {
          const input = document.createElement("textarea");
          input.value = email;
          input.setAttribute("readonly", "");
          input.style.position = "fixed";
          input.style.opacity = "0";
          document.body.appendChild(input);
          input.select();
          document.execCommand("copy");
          document.body.removeChild(input);
        }
        copyFeedback.textContent = `Alamat ${email} disalin ke papan klip.`;
      } catch {
        copyFeedback.textContent = `Salin manual alamat email: ${email}`;
      }

      timerId = window.setTimeout(() => {
        copyFeedback.textContent = "";
      }, 4500);
    });
  }
})();
