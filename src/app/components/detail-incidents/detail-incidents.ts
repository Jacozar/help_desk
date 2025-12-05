import { Component, OnInit, signal } from '@angular/core';
import { AuthServices } from '../../services/auth-services';
import { IncidentsServices } from '../../services/incidents-services';
import { ActivatedRoute } from '@angular/router';
import { Incident } from '../../models/incident';
import { CustomerService } from '../../services/customers_services';
import { Customer } from '../../models/customer';

@Component({
  selector: 'app-detail-incidents',
  imports: [],
  templateUrl: './detail-incidents.html',
  styleUrl: './detail-incidents.css',
})
export class DetailIncidents implements OnInit {

  
  constructor (
    private authService: AuthServices,
    private incidentService: IncidentsServices,
    private activatedRoute: ActivatedRoute,
    private customerService: CustomerService

  ) {}

  private _incident = signal<Incident | null>(null);
  private _loading = signal<boolean>(false);
  private _error = signal<string | null>(null);
  private _customer = signal<Customer | null>(null);

  public readonly incident = this._incident.asReadonly();
  public readonly loading = this._loading.asReadonly();
  public readonly error = this._error.asReadonly();
  public readonly customer = this._customer.asReadonly();


  ngOnInit(): void {
    const id = Number(this.activatedRoute.snapshot.paramMap.get('id'));
    this.loadIncidentById(id);
  }

  loadIncidentById(id: number) {
    this.incidentService.getIncidentById(id).subscribe({
      next: (loadedIncident) => {
        this._incident.set(loadedIncident);
        this._loading.set(false);

        const customerId = loadedIncident.customer_id;
        this.loadCustomerById(customerId);
      }
      ,error:(err) => {
        this._error.set('Error al carga detalle de la incidencia');
        console.error('Error al cargar detalle de la incidencia', err);
        this._loading.set(false)
      }
    })
  }

  loadCustomerById(id: number) {
    this.customerService.getCustomerById(id).subscribe({
      next: (loadedCustomer) => {
        this._customer.set(loadedCustomer);
        this._loading.set(false);
      }
      ,error: (err) => {
        this._error.set('Error al carga detalle del cliente');
        console.error('Error al cargar detalle del cliente', err);
        this._loading.set(false)
      }
    })
  }

}
