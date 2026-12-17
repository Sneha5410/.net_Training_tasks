export interface Order {
    orderId: string;
    customerId: number;
    productName: string;
    quantity: number;
    unitPrice: number;
    discount: number;
    total: number;
}
