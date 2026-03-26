//jason web token arcivo de middleware para validar el token de autenticacion en las rutas protegidas

//importo los tipos de express
import { Request, Response, NextFunction } from "express";

import config from "../config/config"; //importo la configuracion para obtener la palabra secreta del jwt, sin llaves xq es un export default

//importo la libreria jsonwebtoken para verificar los tokens de autenticacion
import * as jwt from "jsonwebtoken";

//exporto para usarlo en las rutas ejm categorias.ts
//funcion middleware para validar el token jwt
export const checkJWT = (req: Request, res: Response, next: NextFunction) => {
    //logica para validar el token jwt
    //el token se envia al servidor por el header en el campo key y value

    //obtengo el token del request del header, lo casteo a string xq el header puede ser string o string[] o undefined
    const token = req.headers["token"] as string | undefined; 

    //si no hay token, retorno un error 401 (unauthorized)
    if (!token) {
        //si no hay token, retorno un error 401 (unauthorized)
        return res.status(401).json({ message: "No autorizado." });
    }

    //si encontro el token, lo verifico con la palabra secreta
    try {
        //el jwt tiene un metod verify para verificar el token con la palabra secreta, si el token es valido devuelve el payload del token, si no es valido lanza un error
        //verifico el token con la palabra secreta que pase x parametro al verify
        const decoded = jwt.verify(token, config.jwtSecret) as { userId: number }; //casteo el resultado a un objeto con la propiedad userId de tipo number para almacennar el id en la variable decoded

        (req as any).userId = decoded.userId; //almaceno el id del usuario en el request para usarlo en los controladores, uso 'as any' para evitar error de typescript al agregar una propiedad al objeto req, para obtener el id del request y usarlo en el role.ts popr ejemplo


        //una vez verificado el token, genero un nuevo token para extender la sesion del usuario
        //si todo ok genero un token de autenticacion con tiempo renovado
        //jwt.sign crea el token
        //cada vez que el usuario hace una peticion con un token valido, se le renueva el token por otro nuevo con tiempo renovado
        const refreshToken = jwt.sign(
            //el payload es un espacio dentro del token para guardar informacion del usuario
            //payload del token con los datos del usuario, solo el id en este caso xq es lo minimo necesario
            { userId: decoded.userId },
            config.jwtSecret, // palabra secreta para firmar el token, la tengo en el archivo de config.ts
            { expiresIn: "3m" } // tiempo de expiracion del token 3 minutos en este caso
        );
        
                    //nota: CUANDO PASO LOS 3 MINUTOS DEL TOKEN HAY QUE HACER LOGIN OTRA VEZ CON LA RUTA http://localhost:3000/auth/login
            //  PARA OBTENER UN NUEVO TOKEN 
            // XQ EL TOKEN EXPIRA Y YA NO SERA VALIDO PARA HACER PETICIONES A LAS RUTAS PROTEGIDAS 
            // COMO ESTA en las rutas del archivo routes EL MIDDLEWARE DE checkJWT PARA VALIDAR EL TOKEN Y VOLVERLO A COLOCAR EN EL HEADER,
            //  MANUALMENTE EN POSTMAN O AUTOMATICAMENTE EN EL FRONTEND SI LO IMPLEMENTO ASI.
        
        //devolver token por header no por body xq es mas seguro, si lo quiero devolver por el body lo pongo abajo en el json junto con el rol
        res.setHeader("token", refreshToken); //setHeader para agregar un header a la respuesta con el token de autenticacion
        //el token lo peudo guardar en el localstorage del navegador en el frontend para usarlo en las peticiones de autenticacion

    } catch (error) {
        return res.status(401).json({ message: "No autorizado." });
    }

    //le digo next para que continue con la ejecucion de la ruta en el archivo de rutas ej: categorias.ts
    next();
};