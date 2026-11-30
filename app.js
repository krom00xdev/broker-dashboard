const STORAGE_KEY = "brokerhub_data_v2";
const LANG_KEY = "brokerhub_lang_v1";

const TRANSLATIONS = {
  en: {
    brandSub: "Energy & Insurance CRM",
    navOverview: "📊 Overview",
    navContracts: "📄 Contracts",
    navExpenses: "💸 Costs",
    navRenewals: "⏰ Renewals",
    navBackup: "💾 Backup",
    navShortOverview: "Overview",
    navShortContracts: "Contracts",
    navShortCosts: "Costs",
    navShortRenewals: "Renewals",
    navShortBackup: "Backup",
    backupTitle: "Local Data Backup",
    exportJson: "Export JSON",
    importJson: "Import JSON",
    exportCsv: "Export CSV",
    pageSubtitle: "Activities, commissions, renewals & costs",
    filterAll: "All Businesses (Energy + Insurance)",
    filterEnergy: "⚡ Energy Brokerage Only",
    filterInsurance: "🛡️ Insurance Brokerage Only",
    addContract: "+ Contract",
    addCost: "+ Cost",
    kpiActive: "Active Contracts",
    kpiCommissions: "Commissions",
    kpiCosts: "Total Costs",
    kpiProfit: "Net Profit",
    comparisonTitle: "Energy vs. Insurance",
    upcoming45Title: "Upcoming Renewals (45 Days)",
    recentActivityTitle: "Recent Activity",
    contractsTitle: "Clients & Contracts",
    expensesTitle: "Operating Costs",
    renewalsTitle: "Upcoming Renewals & 30d / 7d Alerts",
    backupPanelTitle: "Data Backup & Export",
    backupPanelDesc: "Your records are saved locally on this device. Export regular JSON backups to keep your data safe or move it to another device.",
    downloadJson: "Download JSON Backup",
    restoreJson: "Restore from JSON Backup",
    downloadCsv: "Export CSV Report",
    sendAlertEmail: "✉️ Send Renewal Email",
    setRecipientEmail: "⚙️ Alert Email",
    alert30Title: "1 Month (≤ 30 Days)",
    alert7Title: "7 Days (≤ 7 Days)",
    recipientLabel: "Alert Recipient",
    notSet: "Not set",
    thDate: "Date",
    thBusiness: "Business",
    thType: "Type",
    thClientItem: "Client / Description",
    thProvCat: "Provider / Category",
    thAmount: "Amount",
    thClient: "Client",
    thEmail: "Email",
    thAddress: "Address",
    thProvider: "Provider",
    thRef: "Contract #",
    thRenewal: "Renewal",
    thStatus: "Status",
    thCommission: "Commission",
    thActions: "Actions",
    thCategory: "Category",
    thDescription: "Description",
    thDue: "Due",
    thAlertWindow: "Alert Window",
    thRenewalDate: "Renewal Date",
    thContact: "Contact",
    lblVertical: "Business Vertical *",
    lblStatus: "Status *",
    lblClientName: "Client Full Name *",
    lblClientPhone: "Client Phone",
    lblClientEmail: "Client Email",
    lblClientAddress: "Client Address",
    lblProvider: "Provider / Insurance Company *",
    lblReference: "Contract / Policy Number",
    lblStartDate: "Start Date *",
    lblRenewalDate: "Renewal / End Date *",
    lblCommission: "Commission Amount (€) *",
    lblCommStatus: "Commission Status *",
    lblNotes: "Notes",
    optEnergy: "⚡ Energy (Electricity / Gas)",
    optInsurance: "🛡️ Insurance",
    statusActive: "Active",
    statusPending: "Pending",
    statusCancelled: "Cancelled",
    commPaid: "Paid",
    commPending: "Pending Payout",
    btnCancel: "Cancel",
    btnSaveContract: "Save Contract",
    addCostModalTitle: "Add Operating Cost",
    lblDate: "Date *",
    lblAllocation: "Business Allocation *",
    lblCategory: "Category *",
    lblAmount: "Amount (€) *",
    lblDescription: "Description *",
    optShared: "Shared (Both Businesses)",
    optEnergyShort: "⚡ Energy Brokerage",
    optInsuranceShort: "🛡️ Insurance Brokerage",
    catOffice: "Office & Rent",
    catMarketing: "Marketing & Ads",
    catSoftware: "Software & Phone",
    catTravel: "Fuel & Travel",
    catAccounting: "Accounting & Taxes",
    catOther: "Other",
    btnSaveCost: "Save Cost",
    alertSettingsTitle: "Renewal Alert Email",
    alertSettingsDesc: "Enter the email address that should receive summaries of contracts ending in 30 days (1 month) and 7 days.",
    lblRecipientEmail: "Broker Email Address *",
    btnSaveEmail: "Save Email",
    viewTitles: {
      overview: "Overview",
      contracts: "Contracts & Clients",
      expenses: "Costs & Expenses",
      renewals: "Renewals",
      backup: "Backup & Export"
    }
  },
  el: {
    brandSub: "CRM Ενέργειας & Ασφαλειών",
    navOverview: "📊 Επισκόπηση",
    navContracts: "📄 Συμβόλαια",
    navExpenses: "💸 Έξοδα",
    navRenewals: "⏰ Ανανεώσεις",
    navBackup: "💾 Αντίγραφα",
    navShortOverview: "Επισκόπηση",
    navShortContracts: "Συμβόλαια",
    navShortCosts: "Έξοδα",
    navShortRenewals: "Λήξεις",
    navShortBackup: "Backup",
    backupTitle: "Τοπικό Αντίγραφο Ασφαλείας",
    exportJson: "Εξαγωγή JSON",
    importJson: "Εισαγωγή JSON",
    exportCsv: "Εξαγωγή CSV",
    pageSubtitle: "Δραστηριότητες, προμήθειες, ανανεώσεις & έξοδα",
    filterAll: "Όλες οι Δραστηριότητες (Ενέργεια + Ασφάλειες)",
    filterEnergy: "⚡ Μόνο Ενέργεια",
    filterInsurance: "🛡️ Μόνο Ασφάλειες",
    addContract: "+ Συμβόλαιο",
    addCost: "+ Έξοδο",
    kpiActive: "Ενεργά Συμβόλαια",
    kpiCommissions: "Προμήθειες",
    kpiCosts: "Συνολικά Έξοδα",
    kpiProfit: "Καθαρό Κέρδος",
    comparisonTitle: "Ενέργεια vs. Ασφάλειες",
    upcoming45Title: "Επερχόμενες Λήξεις (45 Ημέρες)",
    recentActivityTitle: "Πρόσφατη Δραστηριότητα",
    contractsTitle: "Πελάτες & Συμβόλαια",
    expensesTitle: "Λειτουργικά Έξοδα",
    renewalsTitle: "Επερχόμενες Λήξεις & Ειδοποιήσεις 30 / 7 Ημερών",
    backupPanelTitle: "Αντίγραφο Ασφαλείας & Εξαγωγή",
    backupPanelDesc: "Τα δεδομένα σας αποθηκεύονται τοπικά σε αυτή τη συσκευή. Εξάγετε τακτικά αντίγραφα JSON για ασφάλεια ή μεταφορά σε άλλη συσκευή.",
    downloadJson: "Λήψη Αντιγράφου JSON",
    restoreJson: "Επαναφορά από JSON",
    downloadCsv: "Εξαγωγή Αναφοράς CSV",
    sendAlertEmail: "✉️ Αποστολή Email Λήξεων",
    setRecipientEmail: "⚙️ Email Ειδοποιήσεων",
    alert30Title: "1 Μήνας (≤ 30 Ημέρες)",
    alert7Title: "7 Ημέρες (≤ 7 Ημέρες)",
    recipientLabel: "Παραλήπτης Email",
    notSet: "Δεν έχει οριστεί",
    thDate: "Ημερομηνία",
    thBusiness: "Κλάδος",
    thType: "Τύπος",
    thClientItem: "Πελάτης / Περιγραφή",
    thProvCat: "Πάροχος / Κατηγορία",
    thAmount: "Ποσό",
    thClient: "Πελάτης",
    thEmail: "Email",
    thAddress: "Διεύθυνση",
    thProvider: "Πάροχος",
    thRef: "Αρ. Συμβολαίου",
    thRenewal: "Λήξη",
    thStatus: "Κατάσταση",
    thCommission: "Προμήθεια",
    thActions: "Ενέργειες",
    thCategory: "Κατηγορία",
    thDescription: "Περιγραφή",
    thDue: "Υπόλοιπο",
    thAlertWindow: "Ειδοποίηση",
    thRenewalDate: "Ημ. Λήξης",
    thContact: "Επικοινωνία",
    lblVertical: "Κλάδος Δραστηριότητας *",
    lblStatus: "Κατάσταση *",
    lblClientName: "Ονοματεπώνυμο Πελάτη *",
    lblClientPhone: "Τηλέφωνο Πελάτη",
    lblClientEmail: "Email Πελάτη",
    lblClientAddress: "Διεύθυνση Πελάτη",
    lblProvider: "Πάροχος / Ασφαλιστική *",
    lblReference: "Αριθμός Συμβολαίου / Πόλης",
    lblStartDate: "Ημερομηνία Έναρξης *",
    lblRenewalDate: "Ημερομηνία Λήξης / Ανανέωσης *",
    lblCommission: "Ποσό Προμήθειας (€) *",
    lblCommStatus: "Κατάσταση Προμήθειας *",
    lblNotes: "Σημειώσεις",
    optEnergy: "⚡ Ενέργεια (Ρεύμα / Φυσικό Αέριο)",
    optInsurance: "🛡️ Ασφάλειες",
    statusActive: "Ενεργό",
    statusPending: "Σε εκκρεμότητα",
    statusCancelled: "Ακυρωμένο",
    commPaid: "Εξοφλήθηκε",
    commPending: "Αναμένεται",
    btnCancel: "Άκυρο",
    btnSaveContract: "Αποθήκευση Συμβολαίου",
    addCostModalTitle: "Καταχώρηση Εξόδου",
    lblDate: "Ημερομηνία *",
    lblAllocation: "Κατανομή Κλάδου *",
    lblCategory: "Κατηγορία *",
    lblAmount: "Ποσό (€) *",
    lblDescription: "Περιγραφή *",
    optShared: "Κοινό (Και οι δύο κλάδοι)",
    optEnergyShort: "⚡ Κλάδος Ενέργειας",
    optInsuranceShort: "🛡️ Κλάδος Ασφαλειών",
    catOffice: "Γραφείο & Ενοίκιο",
    catMarketing: "Μάρκετινγκ & Διαφημίσεις",
    catSoftware: "Λογισμικό & Τηλέφωνο",
    catTravel: "Καύσιμα & Μετακινήσεις",
    catAccounting: "Λογιστικά & Φόροι",
    catOther: "Λοιπά",
    btnSaveCost: "Αποθήκευση Εξόδου",
    alertSettingsTitle: "Email Ειδοποιήσεων Λήξεων",
    alertSettingsDesc: "Εισάγετε το email που θα λαμβάνει συγκεντρωτικά τα συμβόλαια που λήγουν σε 30 ημέρες (1 μήνα) και σε 7 ημέρες.",
    lblRecipientEmail: "Email Συνεργάτη *",
    btnSaveEmail: "Αποθήκευση Email",
    viewTitles: {
      overview: "Επισκόπηση",
      contracts: "Πελάτες & Συμβόλαια",
      expenses: "Έξοδα",
      renewals: "Ανανεώσεις",
      backup: "Αντίγραφα Ασφαλείας"
    }
  }
};

