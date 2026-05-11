export class Product {
    _id: number;
    name: string;
    description: string;
    imageUrl: string;
    price: number;

    constructor(_id: number = 0, name: string = "", description: string = "", imageUrl: string = "", price: number = 0) {
        this._id = _id;
        this.name = name;
        this.description = description;
        this.imageUrl = imageUrl;
        this.price = price;
    }

}
