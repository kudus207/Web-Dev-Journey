📘 JavaScript String Methods Cheat Sheet
🧵 Creating Strings
let single = 'Hello';
let double = "World";
let template = `Hello World`;
🔒 String Immutability

Strings cannot be changed directly.

let name = "John";

name[0] = "M"; // ❌ Doesn't work

name = "Mike"; // ✅ Create new string
➕ String Concatenation
Using +
let first = "John";
let last = "Doe";

let full = first + " " + last;
Using +=
let greeting = "Hello";
greeting += ", John!";
Using .concat()
let result = "Hello".concat(" ", "World");
🖨 console.log()

Used to display output in the console.

console.log("Hello");
console.log(5);
console.log("Age:", 25);
🔍 typeof

Checks data types.

typeof "Hello"; // "string"
typeof 42;      // "number"
typeof true;    // "boolean"

⚠️ Weird bug:

typeof null; // "object"
🔢 Bracket Notation

Access characters using indexes.

let text = "hello";

text[0]; // "h"
text[1]; // "e"
Last Character
let text = "hello";

text[text.length - 1]; // "o"
📏 .length

Returns string length.

let word = "JavaScript";

console.log(word.length); // 10
↩️ Escape Characters
Escape	Meaning
\n	New line
\"	Double quote
\'	Single quote
\\	Backslash

Example:

console.log("Hello\nWorld");
✨ Template Literals

Use backticks ` `

let name = "Alice";

console.log(`Hello, ${name}!`);
Multiline Strings
let poem = `Roses are red,
Violets are blue`;
🔎 .indexOf()

Finds substring position.

let text = "JavaScript";

text.indexOf("Script"); // 4

Returns:

index if found
-1 if not found
❓ .includes()

Checks if substring exists.

let text = "JavaScript";

text.includes("Java"); // true

⚠️ Case-sensitive

✂️ .slice()

Extracts part of a string.

let text = "JavaScript";

text.slice(0, 4); // "Java"
Negative Indexes
let text = "JavaScript";

text.slice(-6); // "Script"
🔠 .toUpperCase()

Converts to uppercase.

"hello".toUpperCase(); // "HELLO"
🔡 .toLowerCase()

Converts to lowercase.

"HELLO".toLowerCase(); // "hello"
🔄 .replace()

Replaces part of a string.

let text = "I love JavaScript";

text.replace("JavaScript", "coding");
// "I love coding"

⚠️ Replaces first match only.

🔁 .repeat()

Repeats a string.

"Hi ".repeat(3);

// "Hi Hi Hi "
👨‍💻 prompt()

Gets user input.

let name = prompt("Enter your name");

console.log(name);

Returns:

user input as string
null if canceled
🔢 ASCII Methods
.charCodeAt()

Character → Number

"A".charCodeAt(0); // 65
String.fromCharCode()

Number → Character

String.fromCharCode(65); // "A"
🧠 Common String Patterns
Check if text exists
if (text.includes("JavaScript")) {
  console.log("Found!");
}
Case-insensitive comparison
if (input.toLowerCase() === "yes") {
  console.log("Confirmed");
}
Get initials
let name = "John Doe";

let initials = name[0] + name[5];
Repeat characters
console.log("*".repeat(10));
⚠️ Important Notes

✅ Strings are immutable
✅ Most string methods return NEW strings
✅ String indexes start at 0
✅ Many string methods are case-sensitive

🚀 Most Important Methods to Memorize
Method	Purpose
.length	Get length
[]	Access characters
.slice()	Extract text
.includes()	Check existence
.indexOf()	Find position
.replace()	Replace text
.toUpperCase()	Uppercase
.toLowerCase()	Lowercase
.repeat()	Repeat string
🧠 Golden Rule

👉 Modern JavaScript heavily uses:

Template literals
.includes()
.slice()
.replace()
.toLowerCase()


📘 JavaScript null vs undefined in Comparisons – Quick Notes
🔹 What are null and undefined?
🔹 undefined

Means a value was never assigned.

let x;
console.log(x); // undefined

Also happens when:

function parameters are missing
variables are declared but not set
🔹 null

Means intentional empty value

let x = null;
console.log(x); // null

👉 You manually assign it

🔹 Key Difference
Type	Meaning
undefined	not assigned
null	intentionally empty
🔹 Equality (==) Comparison

With ==, JavaScript does type coercion.

console.log(null == undefined); // true

Because JavaScript treats them as “loosely equal”.

Important rule:

null==undefined=true

🔹 Strict Equality (===)

No type conversion happens.

console.log(null === undefined); // false

Because:

different types
different meanings
🔹 null with other values
console.log(null == 0);   // false
console.log(null == "");   // false

So:

null

=0andnull

=""

🔹 Strange behavior of null in comparisons
console.log(null > 0);   // false
console.log(null == 0);  // false
console.log(null >= 0);  // true

Why this happens:

null becomes 0 in numeric comparison
but NOT in equality comparison

So:

null→0 (in numeric comparisons)

🔹 undefined in comparisons

undefined becomes NaN in math operations.

console.log(undefined > 0);  // false
console.log(undefined < 0);  // false
console.log(undefined == 0); // false

Because:

undefined→NaN

And:

NaN is never equal or comparable

🔹 Summary of Behavior
Expression	Result
null == undefined	true
null === undefined	false
null > 0	false
null >= 0	true
undefined > 0	false
undefined < 0	false
🔹 Key Insight
⚠️ Dangerous part:

null behaves inconsistently in comparisons.

⚠️ undefined:

always becomes invalid in numeric operations (NaN).

🔹 Best Practice

Always use:

===

and

!==

Because:

No type coercion
More predictable
Prevents hidden bugs
🔹 Simple Rule to Remember
null = intentional empty value
undefined = missing value
== → loose and unpredictable
=== → safe and recommended
🔹 Final Takeaway

👉 Always prefer strict comparison:

null === undefined // false (clear and safe)

This helps you avoid confusing JavaScript type coercion bugs in real applications.

What Are Switch Statements and How Do They Differ from If/Else Chains?
switch statements and if/else if/else chains are both control flow structures in programming that allow us to execute different code blocks based on certain conditions. However, they have distinct characteristics and use cases.

A switch statement evaluates an expression and matches its value against a series of case clauses. When a match is found, the code block associated with that case is executed. Here's a basic structure of a switch statement:

switch (expression) {
  case value1:
    // code to be executed if expression === value1
    break;
  case value2:
    // code to be executed if expression === value2
    break;
  default:
    // code to be executed if expression doesn't match any case
}
The break statement at the end of each case is crucial. It tells the program to exit the switch block once a matching case has been executed. Without it, the program would continue executing subsequent cases, a behavior known as "fall-through".

switch statements are typically used when you're comparing a single variable against multiple possible values. They're especially useful when you have many potential conditions to check against a single variable. Here is an example using a switch statement for the days of the week:

let dayOfWeek = 3; 

switch (dayOfWeek) {
    case 1:
        console.log("It's Monday! Time to start the week strong.");
        break;
    case 2:
        console.log("It's Tuesday! Keep the momentum going.");
        break;
    case 3:
        console.log("It's Wednesday! We're halfway there.");
        break;
    case 4:
        console.log("It's Thursday! Almost the weekend.");
        break;
    case 5:
        console.log("It's Friday! The weekend is near.");
        break;
    case 6:
        console.log("It's Saturday! Enjoy your weekend.");
        break;
    case 7:
        console.log("It's Sunday! Rest and recharge.");
        break;
    default:
        console.log("Invalid day! Please enter a number between 1 and 7.");
}
switch statements can be more readable and concise when dealing with many possible values for a single variable.

if/else if statements on the other hand are more flexible. They can evaluate complex conditions and different variables in each clause. This makes them suitable for a wider range of scenarios. Here is an example of when you might use an if/else statement over a switch statement:

let creditScore = 720; 
let annualIncome = 60000; 
let loanAmount = 200000; 

let eligibilityStatus;

if (creditScore >= 750 && annualIncome >= 80000) {
    eligibilityStatus = "Eligible for premium loan rates.";
} else if (creditScore >= 700 && annualIncome >= 50000) {
    eligibilityStatus = "Eligible for standard loan rates.";
} else if (creditScore >= 650 && annualIncome >= 40000) {
    eligibilityStatus = "Eligible for subprime loan rates.";
} else if (creditScore < 650) {
    eligibilityStatus = "Not eligible due to low credit score.";
} else {
    eligibilityStatus = "Not eligible due to insufficient income.";
}

