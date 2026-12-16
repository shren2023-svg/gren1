
// Завдання 1. Матриця з 1 та 0
function task1() {
    console.log("Завдання 1");

    let n = Number(prompt("Введіть розмір матриці n:"));

    for (let i = 0; i < n; i++) {
        let row = "";

        for (let j = 0; j < n; j++) {
            row += ((i + j) % 2 === 0 ? 1 : 0) + " ";
        }

        console.log(row);
    }
}

// Завдання 2. Сума геометричного ряду
function task2() {
    console.log("Завдання 2");

    let a = Number(prompt("Введіть a:"));
    let r = Number(prompt("Введіть r:"));
    let n = Number(prompt("Введіть n:"));

    let sum = 0;
    let term = a;
    let series = [];

    for (let i = 0; i < n; i++) {
        series.push(term);
        sum += term;
        term *= r;
    }

    console.log("Ряд: " + series.join(" + "));
    console.log("Сума ряду: " + sum);
}

// Завдання 3. Калькулятор
function task3() {
    console.log("Завдання 3");

    while (true) {
        let op = prompt("Введіть операцію (+, -, *, /, %) або end:");

        if (op === "end" || op === null) {
            console.log("Роботу завершено");
            break;
        }

        let a = Number(prompt("Введіть перше число:"));
        let b = Number(prompt("Введіть друге число:"));
        let result;

        switch (op) {
            case "+":
                result = a + b;
                break;
            case "-":
                result = a - b;
                break;
            case "*":
                result = a * b;
                break;
            case "/":
                result = b !== 0 ? a / b : "Ділення на нуль";
                break;
            case "%":
                result = b !== 0 ? a % b : "Ділення на нуль";
                break;
            default:
                console.log("Невідома операція");
                continue;
        }

        console.log(a + " " + op + " " + b + " = " + result);
    }
}

console.log("Лабораторна робота №10. Варіант 2");
console.log("task1() — Завдання 1");
console.log("task2() — Завдання 2");
console.log("task3() — Завдання 3");
