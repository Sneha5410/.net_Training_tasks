
// ==================================================
// 1. JAVASCRIPT INTRODUCTION AND TOKENS
// ==================================================

// Identifiers: studentName, studentAge, studentCourse
// Keywords: let, const, var
// Literals: "Sneha", 21, true
// Operators: +, -, *, ===
// Separators: (), {}, [], ;, ,

// This is a single-line comment.

/*
   This is a multi-line comment.
   JavaScript statements are written here.
*/

console.log("===== JAVASCRIPT TOKENS =====");

let studentName = "Sneha Varshitha";
let studentAge = 21;

let firstNumber = 20;
let secondNumber = 10;

console.log("Student Name:", studentName);
console.log("Student Age:", studentAge);
console.log("Addition:", firstNumber + secondNumber);
console.log("Subtraction:", firstNumber - secondNumber);
console.log("Multiplication:", firstNumber * secondNumber);
console.log("Comparison:", firstNumber === secondNumber);


// ==================================================
// 2. VARIABLES: VAR, LET AND CONST
// ==================================================

console.log("===== VARIABLES =====");

// VAR example
var college = "SRGEC";
console.log("College:", college);

var college = "Gudlavalleru Engineering College";
console.log("Redeclared var:", college);

college = "SRGEC";
console.log("Reassigned var:", college);


// LET example
let course = "Computer Science";
console.log("Original Course:", course);

course = "Artificial Intelligence and Data Science";
console.log("Reassigned let:", course);

// let cannot be redeclared in the same scope.
// let course = "Java"; // Uncomment to see SyntaxError


// CONST example
const country = "India";
console.log("Country:", country);

// const cannot be reassigned or redeclared.
// country = "USA"; // Uncomment to see TypeError


// ==================================================
// 3. HOISTING
// ==================================================

console.log("===== HOISTING =====");

// VAR HOISTING
console.log("Var before declaration:", hoistedCollege);

var hoistedCollege = "SRGEC";

console.log("Var after declaration:", hoistedCollege);


// LET HOISTING
// let declarations are hoisted but cannot be accessed
// before initialization (Temporal Dead Zone).

try {
    console.log(hoistedCourse);
} catch (error) {
    console.log("Let Hoisting:", error.name);
}

let hoistedCourse = "AI and Data Science";

console.log("Let after declaration:", hoistedCourse);


// CONST HOISTING
// const also cannot be accessed before initialization.

try {
    console.log(hoistedYear);
} catch (error) {
    console.log("Const Hoisting:", error.name);
}

const hoistedYear = 2026;

console.log("Const after declaration:", hoistedYear);


// ==================================================
// 4. JAVASCRIPT DATA TYPES
// ==================================================

console.log("===== DATA TYPES =====");

let numberValue = 85;
let stringValue = "Student";
let booleanValue = true;
let undefinedValue;
let nullValue = null;
let bigIntValue = 12345678901234567890n;
let symbolValue = Symbol("StudentID");

let objectValue = {
    name: "Sneha Varshitha",
    age: 21,
    course: "AI and Data Science"
};

// typeof demonstrations
console.log("Number:", typeof numberValue);
console.log("String:", typeof stringValue);
console.log("Boolean:", typeof booleanValue);
console.log("Undefined:", typeof undefinedValue);
console.log("Null:", typeof nullValue);
console.log("BigInt:", typeof bigIntValue);
console.log("Symbol:", typeof symbolValue);
console.log("Object:", typeof objectValue);

// Note: typeof null returns "object".
// This is a historical JavaScript behavior.


// ==================================================
// 5. STUDENT ARRAY
// ==================================================

console.log("===== STUDENT ARRAY =====");

let students = [
    "Sneha",
    "Rahul",
    "Priya",
    "Kiran",
    "Anjali",
    "Arjun",
    "Divya",
    "Vijay",
    "Meena",
    "Suresh"
];

console.log("Original Array:", students);


// PUSH: Add an element at the end
let pushArray = [...students];
pushArray.push("Ravi");
console.log("After push():", pushArray);


// POP: Remove the last element
let popArray = [...students];
popArray.pop();
console.log("After pop():", popArray);


