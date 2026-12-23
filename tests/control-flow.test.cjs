const fs = require("node:fs");
const vm = require("node:vm");
const assert = require("node:assert/strict");

const source = fs.readFileSync(
  require("node:path").join(__dirname, "../public/app.js"), "utf8"
);

const boundary = source.indexOf("function runCode()");
assert.ok(boundary > 0);

const context = vm.createContext({});
vm.runInContext(source.slice(0, boundary), context);

const tests = [
  ["If / Else", 'x = 2\nif x > 3:\n    print("High")\nelse:\n    print("Low")', "Low"],
  ["Logical AND", 'x = 5\nif x > 2 and x < 8:\n    print("Inside")', "Inside"],
  ["Logical OR", 'x = 9\nif x < 2 or x > 8:\n    print("Outside")', "Outside"],
  ["For Loop", 'for i in range(3):\n    print(i)', "0\n1\n2"],
  ["While Loop", 'i = 0\nwhile i < 3:\n    print(i)\n    i = i + 1', "0\n1\n2"]
];

let failures = 0;

for (const [name, code, expected] of tests) {
  try {
    context.testCode = code;
    const result = vm.runInContext(
      "evaluate(testCode)", context, { timeout: 500 }
    );
    assert.equal(result.output, expected);
    console.log("PASS: " + name);
  } catch (error) {
    console.log("FAIL: " + name + " — " + error.message);
    failures++;
  }
}

console.log(`Control flow failures: ${failures}`);
process.exitCode = failures ? 1 : 0;
