import { Component, inject, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Boite } from '../../models/boite';

import { BoiteService } from '../../services/boite.service';

@Component({
  selector: 'app-boite-form',
  imports: [ReactiveFormsModule],
  templateUrl: './boite-form.html',
  styleUrl: './boite-form.css',
})
export class BoiteForm {
  private fb = inject(FormBuilder);
  private boiteService = inject(BoiteService);
  private router = inject(Router);

  boiteForm = this.fb.group({ // objet qui regroupe plusieurs champs de form
    nom: this.fb.nonNullable.control('', Validators.required),
    quantite: this.fb.nonNullable.control(0, [Validators.required, Validators.min(1)]),
    description: this.fb.nonNullable.control(''),
  });
  // Valeur initiale vide pour les strings, et null pour quantité
  // Champ obligatoire pour nom et quantite, avec un minimum pour quantité


  onSubmit(): void {
    if (this.boiteForm.invalid){
      return;
    }

    const formValue = this.boiteForm.getRawValue();
    const newBoite: Boite = {
      nom: formValue.nom,
      quantite: formValue.quantite,
      description: formValue.description,
    };


    this.boiteService.createBoite(newBoite).subscribe({
      next: () => {
        this.router.navigate(['/boites']); // pour aller vers la liste des boîtes à la création
      },
      error: (err) => {
        console.error('Erreur lors de la création de la boîte :', err);
      },
    });
  }
}
