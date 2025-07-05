import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment.development';
import { Observable } from 'rxjs';
import { Ouvrier } from '../../models/ouvrier';

@Injectable({
  providedIn: 'root'
})
export class OuvrierService {

  private apiUrl = `${environment.apiUrl}/api/ouvriers`;

  constructor(private http: HttpClient) { }

  getOuvriers(): Observable<Ouvrier[]> {
    return this.http.get<Ouvrier[]>(`${this.apiUrl}/all`);
  }

  getOuvrierById(id: number): Observable<Ouvrier> {
    return this.http.get<Ouvrier>(`${this.apiUrl}/${id}`);
  }

  createOuvrier(Ouvrier: Ouvrier): Observable<Ouvrier> {
    return this.http.post<Ouvrier>(`${this.apiUrl}`, Ouvrier);
  }

  updateOuvrier(id: number, Ouvrier: Ouvrier): Observable<Ouvrier> {
    return this.http.put<Ouvrier>(`${this.apiUrl}/update/${id}`, Ouvrier);
  }

  deleteOuvrier(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

}
