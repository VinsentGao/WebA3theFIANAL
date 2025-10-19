import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { EventService } from '../../services/event.service';
import { NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-registration-form',
  templateUrl: './registration-form.component.html',
  imports: [NgIf, FormsModule, RouterLink]
})
export class RegistrationFormComponent implements OnInit {
  eventId!: number;
  eventTitle = 'Loading...';
  formData = {
    full_name: '',
    email: '',
    phone: '',
    ticket_count: 1
  };
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private eventService: EventService
  ) {}

  ngOnInit(): void {
    this.eventId = +this.route.snapshot.paramMap.get('id')!;
    this.eventService.getEvent(this.eventId).subscribe({
      next: (event) => {
        this.eventTitle = event.title;
        this.loading = false;
      },
      error: () => {
        this.eventTitle = 'Unknown Event';
        this.loading = false;
      }
    });
  }

  onSubmit(): void {
    const { full_name, email, phone, ticket_count } = this.formData;
    if (!full_name || !email) {
      alert('Please fill in all required fields.');
      return;
    }

    this.eventService.register({
      event_id: this.eventId,
      full_name,
      email,
      phone,
      ticket_count
    }).subscribe({
      next: () => {
        alert('Registration successful!');
        this.router.navigate(['/event', this.eventId]);
      },
      error: (err) => {
        const msg = err?.error?.error || 'Registration failed. Please try again.';
        alert(msg);
      }
    });
  }
}