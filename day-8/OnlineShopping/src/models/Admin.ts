import { User } from "./User";
import { Product } from "./Product";
import { ProductOperations } from "../interfaces/ProductOperations";

export class Admin extends User implements ProductOperations {
    private productCatalog: Map<number, Product> = new Map();

    constructor(userId: number, name: string, email: string) {
        super(userId, name, email);
    }

    public override displayRole(): void {
        console.log(`Role: Admin | Name: ${this.name} | Status: ${this.accountStatus}`);
    }

    public addProduct(product: Product): void {
        if (this.productCatalog.has(product.getProductId())) {
            console.log(`Product ID ${product.getProductId()} already exists.`);
            return;
        }
        this.productCatalog.set(product.getProductId(), product);
        console.log(`Admin added: ${product.getProductName()}`);
    }

    public updateProduct(productId: number, productName: string, price: number): void {
        const product = this.productCatalog.get(productId);
        if (!product) {
            console.log(`Product ID ${productId} was not found.`);
            return;
        }
        product.setProductName(productName);
        product.setPrice(price);
        console.log(`Admin updated product ID ${productId}.`);
    }

    public deleteProduct(productId: number): void {
        if (this.productCatalog.delete(productId)) {
            console.log(`Admin deleted product ID ${productId}.`);
        } else {
            console.log(`Product ID ${productId} was not found.`);
        }
    }

    public getProducts(): Product[] {
        return Array.from(this.productCatalog.values());
    }

    public showAdminPermission(): void {
        console.log("Admin can manage the product catalog.");
    }
}
