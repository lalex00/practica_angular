export class Card {
    id: number;
    img_src: string;
    isFlipped: boolean;
    isMatched: boolean;

    constructor(id: number, img_src: string) {
        this.id = id;
        this.img_src = img_src;
        this.isFlipped = false;
        this.isMatched = false;
    }
}
