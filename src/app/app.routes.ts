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

    ///// UTILISATEURS /////

    { path: 'utilisateurs/new', component: UtilisateurForm },
    { path: 'utilisateurs/:id', component: UtilisateurForm },
    { path: 'utilisateurs', component: UtilisateurList },

    ///// COORDONNEES ET BOITES /////

    {
      path: 'coordonnees/new',
      component: CoordonneesForm,
      canActivate: [AuthGuard],
    },

    {
      path: 'boites/new',
      component: BoiteForm,
      canActivate: [AuthGuard], // Utilisation du guard pour vérifier qu'on est connecté avant
    },
    { path: 'boites/:id', component: BoiteForm },
    { path: 'boites', component: BoiteList },

    ///// RESERVATIONS /////

    {
      path: 'reservations/new',
      component: ReservationForm,
      canActivate: [AuthGuard],
    },
    { path: 'reservations/:id', component: ReservationForm },
    { path: 'reservations', component: ReservationList },

    ///// CONNEXION /////

    { path: 'connexion', component: ConnexionForm}
];