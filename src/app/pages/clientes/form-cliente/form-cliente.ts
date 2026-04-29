import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MATERIAL_IMPORTS } from '../../../shared/material-imports';
import { ClienteService } from '../../../service/cliente.service';
import { Router, RouterLink } from '@angular/router';
import { Cliente } from '../../../models/cliente.model';
import { ListaClientes } from '../lista-clientes/lista-clientes';

@Component({
  selector: 'app-form-cliente',
  imports: [ReactiveFormsModule, ...MATERIAL_IMPORTS, RouterLink],
  templateUrl: './form-cliente.html',
  styleUrl: './form-cliente.scss',
})
export class FormCliente {

//esta variable es para inyectar el formbuilder, para poder crear el formulario de login
  //el formbuilder es una clase que nos permite crear formularios de manera más sencilla, 
  //y nos permite validar los campos de manera más fácil, como el email y la contraseña, etc.
  private fb = inject(FormBuilder);

  //inyeccion de dependencia para acceder al objeto y usar los metohs del servicio de cliente
  private clienteService = inject(ClienteService);


  private router = inject(Router); // Inyección del Router para redireccionar después de crear un cliente, etc.


  createClienteForm = this.fb.group({
    nombre: ['', [Validators.required, Validators.maxLength(100)]],

    email: ['', [Validators.required, Validators.email, 
      //el pattern es para validar que el email tenga un formato válido
      Validators.maxLength(100), Validators.pattern(
        '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$'
      )]],

    telefono: [''],
  
  });




  createCliente() {

     if (this.createClienteForm.valid) {
      this.clienteService.createCliente(this.createClienteForm.value as Cliente).subscribe({
        next: (response) => {
          console.log('Cliente creado exitosamente:', response);
          this.router.navigate(['/listaClientes']);
        },
        error: (err) => {
          console.error('Error al crear el cliente:', err);
        }
      });
    }
  }




}