const DEFAULT_DATA = {
  alertRecipientEmail: "",
  contracts: [
    {
      id: "c-101",
      vertical: "energy",
      status: "Active",
      clientName: "Nikos Papadopoulos",
      clientContact: "+30 694 000 1111",
      clientEmail: "nikos.p@example.gr",
      clientAddress: "Kifisias 42, Athens 11526",
      provider: "Protergia",
      reference: "EL-99231",
      startDate: "2025-12-07",
      renewalDate: "2026-12-07",
      commission: 110,
      commStatus: "Paid",
      notes: "Residential fixed tariff"
    },
    {
      id: "c-102",
      vertical: "insurance",
      status: "Active",
      clientName: "Maria Konstantinou",
      clientContact: "+30 697 222 3333",
      clientEmail: "maria.k@example.gr",
      clientAddress: "Tsimiski 18, Thessaloniki 54624",
      provider: "Allianz",
      reference: "INS-44120",
      startDate: "2025-12-28",
      renewalDate: "2026-12-28",
      commission: 185,
      commStatus: "Paid",
      notes: "Comprehensive auto + roadside"
    },
    {
      id: "c-103",
      vertical: "energy",
      status: "Pending",
      clientName: "Cafe Central O.E.",
      clientContact: "+30 210 555 0199",
      clientEmail: "info@cafecentral.gr",
      clientAddress: "Ermou 105, Athens 10555",
      provider: "Heron",
      reference: "BUS-7741",
      startDate: "2026-11-25",
      renewalDate: "2027-11-25",
      commission: 340,
      commStatus: "Pending",
      notes: "Commercial 3-phase supply"
    }
  ],
  expenses: [
    {
      id: "e-201",
      date: "2026-11-05",
      vertical: "shared",
      category: "Office & Rent",
      amount: 350,
      description: "Monthly office rent & utilities"
    },
    {
      id: "e-202",
      date: "2026-11-12",
      vertical: "energy",
      category: "Marketing & Ads",
      amount: 95,
      description: "Local social media lead ads (Electricity)"
    },
    {
      id: "e-203",
      date: "2026-11-18",
      vertical: "insurance",
      category: "Software & Phone",
      amount: 45,
      description: "Comparison portal & mobile plan"
    }
  ]
};

