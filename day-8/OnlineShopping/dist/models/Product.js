"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Product = void 0;
class Product {
    constructor(productId, productName, price) {
        this.productId = productId;
        this.productName = productName;
        this.price = price;
    }
    getProductId() {
        return this.productId;
    }
    getProductName() {
        return this.productName;
    }
    getPrice() {
        return this.price;
    }
    setProductName(productName) {
        if (productName.trim() === "") {
            throw new Error("Product name cannot be empty.");
        }
        this.productName = productName;
    }
    setPrice(price) {
        if (price < 0) {
            throw new Error("Price cannot be negative.");
        }
        this.price = price;
    }
    displayProduct() {
        console.log(`Product ID: ${this.productId}`);
        console.log(`Product Name: ${this.productName}`);
        console.log(`Price: ₹${this.price}`);
    }
}
exports.Product = Product;
