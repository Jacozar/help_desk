import { Component, OnInit, signal } from '@angular/core';
import { AuthServices } from '../../services/auth-services';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { routes } from '../../app.routes';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit {

  loginForm!: FormGroup;

  private _error = signal<boolean>(false);
  private _loading = signal<boolean>(false);

  public readonly error = this._error.asReadonly();
  public readonly loading = this._loading.asReadonly();

  constructor(
    private authServices: AuthServices,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.initFormLogin();
  }

  initFormLogin() {
    this.loginForm = new FormGroup({
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', [Validators.required])
    });
  }

  onSubmit() {
    if (this.loginForm.valid) {
      const { email, password } = this.loginForm.value;
      this.authServices.login(email, password).subscribe({
        next: (response) => {
          this._loading.set(true);
          this._error.set(false);
          console.log('Inicio de sesión exitoso:', response);
          this.router.navigate(['/dashboard'])
        },
        error: (error) => {
          this._loading.set(false);
          this._error.set(true);
          console.error('Error en el inicio de sesión:', error);

        }
      });
    }
  }
}