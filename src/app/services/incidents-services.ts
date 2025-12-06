import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Incident } from '../models/incident';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class IncidentsServices {
  private apiURL='  http://localhost:3000/incidents'

  constructor(
    private http: HttpClient
  ) {
  }

  getAllIncidents(): Observable<Incident[]> {
    return this.http.get<Incident[]>(this.apiURL)
  }

  getIncidentById(id: number): Observable<Incident> {
    return this.http.get<Incident>(`${this.apiURL}/${id}`);

  }

  createIncident(newIncident: Incident): Observable<Incident>{
    return this.http.post<Incident>(this.apiURL, newIncident);
  }

  updateIncident(id: number, updatedIncident: Incident): Observable<Incident>{
    return this.http.patch<Incident>(`${this.apiURL}/${id}`, updatedIncident);
  }

  deleteIncident(id: number): Observable<Incident>{
    return this.http.delete<Incident>(`${this.apiURL}/${id}`)
  }
  
}
