import { Component, computed, OnInit, signal } from '@angular/core';
import { IncidentsServices } from '../../services/incidents-services';
import { AuthServices } from '../../services/auth-services';
import { Incident } from '../../models/incident';

@Component({
  selector: 'app-list-incidents',
  imports: [],
  templateUrl: './list-incidents.html',
  styleUrl: './list-incidents.css',
})
export class ListIncidents implements OnInit {

  constructor(
    public incidentService: IncidentsServices,
    private authService: AuthServices

  ) { }

  // Signals privados
  _incidents = signal<Incident[]>([])
  _incident = signal<Incident | null>(null)
  _loading = signal<boolean>(false)
  _error = signal<string | null>(null)

  // Signal públicos
  public readonly incidents = this._incidents.asReadonly();
  public readonly inciden = this._incident.asReadonly();
  public readonly loading = this._loading.asReadonly();
  public readonly error = this._error.asReadonly();

  // Computed
  public totalIncidents =computed(()=>this._incidents().length)



  loadIncidents() {
    this._loading.set(false);
    this._error.set(null);

    this.incidentService.getAllIncidents().subscribe({
      next: (loadedIncidents) => {
        this._incidents.set(loadedIncidents);
        this._loading.set(false)
      }
      ,error: (err) => {
        this._error.set('Error cargando incidencias');
        this._loading.set(false);
        console.error('Error cargando incidencias', err);
      }
    })
  }








  ngOnInit(): void {
    this.loadIncidents();
  }

}
