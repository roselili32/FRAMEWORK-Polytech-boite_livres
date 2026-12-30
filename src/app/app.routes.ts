import { Routes } from '@angular/router';
import { Accueil } from './pages/accueil/accueil';
import { BoiteForm } from './pages/boite-form/boite-form';
import { BoiteList } from './pages/boite-list/boite-list';
import { ConnexionForm } from './pages/connexion-form/connexion-form';
import { UtilisateurForm } from './pages/utilisateur-form/utilisateur-form';
import { UtilisateurList } from './pages/utilisateur-list/utilisateur-list';

export const routes: Routes = [
    { path: '', component: Accueil },
    { path: 'utilisateurs', component: UtilisateurList },
    { path: 'utilisateurs/nouveau', component: UtilisateurForm },
    { path: 'utilisateurs/:id', component: UtilisateurForm },
    { path: 'boites', component: BoiteList },
    { path: 'boites/new', component: BoiteForm },
    { path: 'connexion', component: ConnexionForm},
];