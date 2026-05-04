import { Injectable } from '@angular/core';
import { Event } from '../models/event';

@Injectable({
  providedIn: 'root',
})
export class EventService {
  /*array de eventos para almacenar los eventos creados*/
  events: Array<Event>;
  constructor() {
    this.events = Array<Event>();
    this.events.push(new Event(1,"Event Title 1", "Description of event 1", "images/yoga.jpg"));
    this.events.push(new Event(2,"Event Title 2", "Description of event 2", "images/yoga.jpg"));
    this.events.push(new Event(3,"Event Title 3", "Description of event 3", "images/yoga.jpg"));
  }

  addEvent(name: string, description: string, url_img: string): void {
    // Aquí puedes implementar la lógica para agregar un evento, como enviar los datos a un servidor o almacenarlos localmente.
    console.log('Evento agregado:', { name, description, url_img });
  }
  deleteEvent(eventId: number): void {
    // Aquí puedes implementar la lógica para eliminar un evento, como enviar una solicitud al servidor para eliminar el evento con el ID proporcionado.
    console.log('Evento eliminado con ID:', eventId);
  }
  getEvents(): Event[] {
    // Aquí puedes implementar la lógica para obtener la lista de eventos, como enviar una solicitud al servidor para recuperar los eventos almacenados.
    console.log('Obteniendo lista de eventos...');
    return this.events;
  }
}
