import { Category } from "./category";
import { Course } from "./course";

export class Registration {
    _id: number;
    dni: string;
    price: number;
    dateRegistration: Date;
    category: Category;
    email: string;
    course: Course;
    
    constructor(_id: number=0, dni: string='', price: number=0, dateRegistration: Date=new Date(), category: Category=new Category(), email: string='', course: Course=new Course()) {
        this._id = _id;
        this.dni = dni;
        this.price = price;
        this.dateRegistration = dateRegistration;
        this.category = category;
        this.email = email;
        this.course = course;
    }
    
}
