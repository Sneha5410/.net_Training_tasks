"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Admin_1 = require("./models/Admin");
const Customer_1 = require("./models/Customer");
const Product_1 = require("./models/Product");
const Storage_1 = require("./generics/Storage");
const ShoppingUtils_1 = require("./utils/ShoppingUtils");
console.log("========== ONLINE SHOPPING MANAGEMENT SYSTEM ==========");
// Create users
const admin = new Admin_1.Admin(1, "Sneha", "sneha.admin@example.com");
const customer = new Customer_1.Customer(101, "Ananya", "ananya@example.com");
console.log("\\n--- USER ROLES AND LOGIN ---");
admin.login();
admin.displayRole();
customer.login();
customer.displayRole();
customer.showAccountStatus();
admin.showAdminPermission();
// Admin product operations
console.log("\\n--- ADMIN PRODUCT MANAGEMENT ---");
const laptop = new Product_1.Product(1, "Laptop", 750);
const headphones = new Product_1.Product(2, "Headphones", 80);
admin.addProduct(laptop);
admin.addProduct(headphones);
admin.updateProduct(2, "Wireless Headphones", 95);
console.log("\\n--- CUSTOMER PRODUCT VIEW ---");
customer.viewProducts(admin.getProducts());
// Demonstrate encapsulation and validation
console.log("\\n--- ENCAPSULATION / PRICE VALIDATION ---");
console.log(`Laptop price through public getter: $${laptop.getPrice()}`);
try {
    laptop.setPrice(-50);
}
catch (error) {
    console.log(`Validation message: ${error.message}`);
}
// Method overloading: all three supported call formats
console.log("\\n--- METHOD OVERLOADING: PLACE ORDER ---");
const order1 = customer.placeOrder("Laptop");
const order2 = customer.placeOrder("Wireless Headphones", 2);
const order3 = customer.placeOrder("Keyboard", 3, "SAVE10");
// Generic storage for different data types
console.log("\\n--- GENERIC STORAGE ---");
const productStorage = new Storage_1.Storage();
admin.getProducts().forEach(product => productStorage.addItem(product));
console.log(`Products stored: ${productStorage.getAllItems().length}`);
productStorage.getItem(0).displayProduct();
const customerStorage = new Storage_1.Storage();
customerStorage.addItem(customer);
console.log(`Customers stored: ${customerStorage.getAllItems().length}`);
customerStorage.getItem(0).displayRole();
const orderStorage = new Storage_1.Storage();
[order1, order2, order3].forEach(order => orderStorage.addItem(order));
console.log(`Orders stored: ${orderStorage.getAllItems().length}`);
console.log("First stored order:", orderStorage.getItem(0));
// Namespace utility methods
console.log("\\n--- SHOPPING UTILITY NAMESPACE ---");
const subtotal = ShoppingUtils_1.ShoppingUtils.calculateTotal(250, 2);
const discount = ShoppingUtils_1.ShoppingUtils.calculateDiscount(subtotal, 15);
console.log(`Subtotal: $${subtotal.toFixed(2)}`);
console.log(`15% discount: $${discount.toFixed(2)}`);
console.log(`Final total: $${(subtotal - discount).toFixed(2)}`);
console.log(`Generated order ID: ${ShoppingUtils_1.ShoppingUtils.generateOrderId()}`);
// Delete a product
console.log("\\n--- DELETE PRODUCT ---");
admin.deleteProduct(1);
console.log("\\nRemaining products:");
admin.getProducts().forEach(product => product.displayProduct());
console.log("\\n========== APPLICATION COMPLETED ==========");
