import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Product } from '../../models/product';
import { ProductService } from '../../services/product-service';
import { Item } from '../../models/item';

@Component({
  selector: 'app-punto2',
  imports: [CommonModule],
  templateUrl: './punto2.html',
  styleUrl: './punto2.css',
})
export class Punto2 {
  products: Array<Product>;
  shoppingCart: Array<Item>;
  constructor(private productService: ProductService) {
    this.products = new Array<Product>();
    this.shoppingCart = new Array<Item>();
    this.products = this.productService.getProducts();
  }
  addToCart(product: Product) {
    const existingItem = this.shoppingCart.find(item => item.product === product);
    if (existingItem) {
      existingItem.quantity++;
    } else {
      this.shoppingCart.push(new Item(product, 1));
    }
    console.log('Producto agregado al carrito:', product);
  }
  calculateTotal(): number {
    return this.shoppingCart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  }
}
