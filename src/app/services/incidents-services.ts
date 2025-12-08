import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Incident } from '../models/incident';
import { Observable } from 'rxjs';
import { IncidentLog } from '../models/incident-log';

@Injectable({
  providedIn: 'root',
})
export class IncidentsServices {
  private apiURL = '  http://localhost:3000/incidents'
  private logURL = 'http://localhost:3000/incidents_log'

  constructor(
    private http: HttpClient
  ) {
  }

  getAllIncidents(): Observable<Incident[]> {
    return this.http.get<Incident[]>(this.apiURL)
  }

  getAllLogIncidentsById(incident_id: number): Observable<IncidentLog[]> {
    return this.http.get<IncidentLog[]>(`${this.logURL}?incident_id=${incident_id}`) // MUY IMPORTANTE: así es como se debe hacer la consulta correcta
  }

  getIncidentById(id: number): Observable<Incident> {
    return this.http.get<Incident>(`${this.apiURL}/${id}`);

  }

  createIncident(newIncident: Incident): Observable<Incident> { // cuando creaamos una nueva indicencia, debe añadirla a la tabla log
    return this.http.post<Incident>(this.apiURL, newIncident);
  }

  createIncidentLog(newLogEntry: IncidentLog): Observable<IncidentLog> { // cuando creaamos una nueva indicencia, debe añadirla a la tabla log
    return this.http.post<IncidentLog>(this.logURL, newLogEntry);
  }

  updateIncident(id: number, updatedIncident: Incident): Observable<Incident> {
    return this.http.patch<Incident>(`${this.apiURL}/${id}`, updatedIncident);
  }

  deleteIncident(id: number): Observable<Incident> {
    return this.http.delete<Incident>(`${this.apiURL}/${id}`)
  }

}
