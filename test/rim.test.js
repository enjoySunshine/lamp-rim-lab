const test = require("node:test");
const assert = require("node:assert/strict");
const { lineArc } = require("../index.js");
const { point } = require("@turf/helpers");

test("an arc keeps the lamp name and the center", () => {
  const lamp = point([0, 0], { name: "bulb" });
  const arc = lineArc(lamp, 1, 0, 90, { steps: 4 });
  assert.equal(arc.properties.name, "bulb");
  assert.equal(arc.geometry.coordinates.length, 5);
  assert.equal(arc.geometry.coordinates[0].length, 2);
  assert.equal(lamp.geometry.coordinates[0], 0);
  assert.equal(lamp.geometry.coordinates[1], 0);
  assert.equal(lamp.properties.name, "bulb");
});

test("the same bearing comes back to the first point", () => {
  const lamp = point([1, 1], { name: "bulb" });
  const arc = lineArc(lamp, 1, 10, 10, { steps: 4 });
  const first = arc.geometry.coordinates[0];
  const last = arc.geometry.coordinates.at(-1);
  assert.equal(first[0], last[0]);
  assert.equal(first[1], last[1]);
  assert.equal(arc.properties.name, "bulb");
});
