import { Routes } from '@angular/router';
import { UtilisateurList } from './pages/utilisateur-list/utilisateur-list';
import { UtilisateurForm } from './pages/utilisateur-form/utilisateur-form';

export const routes: Routes = [
  { path: '', redirectTo: 'utilisateurs', pathMatch: 'full' },
  { path: 'utilisateurs', component: UtilisateurList },
  { path: 'utilisateurs/nouveau', component: UtilisateurForm },
  { path: 'utilisateurs/:id', component: UtilisateurForm },
];