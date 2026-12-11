import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Coordonnees } from '../models/coordonnees';


@Injectable ({
    providedIn : 'root'
})

export class CoordonneesService {
    private apiUrl = 'http://localhost:8080/coordonnees';
    private http = inject(HttpClient);

    getCoordonnees(): Observable<Coordonnees[]>{
        return this.http.get<Coordonnees[]>(this.apiUrl)
    }

    getCoordonneesId(): Observable<Coordonnees[]>{
        return this.http.get<Coordonnees[]>('${this.apiUrl}/${id}')
    }

    createCoordonnees(coordonnees : Coordonnees): Observable<Coordonnees>{
        return this.http.post<Coordonnees>(this.apiUrl, coordonnees);
    }

    updateCoordonnees(id : Number, coordonnees : Coordonnees): Observable<Coordonnees>{
        return this.http.put<Coordonnees>('${this.apiUrl}/${id}', coordonnees);
    }

    deleteCoordonnees(id : Number) : Observable<void>{
        return this.http.delete<void>('${this.apiUrl}/${id}');
    }
}