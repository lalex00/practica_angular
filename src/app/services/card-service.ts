import { Injectable } from '@angular/core';
import { Card } from '../models/card';

@Injectable({
  providedIn: 'root',
})
export class CardService {
  cards:Array<Card>;
  constructor() {
    this.cards = Array<Card>();
    this.cards.push(new Card(1,"images/ichi.jpg"));
    this.cards.push(new Card(2, "images/dos.jpg"));
    this.cards.push(new Card(3, "images/tres.jpg"));
    this.cards.push(new Card(4, "images/cuatro.jpg"));
    this.cards.push(new Card(5, "images/cinco.jpg"));
    this.cards.push(new Card(6, "images/seis.jpg")); 
    this.cards.push(new Card(7, "images/ichi.jpg"));
    this.cards.push(new Card(8, "images/dos.jpg"));
    this.cards.push(new Card(9, "images/tres.jpg"));
    this.cards.push(new Card(10, "images/cuatro.jpg"));
    this.cards.push(new Card(11, "images/cinco.jpg"));
    this.cards.push(new Card(12, "images/seis.jpg"));
  }
  getCards(): Array<Card> {
    console.log('Obteniendo lista de cartas...');
    return this.cards;
  }
  flipCard(cardId: number): void {
    // Aquí puedes implementar la lógica para voltear una carta, como enviar una solicitud al servidor para voltear la carta con el ID proporcionado.
    console.log(`Volteando carta con ID: ${cardId}`);
    const card = this.cards.find(c => c.id === cardId);
    if (card) {
      card.isFlipped = !card.isFlipped; // Cambia el estado de la carta
    }
  }
}
