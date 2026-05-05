import { Injectable } from '@angular/core';
import { Card } from '../models/card';

@Injectable({
  providedIn: 'root',
})
export class CardService {
  cards:Array<Card>;
  constructor() {
    this.cards = Array<Card>();
    this.cards.push(new Card(1,"images/uno.jpg"));
    this.cards.push(new Card(2, "images/dos.jpg"));
    this.cards.push(new Card(3, "images/tres.jpg"));
    this.cards.push(new Card(4, "images/cuatro.jpg"));
    this.cards.push(new Card(5, "images/cinco.jpg"));
    this.cards.push(new Card(6, "images/seis.jpg")); 
  }
  getCards(): Array<Card> {
    console.log('Obteniendo lista de cartas...');
    return this.cards;
  }
}
