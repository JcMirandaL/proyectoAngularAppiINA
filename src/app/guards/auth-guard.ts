import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../service/authServices';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {
  // Aquí va la lógica para verificar si el usuario está autenticado o no, por ejemplo, verificando si hay un token de autenticación válido en el localStorage, etc.
  // Si el usuario está autenticado, devuelve true para permitir el acceso a la ruta protegida, si no, devuelve false para redirigir al login o a otra página, etc.

  const authService = inject(AuthService); // Inyección del servicio de autenticación para acceder a sus métodos, como isAuthenticated, etc.
  const router = inject(Router); // Inyección del Router para redireccionar si el usuario no está autenticado

  if (!authService.isAuthenticated()) {
    //el replaceUrl: true es para evitar que el usuario pueda volver a la página protegida con el botón de atrás del navegador 
    //después de ser redirigido al login, 
    router.navigate(['/login'], { replaceUrl: true }); // Redirige al login si el usuario no está autenticado
    return false; // Devuelve false para bloquear el acceso a la ruta protegida
  }  

  return true;
};

//un guard es una clase que implementa la interfaz CanActivate, y que tiene un metodo canActivate que devuelve un booleano o un observable de booleano,
//si el metodo canActivate devuelve true, la ruta se puede activar, si devuelve false, la ruta no se puede activar y se redirige a otra ruta, como por ejemplo, el login
//el guard se puede usar para proteger rutas que solo pueden acceder usuarios logueados, o usuarios con un rol específico, etc.
//para usar el guard, primero tengo que crear la clase del guard, luego implementarla en el canActivate de la ruta que quiero proteger, 
//y luego implementar la lógica de validación en el metodo canActivate del guard, como por ejemplo, verificar si el token de autenticación es válido, 
//si el usuario tiene el rol necesario para acceder a la ruta, etc.
