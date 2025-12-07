import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommunServices } from '../../services/commun-services';
import { Router } from '@angular/router';
import { authGuard } from '../../guards/auth-guard';
import { AuthServices } from '../../services/auth-services';

@Component({
  selector: 'app-create-incident',
  imports: [ReactiveFormsModule],
  templateUrl: './create-incident.html',
  styleUrl: './create-incident.css',
})
export class CreateIncident implements OnInit{

  public incidentForm!: FormGroup

  constructor(
    public communServices: CommunServices,
    private authServices: AuthServices,
    private router: Router
  ){}

  ngOnInit(): void {
    this.initForm();
    this.incidentForm.get('customer_id')?.valueChanges.subscribe(customerId=>{
      this.communServices.loadCustomerById(this.incidentForm.get('customer_id')?.value);
    })
  }

  initForm() {
    this.incidentForm = new FormGroup({

      title: new FormControl('',[Validators.required, Validators.minLength(5)]),
      description: new FormControl('',[Validators.required, Validators.minLength(5)]),
      status: new FormControl('abierto'),
      category: new FormControl('',[Validators.required]),
      customer_id: new FormControl('',[Validators.required]),
      priority: new FormControl('',[Validators.required]),
      date_time: new FormControl(new Date().toISOString()),
      agent_id: new FormControl(this.authServices.userId()),
      dispatcher_id: new FormControl(''),
      resolutor_id: new FormControl('')
    })

  }

  onSubmit() {
    if(this.incidentForm.valid) {
      if(confirm('Va abrir una nueva incidencia.¿Está seguro>')) {
        this.communServices.createIncident(this.incidentForm.value);
        this.router.navigate(['/incidents'])
      }
    }
  }
}
