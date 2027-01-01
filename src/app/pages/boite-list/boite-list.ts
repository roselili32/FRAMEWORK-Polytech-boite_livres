import { Component, computed, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatTableModule } from '@angular/material/table';
import { RouterLink } from '@angular/router';
import { Boite } from '../../models/boite';
import { BoiteService } from '../../services/boite.service';

@Component({
  selector: 'app-boite-list',
  imports: [RouterLink, MatTableModule, MatPaginatorModule, MatButtonModule],
  templateUrl: './boite-list.html',
  styleUrl: './boite-list.css',
})
export class BoiteList {
  private boiteService = inject(BoiteService);
  boites = signal<Boite[]>([]);
  colonnes: string[] = ['nom', 'quantite', 'description', 'actions'];
  pageIndex = signal(0);
  pageSize = signal(5);

  // les boites de la page actuelle
  boitesAffiches = computed(() => {
    const debut = this.pageIndex() * this.pageSize();
    return this.boites().slice(debut, debut + this.pageSize());
  });

  ngOnInit() {
    this.charger();
  }

  charger() {
    this.boiteService.getAll().subscribe(data => {
      this.boites.set(data);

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

  supprimer(boite: Boite): void {
    if (confirm('Voulez-vous supprimer cett boîte ?')) {
      this.boiteService.delete(boite.id!).subscribe({
        next: () => this.charger(),
        error: err => console.error('Erreur suppression :', err),
      });
    }
  }

  onPageChange(event: PageEvent): void {
    this.pageIndex.set(event.pageIndex);
    this.pageSize.set(event.pageSize);
  }
}
