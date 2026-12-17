export namespace ShoppingUtils {
    export function calculateDiscount(amount: number, percentage: number): number {
        if (amount < 0 || percentage < 0 || percentage > 100) {
            throw new Error("Invalid amount or discount percentage.");
        }
        return amount * percentage / 100;
    }

    export function calculateTotal(unitPrice: number, quantity: number): number {
        if (unitPrice < 0 || quantity < 0) {
            throw new Error("Price and quantity cannot be negative.");
        }
        return unitPrice * quantity;
    }

    export function generateOrderId(): string {
        return `ORD-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    }
}
