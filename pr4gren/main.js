// Спільний клас для прототипного наслідування
class NamedEntity {
    constructor(name) {
        this.name = name;
    }

    getName() {
        return this.name;
    }
}

// Завдання 1. Створення класу Product
class Product extends NamedEntity {
    constructor(name, price, category) {
        super(name);
        this.price = price;
        this.category = category;
    }
}

// Завдання 2. Створення класу Order
class Order {
    constructor() {
        this.products = [];
        this.total = 0;
    }

    addProduct(product) {
        this.products.push(product);
        this.total += product.price;
    }
}

// Завдання 3. Створення класу Customer
class Customer extends NamedEntity {
    constructor(name) {
        super(name);
        this.orders = [];
    }

    addOrder(order) {
        this.orders.push(order);
    }

    viewOrders() {
        console.log("Покупець:", this.getName());

        this.orders.forEach((order, index) => {
            console.log("Замовлення №" + (index + 1));

            console.table(order.products);

            console.log("Загальна сума:", order.total, "грн");
        });
    }
}

// Створення тестових товарів
const product1 = new Product("Миша", 500, "Периферія");
const product2 = new Product("Клавіатура", 1200, "Периферія");
const product3 = new Product("Навушники", 900, "Аудіо");

// Створення замовлень
const order1 = new Order();

order1.addProduct(product1);
order1.addProduct(product2);

const order2 = new Order();

order2.addProduct(product3);

// Створення покупця
const customer = new Customer("Святослав");

customer.addOrder(order1);
customer.addOrder(order2);

// Меню завдань
console.log("Практична робота №4. Варіант 2");
console.log("Онлайн-магазин");
console.log("task(1) - Список товарів");
console.log("task(2) - Створення замовлення");
console.log("task(3) - Перегляд замовлень покупця");
console.log("task(4) - Прототипне наслідування");

// Вибір завдання
function task(number) {
    switch (number) {

        case 1:
            console.log("Завдання 1. Список товарів");

            console.table([
                product1,
                product2,
                product3
            ]);
            break;

        case 2:
            console.log("Завдання 2. Замовлення");

            console.table(order1.products);

            console.log("Загальна сума:",
                order1.total, "грн");
            break;

        case 3:
            console.log("Завдання 3. Перегляд замовлень");

            customer.viewOrders();
            break;

        case 4:
            console.log("Завдання 4. Прототипне наслідування");

            console.log("Назва товару:", product1.getName());

            console.log("Ім'я покупця:", customer.getName());

            console.log("Спільний метод:",
                product1.getName === customer.getName);
            break;

        default:
            console.log("Виберіть завдання від 1 до 4");
    }
}