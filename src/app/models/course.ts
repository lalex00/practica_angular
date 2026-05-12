export class Course {
    _id: number;
    description: string;
    price: number;

    constructor(_id: number=0, description: string='', price: number=0) {
        this._id = _id;
        this.description = description;
        this.price = price;
    }
}
