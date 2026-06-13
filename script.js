const services = [
  ["Send Money", "Transfer instantly to any Rupanto user.", "/dashboard.html#send"],
  ["Mobile Recharge", "Recharge prepaid and postpaid numbers in seconds.", "/dashboard.html#recharge"],
  ["Cash Out", "Withdraw money from nearby agents whenever needed.", "/dashboard.html#cashout"],
  ["Make Payment", "Pay merchants without carrying cash.", "/qr-scanner.html"],
  ["Add Money", "Top up your wallet from bank or card.", "/dashboard.html#add"],
  ["Pay Bill", "Pay utility bills and keep digital receipts.", "/dashboard.html#bill"],
  ["Savings", "Build savings plans directly from the app.", "/dashboard.html#savings"],
  ["Loan", "Request eligible loans without branch visits.", "/dashboard.html#loan"],
  ["Remittance", "Receive money from abroad instantly.", "/dashboard.html#remittance"],
  ["Education Fee", "Pay school, college, and university fees online.", "/dashboard.html#education"]
];

const defaultBonuses = [
  {
    id: "account-bonus",
    amount: "Tk25",
    title: "Account Bonus",
    description: "Open account, set PIN, and log in for the first reward.",
    link: "/register.html"
  },
  {
    id: "recharge-cashback",
    amount: "Tk25",
    title: "Recharge Cashback",
    description: "Recharge any mobile number and receive instant cashback.",
    link: "/dashboard.html#recharge"
  },
  {
    id: "send-money",
    amount: "Tk20",
    title: "Send Money",
    description: "Complete your first send money transaction in the app.",
    link: "/dashboard.html#send"
  },
  {
    id: "pay-bill",
    amount: "Tk30",
    title: "Pay & Bill",
    description: "Make payment or pay a bill in the second month.",
    link: "/dashboard.html#bill"
  }
];

const bonusStorageKey = "rupantoBonuses";
const otherServicesStorageKey = "rupantoOtherServices";
const moreButton = document.querySelector(".more-button");
const morePanel = document.querySelector(".more-panel");

const defaultOtherServices = [
  {
    id: "travel-ticket",
    shortName: "TT",
    title: "Travel Ticket",
    description: "Book bus, train, or flight tickets from Rupanto.",
    link: "/dashboard.html"
  },
  {
    id: "shopping",
    shortName: "SH",
    title: "Shopping",
    description: "Pay for online shopping and local merchant orders.",
    link: "/shopping.html"
  },
  {
    id: "food-pay",
    shortName: "FD",
    title: "Food Pay",
    description: "Pay restaurants and food delivery bills quickly.",
    link: "/qr-scanner.html"
  }
];

function escapeHtml(value) {
  return String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function loadBonuses() {
  try {
    const saved = JSON.parse(localStorage.getItem(bonusStorageKey) || "null");
    return Array.isArray(saved) && saved.length ? saved : defaultBonuses;
  } catch (error) {
    return defaultBonuses;
  }
}

function saveBonuses(bonuses) {
  localStorage.setItem(bonusStorageKey, JSON.stringify(bonuses));
}

function loadOtherServices() {
  try {
    const saved = JSON.parse(localStorage.getItem(otherServicesStorageKey) || "null");
    if (!Array.isArray(saved) || !saved.length) {
      return defaultOtherServices;
    }
    return saved.map((item) => (
      item.id === "shopping" && item.link === "/qr-scanner.html"
        ? { ...item, link: "/shopping.html" }
        : item
    ));
  } catch (error) {
    return defaultOtherServices;
  }
}

function saveOtherServices(items) {
  localStorage.setItem(otherServicesStorageKey, JSON.stringify(items));
}

function resetBonusForm() {
  const form = document.querySelector("#bonusForm");
  if (!form) return;
  form.reset();
  document.querySelector("#bonusId").value = "";
  document.querySelector("#bonusModalTitle").textContent = "Manage welcome bonuses";
}

function renderBonuses() {
  const bonusGrid = document.querySelector("#bonusGrid");
  if (!bonusGrid) return;
  const bonuses = loadBonuses();

  bonusGrid.innerHTML = bonuses.map((bonus) => `
    <article class="offer-card" data-bonus-link="${escapeHtml(bonus.link)}" tabindex="0">
      <span>${escapeHtml(bonus.amount)}</span>
      <h3>${escapeHtml(bonus.title)}</h3>
      <p>${escapeHtml(bonus.description)}</p>
    </article>
  `).join("");

  bonusGrid.querySelectorAll(".offer-card").forEach((card) => {
    const openLink = () => {
      if (card.dataset.bonusLink) {
        window.location.href = card.dataset.bonusLink;
      }
    };

    card.addEventListener("click", openLink);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openLink();
      }
    });
  });

  renderBonusList();
  if (window.translatePage) {
    translatePage();
  }
}

