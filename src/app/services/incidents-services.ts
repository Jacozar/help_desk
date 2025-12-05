import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class IncidentsServices {
  apiURL='  http://localhost:3000/incidents'

  constructor(
    private http: HttpClient
  ) {
  }

  getAllIncidents(): Observable<Inci {

  }

  getIncidentById() {

  }
  
}
