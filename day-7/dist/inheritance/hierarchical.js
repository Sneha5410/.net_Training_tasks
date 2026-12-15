"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Shape {
    constructor(color) {
        this.color = color;
    }
    showColor() {
        console.log(`Color: ${this.color}`);
    }
}
class Circle extends Shape {
    constructor(color, radius) {
        super(color);
        this.radius = radius;
    }
    calculateArea() {
        const area = Math.PI * this.radius * this.radius;
        console.log(`Circle area: ${area.toFixed(2)}`);
    }
}
class Rectangle extends Shape {
    constructor(color, length, width) {
        super(color);
        this.length = length;
        this.width = width;
    }
    calculateArea() {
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
