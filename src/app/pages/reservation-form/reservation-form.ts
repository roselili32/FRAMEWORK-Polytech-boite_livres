import { Component, computed, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Boite } from '../../models/boite';
import { BoiteService } from '../../services/boite.service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { CoordonneesService } from '../../services/coordonnees.service';
import { Coordonnees } from '../../models/coordonnees';
import { UtilisateurService } from '../../services/utilisateur.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { ReservationService } from '../../services/reservation.service';

@Component({
  selector: 'app-reservation-form',
  imports: [MatFormFieldModule, MatInputModule, MatButtonModule, ReactiveFormsModule, RouterLink, MatSelectModule],
  templateUrl: './reservation-form.html',
  styleUrl: './reservation-form.css',
})
export class ReservationForm {
  private fb = inject(FormBuilder);
  private boiteService = inject(BoiteService);
  private utilisateurService = inject(UtilisateurService);
  private reservationService = inject(ReservationService);
  private router = inject(Router);

  boites = toSignal(this.boiteService.getAll(), { initialValue: [] });
  utilisateur = toSignal(this.utilisateurService.getAll(), { initialValue: [] });

  private route = inject(ActivatedRoute); 
  id: number = 0;

  reservationForm = this.fb.group({
    boiteId: this.fb.control<number | null>(null, Validators.required),
    utilisateurId: this.fb.control<number | null>(null, Validators.required),
    reservation: this.fb.nonNullable.control(0, [Validators.required, Validators.min(1)]),
    dateDebut: this.fb.nonNullable.control('', Validators.required),
    dateFin: this.fb.nonNullable.control('', Validators.required),
  });

  private params = toSignal(this.route.paramMap);  // voir CM2 frontend page "Reactive Route Parameters"
  reservationId = computed(() => this.params()?.get('id') ?? '');
  private queryParams = toSignal(this.route.queryParamMap);

  ngOnInit() {
    // Cas 1 : on modifie une réservation déjà existante si l'id existe (/reservations/:id)
    if (this.reservationId() != '') { //on vérifie s'il y a un id dans l'URL, ce qui veut dire que c'est une modification
      this.id = Number(this.reservationId());

      this.reservationService.getById(this.id).subscribe(reservation => {
        this.reservationForm.controls.boiteId.setValue(reservation.boiteId);
        this.reservationForm.controls.utilisateurId.setValue(reservation.utilisateurId);
        this.reservationForm.controls.reservation.setValue(reservation.reservation);
        this.reservationForm.controls.dateDebut.setValue(reservation.dateDebut);
        this.reservationForm.controls.dateFin.setValue(reservation.dateFin);
      });
    } else {
      // Cas 2 : on crée une réservation à partir de rien (il n'y a pas d'id (/reservations/new))
      const boiteIdParam = this.queryParams()?.get('boiteId');

      // Cas 3 : on crée une réservation via le bouton réserver de la page d'accueil, et donc on pré-remplit les champs
      // (/reservations/new?boiteId=3)
      if (boiteIdParam) {
        this.reservationForm.controls.boiteId.setValue(Number(boiteIdParam));
        const userId = sessionStorage.getItem('utilisateurId');
        if (Number(userId)) {
          this.reservationForm.controls.utilisateurId.setValue(Number(userId));
        }
      }
    }
  }


  onSubmit(): void {
    if (this.reservationForm.invalid) {
    return;
  }

  const { boiteId, utilisateurId, reservation, dateDebut, dateFin } = this.reservationForm.getRawValue();

  if (this.id == 0) {
    this.reservationService.create({ boiteId: boiteId!, utilisateurId: utilisateurId!, reservation, dateDebut, dateFin }).subscribe({
      next: () => this.router.navigate(['/reservations']),
      error: err => console.error('Erreur ajout :', err),
    });
  } else {
    this.reservationService.update(this.id, { boiteId: boiteId!, utilisateurId: utilisateurId!, reservation, dateDebut, dateFin }).subscribe({
      next: () => this.router.navigate(['/reservations']),
      error: err => console.error('Erreur modification :', err),
    });
  }
}
}
