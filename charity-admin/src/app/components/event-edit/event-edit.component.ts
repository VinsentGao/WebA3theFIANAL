import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Event } from '../../models/event.model';
import { Category } from '../../models/category.model';
import { Organization } from '../../models/organization.model';
import { EventService } from '../../services/event.service';
import { ApiService } from '../../services/api.service';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-event-edit',
  templateUrl: './event-edit.html',
  styleUrls: ['./event-edit.scss'],
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule,RouterLink]
})
export class EventEdit implements OnInit { // 👈 关键修改：类名改为 EventEditComponent
  eventForm: FormGroup | null = null;
  eventId: number = 0;
  categories: Category[] = [];
  organizations: Organization[] = [];

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private eventService: EventService,
    private apiService: ApiService
  ) { }

  ngOnInit(): void {
    this.eventId = +this.route.snapshot.paramMap.get('id')!;
    this.loadEvent();
    this.loadCategories();
    this.loadOrganizations();
  }

  get title() { return this.eventForm?.get('title'); }
  get eventDate() { return this.eventForm?.get('event_date'); }
  get location() { return this.eventForm?.get('location'); }
  get categoryId() { return this.eventForm?.get('category_id'); }
  get organizationId() { return this.eventForm?.get('organization_id'); }

  loadEvent(): void {
    this.eventService.getEventById(this.eventId).subscribe({
      next: (event) => {
        this.initializeForm(event);
      },
      error: (error) => {
        console.error('Error loading event:', error);
        this.router.navigate(['/events']);
      }
    });
  }

  loadCategories(): void {
    this.apiService.getCategories().subscribe({
      next: (categories) => {
        this.categories = categories;
      },
      error: (error) => {
        console.error('Error loading categories:', error);
      }
    });
  }

  loadOrganizations(): void {
    this.apiService.getOrganizations().subscribe({
      next: (organizations) => {
        this.organizations = organizations;
      },
      error: (error) => {
        console.error('Error loading organizations:', error);
      }
    });
  }

  initializeForm(event: any): void {
    this.eventForm = this.fb.group({
      title: [event.title, Validators.required],
      description: [event.description || ''],
      full_description: [event.full_description || ''],
      event_date: [event.event_date, Validators.required],
      event_time: [event.event_time || ''],
      location: [event.location, Validators.required],
      venue_details: [event.venue_details || ''],
      category_id: [event.category_id, Validators.required],
      organization_id: [event.organization_id, Validators.required],
      ticket_price: [event.ticket_price || null],
      fundraising_goal: [event.fundraising_goal || null],
      current_progress: [event.current_progress || 0],
      is_active: [event.is_active],
      image_url: [event.image_url || ''],
      latitude: [event.latitude || null],
      longitude: [event.longitude || null]
    });
  }

  onSubmit(): void {
    if (this.eventForm && this.eventForm.valid) {
      const eventData: Event = this.eventForm.value;
      this.eventService.updateEvent(this.eventId, eventData).subscribe({
        next: () => {
          alert('Event updated successfully!');
          this.router.navigate(['/events']);
        },
        error: (error) => {
          alert('Error updating event: ' + error.error?.error || 'Failed to update event');
        }
      });
    }
  }
}