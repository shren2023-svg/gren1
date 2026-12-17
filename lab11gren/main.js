// Завдання 1. Іменована функція
function findMax(a, b) {
    if (a > b) {
        return a;
    } else {
        return b;
    }
}

// Завдання 2. Функціональний вираз
const subtract = function(a, b) {
    return a - b;
};

// Завдання 3. Стрілкова функція
const sqrt = n => Math.sqrt(n);

// Завдання 4. Рекурсивна функція
function geometricProgression(n, a, r) {
    if (n === 0) {
        return 0;
    }

    return a + geometricProgression(n - 1, a * r, r);
}

// Завдання 5. Функція-замикання
function createDivider(divisor) {
    return function(number) {
        return number / divisor;
    };
}

// Завдання 6*. Колбек-функція
function processSet(set, callback) {
    set.forEach(element => {
        callback(element);
    });
}

// Меню завдань
console.log("Лабораторна робота №11. Варіант 2");
console.log("task(1) - Максимальне число");
console.log("task(2) - Віднімання чисел");
console.log("task(3) - Квадратний корінь");
console.log("task(4) - Сума геометричної прогресії");
console.log("task(5) - Функція-замикання");
console.log("task(6) - Обробка множини Set");

// Вибір завдання
function task(number) {
    switch (number) {

        case 1:
            console.log("Завдання 1");
            console.log("Максимальне число з 12 і 7 =", findMax(12, 7));
            break;

        case 2:
            console.log("Завдання 2");
            console.log("15 - 6 =", subtract(15, 6));
            break;

        case 3:
            console.log("Завдання 3");
            console.log("Квадратний корінь з 81 =", sqrt(81));
            break;

        case 4:
            console.log("Завдання 4");
            console.log("n = 5, a = 2, r = 2");
            console.log("Сума геометричної прогресії =",
                geometricProgression(5, 2, 2));
            break;

        case 5:
            console.log("Завдання 5");

            const divideByTwo = createDivider(2);

            console.log("20 / 2 =", divideByTwo(20));
            console.log("8 / 2 =", divideByTwo(8));
            break;

        case 6:
            console.log("Завдання 6*");

            const numbers = new Set([1, 2, 3, 4, 5]);

            console.log("Квадрати елементів множини:");

            processSet(numbers, number => {
                console.log(number + "² =", number * number);
            });
            break;

        default:
            console.log("Введіть номер завдання від 1 до 6");
    }
}