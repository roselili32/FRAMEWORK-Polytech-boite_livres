import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatTableModule } from '@angular/material/table';
import { Boite } from '../../models/boite';
import { BoiteService } from '../../services/boite.service';

@Component({
  selector: 'app-boite-list',
  imports: [MatTableModule, MatPaginatorModule],
  templateUrl: './boite-list.html',
  styleUrl: './boite-list.css',
})
export class BoiteList {
  private boiteService = inject(BoiteService);
  boites = signal<Boite[]>([]);

  pageSize = signal(15); // nombre d'item (taille de la page)
  pageIndex = signal(0); // numéro de page

  displayedColumns: string[] = ['nom', 'quantite', 'description'];

  boitesPaginees = computed(() => {
    const start = this.pageIndex() * this.pageSize();
    return this.boites().slice(start, start + this.pageSize());
  }); // calcule le début de la page (à partir du numéro de la page et du nombre d'item par page), pour récupérer les boîtes à afficher à partir de ce début

  ngOnInit(): void {
    this.boiteService.getAll().subscribe({
      next: (data) => {
        this.boites.set(data)
        this.pageIndex.set(0);
      },
      error: (err) => {
        console.error("Erreur lors du chargement des boîtes : ", err)
      }
    })
  }

  onPageChange(event: PageEvent): void {
    this.pageIndex.set(event.pageIndex);
    this.pageSize.set(event.pageSize);
  }
}
