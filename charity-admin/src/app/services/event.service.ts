import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject } from 'rxjs';
import { Event } from '../models/event.model';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root'
})
export class EventService {
  private eventsSubject = new BehaviorSubject<Event[]>([]);
  public events$ = this.eventsSubject.asObservable();

  constructor(private apiService: ApiService) { }

  loadEvents(): void {
    this.apiService.getEvents().subscribe({
      next: (events) => {
        this.eventsSubject.next(events);
      },
      error: (error) => {
        console.error('Error loading events:', error);
      }
    });
  }

  getEventById(id: number): Observable<any> {
    return this.apiService.getEventById(id);
  }

  createEvent(event: Event): Observable<any> {
    return this.apiService.createEvent(event);
  }

  updateEvent(id: number, event: Event): Observable<any> {
    return this.apiService.updateEvent(id, event);
  }

  deleteEvent(id: number): Observable<any> {
    return this.apiService.deleteEvent(id);
  }
}