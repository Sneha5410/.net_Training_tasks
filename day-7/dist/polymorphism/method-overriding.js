"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Animal {
    constructor(name) {
        this.name = name;
    }
    makeSound() {
        console.log(`${this.name} makes a sound.`);
    }
}
class Dog extends Animal {
    makeSound() {
        console.log(`${this.name} barks: Woof! Woof!`);
    }
}
class Cat extends Animal {
    makeSound() {
        console.log(`${this.name} meows: Meow!`);
    }
}
// Parent-class references can refer to child-class objects.
const animals = [
    new Dog("Buddy"),
    new Cat("Kitty"),
    new Animal("Unknown animal")
];
console.log("METHOD OVERRIDING - RUNTIME POLYMORPHISM");
for (const animal of animals) {
    animal.makeSound();
}