let lang = localStorage.getItem(LANG_KEY) || "en";
let state = loadState();
let currentFilter = "all";
let currentView = "overview";

function t(key) {
  return TRANSLATIONS[lang]?.[key] ?? TRANSLATIONS.en[key] ?? key;
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_DATA));
      return structuredClone(DEFAULT_DATA);
    }
    const parsed = JSON.parse(raw);
    return {
      alertRecipientEmail: parsed.alertRecipientEmail || "",
      contracts: Array.isArray(parsed.contracts) ? parsed.contracts : [],
      expenses: Array.isArray(parsed.expenses) ? parsed.expenses : []
    };
  } catch {
    return structuredClone(DEFAULT_DATA);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  renderAll();
}

function formatEuro(val) {
  const locale = lang === "el" ? "el-GR" : "de-DE";
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "EUR"
  }).format(Number(val || 0));
}

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function daysUntil(dateStr) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const [y, m, d] = String(dateStr).split("-").map(Number);
  const target = new Date(y, (m || 1) - 1, d || 1);
  return Math.ceil((target - today) / (1000 * 60 * 60 * 24));
}

function verticalBadge(v) {
  if (v === "energy") {
    return `<span class="badge badge-energy">${lang === "el" ? "⚡ Ενέργεια" : "⚡ Energy"}</span>`;
  }
  if (v === "insurance") {
    return `<span class="badge badge-insurance">${lang === "el" ? "🛡️ Ασφάλειες" : "🛡️ Insurance"}</span>`;
  }
  return `<span class="badge badge-shared">${lang === "el" ? "Κοινό" : "Shared"}</span>`;
}