console.log(eligibilityStatus);
In this example, we have a person’s annual income and credit score and checking what types of loan they would qualify for. Since we are dealing with more complex logical evaluations and multiple variables, it is better to use an if/else statement here versus a switch statement.

It's worth noting that switch statements in JavaScript use strict comparison (===), which means they don't perform type coercion. This can be an advantage in terms of predictability and avoiding subtle bugs.

In summary, while both switch statements and if/else if chains allow for multiple-branch logic in your code, they have different strengths. switch statements excel at handling multiple possible values for a single variable, while if/else if chains offer more flexibility for complex conditions. The choice between them often comes down to the specific requirements of your code and personal or team coding style preferences.
📘 Switch Statements vs If/Else Chains in JavaScript – Quick Notes
🔹 What is a switch statement?

A switch statement is a control structure that:

Checks one value
Compares it against multiple possible cases
Runs matching code block
🔹 Basic Syntax
switch (expression) {
  case value1:
    // code
    break;

  case value2:
    // code
    break;

  default:
    // fallback code
}
🔹 Example
let dayOfWeek = 3;

switch (dayOfWeek) {
  case 1:
    console.log("Monday");
    break;
  case 2:
    console.log("Tuesday");
    break;
  case 3:
    console.log("Wednesday");
    break;
  default:
    console.log("Invalid day");
}

Output:

Wednesday
🔹 Why break is important ⚠️

Without break, JavaScript continues running the next cases.

This is called fall-through.

let num = 2;

switch (num) {
  case 1:
    console.log("One");
  case 2:
    console.log("Two");
  case 3:
    console.log("Three");
}

Output:

Two
Three
🔹 How switch works

expression===case value

👉 It uses strict equality (===)

So:

no type conversion
very predictable
🔹 What is if/else?

Used for flexible conditions

It can check:

multiple variables
complex logic
ranges and comparisons
🔹 Example
let score = 85;

if (score >= 90) {
  console.log("A");
} else if (score >= 80) {
  console.log("B");
} else {
  console.log("C");
}
🔹 Key Difference
Feature	switch	if/else
Best for	one variable	complex logic
Comparison	strict ===	flexible
Readability	many fixed values	conditions & ranges
🔹 When to use switch

Use when:

comparing one variable
many fixed values
cleaner structure needed

Example:

days of week
menu options
status codes
🔹 When to use if/else

Use when:

multiple conditions
comparisons (>, <, &&, ||)
different variables involved

Example:

loan approval logic
login validation
grading systems
🔹 Real Comparison Example
switch (simple matching)
let role = "admin";
switch (role) {
  case "admin":
    console.log("Full access");
    break;
  case "user":
    console.log("Limited access");
    break;
}
if/else (complex logic)
let age = 20;
let hasID = true;

if (age >= 18 && hasID) {
  console.log("Allowed");
} else {
  console.log("Denied");
}
🔹 Important Insight
switch = clean for exact matches
if/else = powerful for logic decisions
🔹 Final Takeaway

👉 Use switch when checking one value against many options

👉 Use if/else when dealing with:

ranges
multiple conditions
complex logic

If you want, I can next turn everything you’ve learned into a 
full JavaScript Operators + Conditions cheat sheet for revision or give you 
real practice challenges (like exams).

Branched from JavaScript Number Types

Turn everything I’ve learned into a full JavaScript Operators + Conditions cheat sheet for revision
📘 JavaScript Operators + Conditions Cheat Sheet
🔹 JavaScript Number Types

JavaScript uses one main numeric type:

number

Examples:

const integer = 10;
const float = 4.5;
const negative = -7;
Special Number Values
Infinity
console.log(1 / 0); // Infinity
NaN (Not a Number)
console.log("hello" / 2); // NaN
🔹 Arithmetic Operators
Operator	Meaning
+	Addition
-	Subtraction
*	Multiplication
/	Division
%	Remainder
**	Exponent
Examples
10 + 5   // 15
10 - 5   // 5
10 * 5   // 50
10 / 5   // 2
10 % 3   // 1
2 ** 3   // 8
🔹 Operator Precedence

JavaScript follows math order rules.

Example:

2 + 3 * 4 // 14

Because:

2+(3×4)=14

Use parentheses to control order:

(2 + 3) * 4 // 20

(2+3)×4=20

🔹 Increment & Decrement
Operator	Meaning
++	Add 1
--	Subtract 1
Prefix
let x = 5;
console.log(++x); // 6
Postfix
let y = 5;
console.log(y++); // 5
console.log(y);   // 6
🔹 Compound Assignment Operators
Operator	Equivalent
+=	x = x + y
-=	x = x - y
*=	x = x * y
/=	x = x / y
%=	x = x % y
**=	x = x ** y

Example:

let num = 5;
num += 2;

console.log(num); // 7
🔹 Type Coercion

JavaScript automatically converts types.

Number + String
5 + "10" // "510"

String concatenation happens.

Other Operations
"10" - 5 // 5
"10" * 2 // 20
"20" / 2 // 10

Strings become numbers.

Invalid Numeric String
"abc" - 5 // NaN
🔹 Boolean Values

Booleans have only two values:

true
false

Example:

let isLoggedIn = true;
🔹 Equality Operators
Operator	Meaning
==	Loose equality
===	Strict equality
!=	Loose inequality
!==	Strict inequality
Loose Equality
5 == "5" // true

Type coercion occurs.

Strict Equality
5 === "5" // false

No type coercion.

🔹 Comparison Operators
Operator	Meaning
>	Greater than
<	Less than
>=	Greater or equal
<=	Less or equal

Example:

