import { Routes } from '@angular/router';
import { UtilisateurList } from './pages/utilisateur-list/utilisateur-list';
import { UtilisateurForm } from './pages/utilisateur-form/utilisateur-form';
import { ConnexionForm } from './pages/connexion-form/connexion-form';
import { BoiteList } from './pages/boite-list/boite-list';
import { BoiteForm } from './pages/boite-form/boite-form';

export const routes: Routes = [
    { path: '', redirectTo: 'utilisateurs', pathMatch: 'full' },
    { path: 'utilisateurs', component: UtilisateurList },
    { path: 'utilisateurs/nouveau', component: UtilisateurForm },
    { path: 'utilisateurs/:id', component: UtilisateurForm },
    { path: 'boites', component: BoiteList },
    { path: 'boites/new', component: BoiteForm },
    { path: 'connexion', component: ConnexionForm},
];