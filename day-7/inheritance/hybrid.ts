// HYBRID INHERITANCE: combination of more than one inheritance pattern.
// Person is the parent of Student and Teacher (hierarchical).
// ResearchStudent extends Student (multilevel).
// ResearchStudent also implements Researchable (interface).
export {};
class Person {
    constructor(public name: string) {}

    introduce(): void {
        console.log(`Name: ${this.name}`);
    }
}

class Student extends Person {
    constructor(name: string, public rollNumber: number) {
        super(name);
    }

    study(): void {
        console.log(`${this.name} is studying.`);
    }
}

class Teacher extends Person {
    constructor(name: string, public subject: string) {
        super(name);
    }

    teach(): void {
        console.log(`${this.name} teaches ${this.subject}.`);
    }
}

interface Researchable {
    conductResearch(): void;
}

class ResearchStudent extends Student implements Researchable {
    constructor(name: string, rollNumber: number, public researchTopic: string) {
        super(name, rollNumber);
    }

    conductResearch(): void {
        console.log(`Research topic: ${this.researchTopic}`);
    }

    displayDetails(): void {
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