10 > 5 // true
🔹 Unary Operators
Operator	Purpose
+	Convert to number
-	Negate value
!	Logical NOT
typeof	Get type
Examples
+"42" // 42
-"42" // -42
!true // false
typeof "hello" // string
🔹 Logical Operators
Operator	Meaning
&&	AND
`	
??	Nullish coalescing
AND (&&)

Returns first falsy value.

true && "hello" // "hello"
0 && 5 // 0
OR (||)

Returns first truthy value.

0 || "Guest" // "Guest"
Nullish Coalescing (??)

Only checks null and undefined.

null ?? "default" // "default"
🔹 Truthy & Falsy Values
Falsy Values
false
0
""
null
undefined
NaN

Everything else is truthy.

🔹 If Statements
if (condition) {
  // code
}

Example:

if (5 > 2) {
  console.log("True");
}
🔹 if / else
if (age >= 18) {
  console.log("Adult");
} else {
  console.log("Minor");
}
🔹 else if
if (score >= 90) {
  console.log("A");
} else if (score >= 80) {
  console.log("B");
} else {
  console.log("C");
}
🔹 Ternary Operator

Short form of if/else.

Syntax:

condition ? trueValue : falseValue

Example:

const result = age >= 18 ? "Adult" : "Minor";
🔹 Switch Statements

Best for checking one value against many options.

switch(day) {
  case 1:
    console.log("Monday");
    break;

  case 2:
    console.log("Tuesday");
    break;

  default:
    console.log("Invalid");
}
🔹 Important About break

Without break, switch continues running other cases.

This is called:

fall-through
🔹 Null vs Undefined
Type	Meaning
null	intentional empty value
undefined	value not assigned
Comparisons
null == undefined // true
null === undefined // false
🔹 isNaN() vs Number.isNaN()
isNaN()

Converts values first.

isNaN("37") // false
Number.isNaN()

Strict check.

Number.isNaN(NaN) // true

✅ Recommended.

🔹 parseFloat() & parseInt()
parseFloat()
parseFloat("3.14px") // 3.14
parseInt()
parseInt("42px") // 42
🔹 toFixed()

Formats decimal places.

let num = 3.14159;

console.log(num.toFixed(2)); // "3.14"

Returns a string.

🔹 Math Object
Method	Purpose
Math.random()	Random number
Math.min()	Smallest value
Math.max()	Largest value
Math.ceil()	Round up
Math.floor()	Round down
Math.round()	Nearest integer
Math.trunc()	Remove decimals
Math.sqrt()	Square root
Math.cbrt()	Cube root
Math.abs()	Absolute value
Math.pow()	Power
Examples
Math.floor(4.9) // 4
Math.ceil(4.1) // 5
Math.round(4.5) // 5
Random Number Example
Math.floor(Math.random() * 10) + 1

Generates:

1≤x≤10

🔹 Bitwise Operators
Operator	Meaning
&	AND
`	`
^	XOR
~	NOT
<<	Left shift
>>	Right shift

Example:

5 & 3 // 1
5 | 3 // 7
🔹 Most Important Best Practices

✅ Prefer:

===
!==

Instead of:

==
!=

✅ Use:

Number.isNaN()

instead of isNaN().

✅ Use parentheses for clear math:

(2 + 3) * 4

✅ Use ternary only for simple conditions.

🔹 Final Revision Summary
Operators
Arithmetic
Comparison
Logical
Unary
Bitwise
Assignment
Conditions
if
else if
else
ternary
switch
Important Concepts
Truthy/Falsy
Type coercion
NaN
null vs undefined
Operator precedence
🚀 Core Rule to Remember

JavaScript often performs automatic type conversion, so:

use strict operators
write clear conditions
avoid relying on coercion unless intentional

📘 JavaScript Functions, Arrow Functions & Scope — Cheat Sheet
🔹 1. FUNCTIONS
What is a function?

A reusable block of code that performs a task or returns a value.

Declaring a function
function greet() {
  console.log("Hello!");
}
Calling a function
greet();
Parameters vs Arguments
Parameters = placeholders in function definition
Arguments = actual values passed in
function greet(name) {
  console.log("Hello " + name);
}

greet("Alice");
Return value
Functions return undefined by default
Use return to output a value
function add(a, b) {
  return a + b;
}

let result = add(2, 3); // 5
Anonymous function

Function without a name

const sum = function (a, b) {
  return a + b;
};
Default parameters
function greet(name = "Guest") {
  console.log("Hello " + name);
}

greet(); // Guest
🔹 2. ARROW FUNCTIONS (=>)
Basic syntax

Shorter way to write functions

const greet = (name) => {
  console.log("Hello " + name);
};
Rules
One parameter (parentheses optional)
const greet = name => console.log(name);
No parameters (parentheses required)
const hello = () => console.log("Hello");
One-line function (implicit return)
const add = (a, b) => a + b;
Arrow function vs regular function
Feature	Regular Function	Arrow Function
Syntax length	Longer	Shorter
function keyword	Yes	No
return needed	Yes (usually)	Optional (implicit)
🔹 3. SCOPE
What is scope?

Scope = where variables can be accessed in code.

1. Global Scope 🌍

Declared outside functions → accessible everywhere

let globalVar = "I am global";

function test() {
  console.log(globalVar);
}
2. Local Scope (Function Scope) 🔒

Declared inside a function → only usable inside it

function test() {
  let localVar = "I am local";
  console.log(localVar);
}

❌ Outside access causes error:

console.log(localVar); // error
3. Block Scope { }

Applies to let and const inside { }

if (true) {
  let blockVar = "inside block";
  console.log(blockVar);
}

❌ Outside block:

console.log(blockVar); // error
Scope summary table
Scope	Where it works
Global	Anywhere
Local (function)	Inside function only
Block	Inside { } only
🔹 KEY TAKEAWAYS
Functions = reusable code blocks
Parameters receive input, arguments provide it
return sends output from a function
Arrow functions = shorter function syntax
Scope controls where variables can be accessed
let and const follow block scope
Global variables should be used carefully



JavaScript Arrays 

A compact study sheet covering array basics, indexing, updates, push/pop/shift/unshift, 1D vs 2D arrays, destructuring, reversing strings with arrays, indexOf, splice, includes, and shallow copies.

1. What Is an Array?

An array is an ordered collection of values stored in a single variable.

Arrays can contain different data types: numbers, strings, booleans, objects, and even other arrays.

2. Zero-Based Indexing & Accessing Elements

Arrays start counting at 0.

Index

	

Value




0

	

apple




1

	

banana




2

	

orange

Accessing a missing index returns undefined.

3. Updating Elements & Adding by Index

Avoid assigning far beyond the current length, or you create empty/undefined slots.

4. Array length Property
5. Adding/Removing at the Beginning & End

Method

	

Where

	

Action

	

Returns


push()	

End

	

Add element(s)

	

New length


pop()	

End

	

Remove last element

	

Removed element


unshift()	

Beginning

	

Add element(s)

	

New length


shift()	

Beginning

	

Remove first element

	

Removed element

const arrays can still be mutated (push/pop/etc.), but you cannot reassign the variable.

6. One-Dimensional vs Two-Dimensional Arrays
1D Array (single list)
2D Array (array of arrays / grid)

Use array[row][column] for 2D access.

7. Array Destructuring
Basic destructuring
Skipping elements
Default values
Rest syntax (...rest)

Rule: ...rest must be the last item in the pattern.

8. Reversing a String with split() + reverse() + join()

Strings are immutable, so convert to an array, reverse, then join.

Remember: split → reverse → join.

9. Finding an Index with indexOf()

indexOf(value, fromIndex) starts searching at fromIndex.

Returns: first matching index, or -1 if not found.

10. Adding/Removing in the Middle with splice()

splice() mutates the original array and returns an array of removed items.

Remove from the middle
Insert into the middle
Replace elements
Remove by value using indexOf() + splice()
Clear an array

Cheat sheet:

Action

	

Example




Remove 1 item

	splice(i, 1)


Insert item

	splice(i, 0, item)


Replace item

	splice(i, 1, item)


Clear array

	splice(0)
11. Checking for Existence with includes()

includes(value, fromIndex) starts searching at fromIndex.

Important:

Case-sensitive for strings.

Uses strict equality (===), so 2 and "2" are different.

Difference from indexOf:

Method

	

Returns

	

Purpose


includes()	true / false	

Check existence


indexOf()	

Index or -1

	

Find position

12. Shallow Copies of Arrays

A shallow copy creates a new outer array, but nested arrays/objects are still shared references.

Common shallow-copy methods

All three create a new top-level array object.

Memory trick: Shallow = surface only — the outer array is copied; nested structures are shared.

13. Common Patterns to Memorize

Task

	

Pattern




Access element

	arr[i]


Update element

	arr[i] = value


Add to end

	arr.push(value)


Remove from end

	arr.pop()


Add to start

	arr.unshift(value)


Remove from start

	arr.shift()


Find index

	arr.indexOf(value)


Check existence

	arr.includes(value)


Insert/remove in middle

	arr.splice(start, deleteCount, ...items)


Shallow copy

	

[...arr] or arr.slice()




Reverse a string

	str.split("").reverse().join("")


Destructure array

	const [a, b, ...rest] = arr
14. Mini Flashcards (Prompt → Answer)

Prompt

	

Answer




What index does the first array element have?

	0


What does arr[missingIndex] return?

	undefined


Which method adds to the end and returns the new length?

	push()


Which method removes the last element and returns it?

	pop()


Which method adds to the beginning and returns the new length?

	unshift()


Which method removes the first element and returns it?

	shift()


What does indexOf() return when a value is not found?

	-1


What does includes() return?

	

true or false




Which method can insert, remove, or replace elements anywhere in an array?

	splice()


What is the reverse-string one-liner?

	str.split("").reverse().join("")


What does const [a, b] = arr do?

	

Array destructuring: assigns the first two elements to a and b.




What is a shallow copy?

	

A new outer array with the same top-level elements; nested arrays/objects remain shared references.




Give one shallow-copy method.

	

[...arr], arr.slice(), or [].concat(arr).




What is the difference between 1D and 2D arrays?

	

1D uses one index (arr[i]); 2D uses row and column indices (arr[r][c]).




Can a const array be mutated?

	

Yes (push/pop/splice/etc.); the variable cannot be reassigned.

Final memory anchors

Arrays start at 0.
push/pop = end, unshift/shift = beginning.
indexOf = position, includes = existence.
splice = cut/insert/replace in the middle.
Destructuring = unpack array values into variables.
Reverse string = split → reverse → join.
Shallow copy copies the outer array, not nested structures.
2D arrays are arrays of arrays: use array[row][column].


JavaScript Objects & JSON Summary Notes
1. Objects
An object stores related data as key-value pairs.
Create an object using object literal syntax:
const person = {
  name: "Alice",
  age: 30
};
2. Accessing Object Properties
Dot Notation

Use when the property name is a valid identifier.

person.name
Bracket Notation

Use when:

Property names contain spaces or special characters.
Property names are stored in variables.
person["name"]

let key = "age";
person[key];
3. Adding, Updating & Removing Properties
Add
person.job = "Engineer";
Update
person.age = 31;
Delete
delete person.job;
4. Checking if a Property Exists
Object.hasOwn(person, "name");   // Recommended
person.hasOwnProperty("name");
"name" in person;
person.name !== undefined; // Less reliable
5. Nested Objects & Arrays

Access nested properties by chaining.

person.contact.phone.work

Access arrays inside objects.

person.addresses[1].city
6. Primitive vs Non-Primitive Data Types
Primitive Types
Number
BigInt
String
Boolean
Null
Undefined
Symbol

✔ Copied by value

let a = 5;
let b = a;
a = 10;

console.log(b); // 5
Non-Primitive Types
Objects
Arrays
Functions

✔ Copied by reference

const obj1 = { age: 20 };
const obj2 = obj1;

obj1.age = 21;

console.log(obj2.age); // 21
7. Functions vs Object Methods
Function
function greet(name) {
  return "Hello " + name;
}
Method
const person = {
  name: "Bob",
  sayHello() {
    return "Hello " + this.name;
  }
};
Functions are standalone.
Methods belong to objects.
Methods use this to access object properties.
8. Object() Constructor

Creates or converts values into objects.

new Object();

Object(42);

Usually prefer object literals:

const obj = {};
9. JSON (JavaScript Object Notation)

JSON is a text format for storing and exchanging data.

{
  "name": "Alice",
  "age": 30
}

Rules:

Keys must use double quotes.
Supports strings, numbers, booleans, arrays, objects, and null.
10. JSON Methods
JSON.stringify()

Converts an object into a JSON string.

const json = JSON.stringify(person);
JSON.parse()

Converts a JSON string into an object.

const obj = JSON.parse(json);
11. Optional Chaining (?.)

Safely accesses nested properties.

user?.profile?.address?.street

If any value is null or undefined, it returns undefined instead of throwing an error.

Works with:

Objects
Arrays (arr?.[0])
Functions (obj.method?.())
12. Object Destructuring

Extract object properties into variables.

const { name, age } = person;

Rename variables:

const { name: personName } = person;

Default values:

const { country = "Unknown" } = person;

Nested destructuring:

const {
  contact: { email }
} = person;
13. Object Shorthand

When variable names match property names:

let name = "Bob";
let age = 25;

const person = { name, age };

Instead of:

const person = {
  name: name,
  age: age
};
Quick Comparison Tables
Dot vs Bracket Notation
Dot (.)	Bracket ([])
Easier to read	More flexible
Valid identifiers only	Works with spaces & variables
Primitive vs Non-Primitive
Primitive	Non-Primitive
Copied by value	Copied by reference
Immutable	Mutable
Independent copies	Shared references
Function vs Method
Function	Method
Standalone	Inside an object
Called directly	Called with object.method()
No object context	Uses this
JSON Methods
Method	Purpose
JSON.stringify()	Object → JSON string
JSON.parse()	JSON string → Object
Key Takeaways
Objects store data as key-value pairs.
Use dot notation for simple property names and bracket notation for dynamic or spaced keys.
Use Object.hasOwn() to check if a property exists.
Primitive values are copied by value; objects are copied by reference.
Methods are functions that belong to objects and use this.
Prefer object literals ({}) over new Object().
JSON is used to exchange data between applications.
JSON.stringify() converts objects to JSON strings; JSON.parse() converts JSON strings back to objects.
Optional chaining (?.) safely accesses nested properties.
Object destructuring makes extracting properties cleaner and more concise.
Object shorthand simplifies object creation when variable and property names match.


JavaScript Loops Cheat Sheet
What Is a Loop?

A loop repeats a block of code until a condition becomes false.

Common Uses
Process arrays or objects
Repeat a task
Count up or down
Search for values
Move game objects
1. for Loop

Use when you know how many times the loop should run.

for (initialization; condition; increment/decrement) {
  // code
}

Example:

for (let i = 0; i < 5; i++) {
  console.log(i);
}

Output:

0
1
2
3
4

Structure

Initialization → Runs once.
Condition → Checked before each iteration.
Increment/Decrement → Runs after each iteration.
2. for...of Loop

Use to loop through the values of an iterable (arrays, strings, maps, sets).

for (const value of iterable) {
  // code
}

Array Example:

const fruits = ["Apple", "Banana", "Orange"];

for (const fruit of fruits) {
  console.log(fruit);
}

Output:

Apple
Banana
Orange

String Example:

for (const char of "Hello") {
  console.log(char);
}

Output:

H
e
l
l
o

Use:

const → Default choice (don't reassign the variable).
let → If you need to reassign the loop variable.
3. for...in Loop

Use to loop through an object's properties (keys).

for (const key in object) {
  console.log(object[key]);
}

Example:

const person = {
  name: "John",
  age: 30
};

for (const key in person) {
  console.log(key, person[key]);
}

Output:

name John
age 30

Don't use for...in for arrays. Use for...of instead.

4. while Loop

Use when you don't know how many times the loop should run.

while (condition) {
  // code
}

Example:

let count = 0;

while (count < 5) {
  console.log(count);
  count++;
}

Output:

0
1
2
3
4

The condition is checked before each iteration.

5. do...while Loop

Runs the code at least once, then checks the condition.

do {
  // code
} while (condition);

Example:

let count = 0;

do {
  console.log(count);
  count++;
} while (count < 5);

Output:

0
1
2
3
4

Difference:

while (...)      // Checks first
do...while (...) // Runs first, checks later
6. break

Stops a loop immediately.

for (let i = 0; i < 10; i++) {
  if (i === 5) break;
  console.log(i);
}

Output:

0
1
2
3
4

Use when you want to:

Stop searching after finding something.
Exit a loop early.
7. continue

Skips the current iteration and continues with the next one.

for (let i = 0; i < 10; i++) {
  if (i === 5) continue;
  console.log(i);
}

Output:

0
1
2
3
4
6
7
8
9

Use when you want to ignore specific values but continue looping.

Labels (Rarely Used)

Labels allow break or continue to control an outer loop in nested loops.

outerLoop:
for (...) {
  for (...) {
    break outerLoop;
  }
}

Use only when necessary.

Choosing the Right Loop
Loop	Best Used For
for	Known number of iterations
for...of	Arrays, strings, and other iterable values
for...in	Object properties (keys)
while	Unknown number of iterations
do...while	Code must run at least once
break vs continue
Statement	Action
break	Stops the loop completely
continue	Skips the current iteration and continues
for vs for...of vs for...in
Loop	Returns	Best For
for	Index (using a counter)	Counting or when you need the index
for...of	Values	Arrays, strings, maps, sets
for...in	Keys (property names)	Objects
Loop Tips
An iteration is one complete execution of a loop.
Always update the loop variable (i++, i--, etc.) to avoid infinite loops.
Use const in for...of unless you need to reassign the loop variable.
Access object values in for...in with object[key].
Avoid using for...in for arrays.
Quick Summary
for → Repeat a known number of times.
for...of → Loop through values.
for...in → Loop through object keys.
while → Repeat while a condition is true.
do...while → Run once before checking the condition.
break → Exit the loop.
continue → Skip one iteration.
Labels → Control outer loops in nested loops (rarely needed).

# JavaScript Fundamentals — Quick Reference

## 1. Strings

```js
const name = "Kudus";          // String primitive
const name = new String("Kudus"); // String object — rarely needed
```

* Primitive = normal string → `typeof` is `"string"`
* Object = wrapped string → `typeof` is `"object"`
* JavaScript temporarily wraps primitives when using methods like `.toUpperCase()`.

### `toString()`

Converts a value to a string:

```js
(100).toString();       // "100"
[1, 2, 3].toString();   // "1,2,3"
```

---

## 2. Numbers & Conversion

```js
Number("100");    // 100
Number("");       // 0
Number("hello");  // NaN
Number(true);     // 1
Number(false);    // 0
```

* `Number()` converts a value to a number.
* `new Number()` creates a Number object and is rarely needed.
* `NaN` = Not a Number.

---

## 3. Naming

Use **camelCase**:

```js
let firstName;
let totalPrice;
```

* Boolean → `is`, `has`, `can`

```js
const isValid = true;
const hasPermission = false;
```

* Functions → usually start with a verb:

```js
calculateTotal();
validateInput();
getUser();
setName();
```

* Arrays → usually plural:

```js
const users = [];
const products = [];
```

**Rule:** Name variables based on what they represent or do.

---

## 4. Arrays

```js
const fruits = ["apple", "banana", "orange"];

