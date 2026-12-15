import { Component, inject, signal } from '@angular/core';
import {MatTableModule} from '@angular/material/table';
import { Boite } from '../../models/boite';
import { BoiteService } from '../../services/boite.service';

@Component({
  selector: 'app-boite-list',
  imports: [MatTableModule],
  templateUrl: './boite-list.html',
  styleUrl: './boite-list.css',
})
export class BoiteList {
  private boiteService = inject(BoiteService);
  boites = signal<Boite[]>([]);
  displayedColumns: string[] = ['nom', 'quantite', 'description'];

  ngOnInit(): void {
    this.boiteService.getBoites().subscribe({
      next: (data) => {
        this.boites.set(data)
      },
      error: (err) => {
        console.error("Erreur lors du chargement des boîtes : ", err)
      }
    })
  }
}