function applyLanguage() {
  document.documentElement.lang = lang;
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    el.textContent = t(key);
  });

  document.getElementById("pageSubtitle").textContent = t("pageSubtitle");
  document.getElementById("pageTitle").textContent =
    TRANSLATIONS[lang]?.viewTitles?.[currentView] || TRANSLATIONS.en.viewTitles[currentView];
}

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    lang = btn.dataset.lang;
    localStorage.setItem(LANG_KEY, lang);
    renderAll();
  });
});

// Navigation
function switchView(view) {
  currentView = view;
  document.querySelectorAll(".nav-btn, .bottom-nav-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === view);
  });

  document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
  const targetView = document.getElementById(`view-${view}`);
  if (targetView) targetView.classList.add("active");

  document.getElementById("pageTitle").textContent =
    TRANSLATIONS[lang]?.viewTitles?.[view] || view;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll(".nav-btn, .bottom-nav-btn").forEach((btn) => {
  btn.addEventListener("click", () => switchView(btn.dataset.view));
});

// Filter & Search
document.getElementById("verticalFilter").addEventListener("change", (e) => {
  currentFilter = e.target.value;
  renderAll();
});

document.getElementById("contractSearch").addEventListener("input", renderContracts);
document.getElementById("expenseSearch").addEventListener("input", renderExpenses);

// Modals
function openModal(id) {
  document.getElementById(id).classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeModal(id) {
  document.getElementById(id).classList.add("hidden");
  document.body.style.overflow = "";
}

document.querySelectorAll("[data-close]").forEach((btn) => {
  btn.addEventListener("click", () => closeModal(btn.dataset.close));
});

document.querySelectorAll(".modal").forEach((modal) => {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal(modal.id);
  });
});

document.getElementById("openContractModalBtn").addEventListener("click", () => {
  document.getElementById("contractForm").reset();
  document.getElementById("contractId").value = "";
  document.getElementById("contractModalTitle").textContent =
    lang === "el" ? "Νέο Συμβόλαιο" : "Add New Contract";
  document.getElementById("cStartDate").valueAsDate = new Date();
  openModal("contractModal");
});

document.getElementById("openExpenseModalBtn").addEventListener("click", () => {
  document.getElementById("expenseForm").reset();
  document.getElementById("eDate").valueAsDate = new Date();
  openModal("expenseModal");
});

// Alert Email Modal
function openAlertEmailModal() {
  document.getElementById("alertRecipientInput").value = state.alertRecipientEmail || "";
  openModal("alertEmailModal");
}

document.getElementById("configureAlertEmailBtn").addEventListener("click", openAlertEmailModal);
document.getElementById("renewalsPageConfigBtn").addEventListener("click", openAlertEmailModal);

document.getElementById("alertEmailForm").addEventListener("submit", (e) => {
  e.preventDefault();
  state.alertRecipientEmail = document.getElementById("alertRecipientInput").value.trim();
  closeModal("alertEmailModal");
  saveState();
});

// Save Contract
document.getElementById("contractForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const existingId = document.getElementById("contractId").value;

  const record = {
    id: existingId || "c-" + Date.now(),
    vertical: document.getElementById("cVertical").value,
    status: document.getElementById("cStatus").value,
    clientName: document.getElementById("cClientName").value.trim(),
    clientContact: document.getElementById("cClientContact").value.trim(),
    clientEmail: document.getElementById("cClientEmail").value.trim(),
    clientAddress: document.getElementById("cClientAddress").value.trim(),
    provider: document.getElementById("cProvider").value.trim(),
    reference: document.getElementById("cReference").value.trim(),
    startDate: document.getElementById("cStartDate").value,
    renewalDate: document.getElementById("cRenewalDate").value,
    commission: parseFloat(document.getElementById("cCommission").value) || 0,
    commStatus: document.getElementById("cCommStatus").value,
    notes: document.getElementById("cNotes").value.trim()
  };

  if (existingId) {
    const idx = state.contracts.findIndex((c) => c.id === existingId);
    if (idx !== -1) state.contracts[idx] = record;
  } else {
    state.contracts.unshift(record);
  }

  closeModal("contractModal");
  saveState();
});

// Save Expense
document.getElementById("expenseForm").addEventListener("submit", (e) => {
  e.preventDefault();
  state.expenses.unshift({
    id: "e-" + Date.now(),
    date: document.getElementById("eDate").value,
    vertical: document.getElementById("eVertical").value,
    category: document.getElementById("eCategory").value,
    amount: parseFloat(document.getElementById("eAmount").value) || 0,
    description: document.getElementById("eDescription").value.trim()
  });

  closeModal("expenseModal");
  saveState();
});

