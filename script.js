/**
 * JAVASCRIPT COMPLETE GUIDE - 31 TOPICS
 * Professional Glassmorphism UI
 * Dynamic Topic Rendering Engine
 */

const JavaScriptGuide = {
    // ============================================
    // 1. TOPICS DATABASE - COMPLETE 31 TOPICS
    // ============================================

    topics: [
        // ============ CORE JAVASCRIPT (Topics 1-8) ============
        {
            id: 1,
            number: "01",
            title: "JavaScript Variables and Constants",
            category: "core",
            badge: "Core",
            icon: "fa-box",
            description: "let, const, var - Storage containers for data with different rules, scopes, and behaviors.",

            theory: `
                <h3>📌 Variables & Constants - Complete Guide</h3>
                <p><strong>Variable:</strong> Container to store data values that can change.</p>
                <p><strong>Constant:</strong> Container to store data values that cannot be reassigned.</p>
            `,

            examples: [
                {
                    title: "let - Mutable Variable",
                    code: `// ✅ let - Value can be changed
let age = 25;
console.log(age); // 25

age = 26; // Reassign
console.log(age); // 26

let name; // Declaration only
name = "John"; // Assignment later
console.log(name); // "John"`
                },
                {
                    title: "const - Immutable Variable",
                    code: `// ✅ const - Value cannot be changed
const PI = 3.14159;
console.log(PI); // 3.14159

// PI = 3.14; // ❌ Error! Cannot reassign const

// const must be initialized
// const GRAVITY; // ❌ Error! Missing initializer

// Objects with const - Reference immutable
const person = { name: "John" };
person.name = "Jane"; // ✅ Allowed - modifying property
// person = {}; // ❌ Error - reassigning reference`
                },
                {
                    title: "var - Legacy (Avoid)",
                    code: `// ❌ var - Old way, function-scoped
var oldWay = "avoid this";
var x = 10;
var x = 20; // ✅ Redeclaration allowed (bad!)
console.log(x); // 20

// var is function-scoped, not block-scoped
if (true) {
    var test = "leaks out";
}
console.log(test); // "leaks out" (bad!)`
                },
                {
                    title: "Variable Naming Rules",
                    code: `// ✅ Valid variable names
let firstName = "John";  // camelCase
let _private = "secret"; // Underscore
let $dollar = "money";   // Dollar sign
let user1 = "Alice";     // Numbers (not at start)

// ❌ Invalid variable names
// let 1name = "John";   // Can't start with number
// let first-name = "John"; // Hyphen not allowed
// let first name = "John"; // Space not allowed
// let let = "value";    // Reserved keyword`
                }
            ],

            importantPoints: [
                "✅ Use const by default - only use let when you need to reassign",
                "❌ Never use var in modern JavaScript",
                "📝 Use camelCase for variable names (firstName, userAge)",
                "⚠️ Constants are uppercase by convention (MAX_SIZE, API_KEY)",
                "🎯 Always initialize variables when declaring them",
                "🔒 const doesn't make objects immutable - only the reference"
            ],

            commonMistakes: [
                "❌ Using var instead of const/let",
                "❌ Not initializing const variables",
                "❌ Assuming const makes objects immutable",
                "❌ Using reserved keywords as variable names"
            ]
        },

        {
            id: 2,
            number: "02",
            title: "JavaScript Data Types",
            category: "core",
            badge: "Core",
            icon: "fa-database",
            description: "8 data types: String, Number, Boolean, Undefined, Null, Object, Symbol, BigInt - each with specific characteristics.",

            examples: [
                {
                    title: "1. String - Text Data",
                    code: `// 📝 String - Text data
let single = 'Hello';        // Single quotes
let double = "World";        // Double quotes
let backticks = \`Hello \${double}\`; // Template literal

console.log(typeof "Hello"); // "string"
console.log("Hello".length); // 5
console.log("Hello".toUpperCase()); // "HELLO"
console.log("Hello".charAt(0)); // "H"`
                },
                {
                    title: "2. Number - Integers & Decimals",
                    code: `// 🔢 Number - Integers & floating point
let integer = 42;
let decimal = 3.14159;
let negative = -10;
let notANumber = NaN;
let infinity = Infinity;

console.log(typeof 42); // "number"
console.log(0.1 + 0.2); // 0.30000000000000004 (precision issue)

// Number methods
console.log((123.456).toFixed(2)); // "123.46"
console.log(parseInt("123"));      // 123
console.log(parseFloat("3.14"));   // 3.14
console.log(Number("123"));        // 123`
                },
                {
                    title: "3. Boolean - True/False",
                    code: `// ✅ Boolean - Logical values
let isLoggedIn = true;
let isDeleted = false;
let isGreater = 5 > 3; // true

console.log(typeof true); // "boolean"

// Truthy & Falsy
console.log(Boolean(1));     // true
console.log(Boolean(0));     // false
console.log(Boolean(""));    // false
console.log(Boolean("hi"));  // true
console.log(Boolean(null));  // false
console.log(Boolean([]));    // true (special case)`
                },
                {
                    title: "4. Undefined - No Value",
                    code: `// ❓ Undefined - Variable declared but not assigned
let x;
console.log(x); // undefined
console.log(typeof undefined); // "undefined"

function noReturn() {
    // No return statement
}
console.log(noReturn()); // undefined`
                },
                {
                    title: "5. Null - Intentional Absence",
                    code: `// 🚫 Null - Intentional absence of value
let y = null;
console.log(y); // null
console.log(typeof null); // "object" (JavaScript bug!)

// Difference between null and undefined
let a;           // undefined (not assigned)
let b = null;    // null (intentionally empty)`
                },
                {
                    title: "6. Object - Complex Data",
                    code: `// 📦 Object - Key-value pairs
let person = {
    name: "John",
    age: 25,
    isStudent: false
};

// Array (special object)
let fruits = ["Apple", "Banana", "Orange"];

// Date object
let now = new Date();

console.log(typeof {}); // "object"
console.log(typeof []); // "object"
console.log(Array.isArray([])); // true (check array)`
                },
                {
                    title: "7. Symbol - Unique Identifier",
                    code: `// 🔑 Symbol - Guaranteed unique
let sym1 = Symbol("id");
let sym2 = Symbol("id");

console.log(sym1 === sym2); // false (unique)
console.log(typeof sym1); // "symbol"

// Use as object keys
let obj = {
    [sym1]: "secret value"
};`
                },
                {
                    title: "8. BigInt - Large Numbers",
                    code: `// 🔢 BigInt - Numbers beyond safe integer
let big = 123456789012345678901234567890n;
console.log(typeof big); // "bigint"

// BigInt operations
let sum = big + 10n; // Need 'n' suffix
// let error = big + 10; // ❌ Can't mix types`
                }
            ],

            importantPoints: [
                "📊 JavaScript has 8 data types: 7 primitive, 1 non-primitive",
                "🔍 Use typeof to check type: typeof 42 → 'number'",
                "⚠️ typeof null → 'object' (JavaScript bug)",
                "📋 Use Array.isArray() to check arrays",
                "🎯 Primitive types are immutable, objects are mutable",
                "💡 Template literals (backticks) for string interpolation"
            ],

            commonMistakes: [
                "❌ Confusing null and undefined",
                "❌ Using typeof to check arrays",
                "❌ Not knowing truthy/falsy values",
                "❌ Mixing BigInt with regular numbers"
            ]
        },

        {
            id: 3,
            number: "03",
            title: "JavaScript console Methods",
            category: "core",
            badge: "Core",
            icon: "fa-terminal",
            description: "Console methods for debugging, logging, and monitoring code execution.",

            examples: [
                {
                    title: "console.log() - Basic Logging",
                    code: `// 📝 Basic logging
console.log("Hello World!");
console.log(42);
console.log(true);
console.log({ name: "John", age: 25 });
console.log([1, 2, 3, 4, 5]);

// Multiple values
console.log("User:", "John", "Age:", 25);`
                },
                {
                    title: "console.error(), warn(), info()",
                    code: `// ⚠️ Different log levels
console.error("Something went wrong!");
console.warn("This is deprecated");
console.info("User logged in successfully");

// Styled console
console.log("%cSuccess!", "color: green; font-size: 20px");
console.log("%cError!", "color: red; font-weight: bold");`
                },
                {
                    title: "console.table() - Tabular Data",
                    code: `// 📊 Display as table
const users = [
    { id: 1, name: "Ram", age: 25 },
    { id: 2, name: "Sita", age: 23 },
    { id: 3, name: "Hari", age: 28 }
];

console.table(users);
console.table(users, ["name", "age"]); // Specific columns`
                },
                {
                    title: "console.group() - Grouped Logs",
                    code: `// 📁 Group related logs
console.group("User Details");
console.log("Name: John");
console.log("Age: 25");
console.log("Email: john@example.com");
console.groupEnd();

console.groupCollapsed("Collapsed Group");
console.log("Hidden until expanded");
console.groupEnd();`
                },
                {
                    title: "console.time() - Performance",
                    code: `// ⏱️ Measure execution time
console.time("Loop");
for (let i = 0; i < 1000000; i++) {
    // Some operation
}
console.timeEnd("Loop"); // Loop: 3.2ms

console.time("Async operation");
setTimeout(() => {
    console.timeEnd("Async operation");
}, 1000);`
                },
                {
                    title: "console.count() - Counter",
                    code: `// 🔢 Count occurrences
function greet(name) {
    console.count(name);
    return \`Hello \${name}\`;
}

greet("Ram");   // Ram: 1
greet("Sita");  // Sita: 1
greet("Ram");   // Ram: 2`
                },
                {
                    title: "console.trace() - Stack Trace",
                    code: `// 🔍 Show call stack
function function1() {
    function2();
}

function function2() {
    function3();
}

function function3() {
    console.trace("Where am I?");
}

function1(); // Shows complete call stack`
                },
                {
                    title: "console.assert() - Conditional",
                    code: `// ✅ Assert condition
const age = 15;
console.assert(age >= 18, "User is not adult");

// Only logs if condition is false
// Output: Assertion failed: User is not adult`
                },
                {
                    title: "console.clear() - Clear Console",
                    code: `// 🧹 Clear console
console.clear();
console.log("Console cleared!");`
                }
            ],

            importantPoints: [
                "📝 console.log() - General logging",
                "⚠️ console.warn() - Warnings, non-critical",
                "❌ console.error() - Errors, critical issues",
                "📊 console.table() - Best for arrays/objects",
                "⏱️ console.time()/timeEnd() - Performance testing",
                "🔍 console.trace() - Debugging call stack"
            ],

            commonMistakes: [
                "❌ Leaving console.logs in production",
                "❌ Not using appropriate log levels",
                "❌ Logging sensitive information",
                "❌ Overusing console.log instead of debugger"
            ]
        },

        // ============ CONTROL FLOW (Topics 4-10) ============
        {
            id: 4,
            number: "04",
            title: "JavaScript if...else Statement",
            category: "control",
            badge: "Control Flow",
            icon: "fa-code-branch",
            description: "Conditional statements that execute different code blocks based on boolean conditions.",

            examples: [
                {
                    title: "Simple if Statement",
                    code: `// 🎯 Single condition
let age = 18;

if (age >= 18) {
    console.log("You can vote!");
}
// Output: You can vote!`
                },
                {
                    title: "if...else Statement",
                    code: `// 🔀 Two conditions
let temperature = 25;

if (temperature > 30) {
    console.log("It's hot! 🥵");
} else {
    console.log("It's nice weather! 😊");
}
// Output: It's nice weather! 😊`
                },
                {
                    title: "if...else if...else",
                    code: `// 📊 Multiple conditions
let score = 85;

if (score >= 90) {
    console.log("Grade: A+ 🏆");
} else if (score >= 80) {
    console.log("Grade: A 📚");
} else if (score >= 70) {
    console.log("Grade: B 📖");
} else if (score >= 60) {
    console.log("Grade: C 📝");
} else {
    console.log("Grade: F ❌");
}
// Output: Grade: A 📚`
                },
                {
                    title: "Nested if Statements",
                    code: `// 🏗️ Conditions inside conditions
let isLoggedIn = true;
let isAdmin = false;
let username = "john";

if (isLoggedIn) {
    if (isAdmin) {
        console.log("Welcome Admin! 🔧");
    } else {
        console.log(\`Welcome \${username}! 👋\`);
    }
} else {
    console.log("Please login first 🔑");
}
// Output: Welcome john! 👋`
                },
                {
                    title: "Multiple Conditions",
                    code: `// 🔗 AND (&&) - All must be true
let age = 25;
let hasLicense = true;
let hasInsurance = true;

if (age >= 18 && hasLicense && hasInsurance) {
    console.log("You can drive! 🚗");
}

// OR (||) - At least one true
let isWeekend = false;
let isHoliday = true;

if (isWeekend || isHoliday) {
    console.log("No work today! 🎉");
}

// NOT (!) - Reverse condition
let isRaining = false;
if (!isRaining) {
    console.log("Let's go outside! 🌞");
}`
                },
                {
                    title: "Ternary Operator",
                    code: `// ❓ Shorthand if...else
let age = 20;
let canVote = age >= 18 ? "Yes" : "No";
console.log(canVote); // "Yes"

// Nested ternary (use carefully!)
let score = 85;
let grade = score >= 90 ? "A" :
           score >= 80 ? "B" :
           score >= 70 ? "C" : "D";
console.log(grade); // "B"`
                },
                {
                    title: "Truthy/Falsy in if",
                    code: `// ✅ Falsy values (become false)
if (false) {}     // ❌ Won't execute
if (0) {}         // ❌ Won't execute
if ("") {}        // ❌ Won't execute
if (null) {}      // ❌ Won't execute
if (undefined) {} // ❌ Won't execute
if (NaN) {}       // ❌ Won't execute

// ✅ Truthy values (become true)
if (true) {}      // ✅ Executes
if (1) {}         // ✅ Executes
if ("hello") {}   // ✅ Executes
if ([]) {}        // ✅ Executes
if ({}) {}        // ✅ Executes

// Practical example
let username = "john";
if (username) {
    console.log(\`Hello \${username}!\`);
} else {
    console.log("Hello Guest!");
}`
                },
                {
                    title: "Short-circuit Evaluation",
                    code: `// ⚡ Using && for conditional execution
let isLoggedIn = true;
isLoggedIn && console.log("User is logged in");

// Using || for default values
let userColor = "";
let color = userColor || "blue";
console.log(color); // "blue"

// Using ?? for null/undefined only
let count = 0;
let items = count ?? 10;
console.log(items); // 0 (not 10, because 0 is not null/undefined)`
                },
                {
                    title: "Practical: Age Calculator",
                    code: `// 🎯 Real-world example
function checkAge(age) {
    if (age < 0) {
        return "Invalid age ❌";
    }
    
    if (age < 13) {
        return "Child 👶";
    } else if (age < 18) {
        return "Teenager 🧑";
    } else if (age < 60) {
        return "Adult 👨";
    } else {
        return "Senior 👴";
    }
}

console.log(checkAge(10));  // "Child 👶"
console.log(checkAge(15));  // "Teenager 🧑"
console.log(checkAge(25));  // "Adult 👨"
console.log(checkAge(65));  // "Senior 👴"`
                }
            ],

            importantPoints: [
                "🎯 if statement executes code block if condition is true",
                "🔄 else provides alternative when condition is false",
                "📊 else if chains multiple conditions",
                "❓ Ternary operator (?:) for simple if...else",
                "⚠️ Falsy values: false, 0, '', null, undefined, NaN",
                "✅ Everything else is truthy"
            ],

            commonMistakes: [
                "❌ Using assignment (=) instead of comparison (===)",
                "❌ Too many nested if statements",
                "❌ Forgetting curly braces for single statements",
                "❌ Not considering falsy values",
                "❌ Overcomplicating with nested ternary"
            ]
        },

        {
            id: 5,
            number: "05",
            title: "JavaScript for Loop",
            category: "control",
            badge: "Control Flow",
            icon: "fa-redo",
            description: "Execute a block of code multiple times with counter-based iteration.",

            examples: [
                {
                    title: "Classic for Loop",
                    code: `// 🔄 Basic for loop
for (let i = 0; i < 5; i++) {
    console.log(\`Iteration: \${i}\`);
}
// Output: 0,1,2,3,4

// Breakdown:
// let i = 0;     // 1. Initialization
// i < 5;         // 2. Condition (checked before each iteration)
// i++            // 3. Increment (executed after each iteration)
// { ... }        // 4. Body (executed while condition true)`
                },
                {
                    title: "Loop Through Array",
                    code: `// 📚 Array iteration
let fruits = ["Apple", "Banana", "Orange", "Mango", "Grape"];

// Method 1: Traditional for loop
for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}

// Method 2: Optimized (cache length)
for (let i = 0, len = fruits.length; i < len; i++) {
    console.log(fruits[i]);
}

// Method 3: Reverse loop
for (let i = fruits.length - 1; i >= 0; i--) {
    console.log(fruits[i]);
}`
                },
                {
                    title: "Nested for Loops",
                    code: `// 🏗️ Loop inside loop
// Multiplication table
for (let i = 1; i <= 5; i++) {
    let row = [];
    for (let j = 1; j <= 5; j++) {
        row.push(i * j);
    }
    console.log(row.join(' '));
}
// Output:
// 1 2 3 4 5
// 2 4 6 8 10
// 3 6 9 12 15
// 4 8 12 16 20
// 5 10 15 20 25`
                },
                {
                    title: "for...of - Array Values",
                    code: `// 🔁 ES6+ - Iterate over values
let colors = ["Red", "Green", "Blue"];

for (let color of colors) {
    console.log(color);
}
// Output: Red, Green, Blue

// Works with strings
let name = "John";
for (let char of name) {
    console.log(char);
}
// Output: J, o, h, n`
                },
                {
                    title: "for...in - Object Properties",
                    code: `// 🔑 Iterate over object keys
let person = {
    name: "John",
    age: 25,
    city: "Kathmandu"
};

for (let key in person) {
    console.log(\`\${key}: \${person[key]}\`);
}
// Output:
// name: John
// age: 25
// city: Kathmandu

// With arrays (gives indexes)
let arr = [10, 20, 30];
for (let index in arr) {
    console.log(index); // 0,1,2
}`
                },
                {
                    title: "Loop Control: break",
                    code: `// 🛑 Exit loop immediately
let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

for (let num of numbers) {
    if (num === 5) {
        console.log("Found 5! Stopping...");
        break; // Exit loop
    }
    console.log(num);
}
// Output: 1,2,3,4, "Found 5! Stopping..."`
                },
                {
                    title: "Loop Control: continue",
                    code: `// ⏩ Skip current iteration
let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

for (let num of numbers) {
    if (num % 2 === 0) {
        continue; // Skip even numbers
    }
    console.log(num);
}
// Output: 1,3,5,7,9 (only odd numbers)`
                },
                {
                    title: "Practical: Sum of Array",
                    code: `// 🧮 Calculate total
let prices = [99, 199, 299, 399, 499];
let total = 0;

for (let i = 0; i < prices.length; i++) {
    total += prices[i];
}

console.log(\`Total: ₹\${total}\`); // Total: ₹1495

// With for...of
let sum = 0;
for (let price of prices) {
    sum += price;
}
console.log(\`Sum: ₹\${sum}\`); // Sum: ₹1495`
                },
                {
                    title: "Practical: Find Maximum",
                    code: `// 🎯 Find largest number
let scores = [45, 78, 92, 38, 61, 84];
let max = scores[0];

for (let i = 1; i < scores.length; i++) {
    if (scores[i] > max) {
        max = scores[i];
    }
}

console.log(\`Highest score: \${max}\`); // Highest score: 92`
                },
                {
                    title: "Infinite Loop (Don't Run!)",
                    code: `// ⚠️ WARNING - This will crash browser!
// for (let i = 0; i >= 0; i++) {
//     console.log(i);
// }

// for (;;) {
//     console.log("This never ends");
// }`
                }
            ],

            importantPoints: [
                "🔄 for loop: initialization, condition, increment",
                "📚 Use for...of for array values (modern)",
                "🔑 Use for...in for object properties",
                "🛑 break - exits loop completely",
                "⏩ continue - skips to next iteration",
                "⚡ Cache array length for performance"
            ],

            commonMistakes: [
                "❌ Infinite loops (forgetting to increment)",
                "❌ Off-by-one errors (wrong condition)",
                "❌ Using for...in for arrays",
                "❌ Modifying array while iterating"
            ]
        },

        // ============ MORE CONTROL FLOW TOPICS ============
        // Topic 6: while and do...while
        {
            id: 6,
            number: "06",
            title: "JavaScript while and do...while",
            category: "control",
            badge: "Control Flow",
            icon: "fa-sync-alt",
            description: "Execute code repeatedly while condition is true - while checks first, do...while executes at least once.",

            examples: [
                {
                    title: "while Loop",
                    code: `// 🔄 while - Check first, then execute
let count = 0;

while (count < 5) {
    console.log(\`Count: \${count}\`);
    count++;
}
// Output: 0,1,2,3,4

// while with array
let fruits = ["Apple", "Banana", "Orange"];
let i = 0;

while (i < fruits.length) {
    console.log(fruits[i]);
    i++;
}`
                },
                {
                    title: "do...while Loop",
                    code: `// 🔄 do...while - Execute first, then check
let i = 0;

do {
    console.log(\`i: \${i}\`);
    i++;
} while (i < 5);
// Output: 0,1,2,3,4

// Always executes at least once
let x = 10;
do {
    console.log("This runs once!");
} while (x < 5);`
                },
                {
                    title: "Key Difference",
                    code: `// 🎯 while vs do...while
let condition = false;

// while: 0 executions
while (condition) {
    console.log("While runs"); // Never runs
}

// do...while: 1 execution
do {
    console.log("Do-while runs"); // Runs once
} while (condition);`
                },
                {
                    title: "Practical: Guess Number",
                    code: `// 🎮 Number guessing game
let secret = 7;
let guess;
let attempts = 0;

do {
    guess = Math.floor(Math.random() * 10) + 1;
    attempts++;
    console.log(\`Attempt \${attempts}: \${guess}\`);
} while (guess !== secret);

console.log(\`✓ Correct! Found in \${attempts} attempts\`);`
                },
                {
                    title: "Practical: User Input",
                    code: `// 📝 Input validation
let userInput;
do {
    userInput = prompt("Enter a number between 1-10:");
    userInput = Number(userInput);
} while (userInput < 1 || userInput > 10);

console.log("Valid input:", userInput);`
                },
                {
                    title: "Infinite while",
                    code: `// ⚠️ WARNING - Don't run!
// while (true) {
//     console.log("This never ends");
// }

// while (1) {
//     console.log("Also infinite");
// }`
                }
            ],

            importantPoints: [
                "🔄 while - condition checked BEFORE each iteration",
                "🔄 do...while - condition checked AFTER each iteration",
                "✅ do...while ALWAYS executes at least once",
                "🎯 Use while when condition might be false initially",
                "📝 Use do...while when you need guaranteed execution"
            ],

            commonMistakes: [
                "❌ Infinite loops (forgetting to update counter)",
                "❌ Using while when do...while is more appropriate",
                "❌ Not initializing counter before loop"
            ]
        },

        // Topic 7: break Statement
        {
            id: 7,
            number: "07",
            title: "JavaScript break Statement",
            category: "control",
            badge: "Control Flow",
            icon: "fa-stop",
            description: "Exit a loop or switch statement immediately, transferring control to the next statement after the loop.",

            examples: [
                {
                    title: "break in for Loop",
                    code: `// 🛑 Exit loop early
let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

for (let num of numbers) {
    if (num === 5) {
        console.log("Found 5! Stopping...");
        break;
    }
    console.log(num);
}
// Output: 1,2,3,4, "Found 5! Stopping..."`
                },
                {
                    title: "break in while Loop",
                    code: `// 🛑 Break while loop
let i = 0;
while (i < 10) {
    if (i === 5) {
        break;
    }
    console.log(i);
    i++;
}
// Output: 0,1,2,3,4`
                },
                {
                    title: "break in switch",
                    code: `// 🔀 break in switch statement
let day = 3;
let dayName;

switch (day) {
    case 1:
        dayName = "Monday";
        break; // Exit switch
    case 2:
        dayName = "Tuesday";
        break;
    case 3:
        dayName = "Wednesday";
        break;
    default:
        dayName = "Unknown";
}
console.log(dayName); // "Wednesday"`
                },
                {
                    title: "break in Nested Loops",
                    code: `// 🏗️ Break only breaks innermost loop
for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
        if (i === 1 && j === 1) {
            break; // Breaks inner loop only
        }
        console.log(\`i=\${i}, j=\${j}\`);
    }
}`
                },
                {
                    title: "Labeled break",
                    code: `// 🏷️ Break outer loop with label
outerLoop: for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
        if (i === 1 && j === 1) {
            break outerLoop; // Breaks both loops
        }
        console.log(\`i=\${i}, j=\${j}\`);
    }
}`
                },
                {
                    title: "Practical: Search Array",
                    code: `// 🔍 Find first occurrence
let items = ["Apple", "Banana", "Orange", "Mango", "Grape"];
let searchFor = "Orange";
let foundIndex = -1;

for (let i = 0; i < items.length; i++) {
    if (items[i] === searchFor) {
        foundIndex = i;
        break; // Stop searching once found
    }
}

console.log(foundIndex); // 2`
                }
            ],

            importantPoints: [
                "🛑 break - Exits loop/switch immediately",
                "🎯 Prevents unnecessary iterations after target is found",
                "🏷️ Use labels to break outer loops",
                "🔀 break is mandatory in switch (except when fallthrough needed)",
                "⚠️ break only affects innermost loop without label"
            ],

            commonMistakes: [
                "❌ Forgetting break in switch (causes fallthrough)",
                "❌ Using break when continue is needed",
                "❌ Breaking outer loop without labels"
            ]
        },

        // Topic 8: continue Statement
        {
            id: 8,
            number: "08",
            title: "JavaScript continue Statement",
            category: "control",
            badge: "Control Flow",
            icon: "fa-forward",
            description: "Skip the current iteration and continue with the next iteration of the loop.",

            examples: [
                {
                    title: "continue in for Loop",
                    code: `// ⏩ Skip even numbers
let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

for (let num of numbers) {
    if (num % 2 === 0) {
        continue; // Skip even numbers
    }
    console.log(num);
}
// Output: 1,3,5,7,9`
                },
                {
                    title: "continue in while Loop",
                    code: `// ⏩ Skip specific values
let i = 0;
while (i < 10) {
    i++;
    if (i % 3 === 0) {
        continue; // Skip multiples of 3
    }
    console.log(i);
}
// Output: 1,2,4,5,7,8,10`
                },
                {
                    title: "continue in Nested Loops",
                    code: `// 🏗️ Continue affects innermost loop
for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
        if (j === 1) {
            continue; // Skip when j = 1
        }
        console.log(\`i=\${i}, j=\${j}\`);
    }
}`
                },
                {
                    title: "Labeled continue",
                    code: `// 🏷️ Continue outer loop
outerLoop: for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
        if (i === j) {
            continue outerLoop; // Continue outer loop
        }
        console.log(\`i=\${i}, j=\${j}\`);
    }
}`
                },
                {
                    title: "Practical: Filter Array",
                    code: `// 🎯 Process only valid items
let items = [
    { name: "Product 1", price: 100, inStock: true },
    { name: "Product 2", price: 200, inStock: false },
    { name: "Product 3", price: 300, inStock: true },
    { name: "Product 4", price: 400, inStock: false }
];

for (let item of items) {
    if (!item.inStock) {
        continue; // Skip out of stock items
    }
    console.log(\`\${item.name}: ₹\${item.price}\`);
}`
                },
                {
                    title: "break vs continue",
                    code: `// 🔄 Difference between break and continue
let numbers = [1, 2, 3, 4, 5];

// break - exits loop
for (let num of numbers) {
    if (num === 3) break;
    console.log(num); // 1,2
}

// continue - skips current iteration
for (let num of numbers) {
    if (num === 3) continue;
    console.log(num); // 1,2,4,5
}`
                }
            ],

            importantPoints: [
                "⏩ continue - Skip current iteration, continue with next",
                "🎯 Use for filtering/conditional processing",
                "🏷️ Labels work with continue too",
                "🔄 continue vs break: break exits, continue skips one",
                "⚠️ continue only works inside loops"
            ],

            commonMistakes: [
                "❌ Using continue outside loop",
                "❌ Confusing continue with break",
                "❌ Continue in switch statement (not allowed)",
                "❌ Infinite loop with continue and while"
            ]
        },

        // Topic 9: switch Statement
        {
            id: 9,
            number: "09",
            title: "JavaScript Switch Statement",
            category: "control",
            badge: "Control Flow",
            icon: "fa-toggle-on",
            description: "Evaluate an expression and execute code blocks based on multiple case matches.",

            examples: [
                {
                    title: "Basic switch",
                    code: `// 🔀 Simple switch
let day = 3;
let dayName;

switch (day) {
    case 1:
        dayName = "Monday";
        break;
    case 2:
        dayName = "Tuesday";
        break;
    case 3:
        dayName = "Wednesday";
        break;
    case 4:
        dayName = "Thursday";
        break;
    case 5:
        dayName = "Friday";
        break;
    default:
        dayName = "Weekend";
}

console.log(dayName); // "Wednesday"`
                },
                {
                    title: "Multiple Cases",
                    code: `// 🎯 Same code for multiple cases
let grade = "B";
let message;

switch (grade) {
    case "A":
    case "A+":
        message = "Excellent! 🏆";
        break;
    case "B":
    case "B+":
        message = "Good job! 📚";
        break;
    case "C":
        message = "Keep trying! 📝";
        break;
    default:
        message = "Invalid grade";
}

console.log(message); // "Good job! 📚"`
                },
                {
                    title: "switch with Expressions",
                    code: `// 🔢 Switch with expressions
let age = 18;

switch (true) {
    case age < 13:
        console.log("Child 👶");
        break;
    case age < 18:
        console.log("Teenager 🧑");
        break;
    case age < 60:
        console.log("Adult 👨");
        break;
    default:
        console.log("Senior 👴");
}`
                },
                {
                    title: "Without break (Fallthrough)",
                    code: `// ⚠️ Intentional fallthrough
let number = 2;
let result = "";

switch (number) {
    case 1:
        result += "One ";
    case 2:
        result += "Two ";
    case 3:
        result += "Three ";
        break;
    default:
        result += "Other";
}

console.log(result); // "Two Three"`
                },
                {
                    title: "switch vs if-else",
                    code: `// 📊 switch is cleaner for multiple values
// ❌ Long if-else
if (color === "red") {
    console.log("Stop");
} else if (color === "yellow") {
    console.log("Slow");
} else if (color === "green") {
    console.log("Go");
} else {
    console.log("Invalid");
}

// ✅ Clean switch
switch (color) {
    case "red": console.log("Stop"); break;
    case "yellow": console.log("Slow"); break;
    case "green": console.log("Go"); break;
    default: console.log("Invalid");
}`
                },
                {
                    title: "Practical: Calculator",
                    code: `// 🧮 Switch-based calculator
function calculate(operation, a, b) {
    switch (operation) {
        case 'add':
        case '+':
            return a + b;
        case 'subtract':
        case '-':
            return a - b;
        case 'multiply':
        case '*':
            return a * b;
        case 'divide':
        case '/':
            return b !== 0 ? a / b : "Cannot divide by zero";
        default:
            return "Invalid operation";
    }
}

console.log(calculate('add', 10, 5));      // 15
console.log(calculate('*', 6, 7));         // 42
console.log(calculate('mod', 10, 3));      // "Invalid operation"`
                }
            ],

            importantPoints: [
                "🔀 switch - Cleaner than multiple if-else",
                "🛑 break - Prevents fallthrough (usually needed)",
                "🎯 default - Catch-all for unmatched values",
                "📚 Multiple cases can share same code",
                "⚠️ Fallthrough can be useful intentionally",
                "🔍 Strict comparison (===) is used"
            ],

            commonMistakes: [
                "❌ Forgetting break (unintentional fallthrough)",
                "❌ Using switch for complex conditions",
                "❌ Not using default case",
                "❌ Using loose equality (switch uses ===)"
            ]
        },

        // Topic 10: try...catch - Error Handling
        {
            id: 10,
            number: "10",
            title: "JavaScript try...catch",
            category: "control",
            badge: "Control Flow",
            icon: "fa-exclamation-triangle",
            description: "Handle runtime errors gracefully without crashing the application.",

            examples: [
                {
                    title: "Basic try...catch",
                    code: `// 🛡️ Catch errors
try {
    // Code that might throw error
    let result = 10 / 0;
    console.log("No error here");
    
    // This will throw error
    undefinedFunction();
    
    console.log("This won't run");
} catch (error) {
    console.log("Error caught:", error.message);
} finally {
    console.log("This always runs");
}

// Output:
// No error here
// Error caught: undefinedFunction is not defined
// This always runs`
                },
                {
                    title: "try...catch with Specific Errors",
                    code: `// 🎯 Handle different error types
try {
    let user = JSON.parse('{"name": "John"'); // Invalid JSON
} catch (error) {
    if (error instanceof SyntaxError) {
        console.log("Invalid JSON format");
    } else {
        console.log("Unknown error:", error.message);
    }
}`
                },
                {
                    title: "throw Statement",
                    code: `// ⚡ Manually throw errors
function divide(a, b) {
    if (b === 0) {
        throw new Error("Division by zero is not allowed");
    }
    if (typeof a !== 'number' || typeof b !== 'number') {
        throw new TypeError("Both arguments must be numbers");
    }
    return a / b;
}

try {
    console.log(divide(10, 2));  // 5
    console.log(divide(10, 0));  // Throws error
} catch (error) {
    console.log(error.message); // "Division by zero is not allowed"
}`
                },
                {
                    title: "finally Block",
                    code: `// ✅ finally always executes
function fetchData() {
    let connection = null;
    try {
        connection = openDatabase();
        return connection.query("SELECT * FROM users");
    } catch (error) {
        console.log("Query failed:", error);
        return [];
    } finally {
        if (connection) {
            connection.close(); // Always close connection
        }
        console.log("Cleanup complete");
    }
}`
                },
                {
                    title: "Practical: JSON Parser",
                    code: `// 📦 Safe JSON parsing
function safeJSONParse(str) {
    try {
        return {
            success: true,
            data: JSON.parse(str)
        };
    } catch (error) {
        return {
            success: false,
            error: error.message
        };
    }
}

let result = safeJSONParse('{"name": "John"}');
console.log(result); // { success: true, data: { name: "John" } }

result = safeJSONParse('invalid json');
console.log(result); // { success: false, error: "Unexpected token i..." }`
                },
                {
                    title: "Custom Error Classes",
                    code: `// 🔧 Custom error types
class ValidationError extends Error {
    constructor(message) {
        super(message);
        this.name = "ValidationError";
    }
}

function validateUser(user) {
    if (!user.name) {
        throw new ValidationError("Name is required");
    }
    if (user.age < 0) {
        throw new ValidationError("Age cannot be negative");
    }
    return true;
}

try {
    validateUser({ age: -5 });
} catch (error) {
    if (error instanceof ValidationError) {
        console.log("Validation failed:", error.message);
    } else {
        console.log("Unknown error");
    }
}`
                }
            ],

            importantPoints: [
                "🛡️ try - Wrap code that might throw errors",
                "🎯 catch - Handle errors gracefully",
                "✅ finally - Always executes (cleanup)",
                "⚡ throw - Manually trigger errors",
                "📦 Custom error classes for specific error types",
                "🔍 instanceof - Check error type"
            ],

            commonMistakes: [
                "❌ Catching and ignoring errors",
                "❌ Not using finally for cleanup",
                "❌ Throwing non-Error objects",
                "❌ Catching too broad (generic catch all)"
            ]
        },

        // ============ FUNCTIONS (Topics 11-16) ============
        {
            id: 11,
            number: "11",
            title: "JavaScript Function Declarations",
            category: "functions",
            badge: "Functions",
            icon: "fa-function",
            description: "Function declarations define named functions that are hoisted and can be called before definition.",

            examples: [
                {
                    title: "Function Declaration",
                    code: `// 📝 Named function - hoisted
function greet(name) {
    return \`Hello, \${name}!\`;
}

// Can be called before declaration
console.log(add(5, 3)); // 8 ✅ (hoisted)

function add(a, b) {
    return a + b;
}

console.log(greet("John")); // "Hello, John!"`
                },
                {
                    title: "Parameters & Arguments",
                    code: `// 🎯 Function parameters
function multiply(a, b = 1) { // Default parameter
    return a * b;
}

console.log(multiply(5, 3)); // 15
console.log(multiply(5));    // 5 (uses default b=1)

// Rest parameters
function sum(...numbers) {
    return numbers.reduce((total, num) => total + num, 0);
}

console.log(sum(1, 2, 3, 4, 5)); // 15`
                },
                {
                    title: "Return Statement",
                    code: `// 🔄 Returning values
function square(num) {
    return num * num;
    console.log("This won't run"); // Unreachable
}

// Function without return returns undefined
function noReturn() {
    let x = 5;
}
console.log(noReturn()); // undefined

// Multiple returns
function getGrade(score) {
    if (score >= 90) return "A";
    if (score >= 80) return "B";
    if (score >= 70) return "C";
    return "F";
}`
                }
            ],

            importantPoints: [
                "📝 Function declarations are hoisted",
                "🎯 Can be called before declaration",
                "🔄 Always returns a value (undefined if no return)",
                "⚡ Default parameters for missing arguments",
                "📦 Rest parameters (...) for variable arguments"
            ],

            commonMistakes: [
                "❌ Forgetting to return a value",
                "❌ Not providing default parameters",
                "❌ Confusing parameters vs arguments"
            ]
        },

        {
            id: 12,
            number: "12",
            title: "JavaScript Function Expressions",
            category: "functions",
            badge: "Functions",
            icon: "fa-equals",
            description: "Function expressions define functions as values assigned to variables - not hoisted.",

            examples: [
                {
                    title: "Function Expression",
                    code: `// 📝 Function stored in variable
const greet = function(name) {
    return \`Hello, \${name}!\`;
};

// Cannot be called before declaration
// console.log(add(5, 3)); // ❌ Error!

const add = function(a, b) {
    return a + b;
};

console.log(greet("John")); // "Hello, John!"
console.log(add(5, 3));     // 8`
                },
                {
                    title: "Anonymous Functions",
                    code: `// 🎭 Functions without name
setTimeout(function() {
    console.log("This runs after 1 second");
}, 1000);

const numbers = [1, 2, 3, 4];
const doubled = numbers.map(function(num) {
    return num * 2;
});`
                },
                {
                    title: "Named Function Expressions",
                    code: `// 📛 Useful for recursion/debugging
const factorial = function fact(n) {
    if (n <= 1) return 1;
    return n * fact(n - 1); // Uses name inside
};

console.log(factorial(5)); // 120
// console.log(fact(5)); // ❌ Error - not in scope`
                }
            ],

            importantPoints: [
                "📝 Function expressions are NOT hoisted",
                "🎯 Must be defined before use",
                "🎭 Can be anonymous or named",
                "🔄 Useful as callbacks",
                "📛 Named expressions help with recursion"
            ],

            commonMistakes: [
                "❌ Calling before definition",
                "❌ Confusing with declarations",
                "❌ Not understanding hoisting difference"
            ]
        },

        {
            id: 13,
            number: "13",
            title: "JavaScript Arrow Functions",
            category: "functions",
            badge: "Functions",
            icon: "fa-arrow-right",
            description: "Modern concise syntax for functions with lexical 'this' binding and implicit returns.",

            examples: [
                {
                    title: "Arrow Function Syntax",
                    code: `// 🏹 Modern arrow functions

// No parameters
const hello = () => "Hello!";

// One parameter (parentheses optional)
const square = x => x * x;

// Multiple parameters
const add = (a, b) => a + b;

// Multiple statements
const process = (a, b) => {
    let result = a + b;
    return result * 2;
};

console.log(hello());  // "Hello!"
console.log(square(5)); // 25
console.log(add(3, 4)); // 7`
                },
                {
                    title: "Implicit Return",
                    code: `// 🔄 Automatic return
// Single expression - no {} needed
const double = x => x * 2;

// Returning object - wrap in ()
const createUser = (name, age) => ({ 
    name, 
    age,
    createdAt: new Date()
});

console.log(double(5)); // 10
console.log(createUser("John", 25));`
                },
                {
                    title: "Arrow vs Regular - this",
                    code: `// 🎯 Arrow functions don't have their own 'this'
const obj = {
    name: "John",
    
    // Regular function - own this
    regular: function() {
        console.log(this.name);
    },
    
    // Arrow function - inherits this
    arrow: () => {
        console.log(this.name); // undefined
    },
    
    // Method shorthand
    method() {
        console.log(this.name); // "John"
    }
};`
                },
                {
                    title: "Arrow as Callbacks",
                    code: `// ⚡ Perfect for array methods
const numbers = [1, 2, 3, 4, 5];

// Map
const doubled = numbers.map(n => n * 2);

// Filter
const evens = numbers.filter(n => n % 2 === 0);

// Reduce
const sum = numbers.reduce((acc, n) => acc + n, 0);

console.log(doubled); // [2,4,6,8,10]
console.log(evens);   // [2,4]
console.log(sum);     // 15`
                }
            ],

            importantPoints: [
                "🏹 Concise syntax, perfect for callbacks",
                "🔄 Implicit return for single expressions",
                "🎯 No own 'this' - inherits from parent scope",
                "❌ Cannot be used as constructors (no new)",
                "❌ No arguments object",
                "✅ Great for array methods (map, filter, reduce)"
            ],

            commonMistakes: [
                "❌ Expecting own this binding",
                "❌ Forgetting () around returned object",
                "❌ Using arrow for methods that need this",
                "❌ Using arrow for constructors"
            ]
        },

        {
            id: 14,
            number: "14",
            title: "JavaScript Variable Scope",
            category: "functions",
            badge: "Functions",
            icon: "fa-globe",
            description: "Scope determines where variables are accessible - global, function, and block scope.",

            examples: [
                {
                    title: "Global Scope",
                    code: `// 🌍 Accessible everywhere
let globalVar = "I'm global";
const GLOBAL_CONST = "Also global";

function test() {
    console.log(globalVar); // ✅ Accessible
}

if (true) {
    console.log(globalVar); // ✅ Accessible
}

console.log(globalVar); // ✅ Accessible`
                },
                {
                    title: "Function Scope",
                    code: `// 📦 var is function-scoped
function test() {
    var functionScoped = "Only inside function";
    let alsoFunctionScoped = "Also inside";
    
    console.log(functionScoped); // ✅ Works
}

// console.log(functionScoped); // ❌ Error! Not accessible

// var doesn't respect block scope
if (true) {
    var x = 10;
    let y = 20;
}
console.log(x); // 10 (var leaks!)
// console.log(y); // ❌ Error (block scoped)`
                },
                {
                    title: "Block Scope",
                    code: `// 🔲 let and const are block-scoped
{
    let blockLet = "only in block";
    const blockConst = "also only in block";
    var blockVar = "leaks out"; // ❌
    
    console.log(blockLet); // ✅ Works
}

// console.log(blockLet); // ❌ Error
// console.log(blockConst); // ❌ Error
console.log(blockVar); // "leaks out" (bad!)`

                },
                {
                    title: "Lexical Scope",
                    code: `// 📚 Inner functions can access outer variables
function outer() {
    let message = "Hello";
    
    function inner() {
        console.log(message); // ✅ Accessible
    }
    
    inner();
}

outer(); // "Hello"

// Closure example
function createCounter() {
    let count = 0;
    
    return function() {
        count++;
        return count;
    };
}

const counter = createCounter();
console.log(counter()); // 1
console.log(counter()); // 2`
                }
            ],

            importantPoints: [
                "🌍 Global - Accessible everywhere",
                "📦 Function - var is function-scoped",
                "🔲 Block - let/const are block-scoped",
                "📚 Lexical - Inner functions access outer",
                "🎯 Closures - Functions remember their scope",
                "⚠️ var leaks - avoid using it"
            ],

            commonMistakes: [
                "❌ Using var (function scope confusion)",
                "❌ Creating accidental globals",
                "❌ Not understanding closures",
                "❌ Variable shadowing issues"
            ]
        },

        {
            id: 15,
            number: "15",
            title: "JavaScript Hoisting",
            category: "functions",
            badge: "Functions",
            icon: "fa-arrow-up",
            description: "JavaScript's behavior of moving declarations to the top of their scope during compilation.",

            examples: [
                {
                    title: "Variable Hoisting",
                    code: `// ⬆️ var is hoisted with undefined
console.log(hoistedVar); // undefined (not error!)
var hoistedVar = "This is hoisted";

// let/const are hoisted but not initialized (TDZ)
// console.log(notHoisted); // ❌ ReferenceError
let notHoisted = "Temporal Dead Zone";

// Function hoisting - works!
console.log(add(5, 3)); // 8 ✅
function add(a, b) {
    return a + b;
}`
                },
                {
                    title: "Function Hoisting",
                    code: `// 📝 Function declarations are fully hoisted
sayHello(); // "Hello!" ✅

function sayHello() {
    console.log("Hello!");
}

// Function expressions are NOT hoisted
// sayHi(); // ❌ Error!

const sayHi = function() {
    console.log("Hi!");
};`
                },
                {
                    title: "Temporal Dead Zone (TDZ)",
                    code: `// ⚠️ let/const have TDZ
{
    // TDZ starts here
    // console.log(x); // ❌ ReferenceError
    
    let x = 5; // TDZ ends here
    console.log(x); // ✅ 5
}

// TDZ with const
// console.log(PI); // ❌ ReferenceError
const PI = 3.14;`
                }
            ],

            importantPoints: [
                "⬆️ var - hoisted with undefined",
                "📝 Function declarations - fully hoisted",
                "⚠️ let/const - hoisted but not initialized (TDZ)",
                "❌ Function expressions - not hoisted",
                "🎯 Always declare at top for clarity"
            ],

            commonMistakes: [
                "❌ Expecting let/const to behave like var",
                "❌ Using var and getting undefined",
                "❌ Not understanding TDZ",
                "❌ Hoisting confusion in interviews"
            ]
        },

        {
            id: 16,
            number: "16",
            title: "JavaScript Recursion",
            category: "functions",
            badge: "Functions",
            icon: "fa-undo",
            description: "A function that calls itself until a base condition is met - useful for tree structures and divide-and-conquer.",

            examples: [
                {
                    title: "Basic Recursion - Factorial",
                    code: `// 🔄 Function calling itself
function factorial(n) {
    // Base case - stops recursion
    if (n <= 1) return 1;
    
    // Recursive case
    return n * factorial(n - 1);
}

console.log(factorial(5)); // 120
// 5 * 4 * 3 * 2 * 1 = 120

// Visual breakdown:
// factorial(5)
// 5 * factorial(4)
// 5 * 4 * factorial(3)
// 5 * 4 * 3 * factorial(2)
// 5 * 4 * 3 * 2 * factorial(1)
// 5 * 4 * 3 * 2 * 1 = 120`
                },
                {
                    title: "Fibonacci Sequence",
                    code: `// 🐚 Fibonacci with recursion
function fibonacci(n) {
    // Base cases
    if (n <= 0) return 0;
    if (n === 1) return 1;
    
    // Recursive case
    return fibonacci(n - 1) + fibonacci(n - 2);
}

console.log(fibonacci(6)); // 8
// Sequence: 0,1,1,2,3,5,8,13...

// Optimized with memoization
const fibMemo = (function() {
    const cache = {};
    
    return function fib(n) {
        if (n in cache) return cache[n];
        if (n <= 0) return 0;
        if (n === 1) return 1;
        
        cache[n] = fib(n - 1) + fib(n - 2);
        return cache[n];
    };
})();`
                },
                {
                    title: "Recursion vs Loop",
                    code: `// 🔄 Same problem, different approaches
function sumLoop(n) {
    let total = 0;
    for (let i = 1; i <= n; i++) {
        total += i;
    }
    return total;
}

function sumRecursive(n) {
    if (n <= 0) return 0;
    return n + sumRecursive(n - 1);
}

console.log(sumLoop(5));      // 15
console.log(sumRecursive(5)); // 15`
                },
                {
                    title: "Tree Traversal",
                    code: `// 🌳 Real-world: Nested objects
const company = {
    name: "CEO",
    subordinates: [
        {
            name: "CTO",
            subordinates: [
                { name: "Dev Lead" },
                { name: "QA Lead" }
            ]
        },
        {
            name: "CFO",
            subordinates: [
                { name: "Accountant" }
            ]
        }
    ]
};

function printEmployees(node) {
    console.log(node.name);
    
    if (node.subordinates) {
        node.subordinates.forEach(sub => 
            printEmployees(sub)
        );
    }
}

printEmployees(company);
// CEO, CTO, Dev Lead, QA Lead, CFO, Accountant`
                },
                {
                    title: "Directory Structure",
                    code: `// 📁 File system traversal
const files = {
    name: "project",
    type: "folder",
    children: [
        { name: "index.html", type: "file" },
        {
            name: "src",
            type: "folder",
            children: [
                { name: "app.js", type: "file" },
                { name: "style.css", type: "file" }
            ]
        }
    ]
};

function listFiles(node, indent = "") {
    console.log(indent + node.name);
    
    if (node.children) {
        node.children.forEach(child => 
            listFiles(child, indent + "  ")
        );
    }
}

listFiles(files);`
                }
            ],

            importantPoints: [
                "🔄 Function calls itself",
                "🎯 Must have base case (stops recursion)",
                "⚠️ Risk of stack overflow if no base case",
                "📚 Great for tree/graph traversal",
                "⚡ Can be less efficient than loops",
                "💾 Memoization optimizes recursive functions"
            ],

            commonMistakes: [
                "❌ No base case (infinite recursion)",
                "❌ Base case never reached",
                "❌ Stack overflow with large inputs",
                "❌ Not understanding call stack"
            ]
        },

        // ============ DATA STRUCTURES (Topics 17-24) ============
        {
            id: 17,
            number: "17",
            title: "JavaScript Arrays",
            category: "data",
            badge: "Data Structures",
            icon: "fa-list",
            description: "Ordered collections that can store multiple values of any type with zero-based indexing.",

            examples: [
                {
                    title: "Creating Arrays",
                    code: `// 📦 Array creation
let fruits = ["Apple", "Banana", "Orange"];
let numbers = [1, 2, 3, 4, 5];
let mixed = [1, "hello", true, null, { name: "John" }];

// Using Array constructor
let arr = new Array(5); // Empty array length 5
let arr2 = new Array(1, 2, 3); // [1,2,3]

// Array.of() - ES6
let arr3 = Array.of(5); // [5] (not length)

// Array.from()
let strArr = Array.from("hello"); // ['h','e','l','l','o']`
                },
                {
                    title: "Accessing Elements",
                    code: `// 🔍 Zero-based indexing
let colors = ["Red", "Green", "Blue", "Yellow"];

console.log(colors[0]); // "Red"
console.log(colors[2]); // "Blue"
console.log(colors[3]); // "Yellow"
console.log(colors[5]); // undefined

// Last element
console.log(colors[colors.length - 1]); // "Yellow"

// Destructuring
let [first, second, ...rest] = colors;
console.log(first);  // "Red"
console.log(second); // "Green"
console.log(rest);   // ["Blue", "Yellow"]`
                },
                {
                    title: "Adding/Removing Elements",
                    code: `// ➕ Add to end
let fruits = ["Apple", "Banana"];
fruits.push("Orange"); // ["Apple", "Banana", "Orange"]
console.log(fruits.length); // 3

// ➖ Remove from end
let last = fruits.pop(); // "Orange"
console.log(fruits); // ["Apple", "Banana"]

// ➕ Add to beginning
fruits.unshift("Mango"); // ["Mango", "Apple", "Banana"]

// ➖ Remove from beginning
let first = fruits.shift(); // "Mango"

// ✂️ Remove/insert at position
let removed = fruits.splice(1, 1, "Grape", "Kiwi");
// Removes 1 element at index 1, inserts Grape, Kiwi`
                },
                {
                    title: "Array Iteration Methods",
                    code: `// 🔄 Modern array methods
let numbers = [1, 2, 3, 4, 5];

// forEach - loop
numbers.forEach(num => console.log(num * 2));

// map - transform each element
let doubled = numbers.map(num => num * 2);
console.log(doubled); // [2,4,6,8,10]

// filter - keep elements that pass test
let evens = numbers.filter(num => num % 2 === 0);
console.log(evens); // [2,4]

// reduce - accumulate
let sum = numbers.reduce((total, num) => total + num, 0);
console.log(sum); // 15

// find - first element that passes test
let found = numbers.find(num => num > 3);
console.log(found); // 4

// some - any element passes test?
let hasEven = numbers.some(num => num % 2 === 0);
console.log(hasEven); // true

// every - all elements pass test?
let allPositive = numbers.every(num => num > 0);
console.log(allPositive); // true`
                },
                {
                    title: "Searching in Arrays",
                    code: `// 🔍 Find elements
let fruits = ["Apple", "Banana", "Orange", "Apple"];

// indexOf - first occurrence
console.log(fruits.indexOf("Apple")); // 0
console.log(fruits.indexOf("Grape")); // -1

// lastIndexOf - last occurrence
console.log(fruits.lastIndexOf("Apple")); // 3

// includes - boolean
console.log(fruits.includes("Banana")); // true
console.log(fruits.includes("Mango")); // false

// find - with condition
let numbers = [10, 20, 30, 40];
let result = numbers.find(num => num > 25);
console.log(result); // 30

// findIndex
let index = numbers.findIndex(num => num > 25);
console.log(index); // 2`
                },
                {
                    title: "Array Sorting",
                    code: `// 📊 Sorting arrays
let fruits = ["Banana", "Apple", "Orange", "Mango"];
fruits.sort();
console.log(fruits); // ["Apple", "Banana", "Mango", "Orange"]

// Numbers sort incorrectly without compare function
let numbers = [10, 5, 100, 1, 20];
numbers.sort(); // ["1", "10", "100", "20", "5"] ❌

// Correct numeric sort
numbers.sort((a, b) => a - b);  // Ascending
console.log(numbers); // [1,5,10,20,100]

numbers.sort((a, b) => b - a);  // Descending
console.log(numbers); // [100,20,10,5,1]

// Reverse
fruits.reverse();
console.log(fruits);`
                },
                {
                    title: "Practical: Shopping Cart",
                    code: `// 🛒 Real-world example
let cart = [];

// Add items
function addToCart(item) {
    let existing = cart.find(i => i.id === item.id);
    
    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...item, quantity: 1 });
    }
}

// Remove items
function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
}

// Calculate total
function getTotal() {
    return cart.reduce((total, item) => 
        total + (item.price * item.quantity), 0
    );
}

addToCart({ id: 1, name: "Shoes", price: 1999 });
addToCart({ id: 1, name: "Shoes", price: 1999 });
addToCart({ id: 2, name: "Shirt", price: 999 });

console.log(getTotal()); // 1999*2 + 999 = 4997
console.log(cart);`
                }
            ],

            importantPoints: [
                "📦 Zero-based indexing - first element at [0]",
                "📏 length property - not just count, can be set",
                "🔄 Modern methods: map, filter, reduce",
                "🔍 Use includes() for boolean checks",
                "⚡ push/pop are faster than shift/unshift",
                "🎯 sort() needs compare function for numbers"
            ],

            commonMistakes: [
                "❌ Using for...in for arrays (use for...of)",
                "❌ Forgetting sort() converts to strings",
                "❌ Modifying array while iterating",
                "❌ Confusing splice() with slice()"
            ]
        },

        // Topic 18: for...in and for...of
        {
            id: 18,
            number: "18",
            title: "JavaScript for...in and for...of",
            category: "data",
            badge: "Data Structures",
            icon: "fa-sync",
            description: "Modern iteration methods - for...in for object properties, for...of for iterable values.",

            examples: [
                {
                    title: "for...in - Object Properties",
                    code: `// 🔑 Iterate over object keys
const person = {
    name: "John",
    age: 25,
    city: "Kathmandu"
};

for (let key in person) {
    console.log(\`\${key}: \${person[key]}\`);
}
// name: John
// age: 25
// city: Kathmandu

// With arrays (not recommended)
const arr = [10, 20, 30];
for (let index in arr) {
    console.log(index); // "0", "1", "2" (strings!)
}`
                },
                {
                    title: "for...of - Array Values",
                    code: `// 🔁 Iterate over values (ES6+)
const fruits = ["Apple", "Banana", "Orange"];

for (let fruit of fruits) {
    console.log(fruit);
}
// Apple, Banana, Orange

// Works with strings
const name = "John";
for (let char of name) {
    console.log(char);
}
// J, o, h, n

// Works with Maps/Sets
const map = new Map([
    ["name", "John"],
    ["age", 25]
]);

for (let [key, value] of map) {
    console.log(key, value);
}`
                },
                {
                    title: "for...in vs for...of",
                    code: `// 🆚 Key differences
const arr = [10, 20, 30];

// for...in - keys (indexes)
for (let i in arr) {
    console.log(i, typeof i); // "0" string, "1" string
}

// for...of - values
for (let val of arr) {
    console.log(val); // 10, 20, 30 (numbers)
}

// Objects - only for...in works
const obj = { a: 1, b: 2 };
for (let key in obj) console.log(key); // ✅
// for (let val of obj) // ❌ TypeError`
                }
            ],

            importantPoints: [
                "🔑 for...in - keys/properties (objects)",
                "🔁 for...of - values (arrays, strings, Maps, Sets)",
                "❌ Don't use for...in for arrays",
                "✅ Use for...of for array values",
                "🎯 for...of works with any iterable"
            ],

            commonMistakes: [
                "❌ Using for...in for arrays",
                "❌ Expecting for...in to give values",
                "❌ Not knowing for...of exists",
                "❌ Trying for...of on non-iterables"
            ]
        },

        // Topic 19: Multidimensional Arrays
        {
            id: 19,
            number: "19",
            title: "JavaScript Multidimensional Arrays",
            category: "data",
            badge: "Data Structures",
            icon: "fa-table",
            description: "Arrays within arrays - matrix, grid, and nested data structures.",

            examples: [
                {
                    title: "Creating 2D Arrays",
                    code: `// 📊 Matrix - array of arrays
let matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];

console.log(matrix[0][0]); // 1
console.log(matrix[1][2]); // 6
console.log(matrix[2][1]); // 8

// Creating dynamically
let grid = Array(3).fill().map(() => Array(3).fill(0));
console.log(grid); // [[0,0,0], [0,0,0], [0,0,0]]`
                },
                {
                    title: "Iterating 2D Arrays",
                    code: `// 🔄 Nested loops
let matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];

// Traditional nested loops
for (let i = 0; i < matrix.length; i++) {
    for (let j = 0; j < matrix[i].length; j++) {
        console.log(\`[ \${i},\${j} ] = \${matrix[i][j]}\`);
    }
}

// Using forEach
matrix.forEach((row, i) => {
    row.forEach((value, j) => {
        console.log(\`\${i},\${j}: \${value}\`);
    });
});`
                },
                {
                    title: "Practical: Tic-Tac-Toe",
                    code: `// 🎮 Game board
let board = [
    ["X", "O", "X"],
    ["O", "X", "O"],
    ["X", "O", "X"]
];

function checkWinner(board) {
    // Check rows
    for (let row of board) {
        if (row.every(cell => cell === "X")) return "X";
        if (row.every(cell => cell === "O")) return "O";
    }
    
    // Check columns
    for (let col = 0; col < 3; col++) {
        if (board[0][col] === board[1][col] && 
            board[1][col] === board[2][col]) {
            return board[0][col];
        }
    }
    
    // Check diagonals
    if (board[0][0] === board[1][1] && 
        board[1][1] === board[2][2]) {
        return board[0][0];
    }
    
    return null;
}

console.log(checkWinner(board)); // "X"`
                },
                {
                    title: "3D Arrays",
                    code: `// 📦 Three-dimensional
let cube = [
    [ // Layer 0
        [1, 2],
        [3, 4]
    ],
    [ // Layer 1
        [5, 6],
        [7, 8]
    ]
];

console.log(cube[0][1][0]); // 3
console.log(cube[1][0][1]); // 6`
                }
            ],

            importantPoints: [
                "📊 2D array = array of arrays",
                "🔢 Access: array[row][column]",
                "🔄 Use nested loops for iteration",
                "📏 rows: matrix.length, columns: matrix[0].length",
                "🎯 Useful for grids, matrices, game boards"
            ],

            commonMistakes: [
                "❌ Forgetting to initialize inner arrays",
                "❌ Assuming all rows have same length",
                "❌ Out of bounds access",
                "❌ Shallow copy issues"
            ]
        },

        // Topic 20: JavaScript String Methods
        {
            id: 20,
            number: "20",
            title: "JavaScript String Methods",
            category: "data",
            badge: "Data Structures",
            icon: "fa-font",
            description: "Complete reference for string manipulation - searching, extracting, transforming, and validating text.",

            examples: [
                {
                    title: "String Basics",
                    code: `// 📝 Creating strings
let str1 = "Hello";
let str2 = 'World';
let str3 = \`Hello \${str2}\`; // Template literal

// String length
console.log("Hello".length); // 5

// Access characters
console.log("Hello"[0]);     // "H"
console.log("Hello".charAt(1)); // "e"

// String are immutable
let str = "Hello";
str[0] = "J"; // Doesn't change
console.log(str); // Still "Hello"`
                },
                {
                    title: "Case Conversion",
                    code: `// 🔤 Changing case
let text = "JavaScript is Awesome";

console.log(text.toUpperCase()); // "JAVASCRIPT IS AWESOME"
console.log(text.toLowerCase()); // "javascript is awesome"
console.log(text.charAt(0).toUpperCase() + text.slice(1).toLowerCase());`

                },
                {
                    title: "Searching Methods",
                    code: `// 🔍 Finding text
let sentence = "The quick brown fox jumps";

// indexOf - position
console.log(sentence.indexOf("quick"));   // 4
console.log(sentence.indexOf("cat"));     // -1
console.log(sentence.lastIndexOf("o"));   // 15

// includes - boolean
console.log(sentence.includes("fox"));    // true

// startsWith / endsWith
console.log(sentence.startsWith("The"));  // true
console.log(sentence.endsWith("jumps"));  // true

// search - regex supported
console.log(sentence.search(/brown/));    // 10`
                },
                {
                    title: "Extracting Substrings",
                    code: `// ✂️ Getting parts of string
let str = "JavaScript Programming";

// slice(start, end) - end not included
console.log(str.slice(0, 10));   // "JavaScript"
console.log(str.slice(11));      // "Programming"
console.log(str.slice(-11));     // "Programming"

// substring() - similar but negative = 0
console.log(str.substring(0, 10)); // "JavaScript"

// substr() - deprecated, avoid

// split() - string to array
let csv = "apple,banana,orange";
console.log(csv.split(",")); // ["apple","banana","orange"]`
                },
                {
                    title: "Modifying Strings",
                    code: `// 🔧 String transformations
let str = "  Hello World!  ";

// trim - remove whitespace
console.log(str.trim());      // "Hello World!"
console.log(str.trimStart()); // "Hello World!  "
console.log(str.trimEnd());   // "  Hello World!"

// replace
let text = "I love JavaScript";
console.log(text.replace("love", "❤️")); // "I ❤️ JavaScript"

// replaceAll (ES2021)
let msg = "cat cat cat";
console.log(msg.replaceAll("cat", "dog")); // "dog dog dog"

// repeat
console.log("Hi".repeat(3)); // "HiHiHi"

// concat
console.log("Hello".concat(" ", "World")); // "Hello World"`
                },
                {
                    title: "Validation Methods",
                    code: `// ✅ Checking content
let email = "user@example.com";

// Check if empty
function isEmpty(str) {
    return !str || str.trim().length === 0;
}

// Email validation (simple)
function isValidEmail(email) {
    return email.includes('@') && 
           email.includes('.') &&
           email.indexOf('@') > 0 &&
           email.indexOf('.') < email.length - 1;
}

console.log(isValidEmail(email)); // true

// Password validation
function isStrongPassword(password) {
    return password.length >= 8 &&
           /[A-Z]/.test(password) &&
           /[a-z]/.test(password) &&
           /[0-9]/.test(password);
}`
                },
                {
                    title: "Practical: Slug Generator",
                    code: `// 🔗 URL slug from title
function createSlug(title) {
    return title
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, '') // Remove special chars
        .replace(/\s+/g, '-')      // Replace spaces with -
        .replace(/-+/g, '-');      // Remove multiple -
}

console.log(createSlug("JavaScript Complete Guide!")); 
// "javascript-complete-guide"

console.log(createSlug("  Hello   World  "));
// "hello-world"

console.log(createSlug("Price: $99.99"));
// "price-9999"`
                },
                {
                    title: "Practical: Word Counter",
                    code: `// 📊 Count words, chars, sentences
function analyzeText(text) {
    return {
        characters: text.length,
        charactersNoSpaces: text.replace(/\s/g, '').length,
        words: text.trim().split(/\s+/).length,
        sentences: text.split(/[.!?]+/).filter(Boolean).length,
        lines: text.split('\n').length
    };
}

let article = "JavaScript is awesome. It's versatile!";
console.log(analyzeText(article));
// {
//   characters: 36,
//   charactersNoSpaces: 30,
//   words: 6,
//   sentences: 2,
//   lines: 1
// }`
                }
            ],

            importantPoints: [
                "📝 Strings are immutable - methods return new strings",
                "🔍 indexOf returns -1 if not found",
                "✂️ slice() supports negative indices, substring() doesn't",
                "✅ includes() is cleaner than indexOf > -1",
                "🔧 split() + join() = powerful combination",
                "🎯 trim() is essential for user input"
            ],

            commonMistakes: [
                "❌ Trying to modify string directly",
                "❌ Confusing substring() and substr()",
                "❌ Not handling -1 return from indexOf",
                "❌ Forgetting trim() on user input"
            ]
        },

        // Topic 21: JavaScript Number Methods
        {
            id: 21,
            number: "21",
            title: "JavaScript Number Methods",
            category: "data",
            badge: "Data Structures",
            icon: "fa-calculator",
            description: "Complete reference for working with numbers - conversion, formatting, precision, and mathematical operations.",

            examples: [
                {
                    title: "Number Conversion",
                    code: `// 🔢 Convert to number
console.log(Number("123"));      // 123
console.log(Number("123.45"));   // 123.45
console.log(Number("abc"));      // NaN

// parseInt - integer
console.log(parseInt("123"));    // 123
console.log(parseInt("123.45")); // 123
console.log(parseInt("1010", 2)); // 10 (binary)

// parseFloat - decimal
console.log(parseFloat("3.14"));   // 3.14
console.log(parseFloat("3.14abc")); // 3.14

// Unary plus
console.log(+"123"); // 123`
                },
                {
                    title: "Formatting Numbers",
                    code: `// 💰 Currency and decimal places
let num = 1234.5678;

// Fixed decimal places
console.log(num.toFixed(2)); // "1234.57"
console.log(num.toFixed(0)); // "1235"

// Precision
console.log(num.toPrecision(4)); // "1235"
console.log(num.toPrecision(2)); // "1.2e+3"

// Localized string
console.log(num.toLocaleString()); // "1,234.568"
console.log(num.toLocaleString('ne-NP')); // "१,२३४.५६८"

// Currency
let price = 1999.99;
console.log(price.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD'
})); // "$1,999.99"

console.log(price.toLocaleString('ne-NP', {
    style: 'currency',
    currency: 'NPR'
})); // "रू १,९९९.९९"`
                },
                {
                    title: "Number Validation",
                    code: `// ✅ Check if valid number
let n1 = 123;
let n2 = NaN;
let n3 = "abc";

console.log(Number.isFinite(n1)); // true
console.log(Number.isFinite(Infinity)); // false

console.log(Number.isNaN(n2)); // true
console.log(Number.isNaN(n1)); // false

console.log(Number.isInteger(10)); // true
console.log(Number.isInteger(10.5)); // false

// Safe integer (within 2^53 - 1)
console.log(Number.isSafeInteger(9007199254740991)); // true
console.log(Number.isSafeInteger(9007199254740992)); // false

// Custom validation
function isValidNumber(value) {
    return typeof value === 'number' && 
           !isNaN(value) && 
           isFinite(value);
}`
                },
                {
                    title: "Math Operations",
                    code: `// 🧮 Common math operations
let num = 5.7;

// Rounding
console.log(Math.round(num));   // 6
console.log(Math.floor(num));   // 5
console.log(Math.ceil(num));    // 6
console.log(Math.trunc(num));   // 5

// Powers and roots
console.log(Math.pow(2, 3));    // 8
console.log(Math.sqrt(16));     // 4
console.log(Math.cbrt(27));     // 3

// Min/Max
console.log(Math.max(1, 5, 3, 9, 2)); // 9
console.log(Math.min(1, 5, 3, 9, 2)); // 1

// Random numbers
console.log(Math.random());      // 0-1
console.log(Math.floor(Math.random() * 10) + 1); // 1-10

// Absolute value
console.log(Math.abs(-10));      // 10

// Trigonometric
console.log(Math.sin(Math.PI / 2)); // 1`
                },
                {
                    title: "Practical: Price Calculator",
                    code: `// 🛍️ Shopping cart calculations
function calculateTotal(price, taxRate = 0.13, discount = 0) {
    // Validate inputs
    if (!isValidNumber(price) || price < 0) {
        return { error: "Invalid price" };
    }
    
    // Calculate
    let subtotal = price;
    let discountAmount = price * (discount / 100);
    let afterDiscount = subtotal - discountAmount;
    let taxAmount = afterDiscount * taxRate;
    let total = afterDiscount + taxAmount;
    
    return {
        subtotal: subtotal.toFixed(2),
        discount: discountAmount.toFixed(2),
        tax: taxAmount.toFixed(2),
        total: total.toFixed(2),
        formatted: total.toLocaleString('en-US', {
            style: 'currency',
            currency: 'USD'
        })
    };
}

console.log(calculateTotal(1999.99, 0.13, 10));
// {
//   subtotal: "1999.99",
//   discount: "200.00",
//   tax: "233.99",
//   total: "2033.98",
//   formatted: "$2,033.98"
// }`
                },
                {
                    title: "Practical: Random ID Generator",
                    code: `// 🎲 Generate random IDs
function generateId(length = 8) {
    let result = '';
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    
    for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    
    return result;
}

function generateOTP(length = 6) {
    return Math.floor(Math.random() * Math.pow(10, length))
        .toString()
        .padStart(length, '0');
}

console.log(generateId());      // "X7kL9mN2"
console.log(generateOTP());     // "483571"
console.log(generateId(12));    // "pQ3rT8vW1xYz"`
                }
            ],

            importantPoints: [
                "🔢 Number() vs parseInt() vs parseFloat()",
                "⚠️ NaN is the only value not equal to itself",
                "💰 toFixed() returns STRING, not number",
                "🎲 Math.random() returns 0-1 (1 exclusive)",
                "🔒 Number.isNaN() is safer than isNaN()",
                "📏 Safe integer range: -2^53+1 to 2^53-1"
            ],

            commonMistakes: [
                "❌ Floating point precision issues (0.1 + 0.2)",
                "❌ Comparing NaN directly (use Number.isNaN)",
                "❌ Forgetting toFixed() returns string",
                "❌ Not validating numeric input"
            ]
        },

        // ============ ADVANCED TOPICS (Topics 22-25) ============
        {
            id: 22,
            number: "22",
            title: "JavaScript Objects",
            category: "advanced",
            badge: "Advanced",
            icon: "fa-cube",
            description: "Key-value pairs for structured data - the foundation of JavaScript's data modeling.",

            examples: [
                {
                    title: "Creating Objects",
                    code: `// 📦 Object literal
let person = {
    name: "John",
    age: 25,
    city: "Kathmandu",
    
    // Method
    greet() {
        return \`Hello, I'm \${this.name}\`;
    }
};

// Using new Object()
let car = new Object();
car.brand = "Toyota";
car.model = "Camry";

// Dynamic properties
let prop = "email";
person[prop] = "john@example.com";

console.log(person.name);      // "John"
console.log(person["age"]);    // 25
console.log(person.greet());   // "Hello, I'm John"`
                },
                {
                    title: "Object Properties",
                    code: `// 🔑 Property descriptors
let user = {
    name: "John",
    age: 25
};

// Check if property exists
console.log("name" in user);    // true
console.log(user.hasOwnProperty("age")); // true

// Get all keys/values
console.log(Object.keys(user));   // ["name", "age"]
console.log(Object.values(user)); // ["John", 25]
console.log(Object.entries(user)); // [["name","John"], ["age",25]]

// Property attributes
Object.defineProperty(user, "id", {
    value: 123,
    writable: false,  // Can't change
    enumerable: true, // Shows in loops
    configurable: false // Can't delete
});`
                },
                {
                    title: "Object Destructuring",
                    code: `// 📤 Extract properties
let user = {
    name: "John",
    age: 25,
    address: {
        city: "Kathmandu",
        country: "Nepal"
    }
};

// Basic destructuring
let { name, age } = user;
console.log(name); // "John"

// Rename variables
let { name: fullName, age: years } = user;
console.log(fullName); // "John"

// Default values
let { role = "user" } = user;
console.log(role); // "user"

// Nested destructuring
let { address: { city } } = user;
console.log(city); // "Kathmandu"

// Rest operator
let { name: n, ...rest } = user;
console.log(rest); // { age: 25, address: {...} }`
                },
                {
                    title: "Object Spread & Merge",
                    code: `// 🔀 Combining objects
let defaults = {
    theme: "light",
    notifications: true,
    language: "en"
};

let userPrefs = {
    theme: "dark",
    fontSize: 14
};

// Merge (later properties override)
let settings = { ...defaults, ...userPrefs };
console.log(settings);
// { theme: "dark", notifications: true, language: "en", fontSize: 14 }

// Object.assign (older way)
let merged = Object.assign({}, defaults, userPrefs);

// Clone object
let copy = { ...user };
let deepCopy = JSON.parse(JSON.stringify(user)); // Deep clone`
                },
                {
                    title: "Object Methods",
                    code: `// 🛠️ Useful object methods
let obj = { a: 1, b: 2, c: 3 };

// Freeze - cannot modify
Object.freeze(obj);
obj.a = 100; // Silent fail (or error in strict mode)
console.log(obj.a); // 1

// Seal - can modify existing, cannot add/delete
let sealed = { x: 1, y: 2 };
Object.seal(sealed);
sealed.x = 10; // ✅ Works
sealed.z = 20; // ❌ Can't add
delete sealed.y; // ❌ Can't delete

// Check state
console.log(Object.isFrozen(obj)); // true
console.log(Object.isSealed(sealed)); // true
console.log(Object.isExtensible(obj)); // false`
                },
                {
                    title: "this Keyword",
                    code: `// 🎯 Understanding 'this'
const obj = {
    name: "John",
    
    // Regular function - own this
    regular: function() {
        console.log(this.name);
    },
    
    // Arrow function - inherits this
    arrow: () => {
        console.log(this.name); // undefined (global this)
    },
    
    // Method shorthand
    method() {
        console.log(this.name);
    }
};

obj.regular(); // "John"
obj.method();  // "John"

// 'this' depends on how function is called
function showThis() {
    console.log(this);
}

showThis(); // window (global)
new showThis(); // {} (new instance)
obj.show = showThis;
obj.show(); // obj (object context)`
                },
                {
                    title: "Practical: LocalStorage",
                    code: `// 💾 Save/load objects
const storage = {
    save(key, data) {
        try {
            const serialized = JSON.stringify(data);
            localStorage.setItem(key, serialized);
            return true;
        } catch (e) {
            console.error("Failed to save:", e);
            return false;
        }
    },
    
    load(key, defaultValue = null) {
        try {
            const serialized = localStorage.getItem(key);
            if (serialized === null) return defaultValue;
            return JSON.parse(serialized);
        } catch (e) {
            console.error("Failed to load:", e);
            return defaultValue;
        }
    },
    
    remove(key) {
        localStorage.removeItem(key);
    },
    
    clear() {
        localStorage.clear();
    }
};

// Usage
let user = { name: "John", age: 25 };
storage.save("user", user);

let loaded = storage.load("user");
console.log(loaded); // { name: "John", age: 25 }`
                },
                {
                    title: "Practical: Form Validator",
                    code: `// ✅ Object-based validation
const validator = {
    rules: {
        name: {
            required: true,
            minLength: 3,
            maxLength: 50
        },
        email: {
            required: true,
            pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        },
        age: {
            required: false,
            min: 18,
            max: 120,
            type: 'number'
        }
    },
    
    validate(data) {
        let errors = {};
        
        for (let [field, value] of Object.entries(data)) {
            const rules = this.rules[field];
            if (!rules) continue;
            
            // Check required
            if (rules.required && !value) {
                errors[field] = \`\${field} is required\`;
                continue;
            }
            
            // Skip validation if empty and not required
            if (!value && !rules.required) continue;
            
            // Check length
            if (rules.minLength && value.length < rules.minLength) {
                errors[field] = \`\${field} must be at least \${rules.minLength} characters\`;
            }
            
            // Check pattern
            if (rules.pattern && !rules.pattern.test(value)) {
                errors[field] = \`\${field} is invalid\`;
            }
            
            // Check numeric range
            if (rules.type === 'number') {
                let num = Number(value);
                if (isNaN(num)) {
                    errors[field] = \`\${field} must be a number\`;
                } else {
                    if (rules.min && num < rules.min) {
                        errors[field] = \`\${field} must be at least \${rules.min}\`;
                    }
                    if (rules.max && num > rules.max) {
                        errors[field] = \`\${field} must be at most \${rules.max}\`;
                    }
                }
            }
        }
        
        return {
            isValid: Object.keys(errors).length === 0,
            errors
        };
    }
};

// Test
let data = {
    name: "Jo",
    email: "invalid",
    age: "150"
};

console.log(validator.validate(data));
// {
//   isValid: false,
//   errors: {
//     name: "name must be at least 3 characters",
//     email: "email is invalid",
//     age: "age must be at most 120"
//   }
// }`
                }
            ],

            importantPoints: [
                "📦 Objects are reference types (copied by reference)",
                "🔑 Use dot notation (obj.prop) or bracket notation (obj['prop'])",
                "📤 Destructuring simplifies property access",
                "🔀 Spread operator (...) for copying/merging",
                "❄️ Object.freeze() makes immutable",
                "🎯 'this' depends on execution context"
            ],

            commonMistakes: [
                "❌ Modifying frozen objects silently fails",
                "❌ Shallow copy vs deep copy confusion",
                "❌ 'this' loss in callbacks",
                "❌ Accidental global variables"
            ]
        },

        // Topic 23: JavaScript Prototype
        {
            id: 23,
            number: "23",
            title: "JavaScript Prototype",
            category: "advanced",
            badge: "Advanced",
            icon: "fa-link",
            description: "Prototypal inheritance - objects inherit properties and methods from other objects.",

            examples: [
                {
                    title: "Prototype Basics",
                    code: `// 🧬 Every object has a prototype
let obj = {};
console.log(obj.toString()); // From Object.prototype

// Prototype chain
console.log(obj.__proto__ === Object.prototype); // true
console.log(Object.prototype.__proto__); // null

// Adding to prototype
Array.prototype.first = function() {
    return this[0];
};

let arr = [10, 20, 30];
console.log(arr.first()); // 10

// Checking prototype
console.log(arr instanceof Array); // true
console.log(Array.prototype.isPrototypeOf(arr)); // true`
                },
                {
                    title: "Prototypal Inheritance",
                    code: `// 👨‍👦 Inheriting properties
let parent = {
    name: "Parent",
    greet() {
        return \`Hello from \${this.name}\`;
    }
};

// Create child inheriting from parent
let child = Object.create(parent);
child.name = "Child";

console.log(child.greet()); // "Hello from Child"
console.log(child.__proto__ === parent); // true
console.log(parent.isPrototypeOf(child)); // true

// Multiple levels
let grandchild = Object.create(child);
grandchild.name = "Grandchild";
console.log(grandchild.greet()); // "Hello from Grandchild"`
                },
                {
                    title: "Constructor Functions",
                    code: `// 🏭 Pre-ES6 class pattern
function Person(name, age) {
    this.name = name;
    this.age = age;
}

// Add methods to prototype (shared)
Person.prototype.greet = function() {
    return \`Hi, I'm \${this.name}\`;
};

Person.prototype.isAdult = function() {
    return this.age >= 18;
};

let john = new Person("John", 25);
let jane = new Person("Jane", 17);

console.log(john.greet());   // "Hi, I'm John"
console.log(jane.isAdult()); // false

// Check constructor
console.log(john.constructor === Person); // true
console.log(john instanceof Person); // true`
                },
                {
                    title: "Class Syntax (ES6+)",
                    code: `// 📚 Modern class syntax
class Animal {
    constructor(name) {
        this.name = name;
    }
    
    speak() {
        return \`\${this.name} makes a sound\`;
    }
    
    static isAnimal(obj) {
        return obj instanceof Animal;
    }
}

// Inheritance
class Dog extends Animal {
    constructor(name, breed) {
        super(name); // Call parent constructor
        this.breed = breed;
    }
    
    speak() {
        return \`\${this.name} barks\`; // Override
    }
}

let dog = new Dog("Buddy", "Labrador");
console.log(dog.speak()); // "Buddy barks"
console.log(Animal.isAnimal(dog)); // true`
                },
                {
                    title: "Prototype Chain",
                    code: `// 🔗 How JavaScript finds properties
function Grandparent() {
    this.gpProp = "grandparent";
}

Grandparent.prototype.gpMethod = function() {
    return "from grandparent";
};

function Parent() {
    Grandparent.call(this);
    this.pProp = "parent";
}

// Set up inheritance
Parent.prototype = Object.create(Grandparent.prototype);
Parent.prototype.constructor = Parent;

Parent.prototype.pMethod = function() {
    return "from parent";
};

function Child() {
    Parent.call(this);
    this.cProp = "child";
}

Child.prototype = Object.create(Parent.prototype);
Child.prototype.constructor = Child;

let child = new Child();

// Property lookup chain
console.log(child.cProp);   // "child" (own)
console.log(child.pProp);   // "parent" (from Parent)
console.log(child.gpProp);  // "grandparent" (from Grandparent)
console.log(child.gpMethod()); // "from grandparent" (from prototype)`
                }
            ],

            importantPoints: [
                "🧬 Every object has a prototype (except Object.create(null))",
                "🔗 Property lookup follows prototype chain",
                "🎯 Object.create() for prototypal inheritance",
                "📚 ES6 classes are syntactic sugar over prototypes",
                "⚡ Methods on prototype are shared, not copied",
                "🏭 Constructor functions + new keyword"
            ],

            commonMistakes: [
                "❌ Confusing __proto__ and prototype",
                "❌ Forgetting to set constructor after inheritance",
                "❌ Modifying built-in prototypes (Array.prototype)",
                "❌ Not understanding prototypal vs classical inheritance"
            ]
        },

        // Topic 24: JavaScript Modules
        {
            id: 24,
            number: "24",
            title: "JavaScript Modules",
            category: "advanced",
            badge: "Advanced",
            icon: "fa-cubes",
            description: "Organize code into reusable, encapsulated files with explicit dependencies.",

            examples: [
                {
                    title: "Export (math.js)",
                    code: `// 📤 math.js - Named exports
export const PI = 3.14159;

export function add(a, b) {
    return a + b;
}

export function subtract(a, b) {
    return a - b;
}

// Default export
export default function multiply(a, b) {
    return a * b;
}

// Export list
const square = x => x * x;
const cube = x => x ** 3;

export { square, cube };`
                },
                {
                    title: "Import (app.js)",
                    code: `// 📥 app.js - Import module
import multiply, { 
    PI, 
    add, 
    subtract,
    square,
    cube 
} from './math.js';

console.log(PI);        // 3.14159
console.log(add(5, 3)); // 8
console.log(subtract(10, 4)); // 6
console.log(multiply(4, 3)); // 12
console.log(square(5)); // 25

// Import all as namespace
import * as MathUtils from './math.js';
console.log(MathUtils.PI);
console.log(MathUtils.add(1, 2));

// Rename imports
import { 
    add as sum,
    multiply as times 
} from './math.js';`
                },
                {
                    title: "Export/Import Patterns",
                    code: `// 📁 utils.js - Multiple patterns
// Export immediately
export const API_URL = "https://api.example.com";

// Export later
const SECRET_KEY = "abc123";
const TIMEOUT = 5000;

export { SECRET_KEY, TIMEOUT };

// Re-export
export { default as Button } from './Button.js';
export * from './validators.js';

// Export class
export class User {
    constructor(name) {
        this.name = name;
    }
}`
                },
                {
                    title: "Dynamic Imports",
                    code: `// ⚡ Load on demand
// Instead of static import at top
async function loadModule() {
    try {
        const module = await import('./math.js');
        console.log(module.PI);
        console.log(module.add(10, 20));
    } catch (error) {
        console.error("Failed to load module:", error);
    }
}

// Load conditionally
if (user.needsMath) {
    const math = await import('./math.js');
}

// For large libraries
const _ = await import('lodash');`
                }
            ],

            importantPoints: [
                "📤 export - Share code with other files",
                "📥 import - Use code from other files",
                "🎯 Default export vs named exports",
                "⚡ Dynamic imports for code splitting",
                "📦 ES6 modules are static (analyzed at compile time)",
                "🔒 Modules are always strict mode"
            ],

            commonMistakes: [
                "❌ Mixing default and named import syntax",
                "❌ Forgetting .js extension in import (bundlers vary)",
                "❌ Trying to use modules in non-module contexts",
                "❌ Circular dependencies"
            ]
        },

        // Topic 25: JavaScript this Keyword
        {
            id: 25,
            number: "25",
            title: "JavaScript this Keyword",
            category: "advanced",
            badge: "Advanced",
            icon: "fa-arrow-pointer",
            description: "The 'this' keyword refers to the execution context - how a function is called determines its value.",

            examples: [
                {
                    title: "Global Context",
                    code: `// 🌍 In browser, 'this' is window
console.log(this === window); // true

function showThis() {
    console.log(this === window); // true (non-strict)
}

showThis();

// In strict mode
function strictShow() {
    'use strict';
    console.log(this); // undefined
}

strictShow();`
                },
                {
                    title: "Object Method",
                    code: `// 🎯 'this' refers to the object
const user = {
    name: "John",
    greet() {
        console.log(\`Hello, \${this.name}\`);
    },
    
    // Arrow function - no own 'this'
    arrowGreet: () => {
        console.log(\`Hello, \${this.name}\`); // undefined
    }
};

user.greet();      // "Hello, John"
user.arrowGreet(); // "Hello, undefined"`
                },

            ]
        },

        {
            id: 27,
            number: "27",
            title: "JavaScript Arrays - Advanced Methods",
            category: "advanced",
            badge: "Advanced",
            icon: "fa-code",
            description: "Advanced concepts and practical examples.",
            examples: [
                {
                    title: "Examples & Reference",
                    code: "// ============================================\n\n/*\n\ud83d\udccc ARRAY METHODS - COMPLETE REFERENCE\nAll array methods with examples, use cases, and performance notes\n*/\n\n// ============ 1. TRANSFORMATION METHODS ============\n\n// \ud83d\udd04 map() - Transform each element\nconst numbers = [1, 2, 3, 4, 5];\n\n            const doubled = numbers.map(n => n * 2);\n            console.log(doubled); // [2, 4, 6, 8, 10]\n\n            const objects = numbers.map(n => ({ value: n, isEven: n % 2 === 0 }));\n            console.log(objects);\n            // [{value:1,isEven:false}, {value:2,isEven:true}, ...]\n\n            // Real example: Format prices\n            const prices = [100, 200, 300];\n            const formatted = prices.map(p => `\u20b9${p.toFixed(2)}`);\n            console.log(formatted); // [\"\u20b9100.00\", \"\u20b9200.00\", \"\u20b9300.00\"]\n\n            // ============ 2. FILTER METHODS ============\n\n            // \ud83d\udd0d filter() - Keep elements that pass test\n            const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];\n\n            const evens = nums.filter(n => n % 2 === 0);\n            console.log(evens); // [2, 4, 6, 8, 10]\n\n            const greaterThan5 = nums.filter(n => n > 5);\n            console.log(greaterThan5); // [6, 7, 8, 9, 10]\n\n            // Real example: Filter products\n            const products = [\n                { id: 1, name: \"Laptop\", price: 1000, inStock: true },\n                { id: 2, name: \"Mouse\", price: 20, inStock: false },\n                { id: 3, name: \"Keyboard\", price: 50, inStock: true },\n                { id: 4, name: \"Monitor\", price: 300, inStock: true }\n            ];\n\n            const inStock = products.filter(p => p.inStock);\n            console.log(inStock.length); // 3\n\n            const affordable = products.filter(p => p.price < 100 && p.inStock);\n            console.log(affordable.map(p => p.name)); // [\"Keyboard\"]\n\n            // ============ 3. REDUCE METHODS ============\n\n            // \ud83d\udcca reduce() - Accumulate values\n            const values = [1, 2, 3, 4, 5];\n\n            // Sum\n            const sum = values.reduce((acc, curr) => acc + curr, 0);\n            console.log(sum); // 15\n\n            // Product\n            const product = values.reduce((acc, curr) => acc * curr, 1);\n            console.log(product); // 120\n\n            // Max value\n            const max = values.reduce((acc, curr) => Math.max(acc, curr), values[0]);\n            console.log(max); // 5\n\n            // Count occurrences\n            const fruits = [\"apple\", \"banana\", \"apple\", \"orange\", \"banana\", \"apple\"];\n            const count = fruits.reduce((acc, fruit) => {\n                acc[fruit] = (acc[fruit] || 0) + 1;\n                return acc;\n            }, {});\n            console.log(count); // { apple: 3, banana: 2, orange: 1 }\n\n            // Group by property\n            const people = [\n                { name: \"John\", age: 25, city: \"Kathmandu\" },\n                { name: \"Jane\", age: 30, city: \"Pokhara\" },\n                { name: \"Bob\", age: 25, city: \"Kathmandu\" },\n                { name: \"Alice\", age: 30, city: \"Lalitpur\" }\n            ];\n\n            const groupedByCity = people.reduce((acc, person) => {\n                acc[person.city] = acc[person.city] || [];\n                acc[person.city].push(person.name);\n                return acc;\n            }, {});\n            console.log(groupedByCity);\n            // {\n            //   Kathmandu: [\"John\", \"Bob\"],\n            //   Pokhara: [\"Jane\"],\n            //   Lalitpur: [\"Alice\"]\n            // }\n\n            // ============ 4. SEARCH METHODS ============\n\n            // \ud83d\udd0e find() - First element that passes test\n            const users = [\n                { id: 1, name: \"John\" },\n                { id: 2, name: \"Jane\" },\n                { id: 3, name: \"Bob\" }\n            ];\n\n            const user = users.find(u => u.id === 2);\n            console.log(user); // { id: 2, name: \"Jane\" }\n\n            // findIndex() - Index of first match\n            const index = users.findIndex(u => u.name === \"Bob\");\n            console.log(index); // 2\n\n            // includes() - Check if value exists\n            console.log([1, 2, 3].includes(2)); // true\n            console.log([1, 2, 3].includes(4)); // false\n\n            // some() - Any element passes test?\n            const hasEven = [1, 3, 5, 7, 8].some(n => n % 2 === 0);\n            console.log(hasEven); // true\n\n            // every() - All elements pass test?\n            const allEven = [2, 4, 6, 8].every(n => n % 2 === 0);\n            console.log(allEven); // true\n\n            // ============ 5. ITERATION METHODS ============\n\n            // \ud83d\udd04 forEach() - Loop through array\n            const items = [10, 20, 30];\n            let total = 0;\n\n            items.forEach(item => {\n                total += item;\n            });\n            console.log(total); // 60\n\n            // for...of (ES6+)\n            for(const item of items) {\n                console.log(item); // 10, 20, 30\n            }\n\n// entries() - Get index/value pairs\nfor(const [index, value] of items.entries()) {\n            console.log(`${index}: ${value}`);\n        }\n// 0: 10, 1: 20, 2: 30\n\n// ============ 6. ADD/REMOVE METHODS ============\n\n// \u2795 push() - Add to end\nconst arr = [1, 2, 3];\n    arr.push(4, 5);\n    console.log(arr); // [1, 2, 3, 4, 5]\n\n    // \u2796 pop() - Remove from end\n    const last = arr.pop();\n    console.log(last); // 5\n    console.log(arr); // [1, 2, 3, 4]\n\n    // \u2795 unshift() - Add to beginning\n    arr.unshift(0);\n    console.log(arr); // [0, 1, 2, 3, 4]\n\n    // \u2796 shift() - Remove from beginning\n    const first = arr.shift();\n    console.log(first); // 0\n    console.log(arr); // [1, 2, 3, 4]\n\n    // \u2702\ufe0f splice() - Add/remove at position\n    arr.splice(2, 0, 'a', 'b'); // Insert at index 2\n    console.log(arr); // [1, 2, 'a', 'b', 3, 4]\n\n    arr.splice(3, 2); // Remove 2 elements from index 3\n    console.log(arr); // [1, 2, 'a', 4]\n\n    // ============ 7. SLICE & CONCAT ============\n\n    // \ud83c\udf70 slice() - Extract portion (new array)\n    const original = [1, 2, 3, 4, 5];\n    const sliced = original.slice(1, 4);\n    console.log(sliced); // [2, 3, 4]\n    console.log(original); // [1, 2, 3, 4, 5] (unchanged)\n\n    // concat() - Merge arrays\n    const arr1 = [1, 2];\n    const arr2 = [3, 4];\n    const arr3 = [5, 6];\n\n    const merged = arr1.concat(arr2, arr3);\n    console.log(merged); // [1, 2, 3, 4, 5, 6]\n\n    // Spread operator (modern)\n    const merged2 = [...arr1, ...arr2, ...arr3];\n    console.log(merged2); // [1, 2, 3, 4, 5, 6]\n\n    // ============ 8. SORT & REVERSE ============\n\n    // \ud83d\udcca sort() - Sort array\n    let fruits2 =[\"banana\", \"apple\", \"orange\", \"mango\"];\n    fruits2.sort();\n    console.log(fruits2); // [\"apple\", \"banana\", \"mango\", \"orange\"]\n\n    // Numbers need compare function\n    let nums2 =[10, 5, 100, 1, 20];\n    nums2.sort(); // \u274c Wrong! Converts to strings\n    console.log(nums2); // [1, 10, 100, 20, 5]\n\n    // \u2705 Correct numeric sort\n    nums2.sort((a, b) => a - b); // Ascending\n    console.log(nums2); // [1, 5, 10, 20, 100]\n\n    nums2.sort((a, b) => b - a); // Descending\n    console.log(nums2); // [100, 20, 10, 5, 1]\n\n    // reverse() - Reverse array\n    const reversed = [1, 2, 3, 4].reverse();\n    console.log(reversed); // [4, 3, 2, 1]\n\n    // ============ 9. FLAT & FLATMAP ============\n\n    // \ud83c\udfe2 flat() - Flatten nested arrays\n    const nested = [1, [2, 3], [4, [5, 6]]];\n    console.log(nested.flat()); // [1, 2, 3, 4, [5, 6]]\n    console.log(nested.flat(2)); // [1, 2, 3, 4, 5, 6]\n\n    // flatMap() - Map then flat (one level)\n    const sentences = [\"Hello world\", \"JavaScript is awesome\"];\n    const words = sentences.flatMap(s => s.split(' '));\n    console.log(words); // [\"Hello\", \"world\", \"JavaScript\", \"is\", \"awesome\"]\n\n    // ============ 10. STATIC METHODS ============\n\n    // Array.from() - Create from array-like\n    const str2 = \"hello\";\n    const charArray = Array.from(str2);\n    console.log(charArray); // [\"h\", \"e\", \"l\", \"l\", \"o\"]\n\n    // With mapping\n    const doubled2 = Array.from([1, 2, 3], x => x * 2);\n    console.log(doubled2); // [2, 4, 6]\n\n    // Array.of() - Create with given elements\n    const arr4 = Array.of(5); // [5] (not length)\n    const arr5 = Array.of(1, 2, 3); // [1, 2, 3]\n    console.log(arr4, arr5);\n\n    // Array.isArray() - Check if array\n    console.log(Array.isArray([1, 2, 3])); // true\n    console.log(Array.isArray({})); // false\n\n    // ============ 11. PERFORMANCE COMPARISON ============\n\n    const performanceTest = {\n        \"for loop\": \"\u26a1 Fastest (especially with cache)\",\n        \"forEach\": \"\u26a1 Very fast, cleaner syntax\",\n        \"for...of\": \"\u26a1 Fast, works with any iterable\",\n        \"map/filter/reduce\": \"\u26a1 Readable, chainable\",\n        \"while\": \"\u26a1 Fast, more control\",\n        \"for...in\": \"\ud83d\udc0c Slow, avoid for arrays\"\n    };\n\n    console.table(performanceTest);\n\n    // ============ 12. PRACTICAL: DATA PIPELINE ============\n\n    // Real-world example: Process e-commerce data\n    const orders = [\n        { id: 1, customer: \"John\", items: [\"laptop\", \"mouse\"], total: 1200, status: \"delivered\" },\n        { id: 2, customer: \"Jane\", items: [\"keyboard\"], total: 80, status: \"pending\" },\n        { id: 3, customer: \"Bob\", items: [\"monitor\", \"cable\"], total: 350, status: \"delivered\" },\n        { id: 4, customer: \"Alice\", items: [\"desk\"], total: 250, status: \"cancelled\" },\n        { id: 5, customer: \"John\", items: [\"headphones\"], total: 150, status: \"delivered\" }\n    ];\n\n    // Pipeline: Filter -> Transform -> Aggregate\n    const result = orders\n        .filter(order => order.status === \"delivered\") // Only delivered\n        .map(order => ({ // Transform\n            customer: order.customer,\n            total: order.total,\n            itemCount: order.items.length\n        }))\n        .reduce((acc, order) => { // Aggregate\n            acc.totalRevenue += order.total;\n            acc.totalItems += order.itemCount;\n            acc.customers.add(order.customer);\n            return acc;\n        }, { totalRevenue: 0, totalItems: 0, customers: new Set() });\n\n    console.log({\n        totalRevenue: `$${result.totalRevenue}`,\n        totalItems: result.totalItems,\n        uniqueCustomers: result.customers.size\n    });\n    // { totalRevenue: \"$1700\", totalItems: 5, uniqueCustomers: 2 }\n\n    // ============ 13. ARRAY METHOD CHEAT SHEET ============\n\n    const arrayCheatSheet = {\n        \"Create\": \"[], new Array(), Array.from(), Array.of()\",\n        \"Add\": \"push(), unshift(), splice(), concat()\",\n        \"Remove\": \"pop(), shift(), splice(), slice()\",\n        \"Transform\": \"map(), flatMap(), filter(), reduce()\",\n        \"Find\": \"find(), findIndex(), indexOf(), includes()\",\n        \"Check\": \"some(), every(), includes()\",\n        \"Loop\": \"forEach(), for...of, entries()\",\n        \"Sort\": \"sort(), reverse()\",\n        \"Join\": \"join(), toString()\",\n        \"Split\": \"split() (string method)\",\n\n        \"Time Complexity\": {\n            \"Access\": \"O(1)\",\n            \"Search\": \"O(n)\",\n            \"Insert/Remove (end)\": \"O(1)\",\n            \"Insert/Remove (beginning)\": \"O(n)\",\n            \"Sort\": \"O(n log n)\"\n        }\n    };\n\n    console.table(arrayCheatSheet);\n\n    /**\n     * \ud83d\udccc SUMMARY - ARRAY METHODS\n     * \n     * \u2705 Use map() for transformation\n     * \u2705 Use filter() for selection\n     * \u2705 Use reduce() for accumulation\n     * \u2705 Use find() for single item search\n     * \u2705 Use some()/every() for condition checks\n     * \n     * \u274c Common mistakes:\n     * - Forgetting sort() converts to strings\n     * - Not using index for key in React\n     * - Mutating array while iterating\n     * - Using for...in for arrays\n     */\n\n    // ============================================" 
                }
            ]
        },

        {
            id: 28,
            number: "28",
            title: "JavaScript String - Advanced Methods",
            category: "advanced",
            badge: "Advanced",
            icon: "fa-code",
            description: "Advanced concepts and practical examples.",
            examples: [
                {
                    title: "Examples & Reference",
                    code: "// ============================================\n\n    /*\n    \ud83d\udccc STRING METHODS - COMPLETE REFERENCE\n    Strings are immutable - all methods return new strings\n    */\n\n    // ============ 1. STRING CREATION & ACCESS ============\n\n    // \ud83d\udcdd Creating strings\n    const str1 = \"Double quotes\";\n    const str2 = 'Single quotes';\n    const str3 = `Template literals`; // ES6+\n\n    // Multi-line strings\n    const multiLine = `\n  This is\n  a multi-line\n  string\n`;\n\n    // String constructor (avoid)\n    const str4 = new String(\"Hello\"); // Object, not primitive\n\n    // Access characters\n    const text = \"JavaScript\";\n    console.log(text[0]);        // \"J\"\n    console.log(text.charAt(4)); // \"S\"\n    console.log(text.charCodeAt(0)); // 74 (ASCII code)\n\n    // String length\n    console.log(text.length); // 10\n\n    // ============ 2. CASE CONVERSION ============\n\n    // \ud83d\udd24 Changing case\n    const mixed = \"JaVaScRiPt\";\n\n    console.log(mixed.toUpperCase()); // \"JAVASCRIPT\"\n    console.log(mixed.toLowerCase()); // \"javascript\"\n\n    // Title case (custom)\n    function toTitleCase(str) {\n        return str.toLowerCase()\n            .split(' ')\n            .map(word => word.charAt(0).toUpperCase() + word.slice(1))\n            .join(' ');\n}\n\nconsole.log(toTitleCase(\"hello world javascript\")); // \"Hello World Javascript\"\n\n// ============ 3. SEARCHING METHODS ============\n\n// \ud83d\udd0d Finding substrings\nconst sentence = \"The quick brown fox jumps over the lazy dog\";\n\n// indexOf() - first occurrence\nconsole.log(sentence.indexOf(\"fox\"));     // 16\nconsole.log(sentence.indexOf(\"cat\"));     // -1 (not found)\n\n// lastIndexOf() - last occurrence\nconsole.log(sentence.lastIndexOf(\"the\")); // 31\n\n// includes() - boolean (ES6)\nconsole.log(sentence.includes(\"brown\"));  // true\nconsole.log(sentence.includes(\"red\"));    // false\n\n// startsWith() / endsWith()\nconsole.log(sentence.startsWith(\"The\"));  // true\nconsole.log(sentence.endsWith(\"dog\"));    // true\nconsole.log(sentence.endsWith(\"cat\"));    // false\n\n// search() - regex supported\nconsole.log(sentence.search(/fox/));      // 16\nconsole.log(sentence.search(/cat/));      // -1\n\n// ============ 4. EXTRACTING SUBSTRINGS ============\n\n// \u2702\ufe0f Getting parts of string\nconst str = \"JavaScript Programming\";\n\n// slice(start, end) - end not included\nconsole.log(str.slice(0, 10));    // \"JavaScript\"\nconsole.log(str.slice(11));       // \"Programming\"\nconsole.log(str.slice(-11));      // \"Programming\"\nconsole.log(str.slice(4, 8));     // \"Scri\"\n\n// substring() - similar but negative = 0\nconsole.log(str.substring(0, 10)); // \"JavaScript\"\nconsole.log(str.substring(4, 8));  // \"Scri\"\n\n// substr() - deprecated, avoid using\nconsole.log(str.substr(4, 6));     // \"Script\" (deprecated)\n\n// split() - string to array\nconst csv = \"apple,banana,orange,grape\";\nconst fruits = csv.split(\",\");\nconsole.log(fruits); // [\"apple\", \"banana\", \"orange\", \"grape\"]\n\n// With limit\nconsole.log(csv.split(\",\", 2)); // [\"apple\", \"banana\"]\n\n// Split by character\nconsole.log(\"hello\".split(\"\")); // [\"h\",\"e\",\"l\",\"l\",\"o\"]\n\n// ============ 5. MODIFYING STRINGS ============\n\n// \ud83d\udd27 String transformations (always return NEW string)\n\n// trim() - remove whitespace\nconst padded = \"   Hello World!   \";\nconsole.log(padded.trim());       // \"Hello World!\"\nconsole.log(padded.trimStart());  // \"Hello World!   \"\nconsole.log(padded.trimEnd());    // \"   Hello World!\"\n\n// replace() - replace first occurrence\nlet text2 = \"I love JavaScript. JavaScript is awesome!\";\nconsole.log(text2.replace(\"JavaScript\", \"JS\"));\n// \"I love JS. JavaScript is awesome!\"\n\n// replaceAll() - replace all occurrences (ES2021)\nconsole.log(text2.replaceAll(\"JavaScript\", \"JS\"));\n// \"I love JS. JS is awesome!\"\n\n// Regular expression with global flag\nconsole.log(text2.replace(/JavaScript/g, \"JS\"));\n// \"I love JS. JS is awesome!\"\n\n// concat() - combine strings\nconsole.log(\"Hello\".concat(\" \", \"World\")); // \"Hello World\"\n\n// repeat() - repeat string\nconsole.log(\"Hi\".repeat(3)); // \"HiHiHi\"\nconsole.log(\"=\".repeat(20)); // \"====================\"\n\n// padStart() / padEnd() - padding\nconsole.log(\"5\".padStart(3, \"0\"));    // \"005\"\nconsole.log(\"123\".padStart(10, \"-\")); // \"-------123\"\nconsole.log(\"Hello\".padEnd(10, \"!\")); // \"Hello!!!!!\"\n\n// ============ 6. TEMPLATE LITERALS (ES6+) ============\n\n// \ud83d\udccb Advanced string interpolation\n\nconst name = \"John\";\nconst age = 25;\nconst city = \"Kathmandu\";\n\n// Basic interpolation\nconst greeting = `Hello, I'm ${name} and I'm ${age} years old.`;\nconsole.log(greeting);\n\n// Expressions inside ${}\nconst math = `5 + 3 = ${5 + 3}`;\nconsole.log(math); // \"5 + 3 = 8\"\n\n// Function calls\nconst upper = `Hello ${name.toUpperCase()}`;\nconsole.log(upper); // \"Hello JOHN\"\n\n// Ternary operators\nconst status = `You are ${age >= 18 ? \"an adult\" : \"a minor\"}`;\nconsole.log(status); // \"You are an adult\"\n\n// Tagged templates (advanced)\nfunction highlight(strings, ...values) {\n    return strings.reduce((result, str, i) => {\n        const value = values[i] ? `<mark>${values[i]}</mark>` : '';\n        return result + str + value;\n    }, '');\n}\n\nconst highlighted = highlight`Hello ${name}, you are ${age} years old.`;\nconsole.log(highlighted); // Hello <mark>John</mark>, you are <mark>25</mark> years old.\n\n// ============ 7. REGULAR EXPRESSIONS WITH STRINGS ============\n\n// \ud83c\udfaf Pattern matching\n\n// test() - returns boolean\nconst emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;\nconsole.log(emailRegex.test(\"user@example.com\")); // true\nconsole.log(emailRegex.test(\"invalid-email\"));    // false\n\n// match() - returns matches\nconst quote = \"The rain in Nepal stays mainly in the plain\";\nconst matches = quote.match(/ain/g);\nconsole.log(matches); // [\"ain\", \"ain\", \"ain\", \"ain\"]\n\n// matchAll() - returns iterator (ES2020)\nconst regex = /[a-z]+/g;\nconst text3 = \"Hello 123 World 456\";\nconst matches2 = [...text3.matchAll(/[a-z]+/gi)];\nconsole.log(matches2.map(m => m[0])); // [\"Hello\", \"World\"]\n\n// search() - returns index\nconsole.log(quote.search(/rain/)); // 4\n\n// ============ 8. STRING COMPARISON ============\n\n// \ud83d\udd04 Comparing strings\nconst a = \"apple\";\nconst b = \"banana\";\n\nconsole.log(a < b);  // true (alphabetical)\nconsole.log(a > b);  // false\nconsole.log(a === \"apple\"); // true\n\n// localeCompare() - language-aware comparison\nconsole.log(\"\u00e4\".localeCompare(\"z\")); // -1 (\u00e4 comes before z)\n\n// Case-insensitive comparison\nfunction compareCaseInsensitive(str1, str2) {\n    return str1.toLowerCase() === str2.toLowerCase();\n}\n\nconsole.log(compareCaseInsensitive(\"Hello\", \"HELLO\")); // true\n\n// ============ 9. UNICODE & INTERNATIONALIZATION ============\n\n// \ud83c\udf0d Working with international text\n\n// Normalize Unicode\nconst nfd = \"\u00e9\".normalize(\"NFD\");\nconsole.log(nfd); // \"e\u0301\" (e + combining acute)\n\n// Length of Unicode strings\nconst emoji = \"\ud83d\ude0a\";\nconsole.log(emoji.length); // 2 (surrogate pair)\nconsole.log([...emoji].length); // 1 (proper count)\n\n// Internationalization\nconst number = 123456.789;\nconsole.log(number.toLocaleString('en-US')); // \"123,456.789\"\nconsole.log(number.toLocaleString('ne-NP')); // \"\u0967,\u0968\u0969,\u096a\u096b\u096c.\u096d\u096e\u096f\"\n\nconst date = new Date();\nconsole.log(date.toLocaleDateString('en-US')); // \"2/13/2026\"\nconsole.log(date.toLocaleDateString('ne-NP')); // \"\u0968\u0966\u0968\u096c-\u0966\u0968-\u0967\u0969\"\n\n// ============ 10. PRACTICAL: STRING VALIDATORS ============\n\n// \u2705 Real-world validation functions\n\nconst validators = {\n    // Email validation\n    isEmail(str) {\n        const regex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;\n        return regex.test(str);\n    },\n\n    // Phone number (Nepal format)\n    isNepaliPhone(str) {\n        const regex = /^(98|97)\\d{8}$/;\n        return regex.test(str.replace(/\\s/g, ''));\n    },\n\n    // Strong password\n    isStrongPassword(str) {\n        return str.length >= 8 &&\n            /[A-Z]/.test(str) &&\n            /[a-z]/.test(str) &&\n            /[0-9]/.test(str) &&\n            /[^A-Za-z0-9]/.test(str);\n    },\n\n    // URL validation\n    isURL(str) {\n        try {\n            new URL(str);\n            return true;\n        } catch {\n            return false;\n        }\n    },\n\n    // Contains only letters and spaces\n    isAlphabetic(str) {\n        return /^[A-Za-z\\s]+$/.test(str);\n    },\n\n    // Contains only numbers\n    isNumeric(str) {\n        return /^\\d+$/.test(str);\n    },\n\n    // PAN number (Nepal)\n    isNepaliPAN(str) {\n        return /^\\d{9}$/.test(str);\n    }\n};\n\nconsole.log(validators.isEmail(\"user@example.com\")); // true\nconsole.log(validators.isStrongPassword(\"Pass@123\")); // true\nconsole.log(validators.isNepaliPhone(\"9841234567\")); // true\n\n// ============ 11. PRACTICAL: STRING UTILITIES ============\n\n// \ud83d\udee0\ufe0f Common string manipulation utilities\n\nconst stringUtils = {\n    // Truncate with ellipsis\n    truncate(str, length = 30) {\n        if (str.length <= length) return str;\n        return str.slice(0, length) + \"...\";\n    },\n\n    // Slug generator (URL friendly)\n    slugify(str) {\n        return str\n            .toLowerCase()\n            .trim()\n            .replace(/[^\\w\\s-]/g, '')\n            .replace(/[\\s_-]+/g, '-')\n            .replace(/^-+|-+$/g, '');\n    },\n\n    // Capitalize first letter\n    capitalize(str) {\n        return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();\n    },\n\n    // Camel case to kebab case\n    camelToKebab(str) {\n        return str.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();\n    },\n\n    // Reverse string\n    reverse(str) {\n        return str.split('').reverse().join('');\n    },\n\n    // Count words\n    wordCount(str) {\n        return str.trim().split(/\\s+/).filter(Boolean).length;\n    },\n\n    // Mask email\n    maskEmail(email) {\n        const [local, domain] = email.split('@');\n        const masked = local.slice(0, 3) + '*'.repeat(local.length - 3);\n        return `${masked}@${domain}`;\n    },\n\n    // Extract hashtags\n    extractHashtags(str) {\n        return str.match(/#[a-zA-Z0-9_]+/g) || [];\n    }\n};\n\n// Usage examples\nconsole.log(stringUtils.truncate(\"This is a very long string\", 10)); // \"This is a...\"\nconsole.log(stringUtils.slugify(\"Hello World! JavaScript is Awesome\")); // \"hello-world-javascript-is-awesome\"\nconsole.log(stringUtils.maskEmail(\"john.doe@example.com\")); // \"joh******@example.com\"\nconsole.log(stringUtils.extractHashtags(\"I love #JavaScript and #Coding\")); // [\"#JavaScript\", \"#Coding\"]\n\n// ============ 12. STRING PERFORMANCE ============\n\n// \u26a1 Efficient string concatenation\n\n// \u274c Slow for many concatenations\nlet slow = \"\";\nfor (let i = 0; i < 1000; i++) {\n    slow += i + \" \"; // Creates new string each iteration\n}\n\n// \u2705 Fast - use array join\nconst parts = [];\nfor (let i = 0; i < 1000; i++) {\n    parts.push(i);\n}\nconst fast = parts.join(\" \");\n\n// \u2705 Modern - template literals\nconst name2 = \"John\";\nconst age2 = 25;\nconst bio = `Name: ${name2}, Age: ${age2}`;\n\n// ============ 13. STRING CHEAT SHEET ============\n\nconst stringCheatSheet = {\n    \"Creation\": \"'', \\\"\\\", `` (template)\",\n    \"Access\": \"str[index], charAt(), charCodeAt()\",\n    \"Case\": \"toUpperCase(), toLowerCase()\",\n    \"Search\": \"indexOf(), lastIndexOf(), includes(), startsWith(), endsWith()\",\n    \"Extract\": \"slice(), substring(), split()\",\n    \"Modify\": \"replace(), replaceAll(), trim(), concat(), repeat()\",\n    \"Pad\": \"padStart(), padEnd()\",\n    \"Transform\": \"split() + join()\",\n    \"Regex\": \"match(), matchAll(), search(), replace()\",\n\n    \"Escape Sequences\": {\n        \"\\\\n\": \"New line\",\n        \"\\\\t\": \"Tab\",\n        \"\\\\'\": \"Single quote\",\n        '\\\\\"': \"Double quote\",\n        \"\\\\\\\\\": \"Backslash\"\n    }\n};\n\nconsole.table(stringCheatSheet);\n\n/**\n * \ud83d\udccc SUMMARY - STRING METHODS\n * \n * \u2705 Strings are immutable - methods return new strings\n * \u2705 Use includes() instead of indexOf() > -1\n * \u2705 Use template literals for interpolation\n * \u2705 Use replaceAll() or regex with /g for all matches\n * \u2705 trim() is essential for user input\n * \n * \u274c Common mistakes:\n * - Forgetting strings are immutable\n * - Using substr() (deprecated)\n * - Not handling whitespace with trim()\n * - Inefficient concatenation in loops\n */\n\n\n// ============================================" 
                }
            ]
        },

        {
            id: 29,
            number: "29",
            title: "JavaScript Number & Math - Complete Guide",
            category: "advanced",
            badge: "Advanced",
            icon: "fa-code",
            description: "Advanced concepts and practical examples.",
            examples: [
                {
                    title: "Examples & Reference",
                    code: "// ============================================\n\n/*\n\ud83d\udccc NUMBER - Complete Reference\nWorking with numbers, math operations, and precision\n*/\n\n// ============ 1. NUMBER CREATION ============\n\n// \ud83d\udd22 Different ways to create numbers\nconst int1 = 42;           // Integer\nconst int2 = 0b101010;     // Binary (42)\nconst int3 = 0o52;         // Octal (42)\nconst int4 = 0x2A;         // Hexadecimal (42)\n\nconst float1 = 3.14;       // Float\nconst float2 = .5;         // 0.5\nconst float3 = 2e3;        // 2000 (scientific)\nconst float4 = 1e-3;       // 0.001\n\n// Number constructor (avoid)\nconst numObj = new Number(42); // Object, not primitive\n\nconsole.log(0b101010 === 42); // true\nconsole.log(0x2A === 42);     // true\n\n// ============ 2. NUMBER CONVERSION ============\n\n// \ud83d\udd04 Convert to number\nconsole.log(Number(\"123\"));     // 123\nconsole.log(Number(\"123.45\"));  // 123.45\nconsole.log(Number(\"abc\"));     // NaN\nconsole.log(Number(\"\"));        // 0\nconsole.log(Number(true));      // 1\nconsole.log(Number(false));     // 0\nconsole.log(Number(null));      // 0\nconsole.log(Number(undefined)); // NaN\n\n// parseInt() - integer\nconsole.log(parseInt(\"123\"));     // 123\nconsole.log(parseInt(\"123.45\"));  // 123\nconsole.log(parseInt(\"abc\"));     // NaN\nconsole.log(parseInt(\"123abc\"));  // 123\nconsole.log(parseInt(\"abc123\"));  // NaN\n\n// With radix/base\nconsole.log(parseInt(\"1010\", 2)); // 10 (binary)\nconsole.log(parseInt(\"FF\", 16));  // 255 (hex)\nconsole.log(parseInt(\"77\", 8));   // 63 (octal)\n\n// parseFloat() - decimal\nconsole.log(parseFloat(\"3.14\"));    // 3.14\nconsole.log(parseFloat(\"3.14abc\")); // 3.14\nconsole.log(parseFloat(\"abc3.14\")); // NaN\n\n// Unary plus operator\nconsole.log(+\"123\");    // 123\nconsole.log(+true);     // 1\nconsole.log(+false);    // 0\nconsole.log(+null);     // 0\nconsole.log(+\"\");       // 0\n\n// ============ 3. NUMBER FORMATTING ============\n\n// \ud83d\udcb0 Formatting numbers\n\nconst num = 1234.5678;\n\n// toFixed() - decimal places (returns STRING)\nconsole.log(num.toFixed(2));    // \"1234.57\"\nconsole.log(num.toFixed(0));    // \"1235\"\nconsole.log(num.toFixed(5));    // \"1234.56780\"\n\n// toPrecision() - significant digits\nconsole.log(num.toPrecision(4)); // \"1235\"\nconsole.log(num.toPrecision(2)); // \"1.2e+3\"\nconsole.log(num.toPrecision(6)); // \"1234.57\"\n\n// toExponential() - scientific notation\nconsole.log(num.toExponential());    // \"1.2345678e+3\"\nconsole.log(num.toExponential(2));   // \"1.23e+3\"\nconsole.log(num.toExponential(4));   // \"1.2346e+3\"\n\n// toLocaleString() - localized formatting\nconst bigNum = 1234567.89;\n\nconsole.log(bigNum.toLocaleString('en-US'));    // \"1,234,567.89\"\nconsole.log(bigNum.toLocaleString('de-DE'));    // \"1.234.567,89\"\nconsole.log(bigNum.toLocaleString('ne-NP'));    // \"\u0967\u0968,\u0969\u096a,\u096b\u096c\u096d.\u096e\u096f\"\n\n// Currency formatting\nconst price = 1999.99;\n\nconst usd = price.toLocaleString('en-US', {\n    style: 'currency',\n    currency: 'USD'\n}); // \"$1,999.99\"\n\nconst eur = price.toLocaleString('de-DE', {\n    style: 'currency',\n    currency: 'EUR'\n}); // \"1.999,99 \u20ac\"\n\nconst npr = price.toLocaleString('ne-NP', {\n    style: 'currency',\n    currency: 'NPR'\n}); // \"\u0930\u0942 \u0967,\u096f\u096f\u096f.\u096f\u096f\"\n\nconsole.log({ usd, eur, npr });\n\n// Percentage\nconst ratio = 0.7523;\nconsole.log(ratio.toLocaleString('en-US', {\n    style: 'percent',\n    minimumFractionDigits: 1\n})); // \"75.2%\"\n\n// ============ 4. NUMBER VALIDATION ============\n\n// \u2705 Checking if valid number\n\nconst test1 = 123;\nconst test2 = NaN;\nconst test3 = Infinity;\nconst test4 = -Infinity;\nconst test5 = 0;\n\n// Number.isNaN() - true only for NaN\nconsole.log(Number.isNaN(test2)); // true\nconsole.log(Number.isNaN(test1)); // false\n\n// isNaN() - converts to number first (avoid)\nconsole.log(isNaN(\"abc\")); // true (converts \"abc\" to NaN)\nconsole.log(isNaN(\"123\")); // false (converts to 123)\n\n// Number.isFinite() - no Infinity/NaN\nconsole.log(Number.isFinite(test1)); // true\nconsole.log(Number.isFinite(test3)); // false\nconsole.log(Number.isFinite(test2)); // false\n\n// isFinite() - converts first\nconsole.log(isFinite(\"123\")); // true\nconsole.log(isFinite(\"abc\")); // false\n\n// Number.isInteger()\nconsole.log(Number.isInteger(42));    // true\nconsole.log(Number.isInteger(42.0));  // true\nconsole.log(Number.isInteger(42.5));  // false\n\n// Number.isSafeInteger() - within \u00b12^53-1\nconsole.log(Number.isSafeInteger(9007199254740991)); // true\nconsole.log(Number.isSafeInteger(9007199254740992)); // false\n\n// Custom validation\nfunction isValidNumber(value) {\n    return typeof value === 'number' &&\n        !Number.isNaN(value) &&\n        Number.isFinite(value);\n}\n\nconsole.log(isValidNumber(42));      // true\nconsole.log(isValidNumber(NaN));     // false\nconsole.log(isValidNumber(\"42\"));    // false\nconsole.log(isValidNumber(Infinity)); // false\n\n// ============ 5. NUMBER PROPERTIES ============\n\n// \ud83d\udcca Number constants\nconsole.log(Number.MAX_VALUE);      // 1.7976931348623157e+308\nconsole.log(Number.MIN_VALUE);      // 5e-324\nconsole.log(Number.MAX_SAFE_INTEGER); // 9007199254740991\nconsole.log(Number.MIN_SAFE_INTEGER); // -9007199254740991\nconsole.log(Number.EPSILON);        // 2.220446049250313e-16\nconsole.log(Number.POSITIVE_INFINITY); // Infinity\nconsole.log(Number.NEGATIVE_INFINITY); // -Infinity\nconsole.log(Number.NaN);           // NaN\n\n// ============ 6. MATH OBJECT ============\n\n// \ud83e\uddee Complete Math reference\n\n// Basic operations\nconsole.log(Math.abs(-5));      // 5\nconsole.log(Math.sign(-5));     // -1\nconsole.log(Math.sign(5));      // 1\nconsole.log(Math.sign(0));      // 0\n\n// Rounding\nconst n = 5.7;\nconsole.log(Math.round(n));     // 6 (nearest integer)\nconsole.log(Math.floor(n));     // 5 (down)\nconsole.log(Math.ceil(n));      // 6 (up)\nconsole.log(Math.trunc(n));     // 5 (remove decimal)\nconsole.log(Math.round(5.5));   // 6\nconsole.log(Math.round(5.4));   // 5\n\n// Powers and roots\nconsole.log(Math.pow(2, 3));    // 8\nconsole.log(Math.sqrt(16));     // 4\nconsole.log(Math.cbrt(27));     // 3\nconsole.log(Math.hypot(3, 4));  // 5 (Pythagoras)\n\n// Min/Max\nconsole.log(Math.max(1, 5, 3, 9, 2));  // 9\nconsole.log(Math.min(1, 5, 3, 9, 2));  // 1\n\n// With arrays\nconst arr = [1, 5, 3, 9, 2];\nconsole.log(Math.max(...arr));   // 9\nconsole.log(Math.min(...arr));   // 1\n\n// Random numbers\nconsole.log(Math.random());              // 0.0 - 0.999...\nconsole.log(Math.floor(Math.random() * 10));      // 0-9\nconsole.log(Math.floor(Math.random() * 10) + 1); // 1-10\nconsole.log(Math.floor(Math.random() * 100) + 1); // 1-100\n\n// Random in range\nfunction randomRange(min, max) {\n    return Math.floor(Math.random() * (max - min + 1)) + min;\n}\nconsole.log(randomRange(50, 100)); // 50-100\n\n// Trigonometric\nconsole.log(Math.sin(Math.PI / 2));     // 1\nconsole.log(Math.cos(0));              // 1\nconsole.log(Math.tan(Math.PI / 4));    // 1\nconsole.log(Math.asin(1));            // 1.5707 (\u03c0/2)\nconsole.log(Math.acos(1));            // 0\nconsole.log(Math.atan(1));            // 0.7854 (\u03c0/4)\n\n// Logarithms\nconsole.log(Math.log(1));             // 0\nconsole.log(Math.log(Math.E));        // 1\nconsole.log(Math.log10(100));         // 2\nconsole.log(Math.log2(8));            // 3\n\n// ============ 7. BIGINT ============\n\n// \ud83d\udd22 For very large integers\n\nconst big1 = 123456789012345678901234567890n;\nconst big2 = BigInt(\"123456789012345678901234567890\");\nconst big3 = BigInt(9007199254740991); // Safe integer\n\n// Operations\nconst sum2 = big1 + 10n;\nconst product2 = big1 * 2n;\nconst power2 = big1 ** 2n;\n\nconsole.log(typeof big1); // \"bigint\"\n\n// Cannot mix with regular numbers\n// const mixed = big1 + 10; // \u274c TypeError\n\n// Comparison works\nconsole.log(10n > 5);  // true\nconsole.log(10n == 10); // true\nconsole.log(10n === 10); // false (different types)\n\n// ============ 8. FLOATING POINT PRECISION ============\n\n// \u26a0\ufe0f JavaScript uses IEEE 754 floating point\n\nconsole.log(0.1 + 0.2);        // 0.30000000000000004 (not 0.3!)\nconsole.log(0.1 + 0.2 === 0.3); // false\n\n// Solutions\n\n// 1. Use toFixed()\nconst sum3 = (0.1 + 0.2).toFixed(2);\nconsole.log(sum3 === \"0.30\"); // true\n\n// 2. Use epsilon comparison\nfunction areEqual(a, b, epsilon = Number.EPSILON) {\n    return Math.abs(a - b) < epsilon;\n}\nconsole.log(areEqual(0.1 + 0.2, 0.3)); // true\n\n// 3. Scale to integers\nconst price1 = 0.10;\nconst price2 = 0.20;\nconst total = (price1 * 100 + price2 * 100) / 100;\nconsole.log(total); // 0.3\n\n// ============ 9. PRACTICAL: FINANCE CALCULATOR ============\n\n// \ud83d\udcb0 Real-world financial calculations\n\nconst finance = {\n    // Simple interest\n    simpleInterest(principal, rate, time) {\n        const interest = principal * (rate / 100) * time;\n        return {\n            interest: Number(interest.toFixed(2)),\n            total: Number((principal + interest).toFixed(2))\n        };\n    },\n\n    // Compound interest\n    compoundInterest(principal, rate, time, frequency = 12) {\n        const r = rate / 100 / frequency;\n        const n = frequency * time;\n        const amount = principal * Math.pow(1 + r, n);\n\n        return {\n            amount: Number(amount.toFixed(2)),\n            interest: Number((amount - principal).toFixed(2))\n        };\n    },\n\n    // EMI calculator\n    calculateEMI(principal, rate, months) {\n        const r = rate / 100 / 12;\n        const emi = principal * r * Math.pow(1 + r, months) /\n            (Math.pow(1 + r, months) - 1);\n\n        const totalPayment = emi * months;\n        const totalInterest = totalPayment - principal;\n\n        return {\n            emi: Number(emi.toFixed(2)),\n            totalPayment: Number(totalPayment.toFixed(2)),\n            totalInterest: Number(totalInterest.toFixed(2))\n        };\n    },\n\n    // Currency converter\n    convertCurrency(amount, fromRate, toRate) {\n        const converted = amount * (toRate / fromRate);\n        return Number(converted.toFixed(2));\n    },\n\n    // Discount calculator\n    applyDiscount(price, discountPercent) {\n        const discount = price * (discountPercent / 100);\n        const finalPrice = price - discount;\n\n        return {\n            original: price,\n            discount: Number(discount.toFixed(2)),\n            final: Number(finalPrice.toFixed(2)),\n            saved: `${discountPercent}%`\n        };\n    },\n\n    // Tax calculator\n    calculateTax(amount, taxRate) {\n        const tax = amount * (taxRate / 100);\n        return {\n            subtotal: amount,\n            tax: Number(tax.toFixed(2)),\n            total: Number((amount + tax).toFixed(2))\n        };\n    }\n};\n\n// Usage examples\nconsole.log(finance.simpleInterest(10000, 5, 3));\n// { interest: 1500, total: 11500 }\n\nconsole.log(finance.compoundInterest(10000, 5, 3, 12));\n// { amount: 11614.72, interest: 1614.72 }\n\nconsole.log(finance.calculateEMI(500000, 10, 60));\n// { emi: 10618.33, totalPayment: 637099.80, totalInterest: 137099.80 }\n\n// ============ 10. PRACTICAL: STATISTICS CALCULATOR ============\n\n// \ud83d\udcca Statistical operations\n\nconst statistics = {\n    // Sum\n    sum(arr) {\n        return arr.reduce((acc, val) => acc + val, 0);\n    },\n\n    // Mean (average)\n    mean(arr) {\n        return this.sum(arr) / arr.length;\n    },\n\n    // Median\n    median(arr) {\n        const sorted = [...arr].sort((a, b) => a - b);\n        const mid = Math.floor(sorted.length / 2);\n\n        if (sorted.length % 2 === 0) {\n            return (sorted[mid - 1] + sorted[mid]) / 2;\n        }\n        return sorted[mid];\n    },\n\n    // Mode\n    mode(arr) {\n        const frequency = {};\n        let maxFreq = 0;\n        let modes = [];\n\n        arr.forEach(num => {\n            frequency[num] = (frequency[num] || 0) + 1;\n            if (frequency[num] > maxFreq) {\n                maxFreq = frequency[num];\n            }\n        });\n\n        for (let num in frequency) {\n            if (frequency[num] === maxFreq) {\n                modes.push(Number(num));\n            }\n        }\n\n        return modes;\n    },\n\n    // Range\n    range(arr) {\n        return Math.max(...arr) - Math.min(...arr);\n    },\n\n    // Variance\n    variance(arr) {\n        const mean = this.mean(arr);\n        const squaredDiffs = arr.map(num => Math.pow(num - mean, 2));\n        return this.mean(squaredDiffs);\n    },\n\n    // Standard deviation\n    stdDev(arr) {\n        return Math.sqrt(this.variance(arr));\n    }\n};\n\nconst data = [12, 15, 18, 22, 25, 30, 35, 40, 45, 50];\nconsole.log(statistics.mean(data));    // 29.2\nconsole.log(statistics.median(data));  // 27.5\nconsole.log(statistics.stdDev(data));  // ~11.8\n\n// ============ 11. NUMBER CHEAT SHEET ============\n\nconst numberCheatSheet = {\n    \"Creation\": \"42, 0b1010, 0o52, 0x2A, 1e3\",\n    \"Conversion\": \"Number(), parseInt(), parseFloat(), +\",\n    \"Formatting\": \"toFixed(), toPrecision(), toLocaleString()\",\n    \"Validation\": \"Number.isNaN(), Number.isFinite(), Number.isInteger()\",\n    \"Constants\": \"MAX_VALUE, MIN_VALUE, MAX_SAFE_INTEGER, EPSILON\",\n\n    \"Math Methods\": {\n        \"Round\": \"round(), floor(), ceil(), trunc()\",\n        \"Power\": \"pow(), sqrt(), cbrt()\",\n        \"Random\": \"random()\",\n        \"Trig\": \"sin(), cos(), tan(), asin(), acos(), atan()\",\n        \"Log\": \"log(), log10(), log2()\"\n    },\n\n    \"Precision\": {\n        \"Problem\": \"0.1 + 0.2 = 0.30000000000000004\",\n        \"Solution\": \"Use toFixed() or multiply/divide by 100\"\n    }\n};\n\nconsole.table(numberCheatSheet);\n\n/**\n * \ud83d\udccc SUMMARY - NUMBER & MATH\n * \n * \u2705 Use Number.isNaN() instead of global isNaN()\n * \u2705 Use Number.isFinite() instead of global isFinite()\n * \u2705 Be careful with floating point precision\n * \u2705 Use BigInt for very large integers\n * \u2705 toFixed() returns STRING, not number\n * \n * \u274c Common mistakes:\n * - Comparing floats directly (0.1 + 0.2 === 0.3)\n * - Not validating numeric input\n * - Forgetting parseInt() radix\n * - Using new Number() unnecessarily\n */\n\n// ============================================" 
                }
            ]
        },

        {
            id: 30,
            number: "30",
            title: "JavaScript Date & Time - Complete Guide",
            category: "advanced",
            badge: "Advanced",
            icon: "fa-code",
            description: "Advanced concepts and practical examples.",
            examples: [
                {
                    title: "Examples & Reference",
                    code: "// ============================================\n\n/*\n\ud83d\udccc DATE OBJECT - Complete Reference\nWorking with dates, times, timezones, and formatting\n*/\n\n// ============ 1. CREATING DATES ============\n\n// \ud83d\udcc5 Different ways to create Date objects\n\n// Current date/time\nconst now = new Date();\nconsole.log(now);\n\n// From timestamp (milliseconds since Jan 1, 1970)\nconst timestamp = new Date(1707840000000);\nconsole.log(timestamp);\n\n// From date string\nconst date1 = new Date(\"2026-02-13\");\nconst date2 = new Date(\"February 13, 2026\");\nconst date3 = new Date(\"2026-02-13T10:30:00\");\n\n// From components (year, month, day, hour, minute, second, ms)\nconst date4 = new Date(2026, 1, 13);        // Month is 0-indexed! (1 = February)\nconst date5 = new Date(2026, 1, 13, 10, 30);\nconst date6 = new Date(2026, 1, 13, 10, 30, 45);\n\nconsole.log({\n    date1,\n    date2,\n    date3,\n    date4,\n    date5,\n    date6\n});\n\n// \u26a0\ufe0f Important: Month is 0-indexed (0 = Jan, 11 = Dec)\n\n// ============ 2. GETTER METHODS ============\n\n// \ud83d\udd0d Getting date components\n\nconst date = new Date(\"2026-02-13T10:30:45.123Z\");\n\n// Full year\nconsole.log(date.getFullYear());      // 2026\nconsole.log(date.getUTCFullYear());   // 2026 (UTC)\n\n// Month (0-11)\nconsole.log(date.getMonth());        // 1 (February)\nconsole.log(date.getUTCMonth());     // 1\nconst monthNames = [\"Jan\", \"Feb\", \"Mar\", \"Apr\", \"May\", \"Jun\",\n    \"Jul\", \"Aug\", \"Sep\", \"Oct\", \"Nov\", \"Dec\"];\nconsole.log(monthNames[date.getMonth()]); // \"Feb\"\n\n// Day of month (1-31)\nconsole.log(date.getDate());         // 13\nconsole.log(date.getUTCDate());      // 13\n\n// Day of week (0-6, 0 = Sunday)\nconsole.log(date.getDay());          // 5 (Friday)\nconsole.log(date.getUTCDay());       // 5\nconst dayNames = [\"Sun\", \"Mon\", \"Tue\", \"Wed\", \"Thu\", \"Fri\", \"Sat\"];\nconsole.log(dayNames[date.getDay()]); // \"Fri\"\n\n// Hours (0-23)\nconsole.log(date.getHours());        // 10\nconsole.log(date.getUTCHours());     // 10\n\n// Minutes (0-59)\nconsole.log(date.getMinutes());      // 30\nconsole.log(date.getUTCMinutes());   // 30\n\n// Seconds (0-59)\nconsole.log(date.getSeconds());      // 45\nconsole.log(date.getUTCSeconds());   // 45\n\n// Milliseconds (0-999)\nconsole.log(date.getMilliseconds()); // 123\nconsole.log(date.getUTCMilliseconds()); // 123\n\n// Timestamp\nconsole.log(date.getTime());         // Milliseconds since epoch\nconsole.log(Date.now());            // Current timestamp\n\n// Timezone offset (minutes)\nconsole.log(date.getTimezoneOffset()); // -330 (Nepal: +5:45 = -345)\n\n// ============ 3. SETTER METHODS ============\n\n// \u270f\ufe0f Modifying dates\n\nconst event = new Date(\"2026-02-13T10:30:00\");\n\n// Set methods modify the original date\nevent.setFullYear(2027);\nevent.setMonth(11); // December\nevent.setDate(25);\nevent.setHours(15);\nevent.setMinutes(45);\nevent.setSeconds(30);\nevent.setMilliseconds(500);\n\nconsole.log(event); // 2027-12-25T15:45:30.500Z\n\n// Chain setters\nconst meeting = new Date();\nmeeting.setHours(14);\nmeeting.setMinutes(30);\nmeeting.setSeconds(0);\n\n// Relative date calculation\nconst tomorrow = new Date();\ntomorrow.setDate(tomorrow.getDate() + 1);\n\nconst nextWeek = new Date();\nnextWeek.setDate(nextWeek.getDate() + 7);\n\nconst nextMonth = new Date();\nnextMonth.setMonth(nextMonth.getMonth() + 1);\n\nconst nextYear = new Date();\nnextYear.setFullYear(nextYear.getFullYear() + 1);\n\nconsole.log({\n    tomorrow,\n    nextWeek,\n    nextMonth,\n    nextYear\n});\n\n// ============ 4. DATE FORMATTING ============\n\n// \ud83c\udfa8 Formatting dates for display\n\nconst today = new Date(\"2026-02-13T10:30:45\");\n\n// toString() methods\nconsole.log(today.toString());        // \"Fri Feb 13 2026 10:30:45 GMT+0545 (...)\"\nconsole.log(today.toDateString());    // \"Fri Feb 13 2026\"\nconsole.log(today.toTimeString());    // \"10:30:45 GMT+0545 (...)\"\n\n// ISO string (JSON format)\nconsole.log(today.toISOString());     // \"2026-02-13T04:45:00.000Z\"\nconsole.log(today.toJSON());          // \"2026-02-13T04:45:00.000Z\"\n\n// Locale-specific formatting\nconsole.log(today.toLocaleDateString());     // \"2/13/2026\"\nconsole.log(today.toLocaleTimeString());     // \"10:30:45 AM\"\nconsole.log(today.toLocaleString());         // \"2/13/2026, 10:30:45 AM\"\n\n// Custom locale formatting\nconsole.log(today.toLocaleDateString('en-US', {\n    weekday: 'long',\n    year: 'numeric',\n    month: 'long',\n    day: 'numeric'\n})); // \"Friday, February 13, 2026\"\n\nconsole.log(today.toLocaleTimeString('en-US', {\n    hour: '2-digit',\n    minute: '2-digit',\n    second: '2-digit',\n    hour12: true\n})); // \"10:30:45 AM\"\n\nconsole.log(today.toLocaleString('ne-NP', {\n    weekday: 'long',\n    year: 'numeric',\n    month: 'long',\n    day: 'numeric',\n    hour: '2-digit',\n    minute: '2-digit'\n})); // \"\u0936\u0941\u0915\u094d\u0930\u092c\u093e\u0930, \u0967\u0969 \u092b\u0947\u092c\u094d\u0930\u0941\u0905\u0930\u0940 \u0968\u0966\u0968\u096c \u0967\u0966:\u0969\u0966\"\n\n// Intl.DateTimeFormat (more performant for repeated use)\nconst formatter = new Intl.DateTimeFormat('en-US', {\n    dateStyle: 'full',\n    timeStyle: 'long'\n});\nconsole.log(formatter.format(today));\n\n// ============ 5. DATE MATH & COMPARISON ============\n\n// \u2795\u2796 Date arithmetic\n\nconst startDate = new Date(\"2026-02-13\");\nconst endDate = new Date(\"2026-03-15\");\n\n// Difference in milliseconds\nconst diffMs = endDate - startDate;\nconsole.log(diffMs); // 2505600000\n\n// Convert to different units\nconst diffSeconds = diffMs / 1000;\nconst diffMinutes = diffSeconds / 60;\nconst diffHours = diffMinutes / 60;\nconst diffDays = diffHours / 24;\nconst diffWeeks = diffDays / 7;\n\nconsole.log({\n    milliseconds: diffMs,\n    seconds: diffSeconds,\n    minutes: diffMinutes,\n    hours: diffHours,\n    days: diffDays,\n    weeks: diffWeeks\n});\n\n// Date comparison\nconst dateA = new Date(\"2026-02-13\");\nconst dateB = new Date(\"2026-03-15\");\nconst dateC = new Date(\"2026-02-13\");\n\nconsole.log(dateA < dateB);  // true\nconsole.log(dateA > dateB);  // false\nconsole.log(dateA === dateC); // false (different objects)\nconsole.log(dateA.getTime() === dateC.getTime()); // true\n\n// Add days function\nfunction addDays(date, days) {\n    const result = new Date(date);\n    result.setDate(result.getDate() + days);\n    return result;\n}\n\n// Subtract days\nfunction subtractDays(date, days) {\n    const result = new Date(date);\n    result.setDate(result.getDate() - days);\n    return result;\n}\n\n// Difference in days\nfunction daysBetween(date1, date2) {\n    const oneDay = 24 * 60 * 60 * 1000;\n    const diff = Math.abs(date1 - date2);\n    return Math.round(diff / oneDay);\n}\n\nconsole.log(daysBetween(startDate, endDate)); // 30\n\n// ============ 6. DATE VALIDATION ============\n\n// \u2705 Checking if date is valid\n\nfunction isValidDate(date) {\n    return date instanceof Date && !isNaN(date);\n}\n\nconst valid1 = new Date(\"2026-02-13\");\nconst valid2 = new Date(\"invalid date\");\nconst valid3 = new Date(2026, 13, 45); // Invalid, but becomes valid?\n\nconsole.log(isValidDate(valid1)); // true\nconsole.log(isValidDate(valid2)); // false\nconsole.log(isValidDate(valid3)); // false (auto-corrects, then valid? Actually true)\nconsole.log(valid3.toString()); // \"Invalid Date\" or auto-corrected\n\n// Strict validation\nfunction isStrictValidDate(date) {\n    return date instanceof Date &&\n        !isNaN(date) &&\n        date.getFullYear() > 1000 && // Reasonable range\n        date.getFullYear() < 3000;\n}\n\n// ============ 7. TIMEZONES ============\n\n// \ud83c\udf0d Working with different timezones\n\n// UTC methods\nconst localDate = new Date();\nconsole.log(localDate.getHours());           // Local time\nconsole.log(localDate.getUTCHours());        // UTC time\n\n// Creating date with specific timezone\nconst tokyoTime = new Date().toLocaleString('en-US', { timeZone: 'Asia/Tokyo' });\nconst nyTime = new Date().toLocaleString('en-US', { timeZone: 'America/New_York' });\nconst londonTime = new Date().toLocaleString('en-US', { timeZone: 'Europe/London' });\n\nconsole.log({ tokyoTime, nyTime, londonTime });\n\n// Convert between timezones\nfunction convertTimeZone(date, fromZone, toZone) {\n    const formatter = new Intl.DateTimeFormat('en-US', {\n        timeZone: toZone,\n        year: 'numeric',\n        month: '2-digit',\n        day: '2-digit',\n        hour: '2-digit',\n        minute: '2-digit',\n        second: '2-digit',\n        hour12: false\n    });\n\n    return formatter.format(date);\n}\n\n// Get timezone offset for a location (not directly possible without API)\n\n// ============ 8. PRACTICAL: DATE UTILITIES ============\n\n// \ud83d\udee0\ufe0f Complete date utility library\n\nconst dateUtils = {\n    // Format: YYYY-MM-DD\n    toISODate(date) {\n        const d = new Date(date);\n        const year = d.getFullYear();\n        const month = String(d.getMonth() + 1).padStart(2, '0');\n        const day = String(d.getDate()).padStart(2, '0');\n        return `${year}-${month}-${day}`;\n    },\n\n    // Format: DD/MM/YYYY (Nepal format)\n    toNepaliFormat(date) {\n        const d = new Date(date);\n        const year = d.getFullYear();\n        const month = String(d.getMonth() + 1).padStart(2, '0');\n        const day = String(d.getDate()).padStart(2, '0');\n        return `${day}/${month}/${year}`;\n    },\n\n    // Get start of day (00:00:00)\n    startOfDay(date) {\n        const d = new Date(date);\n        d.setHours(0, 0, 0, 0);\n        return d;\n    },\n\n    // Get end of day (23:59:59)\n    endOfDay(date) {\n        const d = new Date(date);\n        d.setHours(23, 59, 59, 999);\n        return d;\n    },\n\n    // Get start of week (Sunday)\n    startOfWeek(date) {\n        const d = new Date(date);\n        const day = d.getDay();\n        d.setDate(d.getDate() - day);\n        d.setHours(0, 0, 0, 0);\n        return d;\n    },\n\n    // Get start of month\n    startOfMonth(date) {\n        const d = new Date(date);\n        d.setDate(1);\n        d.setHours(0, 0, 0, 0);\n        return d;\n    },\n\n    // Get end of month\n    endOfMonth(date) {\n        const d = new Date(date);\n        d.setMonth(d.getMonth() + 1);\n        d.setDate(0);\n        d.setHours(23, 59, 59, 999);\n        return d;\n    },\n\n    // Check if date is weekend\n    isWeekend(date) {\n        const day = date.getDay();\n        return day === 0 || day === 6;\n    },\n\n    // Check if date is today\n    isToday(date) {\n        const today = new Date();\n        return date.toDateString() === today.toDateString();\n    },\n\n    // Get age from birthdate\n    getAge(birthDate) {\n        const today = new Date();\n        let age = today.getFullYear() - birthDate.getFullYear();\n        const monthDiff = today.getMonth() - birthDate.getMonth();\n\n        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {\n            age--;\n        }\n\n        return age;\n    },\n\n    // Relative time (e.g., \"2 hours ago\")\n    timeAgo(date) {\n        const seconds = Math.floor((new Date() - date) / 1000);\n\n        const intervals = {\n            year: 31536000,\n            month: 2592000,\n            week: 604800,\n            day: 86400,\n            hour: 3600,\n            minute: 60,\n            second: 1\n        };\n\n        for (let [unit, secondsInUnit] of Object.entries(intervals)) {\n            const interval = Math.floor(seconds / secondsInUnit);\n\n            if (interval >= 1) {\n                return `${interval} ${unit}${interval === 1 ? '' : 's'} ago`;\n            }\n        }\n\n        return 'just now';\n    },\n\n    // Get all dates in a month\n    getDaysInMonth(year, month) {\n        const dates = [];\n        const date = new Date(year, month, 1);\n\n        while (date.getMonth() === month) {\n            dates.push(new Date(date));\n            date.setDate(date.getDate() + 1);\n        }\n\n        return dates;\n    },\n\n    // Business days between dates\n    businessDaysBetween(start, end) {\n        let count = 0;\n        const current = new Date(start);\n\n        while (current <= end) {\n            if (!this.isWeekend(current)) {\n                count++;\n            }\n            current.setDate(current.getDate() + 1);\n        }\n\n        return count;\n    }\n};\n\n// Usage examples\nconsole.log(dateUtils.toISODate(new Date())); // \"2026-02-13\"\nconsole.log(dateUtils.toNepaliFormat(new Date())); // \"13/02/2026\"\nconsole.log(dateUtils.timeAgo(new Date(Date.now() - 7200000))); // \"2 hours ago\"\nconsole.log(dateUtils.getAge(new Date(\"1995-05-15\"))); // 30\n\n// ============ 9. PRACTICAL: COUNTDOWN TIMER ============\n\n// \u23f0 Create countdown timers\n\nclass CountdownTimer {\n    constructor(targetDate) {\n        this.targetDate = new Date(targetDate);\n    }\n\n    getTimeRemaining() {\n        const total = this.targetDate - new Date();\n\n        if (total <= 0) {\n            return {\n                total: 0,\n                days: 0,\n                hours: 0,\n                minutes: 0,\n                seconds: 0,\n                expired: true\n            };\n        }\n\n        const seconds = Math.floor((total / 1000) % 60);\n        const minutes = Math.floor((total / 1000 / 60) % 60);\n        const hours = Math.floor((total / (1000 * 60 * 60)) % 24);\n        const days = Math.floor(total / (1000 * 60 * 60 * 24));\n\n        return {\n            total,\n            days,\n            hours,\n            minutes,\n            seconds,\n            expired: false\n        };\n    }\n\n    format() {\n        const time = this.getTimeRemaining();\n\n        if (time.expired) {\n            return \"EXPIRED\";\n        }\n\n        return `${time.days}d ${time.hours}h ${time.minutes}m ${time.seconds}s`;\n    }\n\n    start(callback) {\n        this.interval = setInterval(() => {\n            const time = this.getTimeRemaining();\n            callback(time);\n\n            if (time.expired) {\n                this.stop();\n            }\n        }, 1000);\n    }\n\n    stop() {\n        clearInterval(this.interval);\n    }\n}\n\n// Usage\nconst newYear = new CountdownTimer(\"2027-01-01\");\nconsole.log(newYear.format()); // \"321d 13h 45m 30s\"\n\n// ============ 10. PRACTICAL: AGE CALCULATOR ============\n\n// \ud83c\udf82 Complete age calculation\n\nfunction calculateAge(birthDate) {\n    const today = new Date();\n    const birth = new Date(birthDate);\n\n    let years = today.getFullYear() - birth.getFullYear();\n    let months = today.getMonth() - birth.getMonth();\n    let days = today.getDate() - birth.getDate();\n\n    // Adjust for negative months/days\n    if (months < 0 || (months === 0 && days < 0)) {\n        years--;\n        months += 12;\n    }\n\n    if (days < 0) {\n        const lastMonth = new Date(today.getFullYear(), today.getMonth() - 1, 0);\n        days += lastMonth.getDate();\n        months--;\n    }\n\n    // Total in different units\n    const totalDays = Math.floor((today - birth) / (1000 * 60 * 60 * 24));\n    const totalMonths = years * 12 + months;\n    const totalWeeks = Math.floor(totalDays / 7);\n\n    // Next birthday\n    const nextBirthday = new Date(today.getFullYear(), birth.getMonth(), birth.getDate());\n    if (nextBirthday < today) {\n        nextBirthday.setFullYear(nextBirthday.getFullYear() + 1);\n    }\n\n    const daysUntilBirthday = Math.ceil((nextBirthday - today) / (1000 * 60 * 60 * 24));\n\n    return {\n        years,\n        months,\n        days,\n        totalDays,\n        totalWeeks,\n        totalMonths,\n        nextBirthday: nextBirthday.toDateString(),\n        daysUntilBirthday,\n        isBirthdayToday: days === 0 && months === 0\n    };\n}\n\nconst age = calculateAge(\"1995-05-15\");\nconsole.log(age);\n// {\n//   years: 30,\n//   months: 8,\n//   days: 29,\n//   totalDays: 11245,\n//   totalWeeks: 1606,\n//   totalMonths: 368,\n//   nextBirthday: \"Fri May 15 2026\",\n//   daysUntilBirthday: 91,\n//   isBirthdayToday: false\n// }\n\n// ============ 11. DATE CHEAT SHEET ============\n\nconst dateCheatSheet = {\n    \"Creation\": \"new Date(), Date.now(), new Date(timestamp), new Date(dateString)\",\n    \"Getters\": \"getFullYear(), getMonth(), getDate(), getDay(), getHours(), getMinutes(), getSeconds()\",\n    \"Setters\": \"setFullYear(), setMonth(), setDate(), setHours(), setMinutes(), setSeconds()\",\n    \"UTC\": \"getUTCFullYear(), getUTCMonth(), getUTCDate(), etc.\",\n    \"Formatting\": \"toString(), toDateString(), toTimeString(), toISOString(), toLocaleString()\",\n    \"Timestamp\": \"getTime(), Date.now()\",\n\n    \"Important Notes\": {\n        \"Month\": \"0-indexed (0 = January, 11 = December)\",\n        \"Day\": \"0-indexed (0 = Sunday, 6 = Saturday)\",\n        \"Validation\": \"Use !isNaN(date) to check validity\",\n        \"Comparison\": \"Compare timestamps with getTime()\",\n        \"Timezone\": \"Use UTC methods for consistency\"\n    }\n};\n\nconsole.table(dateCheatSheet);\n\n/**\n * \ud83d\udccc SUMMARY - DATE & TIME\n * \n * \u2705 Month is 0-indexed (0 = Jan, 11 = Dec)\n * \u2705 Day is 0-indexed (0 = Sun, 6 = Sat)\n * \u2705 Use getTime() for comparison\n * \u2705 Use UTC methods for consistent timestamps\n * \u2705 Always validate dates before use\n * \n * \u274c Common mistakes:\n * - Forgetting month is 0-indexed\n * - Comparing date objects directly (===)\n * - Not validating dates from user input\n * - Timezone confusion\n */\n\n// ============================================" 
                }
            ]
        },

        {
            id: 31,
            number: "31",
            title: "JavaScript Error Handling - Complete Guide",
            category: "advanced",
            badge: "Advanced",
            icon: "fa-code",
            description: "Advanced concepts and practical examples.",
            examples: [
                {
                    title: "Examples & Reference",
                    code: "// ============================================\n\n/*\n\ud83d\udccc ERROR HANDLING - Complete Reference\nGracefully handle runtime errors without crashing applications\n*/\n\n// ============ 1. BASIC try...catch ============\n\n// \ud83d\udee1\ufe0f Catching errors\n\ntry {\n    // Code that might throw error\n    console.log(\"Start of try block\");\n\n    const result = 10 / 2;\n    console.log(result);\n\n    // This will throw error\n    undefinedFunction();\n\n    console.log(\"This won't run\");\n} catch (error) {\n    console.log(\"\u274c Error caught!\");\n    console.log(\"Name:\", error.name);\n    console.log(\"Message:\", error.message);\n    console.log(\"Stack:\", error.stack);\n} finally {\n    console.log(\"\u2705 This always runs\");\n}\n\n// ============ 2. ERROR OBJECTS ============\n\n// \ud83d\udce6 Different error types\n\n// ReferenceError - accessing undefined variable\ntry {\n    console.log(x); // x is not defined\n} catch (error) {\n    console.log(error instanceof ReferenceError); // true\n    console.log(error.name); // \"ReferenceError\"\n}\n\n// TypeError - wrong type\ntry {\n    null.f();\n} catch (error) {\n    console.log(error instanceof TypeError); // true\n}\n\n// SyntaxError - invalid syntax (can't catch in runtime)\n// eval('if (') // SyntaxError\n\n// RangeError - value out of range\ntry {\n    const arr = new Array(-1); // Negative length\n} catch (error) {\n    console.log(error instanceof RangeError); // true\n}\n\n// URIError - invalid URI\ntry {\n    decodeURIComponent('%');\n} catch (error) {\n    console.log(error instanceof URIError); // true\n}\n\n// EvalError - eval() issues (rare)\n// Not commonly used\n\n// ============ 3. CUSTOM ERRORS ============\n\n// \ud83d\udd27 Creating custom error classes\n\nclass ValidationError extends Error {\n    constructor(message, field) {\n        super(message);\n        this.name = \"ValidationError\";\n        this.field = field;\n        this.timestamp = new Date().toISOString();\n    }\n}\n\nclass DatabaseError extends Error {\n    constructor(message, query) {\n        super(message);\n        this.name = \"DatabaseError\";\n        this.query = query;\n        this.timestamp = new Date().toISOString();\n    }\n}\n\nclass NetworkError extends Error {\n    constructor(message, statusCode) {\n        super(message);\n        this.name = \"NetworkError\";\n        this.statusCode = statusCode;\n        this.timestamp = new Date().toISOString();\n    }\n}\n\n// Usage\nfunction validateUser(user) {\n    if (!user.name) {\n        throw new ValidationError(\"Name is required\", \"name\");\n    }\n\n    if (!user.email) {\n        throw new ValidationError(\"Email is required\", \"email\");\n    }\n\n    if (!user.email.includes('@')) {\n        throw new ValidationError(\"Invalid email format\", \"email\");\n    }\n\n    if (user.age && (user.age < 0 || user.age > 150)) {\n        throw new ValidationError(\"Age must be between 0-150\", \"age\");\n    }\n\n    return true;\n}\n\ntry {\n    validateUser({ name: \"John\" }); // Missing email\n} catch (error) {\n    if (error instanceof ValidationError) {\n        console.log(`\u274c Validation failed at ${error.field}: ${error.message}`);\n        console.log(`Time: ${error.timestamp}`);\n    } else {\n        console.log(\"Unknown error:\", error);\n    }\n}\n\n// ============ 4. MULTIPLE CATCH PATTERNS ============\n\n// \ud83c\udfaf Handling different error types\n\nasync function fetchData(url) {\n    try {\n        const response = await fetch(url);\n\n        if (!response.ok) {\n            throw new NetworkError(\n                `HTTP error ${response.status}`,\n                response.status\n            );\n        }\n\n        const data = await response.json();\n        return data;\n\n    } catch (error) {\n        // Network errors\n        if (error instanceof NetworkError) {\n            console.error(`\ud83c\udf10 Network: ${error.message}`);\n\n            if (error.statusCode === 404) {\n                return { error: \"Resource not found\" };\n            }\n            if (error.statusCode === 401) {\n                return { error: \"Unauthorized\" };\n            }\n            if (error.statusCode === 500) {\n                return { error: \"Server error\" };\n            }\n        }\n\n        // JSON parsing errors\n        if (error instanceof SyntaxError) {\n            console.error(`\ud83d\udce6 JSON: ${error.message}`);\n            return { error: \"Invalid JSON response\" };\n        }\n\n        // Other errors\n        console.error(`\u274c Unknown: ${error.message}`);\n        return { error: \"Something went wrong\" };\n    }\n}\n\n// ============ 5. throw STATEMENT ============\n\n// \u26a1 Manually throwing errors\n\nfunction divide(a, b) {\n    if (typeof a !== 'number' || typeof b !== 'number') {\n        throw new TypeError(\"Both arguments must be numbers\");\n    }\n\n    if (b === 0) {\n        throw new Error(\"Division by zero is not allowed\");\n    }\n\n    if (Number.isNaN(a) || Number.isNaN(b)) {\n        throw new Error(\"Arguments cannot be NaN\");\n    }\n\n    if (!Number.isFinite(a) || !Number.isFinite(b)) {\n        throw new Error(\"Arguments must be finite numbers\");\n    }\n\n    return a / b;\n}\n\ntry {\n    console.log(divide(10, 2));  // 5\n    console.log(divide(10, 0));  // Throws error\n} catch (error) {\n    console.error(`\u274c ${error.name}: ${error.message}`);\n}\n\n// ============ 6. finally BLOCK ============\n\n// \u2705 Always executes (cleanup)\n\nfunction processData(data) {\n    let connection = null;\n\n    try {\n        console.log(\"Opening connection...\");\n        connection = { isOpen: true };\n\n        if (!data) {\n            throw new Error(\"Data is required\");\n        }\n\n        console.log(\"Processing data...\");\n        return { success: true, result: data.toUpperCase() };\n\n    } catch (error) {\n        console.error(\"Error:\", error.message);\n        return { success: false, error: error.message };\n\n    } finally {\n        console.log(\"Closing connection...\");\n        if (connection) {\n            connection.isOpen = false;\n        }\n    }\n}\n\nconsole.log(processData(\"hello\"));\n// Opening connection...\n// Processing data...\n// Closing connection...\n// { success: true, result: \"HELLO\" }\n\nconsole.log(processData(null));\n// Opening connection...\n// Error: Data is required\n// Closing connection...\n// { success: false, error: \"Data is required\" }\n\n// ============ 7. ERROR HANDLING PATTERNS ============\n\n// \ud83d\udccb Common patterns\n\n// Pattern 1: Try-catch wrapper\nfunction tryCatch(fn) {\n    return function (...args) {\n        try {\n            const result = fn.apply(this, args);\n\n            // Handle promises\n            if (result instanceof Promise) {\n                return result.catch(error => ({\n                    success: false,\n                    error: error.message\n                }));\n            }\n\n            return { success: true, data: result };\n\n        } catch (error) {\n            return { success: false, error: error.message };\n        }\n    };\n}\n\nconst safeDivide = tryCatch(divide);\nconsole.log(safeDivide(10, 2));  // { success: true, data: 5 }\nconsole.log(safeDivide(10, 0));  // { success: false, error: \"Division by zero...\" }\n\n// Pattern 2: Result object pattern\nfunction tryCatch2(fn) {\n    return async (...args) => {\n        try {\n            const data = await fn(...args);\n            return [null, data];\n        } catch (error) {\n            return [error, null];\n        }\n    };\n}\n\nconst [err, data] = await tryCatch2(fetchData)('https://api.example.com');\nif (err) {\n    console.error('Failed:', err.message);\n} else {\n    console.log('Success:', data);\n}\n\n// Pattern 3: Optional error callback\nfunction withErrorHandler(fn, onError) {\n    return (...args) => {\n        try {\n            return fn(...args);\n        } catch (error) {\n            if (onError) {\n                onError(error);\n            } else {\n                console.error(error);\n            }\n            return null;\n        }\n    };\n}\n\n// ============ 8. ASYNC ERROR HANDLING ============\n\n// \ud83d\udd04 Handling errors in async code\n\n// With async/await\nasync function asyncOperation() {\n    try {\n        const result = await someAsyncFunction();\n        return result;\n    } catch (error) {\n        console.error(\"Async operation failed:\", error);\n        throw error; // Re-throw if needed\n    }\n}\n\n// With promises\nfunction promiseOperation() {\n    return someAsyncFunction()\n        .then(result => {\n            return result;\n        })\n        .catch(error => {\n            console.error(\"Promise failed:\", error);\n            return null; // Fallback value\n        });\n}\n\n// Global promise errors\nwindow.addEventListener('unhandledrejection', (event) => {\n    console.error('Unhandled promise rejection:', event.reason);\n    event.preventDefault(); // Prevent console warning\n});\n\n// ============ 9. PRACTICAL: FORM VALIDATION ============\n\n// \u2705 Complete validation system\n\nclass FormValidator {\n    constructor(rules) {\n        this.rules = rules;\n    }\n\n    validate(data) {\n        const errors = [];\n\n        for (const [field, value] of Object.entries(data)) {\n            try {\n                this.validateField(field, value);\n            } catch (error) {\n                if (error instanceof ValidationError) {\n                    errors.push({\n                        field: error.field,\n                        message: error.message\n                    });\n                } else {\n                    // Unexpected error\n                    console.error('Validation system error:', error);\n                }\n            }\n        }\n\n        if (errors.length > 0) {\n            throw new ValidationError(\n                `Validation failed with ${errors.length} errors`,\n                'form'\n            );\n        }\n\n        return true;\n    }\n\n    validateField(field, value) {\n        const rules = this.rules[field];\n\n        if (!rules) return;\n\n        // Required check\n        if (rules.required && !value) {\n            throw new ValidationError(\n                `${field} is required`,\n                field\n            );\n        }\n\n        // Skip other validations if empty and not required\n        if (!value && !rules.required) return;\n\n        // Type validation\n        if (rules.type) {\n            const type = typeof value;\n            if (type !== rules.type) {\n                throw new ValidationError(\n                    `${field} must be a ${rules.type}`,\n                    field\n                );\n            }\n        }\n\n        // Length validation\n        if (rules.minLength && value.length < rules.minLength) {\n            throw new ValidationError(\n                `${field} must be at least ${rules.minLength} characters`,\n                field\n            );\n        }\n\n        if (rules.maxLength && value.length > rules.maxLength) {\n            throw new ValidationError(\n                `${field} must be at most ${rules.maxLength} characters`,\n                field\n            );\n        }\n\n        // Pattern validation\n        if (rules.pattern && !rules.pattern.test(value)) {\n            throw new ValidationError(\n                `${field} format is invalid`,\n                field\n            );\n        }\n\n        // Custom validation\n        if (rules.validate) {\n            const result = rules.validate(value);\n            if (result !== true) {\n                throw new ValidationError(\n                    result || `${field} is invalid`,\n                    field\n                );\n            }\n        }\n    }\n}\n\n// Usage\nconst userValidator = new FormValidator({\n    name: {\n        required: true,\n        type: 'string',\n        minLength: 3,\n        maxLength: 50\n    },\n    email: {\n        required: true,\n        type: 'string',\n        pattern: /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/\n    },\n    age: {\n        required: false,\n        type: 'number',\n        validate: (value) => {\n            if (value && (value < 18 || value > 120)) {\n                return 'Age must be between 18-120';\n            }\n            return true;\n        }\n    }\n});\n\ntry {\n    userValidator.validate({\n        name: \"Jo\",\n        email: \"invalid\",\n        age: 15\n    });\n} catch (error) {\n    if (error instanceof ValidationError) {\n        console.error('Form validation failed:', error.message);\n    }\n}\n\n// ============ 10. GLOBAL ERROR HANDLING ============\n\n// \ud83c\udf0d Catching uncaught errors\n\n// Synchronous errors\nwindow.addEventListener('error', (event) => {\n    console.error('Global error caught:', {\n        message: event.message,\n        source: event.filename,\n        line: event.lineno,\n        column: event.colno,\n        error: event.error\n    });\n\n    // Prevent default browser error\n    event.preventDefault();\n\n    // Show user-friendly message\n    alert('Something went wrong. Please try again.');\n});\n\n// Asynchronous errors\nwindow.addEventListener('unhandledrejection', (event) => {\n    console.error('Unhandled promise rejection:', event.reason);\n    event.preventDefault();\n});\n\n// ============ 11. ERROR HANDLING BEST PRACTICES ============\n\nconst errorHandlingBestPractices = {\n    \"DO\": [\n        \"\u2713 Use specific error types\",\n        \"\u2713 Add meaningful error messages\",\n        \"\u2713 Log errors for debugging\",\n        \"\u2713 Clean up resources in finally\",\n        \"\u2713 Handle promise rejections\",\n        \"\u2713 Validate user input\",\n        \"\u2713 Show user-friendly messages\",\n        \"\u2713 Use try-catch only when needed\"\n    ],\n\n    \"DON'T\": [\n        \"\u2717 Swallow errors silently\",\n        \"\u2717 Use generic catch-all\",\n        \"\u2717 Expose sensitive info in errors\",\n        \"\u2717 Catch and ignore\",\n        \"\u2717 Use error handling for control flow\",\n        \"\u2717 Forget async error handling\"\n    ],\n\n    \"Error Types\": {\n        \"ValidationError\": \"User input validation\",\n        \"NetworkError\": \"API/network issues\",\n        \"DatabaseError\": \"Database operations\",\n        \"AuthenticationError\": \"Login/auth failures\",\n        \"PermissionError\": \"Access denied\"\n    }\n};\n\nconsole.table(errorHandlingBestPractices);\n\n/**\n * \ud83d\udccc SUMMARY - ERROR HANDLING\n * \n * \u2705 try - Wrap code that might throw errors\n * \u2705 catch - Handle specific error types\n * \u2705 finally - Always execute cleanup\n * \u2705 throw - Manually trigger errors\n * \u2705 Custom errors - Extend Error class\n * \n * \u274c Common mistakes:\n * - Catching and ignoring errors\n * - Not using finally for cleanup\n * - Swallowing errors silently\n * - Not handling async errors\n * - Exposing internal error details to users\n */\n\n// ============================================" 
                }
            ]
        },

        {
            id: 32,
            number: "32",
            title: "JavaScript Modules - Complete Guide",
            category: "advanced",
            badge: "Advanced",
            icon: "fa-code",
            description: "Advanced concepts and practical examples.",
            examples: [
                {
                    title: "Examples & Reference",
                    code: "// ============================================\n\n/*\n\ud83d\udccc ES6 MODULES - Complete Reference\nOrganize code into reusable, encapsulated files\n*/\n\n// ============ 1. NAMED EXPORTS ============\n\n// \ud83d\udce4 math.js - Named exports\n\n// Export individually\nexport const PI = 3.14159;\nexport const E = 2.71828;\n\nexport function add(a, b) {\n    return a + b;\n}\n\nexport function subtract(a, b) {\n    return a - b;\n}\n\n// Export at the end\nconst multiply = (a, b) => a * b;\nconst divide = (a, b) => a / b;\n\nexport { multiply, divide };\n\n// Export with alias\nconst secretKey = \"abc123\";\nexport { secretKey as SECRET };\n\n// ============ 2. DEFAULT EXPORTS ============\n\n// \ud83c\udfaf calculator.js - Default export\n\n// Default export (one per module)\nexport default class Calculator {\n    constructor(name = \"Basic\") {\n        this.name = name;\n    }\n\n    add(...args) {\n        return args.reduce((sum, n) => sum + n, 0);\n    }\n\n    multiply(...args) {\n        return args.reduce((product, n) => product * n, 1);\n    }\n}\n\n// Default export can also be function\nexport default function logger(message) {\n    console.log(`[${new Date().toISOString()}] ${message}`);\n}\n\n// ============ 3. IMPORT SYNTAX ============\n\n// \ud83d\udce5 app.js - Import examples\n\n// Import named exports\nimport { PI, E, add, subtract, multiply, divide } from './math.js';\n\n// Import with alias\nimport { add as sum, subtract as difference } from './math.js';\n\n// Import default\nimport Calculator from './calculator.js';\n\n// Import default and named together\nimport Calculator, { PI as mathPI } from './calculator.js';\n\n// Import all as namespace\nimport * as MathUtils from './math.js';\n\nconsole.log(MathUtils.PI);        // 3.14159\nconsole.log(MathUtils.add(5, 3)); // 8\n\n// ============ 4. RE-EXPORTING ============\n\n// \ud83d\udd04 aggregator.js - Combine modules\n\n// Re-export named exports\nexport { add, subtract } from './math.js';\n\n// Re-export default as named\nexport { default as Calculator } from './calculator.js';\n\n// Re-export all\nexport * from './constants.js';\n\n// Re-export with alias\nexport { add as sum } from './math.js';\n\n// ============ 5. DYNAMIC IMPORTS ============\n\n// \u26a1 Lazy loading modules\n\n// Static import (top-level)\nimport { parse } from './parser.js';\n\n// Dynamic import (returns promise)\nasync function loadModule() {\n    try {\n        const module = await import('./heavy-module.js');\n        const result = module.heavyFunction();\n        return result;\n    } catch (error) {\n        console.error('Failed to load module:', error);\n    }\n}\n\n// Conditional loading\nif (user.isAdmin) {\n    const adminModule = await import('./admin-panel.js');\n    adminModule.renderAdminPanel();\n}\n\n// Route-based code splitting\nconst routes = {\n    '/dashboard': () => import('./pages/dashboard.js'),\n    '/settings': () => import('./pages/settings.js'),\n    '/profile': () => import('./pages/profile.js')\n};\n\nasync function loadRoute(path) {\n    const pageModule = await routes[path]();\n    pageModule.render();\n}\n\n// ============ 6. MODULE PATTERNS ============\n\n// \ud83d\udcc1 patterns.js - Common module patterns\n\n// Pattern 1: Singleton module\nlet instance = null;\nexport default class Database {\n    constructor() {\n        if (instance) return instance;\n        instance = this;\n        this.connection = null;\n    }\n\n    async connect() {\n        // Connect to database\n    }\n}\n\n// Pattern 2: Utility module\nexport const validators = {\n    isEmail(str) {\n        return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(str);\n    },\n\n    isPhone(str) {\n        return /^\\d{10}$/.test(str);\n    },\n\n    isURL(str) {\n        try {\n            new URL(str);\n            return true;\n        } catch {\n            return false;\n        }\n    }\n};\n\n// Pattern 3: Configuration module\nexport const config = {\n    api: {\n        baseURL: process.env.API_URL || 'https://api.example.com',\n        timeout: 5000,\n        retries: 3\n    },\n\n    app: {\n        name: 'MyApp',\n        version: '1.0.0',\n        environment: process.env.NODE_ENV || 'development'\n    }\n};\n\nexport function updateConfig(key, value) {\n    config[key] = { ...config[key], ...value };\n}\n\n// Pattern 4: Factory module\nexport function createLogger(level = 'info') {\n    const levels = { debug: 0, info: 1, warn: 2, error: 3 };\n\n    return {\n        debug: (...args) => levels[level] <= 0 && console.debug(...args),\n        info: (...args) => levels[level] <= 1 && console.info(...args),\n        warn: (...args) => levels[level] <= 2 && console.warn(...args),\n        error: (...args) => levels[level] <= 3 && console.error(...args)\n    };\n}\n\n// ============ 7. MODULE BEST PRACTICES ============\n\n// \u2705 GOOD: Single responsibility\nexport function formatDate(date) { /* ... */ }\nexport function parseDate(str) { /* ... */ }\nexport function isWeekend(date) { /* ... */ }\n\n// \u2705 GOOD: Clear exports\nexport {\n    formatDate,\n    parseDate,\n    isWeekend\n};\n\n// \u2705 GOOD: Default export for main functionality\nexport default class DateHelper {\n    static format(date) { /* ... */ }\n    static parse(str) { /* ... */ }\n}\n\n// \u274c BAD: Side effects at module level\nconsole.log('Module loaded'); // Side effect!\n\n// \u274c BAD: Overly broad exports\nexport * from './everything.js'; // Namespace pollution\n\n// \u274c BAD: Circular dependencies\n// a.js: import { b } from './b.js';\n// b.js: import { a } from './a.js';\n\n// ============ 8. MODULE TYPES COMPARISON ============\n\nconst moduleTypes = {\n    \"ES6 Modules\": {\n        \"Syntax\": \"import/export\",\n        \"Loading\": \"Static (dynamic also possible)\",\n        \"Scope\": \"Module scope\",\n        \"Strict\": \"Always strict mode\",\n        \"Top-level await\": \"\u2705 Yes\",\n        \"Browser support\": \"\u2705 Modern\",\n        \"Node.js support\": \"\u2705 ES modules\"\n    },\n\n    \"CommonJS (Node.js)\": {\n        \"Syntax\": \"require/module.exports\",\n        \"Loading\": \"Synchronous\",\n        \"Scope\": \"File scope\",\n        \"Strict\": \"Not automatic\",\n        \"Top-level await\": \"\u274c No\",\n        \"Browser support\": \"\u274c No (needs bundler)\",\n        \"Node.js support\": \"\u2705 Default\"\n    },\n\n    \"AMD\": {\n        \"Syntax\": \"define/require\",\n        \"Loading\": \"Asynchronous\",\n        \"Scope\": \"Function scope\",\n        \"Strict\": \"Optional\",\n        \"Top-level await\": \"\u274c No\",\n        \"Browser support\": \"\u2705 Older browsers\",\n        \"Node.js support\": \"\u274c No\"\n    },\n\n    \"UMD\": {\n        \"Syntax\": \"Universal pattern\",\n        \"Loading\": \"Both\",\n        \"Scope\": \"Wrapper scope\",\n        \"Strict\": \"Optional\",\n        \"Top-level await\": \"\u274c No\",\n        \"Browser support\": \"\u2705 All\",\n        \"Node.js support\": \"\u2705 All\"\n    }\n};\n\nconsole.table(moduleTypes);\n\n// ============ 9. COMPLETE MODULE EXAMPLE ============\n\n// \ud83d\udcc1 api-client.js - Production-ready module\n\n/**\n * HTTP Client Module\n * @module api-client\n */\n\n// Configuration\nconst DEFAULTS = {\n    baseURL: '',\n    timeout: 10000,\n    headers: {\n        'Content-Type': 'application/json'\n    }\n};\n\n// State (module private)\nlet config_ = { ...DEFAULTS };\n\n// Error types\nexport class APIError extends Error {\n    constructor(message, status, data) {\n        super(message);\n        this.name = 'APIError';\n        this.status = status;\n        this.data = data;\n        this.timestamp = new Date().toISOString();\n    }\n}\n\n// Private functions\nasync function request(endpoint, options = {}) {\n    const url = `${config_.baseURL}${endpoint}`;\n\n    const headers = {\n        ...config_.headers,\n        ...options.headers\n    };\n\n    const controller = new AbortController();\n    const timeoutId = setTimeout(() => controller.abort(), config_.timeout);\n\n    try {\n        const response = await fetch(url, {\n            ...options,\n            headers,\n            signal: controller.signal\n        });\n\n        clearTimeout(timeoutId);\n\n        let data;\n        const contentType = response.headers.get('content-type');\n\n        if (contentType?.includes('application/json')) {\n            data = await response.json();\n        } else {\n            data = await response.text();\n        }\n\n        if (!response.ok) {\n            throw new APIError(\n                data.message || response.statusText,\n                response.status,\n                data\n            );\n        }\n\n        return data;\n\n    } catch (error) {\n        if (error.name === 'AbortError') {\n            throw new APIError('Request timeout', 408);\n        }\n\n        if (error instanceof APIError) {\n            throw error;\n        }\n\n        throw new APIError(error.message, 0);\n    }\n}\n\n// Public API\nexport function configure(options) {\n    config_ = { ...config_, ...options };\n}\n\nexport function get(endpoint, options = {}) {\n    return request(endpoint, { ...options, method: 'GET' });\n}\n\nexport function post(endpoint, data, options = {}) {\n    return request(endpoint, {\n        ...options,\n        method: 'POST',\n        body: JSON.stringify(data)\n    });\n}\n\nexport function put(endpoint, data, options = {}) {\n    return request(endpoint, {\n        ...options,\n        method: 'PUT',\n        body: JSON.stringify(data)\n    });\n}\n\nexport function del(endpoint, options = {}) {\n    return request(endpoint, { ...options, method: 'DELETE' });\n}\n\nexport function patch(endpoint, data, options = {}) {\n    return request(endpoint, {\n        ...options,\n        method: 'PATCH',\n        body: JSON.stringify(data)\n    });\n}\n\nexport function setToken(token) {\n    config_.headers = {\n        ...config_.headers,\n        'Authorization': `Bearer ${token}`\n    };\n}\n\nexport function clearToken() {\n    delete config_.headers['Authorization'];\n}\n\nexport function resetConfig() {\n    config_ = { ...DEFAULTS };\n}\n\nexport default {\n    configure,\n    get,\n    post,\n    put,\n    delete: del,\n    patch,\n    setToken,\n    clearToken,\n    resetConfig,\n    APIError\n};\n\n// Usage\n/*\nimport api, { configure, get, APIError } from './api-client.js';\n\nconfigure({ baseURL: 'https://api.example.com/v1' });\n\ntry {\n    const users = await get('/users');\n    console.log(users);\n} catch (error) {\n    if (error instanceof APIError) {\n        console.error(`API Error ${error.status}: ${error.message}`);\n    }\n}\n*/\n\n// ============ 10. MODULE CHEAT SHEET ============\n\nconst moduleCheatSheet = {\n    \"Named Export\": \"export const x = ...\",\n    \"Named Import\": \"import { x } from ...\",\n    \"Default Export\": \"export default ...\",\n    \"Default Import\": \"import x from ...\",\n    \"Namespace Import\": \"import * as ns from ...\",\n    \"Renamed Export\": \"export { x as y }\",\n    \"Renamed Import\": \"import { x as y } from ...\",\n    \"Re-export\": \"export { x } from ...\",\n    \"Dynamic Import\": \"import('./module.js')\",\n\n    \"Best Practices\": [\n        \"\u2713 One default export per module\",\n        \"\u2713 Named exports for utilities\",\n        \"\u2713 No side effects at module level\",\n        \"\u2713 Avoid circular dependencies\",\n        \"\u2713 Use dynamic imports for code splitting\"\n    ]\n};\n\nconsole.table(moduleCheatSheet);\n\n/**\n * \ud83d\udccc SUMMARY - ES6 MODULES\n * \n * \u2705 import/export - Standard ES6 syntax\n * \u2705 Named exports - Multiple exports per module\n * \u2705 Default export - One main export per module\n * \u2705 Dynamic imports - Lazy loading\n * \u2705 Tree shaking - Bundlers remove unused exports\n * \n * \u274c Common mistakes:\n * - Mixing default and named import syntax\n * - Forgetting .js extension in imports\n * - Circular dependencies\n * - Module-level side effects\n * - Not using type=\"module\" in HTML\n */" 
                }
            ]
        },
    ]
};


