import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms'; // 👈 添加 ReactiveFormsModule
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common'; 
import { Event } from '../../models/event.model';
import { Category } from '../../models/category.model';
import { Organization } from '../../models/organization.model';
import { EventService } from '../../services/event.service';
import { ApiService } from '../../services/api.service';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-event-create',
  templateUrl: './event-create.html',
  styleUrls: ['./event-create.scss'],
  standalone: true, // 👈 确保有这一行
  imports: [CommonModule,ReactiveFormsModule,RouterLink] // 👈 添加这一行
})
export class EventCreate implements OnInit {
  eventForm: FormGroup;
  categories: Category[] = [];
  organizations: Organization[] = [];

  constructor(
    private fb: FormBuilder,
    private eventService: EventService,
    private apiService: ApiService,
    private router: Router
  ) {
    this.eventForm = this.fb.group({
      title: ['', Validators.required],
      description: [''],
      full_description: [''],
      event_date: ['', Validators.required],
      event_time: [''],
      location: ['', Validators.required],
      venue_details: [''],
      category_id: ['', Validators.required],
      organization_id: ['', Validators.required],
      ticket_price: [null],
      fundraising_goal: [null],
      current_progress: [0],
      is_active: [true],
      image_url: [''],
      latitude: [null],
      longitude: [null]
    });
  }

  ngOnInit(): void {
    this.loadCategories();
    this.loadOrganizations();
  }

  // 添加 getter 方法来避免模板中的 ?. 问题
  get title() { return this.eventForm.get('title'); }
  get eventDate() { return this.eventForm.get('event_date'); }
  get location() { return this.eventForm.get('location'); }
  get categoryId() { return this.eventForm.get('category_id'); }
  get organizationId() { return this.eventForm.get('organization_id'); }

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

  onSubmit(): void {
    if (this.eventForm.valid) {
      const eventData: Event = this.eventForm.value;
      this.eventService.createEvent(eventData).subscribe({
        next: () => {
          alert('Event created successfully!');
          this.router.navigate(['/events']);
        },
        error: (error) => {
          alert('Error creating event: ' + error.error?.error || 'Failed to create event');
        }
      });
    }
  }
}