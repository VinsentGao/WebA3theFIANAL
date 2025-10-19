export interface Event {
  id: number;
  title: string;
  description: string;
  event_date: string; // "YYYY-MM-DD"
  location: string;
  category_name: string;
  organization_name: string;
  registrations: Registration[];
}

export interface Registration {
  id: number;
  full_name: string;
  email: string;
  phone: string;
  ticket_count: number;
  registration_date: string; // ISO 8601
}