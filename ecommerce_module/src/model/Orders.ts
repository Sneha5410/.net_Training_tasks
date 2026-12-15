import { OrderType } from './../types/OrderType.js';


export class Orders implements OrderType {
    orderId: number;
    userId: number;
    productId: number;
    quantity: number;
    totalAmount: number;
    orderDate: string;
    status: string;

    constructor(
        orderId: number,
        userId: number,
        productId: number,
        quantity: number,
        totalAmount: number,
        orderDate: string,
        status: string
    ) {
        this.orderId = orderId;
        this.userId = userId;
        this.productId = productId;
        this.quantity = quantity;
        this.totalAmount = totalAmount;
        this.orderDate = orderDate;
        this.status = status;
    }
}
