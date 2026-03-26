import { Injectable } from '@angular/core';
import { LoginModel } from '../models/loginModel';


//esta linea es para decirle a angular que este servicio se puede inyectar en cualquier componente, 
//y que se cree una sola instancia de este servicio para toda la aplicación, 
//así no tengo que preocuparme por crear una nueva instancia de este servicio cada vez que lo necesito, 
//sino que puedo usar la misma instancia en toda la aplicación, y así puedo compartir datos entre componentes, 
//como por ejemplo, el token de autenticación, el usuario logueado, etc.
@Injectable({
  providedIn: 'root',
})

//El servicio de autenticación es el encargado de manejar la lógica de autenticación, como por ejemplo, hacer el login, el logout, etc.
export class AuthService {

  login (loginData: LoginModel) {
    //aquí va la lógica para hacer el login, como por ejemplo, llamar a la api para verificar el email y la contraseña, etc.
  
  
  }

}
