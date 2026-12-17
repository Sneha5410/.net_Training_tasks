import { User } from "./User";
import { Product } from "./Product";
import { Order } from "./Order";
import { ShoppingUtils } from "../utils/ShoppingUtils";

export class Customer extends User {
    private orders: Order[] = [];

    constructor(userId: number, name: string, email: string) {
        super(userId, name, email);
    }

    public override displayRole(): void {
        console.log(`Role: Customer | Name: ${this.name} | Status: ${this.accountStatus}`);
    }

    public viewProducts(products: Product[]): void {
        console.log("\\nAvailable products:");
        products.forEach(product => product.displayProduct());
    }

    // Overload signatures
    public placeOrder(productName: string): Order;
    public placeOrder(productName: string, quantity: number): Order;
    public placeOrder(productName: string, quantity: number, couponCode: string): Order;

    // One implementation handles all three overload formats
    public placeOrder(
        productName: string,
        quantity: number = 1,
        couponCode?: string
    ): Order {
        if (quantity <= 0 || !Number.isInteger(quantity)) {
            throw new Error("Quantity must be a positive whole number.");
        }

        const unitPrice = 100; // Demonstration price for this order example
        const subtotal = ShoppingUtils.calculateTotal(unitPrice, quantity);
        const discount = couponCode
            ? ShoppingUtils.calculateDiscount(subtotal, 10)
            : 0;
        const total = subtotal - discount;

        const order: Order = {
            orderId: ShoppingUtils.generateOrderId(),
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

    public getOrders(): Order[] {
        return [...this.orders];
    }

    public showAccountStatus(): void {
        // protected member is accessible in subclass
        console.log(`Customer account status: ${this.accountStatus}`);
    }
}
