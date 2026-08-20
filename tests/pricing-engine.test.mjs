import test from "node:test";
import assert from "node:assert/strict";
import { calculateBallpark, formatCurrency } from "../pricing-engine.mjs";

test("calculates the supplied 20 by 22 example", () => {
  const result = calculateBallpark({ width: 20, length: 22, lowRate: 300, highRate: 315 });
  assert.equal(result.area, 440);
  assert.equal(result.lowTotal, 132000);
  assert.equal(result.highTotal, 138600);
});

test("uses default rates", () => {
  const result = calculateBallpark({ width: 10, length: 10 });
  assert.equal(result.lowTotal, 30000);
  assert.equal(result.highTotal, 31500);
});

test("supports a verified area override", () => {
  const result = calculateBallpark({ width: 20, length: 22, areaOverride: 500 });
  assert.equal(result.area, 500);
  assert.equal(result.lowTotal, 150000);
  assert.equal(result.highTotal, 157500);
});

test("rejects a low rate above the high rate", () => {
  assert.throws(
    () => calculateBallpark({ width: 20, length: 22, lowRate: 320, highRate: 300 }),
    /low rate cannot exceed/i,
  );
});

test("formats whole-dollar customer values", () => {
  assert.equal(formatCurrency(132000), "$132,000");
});
