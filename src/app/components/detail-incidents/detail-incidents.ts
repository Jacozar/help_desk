import { Component, OnInit, signal } from '@angular/core';
import { AuthServices } from '../../services/auth-services';
import { IncidentsServices } from '../../services/incidents-services';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Incident } from '../../models/incident';
import { CustomerService } from '../../services/customers_services';
import { Customer } from '../../models/customer';
import { CommunServices } from '../../services/commun-services';

@Component({
  selector: 'app-detail-incidents',
  imports: [RouterLink],
  templateUrl: './detail-incidents.html',
  styleUrl: './detail-incidents.css',
})
export class DetailIncidents implements OnInit {

  
  constructor (
    private activatedRoute: ActivatedRoute,
    public communServices: CommunServices,
    public authServices: AuthServices
  ) {}

  ngOnInit(): void {
    const id = Number(this.activatedRoute.snapshot.paramMap.get('id'));
    this.communServices.loadIncidentById(id);
  }

}
