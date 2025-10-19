import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Registration } from '../models/Registration';

@Injectable({
  providedIn: 'root'
})
export class RegistrationService {
  private apiUrl = 'http://localhost:3000/api'; // 根据部署环境调整

  constructor(private http: HttpClient) {}

  /**
   * 提交新的注册信息
   * @param registration 包含 event_id, full_name, email, phone, ticket_count 的对象
   * @returns Observable<any>
   */
  submitRegistration(registration: {
    event_id: number;
    full_name: string;
    email: string;
    phone: string;
    ticket_count: number;
  }): Observable<{ id: number }> {
    return this.http.post<{ id: number }>(`${this.apiUrl}/registrations`, registration);
  }

  /**
   * （可选）获取某事件的所有注册 —— 通常由 EventService 负责，此处保留供扩展
   */
  getRegistrationsByEvent(eventId: number): Observable<Registration[]> {
    return this.http.get<Registration[]>(`${this.apiUrl}/events/${eventId}/registrations`);
  }
}