function renderBonusList() {
  const bonusList = document.querySelector("#bonusList");
  if (!bonusList) return;
  const bonuses = loadBonuses();

  bonusList.innerHTML = bonuses.map((bonus) => `
    <div class="bonus-list-item">
      <div>
        <strong>${escapeHtml(bonus.amount)} - ${escapeHtml(bonus.title)}</strong>
        <p>${escapeHtml(bonus.description)}</p>
        <small>${escapeHtml(bonus.link || "No action link")}</small>
      </div>
      <div class="bonus-list-actions">
        <button type="button" data-edit-bonus="${bonus.id}">Edit</button>
        <button type="button" data-delete-bonus="${bonus.id}">Delete</button>
      </div>
    </div>
  `).join("") || `<p class="empty-state">No bonuses yet. Add your first bonus above.</p>`;

  bonusList.querySelectorAll("[data-edit-bonus]").forEach((button) => {
    button.addEventListener("click", () => {
      const bonus = loadBonuses().find((item) => item.id === button.dataset.editBonus);
      if (!bonus) return;

      document.querySelector("#bonusId").value = bonus.id;
      document.querySelector("#bonusAmount").value = bonus.amount;
      document.querySelector("#bonusTitle").value = bonus.title;
      document.querySelector("#bonusDescription").value = bonus.description;
      document.querySelector("#bonusLink").value = bonus.link || "";
      document.querySelector("#bonusModalTitle").textContent = "Update welcome bonus";
    });
  });

  bonusList.querySelectorAll("[data-delete-bonus]").forEach((button) => {
    button.addEventListener("click", () => {
      if (!confirm("Delete this bonus?")) return;
      saveBonuses(loadBonuses().filter((item) => item.id !== button.dataset.deleteBonus));
      resetBonusForm();
      renderBonuses();
    });
  });
}

function openBonusModal() {
  const modal = document.querySelector("#bonusModal");
  if (!modal) return;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  renderBonusList();
}

