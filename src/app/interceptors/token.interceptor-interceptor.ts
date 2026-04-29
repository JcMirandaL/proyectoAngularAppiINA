// token.interceptor.ts - NUEVO

import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../service/authServices';
import { catchError, switchMap, throwError, BehaviorSubject, filter, take } from 'rxjs';
import { NotificationService } from '../service/notifications.service';

/** Subject para evitar múltiples refreshes simultáneos */
let isRefreshing = false;
const refreshTokenSubject = new BehaviorSubject<string | null>(null);

/**
 * INTERCEPTOR HTTP: 
 * 1. Agrega access token a cada petición
 * 2. Si error 401 → Refresca el token
 * 3. Reintentar la petición original
 */
export const tokenInterceptor: HttpInterceptorFn = (req, next) => {

  const notificationService = inject(NotificationService);
  
  const authService = inject(AuthService);

  // ✅ Agregar access token al header
  const token = authService.getToken();
  if (token) {
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  // ✅ Procesar la petición y capturar errores
  return next(req).pipe(
    //ccatchError para manejar errores HTTP, específicamente el error 401 que indica que el token ha expirado o es inválido, y luego intentar refrescar el token y reintentar la petición original con el nuevo token
    catchError((error: HttpErrorResponse) => {
      
      // Si es error 401 (token expirado)
      if (error.status === 401 && !isRefreshing) {
        isRefreshing = true;
        refreshTokenSubject.next(null);

        //devuelve un observable que emite el nuevo token después de refrescarlo, o un error si el refresh falla
        return authService.refreshAccessToken().pipe(
          switchMap((response) => {
            isRefreshing = false;
            const newToken = response.token;
            refreshTokenSubject.next(newToken);

            // ✅ Reintentar petición original con nuevo token
            const newReq = req.clone({
              setHeaders: {
                Authorization: `Bearer ${newToken}`,
              },
            });


            return next(newReq);
          }),
          catchError((err) => {
            isRefreshing = false;
            authService.logout();
            const errorMessage = err.error?.message || 'Sesión expirada. Por favor, inicia sesión nuevamente.';
            notificationService.error(errorMessage);
            return throwError(() => err);
          })
        );
      }

      // Si es error 401 pero ya estamos refrescando, esperar a que termine
      if (error.status === 401 && isRefreshing) {
        //el pipe espera a que el refreshTokenSubject emita un nuevo token (que se emite cuando el refresh termina), y luego reintenta la petición original con el nuevo token
        return refreshTokenSubject.pipe(
          //el lo que hace es filtrar los valores emitidos por el refreshTokenSubject para asegurarse de que solo se emitan valores no nulos 
          //(es decir, el nuevo token después de un refresh exitoso), y así evitar que se intente reintentar la petición original con un token 
          //nulo mientras el refresh está en proceso, lo que causaría más errores 401
          filter((token) => token !== null),
          //take es para tomar solo el primer valor emitido por el refreshTokenSubject después de que se complete el refresh, 
          //que es el nuevo token, y luego completar el observable para evitar que se sigan emitiendo valores y reintentando la petición original con tokens antiguos o nulos
          take(1),
          //switchmap lo que hace es tomar el nuevo token emitido por el refreshTokenSubject y usarlo para crear 
          //una nueva petición clonada con el nuevo token en el header, y luego reintentar la petición original con 
          //el nuevo token, lo que permite que la petición original se complete exitosamente después de un refresh exitoso, 
          //incluso si hubo múltiples peticiones que recibieron un error 401 mientras el refresh estaba en proceso
          switchMap((token) => {
            //✅ Reintentar petición original con nuevo token
            const newReq = req.clone({
              setHeaders: {
                Authorization: `Bearer ${token}`,
              },
            });
            return next(newReq);
          })
        );
      }

      return throwError(() => error);
    })
  );
};