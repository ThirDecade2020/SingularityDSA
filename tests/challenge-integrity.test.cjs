const fs = require("node:fs");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const path = require("node:path");

const source = fs.readFileSync(
  path.join(__dirname, "../public/app.js"), "utf8"
);

const start = source.indexOf("function runCode()");
const end = source.indexOf("\n}", start);

assert.ok(start > 0 && end > start, "runCode boundary missing");

const elements = {
  "code-editor": { value: "" },
  "code-output": { textContent: "" }
};

const context = vm.createContext({
  document: { getElementById: id => elements[id] }
});

vm.runInContext(source.slice(0, end + 2), context);

vm.runInContext(`
  renderChallenges = () => {};
  pauseTimer = () => {};
`, context);

function check(index, code) {
  elements["code-editor"].value = code;
  elements["code-output"].textContent = "";

  return vm.runInContext(`
    completed.clear();
    currentChallenge = ${index};
    runCode();
    completed.has(currentChallenge);
  `, context);
}

const challenges = vm.runInContext("challenges", context);

for (const [index, challenge] of challenges.entries()) {
  assert.equal(check(index, challenge.starter), true);
  console.log("PASS: " + challenge.title);
}

const shortcuts = [
  [2, "print(1)", "Variable required"],
  [3, "print(5)", "Addition required"],
  [4, 'print("Greater")', "Conditional required"]
];

let failures = 0;

for (const [index, code, description] of shortcuts) {
  if (check(index, code)) {
    console.log("FAIL: " + description);
    failures++;
  } else {
    console.log("PASS: " + description);
  }
}

console.log(`Integrity failures: ${failures}`);
process.exitCode = failures ? 1 : 0;
