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
      comments: new FormControl(incident?.comments || '', Validators.required),
      status: new FormControl(incident?.status || '', Validators.required),
      resolutor_id: new FormControl(incident?.resolutor_id || '', Validators.required),
      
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
            priority: this.dispatcherForm.value.priority,
            status: this.dispatcherForm.value.status,
            dispatcher_id: this.authServices.userId()!,
            resolutor_id: this.dispatcherForm.value.resolutor_id


          };
          this.communServices.updateIncident(updatedIncident);
          this.communServices.updateIncidentLog(updatedIncident,this.dispatcherForm.value.comments)
          
        }
      }
    }
  }
}
