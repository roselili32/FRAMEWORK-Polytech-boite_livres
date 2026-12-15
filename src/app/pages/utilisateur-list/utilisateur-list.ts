import { Component, AfterViewInit, ViewChild, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { UtilisateurService } from '../../services/utilisateur.service';
import { Utilisateur } from '../../models/utilisateur';

@Component({
  selector: 'app-utilisateur-list',
  imports: [RouterLink, MatTableModule, MatPaginatorModule, MatButtonModule],
  templateUrl: './utilisateur-list.html',
  styleUrl: './utilisateur-list.css'
})
export class UtilisateurList implements AfterViewInit {
  private utilisateurService = inject(UtilisateurService);

  colonnes = ['id', 'nom', 'prenom', 'mail', 'username', 'actions'];
  dataSource = new MatTableDataSource<Utilisateur>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator; 
    this.charger();
  }

  charger() {
    this.utilisateurService.getAll().subscribe(data => this.dataSource.data = data);
  }

  supprimer(utilisateur: Utilisateur) {
    if (!utilisateur.id || !confirm(`Supprimer ${utilisateur.prenom} ${utilisateur.nom} ?`)) return;
    this.utilisateurService.delete(utilisateur.id).subscribe(() => this.charger());
  }
}