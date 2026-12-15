import { OrderType } from './../types/OrderType.js';
export declare class Orders implements OrderType {
    orderId: number;
    userId: number;
    productId: number;
    quantity: number;
    totalAmount: number;
    orderDate: string;
    status: string;
    constructor(orderId: number, userId: number, productId: number, quantity: number, totalAmount: number, orderDate: string, status: string);
}
//# sourceMappingURL=Orders.d.ts.map