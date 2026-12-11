import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CoordonneesForm } from './pages/coordonnees-form/coordonnees-form';
import { BoiteForm } from './pages/boite-form/boite-form';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CoordonneesForm, BoiteForm],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('projet-crud');
}
