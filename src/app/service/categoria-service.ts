import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Categoria } from '../models/categoria.model';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../enviroments';

//injectable xq es un servce que se va hacer inyeccion de de poendencia
//dnd lo ocupe para manejar una sola instanmcia en memoria
@Injectable({
  providedIn: 'root',
})
export class CategoriaService {

  //esta variable es para inyectar el httpclient, para poder hacer peticiones hhtp al appi
  private http = inject(HttpClient);

  //url concatennando las variables de entorno de enviroments dnd tengo definidas las urls del appi
  private apiUrl = `${environment.apiUrl}${environment.endPoints.categorias}`; 


  //metodo para obtener todas
  getAllCategorias(): Observable<Categoria[]> {
  
    /*Explicacion del metodo getAllCategorias:
retorno la peticion http para obtener todas las categorias, que es una llamada asincrona a la API, 
y devuelve un observable de tipo Categoria[], que es un array de categorias que me va a dar la 
API cuando haga la peticion para obtener todas las categorias, y luego en el componente 
donde llame a este metodo, me suscribo para escuchar la respuesta de la API, y manejarla 
de acuerdo a si la peticion fue exitosa o no, y mostrar las categorias en la interfaz de usuario, etc.
*/
    return this.http.get<Categoria[]>(this.apiUrl); 
  
  }

  getCategoriaById(id: number): Observable<Categoria> {

    /*Explicacion 
    retorno la peticion http para obtener una categoria por id, que es una llamada asincrona a la API, 
    y devuelve un observable de tipo Categoria, que es la categoria que me va a dar la API cuando haga 
    la peticion para obtener una categoria por id, y luego en el componente donde llame a este metodo, 
    me suscribo para escuchar la respuesta de la API, y manejarla de acuerdo a si la peticion fue exitosa o no, 
    y mostrar la categoria en la interfaz de usuario, etc.
    a la apiUrl le concateno el id de la categoria que me llego por parametro, para que la API sepa que 
    categoria quiero obtener, y me devuelva esa categoria en la respuesta*/
    return this.http.get<Categoria>(`${this.apiUrl}/${id}`);
  }


  createCategoria(categoria: Categoria): Observable<Categoria> {
  
    //obtengo el token del localstorage para enviarlo en el header de la peticion http, si no hay token le asigno un string vacio para evitar errores de tipo
    const token = localStorage.getItem('token') || ''; 

    //creo un header con el token de autenticacion para enviarlo en la peticion http, y que la API pueda validar el token y permitir o denegar el acceso a la ruta protegida, etc.
    const headers = new HttpHeaders({ token: token });

    /*explain
    retorno la peticion http para crear una categoria, que es una llamada asincrona a la API, 
    y devuelve un observable de tipo Categoria, que es la categoria que me va a dar la API cuando haga 
    la peticion para crear una categoria, y luego en el componente donde llame a este metodo, 
    me suscribo para escuchar la respuesta de la API, y manejarla de acuerdo a si la peticion fue exitosa o no, 
    y mostrar un mensaje de éxito o error en la interfaz de usuario, etc.
    la , categoria es el cuerpo de la peticion, que es la categoria que quiero crear, y se la paso a la API 
    para que la cree en la base de datos, y me devuelva esa categoria creada en la respuesta
    */
    return this.http.post<Categoria>(this.apiUrl, categoria, { headers: headers });
  }



  //En el Api si hace falta mandarle el id como parametro en este caso 
  updateCategoria(categoria: Categoria): Observable<Categoria> {

    //obtengo el token del localstorage para enviarlo en el header de la peticion http, si no hay token le asigno un string vacio para evitar errores de tipo
    const token = localStorage.getItem('token') || ''; 

    //creo un header con el token de autenticacion para enviarlo en la peticion http, y que la API pueda validar el token y permitir o denegar el acceso a la ruta protegida, etc.
    const headers = new HttpHeaders({ token: token });
  
    /*explain
    retorno la peticion http para actualizar una categoria, que es una llamada asincrona a la API, 
    y devuelve un observable de tipo Categoria, que es la categoria que me va a dar la API cuando haga 
    la peticion para actualizar una categoria, y luego en el componente donde llame a este metodo,  
    me suscribo para escuchar la respuesta de la API, y manejarla de acuerdo a si la peticion fue exitosa o no, 
    y mostrar un mensaje de éxito o error en la interfaz de usuario, etc.
    a la apiUrl le concateno el id de la categoria que me llego por parametro, para que la API sepa que 
    categoria quiero actualizar, y me actualice esa categoria en la base de datos, y me devuelva esa categoria actualizada en la respuesta
    le concateno el id de la categoria que me llego por parametro, para que la API sepa que categoria quiero actualizar, 
    y me actualice esa categoria en la base de datos, y me devuelva esa categoria actualizada en la respuesta
    la , categoria es el cuerpo de la peticion, que es la categoria que quiero actualizar, y se la paso a la API 
    para que la actualice en la base de datos, y me devuelva esa categoria actualizada en la respuesta
    */
    return this.http.patch<Categoria>(`${this.apiUrl}/${categoria.id}`, categoria, { headers: headers });
  
  }


  //es void xq el metodo delete del appi no devuelve nada solo un status code
  deleteCategoria(id: number): Observable<void> {

    const token = localStorage.getItem('token') || '';
    const headers = new HttpHeaders({ token: token });

    //le concateno el id de la categoria que me llego por parametro, para que la API sepa que categoria quiero eliminar, 
    //y me elimine esa categoria de la base de datos, y me devuelva un status code en la respuesta, que me 
    //indica si la eliminacion fue exitosa o no, y luego en el componente donde llame a este metodo,  
    //me suscribo para escuchar la respuesta de la API, y manejarla de acuerdo a si la peticion fue exitosa o no, 
    //y mostrar un mensaje de éxito o error en la interfaz de usuario, etc.
    return this.http.delete<void>(`${this.apiUrl}/${id}`, { headers: headers });
  
  }


  
}
