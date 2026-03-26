
//importo el router de express para definir las rutas de usuarios
import { Router } from "express";

//Importo el DTO para validar la creacion y actualizacion de usuarios(validaciones con decoradores)
import {createUpdateUsuarioDto} from "../dtos/UsuarioDto";

//Importo el controlador de usuarios
import { UsuarioController } from "../controllers/UsuarioController";
import { validateRequest } from "../middleware/validateRequest";

//variable para definir las rutas de la aplicacion
const ROUTES = Router();

//ruta para crear un usuario llamo al controiller y su mmetodo createUsuario
ROUTES.post("/", validateRequest({
    //uso el DTO para validar el body de la peticion al crear un usuario
    body: createUpdateUsuarioDto
    //llamo al metodo createUsuario del controlador UsuarioController
}) , UsuarioController.createUsuario);

//exporto la ruta para usarla en el controlador y en el index de rutas
export default ROUTES;