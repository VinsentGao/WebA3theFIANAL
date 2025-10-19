// src/app/services/api.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Api{
  private baseUrl = 'http://localhost:3000/api'; // 请根据你的部署环境修改

  constructor(private http: HttpClient) { }

  // Events
  getEvents(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/admin/events`);
  }

  getEventById(id: number): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/events/${id}`);
  }

  createEvent(event: any): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/events`, event, {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' })
    });
  }

  updateEvent(id: number, event: any): Observable<any> {
    return this.http.put<any>(`${this.baseUrl}/events/${id}`, event, {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' })
    });
  }

  deleteEvent(id: number): Observable<any> {
    return this.http.delete<any>(`${this.baseUrl}/events/${id}`);
  }

  // Categories
  getCategories(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/categories`);
  }

  // Organizations (mock data since no API endpoint exists in your server.js)
  getOrganizations(): Observable<any[]> {
    return new Observable(observer => {
      observer.next([
        { id: 1, name: 'Heart Charity Foundation' },
        { id: 2, name: 'Green Action Organization' }
      ]);
      observer.complete();
    });
  }
}