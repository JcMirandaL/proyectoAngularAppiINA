import { Component, inject, ViewChild } from '@angular/core';
import { MATERIAL_IMPORTS } from '../../../shared/material-imports';
import { Usuario } from '../../../models/usuario.model';
import { NotificationService } from '../../../service/notifications.service';
import { MatDialog } from '@angular/material/dialog';
import { UsuariosService } from '../../../service/usuarios.service';
import { MatTableDataSource } from '@angular/material/table';
import { MatSort } from '@angular/material/sort';
import { MatPaginator } from '@angular/material/paginator';
import { UsuarioForm } from '../usuario-form/usuario-form';
import { UserRole } from '../../../shared/enums/enums';

@Component({
  selector: 'app-lista-usuarios',
  imports: [...MATERIAL_IMPORTS],
  templateUrl: './lista-usuarios.html',
  styleUrl: './lista-usuarios.scss',
})
export class ListaUsuarios {


  // Inyección del servicio de notificaciones para mostrar mensajes de éxito o error en la interfaz de usuario, etc.
  private notificationService = inject(NotificationService); 

  // Inyección del servicio de dialogos de Angular Material para poder usar sus métodos, como el open, etc.
  private dialog = inject(MatDialog);

  private usuarioService = inject(UsuariosService);

  // Variable para almacenar los usuarios
  usuarios: Usuario[] = [];

  roles = Object.values(UserRole);


  //el id, name, actions son los campos de la tabla visual
  displayedColumns: string[] = ['id', 'userName', 'acciones'];
  // dataSource!: MatTableDataSource<Categoria>;
  dataSource = new MatTableDataSource<Usuario>([]);


  /*Explicacion de las variables paginator y sort:
    estas variables son para controlar la paginacion y el ordenamiento de 
    la tabla, lo uso en el html para mostrar la paginacion y el ordenamiento 
    de la tabla, etc.
    el ! es para decir que estas variables se van a inicializar después, en el hook ngOnInit, 
    cuando se carguen las categorias, etc. y así evitar errores de tipo en el código 
    cuando intente acceder a estas variables antes de que se hayan inicializado
    el paginator y el sort son la referencia al paginador y al sort que tengo en el html, para poder 
    asignarlos a la dataSource de la tabla, y que funcione la paginacion y el ordenamiento de la tabla, etc.
    */
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;


  //onInit hook para cargar los usuarios cuando se inicializa el componente, etc.
  ngOnInit(): void {
    this.loadUsuarios();
  }

  //este método es para aplicar un filtro a la tabla de usuarios, lo uso en el html para filtrar 
  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }



  loadUsuarios(): void {
    this.usuarioService.getAllUsuarios().subscribe({
      next: (data) => {
      this.usuarios = data;
      this.dataSource = new MatTableDataSource<Usuario>(this.usuarios);
      
    //asigno el paginator y el sort a la dataSource de la tabla, para que funcione la paginacion y el ordenamiento de la tabla, etc.  
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
    
    },
      error: (err) => {
        console.error('Error al cargar los usuarios:', err);
        this.notificationService.error('Error al cargar los usuarios');
      }

    });
  } 


  crearModificarUsuario(usuario: Usuario | null, isModif: boolean): void {

    const dialogRef = this.dialog.open(UsuarioForm, {
      width: '600px',
      height: '800px',
      data: { usuario, isModif } // Paso el usuario y el indicador de modificación al formulario
    });

    dialogRef.afterClosed().subscribe(result => {
      if (!result) {
        return; // Si no hay resultado, no hacer nada
      }

      // Si el resultado tiene un id, es una modificación, si no, es una creación
      if (usuario && isModif) {
       
        this.usuarioService.updateUsuario(result).subscribe({
          next: (data) => {
            console.log('Usuario modificado:', data);
            this.notificationService.success('Usuario modificado exitosamente');
            this.loadUsuarios(); // Recargar la lista después de modificar
          },
          error: (error) => {
            console.error('Error al modificar el usuario:', error);
            this.notificationService.error('Error al modificar el usuario');
          },
        });
      } else {
        this.usuarioService.createUsuario(result).subscribe({
          next: (data) => {
            console.log('Usuario creado:', data);
            this.notificationService.success('Usuario creado exitosamente');
            this.loadUsuarios(); // Recargar la lista después de crear
          },
          error: (error) => {
            console.error('Error al crear el usuario:', error);
            this.notificationService.error('Error al crear el usuario');
          },
        });
      }
    });


  }


  deleteUsuario(usuario: Usuario): void {
  
    if (confirm(`¿Estás seguro de eliminar el usuario "${usuario.userName}"?`)) {
      this.usuarioService.deleteUsuario(usuario.id).subscribe({
        next: () => {
          this.notificationService.success('Usuario eliminado exitosamente');
          this.loadUsuarios(); // Recargar la lista después de eliminar
        },
        error: (error) => {
          console.error('Error al eliminar el usuario:', error);
          
          this.notificationService.error('Error al eliminar el usuario');
          
        },
      });
    }
  }





}
