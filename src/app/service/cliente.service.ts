import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../enviroments';
import { HttpClient } from '@angular/common/http';
import { Cliente } from '../models/cliente.model';

@Injectable({
  providedIn: 'root',
})
export class ClienteService {

  private http = inject(HttpClient);

  private apiUrl = `${environment.apiUrl}${environment.endPoints.clientes}`; 

  



  getAllClientes(): Observable<Cliente[]> {
    
    return this.http.get<Cliente[]>(this.apiUrl);
  }


  getClienteById(id: number): Observable<Cliente> {

    return this.http.get<Cliente>(`${this.apiUrl}/${id}`);
  }


  createCliente(cliente: Cliente): Observable<Cliente> {
    return this.http.post<Cliente>(this.apiUrl, cliente);
  
  }


  updateCliente(cliente: Cliente): Observable<Cliente> {

    return this.http.put<Cliente>(`${this.apiUrl}/${cliente.id}`, cliente);
  }


  deleteCliente(id: number): Observable<void> {

    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }


  cellphoneExists(telefono: string): Observable<boolean> {

    //retorno la peticion http para verificar si el telefono del cliente ya existe, 
    //que es una llamada asincrona a la API,
    //y devuelve un observable de tipo boolean, que es true si el telefono ya existe, 
    //y false si no existe, 
    //a la apiUrl le concateno el endpoint checkPhone que esta definido en el environment
    //y le paso el telefono como parametro en la url, 
    // para que la API sepa que telefono quiero verificar, 
    //y me devuelva true o false en la respuesta dependiendo de si el telefono 
    //ya existe o no
    return this.http.get<boolean>(`${this.apiUrl}
      ${environment.endPoints.checkPhone}?telefono=${telefono}`);
  }


 
}
