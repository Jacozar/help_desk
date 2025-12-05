import { Injectable } from '@angular/core';
import { Incident } from '../models/incident';
import { Observable } from 'rxjs';
import { Customer } from '../models/customer';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class CustomerService {
    private apiURL='http://localhost:3000/customers'

  constructor(
    private http: HttpClient
  ) {
  }

  getCustomerById(id: number): Observable<Customer> {
    return this.http.get<Customer>(`${this.apiURL}/${id}`);

  }
}
