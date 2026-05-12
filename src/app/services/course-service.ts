import { Injectable } from '@angular/core';
import { Course } from '../models/course';

@Injectable({
  providedIn: 'root',
})
export class CourseService {
  courses: Array<Course>;
  constructor() {
    this.courses = [
      { _id: 1, description: 'Angular Basics', price: 100.00 },
      { _id: 2, description: 'Advanced Angular', price: 150.00 },
      { _id: 3, description: 'Angular and TypeScript', price: 200.00 },
    ];
  }

  getCourses(): Array<Course> {
    return this.courses;
   }
}
