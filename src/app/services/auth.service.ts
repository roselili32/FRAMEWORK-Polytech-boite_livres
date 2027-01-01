import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
    private isAuthenticated = sessionStorage.getItem('connecte') === 'oui';

    loggedIn() {
        sessionStorage.setItem('connecte', 'oui');
        this.isAuthenticated = true;
    }

    loggedOut() {
        sessionStorage.removeItem('connecte');
        this.isAuthenticated = false;
    }

    authenticated(): boolean {
        return this.isAuthenticated;
    }
}