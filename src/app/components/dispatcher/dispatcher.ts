import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators, ɵInternalFormsSharedModule, ReactiveFormsModule } from '@angular/forms';
import { CommunServices } from '../../services/commun-services';
import { AuthServices } from '../../services/auth-services';

@Component({
  selector: 'app-dispatcher',
  imports: [ɵInternalFormsSharedModule, ReactiveFormsModule],
  templateUrl: './dispatcher.html',
  styleUrl: './dispatcher.css',
})
export class Dispatcher implements OnInit {

  dispatcherForm!: FormGroup

  constructor(
    public communServices: CommunServices,
    private authServices: AuthServices
  ) { }


  ngOnInit(): void {
    this.initForm();
  }

  initForm() {
    const incident = this.communServices.inciden();

    this.dispatcherForm = new FormGroup({
      priority: new FormControl(incident?.priority || '', Validators.required),
      comments: new FormControl(incident?.comments || '', Validators.required)
    });
  }

  onSubmit() {
    if (this.dispatcherForm.valid) {
      if (confirm('¿Está seguro de actualizar la incidencia?')) {
        let currentIncident = this.communServices.inciden();
        if (currentIncident) {
          // Actualizar la incidencia con la nueva prioridad
          const updatedIncident = {
            ...currentIncident,
            priority: this.dispatcherForm.value.priority
          };
          this.communServices.updateIncident(updatedIncident);
          const newLogEntry = {
            incident_id: currentIncident.id,
            title: currentIncident.title,
            descriptiont: currentIncident.descriptiont,
            status: currentIncident.status,
            category: currentIncident.category,
            customer_id: currentIncident.customer_id,
            agent_id: currentIncident.agent_id,
            dispatcher_id: this.authServices.userId()  ,
            resolutor_id: currentIncident.resolutor_id,
            priority: this.dispatcherForm.value.priority,
            date_time: new Date().toISOString(),
            comments: this.dispatcherForm.value.comments,
            id_user_comment: this.authServices.userMail() || '',
            id_role_comment: this.authServices.userRole() || ''
          };
          //this.communServices.createNewIncidentLog(newLogEntry);
        
        }
      }
    }
  }
}
