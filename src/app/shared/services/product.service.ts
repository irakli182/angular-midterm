import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private products: Product[] = [
    { id: 1, title: 'Skin Cream', price: 120, isNew: true },
    { id: 2, title: 'Hair Oil', price: 90, isNew: false },
    { id: 3, title: 'Face Serum', price: 150, isNew: true },
  ];

  getProducts() {
    return this.products;
  }

  addProduct(product: Product) {
    product.id = this.products.length + 1;
    this.products.push(product);
  }
}
