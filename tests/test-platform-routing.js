const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "../background/background.js"), "utf8")
  .replace(/^import\s+[^\n]+;\s*\r?\n/gm, "");
const context = {
  __PCS_TEST_MODE__: true,
  chrome: { runtime: { onMessage: { addListener() {} } }, storage: { local: { async get() { return {}; } } } },
  console,
  URL,
  Date,
  Promise,
  Set
};
context.globalThis = context;
vm.runInNewContext(source, context);
const { getProblemFolder } = context.__PCS_TEST_HOOKS__;

const algoMaster = getProblemFolder({
  platform: "AlgoMaster",
  problemSlug: "max-consecutive-ones",
  problemTitle: "Max Consecutive Ones",
  mainTopic: "Arrays and Strings Basics",
  subtopic: "Traversal and Counting",
  classificationStatus: "mapped"
});
assert.equal(algoMaster.folder, "AlgoMaster/arrays-and-strings-basics/traversal-and-counting/max-consecutive-ones");

const leetCode = getProblemFolder({
  platform: "LeetCode",
  problemSlug: "two-sum",
  problemTitle: "Two Sum",
  classificationStatus: "unmapped"
});
assert.equal(leetCode.folder, "leetcode/uncategorized/general/two-sum");
assert.match(leetCode.classificationWarning, /No static LeetCode curriculum mapping/);

console.log("Platform routing: existing AlgoMaster layout preserved and future LeetCode folder routing verified.");