// Edit / Delete
window.editContract = function (id) {
  const c = state.contracts.find((item) => item.id === id);
  if (!c) return;
  document.getElementById("contractModalTitle").textContent =
    lang === "el" ? "Επεξεργασία Συμβολαίου" : "Edit Contract";
  document.getElementById("contractId").value = c.id;
  document.getElementById("cVertical").value = c.vertical;
  document.getElementById("cStatus").value = c.status;
  document.getElementById("cClientName").value = c.clientName;
  document.getElementById("cClientContact").value = c.clientContact || "";
  document.getElementById("cClientEmail").value = c.clientEmail || "";
  document.getElementById("cClientAddress").value = c.clientAddress || "";
  document.getElementById("cProvider").value = c.provider;
  document.getElementById("cReference").value = c.reference || "";
  document.getElementById("cStartDate").value = c.startDate;
  document.getElementById("cRenewalDate").value = c.renewalDate;
  document.getElementById("cCommission").value = c.commission;
  document.getElementById("cCommStatus").value = c.commStatus;
  document.getElementById("cNotes").value = c.notes || "";
  openModal("contractModal");
};

window.deleteContract = function (id) {
  const msg = lang === "el" ? "Διαγραφή αυτού του συμβολαίου;" : "Delete this contract?";
  if (!confirm(msg)) return;
  state.contracts = state.contracts.filter((c) => c.id !== id);
  saveState();
};

window.deleteExpense = function (id) {
  const msg = lang === "el" ? "Διαγραφή αυτού του εξόδου;" : "Delete this expense?";
  if (!confirm(msg)) return;
  state.expenses = state.expenses.filter((e) => e.id !== id);
  saveState();
};

// 30-day & 7-day Renewal Alerts
function getRenewalAlerts() {
  const activeContracts = state.contracts.filter((c) => c.status === "Active");
  const endingIn7Days = activeContracts
    .map((c) => ({ ...c, daysLeft: daysUntil(c.renewalDate) }))
    .filter((c) => c.daysLeft >= 0 && c.daysLeft <= 7)
    .sort((a, b) => a.daysLeft - b.daysLeft);

  const endingIn30Days = activeContracts
    .map((c) => ({ ...c, daysLeft: daysUntil(c.renewalDate) }))
    .filter((c) => c.daysLeft > 7 && c.daysLeft <= 30)
    .sort((a, b) => a.daysLeft - b.daysLeft);

  return { endingIn7Days, endingIn30Days };
}

