//el index es el punto de entrada de la aplicacion donde se definen las rutas

//importo el Router de express para definir las rutas de la aplicacion
import { Router } from "express";

import categorias from "./categorias"; //importo la subruta de categorias

//importo la subruta de clientes
import clientes from "./clientes";

//importo la subruta de productos
import productos from "./productos";

//importo la subruta de autenticacion
import auth from "./auth";

import usuarios from "./usuario"; //importo la subruta de usuarios
import facturas from "./factura"; //importo la subruta de facturas

//el router es UNA FUNCION DE EXPRESS QUE ME PERMITE DEFINIR RUTAS DE LA APLICACION
const ROUTES = Router(); //creo una constante ROUTES que es igual a Router() para definir las rutas de la aplicacion

ROUTES.use("/categorias", categorias); //ruta para categorias, categorias es la subruta importada arriba que esta en el archivo categorias.ts

//llamo a la subruta de clientes
ROUTES.use("/clientes", clientes); //ruta para clientes, clientes es la subruta importada arriba que esta en el archivo clientes.ts

//llamo a la subruta de productos
ROUTES.use("/productos", productos); //ruta para productos, productos es la subruta importada arriba que esta en el archivo productos.ts

ROUTES.use("/auth", auth); //ruta para autenticacion, auth es la subruta importada arriba archivo auth.ts

ROUTES.use("/usuarios", usuarios); //ruta para usuarios, usuarios es la subruta importada archivo usuarios.ts

ROUTES.use("/facturas", facturas); //ruta para facturas, facturas es la subruta importada archivo factura.ts

export default ROUTES; //exporto las rutas para usarlas en otro lado




//el flujo correcto seria app.ts -> routes/index.ts -> routes/categorias.ts -> controlador.ts que signidfica que
//app.ts es el punto de entrada de la aplicacion donde se define el servidor y se importan las rutas
//routes/index.ts es el archivo donde se definen las rutas principales de la aplicacion y se importan las subrutas
//routes/categorias.ts es la subruta para categorias donde se definen las rutas especificas para categorias y se importan los controladores
//controlador.ts es el archivo donde se definen los metodos que manejan la logica de negocio para cada ruta

