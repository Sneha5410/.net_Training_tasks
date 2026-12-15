"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    introduce() {
        console.log(`My name is ${this.name} and I am ${this.age} years old.`);
    }
}
class Student extends Person {
    constructor(name, age, rollNumber) {
        super(name, age);
        this.rollNumber = rollNumber;
    }
    displayStudent() {
        this.introduce();
        console.log(`Roll number: ${this.rollNumber}`);
    }
}
const student = new Student("Sneha", 21, 101);
console.log("SINGLE INHERITANCE");
student.displayStudent();
