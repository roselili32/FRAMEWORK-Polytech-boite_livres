import { Component, output } from '@angular/core';
import { Coordonnees } from '../../models/coordonnees';

@Component({
  selector: 'app-coordonnees-form',
  imports: [],
  templateUrl: './coordonnees-form.html',
  styleUrl: './coordonnees-form.css',
})
export class CoordonneesForm {
  coordonneesCreated = output<Coordonnees>();
}
