import { PRODUCTS } from "../mock/product.mock";
import type { Product } from "../models/product.model";

export class ProductInstance {
  productExist: Product[] = PRODUCTS;

  products() {
    return this.productExist;
  }

  product(id: string): Product | undefined {
    return this.productExist.find((prod) => prod.id === id);
  }

  upsert(product: Product) {
    const idx = this.productExist.findIndex((prod) => prod.id === product.id);
    if (idx > -1) {
      this.productExist = this.productExist.map((prod) =>
        prod.id === product.id ? { ...prod, ...product } : prod
      );
    } else {
      this.productExist.push(product);
    }
  }

  delete(id: string) {
    const idx = this.productExist.findIndex((prod) => prod.id === id);
    this.productExist.slice(0, idx);
  }
}

export const ProductStore = new ProductInstance();
// Konsep Singleton
