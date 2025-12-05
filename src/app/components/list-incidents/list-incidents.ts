import { Component, computed, OnInit, signal } from '@angular/core';
import { IncidentsServices } from '../../services/incidents-services';
import { AuthServices } from '../../services/auth-services';
import { Incident } from '../../models/incident';
import { RouterLink } from "@angular/router";
import { CommunServices } from '../../services/commun-services';
import { ɵInternalFormsSharedModule } from "@angular/forms";

@Component({
  selector: 'app-list-incidents',
  imports: [RouterLink, ɵInternalFormsSharedModule],
  templateUrl: './list-incidents.html',
  styleUrl: './list-incidents.css',
})
export class ListIncidents implements OnInit {

 constructor(
  public communServices: CommunServices
 ) {}
  


  ngOnInit(): void {
    this.communServices.loadIncidents();
  }

}
