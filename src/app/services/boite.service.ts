import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Boite } from '../models/boite.model';

@Injectable({
  providedIn: 'root',
})

export class BoiteService {
  private apiUrl = 'http://localhost:8080/boite';
  private http = inject(HttpClient);

  getBoites(): Observable<Boite[]> {
    return this.http.get<Boite[]>(this.apiUrl);
  }

  getBoiteId(id: number): Observable<Boite> {
    return this.http.get<Boite[]>(`${this.apiUrl}/${id}`);
  }

  createBoite(boite: Boite): Observable<Boite> {
    return this.http.post<Boite>(this.apiUrl, boite);
  }

  deleteBoite(boite: Boite): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${boite.id}`);
  }

  updateBoite(boite: Boite): Observable<Boite> {
    return this.http.put<Boite>(`${this.apiUrl}/${boite.id}`, boite);
  }
}