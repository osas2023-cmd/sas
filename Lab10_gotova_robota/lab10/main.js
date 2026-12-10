// Лабораторна робота №10. Обидва варіанти з методичних вказівок.
"use strict";

const output = document.getElementById("output");

// Результат одночасно виводимо на сторінку та в консоль.
function show(text) {
  output.textContent = text;
  console.log(text);
}

// Введення числа з перевіркою. Cancel завершує поточне завдання.
function askNumber(message, initial, { integer = false, min = -Infinity, max = Infinity } = {}) {
  while (true) {
    const answer = prompt(message, String(initial));
    if (answer === null) return null;
    const value = Number(answer.trim());
    if (answer.trim() !== "" && Number.isFinite(value) &&
        (!integer || Number.isInteger(value)) && value >= min && value <= max) {
      return value;
    }
    alert("Некоректне число. Спробуй ще раз.");
  }
}

function format(value) {
  return Number(value.toPrecision(12)).toString();
}

// Варіант 1. Завдання 1: цифровий ромб (вкладені цикли for).
function diamond() {
  const n = askNumber("Введи n (ціле число від 1 до 9):", 3, { integer: true, min: 1, max: 9 });
  if (n === null) return;
  let result = "";
  for (let row = 1; row <= 2 * n - 1; row++) {
    const level = row <= n ? row : 2 * n - row;
    let line = "";
    for (let s = 0; s < n - level; s++) line += " ";
    for (let i = 1; i <= level; i++) line += i;
    for (let i = level - 1; i >= 1; i--) line += i;
    result += line + "\n";
  }
  show(result.trimEnd());
}

// Варіант 1. Завдання 2: гармонічний ряд (while).
function harmonic() {
  const n = askNumber("Введи кількість членів ряду n (1–1000):", 3, { integer: true, min: 1, max: 1000 });
  if (n === null) return;
  let i = 1, sum = 0;
  const terms = [];
  while (i <= n) {
    terms.push(i === 1 ? "1" : "1/" + i);
    sum += 1 / i;
    i++;
  }
  const result = "S = " + terms.join(" + ") + "\nСума: " + format(sum);
  show(result);
  alert("Сума ряду: " + format(sum));
}

// Варіант 1. Завдання 3: гра (do-while).
function guess() {
  const secret = Math.floor(Math.random() * 20) + 1;
  let answer, attempts = 0;
  do {
    answer = askNumber("Вгадай число від 1 до 20:", 10, { integer: true, min: 1, max: 20 });
    if (answer === null) {
      show("Гру завершено. Загадане число: " + secret);
      return;
    }
    attempts++;
    if (answer < secret) alert("Загадане число більше!");
    else if (answer > secret) alert("Загадане число менше!");
  } while (answer !== secret);
  const result = "Правильно! Число: " + secret + ". Спроб: " + attempts;
  show(result);
  alert(result);
}

// Варіант 2. Завдання 1: шахова матриця (вкладені цикли for).
function matrix() {
  const n = askNumber("Введи розмір матриці n (1–50):", 5, { integer: true, min: 1, max: 50 });
  if (n === null) return;
  const rows = [];
  for (let i = 0; i < n; i++) {
    const row = [];
    for (let j = 0; j < n; j++) {
      row.push((i + j) % 2 === 0 ? 1 : 0);
    }
    rows.push(row.join(" "));
  }
  show(rows.join("\n"));
}

// Варіант 2. Завдання 2: геометричний ряд (while).
function geometric() {
  const a = askNumber("Введи перший член a:", 2);
  if (a === null) return;
  const r = askNumber("Введи знаменник прогресії r:", 3);
  if (r === null) return;
  const n = askNumber("Введи кількість членів n (1–1000):", 4, { integer: true, min: 1, max: 1000 });
  if (n === null) return;
  let i = 0, term = a, sum = 0;
  const terms = [];
  while (i < n) {
    sum += term;
    if (!Number.isFinite(term) || !Number.isFinite(sum)) {
      show("Результат перевищує допустимий діапазон чисел JavaScript.");
      return;
    }
    terms.push(format(term));
    i++;
    if (i < n) term *= r;
  }
  show("S = " + terms.join(" + ") + "\nСума: " + format(sum));
  alert("Сума ряду: " + format(sum));
}

// Варіант 2. Завдання 3: калькулятор (while(true), switch).
function calculator() {
  const history = [];
  while (true) {
    const input = prompt("Введи операцію (+, -, *, /, %) або end для виходу:", "+");
    if (input === null || input.trim().toLowerCase() === "end") break;
    const operation = input.trim();
    if (!["+", "-", "*", "/", "%"].includes(operation)) {
      alert("Невідома операція.");
      continue;
    }
    const a = askNumber("Введи перше число:", 10);
    if (a === null) break;
    const b = askNumber("Введи друге число:", 2);
    if (b === null) break;
    let result;
    switch (operation) {
      case "+": result = a + b; break;
      case "-": result = a - b; break;
      case "*": result = a * b; break;
      case "/":
      case "%":
        if (b === 0) {
          alert("Ділення на нуль неможливе.");
          continue;
        }
        result = operation === "/" ? a / b : a % b;
        break;
      default: continue;
    }
    if (!Number.isFinite(result)) {
      alert("Результат поза допустимим діапазоном.");
      continue;
    }
    const line = a + " " + operation + " " + b + " = " + format(result);
    history.push(line);
    show(history.join("\n"));
    alert(line);
  }
  show(history.length ? history.join("\n") + "\nКалькулятор завершено." : "Калькулятор завершено.");
}

// Робота кнопок на HTML-сторінці.
const tasks = { diamond, harmonic, guess, matrix, geometric, calculator };
document.querySelectorAll("[data-task]").forEach(button => {
  button.addEventListener("click", () => tasks[button.dataset.task]());
});
document.querySelectorAll("[data-variant]").forEach(button => {
  button.addEventListener("click", () => {
    const variant = button.dataset.variant;
    document.getElementById("variant1").hidden = variant !== "1";
    document.getElementById("variant2").hidden = variant !== "2";
    document.querySelectorAll("[data-variant]").forEach(b => {
      const active = b === button;
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    output.textContent = "Вибери завдання для запуску.";
  });
});
document.getElementById("clear").addEventListener("click", () => {
  output.textContent = "Вибери завдання для запуску.";
});
