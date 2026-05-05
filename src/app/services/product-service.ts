import { Injectable } from '@angular/core';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  products: Array<Product>;
  shoppingCart: Map<Product, number>;
  constructor() {
    this.products = Array<Product>();
    this.shoppingCart = new Map<Product, number>();
    this.products.push(new Product(1, "Product 1", "Description of product 1", "images/airphone.jpg", 10.99));
    this.products.push(new Product(2, "Product 2", "Description of product 2", "images/airphone.jpg", 19.99));
    this.products.push(new Product(3, "Product 3", "Description of product 3", "images/airphone.jpg", 5.99));
    this.products.push(new Product(4, "Product 4", "Description of product 4", "images/airphone.jpg", 29.99));
    this.products.push(new Product(5, "Product 5", "Description of product 5", "images/airphone.jpg", 39.99));
    this.products.push(new Product(6, "Product 6", "Description of product 6", "images/airphone.jpg", 49.99)); 
  }
  getProducts(): Array<Product> {
    console.log('Obteniendo lista de productos...');
    return this.products;
  }
  addToCart(product: Product) {
    if(!this.shoppingCart.has(product)) {
      this.shoppingCart.set(product, 1);
      console.log('Producto agregado al carrito:', product);
    } else {
      this.shoppingCart.set(product, this.shoppingCart.get(product)! + 1);
      console.log('Producto agregado al carrito:', product, 'Cantidad:', this.shoppingCart.get(product));
    }
  }
}
