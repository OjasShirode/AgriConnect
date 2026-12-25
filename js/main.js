/* ==========================================================================
   AgriConnect – Interactive UI & Navigation Script (Step 1 Frontend Only)
   ========================================================================== */

(() => {
  "use strict";

  /* ------------------------------------------------------------------------
     1. Service Details Data (for Explore Modal)
     ------------------------------------------------------------------------ */
  const SERVICES_DATA = {
    marketplace: {
      title: "Crop Marketplace",
      tag: "Direct Trade",
      icon: "bi-basket3-fill",
      summary:
        "Connect directly with verified local and regional buyers to sell fresh harvests at fair, transparent prices while keeping more value in rural communities.",
      features: [
        "Digital harvest listings with quantity, grade, and location",
        "Direct buyer inquiries without layered middlemen commissions",
        "Clear price visibility across nearby market demand",
        "Organized order requests for smoother pickup scheduling",
      ],
      audience: "Farmers, Farmer Producer Organizations (FPOs), wholesalers, and retail buyers.",
    },
    labour: {
      title: "Agricultural Labour",
      tag: "Workforce",
      icon: "bi-people-fill",
      summary:
        "Bridge peak-season labour shortages by matching farm owners with skilled agricultural workers in surrounding villages quickly and reliably.",
      features: [
        "Post seasonal work requirements by crop task and duration",
        "Discover nearby skilled teams for sowing, weeding, and harvest",
        "Transparent daily wage expectations and shift details",
        "Steady employment visibility for rural labour households",
      ],
      audience: "Small & large farmers, farm managers, and skilled rural agricultural workers.",
    },
    equipment: {
      title: "Equipment Rental",
      tag: "Machinery",
      icon: "bi-gear-wide-connected",
      summary:
        "Unlock modern mechanization without heavy capital investment by renting tractors, harvesters, drills, and sprayers right when your field needs them.",
      features: [
        "Browse nearby tractors, tillers, harvesters, and drones",
        "Flexible hourly, daily, or per-acre rental options",
        "Earn extra income by listing idle farm machinery",
        "Clear booking availability to avoid seasonal delays",
      ],
      audience: "Marginal & medium farmers, custom hiring centers, and equipment owners.",
    },
    waste: {
      title: "Waste Exchange",
      tag: "Sustainability",
      icon: "bi-recycle",
      summary:
        "Promote clean, circular farming by converting straw, husks, stalks, and organic farm residue into valuable feedstock instead of burning it.",
      features: [
        "List surplus crop residue and organic agricultural by-products",
        "Connect with biomass plants, compost makers, and dairy units",
        "Create additional revenue streams after every harvest",
        "Support cleaner air and healthier village soil ecosystems",
      ],
      audience: "Growers, livestock keepers, biogas/biomass units, and composting enterprises.",
    },
    schemes: {
      title: "Government Schemes",
      tag: "Public Support",
      icon: "bi-bank2",
      summary:
        "Make public agricultural programs easy to understand and act upon by organizing subsidies, insurance options, and rural grants in plain language.",
      features: [
        "Curated directory of central and state agricultural schemes",
        "Simple eligibility breakdowns before applying",
        "Document checklists to reduce rejected applications",
        "Updates on irrigation, solar, and crop insurance support",
      ],
      audience: "All farmers, rural entrepreneurs, youth agri-startups, and village leaders.",
    },
    experts: {
      title: "Agricultural Experts",
      tag: "Advisory",
      icon: "bi-mortarboard-fill",
      summary:
        "Put dependable agronomy guidance within easy reach so farmers can solve pest outbreaks, soil deficiencies, and crop-planning questions with confidence.",
      features: [
        "Structured guidance on soil health and balanced nutrition",
        "Early identification tips for common pests and crop diseases",
        "Seasonal crop-rotation and water-conservation planning",
        "Connect with certified agronomists and rural extension advisors",
      ],
      audience: "Farmers seeking better yields, FPOs, and agricultural advisory specialists.",
    },
  };

  /* ------------------------------------------------------------------------
     2. Role Experience Preview Data
     ------------------------------------------------------------------------ */
  const ROLE_PREVIEWS = {
    farmer: {
      title: "Empowering Every Farming Household",
      desc: "Manage crop selling, seasonal hiring, machinery rentals, residue trade, and expert support from one dependable workspace.",
      benefits: [
        "Sell harvests directly to verified buyers",
        "Book local workers & tractors on time",
        "Convert crop residue into extra income",
        "Check eligible subsidies & expert tips",
      ],
    },
    buyer: {
      title: "Direct, Traceable Harvest Sourcing",
      desc: "Discover quality regional produce straight from growers and farmer groups with transparent pricing and dependable availability.",
      benefits: [
        "Browse fresh harvest listings by location",
        "Connect directly with growers & FPOs",
        "Compare quantity, grade, and pickup window",
        "Build recurring seasonal supply partnerships",
      ],
    },
    labour: {
      title: "Consistent Rural Work Opportunities",
      desc: "Find nearby agricultural tasks matched to your skills and availability, with clear wage terms and respectful working arrangements.",
      benefits: [
        "Discover local sowing & harvest work",
        "View clear task durations and expectations",
        "Reduce off-season downtime between farms",
        "Build trusted work ties within nearby villages",
      ],
    },
    owner: {
      title: "Higher Utilization for Farm Machinery",
      desc: "Turn idle tractors, harvesters, and implements into steady seasonal revenue by serving nearby farmers who need reliable equipment.",
      benefits: [
        "List machinery with clear rental terms",
        "Fill idle hours across neighboring fields",
        "Coordinate schedules cleanly around harvests",
        "Strengthen community access to modern tools",
      ],
    },
    expert: {
      title: "Real-World Impact at Rural Scale",
      desc: "Share practical agronomy, soil science, and sustainable farming guidance directly with growers who benefit from timely action.",
      benefits: [
        "Reach farmers needing seasonal crop advice",
        "Share soil health & pest-prevention practices",
        "Support climate-resilient village agriculture",
        "Collaborate across local farming networks",
      ],
    },
  };

  /* ------------------------------------------------------------------------
     3. Navbar Scroll State & Scrollspy Active Links
     ------------------------------------------------------------------------ */
  const navbar = document.getElementById("mainNavbar");
  const navLinks = Array.from(document.querySelectorAll(".ac-nav-link"));
  const navCollapseEl = document.getElementById("navbarContent");
  const backToTopBtn = document.getElementById("backToTop");

  const sections = navLinks
    .map((link) => {
      const targetId = link.getAttribute("href");
      return targetId && targetId.startsWith("#") ? document.querySelector(targetId) : null;
    })
    .filter(Boolean);

  function updateScrollState() {
    const scrollY = window.scrollY;

    if (navbar) {
      navbar.classList.toggle("scrolled", scrollY > 24);
    }
    if (backToTopBtn) {
      backToTopBtn.classList.toggle("visible", scrollY > 420);
    }

    // Scrollspy calculation
    const offset = (navbar ? navbar.offsetHeight : 78) + 60;
    let activeId = sections.length ? sections[0].id : "";

    for (const sec of sections) {
      if (scrollY + offset >= sec.offsetTop) {
        activeId = sec.id;
      }
    }

    navLinks.forEach((link) => {
      const isMatch = link.getAttribute("href") === `#${activeId}`;
      link.classList.toggle("active", isMatch);
    });
  }

  window.addEventListener("scroll", updateScrollState, { passive: true });
  updateScrollState();

  // Auto-collapse mobile menu when a link is clicked
  if (navCollapseEl) {
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        if (window.getComputedStyle(navCollapseEl).display !== "none" && navCollapseEl.classList.contains("show")) {
          const bsCollapse = bootstrap.Collapse.getInstance(navCollapseEl) || new bootstrap.Collapse(navCollapseEl);
          bsCollapse.hide();
        }
      });
    });
  }

  // Back to top click
  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ------------------------------------------------------------------------
     4. Dynamic Service Detail Modal
     ------------------------------------------------------------------------ */
  const serviceModalEl = document.getElementById("serviceDetailModal");
  const serviceModal = serviceModalEl ? new bootstrap.Modal(serviceModalEl) : null;

  const serviceModalTitle = document.getElementById("serviceDetailTitle");
  const serviceModalTag = document.getElementById("serviceModalTag");
  const serviceModalIcon = document.getElementById("serviceModalIcon");
  const serviceModalSummary = document.getElementById("serviceModalSummary");
  const serviceModalFeatures = document.getElementById("serviceModalFeatures");
  const serviceModalAudience = document.getElementById("serviceModalAudience");

  document.querySelectorAll(".service-explore-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.service;
      const data = SERVICES_DATA[key];
      if (!data || !serviceModal) return;

      serviceModalTitle.textContent = data.title;
      serviceModalTag.textContent = data.tag;
      serviceModalIcon.className = `bi ${data.icon}`;
      serviceModalSummary.textContent = data.summary;
      serviceModalAudience.textContent = data.audience;

      serviceModalFeatures.innerHTML = data.features
        .map(
          (feat) => `
            <div class="col-md-6">
              <div class="d-flex align-items-start gap-2 p-2 rounded-3 h-100" style="background: var(--ac-bg); border: 1px solid var(--ac-border);">
                <i class="bi bi-check-circle-fill text-emerald mt-1 flex-shrink-0"></i>
                <span class="small">${feat}</span>
              </div>
            </div>
          `
        )
        .join("");

      serviceModal.show();
    });
  });

  /* ------------------------------------------------------------------------
     4b. Smooth Modal Switching (avoids Bootstrap backdrop flicker)
     ------------------------------------------------------------------------ */
  document.querySelectorAll("[data-switch-modal]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const targetSelector = trigger.getAttribute("data-switch-modal");
      const currentModalEl = trigger.closest(".modal");
      const targetModalEl = targetSelector ? document.querySelector(targetSelector) : null;
      if (!targetModalEl) return;

      if (currentModalEl) {
        const currentModal = bootstrap.Modal.getInstance(currentModalEl);
        if (currentModal) {
          currentModalEl.addEventListener(
            "hidden.bs.modal",
            () => {
              bootstrap.Modal.getOrCreateInstance(targetModalEl).show();
            },
            { once: true }
          );
          currentModal.hide();
          return;
        }
      }
      bootstrap.Modal.getOrCreateInstance(targetModalEl).show();
    });
  });

  /* ------------------------------------------------------------------------
     5. Interactive Role Preview Switcher
     ------------------------------------------------------------------------ */
  const roleBtns = document.querySelectorAll(".ac-role-btn");
  const rolePanel = document.getElementById("rolePreviewPanel");
  const roleTitle = document.getElementById("rolePreviewTitle");
  const roleDesc = document.getElementById("rolePreviewDesc");
  const roleBenefits = document.getElementById("rolePreviewBenefits");

  function renderRole(roleKey) {
    const info = ROLE_PREVIEWS[roleKey];
    if (!info || !roleTitle || !roleDesc || !roleBenefits) return;

    roleTitle.textContent = info.title;
    roleDesc.textContent = info.desc;
    roleBenefits.innerHTML = info.benefits
      .map(
        (benefit) => `
          <div class="col-sm-6">
            <div class="ac-role-benefit">
              <i class="bi bi-check2-circle"></i>
              <span>${benefit}</span>
            </div>
          </div>
        `
      )
      .join("");
  }

  roleBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      roleBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      if (rolePanel) {
        rolePanel.style.opacity = "0.4";
        setTimeout(() => {
          renderRole(btn.dataset.role);
          rolePanel.style.opacity = "1";
        }, 120);
      } else {
        renderRole(btn.dataset.role);
      }
    });
  });

  // Initialize default role preview
  renderRole("farmer");

  /* ------------------------------------------------------------------------
     6. Scroll Reveal & Animated Counters (IntersectionObserver)
     ------------------------------------------------------------------------ */
  const revealItems = document.querySelectorAll(".reveal");
  const counterItems = document.querySelectorAll(".ac-stat-num[data-count]");

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function animateCounter(el) {
    const target = Number(el.dataset.count) || 0;
    const suffix = el.dataset.suffix || "";

    if (prefersReducedMotion || target === 0) {
      el.textContent = `${target}${suffix}`;
      return;
    }

    const duration = 1100;
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = `${Math.round(eased * target)}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = `${target}${suffix}`;
      }
    }

    requestAnimationFrame(step);
  }

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -30px 0px" }
    );

    revealItems.forEach((el) => revealObserver.observe(el));

    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    counterItems.forEach((el) => counterObserver.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("is-visible"));
    counterItems.forEach((el) => animateCounter(el));
  }

  /* ------------------------------------------------------------------------
     7. Forms Validation (Contact, Login, Sign Up – Frontend Preview)
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById("contactForm");
  const contactSuccess = document.getElementById("contactSuccessAlert");

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!contactForm.checkValidity()) {
        contactForm.classList.add("was-validated");
        if (contactSuccess) contactSuccess.classList.add("d-none");
        return;
      }

      contactForm.classList.remove("was-validated");
      contactForm.reset();
      if (contactSuccess) {
        contactSuccess.classList.remove("d-none");
        contactSuccess.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  }

  /* ------------------------------------------------------------------------
     8. Navbar Auth State Shortcut & Footer Copyright Year
     ------------------------------------------------------------------------ */
  const navActions = document.getElementById("navbarAuthActions");
  if (navActions && window.AgriAuth) {
    window.AgriAuth.getCurrentUserProfile().then((profile) => {
      if (!profile) return;
      const tr = (k, fb) => (window.AgriI18n ? window.AgriI18n.t(k, fb) : fb);
      const renderNavAuth = () => {
        navActions.innerHTML = `
          <a href="dashboard.html" class="btn-ac-primary btn-ac-sm">
            <i class="bi bi-grid-1x2-fill"></i> <span data-i18n="nav_dashboard">${tr("nav_dashboard", "Dashboard")}</span>
          </a>
          <button type="button" id="navbarLogoutBtn" class="btn-ac-secondary btn-ac-sm">
            <i class="bi bi-box-arrow-right"></i> <span data-i18n="nav_logout">${tr("nav_logout", "Logout")}</span>
          </button>
        `;
        const logoutBtn = document.getElementById("navbarLogoutBtn");
        if (logoutBtn) {
          logoutBtn.addEventListener("click", async () => {
            logoutBtn.disabled = true;
            logoutBtn.innerHTML = `<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>`;
            await window.AgriAuth.logout();
            window.location.href = "login.html";
          });
        }
      };
      renderNavAuth();
      if (window.AgriI18n) window.AgriI18n.onChange(renderNavAuth);
    });
  }

  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();
