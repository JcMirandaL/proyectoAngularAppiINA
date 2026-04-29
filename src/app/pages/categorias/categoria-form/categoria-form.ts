import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MATERIAL_IMPORTS } from '../../../shared/material-imports';
import { Categoria } from '../../../models/categoria.model';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-categoria-form',
  imports: [...MATERIAL_IMPORTS, ReactiveFormsModule],
  templateUrl: './categoria-form.html',
  styleUrl: './categoria-form.scss',
})
export class CategoriaForm {

  //inyecto el FormBuilder para poder usarlo para crear el formulario reactivo, etc.
  private fb = inject(FormBuilder);

  //inyecto para poder usar el MatDialogRef para cerrar el dialogo desde el formulario, etc.
  private dialogRef = inject(MatDialogRef<CategoriaForm>);

  //inyecto para poder usar el MAT_DIALOG_DATA para recibir los datos que le paso desde el dialogo, etc.
  data = inject(MAT_DIALOG_DATA) as { categoria: Categoria | null, isModif: boolean };

  //esto para ver los datos en consola y probar q funciona
  constructor() {
    //aqui puedo usar la data que recibo del dialogo para inicializar el formulario, etc.
    console.log('Datos Recibidos:', this.data);

    //detalle
    if(!this.data.isModif && this.data.categoria) {
      this.form.disable(); // Deshabilitar el formulario para modo detalle
    }
  
  }
 


  form = this.fb.group({
    id: [{ value: this.data.categoria?.id || '', disabled: true }], //el id lo deshabilito porque no se puede modificar, etc.
    nombre: [
      this.data.categoria?.nombre || '',
      [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(100),
      ],
    ],

    descripcion: [
      this.data.categoria?.descripcion || '',
      [
        Validators.required,
        Validators.maxLength(500),
      ],
    ],
  });


  guardar(): void {
    if (this.form.valid) {
      const categoriaData = this.form.getRawValue() as Categoria; // Obtener los datos del formulario, incluyendo los campos deshabilitados
      
      console.log('Datos a Guardar:', categoriaData);
      // Aquí puedes agregar la lógica para enviar los datos al backend o realizar otras acciones necesarias
      this.dialogRef.close(categoriaData); // Cerrar el diálogo y pasar los datos de vuelta al componente padre
    }
  }

}
