"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShoppingUtils = void 0;
var ShoppingUtils;
(function (ShoppingUtils) {
    function calculateDiscount(amount, percentage) {
        if (amount < 0 || percentage < 0 || percentage > 100) {
            throw new Error("Invalid amount or discount percentage.");
        }
        return amount * percentage / 100;
    }
    ShoppingUtils.calculateDiscount = calculateDiscount;
    function calculateTotal(unitPrice, quantity) {
        if (unitPrice < 0 || quantity < 0) {
            throw new Error("Price and quantity cannot be negative.");
        }
        return unitPrice * quantity;
    }
    ShoppingUtils.calculateTotal = calculateTotal;
    function generateOrderId() {
        return `ORD-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    }
    ShoppingUtils.generateOrderId = generateOrderId;
})(ShoppingUtils || (exports.ShoppingUtils = ShoppingUtils = {}));
