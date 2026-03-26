import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { MATERIAL_IMPORTS } from '../../shared/material-imports';
import { Header } from "../../layout/header/header";
import { Footer } from "../../layout/footer/footer";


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
  // Variable para el título de la página, lo llamo desde el html con {{titulo}}
  titulo: string = "Bienvenido a la página de InaHome!";

  //esta variable es para controlar si el menú lateral está abierto o cerrado, la uso en el html del header para mostrar u ocultar el menú lateral
  opened = true;

  //esta variable es un array de objetos que representa los ítems del menú lateral, 
  //cada objeto tiene un icono, una etiqueta y una ruta a la que navega cuando se hace clic en el ítem
  menuItems = [
    { icon: 'home', label: 'Inicio', route: '/inicio' },
    { icon: 'person', label: 'Perfil', route: '/perfil' },
    { icon: 'dashboard', label: 'Dashboard', route: '/dashboard' },
    { icon: 'shopping_cart', label: 'Pedidos', route: '/pedidos' },
    { icon: 'settings', label: 'Configuración', route: '/configuracion' },
  ];

}
