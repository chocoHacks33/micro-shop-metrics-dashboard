const test = require("node:test");
const assert = require("node:assert/strict");
const { formatCurrency, medianSale } = require("../app.js");

test("Compare typical order value with the mean", () => {
  assert.equal(medianSale([]), null);
  assert.equal(medianSale([{ total: 12 }, { total: 2 }, { total: 9 }]), 9);
  assert.equal(medianSale([{ total: 0 }, { total: 5 }]), 2.5);
});
