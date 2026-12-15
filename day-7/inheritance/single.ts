// SINGLE INHERITANCE: one child class inherits from one parent class.
export {};
class Person {
    constructor(
        public name: string,
        public age: number
    ) {}

    introduce(): void {
        console.log(`My name is ${this.name} and I am ${this.age} years old.`);
    }
}

class Student extends Person {
    constructor(name: string, age: number, public rollNumber: number) {
        super(name, age);
    }

    displayStudent(): void {
        this.introduce();
        console.log(`Roll number: ${this.rollNumber}`);
    }
}

const student = new Student("Sneha", 21, 101);
console.log("SINGLE INHERITANCE");
student.displayStudent();
