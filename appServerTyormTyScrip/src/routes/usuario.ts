
//importo el router de express para definir las rutas de usuarios
import { Router } from "express";

//Importo el DTO para validar la creacion y actualizacion de usuarios(validaciones con decoradores)
import {createUpdateUsuarioDto} from "../dtos/UsuarioDto";

//Importo el controlador de usuarios
import { UsuarioController } from "../controllers/UsuarioController";
import { validateRequest } from "../middleware/validateRequest";
import { checkJWT } from "../middleware/jwt";
import { checkRole } from "../middleware/role";
import { UserRole } from "../enums/enums";
import { IdParamsDto } from "../dtos/idParamsDto";

//variable para definir las rutas de la aplicacion
const ROUTES = Router();

ROUTES.get("/", UsuarioController.getAllUsuarios); //ruta para obtener todos los usuarios llamo al controiller y su metodo getAllUsuarios


ROUTES.get("/:id", UsuarioController.getUsuarioById); //ruta para obtener un usuario por su id llamo al controiller y su metodo getUsuarioById


//ruta para crear un usuario llamo al controiller y su mmetodo createUsuario
ROUTES.post("/", 
    //middleware para validar el token jwt en esta ruta protegida(archivo jwt.ts)
    checkJWT, 
    //aqui valido el rol, solo admisn puede crear, no le paso id como parametro xq se obtiene del checkJWT cuando hace login(RUTA PROTEGIDA SIN LOGUIN NO SE ACCEDE)
    checkRole([UserRole.ADMIN]), 
    validateRequest({
    //uso el DTO para validar el body de la peticion al crear un usuario
    body: createUpdateUsuarioDto,
    //llamo al metodo createUsuario del controlador UsuarioController
}) , UsuarioController.createUsuario);


ROUTES.patch("/:id", 
    //middleware para validar el token jwt en esta ruta protegida(archivo jwt.ts)
    checkJWT, 
    //aqui valido el rol, solo admisn puede actualizar, no le paso id como parametro xq se obtiene del checkJWT cuando hace login(RUTA PROTEGIDA SIN LOGUIN NO SE ACCEDE)
    checkRole([UserRole.ADMIN]), 
    validateRequest({
    //uso el DTO para validar el body de la peticion al actualizar un usuario
    body: createUpdateUsuarioDto
    //llamo al metodo updateUsuario del controlador UsuarioController
}) , UsuarioController.updateUsuario);


ROUTES.delete("/:id", 
    //middleware para validar el token jwt en esta ruta protegida(archivo jwt.ts)
    checkJWT, 
    //aqui valido el rol, solo admisn puede ELIMINAR, no le paso id como parametro xq se obtiene del checkJWT cuando hace login(RUTA PROTEGIDA SIN LOGUIN NO SE ACCEDE)
    checkRole([UserRole.ADMIN]), 
    validateRequest({
    //uso el DTO para validar los parametros de la peticion al eliminar un usuario
    params: IdParamsDto
    //llamo al metodo deleteUsuario del controlador UsuarioController
}) , UsuarioController.deleteUsuario);

//exporto la ruta para usarla en el controlador y en el index de rutas
export default ROUTES;