function sendRenewalEmailDigest() {
  const { endingIn7Days, endingIn30Days } = getRenewalAlerts();
  if (!endingIn7Days.length && !endingIn30Days.length) {
    alert(
      lang === "el"
        ? "Δεν υπάρχουν συμβόλαια που λήγουν σε 7 ή 30 ημέρες."
        : "There are no active contracts ending in 7 or 30 days."
    );
    return;
  }

  if (!state.alertRecipientEmail) {
    openAlertEmailModal();
    return;
  }

  const formatContractLine = (c) =>
    `- ${c.clientName} (${c.vertical.toUpperCase()}) | ${c.provider} | Ref: ${c.reference || "-"} | Renewal: ${c.renewalDate} (${c.daysLeft}d) | Email: ${c.clientEmail || "-"} | Tel: ${c.clientContact || "-"} | Addr: ${c.clientAddress || "-"}`;

  const lines = [
    lang === "el"
      ? "Ειδοποίηση Ανανεώσεων Συμβολαίων (7 & 30 Ημερών):"
      : "Contract Renewal Summary (7 Days & 30 Days):",
    ""
  ];

  if (endingIn7Days.length) {
    lines.push(
      lang === "el" ? "=== ΛΗΓΟΥΝ ΣΕ 7 ΗΜΕΡΕΣ ===" : "=== ENDING IN 7 DAYS ===",
      ...endingIn7Days.map(formatContractLine),
      ""
    );
  }

  if (endingIn30Days.length) {
    lines.push(
      lang === "el" ? "=== ΛΗΓΟΥΝ ΣΕ 1 ΜΗΝΑ (8-30 ΗΜΕΡΕΣ) ===" : "=== ENDING IN 1 MONTH (8-30 DAYS) ===",
      ...endingIn30Days.map(formatContractLine),
      ""
    );
  }

  const subject =
    lang === "el"
      ? `BrokerHub: Λήξεις Συμβολαίων (${endingIn7Days.length} σε 7ημ, ${endingIn30Days.length} σε 30ημ)`
      : `BrokerHub: Contract Renewals (${endingIn7Days.length} in 7d, ${endingIn30Days.length} in 30d)`;

  const mailto = `mailto:${encodeURIComponent(state.alertRecipientEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
  window.location.href = mailto;
}

document.getElementById("sendRenewalEmailBtn").addEventListener("click", sendRenewalEmailDigest);
document.getElementById("renewalsPageEmailBtn").addEventListener("click", sendRenewalEmailDigest);

function renderRenewalBanner() {
  const { endingIn7Days, endingIn30Days } = getRenewalAlerts();
  const banner = document.getElementById("renewalAlertBanner");
  const titleEl = document.getElementById("renewalAlertTitle");
  const summaryEl = document.getElementById("renewalAlertSummary");

  document.getElementById("count7Days").textContent = endingIn7Days.length;
  document.getElementById("count30Days").textContent = endingIn30Days.length;
  document.getElementById("recipientEmailDisplay").textContent =
    state.alertRecipientEmail || t("notSet");

  if (!endingIn7Days.length && !endingIn30Days.length) {
    banner.classList.add("hidden");
    return;
  }

  banner.classList.remove("hidden");
  banner.classList.toggle("urgent-alert", endingIn7Days.length > 0);

  if (lang === "el") {
    titleEl.textContent = "Ειδοποιήσεις Λήξης Συμβολαίων";
    summaryEl.textContent = `Λήγουν σε 7 ημέρες: ${endingIn7Days.length} · Λήγουν σε 1 μήνα (έως 30 ημέρες): ${endingIn30Days.length}`;
  } else {
    titleEl.textContent = "Upcoming Contract Renewal Alerts";
    summaryEl.textContent = `Ending in 7 days: ${endingIn7Days.length} · Ending in 1 month (within 30 days): ${endingIn30Days.length}`;
  }
}

function getFilteredContracts() {
  return currentFilter === "all"
    ? state.contracts
    : state.contracts.filter((c) => c.vertical === currentFilter);
}

function getFilteredExpenses() {
  return currentFilter === "all"
    ? state.expenses
    : state.expenses.filter((e) => e.vertical === currentFilter);
}

function renderOverview() {
  const contracts = getFilteredContracts();
  const expenses = getFilteredExpenses();

  const active = contracts.filter((c) => c.status === "Active");
  const energyCount = active.filter((c) => c.vertical === "energy").length;
  const insCount = active.filter((c) => c.vertical === "insurance").length;

  const totalRev = contracts
    .filter((c) => c.status !== "Cancelled")
    .reduce((sum, c) => sum + Number(c.commission || 0), 0);

  const pendingRev = contracts
    .filter((c) => c.status !== "Cancelled" && c.commStatus === "Pending")
    .reduce((sum, c) => sum + Number(c.commission || 0), 0);

  const totalExp = expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0);
  const netProfit = totalRev - totalExp;
  const margin = totalRev > 0 ? Math.round((netProfit / totalRev) * 100) : 0;

  document.getElementById("kpiActiveContracts").textContent = active.length;
  document.getElementById("kpiContractSplit").textContent =
    lang === "el"
      ? `${energyCount} Ενέργεια · ${insCount} Ασφάλειες`
      : `${energyCount} Energy · ${insCount} Insurance`;
  document.getElementById("kpiRevenue").textContent = formatEuro(totalRev);
  document.getElementById("kpiPendingComm").textContent =
    lang === "el"
      ? `${formatEuro(pendingRev)} σε εκκρεμότητα`
      : `${formatEuro(pendingRev)} pending`;
  document.getElementById("kpiExpenses").textContent = formatEuro(totalExp);
  document.getElementById("kpiExpenseCount").textContent =
    lang === "el" ? `${expenses.length} έξοδα` : `${expenses.length} costs`;

  const profitEl = document.getElementById("kpiProfit");
  profitEl.textContent = formatEuro(netProfit);
  profitEl.className = `kpi-value ${netProfit >= 0 ? "text-green" : "text-red"}`;
  document.getElementById("kpiMargin").textContent =
    lang === "el" ? `Περιθώριο: ${margin}%` : `Margin: ${margin}%`;

  const eRev = state.contracts
    .filter((c) => c.vertical === "energy" && c.status !== "Cancelled")
    .reduce((s, c) => s + Number(c.commission || 0), 0);
  const iRev = state.contracts
    .filter((c) => c.vertical === "insurance" && c.status !== "Cancelled")
    .reduce((s, c) => s + Number(c.commission || 0), 0);
  const eCost = state.expenses
    .filter((e) => e.vertical === "energy")
    .reduce((s, e) => s + Number(e.amount || 0), 0);
  const iCost = state.expenses
    .filter((e) => e.vertical === "insurance")
    .reduce((s, e) => s + Number(e.amount || 0), 0);
  const sharedCost = state.expenses
    .filter((e) => e.vertical === "shared")
    .reduce((s, e) => s + Number(e.amount || 0), 0);

  document.getElementById("verticalBreakdown").innerHTML = `
    <div class="breakdown-item">
      <div>
        <strong>${lang === "el" ? "⚡ Κλάδος Ενέργειας" : "⚡ Energy Brokerage"}</strong>
        <div class="kpi-sub">${lang === "el" ? "Άμεσα έξοδα:" : "Direct costs:"} ${formatEuro(eCost)}</div>
      </div>
      <strong class="text-green">${formatEuro(eRev)}</strong>
    </div>
    <div class="breakdown-item">
      <div>
        <strong>${lang === "el" ? "🛡️ Κλάδος Ασφαλειών" : "🛡️ Insurance Brokerage"}</strong>
        <div class="kpi-sub">${lang === "el" ? "Άμεσα έξοδα:" : "Direct costs:"} ${formatEuro(iCost)}</div>
      </div>
      <strong class="text-green">${formatEuro(iRev)}</strong>
    </div>
    <div class="breakdown-item">
      <div>
        <strong>${lang === "el" ? "🏢 Κοινά Έξοδα" : "🏢 Shared Overhead"}</strong>
        <div class="kpi-sub">${lang === "el" ? "Γραφείο, διαχείριση, κοινά εργαλεία" : "Office, admin, shared tools"}</div>
      </div>
      <strong class="text-red">-${formatEuro(sharedCost)}</strong>
    </div>
  `;

  const soon = contracts
    .filter((c) => c.status === "Active" && daysUntil(c.renewalDate) <= 45)
    .sort((a, b) => new Date(a.renewalDate) - new Date(b.renewalDate));

  document.getElementById("overviewRenewalsList").innerHTML = soon.length
    ? soon
        .slice(0, 5)
        .map((c) => {
          const d = daysUntil(c.renewalDate);
          return `
            <div class="mini-item">
              <div>
                <strong>${escapeHtml(c.clientName)}</strong>
                <div class="kpi-sub">${escapeHtml(c.provider)} · ${c.renewalDate}</div>
              </div>
              <span class="badge ${d <= 7 ? "badge-urgent" : "badge-pending"}">${
                lang === "el" ? `${d}ημ` : `${d}d left`
              }</span>
            </div>
          `;
        })
        .join("")
    : `<p class="kpi-sub">${
        lang === "el"
          ? "Δεν υπάρχουν ενεργά συμβόλαια που λήγουν τις επόμενες 45 ημέρες."
          : "No active contracts expiring in the next 45 days."
      }</p>`;

  const feed = [
    ...contracts.map((c) => ({
      date: c.startDate,
      vertical: c.vertical,
      type: lang === "el" ? "Προμήθεια" : "Commission",
      title: c.clientName,
      sub: c.provider,
      amount: c.commission,
      positive: true
    })),
    ...expenses.map((e) => ({
      date: e.date,
      vertical: e.vertical,
      type: lang === "el" ? "Έξοδο" : "Cost",
      title: e.description,
      sub: e.category,
      amount: e.amount,
      positive: false
    }))
  ]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 8);

  document.getElementById("recentActivityBody").innerHTML = feed
    .map(
      (item) => `
      <tr>
        <td data-label="${t("thDate")}">${escapeHtml(item.date)}</td>
        <td data-label="${t("thBusiness")}">${verticalBadge(item.vertical)}</td>
        <td data-label="${t("thType")}">${item.type}</td>
        <td data-label="${t("thClientItem")}"><strong>${escapeHtml(item.title)}</strong></td>
        <td data-label="${t("thProvCat")}">${escapeHtml(item.sub)}</td>
        <td data-label="${t("thAmount")}" class="right ${item.positive ? "text-green" : "text-red"}">
          <strong>${item.positive ? "+" : "-"}${formatEuro(item.amount)}</strong>
        </td>
      </tr>
    `
    )
    .join("");
}

function renderContracts() {
  const q = document.getElementById("contractSearch").value.toLowerCase();
  const list = getFilteredContracts().filter(
    (c) =>
      c.clientName.toLowerCase().includes(q) ||
      (c.clientEmail || "").toLowerCase().includes(q) ||
      (c.clientAddress || "").toLowerCase().includes(q) ||
      c.provider.toLowerCase().includes(q) ||
      (c.reference || "").toLowerCase().includes(q)
  );

  document.getElementById("contractsTableBody").innerHTML = list
    .map(
      (c) => `
      <tr>
        <td data-label="${t("thClient")}">
          <div>
            <strong>${escapeHtml(c.clientName)}</strong>
            <div class="kpi-sub">${escapeHtml(c.clientContact || "—")}</div>
          </div>
        </td>
        <td data-label="${t("thEmail")}">${escapeHtml(c.clientEmail || "—")}</td>
        <td data-label="${t("thAddress")}">${escapeHtml(c.clientAddress || "—")}</td>
        <td data-label="${t("thBusiness")}">${verticalBadge(c.vertical)}</td>
        <td data-label="${t("thProvider")}">${escapeHtml(c.provider)}</td>
        <td data-label="${t("thRef")}">${escapeHtml(c.reference || "—")}</td>
        <td data-label="${t("thRenewal")}">${escapeHtml(c.renewalDate)}</td>
        <td data-label="${t("thStatus")}"><span class="badge badge-${c.status.toLowerCase()}">${escapeHtml(c.status)}</span></td>
        <td data-label="${t("thCommission")}">
          <div>
            <strong>${formatEuro(c.commission)}</strong>
            <div class="kpi-sub">${escapeHtml(c.commStatus)}</div>
          </div>
        </td>
        <td data-label="${t("thActions")}" class="right">
          <div>
            <button class="action-link" onclick="editContract('${c.id}')">${lang === "el" ? "Επεξ." : "Edit"}</button>
            <button class="action-link delete" onclick="deleteContract('${c.id}')">${lang === "el" ? "Διαγρ." : "Delete"}</button>
          </div>
        </td>
      </tr>
    `
    )
    .join("");
}

function renderExpenses() {
  const q = document.getElementById("expenseSearch").value.toLowerCase();
  const list = getFilteredExpenses().filter(
    (e) =>
      e.description.toLowerCase().includes(q) ||
      e.category.toLowerCase().includes(q)
  );

  document.getElementById("expensesTableBody").innerHTML = list
    .map(
      (e) => `
      <tr>
        <td data-label="${t("thDate")}">${escapeHtml(e.date)}</td>
        <td data-label="${t("thBusiness")}">${verticalBadge(e.vertical)}</td>
        <td data-label="${t("thCategory")}">${escapeHtml(e.category)}</td>
        <td data-label="${t("thDescription")}">${escapeHtml(e.description)}</td>
        <td data-label="${t("thAmount")}" class="right text-red"><strong>-${formatEuro(e.amount)}</strong></td>
        <td data-label="${t("thActions")}" class="right">
          <button class="action-link delete" onclick="deleteExpense('${e.id}')">${lang === "el" ? "Διαγρ." : "Delete"}</button>
        </td>
      </tr>
    `
    )
    .join("");
}

function renderRenewals() {
  const list = getFilteredContracts()
    .filter((c) => c.status === "Active")
    .map((c) => ({ ...c, d: daysUntil(c.renewalDate) }))
    .sort((a, b) => a.d - b.d);

  document.getElementById("renewalsTableBody").innerHTML = list
    .map((c) => {
      const badgeClass = c.d <= 7 ? "badge-urgent" : c.d <= 30 ? "badge-pending" : "badge-active";
      let windowLabel = lang === "el" ? "> 30 ημέρες" : "> 30 days";
      if (c.d <= 7) {
        windowLabel = lang === "el" ? "🔔 Ειδοποίηση 7 Ημερών" : "🔔 7-Day Alert";
      } else if (c.d <= 30) {
        windowLabel = lang === "el" ? "🗓️ Ειδοποίηση 1 Μήνα (30ημ)" : "🗓️ 1-Month (30d) Alert";
      }

      const dueText =
        c.d < 0
          ? lang === "el" ? `${Math.abs(c.d)}ημ εκπρόθεσμο` : `${Math.abs(c.d)}d overdue`
          : lang === "el" ? `${c.d} ημέρες` : `${c.d} days`;

      const contactInfo = [c.clientContact, c.clientEmail].filter(Boolean).join(" · ") || "—";

      return `
        <tr>
          <td data-label="${t("thDue")}"><span class="badge ${badgeClass}">${dueText}</span></td>
          <td data-label="${t("thAlertWindow")}"><strong>${windowLabel}</strong></td>
          <td data-label="${t("thRenewalDate")}">${escapeHtml(c.renewalDate)}</td>
          <td data-label="${t("thClient")}"><strong>${escapeHtml(c.clientName)}</strong></td>
          <td data-label="${t("thContact")}">${escapeHtml(contactInfo)}</td>
          <td data-label="${t("thAddress")}">${escapeHtml(c.clientAddress || "—")}</td>
          <td data-label="${t("thBusiness")}">${verticalBadge(c.vertical)}</td>
          <td data-label="${t("thProvider")}">${escapeHtml(c.provider)}</td>
        </tr>
      `;
    })
    .join("");
}

// JSON & CSV Backup / Export
function exportJsonBackup() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  downloadFile(blob, `brokerhub-backup-${new Date().toISOString().slice(0, 10)}.json`);
}

function handleJsonImport(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      if (!Array.isArray(parsed.contracts) || !Array.isArray(parsed.expenses)) {
        throw new Error("Invalid backup structure");
      }
      state = {
        alertRecipientEmail: parsed.alertRecipientEmail || state.alertRecipientEmail || "",
        contracts: parsed.contracts,
        expenses: parsed.expenses
      };
      saveState();
      alert(lang === "el" ? "Η επαναφορά ολοκληρώθηκε." : "Backup restored successfully.");
    } catch {
      alert(lang === "el" ? "Μη έγκυρο αρχείο JSON." : "Invalid JSON backup file.");
    }
  };
  reader.readAsText(file);
  e.target.value = "";
}

function exportCsvReport() {
  const rows = [
    ["RecordType", "Date", "Business", "ClientOrCategory", "Email", "Address", "ProviderOrDescription", "Reference", "Status", "AmountEUR"]
  ];

  state.contracts.forEach((c) => {
    rows.push([
      "Contract",
      c.startDate,
      c.vertical,
      c.clientName,
      c.clientEmail || "",
      c.clientAddress || "",
      c.provider,
      c.reference || "",
      `${c.status} (${c.commStatus})`,
      c.commission
    ]);
  });

  state.expenses.forEach((e) => {
    rows.push([
      "Cost",
      e.date,
      e.vertical,
      e.category,
      "",
      "",
      e.description,
      "",
      "Paid",
      -Math.abs(e.amount)
    ]);
  });

  const csv = rows
    .map((r) => r.map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`).join(","))
    .join("\n");

  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
  downloadFile(blob, `brokerhub-report-${new Date().toISOString().slice(0, 10)}.csv`);
}

document.getElementById("exportJsonBtn").addEventListener("click", exportJsonBackup);
document.getElementById("exportJsonBtnMobile").addEventListener("click", exportJsonBackup);
document.getElementById("importJsonInput").addEventListener("change", handleJsonImport);
document.getElementById("importJsonInputMobile").addEventListener("change", handleJsonImport);
document.getElementById("exportCsvBtn").addEventListener("click", exportCsvReport);
document.getElementById("exportCsvBtnMobile").addEventListener("click", exportCsvReport);

function downloadFile(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function renderAll() {
  applyLanguage();
  renderRenewalBanner();
  renderOverview();
  renderContracts();
  renderExpenses();
  renderRenewals();
}

renderAll();
