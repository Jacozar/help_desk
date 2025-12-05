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
  
}
