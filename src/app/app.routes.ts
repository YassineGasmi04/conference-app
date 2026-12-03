import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { ConferenceDetail } from './components/conference-detail/conference-detail';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'conference/:id', component: ConferenceDetail },
  { path: '**', redirectTo: '' },
];
