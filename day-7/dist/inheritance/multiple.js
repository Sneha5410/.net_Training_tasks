"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Duck {
    constructor(name) {
        this.name = name;
    }
    fly() {
        console.log(`${this.name} can fly.`);
    }
    swim() {
        console.log(`${this.name} can swim.`);
    }
}
const duck = new Duck("Donald");
console.log("MULTIPLE INHERITANCE USING INTERFACES");
duck.fly();
duck.swim();
