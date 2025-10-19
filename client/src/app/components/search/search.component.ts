import { Component, OnInit } from '@angular/core';
import { EventService } from '../../services/event.service';
import { FormsModule } from '@angular/forms';
import { NgIf, NgFor } from '@angular/common';
import { RouterModule } from '@angular/router'; // ✅ 新增：支持 [routerLink]

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  standalone: true, // ✅ 明确声明为 standalone（虽然 Angular 默认推断，但建议显式写出）
  imports: [
    NgIf,
    NgFor,
    FormsModule,
    RouterModule // ✅ 必须导入才能在模板中使用 [routerLink]
  ]
})
export class SearchComponent implements OnInit {
  categories: string[] = [];
  events: any[] = [];
  loading = false;
  error = '';

  formData = {
    date: '',
    location: '',
    category: ''
  };

  constructor(public eventService: EventService) {}

  async ngOnInit() {
    await this.loadCategories();
  }

  async loadCategories() {
    try {
      const cats = await this.eventService.getCategories().toPromise();
      this.categories = cats?.map((c: any) => c.name) ?? [];
    } catch (err) {
      console.error('Failed to load categories', err);
    }
  }

  async onSearch() {
    this.loading = true;
    this.error = '';

    try {
      const data = await this.eventService.searchEvents(this.formData).toPromise();
      this.events = Array.isArray(data) ? data : [];
    } catch (err: any) {
      this.error = err.message || 'Search failed';
      this.events = [];
    } finally {
      this.loading = false;
    }
  }

  onClear() {
    this.formData = { date: '', location: '', category: '' };
    this.events = [];
    this.error = '';
  }
}