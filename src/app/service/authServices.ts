import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { LoginModel, LoginResponse, RefreshTokenResponse } from '../models/loginModel';
import { HttpClient } from '@angular/common/http';
import { catchError, debounceTime, Observable, Subject, tap, throwError } from 'rxjs';
import { Router } from '@angular/router';
import { NotificationService } from './notifications.service';


//esta linea es para decirle a angular que este servicio se puede inyectar en cualquier componente, 
//y que se cree una sola instancia de este servicio para toda la aplicación, 
//así no tengo que preocuparme por crear una nueva instancia de este servicio cada vez que lo necesito, 
//sino que puedo usar la misma instancia en toda la aplicación, y así puedo compartir datos entre componentes, 
//como por ejemplo, el token de autenticación, el usuario logueado, etc.

//decorador para decirle q este servicio se puede inyectar en cualquier componente, 
//y que se cree una sola instancia de este servicio para toda la aplicación
@Injectable({
  providedIn: 'root',
})
//El servicio de autenticación es el encargado de manejar la lógica de autenticación, como por ejemplo, hacer el login, el logout, etc.
export class AuthService {

  private notifications = inject(NotificationService); // Inyección del servicio de notificaciones para mostrar mensajes al usuario, como errores de autenticación, etc.

  /*
  esta variable es para inyectar el httpclient, 
  httpClient es una librearia de angular para hacer peticiones http a una API, como por ejemplo, para hacer el login, el logout, etc.
  PARA USAR HTTcLIENT TENGO Q IMPORTARLO EN EL APP.CONFIG.TS, Y TAMBIEN INYECTARLO EN EL SERVICIO DE AUTENTICACION, */
  private http = inject(HttpClient);
  
  //esta variable es para almacenar la URL de la API de autenticación, que es a donde voy a hacer las peticiones para hacer el login, el logout, etc.
  private apiUrl = 'http://localhost:3000/api/auth'; // URL de la API de autenticación
  //PODRIA PONER ESTA VARIABLE COMO VARIABLE DE ENTORNO EN UN ENVIROMENT.ts

  private router = inject(Router); // Inyección del Router para redireccionar después del login exitoso o logout
  
  /*
  señal tipo strin o null, el typeof window Verifica si el código se ejecuta en el navegador
  Señal que almacena el token de autenticación
  typeof window !== 'undefined' verifica si se ejecuta en navegador (no en servidor)
  Si es navegador: obtiene el token del localStorage
  Si es servidor (SSR): inicializa con null para evitar errores*/
  private tokenSignal = signal<string | null>(
    typeof window !== 'undefined' ? localStorage.getItem('token') : null
  ); 
  
  
  private refreshTokenSignal = signal<string | null>(
    typeof window !== 'undefined' ? localStorage.getItem('refreshToken') : null
  );  

   /** Signal para el usuario autenticado */
  private userSignal = signal<any>(
    typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('user') || 'null') : null
  );

  /** Signal para el rol del usuario */
  private rolSignal = signal<string | null>(
    typeof window !== 'undefined' ? localStorage.getItem('rol') : null
  );

