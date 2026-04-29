import { AfterViewInit, Component, inject, OnInit, viewChild, ViewChild } from '@angular/core';
import { CategoriaService } from '../../../service/categoria-service';
import { Categoria } from '../../../models/categoria.model';
import { MATERIAL_IMPORTS } from '../../../shared/material-imports';
import { MatSort } from '@angular/material/sort';
import { MatPaginator } from '@angular/material/paginator';
import { MatTable, MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { CategoriaForm } from '../categoria-form/categoria-form';
import { NotificationService } from '../../../service/notifications.service';
import { MatSnackBarModule } from '@angular/material/snack-bar';


@Component({
  selector: 'app-lista-categoria',
  imports: [...MATERIAL_IMPORTS, MatSnackBarModule],
  templateUrl: './lista-categoria.html',
  styleUrl: './lista-categoria.scss',
})

//el implements OnInit es para decir que esta clase va a implementar el hook ngOnInit, que es un método del 
//ciclo de vida de los componentes en Angular, que se ejecuta después de que el componente ha sido inicializado, 
//es decir, después de que se han cargado las propiedades del componente, etc.
export class ListaCategoria implements OnInit {

  // Inyección del servicio de notificaciones para mostrar mensajes de éxito o error en la interfaz de usuario, etc.
  private notificationService = inject(NotificationService); 

  // Inyección del servicio de dialogos de Angular Material para poder usar sus métodos, como el open, etc.
  private dialog = inject(MatDialog);


  // Inyección del servicio de categorias para poder usar sus métodos, como el getAllCategorias, etc.
  private categoriaService = inject(CategoriaService);

  // Variable para almacenar las categorias que se van a mostrar en la interfaz de usuario, etc.
  categorias: Categoria[] = [];

  //el id, name, actions son los campos de la tabla visual
  displayedColumns: string[] = ['id', 'nombre', 'acciones'];
  // dataSource!: MatTableDataSource<Categoria>;
  dataSource = new MatTableDataSource<Categoria>([]);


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
  @ViewChild(MatTable) table!: MatTable<Categoria>;


  /*Explicacion del hook ngOnInit:
  este es un hook que significa que se va a ejecutar cuando el componente se inicialice, es decir, cuando se cargue en la página, etc.
  el ngOnInit es un método del ciclo de vida de los componentes en Angular, que se ejecuta después de que el 
  componente ha sido inicializado, es decir, después de que se han cargado las propiedades del componente, etc.
  en este método es donde se suele hacer la lógica para cargar los datos que necesita el componente, 
  como por ejemplo, llamar a un servicio para obtener las categorias, etc.
  */
  ngOnInit(): void {

    // Llamo al método para cargar las categorias cuando el componente se inicialice, para mostrar las categorias en la interfaz de usuario, etc.
    this.loadCategorias();

  }


  //metodo para cargar las categorias
  loadCategorias(): void {

    //el subscribe es para escuchar la respuesta de la API cuando llame al método getAllCategorias del servicio de categorias, 
    //que es una llamada asincrona a la API, y manejar la respuesta de acuerdo a si la peticion fue exitosa o no, 
    //y mostrar las categorias en la interfaz de usuario, etc.
    this.categoriaService.getAllCategorias().subscribe({
      next: (data) => {

        // // Asigno las categorias obtenidas de la API a la variable categorias para mostrarlas en la interfaz de usuario, etc.
        // this.categorias = data;

        // //cuando se obtienen las categorias se asignan a la dataSource de la tabla, para que se muestren en la tabla de la interfaz de usuario, etc.
        // this.dataSource = new MatTableDataSource<Categoria>(this.categorias);
        this.dataSource.data = data; // Asigno las categorias obtenidas de la API a la dataSource de la tabla, para que se muestren en la tabla de la interfaz de usuario, etc.
        this.table.renderRows(); // Renderizo las filas de la tabla para que se actualicen los datos en la tabla de la interfaz de usuario, etc.


        // // Asigno el paginador y el sort a la dataSource de la tabla, para que funcione la paginacion 
        // //y el ordenamiento de la tabla, etc.
        // //lo coloco aqui porque necesito que se carguen las categorias primero para poder asignar el paginador 
        // //y el sort a la dataSource de la tabla, y que funcione la paginacion y el ordenamiento de la tabla, etc.
        // this.dataSource.paginator = this.paginator;
        // this.dataSource.sort = this.sort;
      },
      error: (error) => {
        // Imprimo el error en la consola para verificar que se está manejando correctamente, etc.
        console.error('Error al cargar las categorias:', error);
        this.notificationService.error('Error al cargar las categorias');
      }
    });

  }



  //este hook se ejecuta despues del onInit, y es para asignar el paginador y el sort a la dataSource de la tabla, 
  //para que funcione la paginacion y el ordenamiento de la tabla, etc.
  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }


  //este método es para aplicar un filtro a la tabla de categorias, lo uso en el html para filtrar las categorias por nombre, etc.
  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }



  //en parametor recibe una categoria para modifcar o null para cerar y un boilealo para identificar si es modificar o detalles
  //el dialog es el modal de Angular Material para mostrar el formulario de categoria
  crearModificarCategoria(categoria: Categoria | null, isModif: boolean): void {

    //dialog es para mostar el modal de Angular Material, el open es para abrir el modal, 
    //y le paso como parametro el componente del formulario de categoria, y un objeto con las 
    //configuraciones del modal
    const dialogRef = this.dialog.open(CategoriaForm, {
      width: '600px',
      height: '800px',
      // Puedes pasar datos si es necesario, por ejemplo, para editar o crear 
      data: { categoria, isModif: isModif } // Paso la categoria y el booleano para que el formulario sepa si es para modificar o para mostrar detalles, etc.

    });
    //despues de cerrar el dialogo, se ejecuta este bloque de código para manejar la respuesta del formulario, etc.
    dialogRef.afterClosed().subscribe(result => {
      //si no trae valores q retorne
      if (!result) {
        return;
      }

      if (isModif && categoria) {
        this.categoriaService.updateCategoria(result).subscribe({
          next: (data) => {
            console.log('Categoria actualizada:', data);
            this.notificationService.success('Categoria actualizada exitosamente');
            this.loadCategorias(); // Recargar las categorias para mostrar la categoria actualizada en la tabla, etc.
          },
          error: (error) => {
            console.error('Error al actualizar la categoria:', error);
            this.notificationService.error('Error al actualizar la categoria');
          }
        });

      } else {

        //llamo al servicio de categorias para crear una nueva categoria con los datos obtenidos del formulario, etc.
        this.categoriaService.createCategoria(result).subscribe({
          next: (data) => {
            console.log('Categoria creada:', data);
            this.notificationService.success('Categoria creada exitosamente');
            this.loadCategorias(); // Recargar las categorias para mostrar la nueva categoria en la tabla, etc.
          },
          error: (error) => {
            console.error('Error al crear la categoria:', error);
            this.notificationService.error('Error al crear la categoria');
          }
        });
    
      }
    });
  }



  deleteCategory(cat: Categoria): void {

    if (confirm(`¿Estás seguro de eliminar la categoría "${cat.nombre}"?`)) {
      this.categoriaService.deleteCategoria(cat.id).subscribe({
        next: () => {
          this.notificationService.success('Categoría eliminada exitosamente');
          this.loadCategorias(); // Recargar la lista después de eliminar
        },
        error: (error) => {
          console.error('Error al eliminar la categoría:', error);
          this.notificationService.error('Error al eliminar la categoría');
        },
      });
    }

  }





}
