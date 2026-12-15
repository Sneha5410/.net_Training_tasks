"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Person {
    constructor(name) {
        this.name = name;
    }
    introduce() {
        console.log(`Name: ${this.name}`);
    }
}
class Student extends Person {
    constructor(name, rollNumber) {
        super(name);
        this.rollNumber = rollNumber;
    }
    study() {
        console.log(`${this.name} is studying.`);
    }
}
class Teacher extends Person {
    constructor(name, subject) {
        super(name);
        this.subject = subject;
    }
    teach() {
        console.log(`${this.name} teaches ${this.subject}.`);
    }
}
class ResearchStudent extends Student {
    constructor(name, rollNumber, researchTopic) {
        super(name, rollNumber);
        this.researchTopic = researchTopic;
    }
    conductResearch() {
        console.log(`Research topic: ${this.researchTopic}`);
    }
    displayDetails() {
        this.introduce();
        console.log(`Roll number: ${this.rollNumber}`);
        this.study();
        this.conductResearch();
    }
}
const teacher = new Teacher("Mr. Ravi", "Mathematics");
const researchStudent = new ResearchStudent("Meera", 202, "Artificial Intelligence");
console.log("HYBRID INHERITANCE");
teacher.introduce();
teacher.teach();
researchStudent.displayDetails();
