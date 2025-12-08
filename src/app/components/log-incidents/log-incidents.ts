import { Component, Input, OnInit } from '@angular/core'; // Importa Input y OnInit. Necesario para recibir datos y ciclo de vida
import { CommunServices } from '../../services/commun-services';

@Component({
  selector: 'app-log-incidents',
  imports: [],
  templateUrl: './log-incidents.html',
  styleUrl: './log-incidents.css',
})
export class LogIncidents implements OnInit{

  @Input() incidentId!: number; // Recibe el ID del incidente como entrada (se lo evcia su padre)

  constructor(
    public communServices: CommunServices
  ) {}

  ngOnInit(): void {
    if (this.incidentId) {
      this.communServices.loadLogIncidentsById(this.incidentId);
    }
  }

}
