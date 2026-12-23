"use strict";

const steps = [
  ["Requirements & Constraints", "Understand exactly what the program must accomplish. Identify the required input, output, and restrictions."],
  ["Data Structures & Algorithms", "Identify the information to store and the operations required. Choose the simplest correct approach."],
  ["Tests & Edge Cases", "Define the expected result before writing the implementation. Consider at least one variation."],
  ["Pseudocode", "Explain the solution in plain language before translating it into Python."],
  ["Implement Python Code", "Write the smallest correct program. Understand each statement rather than memorizing it."],
  ["Execute Tests", "Run your implementation and compare its output with the expected result."],
  ["Break & Debug", "Change one detail, observe what happens, and explain the result. Restore the correct solution afterward."],
  ["Time & Space Complexity", "Explain how execution time and memory requirements change as the problem grows."],
  ["Syntax Line by Line", "Explain every identifier, operator, expression, and statement in your solution."],
  ["Reinforce Through Repetition", "Reproduce the correct solution three times without copying it."]
];

const categories = [
  { id: "foundations", title: "Foundations" },
  { id: "expressions", title: "Data & Expressions" },
  { id: "control", title: "Control Flow" },
  { id: "structures", title: "Data Structures" },
  { id: "problems", title: "Problem Solving" }
];

