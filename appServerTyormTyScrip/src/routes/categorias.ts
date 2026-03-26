//esta es una subRuta para categorias

import { Router } from "express"; //IMPORTO EL ROUTER DE EXPRESS PARA DEFINIR LAS RUTAS DE LA APLICACION
import CategoriaController from "../controllers/CategoriasContoller"; //importo el controlador de categorias para usar sus metodos
//importo el middleware para validar los dtos
import { validateRequest } from "../middleware/validateRequest";

//importo el dto de categoria para usarlo en la validacion del middleware
import { CategoriaCreateUpdateDto } from "../dtos/CategoriaDto";
//los 2 puntos (..) significan que subo un nivel en la estructura de carpetas xq el archivo categorias.ts esta dentro de la carpeta routes y tengo q subir un nivel para llegar a la carpeta dtos
import { IdParamsDto } from "../dtos/idParamsDto";
//importo el middleware para validar el token jwt y el rol del usuario
import { checkJWT } from "../middleware/jwt";
//importo el middleware para validar el rol del usuario
import { checkRole } from "../middleware/role";
//importo el enum de roles de usuario para usarlo en el middleware de roles
import { UserRole } from "../enums/enums";

//el router es UNA FUNCION DE EXPRESS QUE ME PERMITE DEFINIR RUTAS DE LA APLICACION
const ROUTES = Router(); //creo una constante ROUTES que es igual a Router() para definir las rutas de la aplicacion


//ruta no protegida para obtener todas las categorias
//esta es la subRuta para categorias QUE DICE QUE
//esta linea lo que quiere decir es que cuando se haga una peticion get y esate vacia a la ruta /categorias/ me ejecute el metodo metodo del controlador 
ROUTES.get("/", CategoriaController.getAllCategorias); //ruta para categorias, la CategoriaController es el controlador importado arriba y el metodo getAllCategorias es el metodo del controlador que maneja la logica de negocio para esta ruta



//para indicarle a la ruta q id es un parametro se le ponen 2 puntos antes del id
//ejemplo de ruta para postamn con el id como parametro = http://localhost:3000/categorias/1 para obtener la categoria con id 1
//aqui uso el middleware para validar el dto antes de llegar al controlador con validateRequest y le paso el  dto que quiero validar y espesifico que es los params
ROUTES.get(
    "/:id", //le paso el id como parametro dinamico en la ruta 
    //uso el middleware para validar el token jwt en esta ruta protegida, lo pongo dentro de un array xq se pueden usar varios middlewares en una ruta
    //uso 3 middlewares en esta ruta, el primero es el checkJWT(archivo jwt.ts) para validar el token de autenticacion 
    //el segundo es el validateRequest para validar el dto de los parametros de la ruta x eso paso el dto Idparams por parametro al validateRequest y le digo que es para los params
    // y el tercero es el checkRole para validar que el rol del usuario sea admin o user para poder acceder a esta ruta o los q ponga en el array
    //uso el enumerador UserRole q esta en el archivo enums.ts para no poner los roles como string directamente y evitar errores de tipeo
    [checkJWT, checkRole([UserRole.ADMIN, UserRole.USER]), validateRequest({ params: IdParamsDto })], 
    //el metodo del controlador que maneja la logica de negocio para esta ruta
    CategoriaController.getCategoriaById); //ruta para obtener una categoria por id


    //nota: CUANDO PASO LOS 3 MINUTOS DEL TOKEN HAY QUE HACER LOGIN OTRA VEZ CON LA RUTA http://localhost:3000/auth/login
    //  PARA OBTENER UN NUEVO TOKEN 
    // XQ EL TOKEN EXPIRA Y YA NO SERA VALIDO PARA HACER PETICIONES A LAS RUTAS PROTEGIDAS 
    // COMO ESTA DE ARRIBA QUE USA EL MIDDLEWARE DE checkJWT PARA VALIDAR EL TOKEN Y VOLVERLO A COLOCAR EN EL HEADER,
    //  MANUALMENTE EN POSTMAN O AUTOMATICAMENTE EN EL FRONTEND SI LO IMPLEMENTO ASI.


//aqui uso el middleware para validar el dto antes de llegar al controlador con validateRequest y le paso el  dto que quiero validar y espesifico que es el body
ROUTES.post("/", 
    //tambien puedo usar los middleware poor separado sin un array pero es mas ordenado usar un array para los middlewares
    checkJWT, //middleware para validar el token jwt en esta ruta protegida(archivo jwt.ts)
    checkRole([UserRole.ADMIN]), //aqui valido el rol, solo admisn puede crear, no le paso id como parametro xq se obtiene del checkJWT cuando hace login(RUTA PROTEGIDA SIN LOGUIN NO SE ACCEDE)
    validateRequest({ 
    body: CategoriaCreateUpdateDto 
}), CategoriaController.crearCategoria); //ruta para crear una nueva categoria


//aqui uso el middleware para validar el dto antes de llegar al controlador con validateRequest y le paso el dto que quiero validar tanto en params como en body
//para indicarle a la ruta q id es un parametro se le ponen 2 puntos antes del id
ROUTES.patch("/:id", 
    checkJWT, //middleware para validar el token jwt en esta ruta protegida(archivo jwt.ts)
    validateRequest({ 
    params: IdParamsDto, body: CategoriaCreateUpdateDto 
}), CategoriaController.actualizarCategoria); //ruta para actualizar una categoria



//este x si quiero actualizar un estado de una categoria q existe pero esta desactivada tambien puedo uasr el pacth
//xq el put sustituye toda la entidad completa y el patch solo actualiza los campos que yo le envie
//para usar este tendria que hacer un metodo para activar o desactivar una categoria q no lo tengo en el controller aun
ROUTES.put("/:id", 
    checkJWT, //middleware para validar el token jwt en esta ruta protegida(archivo jwt.ts)
    validateRequest({ 
    params: IdParamsDto, body: CategoriaCreateUpdateDto 
}), CategoriaController.actualizarCategoria); //ruta para actualizar una categoria usando el metodo put


//para indicarle a la ruta q id es un parametro se le ponen 2 puntos antes del id
//ejemplo de ruta para postamn con el id como parametro = http://localhost:3000/categorias/1 para eliminar la categoria con id 1
//aqui uso el middleware para validar el dto antes de llegar al controlador con validateRequest y le paso el  dto que quiero validar y espesifico que es los params
ROUTES.delete("/:id", 
    checkJWT, //middleware para validar el token jwt en esta ruta protegida(archivo jwt.ts)
    validateRequest({ 
    params: IdParamsDto 
}), CategoriaController.eliminarCategoria); //ruta para eliminar una categoria


//exporto las rutas para usarlas en el controlador
export default ROUTES; //exporto las rutas para usarlas en otro lado



//el flujo correcto seria app.ts -> routes/index.ts -> routes/categorias.ts -> controlador.ts que signidfica que
//app.ts es el punto de entrada de la aplicacion donde se define el servidor y se importan las rutas
//routes/index.ts es el archivo donde se definen las rutas principales de la aplicacion y se importan las subrutas
//routes/categorias.ts es la subruta para categorias donde se definen las rutas especificas para categorias y se importan los controladores
//controlador.ts es el archivo donde se definen los metodos que manejan la logica de negocio para cada ruta

