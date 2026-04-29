import { Component } from '@angular/core';
//El material_imports es un archivo que creé para importar todos los componentes de angular material que quiero usar en mi aplicación, así no tengo que ir a cada componente a importarlos, sino que los importo aquí y luego los uso en los componentes que los necesite
import { MATERIAL_IMPORTS } from '../../../shared/material-imports';
//El material_imports es un archivo que creé para importar todos los componentes de angular material que quiero usar en mi aplicación, así no tengo que ir a cada componente a importarlos, sino que los importo aquí y luego los uso en los componentes que los necesite
import { ReactiveFormsModule } from '@angular/forms';
//El reactiveformsmodule es para poder usar los formularios reactivos en el login,
import { FormBuilder, Validators } from '@angular/forms';
//para crear el formulario de login y validar los campos, como el email y la contraseña
import { inject } from '@angular/core'; 
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../service/authServices';
import { LoginModel } from '../../../models/loginModel';
import { Router } from '@angular/router';
//El inject es para poder inyectar el formbuilder en la clase del login, para poder crear el formulario de login

@Component({
  selector: 'app-login',
  //LOS tres puntos "..." ES PARA inyectar los elementos dEL ARRAY MATERIAL_IMPORTS
  //El reactiveformsmodule es para poder usar los formularios reactivos en el login, 
  //para crear el formulario de login y validar los campos
  //el commonmodule es para poder usar validaciones en el formulario de login, como el required, email, minlenght, etc.
  imports: [...MATERIAL_IMPORTS, ReactiveFormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})

//esta clase es el componente del login, aquí va la lógica del login, como la creación del formulario,
//la validación de los campos, etc.
export class Login {

  //inyeccion de dependencia para acceder al objeto y usar los metohs del servicio de autenticación, como el login, el logout, etc.
  private authService = inject(AuthService);

  private router = inject(Router); // Inyección del Router para redireccionar después del login exitoso

  //esta variable es para inyectar el formbuilder, para poder crear el formulario de login
  //el formbuilder es una clase que nos permite crear formularios de manera más sencilla, 
  //y nos permite validar los campos de manera más fácil, como el email y la contraseña, etc.
  private fb = inject(FormBuilder);

  //esta variable es el formulario de login, lo creo con el formbuilder, y le digo que tiene dos campos, email y password, 
  //y que ambos son requeridos, y que el email tiene que ser un email válido
  //el group es para agrupar los campos del formulario, y el array de validadores es para validar los campos, en este caso el campo email es requerido y tiene que ser un email válido, y el campo password es requerido y tiene que tener al menos 6 caracteres
  loginForm = this.fb.group({
    //el primer valor es vacio x eso '', y el segundo valor es un array de validadores, en este caso el campo email es requerido y tiene que ser un email válido, y el campo password es requerido y tiene que tener al menos 6 caracteres
    userName: ['', [Validators.required, Validators.email]], 
    //EL VALIDATOR ES como un decorador que le dice al campo que tiene que cumplir ciertas condiciones, en este caso el campo password es requerido y tiene que tener al menos 6 caracteres
    password: ['', [Validators.required, Validators.minLength(6)]]

    //NOTA: EStas validaciones tienen q copincidir con el appi
  });


  login(): void {
    //aquí va la lógica para hacer el login, como por ejemplo, llamar a la api para verificar el email y la contraseña, etc.

    //valid es para verificar que el formulario de login es válido, es decir, que los campos cumplen con las validaciones que le puse, como el email es requerido y tiene que ser un email válido, y el campo password es requerido y tiene que tener al menos 6 caracteres
    if (this.loginForm.valid) {

      //una suscripcion en angular es para escuchar los cambios que ocurren en un observable, 
      //en este caso el observable es el resultado del login, que es una llamada asincrona a la api, 
      //la suscripcion escucha y espera la respuesta de la api, y cuando llega la respuesta, 
      //ejecuta el bloque de código que le puse en el next, que es para manejar la respuesta exitosa del login
      this.authService.login(this.loginForm.value as LoginModel).subscribe({
        //la respuesta es de tipo observable y LoginResponse q esta en authServices
        next: (response) => {
          this.authService.saveSession(response); // Guardar la sesión después de un login exitoso
          
          //redireccion a la pagina de inicio dashboard
          this.router.navigate(['/dashboard'], { replaceUrl: true }); // Reemplaza la URL actual para evitar que el usuario pueda volver al login con el botón de atrás del navegador;
           
        },
        error: (error) => {
          // Manejar el error del login
          console.error('Error de autenticación:', error);
        }
      });
    }
  }



}
