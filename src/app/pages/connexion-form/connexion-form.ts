import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Router, RouterLink } from '@angular/router';
import { ConnexionService } from '../../services/connexion.service';
import { AuthService } from '../../services/auth.service';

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
    auth = inject(AuthService);

    formConnexion = this.formBuilder.group({
        username: this.formBuilder.nonNullable.control('', Validators.required),
        password: this.formBuilder.nonNullable.control('', Validators.required)
      });


    message = signal('');

    onSubmit() {
      if (this.formConnexion.invalid) {
        this.formConnexion.markAllAsTouched();
        this.message.set('Remplis les deux champs.');
        return;
      }


      this.connexionService.login(this.formConnexion.getRawValue()).subscribe({
        next: () => {
          this.auth.loggedIn();
          this.router.navigateByUrl('/accueil');
        },
        error : err => {
          if (err.status === 401) {
            this.message.set(`Username ou password incorrect`)
          }
        }
      });
    }

    onDeconnexion() {
      this.auth.loggedOut();
      this.router.navigateByUrl('/accueil');
    }
    
}

