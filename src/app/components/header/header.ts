import { Component } from '@angular/core';
import { AuthServices } from '../../services/auth-services';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {

  constructor(
    public authServices: AuthServices
  ) { }


}
