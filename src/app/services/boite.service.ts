import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Boite } from '../models/boite';

@Injectable({ providedIn: 'root' })
export class BoiteService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/boite';

  getAll(): Observable<Boite[]> {
    return this.http.get<Boite[]>(this.apiUrl);
  }

  getById(id: number): Observable<Boite> {
    return this.http.get<Boite>(`${this.apiUrl}/${id}`);
  }

  getNomBoite(): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/noms`);
  }

  create(boite: Boite): Observable<Boite> {
    return this.http.post<Boite>(this.apiUrl, boite);
  }

  update(id: number, boite: Boite): Observable<Boite> {
    return this.http.put<Boite>(`${this.apiUrl}/${id}`, boite);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}