function closeBonusModal() {
  const modal = document.querySelector("#bonusModal");
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

function resetOtherServiceForm() {
  const form = document.querySelector("#otherServiceForm");
  if (!form) return;
  form.reset();
  document.querySelector("#otherServiceId").value = "";
  document.querySelector("#otherServicesModalTitle").textContent = "Manage other services";
}

function renderOtherServices() {
  const grid = document.querySelector("#otherServicesGrid");
  if (!grid) return;
  const items = loadOtherServices();

  grid.innerHTML = items.map((item) => `
    <button class="other-service-card" type="button" data-service-link="${escapeHtml(item.link)}">
      <span>${escapeHtml(item.shortName)}</span>
      <strong>${escapeHtml(item.title)}</strong>
      <small>${escapeHtml(item.description)}</small>
    </button>
  `).join("");

  grid.querySelectorAll(".other-service-card").forEach((card) => {
    card.addEventListener("click", () => {
      if (card.dataset.serviceLink) {
        window.location.href = card.dataset.serviceLink;
      }
    });
  });

  renderOtherServicesList();
  if (window.translatePage) {
    translatePage();
  }
}

function renderOtherServicesList() {
  const list = document.querySelector("#otherServicesList");
  if (!list) return;
  const items = loadOtherServices();

  list.innerHTML = items.map((item) => `
    <div class="bonus-list-item">
      <div>
        <strong>${escapeHtml(item.shortName)} - ${escapeHtml(item.title)}</strong>
        <p>${escapeHtml(item.description)}</p>
        <small>${escapeHtml(item.link || "No action link")}</small>
      </div>
      <div class="bonus-list-actions">
        <button type="button" data-edit-service="${item.id}">Edit</button>
        <button type="button" data-delete-service="${item.id}">Delete</button>
      </div>
    </div>
  `).join("") || `<p class="empty-state">No services yet. Add your first service above.</p>`;

  list.querySelectorAll("[data-edit-service]").forEach((button) => {
    button.addEventListener("click", () => {
      const item = loadOtherServices().find((service) => service.id === button.dataset.editService);
      if (!item) return;
      document.querySelector("#otherServiceId").value = item.id;
      document.querySelector("#otherServiceShort").value = item.shortName;
      document.querySelector("#otherServiceTitle").value = item.title;
      document.querySelector("#otherServiceDescription").value = item.description;
      document.querySelector("#otherServiceLink").value = item.link || "";
      document.querySelector("#otherServicesModalTitle").textContent = "Update other service";
    });
  });

  list.querySelectorAll("[data-delete-service]").forEach((button) => {
    button.addEventListener("click", () => {
      if (!confirm("Delete this service?")) return;
      saveOtherServices(loadOtherServices().filter((item) => item.id !== button.dataset.deleteService));
      resetOtherServiceForm();
      renderOtherServices();
    });
  });
}

function toggleOtherServicesPanel(forceOpen) {
  const panel = document.querySelector("#otherServicesPanel");
  const button = document.querySelector("#otherServicesFab");
  if (!panel || !button) return;
  const shouldOpen = typeof forceOpen === "boolean" ? forceOpen : !panel.classList.contains("open");
  panel.classList.toggle("open", shouldOpen);
  panel.setAttribute("aria-hidden", String(!shouldOpen));
  button.classList.toggle("active", shouldOpen);
}

function openOtherServicesModal() {
  const modal = document.querySelector("#otherServicesModal");
  if (!modal) return;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  renderOtherServicesList();
}

function closeOtherServicesModal() {
  const modal = document.querySelector("#otherServicesModal");
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

const serviceGrid = document.querySelector("#serviceGrid");
if (serviceGrid) {
  services.forEach(([title, description, href], index) => {
    const card = document.createElement("article");
    card.className = "service-card";
    card.tabIndex = 0;
    card.dataset.href = href;
    card.innerHTML = `<span class="service-icon">${index + 1}</span><h3>${title}</h3><p>${description}</p>`;
    serviceGrid.appendChild(card);
  });
}

document.querySelectorAll(".service-card").forEach((card) => {
  card.addEventListener("click", () => {
    document.querySelectorAll(".service-card").forEach((item) => item.classList.remove("active"));
    card.classList.add("active");
    window.location.href = card.dataset.href;
  });
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      card.click();
    }
  });
});

renderBonuses();
renderOtherServices();

document.querySelector("#otherServicesFab")?.addEventListener("click", () => {
  toggleOtherServicesPanel();
});

document.querySelector("#closeOtherServices")?.addEventListener("click", () => {
  toggleOtherServicesPanel(false);
});

document.querySelector("#manageOtherServicesBtn")?.addEventListener("click", () => {
  openOtherServicesModal();
  toggleOtherServicesPanel(false);
});

