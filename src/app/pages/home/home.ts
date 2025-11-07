import { Component } from '@angular/core';
import { ProductService } from '../../shared/services/product.service';
import { ProductCardComponent } from '../../components/product-card/product-card';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Product } from '../../shared/models/product.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [ProductCardComponent, FormsModule, CommonModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent {
  products: Product[] = [];
  newProduct: Product = { id: 0, title: '', price: 0, isNew: false };

  constructor(private productService: ProductService) {
    this.products = this.productService.getProducts();
  }

  addProduct() {
    if (!this.newProduct.title || !this.newProduct.price) {
      alert('Please fill all fields');
      return;
    }

    this.productService.addProduct(this.newProduct);
    this.products = this.productService.getProducts();

    this.newProduct = { id: 0, title: '', price: 0, isNew: false };
  }
}
