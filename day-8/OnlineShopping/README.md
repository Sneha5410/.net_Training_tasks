# Online Shopping Management System (TypeScript)

A console-based application demonstrating TypeScript OOP concepts without external runtime libraries.

## Concepts demonstrated

- **Abstraction:** abstract `User` class and abstract `displayRole()` method.
- **Inheritance:** `Customer` and `Admin` extend `User`.
- **Interface:** `Admin` implements `ProductOperations`.
- **Encapsulation:** `Product` keeps its fields private and exposes validated public getters/setters.
- **Method overloading:** `Customer.placeOrder()` supports one, two, or three arguments.
- **Access modifiers:** public, private and protected members are demonstrated.
- **Generics:** `Storage<T>` stores products, customers and orders.
- **Namespace:** `ShoppingUtils` contains discount, total and order-ID helpers.
- **Modules:** classes, interfaces and namespace are exported and imported across files.

## Project structure

```text
OnlineShopping/
├── src/
│   ├── models/
│   │   ├── User.ts
│   │   ├── Customer.ts
│   │   ├── Admin.ts
│   │   ├── Product.ts
│   │   └── Order.ts
│   ├── interfaces/
│   │   └── ProductOperations.ts
│   ├── generics/
│   │   └── Storage.ts
│   ├── utils/
│   │   └── ShoppingUtils.ts
│   └── main.ts
├── package.json
├── tsconfig.json
└── README.md
```

## Requirements

- Node.js installed
- npm (included with Node.js)

## Install, compile and run

Open a terminal in the `OnlineShopping` folder and run:

```bash
npm install
npm run build
npm start
```

Or run both compile and execution with:

```bash
npm run dev
```

Compiled JavaScript is generated in `dist/`. The source application is written in TypeScript.

## Notes

- `placeOrder()` demonstrates TypeScript overload signatures. TypeScript compiles overloads into one JavaScript implementation at runtime.
- The sample order method uses a demonstration unit price of `$100` so all three overload forms can be exercised independently. A production application would look up the actual product price from a catalog.
- The coupon example applies a 10% discount when a coupon code is supplied; coupon validation is intentionally simplified for this OOP exercise.
- `Admin` maintains an in-memory product catalog for this console demonstration. Data is not persisted after the program exits.
