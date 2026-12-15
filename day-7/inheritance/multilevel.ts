// MULTILEVEL INHERITANCE: inheritance takes place across multiple levels.
// Person -> Employee -> Manager
export {};
class Person {
    constructor(public name: string) {}

    showName(): void {
        console.log(`Name: ${this.name}`);
    }
}

class Employee extends Person {
    constructor(name: string, public employeeId: number) {
        super(name);
    }

    showEmployee(): void {
        this.showName();
        console.log(`Employee ID: ${this.employeeId}`);
    }
}

class Manager extends Employee {
    constructor(name: string, employeeId: number, public department: string) {
        super(name, employeeId);
    }

    showManager(): void {
        this.showEmployee();
        console.log(`Department: ${this.department}`);
    }
}

const manager = new Manager("Ananya", 501, "Development");
console.log("MULTILEVEL INHERITANCE");
manager.showManager();
