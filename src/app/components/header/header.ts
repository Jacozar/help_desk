import { Component } from '@angular/core';
import { AuthServices } from '../../services/auth-services';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {

  constructor(
    public authServices: AuthServices,
    private router: Router,
  ) { }

  logout() {
    this.authServices.logout();
    this.router.navigate(['/login']);
  }

}
