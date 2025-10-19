export interface Event {
  id?: number;
  title: string;
  description?: string;
  full_description?: string;
  event_date: string;
  event_time: string;
  location: string;
  venue_details?: string;
  category_id: number;
  organization_id: number;
  ticket_price?: number;
  fundraising_goal?: number;
  current_progress?: number;
  is_active: boolean;
  image_url?: string;
  latitude?: number;
  longitude?: number;
  category_name?: string;
  organization_name?: string;
  registrations?: Registration[];
}

export interface Registration {
  id: number;
  full_name: string;
  email: string;
  phone: string;
  ticket_count: number;
  registration_date: string;
}