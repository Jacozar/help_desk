import { HttpClient } from '@angular/common/http';
import { computed, Injectable, signal } from '@angular/core';
import { catchError, tap, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthServices {

  // Servicio de autenticación basado en JSON Web Tokens (JWT)
  // Este servicio manejará el inicio de sesión, cierre de sesión y la verificación del token JWT
  // para proteger las rutas que requieren autenticación.
  // El endpoint devuelve un token JWT al iniciar sesión correctamente.
  // El token se almacena en el almacenamiento local del navegador para su uso en solicitudes autenticadas.
  // el accessToken tiene la siguiente estructura:
  // {
  //   "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  //   "user": {
  //              "id": 1,
  //              "email": "jose@helpdesk.com",
  //              "role": "resolutor"
  //            }
  // }


  // Variables de entorno
  private apiUrl = 'http://localhost:3000'
  private TOKEN_KEY = 'accessToken';
  private USER_KEY  = 'currentUser';

  // SIGNALS PRIVADOS

  private _accessToken = signal<string | null>(null);
  private _user = signal<{ id: number; email: string; role: string } | null>(null);

  // SIGNALS PÚBLICOS

  public accessToken = this._accessToken.asReadonly();
  public user = this._user.asReadonly();


  // COMPUTEDS
  public isLoggedIn = computed(() => this._accessToken() !== null);
  public userId = computed(() => this._user() ? this._user()!.id : null); // recordemos que en este caso _user contiene id, mail y role 
  public userRole = computed(() => this._user() ? this._user()!.role : null); // pero esto dependerá de lo que nos entregue el backend
  public userMail = computed(()=>this._user()? this._user()?.email: null);

  constructor(
    private httpClient: HttpClient
  ) { 
    // Al inicializar el servicio, verificar si hay un token almacenado en localStorage y actualizar las signals
    const token = localStorage.getItem(this.TOKEN_KEY);
    const user = localStorage.getItem(this.USER_KEY);
    if (token && user) {
      this._accessToken.set(token);
      this._user.set(JSON.parse(user)); // convertir el string JSON de vuelta a objeto
    }
  }

  // Método para iniciar sesión
  login(email: string, password: string) {
    const credentials = { email, password };
    return this.httpClient.post<{ accessToken: string; user: { id: number; email: string; role: string } }>(
      `${this.apiUrl}/login`, credentials).pipe(
        tap(response => {
          // Almacenar el token y la información del usuario en signals
          this._accessToken.set(response.accessToken);
          this._user.set(response.user);
          localStorage.setItem(this.TOKEN_KEY, response.accessToken);
          localStorage.setItem(this.USER_KEY, JSON.stringify(response.user));
        }),
        catchError(err => {
          this._accessToken.set(null);
          this._user.set(null);
          //opcional por grantizar más seguridad
          localStorage.removeItem(this.TOKEN_KEY);
          localStorage.removeItem(this.USER_KEY);

          return throwError (()=>new Error('Error de autenticación: ',err))
        })
      ); 
  }
  
  // Método para cerrar sesión
  logout() {
    // Limpiar el token y la información del usuario de signals
    this._accessToken.set(null);
    this._user.set(null);
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
  }

  // Esto de metodos adicionales puede ser útil para obtener información del usuario autenticado

}