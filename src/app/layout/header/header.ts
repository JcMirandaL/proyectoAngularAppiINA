import { Component } from '@angular/core';
import { MATERIAL_IMPORTS } from '../../shared/material-imports';

@Component({
  selector: 'app-header',
  //raouterlink es para poder usar el routerlink en el html del header, para navegar entre las páginas
  imports: [...MATERIAL_IMPORTS],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})

export class Header {
  // //esta variable es para controlar si el menú lateral está abierto o cerrado, la uso en el html del header para mostrar u ocultar el menú lateral
  // opened = true;

  // //esta variable es un array de objetos que representa los ítems del menú lateral, 
  // //cada objeto tiene un icono, una etiqueta y una ruta a la que navega cuando se hace clic en el ítem
  // menuItems = [
  //   { icon: 'home', label: 'Inicio', route: '/inicio' },
  //   { icon: 'person', label: 'Perfil', route: '/perfil' },
  //   { icon: 'dashboard', label: 'Dashboard', route: '/dashboard' },
  //   { icon: 'shopping_cart', label: 'Pedidos', route: '/pedidos' },
  //   { icon: 'settings', label: 'Configuración', route: '/configuracion' }
  // ];
}
