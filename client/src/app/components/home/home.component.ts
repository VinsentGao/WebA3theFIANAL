import { Component, OnInit } from '@angular/core';
import { EventService } from '../../services/event.service';
import { NgIf, NgFor } from '@angular/common';
import { RouterLink } from '@angular/router'; // ✅ 正确的导入路径

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  imports: [NgIf, NgFor, RouterLink] // ✅ 导入所需指令
})
export class HomeComponent implements OnInit {
  events: any[] = []; // ✅ 使用数组而非 HTML 字符串
  loading = true;
  error = '';

  // ✅ 改为 public，模板才能调用 format 方法
  constructor(public eventService: EventService) {}

  async ngOnInit(): Promise<void> {
    await this.loadHomepageEvents();
  }

  async loadHomepageEvents() {
    this.loading = true;
    this.error = '';
    try {
      const data = await this.eventService.getHomepageEvents().toPromise();
      this.events = Array.isArray(data) ? data : []; // ✅ 安全处理 undefined
    } catch (err: any) {
      this.error = err.message || 'Failed to load events';
      this.events = [];
    } finally {
      this.loading = false;
    }
  }
}