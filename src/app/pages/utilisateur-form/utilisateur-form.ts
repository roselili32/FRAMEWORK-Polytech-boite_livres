import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { UtilisateurService } from '../../services/utilisateur.service';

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

  id: number | null = null;        // null = création, sinon = modification
  erreur = signal('');

  form = this.fb.nonNullable.group({
    nom: ['', Validators.required],
    prenom: ['', Validators.required],
    mail: ['', [Validators.required, Validators.email]],
    username: ['', Validators.required],
    password: ['', Validators.required],
  });

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      // Mode modification : on pré-remplit le formulaire
      this.id = Number(id);
      this.utilisateurService.getById(this.id).subscribe(u => this.form.patchValue(u));
    }
  }

  enregistrer() {
    if (this.form.invalid) {
      this.form.markAllAsTouched(); // affiche les erreurs sous les champs
      return;
    }
    const utilisateur = this.form.getRawValue();
    const requete = this.id
      ? this.utilisateurService.update(this.id, utilisateur)
      : this.utilisateurService.create(utilisateur);

    requete.subscribe({
      next: () => this.router.navigate(['/utilisateurs']),
      error: err => this.erreur.set(err.error?.message ?? 'Erreur ' + err.status)
    });
  }
}