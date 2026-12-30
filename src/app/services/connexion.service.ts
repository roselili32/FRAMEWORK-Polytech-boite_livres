import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Boite } from '../models/boite';
import { Connexion } from '../models/connexion';

@Injectable({ providedIn: 'root' })
export class ConnexionService {
  private http = inject(HttpClient);
  private apiUrl = '/api/connexion';


  getById(id: number): Observable<Boite> {
    return this.http.get<Boite>(`${this.apiUrl}/${id}`);
  }

  login(request : Connexion): Observable<void> {
    return this.http.post<void>(this.apiUrl,request);
  }

}