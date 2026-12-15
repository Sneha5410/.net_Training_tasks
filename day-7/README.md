# TypeScript OOP – Inheritance and Polymorphism

This project demonstrates the five requested inheritance patterns and runtime polymorphism using TypeScript classes and interfaces.

## Project structure

```text
TypeScript-OOP/
├── inheritance/
│   ├── single.ts
│   ├── multilevel.ts
│   ├── hierarchical.ts
│   ├── multiple.ts
│   └── hybrid.ts
├── polymorphism/
│   └── method-overriding.ts
├── package.json
├── tsconfig.json
└── README.md
```

## Requirements

- Node.js installed
- npm (included with Node.js)
- TypeScript compiler (installed in the project below)

## Setup

Open a terminal in the `TypeScript-OOP` folder and run:

```bash
npm install
```

## Compile all TypeScript files

```bash
npm run build
```

Compiled JavaScript files are created in the `dist` folder.

## Run each example

Run these commands one at a time:

```bash
npm run single
npm run multilevel
npm run hierarchical
npm run multiple
npm run hybrid
npm run polymorphism
```

## Concepts demonstrated

| Concept | File |
|---|---|
| Single inheritance | `inheritance/single.ts` |
| Multilevel inheritance | `inheritance/multilevel.ts` |
| Hierarchical inheritance | `inheritance/hierarchical.ts` |
| Multiple inheritance using interfaces | `inheritance/multiple.ts` |
| Hybrid inheritance | `inheritance/hybrid.ts` |
| Method overriding / runtime polymorphism | `polymorphism/method-overriding.ts` |

## Important TypeScript notes

1. `extends` is used when a class inherits from another class.
2. `implements` is used when a class agrees to provide the methods and properties required by an interface.
3. `super()` calls the parent-class constructor and must be called before using `this` in a derived constructor.
4. TypeScript does not allow a class to extend multiple classes. Multiple inheritance of behavior/contracts can be demonstrated with multiple interfaces.
5. In method overriding, a child class supplies its own implementation of an inherited method. Calling the method through a parent-class reference demonstrates runtime polymorphism.

## Note about the reference diagrams

The examples use clear illustrative class names because the exact labels in the linked reference image were not legible in the conversation. If your instructor requires the exact class names, attributes, and method names from that image, replace the illustrative names with the diagram labels after checking a readable copy of the diagram.
