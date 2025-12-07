import { CanActivateFn, Router } from '@angular/router';
import { AuthServices } from '../services/auth-services';
import { inject } from '@angular/core';


// Guard para proteger todas las rutas con autentificación

export const authGuard: CanActivateFn = () => {

  const authServices = inject(AuthServices);
  const router = inject(Router);

  if (authServices.isLoggedIn()) {
    return true;
  } else {
    router.navigate(['/login']);
    return false;
  }
};


// Guard para proteger rutas por role
export const dispatcherGuard: CanActivateFn = () => {

  const authServices = inject(AuthServices);
  const router = inject(Router);

  if (authServices.userRole() !== 'dispatcher') {
    router.navigate(['/dashboard']);
    return false;
  }
  return true
};

export const agentGuard: CanActivateFn =() => {
  const authServices = inject(AuthServices);
  const router = inject(Router);

  if(authServices.userRole()!=='agent') {
    router.navigate(['/dashboard']);
    return false;
  }
  return true
}


export const resolutorGuard: CanActivateFn = () => {

  const authServices = inject(AuthServices);
  const router = inject(Router);


  if (authServices.userRole() !== 'resolutor') {
    router.navigate(['/dashboard']);
    return false;
  }
  return true
};



// Guard para evitar acceso a login si ya está lodado
export const loginGuard: CanActivateFn = () => {
  const authServices = inject(AuthServices);
  const router = inject(Router);
  if (authServices.isLoggedIn()) {
    router.navigate(['/dashboard'])
    return false;
  }
  return true
};