document.querySelectorAll(".openOtherServicesManager").forEach((button) => {
  button.addEventListener("click", () => {
    openOtherServicesModal();
    toggleOtherServicesPanel(false);
    morePanel?.classList.remove("open");
    moreButton?.setAttribute("aria-expanded", "false");
  });
});

document.addEventListener("scroll", () => {
  const fab = document.querySelector("#otherServicesFab");
  if (!fab) return;
  fab.classList.toggle("visible", window.scrollY > 360);
}, { passive: true });

document.querySelector("#otherServicesFab")?.classList.toggle("visible", window.scrollY > 360);

document.querySelector("#manageBonusBtn")?.addEventListener("click", () => {
  openBonusModal();
  morePanel?.classList.remove("open");
  moreButton?.setAttribute("aria-expanded", "false");
});

document.querySelector("#closeBonusModal")?.addEventListener("click", closeBonusModal);
document.querySelector("#bonusModal")?.addEventListener("click", (event) => {
  if (event.target.id === "bonusModal") {
    closeBonusModal();
  }
});

document.querySelector("#clearBonusForm")?.addEventListener("click", resetBonusForm);
document.querySelector("#resetBonuses")?.addEventListener("click", () => {
  if (!confirm("Reset all bonuses to default?")) return;
  saveBonuses(defaultBonuses);
  resetBonusForm();
  renderBonuses();
});

document.querySelector("#bonusForm")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = Object.fromEntries(new FormData(event.target).entries());
  const bonuses = loadBonuses();
  const id = form.id || `${Date.now()}`;
  const bonus = {
    id,
    amount: form.amount.trim(),
    title: form.title.trim(),
    description: form.description.trim(),
    link: form.link.trim()
  };

  const existingIndex = bonuses.findIndex((item) => item.id === id);
  if (existingIndex >= 0) {
    bonuses[existingIndex] = bonus;
  } else {
    bonuses.push(bonus);
  }

  saveBonuses(bonuses);
  resetBonusForm();
  renderBonuses();
});

document.querySelector("#closeOtherServicesModal")?.addEventListener("click", closeOtherServicesModal);
document.querySelector("#otherServicesModal")?.addEventListener("click", (event) => {
  if (event.target.id === "otherServicesModal") {
    closeOtherServicesModal();
  }
});

document.querySelector("#clearOtherServiceForm")?.addEventListener("click", resetOtherServiceForm);
document.querySelector("#resetOtherServices")?.addEventListener("click", () => {
  if (!confirm("Reset all other services to default?")) return;
  saveOtherServices(defaultOtherServices);
  resetOtherServiceForm();
  renderOtherServices();
});

document.querySelector("#otherServiceForm")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = Object.fromEntries(new FormData(event.target).entries());
  const items = loadOtherServices();
  const id = form.id || `${Date.now()}`;
  const service = {
    id,
    shortName: form.shortName.trim().slice(0, 3).toUpperCase(),
    title: form.title.trim(),
    description: form.description.trim(),
    link: form.link.trim()
  };

  const existingIndex = items.findIndex((item) => item.id === id);
  if (existingIndex >= 0) {
    items[existingIndex] = service;
  } else {
    items.push(service);
  }

  saveOtherServices(items);
  resetOtherServiceForm();
  renderOtherServices();
});

document.querySelectorAll(".faq-question").forEach((question) => {
  question.addEventListener("click", () => {
    question.classList.toggle("open");
    question.querySelector("span").textContent = question.classList.contains("open") ? "-" : "+";
  });
});

if (moreButton && morePanel) {
  moreButton.addEventListener("click", (event) => {
    event.stopPropagation();
    const isOpen = morePanel.classList.toggle("open");
    moreButton.setAttribute("aria-expanded", String(isOpen));
  });

  morePanel.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      morePanel.classList.remove("open");
      moreButton.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("click", () => {
    morePanel.classList.remove("open");
    moreButton.setAttribute("aria-expanded", "false");
  });
}
