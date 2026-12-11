import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';    
import { Observable } from 'rxjs';
import { Utilisateur } from '../models/utilisateur';

@Injectable({ providedIn: 'root' })
export class ReservationService {
  private http = inject(HttpClient);
  private url = '/api/reservation';

  getAll(): Observable<Reservation[]> {
    return this.http.get<Reservation[]>(this.url);
  }

    getById(id: number): Observable<Reservation> {
    return this.http.get<Reservation>(`${this.url}/${id}`);
  }

  create(revervation: Reservation): Observable<Reservation> {
    return this.http.post<Reservation>(this.url, revervation);
  }

  update(id: number, revervation: Reservation): Observable<Reservation> {
    return this.http.put<Reservation>(`${this.url}/${id}`, revervation);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}