/*
  Signal computed que devuelve true/false según si hay token válido
  !! convierte el token a boolean (true si existe, false si es null)
  Se actualiza automáticamente cuando tokenSignal cambia
  Computed para saber si el usuario está autenticado o no, devuelve true si el token existe y es válido, y false si no existe o no es válido
  los !! la q hace es convertior el valor del token en un booleano, si el token existe y es una cadena no vacía, !! lo convierte en true, si el token no existe o es null, !! lo convierte en false/
  */
  isAuthenticated = computed(() => !!this.tokenSignal());

  /** Obtener usuario actual */
  currentUser = computed(() => this.userSignal());

  /** Obtener rol actual */
  currentRole = computed(() => this.rolSignal());


  /** Subject que emite cuando el token se va a refrescar */
  private refreshingSubject = new Subject<void>();
  refreshing$ = this.refreshingSubject.asObservable().pipe(
    debounceTime(100) // Evitar múltiples refreshes simultáneos
  );

  // ========== LÓGICA DE AUTO-REFRESH ==========
  
  private refreshTimer: any;

  constructor() {
    // ✅ Effect: Configurar auto-refresh cuando se detecta un token
    effect(() => {
      if (this.tokenSignal()) {
        this.scheduleTokenRefresh();
      } else {
        this.cancelRefreshTimer();
      }
    });
  }

     

  //Realiza la petición POST de login a la API
  // Parámetro: loginData con email y contraseña
  // Devuelve: Observable con el token, rol y datos del usuario
  // El componente se suscribe para manejar la respuesta
  //este método es para hacer el login, recibe un objeto de tipo LoginModel, que tiene el email y la contraseña,
  //y devuelve un observable de tipo LoginResponse, que es la respuesta que me va a dar la API cuando haga el login, 
  //que tiene el token de autenticación, el rol del usuario, y los datos del usuario logueado
  //cuando llamo al metodo utilizo el suscribe para escuchar la respuesta de la API, y manejarla de acuerdo a si el login fue exitoso o no,
  login (loginData: LoginModel): Observable<LoginResponse> {
    //aquí va la lógica para hacer el login, como por ejemplo, llamar a la api para verificar el email y la contraseña, etc.
  
    //retorno la peticion http para hacer el login, que es una llamada asincrona a la API, 
    //y devuelve un observable de tipo LoginResponse, que es la respuesta que me va a dar la API 
    //cuando haga el login, m suscribo en login.ts para escuchar la respuesta de la API, y manejarla de acuerdo a si el login fue exitoso o no,
    return this.http.post<LoginResponse>( `${this.apiUrl}/login`, loginData).pipe(
      tap((response) => this.saveSession(response)), // Guardar la sesión después de un login exitoso
      catchError((error) => {
        console.error('Error de autenticación:', error);
        this.notifications.error('Error de autenticación: ' + 
          (error.error?.message || 'Error desconocido')); // Mostrar mensaje de error al usuario
        return throwError(() => error);
      })
    );

  } 

  //metodo para guardar el token de autenticación y los datos del usuario logueado en el localStorage, 
  saveSession(response: LoginResponse): void {
    // Manejar la respuesta exitosa del login
    console.log('Login exitoso:', response);
    localStorage.setItem('token', response.token); // Guardar el token en el localStorage
    localStorage.setItem('refreshToken', response.refreshToken); // Guardar el refresh token en el localStorage
    localStorage.setItem('user', JSON.stringify(response.user)); // Guardar los datos del usuario en el localStorage
    localStorage.setItem('rol', response.rol); // Guardar el rol del usuario en el localStorage

    this.tokenSignal.set(response.token); // Actualizar la señal con el nuevo token
    this.refreshTokenSignal.set(response.refreshToken); // Actualizar la señal del refresh token
    this.userSignal.set(response.user); // Actualizar la señal del usuario
    this.rolSignal.set(response.rol); // Actualizar la señal del rol
  }


  //string | null es para decir que el metodo puede devolver un string o null, dependiendo de si el token existe o no en el localStorage
  getToken(): string | null {
    return this.tokenSignal(); // Obtener el token de autenticación desde la señal
  }

  getUser(): string | null {
    return this.userSignal(); // Obtener los datos del usuario desde la señal
  }


  getRol(): string | null {
    return this.rolSignal(); // Obtener el rol del usuario desde la señal
  }

  getRefreshToken(): string | null {
    return this.refreshTokenSignal(); // Obtener el refresh token desde la señal
  }

  // Limpia la sesión: elimina token, usuario y rol del localStorage
  // Actualiza la señal a null para que isAuthenticated sea false
  // Los componentes se enteran automáticamente del logout
//metodo para hacer el logout, que es para eliminar el token de autenticación y los datos del usuario logueado del localStorage, y actualizar la señal para indicar que no hay token
  logout(): void {
    localStorage.removeItem('token'); // Eliminar el token del localStorage
    localStorage.removeItem('refreshToken'); // Eliminar el refresh token del localStorage
    localStorage.removeItem('user'); // Eliminar los datos del usuario del localStorage
    localStorage.removeItem('rol'); // Eliminar el rol del usuario del localStorage

    this.tokenSignal.set(null); // Actualizar la señal para indicar que no hay token
    this.refreshTokenSignal.set(null); // Actualizar la señal del refresh token a null
    this.userSignal.set(null); // Actualizar la señal del usuario a null
    this.rolSignal.set(null); // Actualizar la señal del rol a null

    this.cancelRefreshTimer(); // Cancelar el timer de auto-refresh al hacer logout
    this.router.navigate(['/login'], { replaceUrl: true }); // Redirigir al login después del logout
  }



  /**
   * REFRESH TOKEN: Solicita nuevo access token (se llama automáticamente)
   */
  refreshAccessToken(): Observable<RefreshTokenResponse> {
    const refreshToken = this.refreshTokenSignal();

    if (!refreshToken) {
      this.logout();
      return throwError(() => new Error('No hay refresh token'));
    }

    return this.http
      .post<RefreshTokenResponse>(`${this.apiUrl}/refresh`, { refreshToken })
      .pipe(
        tap((response) => {
          console.log('🔄 Token refrescado automáticamente');
          localStorage.setItem('accessToken', response.token);
          this.tokenSignal.set(response.token);
          this.scheduleTokenRefresh(); // Reprogramar siguiente refresh
        }),
        catchError((error) => {
          console.error('No se pudo refrescar el token:', error);
          this.notifications.error('Sesión expirada. Por favor, inicia sesión nuevamente.'); // Notificar al usuario
          this.logout(); // Logout si no se puede refrescar
          return throwError(() => error);
        })
      );
  }

  /**
   * PROGRAMAR AUTO-REFRESH: Refresca el token antes de que expire (2.5 minutos)
   * Para acceso token de 3 minutos, refresca a los 2.5 minutos
   */
  private scheduleTokenRefresh(): void {
    this.cancelRefreshTimer();

    // Refrescar después de 2.5 minutos (150 segundos)
    const refreshDelay = 150 * 1000; // 150 segundos = 2.5 minutos

    this.refreshTimer = setTimeout(() => {
      console.log('Hora de refrescar el token automáticamente');
      this.refreshingSubject.next();
      this.refreshAccessToken().subscribe({
        error: () => console.error('Error al refrescar automáticamente'),
      });
    }, refreshDelay);
  }

  /**
   * CANCELAR TIMER: Limpia el timeout de refresh
   */
  private cancelRefreshTimer(): void {
    if (this.refreshTimer) {
      clearTimeout(this.refreshTimer);
      this.refreshTimer = null;
    }
  }

}
  