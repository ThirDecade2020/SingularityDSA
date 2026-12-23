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
  ["Function",
   'def greet():\n    print("Hello")\ngreet()',
   "Hello"],

  ["Parameter",
   'def greet(name):\n    print(name)\ngreet("Ada")',
   "Ada"],

  ["Return value",
   "def double(x):\n    return x * 2\nprint(double(5))",
   "10"],

  ["Accumulation",
   "numbers = [1, 2, 3, 4]\ntotal = 0\nfor n in numbers:\n    total = total + n\nprint(total)",
   "10"],

  ["Linear search",
   "numbers = [4, 7, 9]\ntarget = 7\nfound = 0\nfor n in numbers:\n    if n == target:\n        found = 1\nprint(found)",
   "1"]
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

console.log(`Problem solving failures: ${failures}`);
process.exitCode = failures ? 1 : 0;
