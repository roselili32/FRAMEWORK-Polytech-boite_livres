import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CoordonneesService } from '../../services/coordonnees.service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { Coordonnees } from '../../models/coordonnees';
import { BoiteService } from '../../services/boite.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-coordonnees-form',
  imports: [MatFormFieldModule, MatInputModule, MatButtonModule, ReactiveFormsModule, RouterLink, MatSelectModule],
  templateUrl: './coordonnees-form.html',
  styleUrl: './coordonnees-form.css',
})
export class CoordonneesForm {
  //coordonneesCreated = output<Coordonnees>();
  coordonneesService = inject(CoordonneesService);

  private formBuilder = inject(FormBuilder);
  private router = inject(Router);
  private boiteService = inject(BoiteService);
  auth = inject(AuthService);


  boites = toSignal(this.boiteService.getAll(), { initialValue: [] });
  

  formCoordonnees = this.formBuilder.group({
      latitude: this.formBuilder.nonNullable.control('', Validators.required),
      longitude: this.formBuilder.nonNullable.control('', Validators.required),
      boiteId: this.formBuilder.control<number | null>(null, Validators.required),
    });

  

  onSubmit() {
    const { latitude, longitude, boiteId } = this.formCoordonnees.getRawValue();

    if (this.formCoordonnees.invalid || boiteId==null) {
      this.formCoordonnees.markAllAsTouched();
      return;
    }


    const coordonnees: Coordonnees = { latitude, longitude, boiteId };
    
      this.coordonneesService.create(coordonnees).subscribe({
        next: () => this.router.navigateByUrl('/accueil'),
        error: err => console.error('Erreur', err)
      });
    }
}
