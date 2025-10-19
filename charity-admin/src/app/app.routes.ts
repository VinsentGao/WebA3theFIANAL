import { Routes } from '@angular/router';
import { Dashboard } from './components/dashboard/dashboard';
import { EventList } from './components/event-list/event-list';
import { EventCreate} from './components/event-create/event-create';
import { EventEdit} from './components/event-edit/event-edit.component';

export const routes: Routes = [
  { path: '', redirectTo: '/events', pathMatch: 'full' },
  { 
    path: '', 
    component: Dashboard,
    children: [
      { path: 'events', component: EventList},
      { path: 'events/create', component: EventCreate },
      { path: 'events/:id/edit', component: EventEdit }
    ]
  }
];