import { Component } from '@angular/core';
import { MATERIAL_IMPORTS } from '../../shared/material-imports';

@Component({
  selector: 'app-footer',
  //LOS tres puntos "..." ES PARA inyectar los elementos dEL ARRAY MATERIAL_IMPORTS, 
  // QUE ES DONDE ESTÁN TODOS LOS COMPONENTES DE ANGULAR MATERIAL QUE QUIERO USAR EN ESTE COMPONENTE
  //este import tengo que ponerlo en cada componete q use ang material (...MATERIAL_IMPORTS), o sino tendría que ir a cada componente a agregar los imports de angular material
  imports: [...MATERIAL_IMPORTS],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {}
