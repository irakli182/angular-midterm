import { Component, Input } from '@angular/core';
import { Product } from '../../shared/models/product.model';
import { CartService } from '../../shared/services/cart.service';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-product-card',
  standalone: true, 
  imports: [NgIf],
  templateUrl: './product-card.html',
  styleUrls: ['./product-card.css']
})
export class ProductCardComponent {
  @Input() product!: Product;

  constructor(private cart: CartService) {}

  addToCart() {
    this.cart.addToCart(this.product);
  }
}
