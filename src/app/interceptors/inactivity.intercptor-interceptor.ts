// app.interceptors/inactivity.interceptor.ts (VERSIÓN MEJORADA)

import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../service/authServices';
import { MatSnackBar } from '@angular/material/snack-bar';

let inactivityTimer: any;
// Tiempo de inactividad: 15 minutos
const INACTIVITY_TIME = 15 * 60 * 1000;
// Tiempo para mostrar advertencia: 10 minutos
const WARNING_TIME = 10 * 60 * 1000;   

export const inactivityInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const snackBar = inject(MatSnackBar);

  if (authService.isAuthenticated()) {
    resetInactivityTimer(authService, snackBar);
  }

  return next(req).pipe();

  function resetInactivityTimer(authService: AuthService, snackBar: MatSnackBar) {
    if (inactivityTimer) {
      clearTimeout(inactivityTimer);
    }

    // ⏰ Avisar a los 13 minutos
    const warningTimer = setTimeout(() => {
      snackBar.open('⚠️ Tu sesión expirará en 2 minutos por inactividad', 'Cerrar', {
        duration: 5000,
        horizontalPosition: 'center',
        verticalPosition: 'bottom',
      });
    }, WARNING_TIME);

    // 🛑 Logout a los 15 minutos
    inactivityTimer = setTimeout(() => {
      clearTimeout(warningTimer);
      console.warn('⏰ Usuario inactivo 15 minutos. Cerrando sesión.');
      authService.logout();
    }, INACTIVITY_TIME);
  }
};