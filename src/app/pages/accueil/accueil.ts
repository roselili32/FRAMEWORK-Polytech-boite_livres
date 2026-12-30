import { Component, AfterViewInit, inject } from '@angular/core';
import { CoordonneesService } from '../../services/coordonnees.service';
import { Coordonnees } from '../../models/coordonnees';
import * as L from 'leaflet';

@Component({
  selector: 'app-accueil',
  imports: [],
  templateUrl: './accueil.html',
  styleUrl: './accueil.css',
})
export class Accueil implements AfterViewInit {
  private map: any; // erreur ts(7008) qui interdit les non typage explicite
  private markersLayer = L.layerGroup();

  private coordonneesService = inject(CoordonneesService);
  

  private initMap(): void {
    this.map = L.map('map', {
      center: [47.3874, 0.6495],
      zoom: 12,
    });

    const tiles = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      minZoom: 3,
      attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    });

    tiles.addTo(this.map);
    this.markersLayer.addTo(this.map);
  }

  constructor() { }

  ngAfterViewInit(): void {
    this.initMap();
    this.loadMarkers();
  }

  private loadMarkers(): void {
    this.coordonneesService.getAll().subscribe({
      next: (coordonnees: Coordonnees[]) => {
        this.displayMarkers(coordonnees);
        // console.log('Coordonnées reçues :', coordonnees);
      },
      error: (err) => {
        console.error('Erreur chargement coordonnées :', err);
      },
    });
  }

  private displayMarkers(coordonnees: Coordonnees[]): void {
    this.markersLayer.clearLayers(); // on clean le layer pour effacer des coordonnées qui pourraient ne pas être à jour

    for (const coordonnee of coordonnees) {
      const latitudeMarker = Number(String(coordonnee.latitude).replace(',', '.')); // si lors de la création d'un boîte l'utilisateur enregistre la latitude et longitude avec un , cela se transformera automatiquement en . pour être compris par Leaflet
      const longitudeMarker = Number(String(coordonnee.longitude).replace(',', '.'));

      L.marker([latitudeMarker, longitudeMarker])
        .bindPopup(`<strong>Boîte #${coordonnee.boiteId}</strong>`)
        .addTo(this.markersLayer);
    }
  }
}