const challenges = [
  {
    category: "foundations",
    title: "Print a Value",
    description: "Display Hello using Python's print function.",
    starter: 'print("Hello")',
    expected: "Hello",
    concept: "Output",
    pseudocode: "Display the text Hello.",
    complexity: "O(1) time and O(1) auxiliary space for this fixed output."
  },
  {
    category: "foundations",
    title: "Store an Integer",
    description: "Assign the integer 1 to a variable named number. This challenge checks stored state, not printed output.",
    starter: "number = 1",
    expected: "(no output)",
    concept: "Variables",
    pseudocode: "Create a variable named number and assign it the value 1.",
    complexity: "O(1) time and O(1) space."
  },
  {
    category: "foundations",
    title: "Print a Variable",
    description: "Store 1 in number, then print its value.",
    starter: "number = 1\nprint(number)",
    expected: "1",
    concept: "State and output",
    pseudocode: "Store 1 in number. Display number.",
    complexity: "O(1) time and O(1) space."
  },
  {
    category: "foundations",
    title: "Add Two Numbers",
    description: "Store 2 in a and 3 in b. Print their sum.",
    starter: "a = 2\nb = 3\nprint(a + b)",
    expected: "5",
    concept: "Arithmetic",
    pseudocode: "Store two integers. Add them. Display the sum.",
    complexity: "O(1) time and O(1) space."
  },
  {
    category: "foundations",
    title: "Make a Decision",
    description: 'Store 5 in number. Print Greater when number is greater than 3.',
    starter: 'number = 5\nif number > 3:\n    print("Greater")',
    expected: "Greater",
    concept: "Conditionals",
    pseudocode: "Store 5. If it is greater than 3, display Greater.",
    complexity: "O(1) time and O(1) space."
  },
  {
    "category": "expressions",
    "title": "Subtract Two Numbers",
    "description": "Store 9 in a and 4 in b. Subtract b from a and print the result directly using the - operator.",
    "starter": "a = 9\nb = 4\nprint(a - b)",
    "expected": "5",
    "concept": "Subtraction",
    "pseudocode": "Store 9 in a. Store 4 in b. Calculate the difference between a and b. Display the result.",
    "complexity": "O(1) time and O(1) auxiliary space for these fixed inputs.",
    "operation": "-",
    "operands": [
      9,
      4
    ]
  },
  {
    "category": "expressions",
    "title": "Multiply Two Numbers",
    "description": "Store 3 in a and 4 in b. Multiply a by b and print the result directly using the * operator.",
    "starter": "a = 3\nb = 4\nprint(a * b)",
    "expected": "12",
    "concept": "Multiplication",
    "pseudocode": "Store 3 in a. Store 4 in b. Calculate the product of a and b. Display the result.",
    "complexity": "O(1) time and O(1) auxiliary space for these fixed inputs.",
    "operation": "*",
    "operands": [
      3,
      4
    ]
  },
  {
    "category": "expressions",
    "title": "Divide Two Numbers",
    "description": "Store 7 in a and 2 in b. Divide a by b and print the result directly using the / operator.",
    "starter": "a = 7\nb = 2\nprint(a / b)",
    "expected": "3.5",
    "concept": "Division",
    "pseudocode": "Store 7 in a. Store 2 in b. Calculate the quotient of a and b. Display the result.",
    "complexity": "O(1) time and O(1) auxiliary space for these fixed inputs.",
    "operation": "/",
    "operands": [
      7,
      2
    ]
  },
  {
    "category": "expressions",
    "title": "Find the Remainder",
    "description": "Store 10 in a and 3 in b. Calculate the remainder when a is divided by b and print the result directly using the % operator.",
    "starter": "a = 10\nb = 3\nprint(a % b)",
    "expected": "1",
    "concept": "Modulo",
    "pseudocode": "Store 10 in a. Store 3 in b. Use modulo to obtain the remainder. Display the result.",
    "complexity": "O(1) time and O(1) auxiliary space for these fixed inputs.",
    "operation": "%",
    "operands": [
      10,
      3
    ]
  },
  {
    "category": "expressions",
    "title": "Compare Two Numbers",
    "description": "Store 8 in a and 5 in b. Determine whether a is greater than b and print the result directly using the > operator.",
    "starter": "a = 8\nb = 5\nprint(a > b)",
    "expected": "True",
    "concept": "Boolean comparison",
    "pseudocode": "Store 8 in a. Store 5 in b. Compare a with b to produce a Boolean value. Display the result.",
    "complexity": "O(1) time and O(1) auxiliary space for these fixed inputs.",
    "operation": ">",
    "operands": [
      8,
      5
    ]
  },
  {
    "title": "Choose a Branch",
    "description": "Store 2 in x. Use if x > 3 to print High, otherwise use else to print Low.",
    "starter": "x = 2\nif x > 3:\n    print(\"High\")\nelse:\n    print(\"Low\")",
    "expected": "Low",
    "concept": "If / Else",
    "pseudocode": "Store 2. Check whether it exceeds 3. Display High if true, otherwise Low.",
    "complexity": "O(1) time and O(1) auxiliary space.",
    "rule": "branch",
    "category": "control"
  },
  {
    "title": "Check Two Conditions",
    "description": "Store 5 in x. Use and to print Inside when x is greater than 2 and less than 8.",
    "starter": "x = 5\nif x > 2 and x < 8:\n    print(\"Inside\")",
    "expected": "Inside",
    "concept": "Logical AND",
    "pseudocode": "Check both boundaries. Display Inside only when both comparisons are true.",
    "complexity": "O(1) time and O(1) auxiliary space.",
    "rule": "and",
    "category": "control"
  },
  {
    "title": "Check Either Condition",
    "description": "Store 9 in x. Use or to print Outside when x is less than 2 or greater than 8.",
    "starter": "x = 9\nif x < 2 or x > 8:\n    print(\"Outside\")",
    "expected": "Outside",
    "concept": "Logical OR",
    "pseudocode": "Check each boundary. Display Outside when either comparison is true.",
    "complexity": "O(1) time and O(1) auxiliary space.",
    "rule": "or",
    "category": "control"
  },
  {
    "title": "Repeat with For",
    "description": "Use a for loop with range(3) to print i from 0 through 2, one number per line.",
    "starter": "for i in range(3):\n    print(i)",
    "expected": "0\n1\n2",
    "concept": "For loops",
    "pseudocode": "Visit each integer from zero up to, but excluding, three. Display each integer.",
    "complexity": "O(n) time for n iterations and O(1) auxiliary space excluding output.",
    "rule": "for",
    "category": "control"
  },
  {
    "title": "Repeat with While",
    "description": "Start i at 0. While i is less than 3, print i and increase it by 1.",
    "starter": "i = 0\nwhile i < 3:\n    print(i)\n    i = i + 1",
    "expected": "0\n1\n2",
    "concept": "While loops",
    "pseudocode": "Initialize the counter. Check the condition, display the counter, increment it and repeat.",
    "complexity": "O(n) time for n iterations and O(1) auxiliary space excluding output.",
    "rule": "while",
    "category": "control"
  },
  {
    "title": "Create a List",
    "description": "Create a list named numbers containing 1, 2 and 3 in order. Print the list.",
    "starter": "numbers = [1, 2, 3]\nprint(numbers)",
    "expected": "[1, 2, 3]",
    "concept": "Lists",
    "pseudocode": "Store three integers in an ordered list. Display the entire list.",
    "complexity": "O(n) time and O(n) storage for n elements.",
    "rule": "list",
    "category": "structures"
  },
  {
    "title": "Access a List Element",
    "description": "Store 10, 20 and 30 in a list named numbers. Print the second element using index 1.",
    "starter": "numbers = [10, 20, 30]\nprint(numbers[1])",
    "expected": "20",
    "concept": "Zero-based indexing",
    "pseudocode": "Create the list. Access position 1 because indexing begins at zero. Display its value.",
    "complexity": "O(1) element access and O(n) storage for the list.",
    "rule": "index",
    "category": "structures"
  },
  {
    "title": "Create a Tuple",
    "description": "Create a tuple named point containing coordinates 3 and 4. Print the tuple.",
    "starter": "point = (3, 4)\nprint(point)",
    "expected": "(3, 4)",
    "concept": "Tuples and immutability",
    "pseudocode": "Store two coordinates together in a tuple. Display the pair.",
    "complexity": "O(1) time and space for this fixed pair.",
    "rule": "tuple",
    "category": "structures"
  },
  {
    "title": "Retrieve a Dictionary Value",
    "description": "Create a dictionary named person with the key name and value Ada. Print the value using its key.",
    "starter": "person = {\"name\": \"Ada\"}\nprint(person[\"name\"])",
    "expected": "Ada",
    "concept": "Dictionary key-value lookup",
    "pseudocode": "Associate the key name with Ada. Retrieve and display the associated value.",
    "complexity": "O(1) average lookup time and O(n) dictionary storage.",
    "rule": "dictionary",
    "category": "structures"
  },
  {
    "title": "Remove Duplicates with a Set",
    "description": "Create a set named numbers using the values 1, 2, 2 and 3. Print its length using len().",
    "starter": "numbers = {1, 2, 2, 3}\nprint(len(numbers))",
    "expected": "3",
    "concept": "Sets and unique elements",
    "pseudocode": "Insert four values into a set. Duplicate values collapse into one entry. Display the number of unique elements.",
    "complexity": "O(n) average construction time and O(n) worst-case storage.",
    "rule": "set",
    "category": "structures"
  },
  {
    "title": "Define a Function",
    "description": "Define a function named greet that prints Hello. Call greet once.",
    "starter": "def greet():\n    print(\"Hello\")\ngreet()",
    "expected": "Hello",
    "concept": "Function definition and invocation",
    "pseudocode": "Define a reusable greeting procedure. Call it once to display Hello.",
    "complexity": "O(1) time and O(1) auxiliary space for this fixed greeting.",
    "rule": "function",
    "category": "problems"
  },
  {
    "title": "Pass a Parameter",
    "description": "Define greet with a parameter named name. Print that parameter and call greet with Ada.",
    "starter": "def greet(name):\n    print(name)\ngreet(\"Ada\")",
    "expected": "Ada",
    "concept": "Parameters and arguments",
    "pseudocode": "Define a procedure that accepts a name. Pass Ada as the argument and display it.",
    "complexity": "O(n) output time for a name of length n and O(1) auxiliary space.",
    "rule": "parameter",
    "category": "problems"
  },
  {
    "title": "Return a Value",
    "description": "Define double(x) to return x multiplied by 2. Print double(5) directly.",
    "starter": "def double(x):\n    return x * 2\nprint(double(5))",
    "expected": "10",
    "concept": "Return values",
    "pseudocode": "Accept a number, multiply it by two, return the result and display it.",
    "complexity": "O(1) time and O(1) auxiliary space for fixed-size numbers.",
    "rule": "return",
    "category": "problems"
  },
  {
    "title": "Accumulate a Sum",
    "description": "Store [1, 2, 3, 4] in numbers. Initialize total to 0. Use a for loop with n to add each value to total. Print total.",
    "starter": "numbers = [1, 2, 3, 4]\ntotal = 0\nfor n in numbers:\n    total = total + n\nprint(total)",
    "expected": "10",
    "concept": "Accumulation",
    "pseudocode": "Start with zero. Visit every number and add it to the running total. Display the final sum.",
    "complexity": "O(n) time and O(1) auxiliary space excluding the input list.",
    "rule": "accumulate",
    "category": "problems"
  },
  {
    "title": "Perform a Linear Search",
    "description": "Store [4, 7, 9] in numbers. Set target to 7 and found to 0. Loop through each n, setting found to 1 when n equals target. Print found.",
    "starter": "numbers = [4, 7, 9]\ntarget = 7\nfound = 0\nfor n in numbers:\n    if n == target:\n        found = 1\nprint(found)",
    "expected": "1",
    "concept": "Linear search",
    "pseudocode": "Assume the target is absent. Examine every element. Record a match when found. Display whether the target exists.",
    "complexity": "O(n) time because this implementation examines every element. O(1) auxiliary space excluding the input list.",
    "rule": "search",
    "category": "problems"
  }
];

