const fs = require("node:fs");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const path = require("node:path");

const source = fs.readFileSync(
  path.join(__dirname, "../public/app.js"), "utf8"
);

const boundary = source.indexOf("function runCode()");
assert.ok(boundary > 0);

const context = vm.createContext({});
vm.runInContext(source.slice(0, boundary), context);

const evaluate = vm.runInContext("evaluate", context);

const tests = [
  ["Subtraction", "a = 9\nb = 4\nprint(a - b)", "5"],
  ["Multiplication", "a = 3\nb = 4\nprint(a * b)", "12"],
  ["Division", "a = 7\nb = 2\nprint(a / b)", "3.5"],
  ["Modulo", "a = 10\nb = 3\nprint(a % b)", "1"],
  ["Comparison", "a = 8\nb = 5\nprint(a > b)", "True"]
];

let failures = 0;

for (const [name, code, expected] of tests) {
  try {
    assert.equal(evaluate(code).output, expected);
    console.log("PASS: " + name);
  } catch (error) {
    console.log("FAIL: " + name + " — " + error.message);
    failures++;
  }
}

console.log(`Expression failures: ${failures}`);
process.exitCode = failures ? 1 : 0;
