import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { CardService } from '../../services/card-service';
import { Card } from '../../models/card';

@Component({
  selector: 'app-punto3',
  imports: [CommonModule],
  templateUrl: './punto3.html',
  styleUrl: './punto3.css',
})
export class Punto3 {
  cards: Array<Card>;

  constructor(private cardService: CardService) {
    this.cards = this.cardService.getCards();
  }
  flipCard(cardId: number): void {
    this.cardService.flipCard(cardId);
  }
}