const $ = (id) => document.getElementById(id);
let currentChallenge = 0;
let currentStep = 0;
let remaining = 900;
let running = false;
let interval = null;
let deadline = 0;
const completed = new Set();
const drafts = challenges.map(c => c.starter);
let editorInitialized = false;
const responses = challenges.map(() => Array(steps.length).fill(""));
const responseChecks = challenges.map(() => Array(steps.length).fill(false));

function saveResponse() {
  responses[currentChallenge][currentStep] = $("step-response").value;
}

function restoreResponse() {
  $("step-response").value = responses[currentChallenge][currentStep];
  $("response-feedback").textContent =
    responseChecks[currentChallenge][currentStep]
      ? "Explanation submitted. Technical correctness not yet assessed."
      : "Write your explanation before continuing.";
}

function renderChallenges() {
  const list = $("challenge-list");

  for (const category of categories) {
    const entries = challenges
      .map((challenge, index) => ({ challenge, index }))
      .filter(entry => entry.challenge.category === category.id);

    if (!entries.length) continue;

    let group = document.getElementById(`category-${category.id}`);

    if (!group) {
      group = document.createElement("details");
      group.id = `category-${category.id}`;
      group.className = "challenge-category";
      group.open = entries.some(entry => entry.index === currentChallenge);

      const summary = document.createElement("summary");
      summary.className = "category-heading";

      const title = document.createElement("span");
      title.textContent = category.title;

      const progress = document.createElement("span");
      progress.className = "category-progress";

      summary.append(title, progress);
      group.append(summary);

      const items = document.createElement("div");
      items.className = "category-items";

      for (const { challenge, index } of entries) {
        const button = document.createElement("button");
        button.type = "button";
        button.dataset.index = String(index);
        button.addEventListener("click", () => selectChallenge(index));
        items.append(button);
      }

      group.append(items);
      list.append(group);
    }

    const done = entries.filter(entry => completed.has(entry.index)).length;

    group.querySelector(".category-progress").textContent =
      `${done} / ${entries.length}`;

    for (const button of group.querySelectorAll("button")) {
      const index = Number(button.dataset.index);
      const active = index === currentChallenge;
      const prefix = completed.has(index)
        ? "✓"
        : String(index + 1).padStart(2, "0");

      button.className = active ? "active" : "";
      button.setAttribute("aria-current", active ? "step" : "false");
      button.textContent = `${prefix}  ${challenges[index].title}`;
    }
  }
}

function renderStep() {
  const challenge = challenges[currentChallenge];
  const [title, description] = steps[currentStep];
  const details = [
    `Goal: ${challenge.description}\nExpected result: ${challenge.expected}`,
    `Core concept: ${challenge.concept}\nUse only the operations necessary for this challenge.`,
    `Expected result: ${challenge.expected}\nTry a different value or expression and predict what should happen.`,
    challenge.pseudocode,
    "Write or modify the Python code in the editor. Explain what each line does.",
    "Select Run Code. Compare the feedback with the expected result.",
    "Introduce a small error or change. Run again, explain the feedback, then restore the solution.",
    challenge.complexity,
    `Explain the syntax of this example:\n${challenge.starter}`,
    "Close or clear your solution and reproduce it three times from memory. Run each attempt."
  ];
  $("step-counter").textContent = `${String(currentStep + 1).padStart(2, "0")} / 10`;
  $("step-status").textContent = `STEP ${String(currentStep + 1).padStart(2, "0")}`;
  $("step-title").textContent = title;
  $("step-content").textContent = `${description}\n\n${details[currentStep]}`;
  $("previous-step").disabled = currentStep === 0;
  $("next-step").disabled = currentStep === steps.length - 1;
  restoreResponse();
}

function selectChallenge(index) {
  saveResponse();
  if (editorInitialized) {
    drafts[currentChallenge] = $("code-editor").value;
  }
  currentChallenge = index;
  currentStep = 0;
  $("challenge-title").textContent = challenges[index].title;
  $("challenge-description").textContent = challenges[index].description;
  $("code-editor").value = drafts[index];
  editorInitialized = true;
  $("code-output").textContent = "Ready to begin.";
  resetTimer();
  renderChallenges();
  renderStep();
}

function updateTimer() {
  const minutes = Math.floor(remaining / 60);
  const seconds = remaining % 60;
  $("timer-display").textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  $("timer-display").style.color = remaining <= 60 ? "#ff8e9a" : "";
}

function pauseTimer() {
  if (running) {
    remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
  }
  running = false;
  clearInterval(interval);
  interval = null;
  updateTimer();
}

function resetTimer() {
  pauseTimer();
  remaining = 900;
  updateTimer();
}

function tick() {
  remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
  updateTimer();
  if (remaining === 0) {
    pauseTimer();
    $("code-output").textContent = "Time expired. You can continue learning and running code.";
  }
}

