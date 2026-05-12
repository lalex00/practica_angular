import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormsModule } from '@angular/forms';
import { form } from '@angular/forms/signals';
import { Registration } from '../../models/registration';
import { RegistrationService } from '../../services/registration-service';
import { Category } from '../../models/category';
import { CategoryService } from '../../services/category-service';
import { Course } from '../../models/course';
import { CourseService } from '../../services/course-service';

@Component({
  selector: 'app-parte2',
  imports: [CommonModule, FormsModule],
  templateUrl: './parte2.html',
  styleUrl: './parte2.css',
})
export class Parte2 {
  registration: Registration;
  courseSelected: Course;
  categorySelected: Category;
  registrations: Array<Registration>;
  categories: Array<Category>;
  courses: Array<Course>;

  constructor(private registrationService: RegistrationService,
    private categoryService: CategoryService,
    private courseService: CourseService
  ) {
    this.registration = new Registration();
    this.courseSelected = new Course();
    this.categorySelected = new Category();
    this.registrations = registrationService.getRegistrations();
    this.categories = categoryService.getCategories();
    this.courses = courseService.getCourses();
  }

  addRegistration(): void {
    this.registration.category = this.categorySelected;
    this.registration.course = this.courseSelected;
    this.registrationService.addRegistration(this.registration);
    this.registration = new Registration();
  }
  calculateDiscountedPrice(): number {
    return this.registrationService.calculateDiscountedPrice(this.categorySelected, this.courseSelected.price);
  }
  countRegistrationsByCategory(category_id: number): number {
    return this.registrations.filter(registration => registration.category._id === category_id).length;
  }
}
