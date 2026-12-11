import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Boite } from '../../models/boite'

@Component({
  selector: 'app-boite-form',
  imports: [FormsModule],
  templateUrl: './boite-form.html',
  styleUrl: './boite-form.css',
})
export class BoiteForm {
  nameStr = ''
  quantiteNb: number | null = null;
  descriptionStr = '';

  @Output() boiteCreated = new EventEmitter<Boite>();

  onSubmit(): void {
    if(!this.nameStr.trim() || this.quantiteNb === null)
    {
      return;
    }

    const newBoite: Boite = {
      nom: this.nameStr.trim(),
      quantite: this.quantiteNb,
      description: this.descriptionStr.trim()
    }

    this.boiteCreated.emit(newBoite);

    this.nameStr = '';
    this.quantiteNb = null;
    this.descriptionStr = '';
  }
}
