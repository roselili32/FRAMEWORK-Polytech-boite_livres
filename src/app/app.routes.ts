import { Routes } from '@angular/router';
import { Accueil } from './pages/accueil/accueil';
import { BoiteForm } from './pages/boite-form/boite-form';
import { BoiteList } from './pages/boite-list/boite-list';
import { ConnexionForm } from './pages/connexion-form/connexion-form';
import { UtilisateurForm } from './pages/utilisateur-form/utilisateur-form';
import { UtilisateurList } from './pages/utilisateur-list/utilisateur-list';
import { AuthGuard } from './auth.guard';
import { CoordonneesForm } from './pages/coordonnees-form/coordonnees-form';
import { ReservationForm } from './pages/reservation-form/reservation-form';
import { ReservationList } from './pages/reservation-list/reservation-list';

export const routes: Routes = [
    { path: '', component: Accueil },
    { path: 'accueil', component: Accueil },
    { path: 'utilisateurs', component: UtilisateurList },
    { path: 'utilisateurs/nouveau', component: UtilisateurForm },
    { path: 'utilisateurs/:id', component: UtilisateurForm },
    { path: 'boites/:id', component: BoiteForm },
    { path: 'boites', component: BoiteList },
    { path: 'reservation/:id', component: ReservationForm },
    { path: 'reservation', component: ReservationForm },
    { path: 'reservations', component: ReservationList },
    //{ path: 'boites/new', component: BoiteForm },
    { path: 'connexion', component: ConnexionForm},
    {
    path: 'boites/new',
    component: BoiteForm,
    canActivate: [AuthGuard], // Utilisation du guard
  },
  {
    path: 'coordonnees/new',
    component: CoordonneesForm,
    canActivate: [AuthGuard], // Utilisation du guard
  }
];