import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Event } from '../../models/event.model';
import { EventService } from '../../services/event.service';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-event-list',
  templateUrl: './event-list.html',
  styleUrls: ['./event-list.scss'],
  standalone: true,
  imports: [CommonModule,RouterLink]
})
export class EventList implements OnInit {
  events: Event[] = [];

  constructor(
    private eventService: EventService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadEvents();
  }

  loadEvents(): void {
    this.eventService.events$.subscribe(events => {
      this.events = events;
    });
    this.eventService.loadEvents();
  }

  viewEvent(id: number | undefined): void {
  if (id !== undefined) {
    this.router.navigate(['/events', id]);
  }
}

editEvent(id: number | undefined): void {
  if (id !== undefined) {
    this.router.navigate(['/events', id, 'edit']);
  }
}

deleteEvent(id: number | undefined): void {
  if (id !== undefined) {
    if (confirm('Are you sure you want to delete this event?')) {
      this.eventService.deleteEvent(id).subscribe({
        next: () => {
          this.loadEvents();
          alert('Event deleted successfully!');
        },
        error: (error) => {
          alert('Error deleting event: ' + error.error?.error || 'Failed to delete event');
        }
      });
    }
  }
}
}