import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { MATERIAL_IMPORTS } from '../../../shared/material-imports';
import { ClienteService } from '../../../service/cliente.service';
import { MatTableDataSource } from '@angular/material/table';
import { MatSort } from '@angular/material/sort';
import { MatPaginator } from '@angular/material/paginator';
import { Cliente } from '../../../models/cliente.model';
import { Router } from '@angular/router';


@Component({
  selector: 'app-lista-clientes',
  imports: [ ...MATERIAL_IMPORTS ],
  templateUrl: './lista-clientes.html',
  styleUrl: './lista-clientes.scss',
})
export class ListaClientes implements OnInit {

//inyeccion dependencia 
  private clienteService = inject(ClienteService);

  //Inyección del Router para redireccionar después de crear un cliente, etc.
  private router = inject(Router); 


  // Variable para almacenar los clientes
  clientes: Cliente[] = [];


  //el id, name, actions son los campos de la tabla visual
  displayedColumns: string[] = ['id', 'nombre', 'acciones'];
  dataSource!: MatTableDataSource<Cliente>;


  /* explicacion del paginator y el sort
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



  /* explicacion del onInit
  este es un hook que significa que se va a ejecutar cuando el componente se inicialice, es decir, cuando se cargue en la página, etc.
  el ngOnInit es un método del ciclo de vida de los componentes en Angular, que se ejecuta después de que el 
  componente ha sido inicializado, es decir, después de que se han cargado las propiedades del componente, etc.
  en este método es donde se suele hacer la lógica para cargar los datos que necesita el componente, 
  como por ejemplo, llamar a un servicio para obtener las categorias, etc.
  */
  ngOnInit(): void {

    this.loadClientes(); 

  } 


/* Explicacion del paginator y el sort 
Asigno el paginador y el sort a la dataSource de la tabla, para que funcione la paginacion 
y el ordenamiento de la tabla, etc.
lo coloco aqui porque necesito que se carguen las categorias primero para poder asignar el paginador 
y el sort a la dataSource de la tabla, y que funcione la paginacion y el ordenamiento de la tabla, etc. 
*/
  loadClientes(): void { 
/*
El datasource = new MatTableDataSource es para crear una nueva instancia de 
la clase MatTableDataSource, que es una clase que se utiliza para manejar 
los datos de una tabla en Angular Material, etc.
le paso como parámetro el array de clientes que obtengo del servicio, 
para que la tabla pueda mostrar los datos de los clientes, etc.
*/
    this.clienteService.getAllClientes().subscribe({
      next: (response: any) => {
        this.clientes = response.data;
        this.dataSource = new MatTableDataSource<Cliente>(this.clientes);

        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;

      },
      error: (err) => {
        console.error('Error al cargar los clientes:', err);
      }
    });
  }

/*
navigate es un método del Router que se utiliza para redireccionar a una página, etc.
le paso como parámetro un array con la ruta a la que quiero redireccionar, en este caso, 
la ruta es '/formCliente', que es la ruta de la página de creación de cliente, etc.
*/
  goFormCreateCliente(): void {
    //Redirecciona a la página de creación de cliente
    this.router.navigate(['/formCliente']); 

  }  




  //este método es para aplicar un filtro a la tabla de categorias, lo uso en el html para filtrar las categorias por nombre, etc.
  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }


}
