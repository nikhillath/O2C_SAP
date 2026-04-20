// ===========================================================================
// Nav scroll state
// ===========================================================================
const nav = document.getElementById("nav");
const handleScroll = () => {
  if (window.scrollY > 8) {
    nav.classList.add("is-scrolled");
  } else {
    nav.classList.remove("is-scrolled");
  }
};
window.addEventListener("scroll", handleScroll, { passive: true });
handleScroll();

// ===========================================================================
// Mobile menu toggle
// ===========================================================================
const navToggle = document.getElementById("navToggle");
const navLinks = document.querySelector(".nav__links");
navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
});
navLinks.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// ===========================================================================
// Animated counters (hero stats)
// ===========================================================================
const animateCount = (el) => {
  const target = parseInt(el.dataset.count, 10);
  const duration = 1400;
  const start = performance.now();
  const tick = (now) => {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = Math.round(target * eased).toString();
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};

const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        statsObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.6 }
);
document.querySelectorAll(".stat__num").forEach((el) => statsObserver.observe(el));

// ===========================================================================
// Scroll reveal
// ===========================================================================
const revealSelectors = [
  ".section__head",
  ".problem-card",
  ".arch-node",
  ".flow",
  ".tech-card",
  ".feature",
  ".future-card",
  ".conclusion > *",
];
document.querySelectorAll(revealSelectors.join(",")).forEach((el, i) => {
  el.classList.add("reveal");
  el.style.transitionDelay = `${(i % 6) * 60}ms`;
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// ===========================================================================
// Process flow tabs
// ===========================================================================
const stages = [
  {
    step: "Stage 01",
    title: "Pre-Sales Activities",
    codes: ["VA11", "VA21"],
    body: "The cycle begins with customer inquiries and quotations. SAP allows the business to track customer interest and provide legally binding price quotes. Advanced features like 'Availability Check' (ATP) ensure the sales team only promises what can be delivered.",
    highlights: [
      "Track customer interest and inquiries (VA11)",
      "Issue legally binding price quotations (VA21)",
      "Availability Check (ATP) for realistic promises",
    ],
  },
  {
    step: "Stage 02",
    title: "Sales Order Processing",
    codes: ["VA01"],
    body: "A Sales Order is the heart of the O2C process. It captures customer requirements, material details, pricing (Condition Records), and delivery schedules. Integration with Credit Management automatically blocks orders if a customer exceeds their credit limit.",
    highlights: [
      "Capture requirements, materials, pricing and schedules",
      "Apply Condition Records for complex pricing",
      "Auto-block orders exceeding customer credit limits",
    ],
  },
  {
    step: "Stage 03",
    title: "Shipping and Delivery",
    codes: ["VL01N"],
    body: "This phase includes 'Picking' from the warehouse, 'Packing' for transport, and finally the 'Post Goods Issue' (PGI). PGI is a critical step as it reduces the inventory in the system and updates the cost of goods sold in Finance.",
    highlights: [
      "Warehouse Picking for ordered materials",
      "Packing goods for transport",
      "Post Goods Issue updates inventory and COGS",
    ],
  },
  {
    step: "Stage 04",
    title: "Billing / Invoicing",
    codes: ["VF01"],
    body: "Once the goods are delivered, the billing document is created. This process automatically calculates taxes, applies discounts, and generates a formal invoice. Simultaneously, it creates accounting entries in the FI module (Debit Customer, Credit Revenue).",
    highlights: [
      "Auto-calculate taxes and apply discounts",
      "Generate formal invoice document",
      "Post FI entries: Debit Customer, Credit Revenue",
    ],
  },
  {
    step: "Stage 05",
    title: "Payment Receipt",
    codes: ["F-28"],
    body: "The final step involves the reconciliation of customer payments. When payment is received, accounts receivable are cleared, completing the financial loop of the cycle.",
    highlights: [
      "Reconcile incoming customer payments",
      "Clear accounts receivable entries",
      "Close the financial loop of the cycle",
    ],
  },
];

const tabs = document.querySelectorAll(".flow__tab");
const panel = document.querySelector(".flow__panel");
const stepEl = document.getElementById("flowStep");
const titleEl = document.getElementById("flowTitle");
const codesEl = document.getElementById("flowCodes");
const bodyEl = document.getElementById("flowBody");
const highlightsEl = document.getElementById("flowHighlights");
const progressEl = document.getElementById("flowProgress");
const prevBtn = document.getElementById("flowPrev");
const nextBtn = document.getElementById("flowNext");

let currentStage = 0;

const renderStage = (index) => {
  const data = stages[index];
  // Animate panel transition
  panel.classList.add("is-leaving");
  setTimeout(() => {
    stepEl.textContent = data.step;
    titleEl.textContent = data.title;
    codesEl.innerHTML = data.codes
      .map((c) => `<span class="chip">T-Code: ${c}</span>`)
      .join("");
    bodyEl.textContent = data.body;
    highlightsEl.innerHTML = data.highlights.map((h) => `<li>${h}</li>`).join("");
    progressEl.textContent = `${index + 1} / ${stages.length}`;

    tabs.forEach((t, i) => {
      const active = i === index;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", active ? "true" : "false");
    });

    panel.classList.remove("is-leaving");
    panel.classList.add("is-entering");
    requestAnimationFrame(() => {
      panel.classList.remove("is-entering");
    });
  }, 180);

  currentStage = index;
};

tabs.forEach((tab, i) => {
  tab.addEventListener("click", () => renderStage(i));
});

prevBtn.addEventListener("click", () => {
  const next = (currentStage - 1 + stages.length) % stages.length;
  renderStage(next);
});
nextBtn.addEventListener("click", () => {
  const next = (currentStage + 1) % stages.length;
  renderStage(next);
});

// Keyboard navigation for tabs
document.querySelector(".flow__tabs").addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") {
    renderStage((currentStage + 1) % stages.length);
  } else if (e.key === "ArrowLeft") {
    renderStage((currentStage - 1 + stages.length) % stages.length);
  }
});
