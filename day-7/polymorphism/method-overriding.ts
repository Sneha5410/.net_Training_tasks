// RUNTIME POLYMORPHISM: a child class overrides a parent class method.
// The method that runs is determined by the actual object at runtime.
export {};
class Animal {
    constructor(public name: string) {}

    makeSound(): void {
        console.log(`${this.name} makes a sound.`);
    }
}

class Dog extends Animal {
    override makeSound(): void {
        console.log(`${this.name} barks: Woof! Woof!`);
    }
}

class Cat extends Animal {
    override makeSound(): void {
        console.log(`${this.name} meows: Meow!`);
    }
}

// Parent-class references can refer to child-class objects.
const animals: Animal[] = [
    new Dog("Buddy"),
    new Cat("Kitty"),
    new Animal("Unknown animal")
];

console.log("METHOD OVERRIDING - RUNTIME POLYMORPHISM");

for (const animal of animals) {
    animal.makeSound();
}
