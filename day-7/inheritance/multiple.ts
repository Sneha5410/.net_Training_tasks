// MULTIPLE INHERITANCE USING INTERFACES
// TypeScript classes cannot extend two classes.
// A class can implement more than one interface.
export {};
interface Flyable {
    fly(): void;
}

interface Swimmable {
    swim(): void;
}

class Duck implements Flyable, Swimmable {
    constructor(public name: string) {}

    fly(): void {
        console.log(`${this.name} can fly.`);
    }

    swim(): void {
        console.log(`${this.name} can swim.`);
    }
}

const duck = new Duck("Donald");
console.log("MULTIPLE INHERITANCE USING INTERFACES");
duck.fly();
duck.swim();
