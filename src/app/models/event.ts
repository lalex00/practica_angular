export class Event {
    _id: number;
    name: string;
    description: string;
    url_img: string;

    constructor(_id: number, name: string, description: string, url_img: string) {
        this._id = _id;
        this.name = name;
        this.description = description;
        this.url_img = url_img;
    }
}