fruits.length; // 3
```

`.length` gives the array's size/highest index + 1.

```js
new Array(3);          // 3 empty slots
Array.from({length:3}); // [undefined, undefined, undefined]
new Array(3).fill(0);  // [0, 0, 0]
```

**Array = ordered collection of values.**

---

## 5. Objects

```js
const user = {
  name: "Kudus",
  age: 25
};
```

**Object = collection of related properties/data.**

Arrays and objects can be combined:

```js
const users = [
  { name: "John", age: 20 },
  { name: "Jane", age: 25 }
];
```

**Quick memory:**

* Array → list of things
* Object → describes one thing

---

## 6. Loops

Use loops when you need to **repeat something**.

```js
for (let i = 0; i < 5; i++) {
  console.log(i);
}
```

Common loops:

* `for` → repeat a known number of times
* `for...of` → loop through values
* `for...in` → loop through object keys
* `while` → repeat while condition is true
* `do...while` → runs at least once

`break` → stop loop
`continue` → skip current iteration

---

## 7. Functions

Functions are reusable blocks of code.

```js
function add(a, b) {
  return a + b;
}
```

* Parameters → variables defined in the function
* Arguments → values passed into the function
* `return` → sends a value back

---

## 8. `var`, `let`, `const`

Prefer:

```js
let age = 25;
const name = "Kudus";
```

* `let` → value can change
* `const` → variable cannot be reassigned
* `var` → older style; function-scoped and can be redeclared

Modern JavaScript → **prefer `let` and `const`.**

---

## 9. Hoisting

JavaScript processes declarations before running the code.

```js
console.log(x);
var x = 10;
```

With `var`, `x` exists but is initially `undefined`.

`let` and `const` cannot be accessed before their declaration because of the **Temporal Dead Zone (TDZ)**.

**Best practice:** Declare variables before using them.

---

## 10. Closures

A closure happens when an inner function **remembers variables from its outer function**.

```js
function counter() {
  let count = 0;

  return function () {
    count++;
    return count;
  };
}
```

```js
const add = counter();