function startTimer() {
  if (running || $("untimed-mode").checked || remaining === 0) return;
  running = true;
  deadline = Date.now() + remaining * 1000;
  interval = setInterval(tick, 250);
  tick();
}

/*
 * Restricted learning evaluator:
 * - Supports integer assignments, print(), addition, and one if comparison.
 * - Does not execute Python or JavaScript supplied by the learner.
 * - Does not claim to implement general Python semantics.
 */
function evaluate(source) {
  const lines = source.replace(/\r\n?/g, "\n").split("\n");
  let vars = Object.create(null);
  const output = [];
  const trace = [];
  let floatVariables = new Set();
  const functions = new Map();
  let activeFunction = null;
  let functionCalls = 0;

  function isFloatExpression(expression) {
    const expr = expression.trim();

    if (floatVariables.has(expr)) return true;

    const match = expr.match(
      /^([a-zA-Z_]\w*|-?\d+)\s*([+*%\/-])\s*([a-zA-Z_]\w*|-?\d+)$/
    );

    return Boolean(match && (
      match[2] === "/" ||
      floatVariables.has(match[1]) ||
      floatVariables.has(match[3])
    ));
  }
  let conditionExpression = null;
  let statements = 0;
  let loopIterations = 0;

  function guardLoop() {
    loopIterations++;
    if (loopIterations > 100) {
      throw new Error("Limit: 100 loop iterations.");
    }
  }

  const tuples = new WeakSet();

  function parseCollection(expr) {
    const opening = expr[0];
    const closing = { "[": "]", "(": ")", "{": "}" };

    if (!expr.endsWith(closing[opening])) {
      throw new Error("Mismatched collection brackets.");
    }

    const body = expr.slice(1, -1).trim();
    const tokens = [];
    const pattern = /\s*(-?\d+|"[^"\\]*"|'[^'\\]*'|[:,])\s*/y;

    let position = 0;

    while (position < body.length) {
      pattern.lastIndex = position;
      const match = pattern.exec(body);

      if (!match) {
        throw new Error("Unsupported collection element.");
      }

      tokens.push(match[1]);
      position = pattern.lastIndex;
    }

    const dictionary = opening === "{" &&
      (!tokens.length || tokens[1] === ":");

    const items = [];
    const entries = new Map();
    let index = 0;

    function readItem() {
      const token = tokens[index++];

      if (token === undefined || token === "," || token === ":") {
        throw new Error("Expected a collection value.");
      }

      return value(token);
    }

    while (index < tokens.length) {
      const item = readItem();

      if (dictionary) {
        if (tokens[index++] !== ":") {
          throw new Error("Expected a dictionary colon.");
        }
        entries.set(item, readItem());
      } else {
        items.push(item);
      }

      if (items.length > 100 || entries.size > 100) {
        throw new Error("Limit: 100 collection elements.");
      }

      if (index < tokens.length && tokens[index++] !== ",") {
        throw new Error("Expected a comma.");
      }
    }

    if (dictionary) return entries;
    if (opening === "{") return new Set(items);

    if (opening === "(") {
      if (items.length === 1 && !tokens.includes(",")) {
        return items[0];
      }
      tuples.add(items);
    }

    return items;
  }

  function formatCollection(item) {
    function represent(element) {
      return typeof element === "string"
        ? "'" + element.replace(/'/g, "\\'") + "'"
        : String(element);
    }

    if (Array.isArray(item)) {
      const contents = item.map(represent).join(", ");

      if (tuples.has(item)) {
        return "(" + contents + (item.length === 1 ? "," : "") + ")";
      }

      return "[" + contents + "]";
    }

    if (item instanceof Map) {
      return "{" + Array.from(item, ([key, val]) =>
        represent(key) + ": " + represent(val)
      ).join(", ") + "}";
    }

    if (item instanceof Set) {
      return item.size
        ? "{" + Array.from(item, represent).join(", ") + "}"
        : "set()";
    }
  }

  function callFunction(name, argument) {
    if (!functions.has(name)) {
      throw new Error("Unknown function: " + name);
    }

    if (activeFunction !== null) {
      throw new Error("Nested and recursive calls are unsupported.");
    }

    functionCalls++;

    if (functionCalls > 30) {
      throw new Error("Limit: 30 function calls.");
    }

    const definition = functions.get(name);
    const supplied = argument.trim();

    if (Boolean(definition.parameter) !== Boolean(supplied)) {
      throw new Error("Incorrect number of arguments.");
    }

    if (supplied && !/^(?:-?\d+|[a-zA-Z_]\w*|"[^"\\]*"|'[^'\\]*')$/.test(supplied)) {
      throw new Error("Use a single variable or simple literal.");
    }

    const argumentValue = supplied ? value(supplied) : undefined;
    const argumentFloat = supplied && floatVariables.has(supplied);

    const previousVars = vars;
    const previousFloats = floatVariables;

    vars = Object.assign(Object.create(null), previousVars);
    floatVariables = new Set(previousFloats);
    activeFunction = name;

    if (definition.parameter) {
      vars[definition.parameter] = argumentValue;

      if (argumentFloat) {
        floatVariables.add(definition.parameter);
      } else {
        floatVariables.delete(definition.parameter);
      }
    }

    trace.push({
      type: "call",
      name,
      parameter: definition.parameter,
      argument: argumentValue
    });

    try {
      for (const statement of definition.body) {
        const returned = statement.match(/^return\s+(.+)$/);

        if (returned) {
          statements++;

          if (statements > 30) {
            throw new Error("Limit: 30 statements.");
          }

          const result = value(returned[1]);

          trace.push({
            type: "return",
            name,
            expression: returned[1].trim(),
            value: result
          });

          return result;
        }

        execute(statement);
      }

      return null;
    } finally {
      vars = previousVars;
      floatVariables = previousFloats;
      activeFunction = null;
    }
  }

  function value(expression) {
    const expr = expression.trim();

    if (["[", "(", "{"].includes(expr[0])) {
      return parseCollection(expr);
    }

    if (expr === "set()") return new Set();

    const lengthCall = expr.match(/^len\(\s*([a-zA-Z_]\w*)\s*\)$/);

    if (lengthCall) {
      const item = value(lengthCall[1]);

      if (Array.isArray(item)) return item.length;
      if (typeof item === "string") return Array.from(item).length;
      if (item instanceof Map || item instanceof Set) return item.size;

      throw new Error("len() requires a collection or string.");
    }

    const access = expr.match(
      /^([a-zA-Z_]\w*)\[\s*(-?\d+|[a-zA-Z_]\w*|"[^"\\]*"|'[^'\\]*')\s*\]$/
    );

    if (access) {
      const collection = value(access[1]);
      const key = value(access[2]);

      if (collection instanceof Map) {
        if (!collection.has(key)) {
          throw new Error("Dictionary key not found.");
        }
        return collection.get(key);
      }

      if (Array.isArray(collection) || typeof collection === "string") {
        if (!Number.isSafeInteger(key) || floatVariables.has(access[2])) {
          throw new Error("Index must be an integer.");
        }

        const sequence = typeof collection === "string"
          ? Array.from(collection)
          : collection;

        const index = key < 0 ? sequence.length + key : key;

        if (index < 0 || index >= sequence.length) {
          throw new Error("Index out of range.");
        }

        return sequence[index];
      }

      throw new Error("This value does not support indexing.");
    }


    if (/^-?\d+$/.test(expr)) return Number(expr);
    if (/^[a-zA-Z_]\w*$/.test(expr) && Object.hasOwn(vars, expr)) return vars[expr];
    const functionCall = expr.match(
      /^([a-zA-Z_]\w*)\((.*)\)$/
    );

    if (functionCall && functions.has(functionCall[1])) {
      return callFunction(functionCall[1], functionCall[2]);
    }

    const operation = expr.match(
      /^([a-zA-Z_]\w*|-?\d+)\s*(==|!=|>=|<=|[+\-*\/%<>])\s*([a-zA-Z_]\w*|-?\d+)$/
    );

    if (operation) {
      const left = value(operation[1]);
      const operator = operation[2];
      const right = value(operation[3]);

      if (typeof left !== "number" || typeof right !== "number") {
        throw new Error("Numeric operands required.");
      }

      switch (operator) {
        case "+": return left + right;
        case "-": return left - right;
        case "*": return left * right;

        case "/":
          if (right === 0) throw new Error("Division by zero.");
          return left / right;

        case "%":
          if (right === 0) throw new Error("Modulo by zero.");
          return ((left % right) + right) % right;

        case ">": return left > right;
        case "<": return left < right;
        case ">=": return left >= right;
        case "<=": return left <= right;
        case "==": return left === right;
        case "!=": return left !== right;
      }
    }

    const text = expr.match(/^(["'])([^"'\\]*)\1$/);
    if (text) return text[2];
    throw new Error(`Unsupported expression: ${expr.slice(0, 60)}`);
  }

  function execute(statement) {
    statements++;
    if (statements > 30) throw new Error("Limit: 30 statements.");
    const standaloneCall = statement.match(
      /^([a-zA-Z_]\w*)\((.*)\)$/
    );

    if (standaloneCall && functions.has(standaloneCall[1])) {
      callFunction(standaloneCall[1], standaloneCall[2]);
      return;
    }

    const assignment = statement.match(/^([a-zA-Z_]\w*)\s*=\s*(.+)$/);
    if (assignment) {
      const isFloat = isFloatExpression(assignment[2]);
      vars[assignment[1]] = value(assignment[2]);

      if (isFloat) {
        floatVariables.add(assignment[1]);
      } else {
        floatVariables.delete(assignment[1]);
      }
      trace.push({
        type: "assignment",
        name: assignment[1],
        expression: assignment[2].trim(),
        value: vars[assignment[1]],
        condition: conditionExpression
      });
      return;
    }
    const print = statement.match(/^print\((.*)\)$/);
    if (print) {
      const printed = value(print[1]);
      if (Array.isArray(printed) ||
          printed instanceof Map ||
          printed instanceof Set) {
        output.push(formatCollection(printed));
      } else if (typeof printed === "boolean") {
        output.push(printed ? "True" : "False");
      } else if (
        Number.isInteger(printed) &&
        isFloatExpression(print[1]) &&
        Math.abs(printed) < 1e21
      ) {
        output.push(Object.is(printed, -0) ? "-0.0" : printed.toFixed(1));
      } else {
        output.push(String(printed));
      }
      trace.push({
        type: "print",
        functionName: activeFunction,
        expression: print[1].trim(),
        value: printed,
        condition: conditionExpression,
        variables: { ...vars }
      });
      return;
    }
    throw new Error(`Unsupported statement: ${statement.slice(0, 60)}`);
  }

  if (source.length > 2000) throw new Error("Limit: 2,000 characters.");

  function testCondition(expression) {
    const groups = expression.split(/\s+or\s+/).map(
      group => group.split(/\s+and\s+/)
    );

    const comparison =
      /^([a-zA-Z_]\w*|-?\d+)\s*(==|!=|>=|<=|>|<)\s*([a-zA-Z_]\w*|-?\d+)$/;

    for (const group of groups) {
      for (const part of group) {
        if (!comparison.test(part.trim())) {
          throw new Error("Expected a numeric comparison.");
        }
      }
    }

    return groups.some(group =>
      group.every(part => value(part.trim()) === true)
    );
  }

  function readListBlock(index) {
    const body = [];
    let indentation = null;
    let nested = null;
    let nestedIndent = null;

    while (index < lines.length) {
      const raw = lines[index];

      if (!raw.trim()) {
        index++;
        continue;
      }

      const prefix = raw.match(/^[ \t]*/)[0];

      if (!prefix.length) break;

      if (indentation === null) indentation = prefix;

      const statement = raw.trim();

      if (prefix === indentation) {
        if (nested && !nested.body.length) {
          throw new Error("Expected an indented conditional body.");
        }

        nested = null;
        nestedIndent = null;

        const condition = statement.match(/^if\s+(.+):$/);

        if (condition) {
          nested = {
            type: "condition",
            expression: condition[1],
            body: []
          };

          body.push(nested);
        } else {
          body.push({
            type: "statement",
            statement
          });
        }
      } else {
        if (!nested || !prefix.startsWith(indentation)) {
          throw new Error("Unexpected nested indentation.");
        }

        if (nestedIndent === null) nestedIndent = prefix;

        if (prefix !== nestedIndent) {
          throw new Error("Additional nesting is unsupported.");
        }

        nested.body.push(statement);
      }

      index++;
    }

    if (!body.length || (nested && !nested.body.length)) {
      throw new Error("Expected an indented block.");
    }

    return { body, next: index };
  }

  function readBlock(index) {
    const body = [];
    let indentation = null;

    while (index < lines.length) {
      const raw = lines[index];

      if (!raw.trim()) {
        index++;
        continue;
      }

      const prefix = raw.match(/^[ \t]*/)[0];

      if (!prefix.length) break;

      if (indentation === null) indentation = prefix;

      if (prefix !== indentation) {
        throw new Error("Inconsistent or nested indentation.");
      }

      body.push(raw.trim());
      index++;
    }

    if (!body.length) {
      throw new Error("Expected an indented block.");
    }

    return { body, next: index };
  }

  for (let i = 0; i < lines.length;) {
    const raw = lines[i++];

    if (!raw.trim()) continue;

    if (/^[ \t]/.test(raw)) {
      throw new Error("Unexpected indentation.");
    }

    const trimmed = raw.trim();
    const definition = trimmed.match(
      /^def\s+([a-zA-Z_]\w*)\(\s*([a-zA-Z_]\w*)?\s*\):$/
    );

    if (definition) {
      const name = definition[1];
      const parameter = definition[2] || null;

      if (["print", "len", "range", "set"].includes(name)) {
        throw new Error("Reserved function name.");
      }

      const block = readBlock(i);
      i = block.next;

      functions.set(name, {
        parameter,
        body: block.body
      });

      trace.push({
        type: "definition",
        name,
        parameter
      });

      continue;
    }

    const listLoop = trimmed.match(
      /^for\s+([a-zA-Z_]\w*)\s+in\s+([a-zA-Z_]\w*):$/
    );

    if (listLoop) {
      const variable = listLoop[1];
      const collectionName = listLoop[2];
      const collection = value(collectionName);

      if (!Array.isArray(collection)) {
        throw new Error("Expected a list or tuple.");
      }

      const block = readListBlock(i);
      i = block.next;

      trace.push({
        type: "list-loop",
        expression: trimmed,
        variable,
        collectionName,
        collection,
        variables: { ...vars }
      });

      for (const item of collection) {
        guardLoop();

        vars[variable] = item;
        floatVariables.delete(variable);

        trace.push({
          type: "iteration",
          loop: "list",
          variable,
          value: item
        });

        for (const entry of block.body) {
          conditionExpression = trimmed;

          if (entry.type === "condition") {
            statements++;

            if (statements > 30) {
              throw new Error("Limit: 30 statements.");
            }

            const passed = testCondition(entry.expression);

            trace.push({
              type: "nested-condition",
              expression: entry.expression,
              result: passed,
              variables: { ...vars }
            });

            if (passed) {
              conditionExpression = "if " + entry.expression + ":";

              for (const statement of entry.body) {
                execute(statement);
              }
            }
          } else {
            execute(entry.statement);
          }
        }
      }

      conditionExpression = null;
      continue;
    }

    const forLoop = trimmed.match(
      /^for\s+([a-zA-Z_]\w*)\s+in\s+range\(\s*(-?\d+|[a-zA-Z_]\w*)\s*\):$/
    );

    if (forLoop) {
      const variable = forLoop[1];
      const limit = value(forLoop[2]);

      if (!Number.isSafeInteger(limit) ||
          floatVariables.has(forLoop[2])) {
        throw new Error("range() requires an integer.");
      }

      if (limit > 100) {
        throw new Error("Limit: 100 loop iterations.");
      }

      const block = readBlock(i);
      i = block.next;

      trace.push({
        type: "for",
        expression: trimmed,
        variable,
        limit
      });

      for (let n = 0; n < limit; n++) {
        guardLoop();

        vars[variable] = n;
        floatVariables.delete(variable);

        trace.push({
          type: "iteration",
          loop: "for",
          variable,
          value: n
        });

        conditionExpression = trimmed;

        for (const statement of block.body) {
          execute(statement);
        }
      }

      conditionExpression = null;
      continue;
    }

    const whileLoop = trimmed.match(/^while\s+(.+):$/);

    if (whileLoop) {
      const block = readBlock(i);
      i = block.next;

      trace.push({
        type: "while",
        expression: trimmed,
        variables: { ...vars }
      });

      while (testCondition(whileLoop[1])) {
        guardLoop();

        trace.push({
          type: "iteration",
          loop: "while",
          variables: { ...vars }
        });

        conditionExpression = trimmed;

        for (const statement of block.body) {
          execute(statement);
        }
      }

      conditionExpression = null;
      continue;
    }

    const condition = trimmed.match(/^if\s+(.+):$/);

    if (condition) {
      const passed = testCondition(condition[1]);
      const primary = readBlock(i);
      i = primary.next;

      let alternate = null;

      if (i < lines.length && /^else\s*:$/.test(lines[i].trimEnd())) {
        alternate = readBlock(i + 1);
        i = alternate.next;
      }

      trace.push({
        type: "condition",
        expression: trimmed,
        result: passed,
        hasElse: alternate !== null,
        variables: { ...vars }
      });

      conditionExpression = passed ? trimmed : "else:";

      const selected = passed
        ? primary.body
        : alternate?.body ?? [];

      for (const statement of selected) {
        execute(statement);
      }

      conditionExpression = null;
      continue;
    }

    execute(trimmed);
  }

  return { output: output.join("\n"), vars, trace, tuples };
}

function validateChallenge(challenge, result) {
  const { output, vars, trace } = result;
  const prints = trace.filter(event => event.type === "print");

  if (challenge.title === "Store an Integer") {
    return prints.length === 0 && vars.number === 1;
  }

  if (challenge.category === "problems") {
    if (output !== challenge.expected || prints.length !== 1) {
      return false;
    }

    const printed = prints[0];
    const compact = text => text.replace(/\s+/g, "");
    const events = type => trace.filter(e => e.type === type);
    const definitions = events("definition");
    const calls = events("call");
    const returns = events("return");
    const loops = events("list-loop");
    const iterations = events("iteration");

    if (["function", "parameter", "return"].includes(challenge.rule)) {
      if (definitions.length !== 1 || calls.length !== 1) return false;

      const definition = definitions[0];
      const call = calls[0];

      if (definition.name !== call.name) return false;

      if (challenge.rule === "function") {
        return call.name === "greet" &&
          definition.parameter === null &&
          printed.functionName === "greet";
      }

      if (challenge.rule === "parameter") {
        return call.name === "greet" &&
          definition.parameter === "name" &&
          call.argument === "Ada" &&
          printed.expression === "name" &&
          printed.functionName === "greet";
      }

      return call.name === "double" &&
        definition.parameter === "x" &&
        call.argument === 5 &&
        returns.length === 1 &&
        returns[0].name === "double" &&
        returns[0].value === 10 &&
        ["x*2", "2*x"].includes(compact(returns[0].expression)) &&
        compact(printed.expression) === "double(5)";
    }

    if (loops.length !== 1) return false;

    const loop = loops[0];

    if (loop.variable !== "n" ||
        loop.collectionName !== "numbers" ||
        !Array.isArray(loop.collection) ||
        result.tuples.has(loop.collection)) return false;

    const inputs = challenge.rule === "accumulate"
      ? [1, 2, 3, 4]
      : [4, 7, 9];

    if (JSON.stringify(loop.collection) !== JSON.stringify(inputs) ||
        iterations.length !== inputs.length ||
        !iterations.every((e, i) =>
          e.loop === "list" && e.value === inputs[i]
        )) return false;

    if (challenge.rule === "accumulate") {
      const updates = events("assignment").filter(e =>
        e.name === "total" && e.condition === loop.expression
      );

      return loop.variables.total === 0 &&
        printed.expression === "total" &&
        printed.condition === null &&
        updates.length === 4 &&
        updates.every((e, i) =>
          ["total+n", "n+total"].includes(compact(e.expression)) &&
          e.value === [1, 3, 6, 10][i]
        );
    }

    if (challenge.rule === "search") {
      const checks = events("nested-condition");
      const matches = events("assignment").filter(e =>
        e.name === "found" &&
        e.value === 1 &&
        e.condition &&
        ["ifn==target:", "iftarget==n:"].includes(compact(e.condition))
      );

      return loop.variables.target === 7 &&
        loop.variables.found === 0 &&
        printed.expression === "found" &&
        printed.condition === null &&
        checks.length === 3 &&
        checks.every((e, i) =>
          ["n==target", "target==n"].includes(compact(e.expression)) &&
          e.variables.n === inputs[i] &&
          e.variables.target === 7 &&
          e.result === (inputs[i] === 7)
        ) &&
        matches.length === 1;
    }

    return false;
  }

  if (challenge.category === "structures") {
    if (output !== challenge.expected || prints.length !== 1) {
      return false;
    }

    const printed = prints[0];
    const stored = printed.variables;
    const expr = printed.expression.replace(/\s+/g, "");

    const isList = item =>
      Array.isArray(item) && !result.tuples.has(item);

    switch (challenge.rule) {
      case "list":
        return expr === "numbers" &&
          isList(stored.numbers) &&
          JSON.stringify(stored.numbers) === "[1,2,3]";

      case "index":
        return expr === "numbers[1]" &&
          isList(stored.numbers) &&
          JSON.stringify(stored.numbers) === "[10,20,30]";

      case "tuple":
        return expr === "point" &&
          Array.isArray(stored.point) &&
          result.tuples.has(stored.point) &&
          JSON.stringify(stored.point) === "[3,4]";

      case "dictionary":
        return stored.person instanceof Map &&
          stored.person.get("name") === "Ada" &&
          /^person\[\s*(["'])name\1\s*\]$/.test(printed.expression);

      case "set": {
        if (!(stored.numbers instanceof Set) ||
            expr !== "len(numbers)") return false;

        const assignment = trace.find(event =>
          event.type === "assignment" &&
          event.name === "numbers" &&
          event.value === stored.numbers &&
          /^\{[\d,\s]+\}$/.test(event.expression)
        );

        if (!assignment) return false;

        const values = assignment.expression
          .slice(1, -1)
          .split(",")
          .map(v => v.trim())
          .filter(Boolean)
          .map(Number)
          .sort((a, b) => a - b);

        return JSON.stringify(values) === "[1,2,2,3]" &&
          stored.numbers.size === 3;
      }

      default:
        return false;
    }
  }

  if (challenge.category === "control") {
    if (output !== challenge.expected) return false;

    const compact = text => text.replace(/\s+/g, "");
    const conditions = trace.filter(e => e.type === "condition");
    const iterations = trace.filter(e => e.type === "iteration");

    if (["branch", "and", "or"].includes(challenge.rule)) {
      if (conditions.length !== 1 || prints.length !== 1) return false;

      const check = conditions[0];
      const expr = compact(check.expression);

      if (challenge.rule === "branch") {
        return check.hasElse &&
          check.variables.x === 2 &&
          check.result === false &&
          expr === "ifx>3:" &&
          prints[0].condition === "else:";
      }

      if (!check.result || prints[0].condition !== check.expression) {
        return false;
      }

      if (challenge.rule === "and") {
        return check.variables.x === 5 &&
          ["ifx>2andx<8:", "ifx<8andx>2:"].includes(expr);
      }

      return check.variables.x === 9 &&
        ["ifx<2orx>8:", "ifx>8orx<2:"].includes(expr);
    }

    if (prints.length !== 3 || iterations.length !== 3) return false;

    if (!prints.every((p, i) =>
      p.expression === "i" && p.value === i
    )) return false;

    if (challenge.rule === "for") {
      const loops = trace.filter(e => e.type === "for");
      return loops.length === 1 &&
        loops[0].variable === "i" &&
        loops[0].limit === 3 &&
        iterations.every(e => e.loop === "for") &&
        prints.every(p => p.condition === loops[0].expression);
    }

    if (challenge.rule === "while") {
      const loops = trace.filter(e => e.type === "while");
      const increments = trace.filter(e =>
        e.type === "assignment" &&
        e.name === "i" &&
        ["i+1", "1+i"].includes(compact(e.expression)) &&
        e.condition === loops[0]?.expression
      );

      return loops.length === 1 &&
        compact(loops[0].expression) === "whilei<3:" &&
        loops[0].variables.i === 0 &&
        iterations.every(e => e.loop === "while") &&
        prints.every(p => p.condition === loops[0].expression) &&
        increments.length === 3 &&
        vars.i === 3;
    }

    return false;
  }

  if (output !== challenge.expected || prints.length !== 1) {
    return false;
  }

  const printed = prints[0];
  const expression = printed.expression.replace(/\s+/g, "");

  if (challenge.category === "expressions") {
    const [a, b] = challenge.operands;
    const operator = challenge.operation;

    const direct = expression === `a${operator}b`;
    const reversed = operator === "*" && expression === "b*a";

    return printed.variables.a === a &&
      printed.variables.b === b &&
      (direct || reversed);
  }

  switch (challenge.title) {
    case "Print a Value":
      return printed.value === "Hello";

    case "Print a Variable":
      return expression === "number" &&
        printed.variables.number === 1;

    case "Add Two Numbers":
      return printed.variables.a === 2 &&
        printed.variables.b === 3 &&
        ["a+b", "b+a"].includes(expression);

    case "Make a Decision":
      return printed.condition !== null &&
        /^if\s+number\s*>\s*3:$/.test(printed.condition) &&
        trace.filter(event => event.type === "condition")
          .some(event =>
            event.expression === printed.condition &&
            event.variables.number === 5 &&
            event.result === true
          );

    default:
      return false;
  }
}

function runCode() {
  const challenge = challenges[currentChallenge];
  const source = $("code-editor").value;
  drafts[currentChallenge] = source;

  try {
    const result = evaluate(source);
    const actual = result.output || "(no output)";
    const correct = validateChallenge(challenge, result);

    if (correct) {
      completed.add(currentChallenge);
      pauseTimer();
    }

    $("code-output").textContent =
      `Output:\n${actual}\n\n${correct ? "✓ Challenge passed!" : `Not yet. Expected: ${challenge.expected}`}` +
      (currentChallenge === 1 ? `\nStored number: ${String(result.vars.number ?? "(undefined)")}` : "");
    renderChallenges();
  } catch (error) {
    $("code-output").textContent = `Learning evaluator: ${error.message}\n\nOnly the supported atomic Python subset is available in MVP 001.`;
  }
}

$("previous-step").addEventListener("click", () => {
  if (currentStep > 0) {
    saveResponse();
    currentStep--;
    renderStep();
  }
});
$("next-step").addEventListener("click", () => {
  if (currentStep < steps.length - 1) {
    saveResponse();
    currentStep++;
    renderStep();
  }
});
$("check-response").addEventListener("click", async () => {
  saveResponse();

  const explanation = $("step-response").value.trim();

  if (!explanation) {
    $("response-feedback").textContent =
      "Write your explanation or question before asking the AI Tutor.";
    return;
  }

  const tutorContext = {
    challenge: challenges[currentChallenge],
    step: steps[currentStep],
    explanation,
    code: $("code-editor").value
  };

  // AI integration will use this context through a secure backend.
  // Never place model API credentials in browser JavaScript.
  appendTutorMessage("user", explanation);
  $("response-feedback").textContent = "Contacting Singularity Tutor...";

  try {
    const response = await fetch("/api/tutor", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(tutorContext)
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Tutor request failed.");
    }

    appendTutorMessage("assistant", data.reply);
    $("tutor-status").textContent = "CONNECTED";
    $("response-feedback").textContent = "Tutor response received.";
  } catch (error) {
    $("tutor-status").textContent = "NOT CONNECTED";
    $("response-feedback").textContent = error.message;
  }
});

$("show-hint").addEventListener("click", () => {
  const challenge = challenges[currentChallenge];
  const hints = [
    `Identify the required result: ${challenge.expected}. What constraints apply?`,
    `Consider the core concept: ${challenge.concept}.`,
    "Start with the simplest case, then consider what could change.",
    "Describe the operations in plain language, one at a time.",
    "Translate one pseudocode instruction into Python at a time.",
    "Compare the actual result with the expected result.",
    "Change one detail and predict what will happen.",
    "Count operations and stored values for this fixed-size problem.",
    "Explain what each identifier and operator means.",
    "Hide the reference code and rebuild it from memory."
  ];
  $("response-feedback").textContent =
    `Hint: ${hints[currentStep]}`;
});

$("run-code").addEventListener("click", runCode);
$("reset-code").addEventListener("click", () => {
  $("code-editor").value = challenges[currentChallenge].starter;
  drafts[currentChallenge] = $("code-editor").value;
  $("code-output").textContent = "Code restored to the example.";
});
$("timer-start").addEventListener("click", startTimer);
$("timer-pause").addEventListener("click", pauseTimer);
$("timer-reset").addEventListener("click", resetTimer);
$("untimed-mode").addEventListener("change", (event) => {
  if (event.target.checked) pauseTimer();
  $("timer-display").textContent = event.target.checked ? "UNTIMED" : "";
  if (!event.target.checked) updateTimer();
});
$("code-editor").addEventListener("keydown", (event) => {
  if (event.key !== "Tab") return;
  event.preventDefault();
  const editor = event.target;
  const start = editor.selectionStart;
  editor.setRangeText("    ", start, editor.selectionEnd, "end");
});


function appendTutorMessage(role, message) {
  const container = $("tutor-messages");
  const empty = container.querySelector(".tutor-empty");

  if (empty) empty.remove();

  const entry = document.createElement("p");
  entry.className = role === "user"
    ? "tutor-message tutor-user"
    : "tutor-message tutor-assistant";

  entry.textContent = message;
  container.appendChild(entry);
  container.scrollTop = container.scrollHeight;
}

selectChallenge(0);
