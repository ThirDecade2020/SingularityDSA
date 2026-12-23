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
  ["List",
   "numbers = [1, 2, 3]\nprint(numbers)",
   "[1, 2, 3]"],

  ["Indexing",
   "numbers = [10, 20, 30]\nprint(numbers[1])",
   "20"],

  ["Tuple",
   "point = (3, 4)\nprint(point)",
   "(3, 4)"],

  ["Dictionary",
   'person = {"name": "Ada"}\nprint(person["name"])',
   "Ada"],

  ["Set",
   "numbers = {1, 2, 2, 3}\nprint(len(numbers))",
   "3"]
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

console.log(`Data structure failures: ${failures}`);
process.exitCode = failures ? 1 : 0;
