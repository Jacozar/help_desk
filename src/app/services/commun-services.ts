import { computed, Injectable, signal } from '@angular/core';
import { IncidentsServices } from './incidents-services';
import { AuthServices } from './auth-services';
import { CustomerService } from './customers_services';
import { Incident } from '../models/incident';
import { Customer } from '../models/customer';
import { UserServices } from './user-services';
import { User } from '../models/user';
import { routes } from '../app.routes';
import { Router } from '@angular/router';
import { IncidentLog } from '../models/incident-log';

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
    private customerService: CustomerService,
    private authServices: AuthServices,
    private userServices: UserServices,
    private router: Router
  ) { }



  // Signals privados
  private _incidents = signal<Incident[]>([])
  private _incident = signal<Incident | null>(null)
  private _incidentLogs = signal<IncidentLog[]>([])

  private _loading = signal<boolean>(false)
  private _error = signal<string | null>(null)

  private _customer = signal<Customer | null>(null);
  private _user = signal<User | null>(null)

  private _dispatcher = signal<User | null>(null);
  private _resolutor = signal<User | null>(null);
  private _agent = signal<User | null>(null);

  private _dispatchers = signal<User[]>([]);
  private _agents = signal<User[]>([]);
  private _resolutors = signal<User[]>([])

  // Singals para uso de filters
  private _filterStatus = signal<string | null>(null)
  private _filterPriority = signal<string | null>(null)
  private _filterCategory = signal<string | null>(null)
  private _filterTerm = signal<string | null>(null)

  // Signal públicos
  public readonly incidents = this._incidents.asReadonly();
  public readonly inciden = this._incident.asReadonly();
  public readonly loading = this._loading.asReadonly();
  public readonly error = this._error.asReadonly();
  public readonly customer = this._customer.asReadonly();
  public readonly user = this._user.asReadonly();
  public readonly dispatcher = this._dispatcher.asReadonly();
  public readonly resolutor = this._resolutor.asReadonly();
  public readonly agent = this._agent.asReadonly();
  public readonly incidentLogs = this._incidentLogs.asReadonly();
  public readonly agents = this._agents.asReadonly();
  public readonly dispatchers = this._dispatchers.asReadonly();
  public readonly resolutors = this._resolutors.asReadonly();

  //signals de filtros
  public readonly filterStatus = this._filterStatus.asReadonly()
  public readonly filterPriority = this._filterPriority.asReadonly()
  public readonly filterCategory = this._filterCategory.asReadonly();
  public readonly filterTerm = this._filterTerm.asReadonly();

  // Computed
  public totalIncidents = computed(() => this._incidents().length)

  public openIncidents = computed(() => this._incidents().filter(i => i.status === 'abierto').length)
  public asignedIncidents = computed(() => this._incidents().filter(i => i.status === 'asignado').length)
  public inProgressIncidents = computed(() => this._incidents().filter(i => i.status === 'en_proceso').length)
  public solvedIncidents = computed(() => this._incidents().filter(i => i.status === 'resuelto').length)
  public closedIncidents = computed(() => this._incidents().filter(i => i.status === 'cerrado').length)

