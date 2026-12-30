import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Router, RouterLink } from '@angular/router';
import { ConnexionService } from '../../services/connexion.service';

@Component({
  selector: 'app-connexion-form',
  imports: [MatFormFieldModule, MatInputModule, MatButtonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './connexion-form.html',
  styleUrl: './connexion-form.css',
})
export class ConnexionForm {

    private formBuilder = inject(FormBuilder);
    private connexionService = inject(ConnexionService);
    private router = inject(Router);

    formConnexion = this.formBuilder.group({
        username: this.formBuilder.nonNullable.control('', Validators.required),
        password: this.formBuilder.nonNullable.control('', Validators.required)
      });

    /* onSubmit() : void {
      if (this.formConnexion.invalid){
        return;
      }
      const request = this.formConnexion.getRawValue();
      this.connexionService.login(request).subscribe({
      next: () => console.log('Connecté'),
      //error: () => this.erreur.set('La connexion a échoué.'),
    });
    } */

    message = signal('');

    onSubmit() {
      if (this.formConnexion.invalid) {
        this.formConnexion.markAllAsTouched();
        this.message.set('Remplis les deux champs.');
        return;
      }

      //this.message.set('Connexion en cours...');

      this.connexionService.login(this.formConnexion.getRawValue()).subscribe({
        next: () => this.message.set(`Connecté`),
        error : err => {
          if (err.status === 401) {
            this.message.set(`Username ou password incorrect`)
          }
        }
      });
    }
}
