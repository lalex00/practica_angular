import { Component } from '@angular/core';
import { EventService } from '../../services/event';
import { Event } from '../../models/event';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-punto1',
  imports: [CommonModule],
  templateUrl: './punto1.html',
  styleUrl: './punto1.css',
})
export class Punto1 {
  events: Array<Event>;
  constructor(private eventService: EventService) {
    this.events = new Array<Event>();
    this.events = this.eventService.getEvents();
  }
}
