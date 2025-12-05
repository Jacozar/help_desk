import { computed, Injectable, signal } from '@angular/core';
import { IncidentsServices } from './incidents-services';
import { AuthServices } from './auth-services';
import { CustomerService } from './customers_services';
import { Incident } from '../models/incident';
import { Customer } from '../models/customer';

@Injectable({
  providedIn: 'root',
})
// *****************************************************************************
// Este servicio centraliza la gestión del estado compartido entre componentes,
// como la lista de incidencias, el detalle de una incidencia seleccionada,
// la información del cliente asociado y los estados de carga y error.
// Proporciona métodos para cargar y actualizar estos datos utilizando
// los servicios específicos de incidencias, autenticación y clientes.
// Al utilizar signals y computeds, permite una gestión reactiva del estado
// que facilita la actualización automática de la interfaz de usuario
// cuando los datos cambian.
// *****************************************************************************

export class CommunServices {

  constructor(
    private incidentService: IncidentsServices,
    private customerService: CustomerService
  ) { }


  // Signals privados
  private _incidents = signal<Incident[]>([])
  private _incident = signal<Incident | null>(null)
  private _loading = signal<boolean>(false)
  private _error = signal<string | null>(null)
  private _customer = signal<Customer | null>(null);

  // Signal públicos
  public readonly incidents = this._incidents.asReadonly();
  public readonly inciden = this._incident.asReadonly();
  public readonly loading = this._loading.asReadonly();
  public readonly error = this._error.asReadonly();
  public readonly customer = this._customer.asReadonly();

  // Computed
  public totalIncidents = computed(() => this._incidents().length)



  loadIncidents() {
    this._loading.set(false);
    this._error.set(null);

    this.incidentService.getAllIncidents().subscribe({
      next: (loadedIncidents) => {
        this._incidents.set(loadedIncidents);
        this._loading.set(false)
      }
      , error: (err) => {
        this._error.set('Error cargando incidencias');
        this._loading.set(false);
        console.error('Error cargando incidencias', err);
      }
    })
  }

  loadIncidentById(id: number) {
    this.incidentService.getIncidentById(id).subscribe({
      next: (loadedIncident) => {
        this._incident.set(loadedIncident);
        this._loading.set(false);

        const customerId = loadedIncident.customer_id;
        this.loadCustomerById(customerId);
      }
      , error: (err) => {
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
      , error: (err) => {
        this._error.set('Error al carga detalle del cliente');
        console.error('Error al cargar detalle del cliente', err);
        this._loading.set(false)
      }
    })
  }


}
