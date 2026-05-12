import { Injectable } from '@angular/core';
import { Category } from '../models/category';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  categories: Array<Category>;
  constructor() {
    this.categories = [
      { _id: 1, description: 'Estudiante', discount: .35 },
      { _id: 2, description: 'Egresado', discount: .5 },
      { _id: 3, description: 'Particular', discount: 0 },
    ];
  }

  getCategories(): Array<Category> {
    return this.categories;
  }

}
