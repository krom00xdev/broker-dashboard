const STORAGE_KEY = "brokerhub_data_v1";

const DEFAULT_DATA = {
  contracts: [
    {
      id: "c-101",
      vertical: "energy",
      status: "Active",
      clientName: "Nikos Papadopoulos",
      clientContact: "+30 694 000 1111",
      provider: "Protergia",
      reference: "EL-99231",
      startDate: "2026-06-01",
      renewalDate: "2026-12-20",
      commission: 110,
      commStatus: "Paid",
      notes: "Residential fixed tariff"
    },
    {
      id: "c-102",
      vertical: "insurance",
      status: "Active",
      clientName: "Maria Konstantinou",
      clientContact: "maria.k@example.com",
      provider: "Allianz",
      reference: "INS-44120",
      startDate: "2026-01-15",
      renewalDate: "2027-01-15",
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

const VIEW_TITLES = {
  overview: "Overview",
  contracts: "Contracts & Clients",
  expenses: "Costs & Expenses",
  renewals: "Renewals",
  backup: "Backup & Export"
};

let state = loadState();
let currentFilter = "all";

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_DATA));
      return structuredClone(DEFAULT_DATA);
    }
    return JSON.parse(raw);
  } catch {
    return structuredClone(DEFAULT_DATA);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  renderAll();
}

function formatEuro(val) {
  return new Intl.NumberFormat("de-DE", {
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
  const target = new Date(dateStr);
  return Math.ceil((target - today) / (1000 * 60 * 60 * 24));
}

function verticalBadge(v) {
  if (v === "energy") return `<span class="badge badge-energy">⚡ Energy</span>`;
  if (v === "insurance") return `<span class="badge badge-insurance">🛡️ Insurance</span>`;
  return `<span class="badge badge-shared">Shared</span>`;
}

// Unified Navigation (Desktop Sidebar + Mobile Bottom Bar)
function switchView(view) {
  document.querySelectorAll(".nav-btn, .bottom-nav-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === view);
  });

  document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
  const targetView = document.getElementById(`view-${view}`);
  if (targetView) targetView.classList.add("active");

  document.getElementById("pageTitle").textContent = VIEW_TITLES[view] || "Overview";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll(".nav-btn, .bottom-nav-btn").forEach((btn) => {
  btn.addEventListener("click", () => switchView(btn.dataset.view));
});

// Business Filter
document.getElementById("verticalFilter").addEventListener("change", (e) => {
  currentFilter = e.target.value;
  renderAll();
});

// Search inputs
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
  document.getElementById("contractModalTitle").textContent = "Add New Contract";
  document.getElementById("cStartDate").valueAsDate = new Date();
  openModal("contractModal");
});

