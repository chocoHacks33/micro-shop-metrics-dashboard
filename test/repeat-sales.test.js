const test = require("node:test");
const assert = require("node:assert/strict");
const { formatCurrency, repeatSales } = require("../app.js");

test("Break out revenue from returning buyers", () => {
  assert.equal(repeatSales([]), formatCurrency(0));
  assert.equal(repeatSales([
    { returning: true, total: 9.5 }, { returning: false, total: 80 },
    { returning: true, total: 2 }
  ]), formatCurrency(11.5));
});
