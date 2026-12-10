
// Завдання 1

console.log("Завдання 1");

console.log(a); // undefined
var a = 10;

// console.log(b); // ReferenceError
let b = 20;

// console.log(c); // ReferenceError
const c = 30;


// Завдання 2

console.log("Завдання 2");

function testScope() {
    if (true) {
        var x = 5;
        let y = 10;
        const z = 15;
    }

    console.log(x); // 5
    // console.log(y); // ReferenceError
    // console.log(z); // ReferenceError
}

testScope();


// Завдання 3

console.log("Завдання 3");

console.log(5 + "5");       // "55"
console.log("5" - 2);       // 3
console.log(true + false);  // 1
console.log(null + 1);      // 1
console.log(undefined + 1); // NaN
console.log(0 == false);    // true
console.log(0 === false);   // false


// Завдання 4

console.log("Завдання 4");

const person = {
    name: "John",
    age: 30
};

person.age = 31;
person.city = "New York";

console.log(person);

// person = { name: "Alice", age: 25 };
// TypeError — не можна переприсвоїти const

Object.freeze(person);

person.age = 40;

console.log(person); // Властивості не змінилися


// Завдання 5

console.log("Завдання 5");

function checkType(value) {
    return typeof value;
}

console.log(checkType(10));      // number
console.log(checkType("Hello")); // string
console.log(checkType(null));    // object
