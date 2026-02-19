import { Routes } from '@angular/router';
import { QueueFormComponent } from './components/queue-form/queue-form';
import { QueueTableComponent } from './components/queue-table/queue-table';

export const routes: Routes = [
  { path: 'form', component: QueueFormComponent },
  { path: 'table', component: QueueTableComponent },
  { path: '', redirectTo: '/form', pathMatch: 'full' } // Default route
];