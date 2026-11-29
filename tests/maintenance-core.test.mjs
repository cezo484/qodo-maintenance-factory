import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

import {
  entriesToCsv,
  filterEntries,
  normalizeEntry,
  sortEntries,
  summarizeEntries,
  validateEntry,
} from "../maintenance-core.js";

const validEntry = {
  id: "entry-1",
  asset: "Air Compressor AC-01",
  date: "2026-11-29",
  technician: "Maintenance Team",
  type: "inspection",
  status: "open",
  notes: "Check pressure.",
};

test("valid entries pass validation", () => {
  assert.deepEqual(validateEntry(validEntry), []);
});

test("invalid entries report all blocking problems", () => {
  const errors = validateEntry({ ...validEntry, asset: "", type: "unknown", date: "29/11/2026" });
  assert.equal(errors.length, 3);
});

test("normalization trims user text", () => {
  assert.equal(normalizeEntry({ ...validEntry, asset: "  Pump  " }).asset, "Pump");
});

test("filtering matches status and search text", () => {
  const entries = [
    validEntry,
    { ...validEntry, id: "entry-2", asset: "Cooling Pump", status: "done", notes: "Seal replaced." },
  ];
  assert.deepEqual(filterEntries(entries, { query: "seal", status: "done" }).map((entry) => entry.id), ["entry-2"]);
});

test("summary counts overdue unfinished work", () => {
  const summary = summarizeEntries(
    [
      { ...validEntry, date: "2026-11-28", status: "open" },
      { ...validEntry, id: "entry-2", date: "2026-11-28", status: "done" },
    ],
    new Date("2026-11-29T00:00:00Z"),
  );
  assert.equal(summary.overdue, 1);
  assert.equal(summary.done, 1);
});

test("CSV export escapes commas and quotes", () => {
  const csv = entriesToCsv([{ ...validEntry, notes: 'Checked "A", then B.' }]);
  assert.match(csv, /"Checked ""A"", then B\."/);
});

test("sorting puts newest entries first", () => {
  const sorted = sortEntries([
    { ...validEntry, id: "old", date: "2026-11-20" },
    { ...validEntry, id: "new", date: "2026-11-29" },
  ]);
  assert.equal(sorted[0].id, "new");
});

test("sample data matches the entry schema", async () => {
  const samples = JSON.parse(await readFile(new URL("../data/sample-entries.json", import.meta.url), "utf8"));
  assert.ok(samples.length >= 3);
  for (const sample of samples) assert.deepEqual(validateEntry(sample), []);
});
