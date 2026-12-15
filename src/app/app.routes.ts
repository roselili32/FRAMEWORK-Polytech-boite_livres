import { Routes } from '@angular/router';
import { BoiteList } from './pages/boite-list/boite-list';
import { BoiteForm } from './pages/boite-form/boite-form';

export const routes: Routes = [
  { path: 'boites', component: BoiteList },
  { path: 'boites/new', component: BoiteForm },
];