import { test } from "node:test";
import assert from "node:assert/strict";
import { invoiceTests } from "../lib/invoice-validation.mjs";

for (const [name, check] of invoiceTests) {
  test(name, () => assert.equal(check(), true));
}
