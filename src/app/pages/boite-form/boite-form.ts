import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Boite } from '../../models/boite';
import { BoiteService } from '../../services/boite.service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { CoordonneesService } from '../../services/coordonnees.service';
import { Coordonnees } from '../../models/coordonnees';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-boite-form',
  imports: [MatFormFieldModule, MatInputModule, MatButtonModule, ReactiveFormsModule, RouterLink, MatSelectModule],
  templateUrl: './boite-form.html',
  styleUrl: './boite-form.css',
})
export class BoiteForm {
  private fb = inject(FormBuilder);
  private boiteService = inject(BoiteService);
  private coordonneesService = inject(CoordonneesService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  boiteForm = this.fb.group({
    nom: this.fb.nonNullable.control('', Validators.required),
    quantite: this.fb.nonNullable.control(0, [Validators.required, Validators.min(1)]),
    description: this.fb.nonNullable.control(''),
    latitude: this.fb.nonNullable.control('', Validators.required),
    longitude: this.fb.nonNullable.control('', Validators.required),
  });
  // Valeur initiale vide pour les strings, et null pour quantité
  // Champ obligatoire pour nom et quantite, avec un minimum pour quantité

  id: number = 0; 
  erreur = signal('');


  private params = toSignal(this.route.paramMap);  // voir CM2 frontend page "Reactive Route Parameters"
  boiteId = computed(() => this.params()?.get('id') ?? '');
  coordonneesId : number = 0;

  ngOnInit() {
    if (this.boiteId() != '') { //on vérifie s'il y a un id dans l'URL, ce qui veut dire que c'est une modification
      this.id = Number(this.boiteId());

      this.boiteService.getById(this.id).subscribe(utilisateur => {
        this.boiteForm.controls.nom.setValue(utilisateur.nom);
        this.boiteForm.controls.quantite.setValue(utilisateur.quantite);
        this.boiteForm.controls.description.setValue(utilisateur.description);
      });
    }
    this.coordonneesService.getAll().subscribe(liste => {
    for (let coordonnees of liste) { // boucle pour obtenir la latitude et longitude de la boite
      if (coordonnees.boiteId == this.id) {
        this.coordonneesId = coordonnees.id!;
        this.boiteForm.controls.latitude.setValue(coordonnees.latitude);
        this.boiteForm.controls.longitude.setValue(coordonnees.longitude);
      }
    }
  });
  }

  onSubmit(): void {
    if (this.boiteForm.invalid){
      return;
    }

    const { nom, quantite, description, latitude, longitude } = this.boiteForm.getRawValue();

    if (this.id == 0) {
    this.boiteService.create({ nom, quantite, description }).subscribe({
      next: boite => {
        this.coordonneesService
          .create({ latitude, longitude, boiteId: boite.id! })
          .subscribe({
            next: () => this.router.navigate(['/boites']),
            error: err => console.error('Erreur coordonnées :', err),
          });
      },
      error: err => console.error('Erreur boîte :', err),
    });
  } else {
    this.boiteService.update(this.id, { nom, quantite, description }).subscribe({
      next: boite => {
        this.coordonneesService
          .update(this.id, {latitude, longitude, boiteId: boite.id! })
          .subscribe({
            next: () => this.router.navigate(['/boites']),
            error: err => console.error('Erreur coordonnées :', err),
          });
      },
      error: err => console.error('Erreur boîte :', err),
    });
  }
}
}

