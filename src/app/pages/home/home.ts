import { Component, inject, ViewChild } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { MATERIAL_IMPORTS } from '../../shared/material-imports';
import { Footer } from "../../layout/footer/footer";
import { AuthService } from '../../service/authServices';
import { MatSidenav } from '@angular/material/sidenav';


@Component({
  //este es el nombre del componente, con el que lo voy a llamar desde el html, en este caso desde el app.html
  selector: 'app-home',
  //LOS tres puntos "..." ES PARA inyectar los elementos dEL ARRAY MATERIAL_IMPORTS, 
  // QUE ES DONDE ESTÁN TODOS LOS COMPONENTES DE ANGULAR MATERIAL QUE QUIERO USAR EN ESTE COMPONENTE
  //este import tengo que ponerlo en cada componete q use ang material (...MATERIAL_IMPORTS), o sino tendría que ir a cada componente a agregar los imports de angular material
  imports: [...MATERIAL_IMPORTS, Footer, RouterOutlet, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {

  //Inyección del servicio de autenticación para poder usar sus métodos, como el logout, etc.
  authService = inject(AuthService); 

  //Inyección del Router para poder redireccionar después del logout, etc.
  router = inject(Router)


  //esto para quitar las opciones de menu siu no esta logueado
  //el ? es para decir que esta variable puede ser null, porque el sidenav no siempre va a estar presente en el html, solo va a estar presente cuando el usuario esté autenticado, entonces cuando el usuario no esté autenticado, el sidenav no va a estar presente, y por lo tanto esta variable va a ser null, entonces le pongo el ? para decir que esta variable puede ser null, y así evitar errores de tipo en el código cuando intente acceder a esta variable y el sidenav no esté presente
  //esto lo crea en memoria para poder controlar el sidenav desde el código, como por ejemplo, para abrirlo o cerrarlo programáticamente, etc.
  @ViewChild('sidenav') sidenav?: MatSidenav; // Referencia al sidenav para controlarlo desde el código, como abrirlo o cerrarlo programáticamente

  //llamo a la señal isAuthenticated del servicio de autenticación para saber si el usuario está autenticado o no, y así mostrar u ocultar el menú lateral en el html, dependiendo de si el usuario está logueado o no
  isAuthenticated = this.authService.isAuthenticated; // Señal que indica si el usuario está autenticado, la uso en el html para mostrar u ocultar el menú lateral dependiendo de si el usuario está logueado o no


  // Variable para el título de la página, lo llamo desde el html con {{titulo}}
  titulo: string = "Bienvenido a la página de InaHome!";

  //esta variable es para controlar si el menú lateral está abierto o cerrado, la uso en el html del header para mostrar u ocultar el menú lateral
  opened = true;
 

  //esta variable es un array de objetos que representa los ítems del menú lateral, 
  //cada objeto tiene un icono, una etiqueta y una ruta a la que navega cuando se hace clic en el ítem
  menuItems = [
    { icon: 'home', label: 'Home', route: '/dashboard' },
    { icon: 'category', label: 'Categorías', route: '/listaCategorias' },
    { icon: 'groups', label: 'Clientes', route: '/listaClientes' },
    { icon: 'people', label: 'Usuarios', route: '/listaUsers' },
    { icon: 'settings', label: 'Configuración', route: '/listaCategorias' },
  ];

  //este método es para abrir o cerrar el menú lateral programáticamente, lo uso en el html del header para mostrar u ocultar el menú lateral cuando se hace clic en el ícono de menú del header, para que el usuario pueda abrir o cerrar el menú lateral cuando quiera
  toggleMenu(): void {
    if (this.authService.isAuthenticated()) {
      this.sidenav?.toggle(); // Abre o cierra el menú lateral programáticamente
    }
  }

//este método es para cerrar el menú lateral programáticamente, lo uso en el html del header para cerrar el menú lateral cuando se hace clic en un ítem del menú, para que no quede abierto después de navegar a la página correspondiente al ítem del menú
  closeMenu(): void {
    if (this.authService.isAuthenticated()) {
      this.sidenav?.close(); // Cierra el menú lateral programáticamente
    }
  }


  logout(): void {
    this.authService.logout(); // Llama al método de logout del servicio de autenticación para cerrar la sesión del usuario
    this.closeMenu(); // Cierra el menú lateral después de hacer logout
    this.router.navigate(['/login'], { replaceUrl: true }); // Reemplaza la URL actual para evitar que el usuario pueda volver al login con el botón de atrás del navegador;
  }

}
