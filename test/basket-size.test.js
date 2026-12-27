const test = require("node:test");
const assert = require("node:assert/strict");
const { formatCurrency, basketSummary } = require("../app.js");

test("Show units sold and mean basket size", () => {
  assert.equal(basketSummary([]), "No units sold");
  assert.equal(basketSummary([{ items: 1 }, { items: 4 }]), "5 units · 2.5 per order");
});
