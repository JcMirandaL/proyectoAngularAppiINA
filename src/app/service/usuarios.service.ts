import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../enviroments';
import { Usuario } from '../models/usuario.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UsuariosService {

  //esta variable es para inyectar el httpclient, para poder hacer peticiones hhtp al appi
  private http = inject(HttpClient);

  private  apiUrl = `${environment.apiUrl}${environment.endPoints.usuarios}`;


  getAllUsuarios(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(this.apiUrl);
  }


  getUsuarioById(id: number): Observable<Usuario> {
    return this.http.get<Usuario>(`${this.apiUrl}/${id}`);
  }



  createUsuario(usuario: any): Observable<Usuario> {

    //obtengo el token del localstorage para enviarlo en el header de la peticion http, si no hay token le asigno un string vacio para evitar errores de tipo
    const token = localStorage.getItem('token') || ''; 

    //creo un header con el token de autenticacion para enviarlo en la peticion http, y que la API pueda validar el token y permitir o denegar el acceso a la ruta protegida, etc.
    const headers = new HttpHeaders({ token: token });

    return this.http.post<Usuario>(this.apiUrl, usuario, { headers: headers });
  }


  updateUsuario(usuario: Usuario): Observable<Usuario> {
    const token = localStorage.getItem('token') || '';
    const headers = new HttpHeaders({ token: token });
    /*explain
    retorno la peticion http para actualizar un usuario, que es una llamada asincrona a la API, 
    y devuelve un observable de tipo Usuario, que es el usuario que me va a dar la API cuando haga
    la peticion para actualizar un usuario, y luego en el componente donde llame a este metodo,
    me suscribo para escuchar la respuesta de la API, y manejarla de acuerdo a si la peticion fue exitosa o no,
    y mostrar el usuario actualizado en la interfaz de usuario, etc.
    a la apiUrl le concateno el id del usuario que me llego por parametro, para que la API sepa que
    usuario quiero actualizar, y me actualice ese usuario en la base de datos, y me devuelva ese usuario actualizado en la respuesta, 
    usuario es el cuerpo de la peticion, que es el usuario que quiero actualizar, y se la paso a la API 
    para que la actualice en la base de datos, y me devuelva ese usuario actualizado en la respuesta
    */
    return this.http.patch<Usuario>(`${this.apiUrl}/${usuario.id}`, usuario, { headers: headers });
  }



  deleteUsuario(id: number): Observable<void> {
    const token = localStorage.getItem('token') || '';
    const headers = new HttpHeaders({ token: token });

    /*explain
    retorno la peticion http para eliminar un usuario, que es una llamada asincrona a la API, 
    y devuelve un observable de tipo void, que es lo que me va a dar la API cuando haga la peticion para eliminar un usuario, 
    y luego en el componente donde llame a este metodo, me suscribo para escuchar la respuesta de la API, y manejarla de acuerdo 
    a si la peticion fue exitosa o no, y mostrar un mensaje de éxito o error en la interfaz de usuario, etc.
    a la apiUrl le concateno el id del usuario que me llego por parametro, para que la API sepa que usuario quiero eliminar, 
    y me elimine ese usuario en la base de datos, y me devuelva una respuesta vacia en la respuesta
    */
    return this.http.delete<void>(`${this.apiUrl}/${id}`, { headers });
  }



}