// SHIFT: Remove the first element
let shiftArray = [...students];
shiftArray.shift();
console.log("After shift():", shiftArray);


// UNSHIFT: Add an element at the beginning
let unshiftArray = [...students];
unshiftArray.unshift("Akhil");
console.log("After unshift():", unshiftArray);


// SLICE: Extract selected elements without changing original
let sliceArray = students.slice(1, 4);
console.log("After slice(1, 4):", sliceArray);
console.log("Original after slice():", students);


// SPLICE: Remove or add elements
let spliceArray = [...students];
spliceArray.splice(2, 2, "John");
console.log("After splice(2, 2, 'John'):", spliceArray);


// INDEXOF: Find the position of an element
console.log("Index of Priya:", students.indexOf("Priya"));


// INCLUDES: Check whether an element exists
console.log("Includes Sneha:", students.includes("Sneha"));


// JOIN: Convert array into a string
console.log("After join():", students.join(", "));


// CONCAT: Combine two arrays
let extraStudents = ["Naveen", "Pooja"];
let combinedArray = students.concat(extraStudents);
console.log("After concat():", combinedArray);


// REVERSE: Reverse array order
let reverseArray = [...students];
reverseArray.reverse();
console.log("After reverse():", reverseArray);


// SORT: Arrange names alphabetically
let sortArray = [...students];
sortArray.sort();
console.log("After sort():", sortArray);


// FOREACH: Execute a function for each student
console.log("Using forEach():");

students.forEach(function(name, index) {
    console.log(index + 1, name);
});


// MAP: Create a new array with modified values
let mapArray = students.map(function(name) {
    return "Student: " + name;
});

console.log("After map():", mapArray);


// FILTER: Select students whose names have more than 5 letters
let filterArray = students.filter(function(name) {
    return name.length > 5;
});

console.log("After filter():", filterArray);


// FIND: Find the first matching student
let findStudent = students.find(function(name) {
    return name.startsWith("A");
});

console.log("After find():", findStudent);


// ==================================================
// 6. DISPLAY RESULTS ON HTML PAGE
// ==================================================

// Display student information
document.getElementById("student-info").innerHTML = `
    <div class="output-item"><strong>Name:</strong> ${studentName}</div>
    <div class="output-item"><strong>Age:</strong> ${studentAge}</div>
    <div class="output-item"><strong>College:</strong> ${college}</div>
    <div class="output-item"><strong>Course:</strong> ${course}</div>
    <div class="output-item"><strong>Country:</strong> ${country}</div>
`;


// Display data types
let dataTypes = [
    ["Number", typeof numberValue],
    ["String", typeof stringValue],
    ["Boolean", typeof booleanValue],
    ["Undefined", typeof undefinedValue],
    ["Null", typeof nullValue],
    ["BigInt", typeof bigIntValue],
    ["Symbol", typeof symbolValue],
    ["Object", typeof objectValue]
];

document.getElementById("data-types").innerHTML =
    dataTypes.map(function(item) {
        return `
            <div class="output-item">
                <strong>${item[0]}:</strong> ${item[1]}
            </div>
        `;
    }).join("");


// Display array method results
let arrayResults = [
    ["Original Array", students],
    ["push()", pushArray],
    ["pop()", popArray],
    ["shift()", shiftArray],
    ["unshift()", unshiftArray],
    ["slice()", sliceArray],
    ["splice()", spliceArray],
    ["indexOf()", students.indexOf("Priya")],
    ["includes()", students.includes("Sneha")],
    ["join()", students.join(", ")],
    ["concat()", combinedArray],
    ["reverse()", reverseArray],
    ["sort()", sortArray],
    ["forEach()", "See individual names in Console"],
    ["map()", mapArray],
    ["filter()", filterArray],
    ["find()", findStudent]
];

document.getElementById("array-results").innerHTML =
    arrayResults.map(function(item) {
        return `
            <div class="array-result">
                <h3>${item[0]}</h3>
                <p>${item[1]}</p>
            </div>
        `;
    }).join("");

console.log("===== APPLICATION COMPLETED =====");
