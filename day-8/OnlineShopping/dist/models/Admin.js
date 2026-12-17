"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Admin = void 0;
const User_1 = require("./User");
class Admin extends User_1.User {
    constructor(userId, name, email) {
        super(userId, name, email);
        this.productCatalog = new Map();
    }
    displayRole() {
        console.log(`Role: Admin | Name: ${this.name} | Status: ${this.accountStatus}`);
    }
    addProduct(product) {
        if (this.productCatalog.has(product.getProductId())) {
            console.log(`Product ID ${product.getProductId()} already exists.`);
            return;
        }
        this.productCatalog.set(product.getProductId(), product);
        console.log(`Admin added: ${product.getProductName()}`);
    }
    updateProduct(productId, productName, price) {
        const product = this.productCatalog.get(productId);
        if (!product) {
            console.log(`Product ID ${productId} was not found.`);
            return;
        }
        product.setProductName(productName);
        product.setPrice(price);
        console.log(`Admin updated product ID ${productId}.`);
    }
    deleteProduct(productId) {
        if (this.productCatalog.delete(productId)) {
            console.log(`Admin deleted product ID ${productId}.`);
        }
        else {
            console.log(`Product ID ${productId} was not found.`);
        }
    }
    getProducts() {
        return Array.from(this.productCatalog.values());
    }
    showAdminPermission() {
        console.log("Admin can manage the product catalog.");
    }
}
exports.Admin = Admin;
