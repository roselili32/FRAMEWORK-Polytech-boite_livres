import { Component, computed, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatTableModule } from '@angular/material/table';
import { RouterLink } from '@angular/router';
import { Boite } from '../../models/boite';
import { Reservation } from '../../models/reservation';
import { Utilisateur } from '../../models/utilisateur';
import { BoiteService } from '../../services/boite.service';
import { ReservationService } from '../../services/reservation.service';
import { UtilisateurService } from '../../services/utilisateur.service';

@Component({
  selector: 'app-reservation-list',
  imports: [RouterLink, MatTableModule, MatPaginatorModule, MatButtonModule],
  templateUrl: './reservation-list.html',
  styleUrl: './reservation-list.css',
})
export class ReservationList {
  private reservationService = inject(ReservationService);
  private boiteService = inject(BoiteService);
  private utilisateurService = inject(UtilisateurService);
  reservations = signal<Reservation[]>([]);
  colonnes: string[] = ['boite', 'utilisateur', 'quantite', 'dateDebut', 'dateFin', 'actions'];
  pageIndex = signal(0);
  pageSize = signal(5);

  reservationsAffiches = computed(() => {
    const debut = this.pageIndex() * this.pageSize();
    return this.reservations().slice(debut, debut + this.pageSize());
  });

  boites = signal<Boite[]>([]);
  utilisateurs = signal<Utilisateur[]>([]);


  getNomBoite(id: number) {
    return this.boites().find(b => b.id === id)?.nom ?? '';
  }

  getMailUtilisateur(id: number) {
    return this.utilisateurs().find(u => u.id === id)?.mail ?? '';
  }

  ngOnInit() {
    this.charger();
    this.boiteService.getAll().subscribe(data => this.boites.set(data));
    this.utilisateurService.getAll().subscribe(data => this.utilisateurs.set(data));
  }

  charger() {
    this.reservationService.getAll().subscribe(data => {
      this.reservations.set(data);

      // si la dernière page est devenue vide, on recule d'une page
      if (this.pageIndex() > 0 && this.pageIndex() * this.pageSize() >= data.length) {
        this.pageIndex.set(this.pageIndex() - 1);
      }
    });
  }

  changerPage(event: PageEvent) {
    this.pageIndex.set(event.pageIndex);
    this.pageSize.set(event.pageSize);
  }

  supprimer(reservation: Reservation): void {
    if (confirm('Voulez-vous supprimer cett boîte ?')) {
      this.reservationService.delete(reservation.id!).subscribe({
        next: () => this.charger(),
        error: err => console.error('Erreur suppression :', err),
      });
    }
  }
}
