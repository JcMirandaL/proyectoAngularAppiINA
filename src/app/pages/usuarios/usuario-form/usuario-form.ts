import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CategoriaForm } from '../../categorias/categoria-form/categoria-form';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Usuario } from '../../../models/usuario.model';
import { UserRole } from '../../../shared/enums/enums';
import { NotificationService } from '../../../service/notifications.service';
import { MATERIAL_IMPORTS } from '../../../shared/material-imports';

@Component({
  selector: 'app-usuario-form',
  imports: [...MATERIAL_IMPORTS, ReactiveFormsModule],
  templateUrl: './usuario-form.html',
  styleUrl: './usuario-form.scss',
})
export class UsuarioForm {


  //inyecto el FormBuilder para poder usarlo para crear el formulario reactivo, etc.
  private fb = inject(FormBuilder);
  

  private notificationService = inject(NotificationService); // Inyección del servicio de notificaciones para mostrar mensajes de éxito o error en la interfaz de usuario, etc.

  //inyecto para poder usar el MatDialogRef para cerrar el dialogo desde el formulario, etc.
  private dialogRef = inject(MatDialogRef<UsuarioForm>);

  //inyecto para poder usar el MAT_DIALOG_DATA para recibir los datos que le paso desde el dialogo, etc.
  data = inject(MAT_DIALOG_DATA) as { usuario: Usuario | null, isModif: boolean };

  // Esto convierte el enum UserRole en un array de sus valores, para poder 
  // usarlo en el select del formulario, etc.
  roles = Object.values(UserRole); 

  showPassword: boolean = false; // Variable para controlar la visibilidad de la contraseña, etc.

  //esto para ver los datos en consola y probar q funciona
  constructor() {
    //aqui puedo usar la data que recibo del dialogo para inicializar el formulario, etc.
    console.log('Datos Recibidos:', this.data);

    //detalle
    if(!this.data.isModif && this.data.usuario) {
      this.form.disable(); // Deshabilitar el formulario para modo detalle
    }
  
  }



  form = this.fb.group({
    id: [{ value: this.data.usuario?.id || '', disabled: true }], //el id lo deshabilito porque no se puede modificar, etc.
    
    userName: [this.data.usuario?.userName || '', [
      Validators.required,
      Validators.minLength(6),
      Validators.maxLength(50),
      Validators.email,
      //este pater valida que tenga @ y un dominio, etc.
      Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$')
    ],
    ],
    password: [this.data.usuario?.password || '', [
      Validators.required,
      Validators.minLength(6),
      Validators.maxLength(100),
    ],
    ],
    rol: [this.data.usuario?.rol || UserRole.USER, [
      Validators.required,
      // Valida que el rol seleccionado esté dentro de los valores del enum UserRole
      this.roles.includes.bind(this.roles) 
    ],
    ],
  });


  guardar(): void {
    if (this.form.valid) {
     
      // Obtiene los valores del formulario, incluyendo los campos deshabilitados como el id
      const usuarioData = this.form.getRawValue(); 
      console.log('Datos a Guardar:', usuarioData);
      this.notificationService.success('Usuario guardado exitosamente'); // Muestra un mensaje de éxito al guardar el usuario, etc.
      // Cierra el diálogo y pasa los datos del usuario al componente padre
      this.dialogRef.close(usuarioData); 
     
    } else {
      console.log('Formulario no válido');
      this.notificationService.error('Formulario no válido. Por favor, corrige los errores e intenta nuevamente.'); // Muestra un mensaje de error si el formulario no es válido, etc.
    }
  }


  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword; // Cambia el valor de showPassword para mostrar u ocultar la contraseña, etc.
  }



}