;

  // Computed para filtrado
  public filterIncidents = computed(() => {
    let filtered = this._incidents();

    let userId = this.authServices.userId();
    let role = this.authServices.userRole();

    switch (role) {
      case 'agent':
        if (userId) {
          filtered = filtered.filter(i => i.agent_id === userId);
        }
        break;
      /*       case 'dispatcher':
              if(userId) {
                filtered = filtered.filter(i => i.dispatcher_id === userId);
              }
              break; */
      case 'resolutor':
        if (userId) {
          filtered = filtered.filter(i => i.resolutor_id === userId);
        }
        break;
    }

    if (this._filterPriority()) {
      filtered = filtered.filter(i => i.priority === this._filterPriority())
    }

    if (this._filterCategory()) {
      filtered = filtered.filter(i => i.category === this._filterCategory())
    }

    if (this._filterStatus()) {
      filtered = filtered.filter(i => i.status === this._filterStatus())
    }

    if (this._filterTerm()) {
      filtered = filtered.filter(i =>
        i.title.toLowerCase().includes(this._filterTerm()!.toLowerCase()) ||
        i.descriptiont.toLowerCase().includes(this._filterTerm()!.toLowerCase())
      )
    }

    return filtered;
  });



  resetFilters() {
    this._filterPriority.set(null);
    this._filterStatus.set(null);
    this._filterCategory.set(null);
    this._filterTerm.set(null);
  }

  setFilterStatus(event: any) {
    const value = event.target.value;
    this._filterStatus.set(value);
  }

  setFilterPriority(event: any) {
    const value = event.target.value;
    this._filterPriority.set(value);
  }

  setFilterCategory(event: any) {
    const value = event.target.value;
    this._filterCategory.set(value);
  }

  setSearchTerm(event: any) {
    const value = event.target.value;
    this._filterTerm.set(value);
  }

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
    this._loading.set(true);
    this._error.set(null);
    this.loadLogIncidentsById(id);
    this.incidentService.getIncidentById(id).subscribe({
      next: (loadedIncident) => {
        this._incident.set(loadedIncident);
        this._loading.set(false);

        const customerId = loadedIncident.customer_id;
        this.loadCustomerById(customerId);

        const agentId = loadedIncident.agent_id;
        const dispatcherId = loadedIncident.dispatcher_id;
        const resolutorId = loadedIncident.resolutor_id;

        if (agentId) this.loadUserId(agentId);
        if (dispatcherId) this.loadUserId(dispatcherId);
        if (resolutorId) this.loadUserId(resolutorId);

      }
      , error: (err) => {
        this._error.set('Error al carga detalle de la incidencia');
        console.error('Error al cargar detalle de la incidencia', err);
        this._loading.set(false)
      }
    })

  }


  loadCustomerById(id: number) {
    this._customer.set(null);
    this._loading.set(true);
    this._error.set(null);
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

  loadUserId(id: number) {
    this._loading.set(true);
    this._error.set(null);
    this.userServices.getUserById(id).subscribe({
      next: (user) => {
        this._user.set(user);
        this._loading.set(false);

        switch (user.role) {
          case 'agent':
            this._agent.set(user);
            break

          case 'dispatcher':
            this._dispatcher.set(user);
            break

          case 'resolutor':
            this._resolutor.set(user);
            break
        }
      }
      , error: (err) => {
        this._error.set('Error cargando usuario');
        console.error('Error cargando usuario: ', err);
        this._loading.set(false);
      }
    })
  }

  loadUsers() {
    this._loading.set(true);
    this._error.set(null);

    this.userServices.getAllUsers().subscribe({
      next: users => { 
        const resolutors = users.filter(u=>u.role==='resolutor')
        this._resolutors.set(resolutors)

        const agents = users.filter(u=>u.role==='agent')
        this._agents.set(agents)

        const dispatchers = users.filter(u=>u.role==='dispatcher')
        this._dispatchers.set(dispatchers)


      }


      ,error: (err) => {
         this._error.set('Error cargando usuarios');
        console.error('Error cargando usuarios: ', err);
        this._loading.set(false);
      }

    })



  }
  
 


  createIncident(newIncident: Incident) {
    this._loading.set(true);
    this._error.set(null);


    this.incidentService.createIncident(newIncident).subscribe({
      next: (response) => {
        this._incidents.update(incidents => [...incidents, response]);
        this._loading.set(false);
        this.createNewIncidentLog(response);

        this.router.navigate(['/incidents']);
      }
      , error: (err) => {
        this._error.set('Error cargando usuario');
        console.error('Error cargando usuario: ', err);
        this._loading.set(false);
      }
    })
  }

  // revisar 1000 veces
  // Este es el método más importante de todo el código
  // entenderlo muy bien

  createNewIncidentLog(currentIncident: Incident) {

    this._loading.set(true)
    this._error.set(null)

    const userId = this.authServices.userId()
    const commentRole = this.authServices.userRole()

    if (!userId) {
      this._error.set('No hay usuario autenticado');
      this._loading.set(false);
      return;
    }


    // Método MUY IMPORTANTE entenderlo MUY BIEN
    // Cargar usuario y esperar a que termine antes de crear el log
    this.userServices.getUserById(userId).subscribe({ // imprescindible suscribirse
      next: (user) => {
        const commentUser = user.email;

        // Mucho cuidado con esta construcción
        const newLogEntry = {
          incident_id: currentIncident.id!,
          title: currentIncident.title,
          descriptiont: currentIncident.descriptiont,
          status: currentIncident.status,
          category: currentIncident.category,
          customer_id: currentIncident.customer_id,
          agent_id: currentIncident.agent_id,
          dispatcher_id: currentIncident.dispatcher_id,
          resolutor_id: currentIncident.resolutor_id,
          priority: currentIncident.priority,
          date_time: new Date().toISOString(),
          comments: 'Nueva incidencia abierta',
          id_user_comment: this.authServices.userMail() || '',
          id_role_comment: this.authServices.userRole() || ''
        };

        this.incidentService.createIncidentLog(newLogEntry).subscribe({
          next: (response) => {

            this._loading.set(false);
          }

          , error: (err) => {
            this._error.set('Error cargando incidencia en el histórico');
            console.error('Error cargando incidencia en el histórico: ', err);
            this._loading.set(false);
          }
        })
      },
      error: (err) => {
        this._error.set('Error cargando usuario para el log');
        console.error('Error cargando usuario para el log: ', err);
        this._loading.set(false);
      }
    });

  }

  loadLogIncidentsById(id: number) {

    this._loading.set(true);
    this._error.set(null);
    this.incidentService.getAllLogIncidentsById(id).subscribe({
      next: (loadedIncidents) => {

        this._incidentLogs.set(loadedIncidents);
        this._loading.set(false)
      }
      , error: (err) => {
        this._error.set('Error cargando histórico de la incidencia');
        this._loading.set(false)
      }

    })
  }

  updateIncident(updatedIncident: Incident) {
    this._loading.set(true);
    this._error.set(null);
    console.log("solicitada actualiación",updatedIncident)
    this.incidentService.updateIncident(updatedIncident.id!, updatedIncident).subscribe({
      next: response => {
        this._incidents.update(incidents =>
          incidents.map(inc => inc.id === response.id ? response : inc) // linea de codigo CLAVEEEEEE
        );
        this._incident.set(response);
        this._loading.set(false);
        console.log('Lo que mandamos al log cuando actualizamos una incidencia : ', response);



        // IMPORTANTE
        // esto no es correcto
        this.createNewIncidentLog(response);

      }
      , error: err => {
        this._error.set('Error actualizando la incidencia');
        this._loading.set(false);
        console.error('Error actualizando la incidencia:', err);
      }
    })

  }

  addNewComment(newLogEntry: IncidentLog) {
    this._loading.set(true);
    this._error.set(null);

    // Añadir fecha y hora actual
    const logEntryWithDate = {
      ...newLogEntry,
      date_time: new Date().toISOString()
    };

    this.incidentService.createIncidentLog(logEntryWithDate).subscribe({
      next: (response) => {
        this._loading.set(false);
        // Recargar los logs de la incidencia
        if (newLogEntry.incident_id) {
          this.loadLogIncidentsById(newLogEntry.incident_id);
        }
      },
      error: (err) => {
        this._error.set('Error añadiendo comentario');
        this._loading.set(false);
        console.error('Error añadiendo comentario:', err);
      }
    });
  }


  updateIncidentLog(currentIncident: Incident, newComments: string) {

    this._loading.set(true)
    this._error.set(null)

    const newIncidentLog = {
      incident_id: currentIncident.id!,
      title: currentIncident.title,
      descriptiont: currentIncident.descriptiont,
      status: currentIncident.status,
      category: currentIncident.category,
      customer_id: currentIncident.customer_id,
      agent_id: currentIncident.agent_id,
      dispatcher_id: currentIncident.dispatcher_id,
      resolutor_id: currentIncident.resolutor_id,
      priority: currentIncident.priority,
      date_time: new Date().toISOString(),
      comments: newComments,
      id_user_comment: this.authServices.userMail() || '',
      id_role_comment: this.authServices.userRole() || ''
    }


    this.incidentService.createIncidentLog(newIncidentLog).subscribe({
      next: (response) => {
        this._incidentLogs.update(incidentsLog => [...incidentsLog, response])
        this._loading.set(false);
      }
      , error: (err) => {
        this._error.set('Error añadiendo actualización al histórico');
        this._loading.set(false);
        console.error('Error añadiendo actualización al histórico:', err);
      }
    })
  }




}
