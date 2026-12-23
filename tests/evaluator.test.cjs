const fs = require("node:fs");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const path = require("node:path");

const source = fs.readFileSync(
  path.join(__dirname, "../public/app.js"), "utf8"
);

const boundary = source.indexOf("function runCode()");
assert.ok(boundary > 0, "Evaluator boundary missing");

const context = vm.createContext({});
vm.runInContext(source.slice(0, boundary), context);

const challenges = vm.runInContext("challenges", context);
const evaluate = vm.runInContext("evaluate", context);

for (const [index, challenge] of challenges.entries()) {
  const result = evaluate(challenge.starter);

  if (index === 1) {
    assert.equal(result.output, "");
    assert.equal(result.vars.number, 1);
  } else {
    assert.equal(result.output || "(no output)", challenge.expected);
  }

  console.log("PASS: " + challenge.title);
}

for (const code of [
  'import os',
  'eval("1+1")',
  'print(unknown)',
  'while True:',
  'x = 1'.repeat(501)
]) {
  assert.throws(() => evaluate(code));
}

console.log("PASS: Unsupported code rejected");
console.log(`PASS: ${challenges.length} challenge tests`);
