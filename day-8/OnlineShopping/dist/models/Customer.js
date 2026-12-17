"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Customer = void 0;
const User_1 = require("./User");
const ShoppingUtils_1 = require("../utils/ShoppingUtils");
class Customer extends User_1.User {
    constructor(userId, name, email) {
        super(userId, name, email);
        this.orders = [];
    }
    displayRole() {
        console.log(`Role: Customer | Name: ${this.name} | Status: ${this.accountStatus}`);
    }
    viewProducts(products) {
        console.log("\\nAvailable products:");
        products.forEach(product => product.displayProduct());
    }
    // One implementation handles all three overload formats
    placeOrder(productName, quantity = 1, couponCode) {
        if (quantity <= 0 || !Number.isInteger(quantity)) {
            throw new Error("Quantity must be a positive whole number.");
        }
        const unitPrice = 100; // Demonstration price for this order example
        const subtotal = ShoppingUtils_1.ShoppingUtils.calculateTotal(unitPrice, quantity);
        const discount = couponCode
            ? ShoppingUtils_1.ShoppingUtils.calculateDiscount(subtotal, 10)
            : 0;
        const total = subtotal - discount;
        const order = {
            orderId: ShoppingUtils_1.ShoppingUtils.generateOrderId(),
            customerId: this.userId,
            productName,
            quantity,
            unitPrice,
            discount,
            total
        };
        this.orders.push(order);
        console.log("\\nOrder placed successfully:");
        console.log(`Order ID: ${order.orderId}`);
        console.log(`Product: ${productName}`);
        console.log(`Quantity: ${quantity}`);
        if (couponCode) {
            console.log(`Coupon: ${couponCode} (10% discount applied)`);
        }
        console.log(`Total: $${total.toFixed(2)}`);
        return order;
    }
    getOrders() {
        return [...this.orders];
    }
    showAccountStatus() {
        // protected member is accessible in subclass
        console.log(`Customer account status: ${this.accountStatus}`);
    }
}
exports.Customer = Customer;
