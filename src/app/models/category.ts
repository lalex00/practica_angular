export class Category {
    _id: number;
    description: string;
    discount: number;

    constructor(_id: number=0, description: string='', discount: number=0) {
        this._id = _id;
        this.description = description;
        this.discount = discount;
    }
}