add(); // 1
add(); // 2
add(); // 3
```

**Memory:** A closure = a function remembering the variables around where it was created.

---

## 11. Memory Management

JavaScript automatically manages memory.

* Creates memory when data is needed.
* Garbage Collector removes data that is no longer reachable.
* Keeping unnecessary references can cause **memory leaks**.
* Closures can keep variables alive because they still reference them.

---

## 12. Modules

Modules let you split JavaScript into separate files.

```js
// math.js
export function add(a, b) {
  return a + b;
}
```

```js
// app.js
import { add } from "./math.js";
```

### Default export

```js
export default function add() {}
```

```js
import add from "./math.js";
```

Only **one default export** per module.

Browser:

```html
<script type="module" src="app.js"></script>
```

---

## 13. `arguments`

Regular functions automatically have an `arguments` object:

```js
function show() {
  console.log(arguments);
}
```

* Contains all arguments passed.
* Has indexes and `.length`.
* **Array-like, but not a real array.**
* Does not directly have methods like `.map()` or `.includes()`.

Convert it:

```js
const args = [...arguments];
```

---

## 14. Rest Parameters `...`

Rest collects multiple arguments into a **real array**.

```js
function show(...args) {
  console.log(args);
}

show(1, 2, 3);
// [1, 2, 3]
```

Because it's a real array:

```js
function hasCat(...args) {
  return args.includes("cat");
}
```

Rules:

* Only one rest parameter.
* Must be last.
* No trailing comma.
* No default value.

### `arguments` vs Rest

| `arguments`                                  | `...args`         |
| -------------------------------------------- | ----------------- |
| Array-like object                            | Real array        |
| Older approach                               | Modern approach   |
| No normal array methods                      | Has array methods |
| Automatically available in regular functions | Must be declared  |

**Memory:** `...args` = collect the remaining arguments into an array.

---

## 15. Linters & Formatters

**ESLint** → finds code problems and suspicious patterns.

**Prettier** → automatically formats code consistently.

**Memory:**

> ESLint catches problems.
> Prettier cleans the appearance.

---

# 🧠 Overall Memory

**Variables** → store data
**Functions** → perform tasks
**Arrays** → store lists
**Objects** → describe things
**Loops** → repeat tasks
**Conditions** → make decisions
**Closures** → remember surrounding variables
**Modules** → organize code into files
**Rest `...args`** → collect arguments into an array
**ESLint** → check code
**Prettier** → format code


# JavaScript Quick Notes: 8 Concepts

## 1. Callback Functions and `forEach()`

A **callback** is a function passed as an argument to another function.

`forEach()` runs a callback once for each array element.

```js
const numbers = [1, 2, 3];

numbers.forEach((num) => console.log(num));

// Output: 1 2 3
```

**Remember:** `forEach()` is for doing something with each element. It returns `undefined`.

## 2. Higher-Order Functions

A **higher-order function** accepts another function as an argument, returns a function, or both.

```js
function calculate(num, operation) {
  return operation(num);
}

function double(num) {
  return num * 2;
}

console.log(calculate(5, double)); // 10
```

**Remember:** A callback is passed into a function; a higher-order function receives or returns a function.

## 3. `map()`

`map()` creates a **new array** by transforming every element.

```js
const numbers = [1, 2, 3];

const doubled = numbers.map((num) => num * 2);

console.log(doubled); // [2, 4, 6]
```

**Remember:** Use `map()` when you want to transform every element.

## 4. `filter()`

`filter()` creates a **new array** containing elements that pass a condition.

```js
const numbers = [1, 2, 3, 4];

const evenNumbers = numbers.filter((num) => num % 2 === 0);

console.log(evenNumbers); // [2, 4]
```

**Remember:** Use `filter()` when you want to select certain elements.

## 5. `reduce()`

`reduce()` processes array elements to produce one final result, such as a number, string, or object.

```js
const numbers = [1, 2, 3, 4];

const total = numbers.reduce((sum, num) => sum + num, 0);

console.log(total); // 10
```

* `sum` is the accumulator that holds the running result.
* `num` is the current element.
* `0` is the initial accumulator value.

**Remember:** Use `reduce()` to calculate a total or build one final result.

## 6. Method Chaining

**Method chaining** means calling multiple methods one after another.

```js
const numbers = [1, 2, 3, 4, 5];

const result = numbers
  .filter((num) => num > 2)
  .map((num) => num * 2);

console.log(result); // [6, 8, 10]
```

How it works:

1. `filter()` keeps numbers greater than `2`: `[3, 4, 5]`.
2. `map()` doubles them: `[6, 8, 10]`.

**Remember:** Each method works with the result returned by the previous method.

## 7. `sort()`

`sort()` arranges array elements and **changes the original array**.

```js
const numbers = [10, 3, 20, 1];

numbers.sort((a, b) => a - b);

console.log(numbers); // [1, 3, 10, 20]
```

```js
numbers.sort((a, b) => b - a);

console.log(numbers); // [20, 10, 3, 1]
```

* `a - b`: smallest to largest.
* `b - a`: largest to smallest.

**Remember:** Use a compare function to sort numbers correctly.

## 8. `every()` and `some()`

`every()` checks whether **all elements** pass a condition.

`some()` checks whether **at least one element** passes a condition.

```js
const numbers = [2, 4, 5, 8];

console.log(numbers.every((num) => num % 2 === 0));
// false: not all numbers are even.

