import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { EventService } from '../../services/event.service';
import { NgIf, NgFor, DatePipe } from '@angular/common';

@Component({
  selector: 'app-event-detail',
  templateUrl: './event-detail.component.html',
  imports: [NgIf, NgFor, DatePipe, ] // ✅ 导入所有依赖
})
export class EventDetailComponent implements OnInit {
  event: any = null;
  eventId!: number;
  loading = true;
  error = '';

  // ✅ 改为 public，模板才能访问
  constructor(
    public eventService: EventService, // <-- 关键修改
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.eventId = +this.route.snapshot.paramMap.get('id')!;
    if (!this.eventId) {
      this.error = 'No event ID provided';
      this.loading = false;
      return;
    }
    this.loadEventDetails();
  }

  async loadEventDetails() {
    this.loading = true;
    this.error = '';
    try {
      this.event = await this.eventService.getEvent(this.eventId).toPromise();
    } catch (err: any) {
      this.error = err.message || 'Failed to load event details';
    } finally {
      this.loading = false;
    }
  }

  onRegisterClick() {
    this.router.navigate(['/register', this.eventId]);
  }
}