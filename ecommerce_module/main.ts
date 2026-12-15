
import { Subject } from "./src/decorator/Subject.js";
import { College } from "./src/decorator/College.js";
import { Employee } from "./src/decorator/AuthUser.js";


import { Orders } from "./src/model/Orders.js";
import { Product } from "./src/model/Product.js";
import { callUsers } from "./src/model/Users.js";


// ---------------- USERS MODULE ----------------

console.log("========== USER DETAILS ==========");

let user = callUsers({
    name: "sai",
    phoneNo: 9874561230,
    age: 25,
    email: "sai@gmail.com",
    address: "hyderabad"
});

console.log(user);


// ---------------- PRODUCTS MODULE ----------------

console.log("========== PRODUCT DETAILS ==========");

class Display extends Product {

    static callProductProperties() {

        let p1 = new Product({
            name: "laptop",
            brand: "Hp",
            price: 5200
        });

        console.log(p1.getProducts());

        p1.productDetails.name = "Mobile";
        p1.productDetails.brand = "One Plus";

        console.log("Updated Product Name:");
        console.log(p1.getProducts());
    }
}

Display.callProductProperties();


// ---------------- ORDERS MODULE ----------------

console.log("========== ORDER DETAILS ==========");

let order1 = new Orders(
    101,
    1,
    101,
    2,
    10400,
    "11-12-2026",
    "Confirmed"
);

console.log(order1);


// ---------------- SUBJECT DECORATOR ----------------

console.log("========== SUBJECT DECORATOR ==========");

let subject1 = new Subject("TypeScript");

console.log("Subject Name:", subject1.name);


// ---------------- COLLEGE DECORATOR ----------------

console.log("========== COLLEGE DECORATOR ==========");

let college1 = new College("SRGEC");

console.log("College Name:", college1.name);


// ---------------- EMPLOYEE METHOD DECORATOR ----------------

console.log("========== EMPLOYEE LOGIN ==========");

let employee1 = new Employee();

employee1.login("admin@gmail.com", "admin!123");

