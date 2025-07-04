import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';
import { Utilisateur } from '../../models/utilisateur';

@Injectable({
  providedIn: 'root'
})
export class AuthentificationService {

  private apiUrl = `${environment.apiUrl}/api/auth`;
  
  constructor(private http: HttpClient) { }

  register(Utilisateur: any): Observable<Utilisateur[]> {
    return this.http.post<Utilisateur[]>(`${this.apiUrl}/register`, Utilisateur);
  }

  authentificate(utilisateur: any): Observable<Utilisateur> {
    return this.http.post<Utilisateur>(`${this.apiUrl}/login`, utilisateur);
  }


  private tokenKey = 'authToken';

  // Enregistrer le token
  saveToken(token: string): void {
    localStorage.setItem(this.tokenKey, token);
  }

  // Récupérer le token
  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  // Vérifier si l'utilisateur est connecté
  isLoggedIn(): boolean {
    return !!this.getToken();
    // return !!localStorage.getItem('token');
  }

  // Déconnexion (supprimer le token)
  logout(): void {
    localStorage.removeItem(this.tokenKey);
  }
}
