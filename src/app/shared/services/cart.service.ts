import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class CartService {
  private cart: { product: Product; quantity: number }[] = [];

  getCart() {
    return this.cart;
  }

  addToCart(product: Product) {
    const item = this.cart.find((p) => p.product.id === product.id);
    if (item) {
      item.quantity++;
    } else {
      this.cart.push({ product, quantity: 1 });
    }
  }

  updateQuantity(productId: number, newQty: number) {
    const item = this.cart.find((p) => p.product.id === productId);
    if (!item) return;

    if (newQty <= 0) {
      this.remove(productId);
      return;
    }

    item.quantity = newQty;
  }

  remove(productId: number) {
    this.cart = this.cart.filter((p) => p.product.id !== productId);
  }

  getSubtotal(): number {
    return this.cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  }

  getDiscount(): number {
    return this.getSubtotal() * 0.2;
  }

  getDeliveryFee(): number {
    console.log(this.cart.length)
    return this.cart.length > 0 ? 15 : 0;
  }

  getTotal(): number {
    return this.getSubtotal() - this.getDiscount() + this.getDeliveryFee();
  }
}
