// Лабораторна робота №9
// Ініціалізації змінних. Робота з JavaScript в консолі браузера

"use strict";

console.log("ЛАБОРАТОРНА РОБОТА №9");

// Завдання 1. Hoisting та ініціалізація змінних
console.group("Завдання 1. Hoisting");

console.log(a); // undefined: оголошення var піднімається, але значення ще не присвоєне
var a = 10;
console.log(a); // 10

try {
    console.log(b); // ReferenceError: let не можна використовувати до ініціалізації
} catch (error) {
    console.log(error.name + ": змінна b ще не ініціалізована");
}
let b = 20;
console.log(b); // 20

const c = 30;
console.log(c); // 30

console.groupEnd();


// Завдання 2. Область видимості змінних
console.group("Завдання 2. Scope");

function testScope() {
    if (true) {
        var x = 5;   // var має функціональну область видимості
        let y = 10;  // let має блокову область видимості
        const z = 15; // const має блокову область видимості
    }

    console.log(x); // 5: змінна доступна в межах функції

    try {
        console.log(y); // ReferenceError: змінна доступна лише всередині if
    } catch (error) {
        console.log(error.name + ": y недоступна за межами блоку if");
    }

    try {
        console.log(z); // ReferenceError: змінна доступна лише всередині if
    } catch (error) {
        console.log(error.name + ": z недоступна за межами блоку if");
    }
}

testScope();
console.groupEnd();


// Завдання 3. Приведення типів
console.group("Завдання 3. Приведення типів");

console.log(5 + "5");       // "55": число перетворюється на рядок
console.log("5" - 2);       // 3: рядок перетворюється на число
console.log(true + false);  // 1: true = 1, false = 0
console.log(null + 1);      // 1: null перетворюється на 0
console.log(undefined + 1); // NaN: undefined не перетворюється на коректне число
console.log(0 == false);    // true: нестроге порівняння приводить типи
console.log(0 === false);   // false: строге порівняння враховує типи

console.groupEnd();


// Завдання 4. Об'єкти, const та Object.freeze()
console.group("Завдання 4. Об'єкти та Object.freeze");

const person = {
    name: "John",
    age: 30
};

person.age = 31; // Властивості об'єкта, оголошеного через const, можна змінювати
person.city = "New York";
console.log("Після зміни властивостей:", person);

// Повторне присвоєння іншого об'єкта змінній const заборонене
try {
    person = { name: "Alice", age: 25 };
} catch (error) {
    console.log(error.name + ": не можна повторно присвоїти значення змінній const");
}

// Object.freeze() забороняє змінювати властивості об'єкта
Object.freeze(person);

try {
    person.age = 40;
} catch (error) {
    console.log(error.name + ": не можна змінити заморожений об'єкт");
}

try {
    person.city = "Lviv";
} catch (error) {
    console.log(error.name + ": не можна додати властивість до замороженого об'єкта");
}

console.log("Після Object.freeze():", person);
console.groupEnd();


// Завдання 5. Функція визначення типу значення
console.group("Завдання 5. Функція checkType");

function checkType(value) {
    return typeof value;
}

console.log(checkType(10));       // "number"
console.log(checkType("Hello"));  // "string"
console.log(checkType(null));     // "object" — особливість JavaScript

console.groupEnd();
