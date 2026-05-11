import { Injectable } from '@angular/core';
import { CardService } from './card-service';

@Injectable({
  providedIn: 'root',
})
export class GameService {
  cards: Array<any>;
  constructor(private cardService: CardService) {
    this.cards = this.cardService.getCards();
  }

}
