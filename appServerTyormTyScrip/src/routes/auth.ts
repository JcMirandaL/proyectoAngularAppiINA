
//importo el router de express para definir las rutas de autenticacion
import { Router } from "express";
//Importo el controlador de autenticacion
import { AuthController } from "../controllers/AuthController";
//impoprto el middleware para validar las peticiones
import { validateRequest } from "../middleware/validateRequest";
//importo el DTO para validar el login de usuarios
import { loginDto } from "../dtos/LoginDto";

//el router es UNA FUNCION DE EXPRESS QUE ME PERMITE DEFINIR RUTAS DE LA APLICACION
const ROUTES = Router(); 

//un post xq el login envia datos y no solo los pide
//y el controlador es el que maneja la logica de negocio
ROUTES.post("/login", validateRequest({
    //uso el DTO para validar el body de la peticion de login con validateRequest
    body: loginDto
}), AuthController.login); //ruta para el login de usuarios


//ruta para refrescar el token de autenticacion usando el refresh token
ROUTES.post("/refresh", AuthController.refresh); 

    
export default ROUTES; //exporto las rutas para usarlas en otro lado