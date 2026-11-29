import {
  entriesToCsv,
  filterEntries,
  normalizeEntry,
  sortEntries,
  summarizeEntries,
  validateEntry,
} from "./maintenance-core.js";

const STORAGE_KEY = "maintenance-factory-log-v1";
const form = document.querySelector("#entry-form");
const entriesRoot = document.querySelector("#entries");
const emptyState = document.querySelector("#empty-state");
const formError = document.querySelector("#form-error");
const searchInput = document.querySelector("#search");
const statusFilter = document.querySelector("#status-filter");

let entries = [];

function saveEntries() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

async function loadEntries() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed.map(normalizeEntry);
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }

  const response = await fetch("data/sample-entries.json");
  const samples = await response.json();
  return samples.map(normalizeEntry);
}

function download(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function renderSummary() {
  const summary = summarizeEntries(entries);
  document.querySelector("#summary-total").textContent = summary.total;
  document.querySelector("#summary-open").textContent = summary.open;
  document.querySelector("#summary-progress").textContent = summary["in-progress"];
  document.querySelector("#summary-overdue").textContent = summary.overdue;
}

function entryCard(entry) {
  const article = document.createElement("article");
  article.className = "entry-card";

  const title = document.createElement("h3");
  title.textContent = entry.asset;

  const meta = document.createElement("p");
  meta.className = "meta";
  meta.textContent = `${entry.date} · ${entry.type} · ${entry.status} · ${entry.technician}`;

  const notes = document.createElement("p");
  notes.textContent = entry.notes || "No notes.";

  const controls = document.createElement("div");
  controls.className = "card-actions";

  const statusSelect = document.createElement("select");
  statusSelect.setAttribute("aria-label", `Status for ${entry.asset}`);
  for (const status of ["open", "in-progress", "done"]) {
    const option = document.createElement("option");
    option.value = status;
    option.textContent = status;
    option.selected = status === entry.status;
    statusSelect.append(option);
  }
  statusSelect.addEventListener("change", () => {
    entry.status = statusSelect.value;
    saveEntries();
    render();
  });

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.textContent = "Delete";
  deleteButton.addEventListener("click", () => {
    entries = entries.filter((item) => item.id !== entry.id);
    saveEntries();
    render();
  });

  controls.append(statusSelect, deleteButton);
  article.append(title, meta, notes, controls);
  return article;
}

function render() {
  renderSummary();
  const visible = sortEntries(
    filterEntries(entries, { query: searchInput.value, status: statusFilter.value }),
  );
  entriesRoot.replaceChildren(...visible.map(entryCard));
  emptyState.hidden = visible.length > 0;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const entry = normalizeEntry({
    id: crypto.randomUUID(),
    asset: data.get("asset"),
    date: data.get("date"),
    technician: data.get("technician"),
    type: data.get("type"),
    status: data.get("status"),
    notes: data.get("notes"),
  });

  const errors = validateEntry(entry);
  if (errors.length) {
    formError.textContent = errors.join(" ");
    return;
  }

  formError.textContent = "";
  entries.push(entry);
  saveEntries();
  form.reset();
  form.elements.date.value = new Date().toISOString().slice(0, 10);
  render();
});

searchInput.addEventListener("input", render);
statusFilter.addEventListener("change", render);

document.querySelector("#export-json").addEventListener("click", () => {
  download("maintenance-log.json", JSON.stringify(sortEntries(entries), null, 2), "application/json");
});

document.querySelector("#export-csv").addEventListener("click", () => {
  download("maintenance-log.csv", entriesToCsv(sortEntries(entries)), "text/csv");
});

document.querySelector("#reset-demo").addEventListener("click", async () => {
  localStorage.removeItem(STORAGE_KEY);
  entries = await loadEntries();
  saveEntries();
  render();
});

form.elements.date.value = new Date().toISOString().slice(0, 10);
entries = await loadEntries();
saveEntries();
render();
