import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { UtilisateurService } from '../../services/utilisateur.service';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-utilisateur-form',
  imports: [ReactiveFormsModule, RouterLink, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './utilisateur-form.html',
  styleUrl: './utilisateur-form.css'
})
export class UtilisateurForm implements OnInit {
  private utilisateurService = inject(UtilisateurService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private fb = inject(FormBuilder);

  id: number = 0; 
  erreur = signal('');

  form = this.fb.nonNullable.group({
    nom: ['', Validators.required],
    prenom: ['', Validators.required],
    mail: ['', [Validators.required, Validators.email]],
    username: ['', Validators.required],
    password: ['', Validators.required],
  });

  private params = toSignal(this.route.paramMap);  // voir CM2 frontend page "Reactive Route Parameters"
  utilisateurId = computed(() => this.params()?.get('id') ?? '');

  ngOnInit() {
    if (this.utilisateurId() != '') { //on vérifie s'il y a un id dans l'URL, ce qui veut dire que c'est une modification
      this.id = Number(this.utilisateurId());

      this.utilisateurService.getById(this.id).subscribe(utilisateur => {
        this.form.controls.nom.setValue(utilisateur.nom);
        this.form.controls.prenom.setValue(utilisateur.prenom);
        this.form.controls.mail.setValue(utilisateur.mail);
        this.form.controls.username.setValue(utilisateur.username);
        this.form.controls.password.setValue(utilisateur.password);
      });
    }
  }

  onSubmit(): void {
  if (this.form.invalid) {
    return;
  }

  const { nom, prenom, mail, username, password } = this.form.getRawValue();

  if (this.id == 0) {
    this.utilisateurService.create({ nom, prenom, mail, username, password }).subscribe({
      next: () => this.router.navigate(['/utilisateurs']),
      error: err => console.error('Erreur ajout :', err),
    });
  } else {
    this.utilisateurService.update(this.id, { nom, prenom, mail, username, password }).subscribe({
      next: () => this.router.navigate(['/utilisateurs']),
      error: err => console.error('Erreur modification :', err),
    });
  }
}
}