import { Component, OnInit } from '@angular/core';
import { IncidentsServices } from '../../services/incidents-services';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {

  constructor(
    public incedentService: IncidentsServices 

  ) { }
  ngOnInit(): void {
    

  }

}
