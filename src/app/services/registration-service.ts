import { Injectable } from '@angular/core';
import { Registration } from '../models/registration';
import { Category } from '../models/category';

@Injectable({
  providedIn: 'root',
})
export class RegistrationService {
  registrations: Array<Registration>;
  constructor() {
    this.registrations = [];
  }
  register(registration: Registration):void {

    console.log('Registration successful!');
  }
  calculateDiscountedPrice(category:Category, price:number): number {
    const discount = category.discount;
    const discountedPrice = price * (1 - discount);
    return discountedPrice;
  }
  getRegistrations(): Array<Registration> {
    console.log('Obteniendo lista de registros...');
    return this.registrations;
  }
  addRegistration(registration: Registration): void {
    this.registrations.push(registration);
  }
}
