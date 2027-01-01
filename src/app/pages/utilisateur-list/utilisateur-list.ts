import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { UtilisateurService } from '../../services/utilisateur.service';
import { Utilisateur } from '../../models/utilisateur';

@Component({
  selector: 'app-utilisateur-list',
  imports: [RouterLink, MatTableModule, MatPaginatorModule, MatButtonModule],
  templateUrl: './utilisateur-list.html',
  styleUrl: './utilisateur-list.css'
})
export class UtilisateurList implements OnInit {
  private utilisateurService = inject(UtilisateurService);

  colonnes = ['id', 'nom', 'prenom', 'mail', 'username', 'actions'];
  utilisateurs = signal<Utilisateur[]>([]);
  pageIndex = signal(0);
  pageSize = signal(5);

  // les utilisateurs de la page actuelle
  utilisateursAffiches = computed(() => {
    const debut = this.pageIndex() * this.pageSize();
    return this.utilisateurs().slice(debut, debut + this.pageSize());
  });

  ngOnInit() {
    this.charger();
  }

  charger() {
    this.utilisateurService.getAll().subscribe(data => {
      this.utilisateurs.set(data);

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

  supprimer(utilisateur: Utilisateur): void {
    if (confirm('Voulez-vous supprimer cet utilisateur ?')) {
      this.utilisateurService.delete(utilisateur.id!).subscribe({
        next: () => this.charger(),
        error: err => console.error('Erreur suppression :', err),
      });
    }
  }
}