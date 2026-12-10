
// Завдання 1. Hoisting

console.log("%cЗавдання №1. Hoisting", "color: blue; font-size: 18px; font-weight: bold;");

console.log(a); // undefined
var a = 10;

// console.log(b); // ReferenceError
let b = 20;

// console.log(c); // ReferenceError
const c = 30;


// Завдання 2. Область видимості

console.log("%cЗавдання №2. Область видимості", "color: blue; font-size: 18px; font-weight: bold;");

function testScope() {
    if (true) {
        var x = 5;
        let y = 10;
        const z = 15;
    }

    console.log(x);
    // console.log(y);
    // console.log(z);
}

testScope();


// Завдання 3. Приведення типів

console.log("%cЗавдання №3. Приведення типів", "color: blue; font-size: 18px; font-weight: bold;");

console.log(5 + "5");
console.log("5" - 2);
console.log(true + false);
console.log(null + 1);
console.log(undefined + 1);
console.log(0 == false);
console.log(0 === false);


// Завдання 4. Робота з об'єктами

console.log("%cЗавдання №4. Робота з об'єктами", "color: blue; font-size: 18px; font-weight: bold;");

const person = {
    name: "John",
    age: 30
};

person.age = 31;
person.city = "New York";

console.log(person);

// person = { name: "Alice", age: 25 };

Object.freeze(person);

person.age = 40;

console.log(person);


// Завдання 5. Визначення типів даних

console.log("%cЗавдання №5. Визначення типів даних", "color: blue; font-size: 18px; font-weight: bold;");

function checkType(value) {
    return typeof value;
}

console.log(checkType(10));
console.log(checkType("Hello"));
console.log(checkType(null));
console.log(checkType(undefined));
