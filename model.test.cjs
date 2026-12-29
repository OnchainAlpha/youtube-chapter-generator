const test = require("node:test");
const assert = require("node:assert/strict");
const { makeChapters } = require("./model.js");
test("sorts and cleans rough notes, retaining an explicit opener", () => {
  assert.deepEqual(makeChapters("1:20 — Two\r\n[0:00]   One\n"), ["00:00 One", "01:20 Two"]);
});
test("handles hours, empty input and optional intros", () => {
  assert.deepEqual(makeChapters("61:02 Details"), ["00:00 Introduction", "1:01:02 Details"]);
  assert.deepEqual(makeChapters("01:01:02 X", false), ["1:01:02 X"]);
  assert.deepEqual(makeChapters(""), []);
});
test("rejects duplicate starts and bad time fields", () => {
  assert.throws(() => makeChapters("0:00 A\n00:00 B"), /Duplicate/);
  for (const line of ["1:03:70 X", "0:60 Name", "no time", "1:00 -", "1:10"])
    assert.throws(() => makeChapters(line), /line 1|Line 1/);
});
