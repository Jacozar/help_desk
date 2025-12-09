import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthServices } from '../services/auth-services';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const authServices = inject(AuthServices); // inyectar el servicio de autenticación
  const router = inject(Router); // inyectar el router para redirecciones

  const token = authServices.accessToken(); // obtener el token de acceso desde el servicio de autenticación

  let authReq = req; // solicitud por defecto sin modificaciones

  if (token) {
    authReq = req.clone({ // clonar la solicitud y agregar el encabezado de autorización
      setHeaders: {
        Authorization: `Bearer ${token}` // agregar el token JWT en el encabezado Authorization
      }
    })
  }

  
  return next(authReq).pipe( // manejar errores de respuesta. Todo lo que viene despues del next() es opcional y depende de si se quiere manejar errores globalmente
    catchError((error) => {
      if(error.status===401) { // acceso no autorizado. hacer logout
        authServices.logout();
      }
      if(error.status===403) {
        router.navigate(['/dashboard']) // acceso prohibido. redirigir al dashboard
      }
      return throwError(()=>error) // volver a lanzar el error para que pueda ser manejado por otros interceptores o componentes
    })
  )

}