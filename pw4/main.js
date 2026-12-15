"use strict";

// 1. Спільний конструктор для викладача та студента.
function Person(name) {
    this.name = name;
    this.courses = [];
}

// Спільні методи зберігаються у прототипі Person.
Person.prototype.getName = function() {
    return this.name;
};

Person.prototype.addCourse = function(course) {
    if (!this.courses.includes(course)) {
        this.courses.push(course);
    }
};

Person.prototype.viewCourses = function() {
    return this.courses.map(course => course.title);
};

// 2. Конструктор курсу.
function Course(title) {
    this.title = title;
    this.students = [];
}

Course.prototype.addStudent = function(student) {
    if (!this.students.includes(student)) {
        this.students.push(student);
    }
    // Реєстрація курсу у списку студента.
    student.addCourse(this);
};

Course.prototype.viewStudents = function() {
    return this.students.map(student => student.getName());
};

// 3. Конструктор викладача.
function Teacher(name) {
    Person.call(this, name);
}

// Наслідування методів Person через Object.create().
Teacher.prototype = Object.create(Person.prototype);
Teacher.prototype.constructor = Teacher;

// 4. Конструктор студента.
function Student(name) {
    Person.call(this, name);
}

Student.prototype = Object.create(Person.prototype);
Student.prototype.constructor = Student;

// 5. Тестові об'єкти.
const course1 = new Course("JavaScript");
const course2 = new Course("HTML та CSS");

const teacher = new Teacher("Ігор");
const student1 = new Student("Андрій");
const student2 = new Student("Марія");

const courses = [course1, course2];
const students = [student1, student2];

// Демонстрація методів.
teacher.addCourse(course1);
teacher.addCourse(course2);

course1.addStudent(student1);
course1.addStudent(student2);
course2.addStudent(student1);

// Виведення у консоль.
function printResults() {
    console.log("Викладач:", teacher.getName());
    console.log("Курси викладача:", teacher.viewCourses());

    courses.forEach(course => {
        console.log("Курс:", course.title, "| Студенти:", course.viewStudents());
    });

    students.forEach(student => {
        console.log("Студент:", student.getName(), "| Курси:", student.viewCourses());
    });

    console.log("Teacher успадковує Person:", teacher instanceof Person);
    console.log("Student успадковує Person:", student1 instanceof Person);
    console.log("Спільний метод viewCourses:", teacher.viewCourses === student1.viewCourses);
}

// Відображення результатів на HTML-сторінці.
function showResults() {
    const courseList = document.getElementById("courses");
    const studentList = document.getElementById("students");

    courseList.textContent = "";
    studentList.textContent = "";

    courses.forEach(course => {
        const item = document.createElement("li");
        item.textContent = course.title + ": " + (course.viewStudents().join(", ") || "Немає студентів");
        courseList.appendChild(item);
    });

    document.getElementById("teacher").textContent =
        teacher.getName() + " — " + teacher.viewCourses().join(", ");

    students.forEach(student => {
        const item = document.createElement("li");
        item.textContent = student.getName() + ": " + student.viewCourses().join(", ");
        studentList.appendChild(item);
    });

    const hasInheritance = teacher instanceof Person && student1 instanceof Person
        && teacher.viewCourses === student1.viewCourses;

    document.getElementById("prototype-check").textContent = hasInheritance
        ? "Teacher і Student успадковують спільні методи Person.prototype."
        : "Помилка прототипного наслідування.";
}

// Запуск демонстрації та додавання нових студентів через форму.
if (typeof document !== "undefined") {
    const form = document.getElementById("enroll-form");
    const select = document.getElementById("course-select");

    courses.forEach((course, index) => {
        const option = document.createElement("option");
        option.value = index;
        option.textContent = course.title;
        select.appendChild(option);
    });

    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = form.elements.name.value.trim();
        const course = courses[Number(form.elements.course.value)];
        const message = document.getElementById("message");

        if (!name || !course) {
            message.textContent = "Введіть ім'я та виберіть курс.";
            return;
        }

        // Використовуємо наявний об'єкт студента, якщо ім'я вже є.
        let student = students.find(item => item.name.toLowerCase() === name.toLowerCase());

        if (!student) {
            student = new Student(name);
            students.push(student);
        }

        if (course.students.includes(student)) {
            message.textContent = student.name + " вже навчається на цьому курсі.";
            return;
        }

        course.addStudent(student);
        showResults();
        printResults();

        message.textContent = student.name + " додано до курсу " + course.title + ".";
        form.elements.name.value = "";
    });

    showResults();
    printResults();
}
