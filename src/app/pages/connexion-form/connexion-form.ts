import { Component, inject } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-connexion-form',
  imports: [MatFormFieldModule, MatInputModule, MatButtonModule, ReactiveFormsModule],
  templateUrl: './connexion-form.html',
  styleUrl: './connexion-form.css',
})
export class ConnexionForm {

    private fb = inject(FormBuilder);

    formConnexion = this.fb.group({
        username: ['', Validators.required],
        password: ['', Validators.required]
      });

    connecter(){
      ;
    }
}
