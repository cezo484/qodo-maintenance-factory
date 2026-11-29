export const ENTRY_STATUSES = ["open", "in-progress", "done"];
export const ENTRY_TYPES = ["inspection", "repair", "preventive", "calibration"];

export function validateEntry(entry) {
  const errors = [];

  if (!entry || typeof entry !== "object") {
    return ["Entry must be an object."];
  }

  if (!String(entry.asset ?? "").trim()) errors.push("Asset is required.");
  if (!String(entry.technician ?? "").trim()) errors.push("Technician is required.");
  if (!ENTRY_TYPES.includes(entry.type)) errors.push("Type is invalid.");
  if (!ENTRY_STATUSES.includes(entry.status)) errors.push("Status is invalid.");

  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(entry.date ?? ""))) {
    errors.push("Date must use YYYY-MM-DD.");
  } else if (Number.isNaN(Date.parse(`${entry.date}T00:00:00Z`))) {
    errors.push("Date is invalid.");
  }

  if (String(entry.notes ?? "").length > 500) {
    errors.push("Notes must be 500 characters or fewer.");
  }

  return errors;
}

export function normalizeEntry(entry) {
  return {
    id: String(entry.id ?? "").trim(),
    asset: String(entry.asset ?? "").trim(),
    date: String(entry.date ?? "").trim(),
    technician: String(entry.technician ?? "").trim(),
    type: String(entry.type ?? "").trim(),
    status: String(entry.status ?? "").trim(),
    notes: String(entry.notes ?? "").trim(),
  };
}

export function filterEntries(entries, { query = "", status = "all" } = {}) {
  const needle = query.trim().toLocaleLowerCase("en-US");

  return entries.filter((entry) => {
    const matchesStatus = status === "all" || entry.status === status;
    const haystack = [entry.asset, entry.technician, entry.type, entry.notes]
      .join(" ")
      .toLocaleLowerCase("en-US");
    return matchesStatus && (!needle || haystack.includes(needle));
  });
}

export function summarizeEntries(entries, today = new Date()) {
  const todayKey = today.toISOString().slice(0, 10);

  return entries.reduce(
    (summary, entry) => {
      summary.total += 1;
      summary[entry.status] = (summary[entry.status] ?? 0) + 1;
      if (entry.status !== "done" && entry.date < todayKey) summary.overdue += 1;
      return summary;
    },
    { total: 0, open: 0, "in-progress": 0, done: 0, overdue: 0 },
  );
}

function csvCell(value) {
  const text = String(value ?? "");
  return /[",\n\r]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

export function entriesToCsv(entries) {
  const header = ["id", "asset", "date", "technician", "type", "status", "notes"];
  const rows = entries.map((entry) => header.map((key) => csvCell(entry[key])).join(","));
  return [header.join(","), ...rows].join("\n");
}

export function sortEntries(entries) {
  return [...entries].sort((a, b) => {
    if (a.date !== b.date) return b.date.localeCompare(a.date);
    return a.asset.localeCompare(b.asset);
  });
}
