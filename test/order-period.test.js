const test = require("node:test");
const assert = require("node:assert/strict");
const { formatCurrency, orderPeriod } = require("../app.js");

test("Show the actual sales period in the header", () => {
  assert.equal(orderPeriod([]), "No orders recorded");
  const day = { date: "2026-01-02" };
  assert.equal(orderPeriod([day, day]), day.date);
  assert.equal(orderPeriod([day, { date: "2025-12-30" }]), "2025-12-30 to 2026-01-02");
});