document.getElementById("openExpenseModalBtn").addEventListener("click", () => {
  document.getElementById("expenseForm").reset();
  document.getElementById("eDate").valueAsDate = new Date();
  openModal("expenseModal");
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

// Edit / Delete helpers
window.editContract = function (id) {
  const c = state.contracts.find((item) => item.id === id);
  if (!c) return;
  document.getElementById("contractModalTitle").textContent = "Edit Contract";
  document.getElementById("contractId").value = c.id;
  document.getElementById("cVertical").value = c.vertical;
  document.getElementById("cStatus").value = c.status;
  document.getElementById("cClientName").value = c.clientName;
  document.getElementById("cClientContact").value = c.clientContact;
  document.getElementById("cProvider").value = c.provider;
  document.getElementById("cReference").value = c.reference;
  document.getElementById("cStartDate").value = c.startDate;
  document.getElementById("cRenewalDate").value = c.renewalDate;
  document.getElementById("cCommission").value = c.commission;
  document.getElementById("cCommStatus").value = c.commStatus;
  document.getElementById("cNotes").value = c.notes;
  openModal("contractModal");
};

window.deleteContract = function (id) {
  if (!confirm("Delete this contract?")) return;
  state.contracts = state.contracts.filter((c) => c.id !== id);
  saveState();
};

window.deleteExpense = function (id) {
  if (!confirm("Delete this expense?")) return;
  state.expenses = state.expenses.filter((e) => e.id !== id);
  saveState();
};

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
  document.getElementById("kpiContractSplit").textContent = `${energyCount} Energy · ${insCount} Insurance`;
  document.getElementById("kpiRevenue").textContent = formatEuro(totalRev);
  document.getElementById("kpiPendingComm").textContent = `${formatEuro(pendingRev)} pending`;
  document.getElementById("kpiExpenses").textContent = formatEuro(totalExp);
  document.getElementById("kpiExpenseCount").textContent = `${expenses.length} costs`;

  const profitEl = document.getElementById("kpiProfit");
  profitEl.textContent = formatEuro(netProfit);
  profitEl.className = `kpi-value ${netProfit >= 0 ? "text-green" : "text-red"}`;
  document.getElementById("kpiMargin").textContent = `Margin: ${margin}%`;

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
        <strong>⚡ Energy Brokerage</strong>
        <div class="kpi-sub">Direct costs: ${formatEuro(eCost)}</div>
      </div>
      <strong class="text-green">${formatEuro(eRev)}</strong>
    </div>
    <div class="breakdown-item">
      <div>
        <strong>🛡️ Insurance Brokerage</strong>
        <div class="kpi-sub">Direct costs: ${formatEuro(iCost)}</div>
      </div>
      <strong class="text-green">${formatEuro(iRev)}</strong>
    </div>
    <div class="breakdown-item">
      <div>
        <strong>🏢 Shared Overhead</strong>
        <div class="kpi-sub">Office, admin, shared tools</div>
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
              <span class="badge ${d <= 14 ? "badge-urgent" : "badge-pending"}">${d}d left</span>
            </div>
          `;
        })
        .join("")
    : `<p class="kpi-sub">No active contracts expiring in the next 45 days.</p>`;

  const feed = [
    ...contracts.map((c) => ({
      date: c.startDate,
      vertical: c.vertical,
      type: "Commission",
      title: c.clientName,
      sub: c.provider,
      amount: c.commission,
      positive: true
    })),
    ...expenses.map((e) => ({
      date: e.date,
      vertical: e.vertical,
      type: "Cost",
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
        <td data-label="Date">${escapeHtml(item.date)}</td>
        <td data-label="Business">${verticalBadge(item.vertical)}</td>
        <td data-label="Type">${item.type}</td>
        <td data-label="Client / Item"><strong>${escapeHtml(item.title)}</strong></td>
        <td data-label="Provider / Cat.">${escapeHtml(item.sub)}</td>
        <td data-label="Amount" class="right ${item.positive ? "text-green" : "text-red"}">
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
      c.provider.toLowerCase().includes(q) ||
      (c.reference || "").toLowerCase().includes(q)
  );

  document.getElementById("contractsTableBody").innerHTML = list
    .map(
      (c) => `
      <tr>
        <td data-label="Client">
          <div>
            <strong>${escapeHtml(c.clientName)}</strong>
            <div class="kpi-sub">${escapeHtml(c.clientContact)}</div>
          </div>
        </td>
        <td data-label="Business">${verticalBadge(c.vertical)}</td>
        <td data-label="Provider">${escapeHtml(c.provider)}</td>
        <td data-label="Contract #">${escapeHtml(c.reference || "—")}</td>
        <td data-label="Renewal">${escapeHtml(c.renewalDate)}</td>
        <td data-label="Status"><span class="badge badge-${c.status.toLowerCase()}">${escapeHtml(c.status)}</span></td>
        <td data-label="Commission">
          <div>
            <strong>${formatEuro(c.commission)}</strong>
            <div class="kpi-sub">${escapeHtml(c.commStatus)}</div>
          </div>
        </td>
        <td data-label="Actions" class="right">
          <div>
            <button class="action-link" onclick="editContract('${c.id}')">Edit</button>
            <button class="action-link delete" onclick="deleteContract('${c.id}')">Delete</button>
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
        <td data-label="Date">${escapeHtml(e.date)}</td>
        <td data-label="Business">${verticalBadge(e.vertical)}</td>
        <td data-label="Category">${escapeHtml(e.category)}</td>
        <td data-label="Description">${escapeHtml(e.description)}</td>
        <td data-label="Amount" class="right text-red"><strong>-${formatEuro(e.amount)}</strong></td>
        <td data-label="Actions" class="right">
          <button class="action-link delete" onclick="deleteExpense('${e.id}')">Delete</button>
        </td>
      </tr>
    `
    )
    .join("");
}

function renderRenewals() {
  const list = getFilteredContracts()
    .filter((c) => c.status === "Active")
    .sort((a, b) => new Date(a.renewalDate) - new Date(b.renewalDate));

  document.getElementById("renewalsTableBody").innerHTML = list
    .map((c) => {
      const d = daysUntil(c.renewalDate);
      const badgeClass = d <= 15 ? "badge-urgent" : d <= 45 ? "badge-pending" : "badge-active";
      return `
        <tr>
          <td data-label="Due"><span class="badge ${badgeClass}">${d < 0 ? `${Math.abs(d)}d overdue` : `${d} days`}</span></td>
          <td data-label="Renewal Date"><strong>${escapeHtml(c.renewalDate)}</strong></td>
          <td data-label="Client">${escapeHtml(c.clientName)}</td>
          <td data-label="Contact">${escapeHtml(c.clientContact || "—")}</td>
          <td data-label="Business">${verticalBadge(c.vertical)}</td>
          <td data-label="Provider">${escapeHtml(c.provider)}</td>
          <td data-label="Contract #">${escapeHtml(c.reference || "—")}</td>
        </tr>
      `;
    })
    .join("");
}

// JSON & CSV Backup / Export (Wired for both Desktop & Mobile buttons)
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
      state = parsed;
      saveState();
      alert("Backup restored successfully.");
    } catch {
      alert("Invalid JSON backup file.");
    }
  };
  reader.readAsText(file);
  e.target.value = "";
}

function exportCsvReport() {
  const rows = [
    ["RecordType", "Date", "Business", "ClientOrCategory", "ProviderOrDescription", "Reference", "Status", "AmountEUR"]
  ];

  state.contracts.forEach((c) => {
    rows.push([
      "Contract",
      c.startDate,
      c.vertical,
      c.clientName,
      c.provider,
      c.reference,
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
      e.description,
      "",
      "Paid",
      -Math.abs(e.amount)
    ]);
  });

  const csv = rows
    .map((r) => r.map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`).join(","))
    .join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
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
  renderOverview();
  renderContracts();
  renderExpenses();
  renderRenewals();
}

renderAll();