// ============================================
// LOGIC: Render Topics
// ============================================
const topicsGrid = document.getElementById('topicsGrid');
const modal = document.getElementById('topicModal');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');
const searchInput = document.getElementById('searchInput');
const filterBtns = document.querySelectorAll('.filter-btn');

// Initial Render
document.addEventListener('DOMContentLoaded', () => {
    if(typeof JavaScriptGuide !== 'undefined' && JavaScriptGuide.topics) {
        renderTopics(JavaScriptGuide.topics);
        updateStats(JavaScriptGuide.topics);
    }
    
    // Filter Event Listeners
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Remove active class from all
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add to clicked
            e.target.classList.add('active');
            
            const filter = e.target.getAttribute('data-filter');
            const topics = JavaScriptGuide.topics;
            
            if (filter === 'all') {
                renderTopics(topics);
            } else {
                const filtered = topics.filter(t => t.category === filter);
                renderTopics(filtered);
            }
        });
    });

    // Search Event Listener
    if(searchInput) {
        searchInput.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();
            const topics = JavaScriptGuide.topics.filter(t => 
                t.title.toLowerCase().includes(term) || 
                t.description.toLowerCase().includes(term)
            );
            renderTopics(topics);
        });
    }
});

function renderTopics(topics) {
    if(!topicsGrid) return;
    topicsGrid.innerHTML = '';
    
    topics.forEach(topic => {
        const card = document.createElement('div');
        card.className = 'topic-card';
        card.innerHTML = `
            <div class="card-header">
                <span class="topic-number">#${topic.number}</span>
                <span class="topic-badge badge-${topic.category}">${topic.badge || topic.category}</span>
            </div>
            <div class="topic-icon">
                <i class="fas ${topic.icon || 'fa-code'}"></i>
            </div>
            <h3 class="topic-title">${topic.title}</h3>
            <p class="topic-description">${topic.description}</p>
            <div class="card-actions">
                <button class="btn btn-primary" onclick="showTopic(${topic.id})">
                    Learn Topic <i class="fas fa-arrow-right"></i>
                </button>
            </div>
        `;
        topicsGrid.appendChild(card);
    });
}

