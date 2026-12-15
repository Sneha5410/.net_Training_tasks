"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Person {
    constructor(name) {
        this.name = name;
    }
    showName() {
        console.log(`Name: ${this.name}`);
    }
}
class Employee extends Person {
    constructor(name, employeeId) {
        super(name);
        this.employeeId = employeeId;
    }
    showEmployee() {
        this.showName();
        console.log(`Employee ID: ${this.employeeId}`);
    }
}
class Manager extends Employee {
    constructor(name, employeeId, department) {
        super(name, employeeId);
        this.department = department;
    }
    showManager() {
        this.showEmployee();
        console.log(`Department: ${this.department}`);
    }
}
const manager = new Manager("Ananya", 501, "Development");
console.log("MULTILEVEL INHERITANCE");
manager.showManager();
