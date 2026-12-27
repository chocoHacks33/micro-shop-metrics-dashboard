const test = require("node:test");
const assert = require("node:assert/strict");
const { formatCurrency, unitPrice } = require("../app.js");

test("Show blended price per item on each order", () => {
  assert.equal(unitPrice({ items: 0, total: 30 }), "—");
  assert.equal(unitPrice({ items: 3, total: 10 }), formatCurrency(3.33));
  assert.equal(unitPrice({ items: 2, total: 0 }), formatCurrency(0));
});
