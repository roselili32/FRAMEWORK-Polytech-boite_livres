import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CoordonneesForm } from './coordonnees-form/coordonnees-form';
import { BoiteForm } from './pages/boite-form/boite-form';
import { Boite } from './models/boite';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CoordonneesForm, BoiteForm],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('projet-crud');


  onBoiteCreated(boite: Boite): void {
    console.log('Boîte reçue par le parent :', boite);
  }
}
