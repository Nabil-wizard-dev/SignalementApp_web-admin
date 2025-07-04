import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment.development';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Signalement } from '../../models/signalement';

@Injectable({
  providedIn: 'root'
})
export class SignalementService {
  private apiUrl = `${environment.apiUrl}/api/signalements`;

  constructor(private http: HttpClient) { }

  getSignalements(): Observable<Signalement[]> {
    return this.http.get<Signalement[]>(`${this.apiUrl}/all`);
  }

  getSignalementById(id: number): Observable<Signalement> {
    return this.http.get<Signalement>(`${this.apiUrl}/${id}`);
  }

  createSignalement(signalement: Signalement): Observable<Signalement> {
    return this.http.post<Signalement>(`${this.apiUrl}`, signalement);
  }

  updateSignalement(id: number, signalement: Signalement): Observable<Signalement> {
    return this.http.put<Signalement>(`${this.apiUrl}/update/${id}`, signalement);
  }

  deleteSignalement(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }


  // recuperer l'adresse par defaut
  reverseGeocode(lat: number, lon: number) {
    const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`;
    return this.http.get(url);
  }
}