"use strict";

// Завдання 1. Іменована функція
function calculateSum(n) {
    let sum = 0;
    for (let i = 1; i <= n; i++) {
        sum += i;
    }
    return sum;
}

// Завдання 2. Функціональний вираз
const multiply = function(a, b) {
    return a * b;
};

// Завдання 3. Стрілкова функція
const power = (a, b) => a ** b;

// Завдання 4. Рекурсивна функція
function harmonicSeries(n) {
    if (n === 0) {
        return 0;
    }
    return 1 / n + harmonicSeries(n - 1);
}

// Завдання 5. Замикання
function createMultiplier(multiplier) {
    return function(number) {
        return number * multiplier;
    };
}

// Завдання 6*. Колбек
function processSet(set, callback) {
    set.forEach(element => {
        callback(element);
    });
}

// Отримання числа з форми
function getNumber(form, name) {
    const value = form.elements[name].value.trim();
    const number = Number(value);
    if (value === "" || !Number.isFinite(number)) {
        throw new Error("Введіть правильне число.");
    }
    return number;
}

// Виведення результату на сторінку та в консоль
function connectTask(id, calculate) {
    const form = document.getElementById(id);
    function run() {
        const output = form.querySelector("output");
        try {
            const result = calculate(form);
            if (typeof result === "number" && !Number.isFinite(result)) {
                throw new Error("Неможливо обчислити результат.");
            }
            output.textContent = result;
            console.log(id + ":", result);
        } catch (error) {
            output.textContent = error.message;
            console.warn(error.message);
        }
    }
    form.addEventListener("submit", function(event) {
        event.preventDefault();
        run();
    });
    run();
}

if (typeof document !== "undefined") {
    connectTask("task1", form => calculateSum(getNumber(form, "n")));

    connectTask("task2", form => multiply(getNumber(form, "a"), getNumber(form, "b")));

    connectTask("task3", form => power(getNumber(form, "a"), getNumber(form, "b")));

    connectTask("task4", form => harmonicSeries(getNumber(form, "n")));

    connectTask("task5", form => {
        const multiplier = createMultiplier(getNumber(form, "multiplier"));
        return multiplier(getNumber(form, "number"));
    });

    connectTask("task6", form => {
        const text = form.elements.values.value.trim();
        const parts = text.split(",").map(part => part.trim());
        if (parts.some(part => part === "" || !Number.isFinite(Number(part)))) {
            throw new Error("Введіть числа через кому.");
        }

        const numbers = new Set(parts.map(Number));
        const squares = [];

        // Приклад використання функції processSet
        processSet(numbers, number => {
            squares.push(number * number);
        });

        return squares.join(", ");
    });
}
