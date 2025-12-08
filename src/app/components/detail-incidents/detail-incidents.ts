import { Component, OnInit, signal } from '@angular/core';
import { AuthServices } from '../../services/auth-services';

import { ActivatedRoute, RouterLink } from '@angular/router';

import { CommunServices } from '../../services/commun-services';
import { LogIncidents } from '../log-incidents/log-incidents';
import { NewComments } from '../new-comments/new-comments';
import { Dispatcher } from '../dispatcher/dispatcher';



@Component({
  selector: 'app-detail-incidents',
  imports: [RouterLink, LogIncidents, NewComments, Dispatcher], // importante agregar LogIncidents aquí
  templateUrl: './detail-incidents.html',
  styleUrl: './detail-incidents.css',
})
export class DetailIncidents implements OnInit {

  
  constructor (
    private activatedRoute: ActivatedRoute,
    public communServices: CommunServices,
    public authServices: AuthServices,
  ) {}

  ngOnInit(): void {
    const id = Number(this.activatedRoute.snapshot.paramMap.get('id'));
    this.communServices.loadIncidentById(id);
  }

}
