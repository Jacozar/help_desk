import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators, ɵInternalFormsSharedModule, ReactiveFormsModule } from '@angular/forms';
import { CommunServices } from '../../services/commun-services';

@Component({
  selector: 'app-dispatcher',
  imports: [ɵInternalFormsSharedModule, ReactiveFormsModule],
  templateUrl: './dispatcher.html',
  styleUrl: './dispatcher.css',
})
export class Dispatcher implements OnInit {

  dispatcherForm!: FormGroup

  constructor(
    public communServices: CommunServices
  ) { }


  ngOnInit(): void {
    this.initForm();
  }

  initForm() {
    const incident = this.communServices.inciden();

    this.dispatcherForm = new FormGroup({
      priority: new FormControl(incident?.priority || '', Validators.required),
    });
  }

  onSubmit() {
    if (this.dispatcherForm.valid) {
      if (confirm('¿Está seguro de actualizar la incidencia?')) {
        const incident = this.communServices.inciden();
        if (incident) {
          const updatedIncident: any = { 
            ...incident, 
            priority: this.dispatcherForm.value.priority
          };
          this.communServices.updateIncident(updatedIncident);
        }
      }
    }
  }

}
