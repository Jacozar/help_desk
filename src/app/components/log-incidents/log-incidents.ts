import { Component, Input, OnInit, OnChanges, SimpleChanges } from '@angular/core'; // Importa Input, OnInit y OnChanges
import { CommunServices } from '../../services/commun-services';

@Component({
  selector: 'app-log-incidents',
  imports: [],
  templateUrl: './log-incidents.html',
  styleUrl: './log-incidents.css',
})
export class LogIncidents implements OnInit, OnChanges {

  @Input() incidentId!: number; // Recibe el ID del incidente como entrada (se lo evcia su padre)

  constructor(
    public communServices: CommunServices
  ) { }

  ngOnInit(): void {
    if (this.incidentId) {
      this.communServices.loadLogIncidentsById(this.incidentId);
    }
  }

  ngOnChanges(changes: SimpleChanges): void { // Se ejecuta cada vez que cambia un @Input()
    // Se ejecuta cada vez que cambia un @Input()
    if (changes['incidentId'] && !changes['incidentId'].firstChange) { // Verifica si el cambio es en incidentId y no es la primera vez
      
      // Solo recarga si el ID cambió y no es la primera vez (primera vez ya lo maneja ngOnInit)
      if (this.incidentId) {
        this.communServices.loadLogIncidentsById(this.incidentId);
      }
    }
  }

}
