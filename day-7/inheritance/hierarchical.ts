// HIERARCHICAL INHERITANCE: multiple child classes inherit from one parent.
//                 Shape
//                /     \
//             Circle  Rectangle
export {};
class Shape {
    constructor(public color: string) {}

    showColor(): void {
        console.log(`Color: ${this.color}`);
    }
}

class Circle extends Shape {
    constructor(color: string, public radius: number) {
        super(color);
    }

    calculateArea(): void {
        const area = Math.PI * this.radius * this.radius;
        console.log(`Circle area: ${area.toFixed(2)}`);
    }
}

class Rectangle extends Shape {
    constructor(color: string, public length: number, public width: number) {
        super(color);
    }

    calculateArea(): void {
        console.log(`Rectangle area: ${this.length * this.width}`);
    }
}

const circle = new Circle("Blue", 5);
const rectangle = new Rectangle("Green", 10, 4);

console.log("HIERARCHICAL INHERITANCE");
circle.showColor();
circle.calculateArea();

rectangle.showColor();
rectangle.calculateArea();