console.log(numbers.some((num) => num % 2 === 0));
// true: at least one number is even.
```

**Remember:**

* `every()` = ALL.
* `some()` = AT LEAST ONE.
* Both return `true` or `false`.

---

## Quick Revision Table

| Method / Concept      | Main Purpose                               | Returns                       |
| --------------------- | ------------------------------------------ | ----------------------------- |
| Callback              | A function passed to another function      | Depends on the function       |
| Higher-order function | Receives or returns a function             | Depends on the function       |
| `forEach()`           | Performs an action for each element        | `undefined`                   |
| `map()`               | Transforms every element                   | New array                     |
| `filter()`            | Selects matching elements                  | New array                     |
| `reduce()`            | Combines elements into a final result      | One final value               |
| Method chaining       | Connects multiple method calls             | Depends on the final method   |
| `sort()`              | Arranges elements                          | Reference to the sorted array |
| `every()`             | Checks whether all elements pass           | Boolean                       |
| `some()`              | Checks whether at least one element passes | Boolean                       |

### The Easiest Way to Remember

* **`forEach()`** — Do something with each item.
* **`map()`** — Transform each item.
* **`filter()`** — Keep selected items.
* **`reduce()`** — Combine items into one result.
* **`sort()`** — Arrange items.
* **`every()`** — Check all items.
* **`some()`** — Check whether at least one item passes.
* **Method chaining** — Connect methods together.
* **Callback** — A function passed to another function.
* **Higher-order function** — A function that receives or returns another function.


JavaScript DOM Events 
1. setAttribute()

Adds or updates an HTML attribute.

element.setAttribute("class", "highlight");
2. Event Object

Contains information about an event.

event.type — type of event.
event.target — element that triggered the event.
event.currentTarget — element whose listener is running.
event.preventDefault() — prevents the default action.
event.stopPropagation() — stops further propagation.
3. addEventListener()

Listens for an event and runs a function when it occurs.

button.addEventListener("click", handleClick);

Common events: click, input, change, submit, keydown, mouseover.

4. removeEventListener()

Removes a previously registered event listener. Use the same event type and function reference.

button.removeEventListener("click", handleClick);
5. Inline Events vs addEventListener()
Inline: <button onclick="sayHello()">Click</button>
Recommended: button.addEventListener("click", sayHello);

addEventListener() keeps JavaScript separate from HTML and allows multiple listeners.

6. style vs classList
element.style.color = "red" — changes an individual CSS property.
element.classList.add("active") — adds a class.
.remove("active") — removes a class.
.toggle("active") — adds or removes a class.
.contains("active") — checks whether a class exists.
7. DOMContentLoaded

Fires when the HTML has been parsed and the DOM is ready.

document.addEventListener("DOMContentLoaded", () => {
  // Access HTML elements here
});
DOMContentLoaded — HTML parsed.
load — page resources, such as images, have loaded too.
8. setTimeout() vs setInterval()
setTimeout(fn, 1000) — runs once after approximately 1 second.
setInterval(fn, 1000) — repeats approximately every second.
clearTimeout(id) — cancels a pending timeout.
clearInterval(id) — stops an interval.

1000 milliseconds = 1 second.

9. requestAnimationFrame()

Schedules a function to run before the browser's next repaint. Useful for smooth animations.

function animate() {
  // Update animation
  requestAnimationFrame(animate);
}

requestAnimationFrame(animate);
10. Web Animations API (WAAPI)

Creates and controls animations using JavaScript.

element.animate(
  [{ transform: "translateX(0)" },
   { transform: "translateX(100px)" }],
  { duration: 1000 }
);

Methods: .play(), .pause(), .reverse(), .finish(), .cancel().

11. Canvas API

Draws graphics using JavaScript.

const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");

ctx.fillStyle = "red";
ctx.fillRect(10, 10, 100, 50);

fillRect(x, y, width, height) draws a filled rectangle.

12. HTML <dialog>

Creates dialog boxes and modal windows.

dialog.showModal() — opens a modal dialog.
dialog.show() — opens a non-modal dialog.
dialog.close() — closes the dialog.
13. change vs input
input — fires as the user edits a value, such as typing.
change — fires when a value change is committed.
select.addEventListener("change", (event) => {
  console.log(event.target.value);
});
14. Event Bubbling

An event travels from the element that triggered it up through its parent elements.

For example, clicking a <span> inside a <p> can trigger listeners on both elements.

15. Event Delegation

Uses one parent event listener to handle events from child elements.

paragraph.addEventListener("click", (event) => {
  if (event.target.tagName === "SPAN") {
    event.target.style.color = "red";
  }
});
event.target — original element clicked.
event.currentTarget — element handling the event.
event.stopPropagation() — stops the event from travelling further along the propagation path.
🧠 Quick Memory Guide
Feature	Main purpose
setAttribute()	Add or update an HTML attribute
addEventListener()	Listen for events
removeEventListener()	Remove an event listener
classList	Add, remove, toggle, or check CSS classes
DOMContentLoaded	Run code when HTML parsing is complete
setTimeout()	Run once later
setInterval()	Repeat after a delay
requestAnimationFrame()	Animate with the browser's repaint cycle
Canvas API	Draw graphics
<dialog>	Display dialog boxes
input	Respond while a value is being edited
change	Respond when a value change is committed
Event bubbling	Events travel up to parent elements
Event delegation	A parent handles events from child elements

The big picture: DOM events allow JavaScript to respond to user actions, change page content and styles, control animations, and handle interactions efficiently.

JavaScript & HTML Accessibility (ARIA) 
1. Making Dynamic Content Accessible
When JavaScript changes an element's content, visibility, or state, you should also update the relevant ARIA attributes.

This ensures screen readers receive accurate information about changes on the page.

Key takeaway: Always keep HTML accessibility information synchronized with changes made by JavaScript.
2. aria-expanded
Indicates whether a collapsible element (such as a dropdown menu or accordion) is open or closed.
- true – Content is expanded/open.
- false – Content is collapsed/closed.
It is placed on the interactive element that controls the content, usually a button.
<button aria-expanded="false" aria-controls="menu">
  Menu
</button>

<ul id="menu" hidden>
  <li>Home</li>
  <li>About</li>
</ul>


Important:
- Always set it to true or false.
- Its initial value must match the content's visibility.
- Update it dynamically with JavaScript.
- Prefer placing expandable content immediately after its controlling element in the DOM.
3. aria-live
Tells screen readers to automatically announce dynamic content changes without requiring users to move their focus to the updated content.

Common uses include notifications, error messages, success messages, and status updates.

Three possible values:
- assertive – Announces updates immediately, interrupting the screen reader's current announcement. Use only for urgent messages.
- polite – Announces updates when the screen reader finishes its current announcement. Recommended for most situations.
- off – Does not announce updates unless the user is interacting with the updated element. Rarely used.
Example:
<div aria-live="polite" id="notification">
  File successfully uploaded!
</div>


Important: ARIA roles such as alert and status already have built-in live-region behavior.
4. Common ARIA States for Custom Controls
Native HTML elements like button, input, and select have built-in accessibility states.

However, custom controls may need ARIA attributes to communicate their states to screen readers.

Five common ARIA states:
Attribute	Purpose
aria-selected	Indicates whether an element is selected. Commonly used for tabs and listboxes.
aria-disabled	Indicates that an element is disabled to assistive technologies. Does not actually disable it.
aria-haspopup	Indicates that activating an element will open a popup, such as a menu or dialog.
aria-required	Indicates that a custom form field is required.
aria-checked	Indicates whether a custom checkbox, radio button, or switch is checked.

Important:
- aria-selected="true" means selected; false means not selected.
- aria-checked="true" means checked; false means unchecked.
- aria-disabled requires additional CSS and JavaScript to control appearance and behavior.
- JavaScript must update ARIA states when users interact with custom controls.
- Prefer native HTML controls whenever possible because they already have built-in accessibility features.
5. aria-controls
Establishes a relationship between an interactive element (the controller) and another element it controls.

It helps screen reader users understand which content a button or other control is associated with.

Common uses:
- Tabs controlling different content sections.
- Buttons controlling dropdown menus.
- Accordions controlling expandable sections.
- Buttons controlling modals.
Example:
<button aria-controls="section1">
  Tab 1
</button>

<div id="section1">
  Section 1 content
</div>


Important:
- The value of aria-controls must match the id of the element being controlled.
- It establishes a relationship but does not show, hide, or control content by itself.
- JavaScript handles the actual interaction.
- It can work alongside aria-selected and aria-expanded.
6. aria-owns
Creates a virtual relationship between a controlling element and another element in the accessibility tree.

It is useful when the controlled content cannot be placed immediately after its controlling element in the DOM.

Important:
- Prefer normal DOM placement and aria-controls.
- Use aria-owns only when necessary.
- It does not change the actual keyboard tab order.
- It can create navigation difficulties for screen reader and keyboard users.

Final Things to Remember
1. aria-expanded – Is the content open or closed?
2. aria-live – Should screen readers announce content changes?
3. aria-selected – Is an item selected?
4. aria-disabled – Is an element indicated as disabled?
5. aria-haspopup – Does an element open a popup?
6. aria-required – Is a form field required?
7. aria-checked – Is a checkbox or similar control checked?
8. aria-controls – Which element does this control?
9. aria-owns – Which element should be treated as belonging to this control in the accessibility tree?
Golden rule: ARIA attributes communicate information about your interface to assistive technologies. They do not automatically create functionality. Use semantic HTML first, add ARIA when necessary, and use JavaScript to keep accessibility states synchronized with the actual behavior of your interface.

JavaScript Debugging Cheatsheet
Debugging is the process of finding, understanding, and fixing errors in your JavaScript code. JavaScript provides different tools and techniques to help identify problems and understand how your program executes.
1. Common JavaScript Errors
There are four common types of JavaScript errors:

1. SyntaxError
- Occurs when JavaScript syntax is written incorrectly.
- Examples: Missing commas, brackets, or parentheses.
const arr = ["Beau", "Quincy" "Tom"]; // Missing comma


2. ReferenceError

- Occurs when you use a variable that hasn't been declared or try to access a let or const variable before initialization.
console.log(price); // price is not defined


3. TypeError

- Occurs when you perform an operation that a value's data type doesn't support.
const obj = { name: "Jessica" };

obj.map(); // map is not a function


4. RangeError

- Occurs when a value is outside the allowed range.
const arr = [];
arr.length = -1; // Invalid array length


Error	Meaning
SyntaxError	Incorrect syntax
ReferenceError	Variable cannot be found or accessed
TypeError	Operation not supported by the value's type
RangeError	Value outside the allowed range

2. The throw Statement
The throw statement is used to create and throw a custom error (exception) when something unexpected happens.

Syntax:
throw expression;


Example:
function validateNumber(input) {
  if (typeof input !== "number") {
    throw new TypeError("Expected a number");
  }

  return input * 2;
}


- Checks whether input is a number.
- If it's not a number, throw raises a TypeError.
- Otherwise, it returns the input multiplied by 2.
You can also throw a general error using Error:
function divide(numerator, denominator) {
  if (denominator === 0) {
    throw new Error("Cannot divide by zero");
  }

  return numerator / denominator;
}


Remember:
- throw raises an error.
- Error creates a general error.
- TypeError indicates an inappropriate data type operation.
- RangeError indicates a value outside an allowed range.
3. try...catch...finally
try...catch...finally is used to handle errors so your program can deal with unexpected situations gracefully.

try block
- Contains code that might produce an error.
- JavaScript executes this code first.
catch block
- Catches and handles errors thrown inside try.
- Receives an error object containing information about what went wrong.
- error.message displays the error message.
- console.error() is used to display errors in the console.
finally block
- Executes after try and catch, whether an error occurs or not.
- Commonly used for cleanup tasks, such as closing files or releasing resources.
Syntax:
try {
  // Code that might throw an error
} catch (error) {
  // Handle the error
  console.error(error.message);
} finally {
  // Always executes
}


Example:
function processInput(input) {
  if (typeof input !== "string") {
    throw new Error("Input must be a string.");
  }

  return input.toUpperCase();
}

try {
  console.log(processInput(123));
} catch (error) {
  console.error(error.message);
} finally {
  console.log("Processing completed.");
}


Remember:
- try = Attempt to execute code.
- catch = Handle the error.
- finally = Runs regardless of whether an error occurs.
If an error occurs inside try, JavaScript skips the remaining code in that block and moves to catch. The finally block then executes.
4. The debugger Statement
The debugger statement pauses JavaScript code execution at a specific line so you can inspect variables, functions, and the flow of your program.

How it works:
- JavaScript executes code from top to bottom.
- When it encounters debugger, execution pauses.
- You can inspect variable values and identify problems.
- Use the Resume/Play button in Developer Tools to continue execution.
- It only works when Developer Tools are open; otherwise, it is ignored.
Example:
let firstNumber = 5;
let secondNumber = 10;

debugger; // Execution pauses here

let sum = firstNumber + secondNumber;

console.log(sum); // 15


Remember: debugger = Pause your code so you can investigate what's happening.
5. Advanced JavaScript Debugging Techniques
These techniques help you find errors, inspect code, and improve performance beyond using console.log().
A. Breakpoints
- Allow you to pause code execution at a specific line.
- Help inspect variables, evaluate expressions, and examine the call stack.
- Set them in Chrome DevTools → Sources by clicking a line number.
- Conditional breakpoints pause execution only when a specified condition is true.
B. Watch Expressions
- Allow you to monitor the values of variables or expressions while debugging.
- Useful for tracking how values change during execution.
- Add them through DevTools → Sources → Watch.
C. Performance Profiling
- Helps identify slow or inefficient parts of your code.
- Records CPU usage, function calls, and execution time.
- Found in DevTools → Performance.
- Useful when an application is slow or lagging.
D. Inspecting Network Requests
- Helps debug problems with API requests and server communication.
- Found in DevTools → Network.
- Allows you to inspect request URLs, headers, responses, payloads, and status codes.
E. console.table()
- Displays arrays or objects in a readable table format.
- Useful when inspecting structured data.
const users = [
  { name: "John", age: 25 },
  { name: "Jane", age: 30 }
];

console.table(users);


F. console.dir()
- Displays an interactive, expandable list of an object's properties.
- Useful for inspecting objects and nested properties.
const user = {
  name: "John",
  address: {
    city: "Lagos"
  }
};

console.dir(user);


6. Quick Debugging Reference
Tool / Technique	Main Purpose
console.log()	Display values in the console
console.error()	Display error messages
console.table()	Display data as a table
console.dir()	Inspect object properties
throw	Raise a custom error
try...catch	Handle errors
finally	Run cleanup code
debugger	Pause code execution
Breakpoints	Pause at selected lines
Watch Expressions	Monitor variable values
Performance	Find performance bottlenecks
Network	Inspect API requests and responses

7. Important Debugging Tips
1. Read error messages carefully.
2. Check the line number where the error occurred.
3. Inspect variable values before changing your code.
4. Use breakpoints and debugger to understand execution flow.
5. Use console.table() when working with arrays of objects.
6. Use try...catch when you need to handle expected errors.
7. Understand why an error happened before fixing it.
Final reminder: Debugging isn't just about finding and fixing errors. It's about understanding how your code works, how values change, and how JavaScript executes your instructions.

JavaScript Regular Expressions (Regex) 
1. Regex Basics: Regular expressions are patterns used to search, match, and manipulate strings. Create them with /pattern/ or new RegExp(). Common methods: .test(), .match(), and .replace().

2. Regex Flags: Flags change how a regex behaves: i (ignore case), g (all matches), m (multiline), s (dot matches line breaks), u (Unicode), y (sticky), d (match indices), and v (Unicode sets).

3. Matching and Replacing All: match() and replace() normally handle the first match. Use the g flag for all matches. matchAll() returns an iterator of matches, while replaceAll() replaces all occurrences.

4. Character Classes: Character classes define which characters can match: . (any character except line breaks by default), \d (digit), \D (non-digit), \w (word character), \W (non-word), \s (whitespace), \S (non-whitespace), and [abc] (any listed character).

5. Lookarounds: Lookarounds check what comes before or after a match without including those characters in the match: (?=...) positive lookahead, (?!...) negative lookahead, (?<=...) positive lookbehind, and (?<!...) negative lookbehind.

6. Quantifiers: Quantifiers specify how many times a pattern can occur: ? (zero or one), * (zero or more), + (one or more), {n} (exactly n), {n,} (at least n), and {n,m} (between n and m). Use ^ for the start and $ for the end of a string.

7. Capturing Groups and Backreferences: () captures part of a match; (?:...) groups without capturing. Use $1 or $2 in replace() and \1 or \2 inside regexes to reuse captured groups. Named groups use (?<name>...), with \k<name> inside regexes and $<name> in replacements.

Remember: Regex is a way to describe a pattern so JavaScript can find, check, capture, or replace matching text.

JavaScript Form Validation and Submission
1. Form Validation
The Constraint Validation API allows JavaScript to check whether form inputs satisfy HTML validation rules such as required, pattern, type, and minlength.
- checkValidity() — Returns true if valid, otherwise false.
- reportValidity() — Checks validity and displays an error message.
- setCustomValidity("message") — Sets a custom error message.
- setCustomValidity("") — Clears the custom error.
- validity — Returns an object containing validation states.
Common validity properties:
- valueMissing — Required field is empty.
- patternMismatch — Value doesn't match the regex pattern.
- typeMismatch — Incorrect input type.
- tooShort / tooLong — Invalid input length.
- valid — All validation rules are satisfied.
2. preventDefault()
Stops the browser's default action without stopping the event itself.

Common uses:
- Preventing form submission and page reload.
- Preventing link navigation.
- Preventing checkbox toggling.
- Preventing keyboard input.
3. Form Submission (submit Event)
A form can be submitted by clicking a submit button, pressing Enter, or using JavaScript methods.
- requestSubmit() — Submits with validation and triggers the submit event.
- submit() — Submits without validation or triggering the submit event.
Form attributes:
- action — Where the data is sent.
- method — How the data is sent.
  - GET — Retrieves data; appends form data to the URL.
  - POST — Sends data in the request body.
- name — Identifies the input data.
- enctype — Determines how POST data is encoded.
  - application/x-www-form-urlencoded — Default encoding.
  - text/plain — Plain text.
  - multipart/form-data — File uploads.
Combined example
const form = document.querySelector("form");
const input = document.querySelector("input");

input.addEventListener("input", (e) => {
  // Clear previous custom error
  e.target.setCustomValidity("");

  // Check if the input is invalid
  if (!e.target.checkValidity()) {
    // Set a custom error message
    e.target.setCustomValidity("Enter a valid value.");

    // Display the error message
    e.target.reportValidity();
  }
});

form.addEventListener("submit", (e) => {
  // Prevent default submission and page reload
  e.preventDefault();

  // Handle the submitted data
  console.log(input.value);
});


Quick reminder:
- checkValidity() → Check.
- setCustomValidity() → Set error.
- reportValidity() → Display error.
- validity → Identify validation state.
- preventDefault() → Stop default behavior.
- submit → Handle form submission.

JavaScript Date Object 
The JavaScript Date object is a built-in object used to create, access, manipulate and format dates and times.
1. Creating Dates
// Current date and time
const now = new Date();

// Create a date using a string
const dateFromString = new Date("July 4, 1776 12:00:00");

// Create a date using arguments
const specificDate = new Date(2027, 0, 1, 12, 30, 0, 0);

// Order: year, month, day, hours, minutes, seconds, milliseconds


Important: Months are zero-indexed (January = 0, December = 11).
2. Getting the Current Timestamp
Date.now() returns the number of milliseconds since January 1, 1970, at midnight UTC (Unix epoch).
console.log(Date.now());


It returns a number, not a Date object.
3. Getting Parts of a Date
These methods retrieve specific information from a Date object.
const now = new Date();

console.log(now.getDate());      // Day of the month (1–31)
console.log(now.getDay());       // Day of the week (0–6)
console.log(now.getMonth());     // Month (0–11)
console.log(now.getFullYear());  // Full year (e.g. 2027)
console.log(now.getHours());     // Hours (0–23)
console.log(now.getMinutes());   // Minutes (0–59)
console.log(now.getSeconds());   // Seconds (0–59)
console.log(now.getMilliseconds()); // Milliseconds (0–999)


Important differences:
- getDate() returns the day of the month.
- getDay() returns the day of the week (Sunday = 0, Saturday = 6).
- getMonth() returns a zero-based month, so add 1 for the normal month number.
- Invalid dates return NaN when using getter methods.
4. Formatting Dates
JavaScript provides methods to convert Date objects into readable or standardized strings.

toString()

Converts a date into a string containing the local date, time and timezone.
console.log(now.toString());


toISOString()

Converts a date into the ISO 8601 standard format using UTC.
console.log(now.toISOString());


Format: YYYY-MM-DDTHH:mm:ss.sssZ
- T separates the date and time.
- Z indicates UTC time.
toLocaleDateString()

Formats a date according to a particular language or region.
console.log(now.toLocaleDateString("en-US")); // 1/2/2027
console.log(now.toLocaleDateString("en-GB")); // 02/01/2027
console.log(now.toLocaleDateString("fr-FR")); // 02/01/2027


It accepts two optional parameters:
date.toLocaleDateString(locales, options);


- locales: Specifies the language or region.
- options: An object that controls how the date is displayed.
Example:
const options = {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric"
};

console.log(now.toLocaleDateString("en-GB", options));

// Saturday, 2 January 2027


Common formatting options:
Property	Values
weekday	"""long"", ""short"", ""narrow"""
year	"""numeric"", ""2-digit"""
month	"""long"", ""short"", ""narrow"", ""numeric"", ""2-digit"""
day	"""numeric"", ""2-digit"""
You can also format time using toLocaleTimeString() and both date and time using toLocaleString().
console.log(now.toLocaleTimeString());
console.log(now.toLocaleString());


5. Quick Revision
Method	Purpose
new Date()	Creates a Date object
Date.now()	Gets current timestamp in milliseconds
getDate()	Gets day of the month
getDay()	Gets day of the week
getMonth()	Gets month (0–11)
getFullYear()	Gets full year
getHours()	Gets hours
getMinutes()	Gets minutes
getSeconds()	Gets seconds
toString()	Converts date to local date/time string
toISOString()	Converts date to standardized UTC string
toLocaleDateString()	Formats date according to locale
toLocaleTimeString()	Formats time according to locale
toLocaleString()	Formats both date and time
Final takeaway:
- new Date() creates a date.
- get...() methods retrieve parts of a date.
- Date.now() gets a timestamp.
- to...() methods format a date into a string.
These are the fundamentals you need to understand before moving on to more advanced date manipulation in JavaScript.


JavaScript Audio and Video APIs
1. Audio Constructor
The JavaScript Audio constructor creates an audio element that allows you to control sound using JavaScript.
const audio = new Audio("music.mp3");

audio.play();  // Plays the audio
audio.pause(); // Pauses the audio


Important properties and methods:
- new Audio("music.mp3") – creates an audio element.
- play() – starts or resumes playback.
- pause() – pauses playback but remembers the current position.
- currentTime = 0 – returns playback to the beginning.
- src – sets or changes the audio source.
- canPlayType() – checks whether the browser can likely play a particular media format.
- controls = true – displays built-in audio controls.
Note: There is no stop() method. To stop audio, use pause() and reset currentTime to 0.
2. Audio/Video Formats and MIME Types
MIME stands for Multipurpose Internet Mail Extensions. A MIME type tells the browser what kind of file it is handling.

Examples:
MIME type	File type
audio/mpeg	MP3 audio
audio/wav	WAV audio
audio/ogg	OGG audio
audio/mp4	MP4 audio
video/mp4	MP4 video
video/webm	WebM video
application/json	JSON data
text/html	HTML document
You can provide multiple formats using <source> inside an audio or video element:
<audio controls>
  <source src="music.mp3" type="audio/mpeg">
  <source src="music.ogg" type="audio/ogg">
</audio>


The browser chooses a format it supports.
3. Codecs
A codec is software or an algorithm used to encode and decode audio or video. Codecs often compress media to reduce file size.

Examples:
- H.264 – video codec.
- VP8 – video codec.
- Vorbis – audio codec.
A MIME type can include codec information:
<source
  src="video.webm"
  type='video/webm; codecs="vp8, vorbis"'
>


You can also check whether a media type is supported:
MediaSource.isTypeSupported('video/webm; codecs="vp8"');


Important distinction:
- Format/container: Holds the media, e.g. MP4, WebM, OGG.
- Codec: Encodes and decodes the media, e.g. H.264, VP8, Vorbis.
- MIME type: Identifies the media type to the browser.
4. HTMLMediaElement API
The HTMLMediaElement API provides common methods, properties, and events for controlling both <audio> and <video> elements.

Important methods:
Method	Purpose
play()	Starts playback.
pause()	Pauses playback.
fastSeek(seconds)	Moves playback to an approximate time.
addTextTrack()	Adds a text track, such as subtitles or captions.
Important events:
Event	When it happens
play	Media starts playing.
pause	Media is paused.
ended	Media finishes playing.
waiting	Playback is waiting for more data.
canplay	Media can begin playing.
canplaythrough	Browser estimates it can play to the end without stopping for buffering.
Remember: Methods control media; events let you respond to changes in playback.
5. Media Capture and Streams API
This API allows websites to access a user's camera and microphone after permission is granted.

The main method is:
navigator.mediaDevices.getUserMedia()


Example:
navigator.mediaDevices.getUserMedia({
  audio: true,
  video: true
});


- audio: true – requests microphone access.
- video: true – requests camera access.
- You can use false to disable either one.
- You can provide additional constraints, such as video width and height.
It returns a Promise and requires user permission. It generally requires a secure context, such as HTTPS or localhost.

To display the live camera stream:
video.srcObject = stream;
video.play();


Important distinction:
- src – commonly used for media files.
- srcObject – used for live media streams.
6. Other Audio and Video APIs
API	Purpose
Screen Capture API	Captures the user's screen using getDisplayMedia().
MediaStream Recording API	Records audio or video streams using MediaRecorder.
Media Source Extensions (MSE)	Allows JavaScript to manage media data and provide it to audio/video elements for playback and streaming.
Web Audio API	Creates, processes, and controls audio using JavaScript.
Important methods and objects
Screen Capture API:
navigator.mediaDevices.getDisplayMedia({ video: true });


Requests permission to capture the screen.

MediaStream Recording API:
const recorder = new MediaRecorder(stream);


Creates a recorder for a media stream. The dataavailable event provides recorded data, usually as a Blob.

Web Audio API:
- AudioContext – manages audio processing.
- AudioBuffer – stores audio data in memory.
Quick Revision
What you want to do	API or method
Play audio	Audio() / play()
Pause audio	pause()
Reset audio	currentTime = 0
Control audio and video elements	HTMLMediaElement
Access camera and microphone	getUserMedia()
Capture the screen	getDisplayMedia()
Record a media stream	MediaRecorder
Process audio	AudioContext
Check media format support	canPlayType() / isTypeSupported()
The main thing to remember: JavaScript provides different APIs for playing, controlling, capturing, recording, streaming, and processing audio and video. You don't need to memorize every method immediately; focus on understanding what each API is designed to do.