function updateStats(topics) {
    const totalEl = document.getElementById('totalTopics');
    if(totalEl) totalEl.textContent = topics.length;
}

// Global functions for HTML access
window.showTopic = function(id) {
    const topic = JavaScriptGuide.topics.find(t => t.id === id);
    if(!topic) return;
    
    if(modalTitle) modalTitle.textContent = topic.title;
    if(modalBody) {
        modalBody.innerHTML = '';
        
        // Theory
        if(topic.theory) {
             const manualDiv = document.createElement('div');
             manualDiv.innerHTML = topic.theory;
             modalBody.appendChild(manualDiv);
        }

        // Examples
        if(topic.examples) {
            topic.examples.forEach(ex => {
                const exDiv = document.createElement('div');
                exDiv.className = 'example-block';
                exDiv.innerHTML = `<h4>${ex.title}</h4>`;
                
                if(ex.code) {
                    const codeBlock = document.createElement('pre');
                    codeBlock.className = 'code-content';
                    codeBlock.textContent = ex.code;
                    
                    const codeContainer = document.createElement('div');
                    codeContainer.className = 'code-block';
                    codeContainer.innerHTML = `<div class="code-header"><span class="code-language">JAVASCRIPT</span></div>`;
                    codeContainer.appendChild(codeBlock);
                    
                    exDiv.appendChild(codeContainer);
                }
                modalBody.appendChild(exDiv);
            });
        }
        
        // Important Points
        if(topic.importantPoints) {
            const pointsDiv = document.createElement('div');
            pointsDiv.className = 'important-points';
            pointsDiv.innerHTML = `<h4><i class="fas fa-lightbulb"></i> Important Points</h4><ul>` + 
                topic.importantPoints.map(p => `<li><i class="fas fa-check"></i> ${p}</li>`).join('') + 
                `</ul>`;
            modalBody.appendChild(pointsDiv);
        }
    }
    
    if(modal) modal.classList.add('active');
};

window.closeModal = function() {
    if(modal) modal.classList.remove('active');
};

// Close modal on outside click
window.onclick = function(event) {
    if (event.target == modal) {
        closeModal();
    }
};
