import { Component, computed, inject, signal, input, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatTableModule } from '@angular/material/table';
import { RouterLink } from '@angular/router';
import { Boite } from '../../models/boite';
import { BoiteService } from '../../services/boite.service';
import { AuthService } from '../../services/auth.service';


@Component({
  selector: 'app-boite-list',
  imports: [RouterLink, MatTableModule, MatPaginatorModule, MatButtonModule],
  templateUrl: './boite-list.html',
  styleUrl: './boite-list.css',
})
export class BoiteList {
  private boiteService = inject(BoiteService);
  protected auth = inject(AuthService); // pour griser les boutons si on est pas connecté

  modeAccueil = input<boolean>(false); // pour changer l'affichage si on est sur la page d'accueil ou pas
  visualiser = output<Boite>(); // pour envoyer dans l'aside la boîte à afficher en page d'accueil

  boites = signal<Boite[]>([]);
  pageIndex = signal(0);
  pageSize = signal(15);

  optionsPagination = computed(() => {
    if (this.modeAccueil()) {
      return [5, 10, 25];
    } else {
      return [15, 25, 50];
    }
  }); // si on est sur page d'accueil alors 5, sinon 15

  colonnes = computed(() => {
    if (this.modeAccueil()) {
      return ['nom', 'quantite', 'description', 'visualiser'];
    } else {
      return ['nom', 'quantite', 'description', 'actions'];
    }
  });


  // les boites de la page actuelle
  boitesAffiches = computed(() => {
    const debut = this.pageIndex() * this.pageSize();
    return this.boites().slice(debut, debut + this.pageSize());
  });

  ngOnInit() {
    if (this.modeAccueil()) {
      this.pageSize.set(5);
    } else {
      this.pageSize.set(15);
    }

    this.loadList();
  }

  loadList() {
    this.boiteService.getAll().subscribe(data => {
      this.boites.set(data);

      // si la dernière page est devenue vide, on recule d'une page
      if (this.pageIndex() > 0 && this.pageIndex() * this.pageSize() >= data.length) {
        this.pageIndex.set(this.pageIndex() - 1);
      }
    });
  }

  deleteBoite(boite: Boite): void {
    if (confirm('Voulez-vous supprimer cette boîte ?')) {
      this.boiteService.delete(boite.id!).subscribe({
        next: () => this.loadList(),
        error: err => console.error('Erreur suppression :', err),
      });
    }
  }

  onPageChange(event: PageEvent): void {
    this.pageIndex.set(event.pageIndex);
    this.pageSize.set(event.pageSize);
  }
}
