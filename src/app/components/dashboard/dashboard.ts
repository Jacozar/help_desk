import { Component, OnInit } from '@angular/core';
import { IncidentsServices } from '../../services/incidents-services';
import { CommunServices } from '../../services/commun-services';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {

  constructor(
    public communServices: CommunServices
  ) { }

  ngOnInit(): void {
    this.communServices.loadIncidents();
    this.communServices.loadUsers();
  }

}
