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
  private map: any;
  private coordonneesService = inject(CoordonneesService);

  private initMap(): void {
    this.map = L.map('map', {
      center: [47.3874, 0.6995],
      zoom: 12,
    });

    const tiles = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      minZoom: 3,
      attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    });

    tiles.addTo(this.map);
  }

  constructor() { }

  ngAfterViewInit(): void {
    this.initMap();
  }
}
