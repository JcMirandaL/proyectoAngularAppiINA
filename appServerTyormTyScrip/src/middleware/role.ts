//archivo para el middleware de roles de usuario en las rutas protegidas

//importo los tipos de express
import { Request, Response, NextFunction } from "express";

import { AppDataSource } from "../data-source"; //importo el data source para acceder a la base de datos
import { Usuario } from "../entities/Usuario"; //importo la entidad Usuario para usarla en el repositorio

//exporto para usarlo en las rutas ejm categorias.ts
//funcion middleware para validar el rol del usuario
//rolesPermitidos es un array de strings con los roles permitidos para acceder a la ruta, lo paso como parametro al middleware en las rutas protegidas (checkRole(["ADMIN"]) por ejemplo para que solo los usuarios con rol ADMIN puedan acceder a esa ruta)
export const checkRole = (rolesPermitidos: string[]) => {

    //retorno una funcion middleware que recibe los parametros req, res y next para usarlos en la logica del middleware
    return async (req: Request, res: Response, next: NextFunction) => {
        
        //el as any es para decirle a typescript que el req tiene una propiedad userId que le puse en el middleware de jwt.ts, xq por defecto el tipo Request no tiene esa propiedad y me da error al intentar acceder a ella, con el as any le digo que confie en mi y que el req tiene esa propiedad userId para poder acceder a ella sin error de typescript
        const userId = (req as any).userId; //obtengo el id del usuario del request, lo puse en el request en el middleware de jwt.ts

        //aqui iria la logica para obtener el rol del usuario de la base de datos usando el userId

        //valido que si venga un id de usuario en el request
        if (!userId) {
            return res.status(401).json({ message: "No autorizado." });
        }

        const repositorioUsuario = AppDataSource.getRepository(Usuario); //obtengo el repositorio de usuarios

        //busco el usuario por su id
        const usuario = await repositorioUsuario.findOneBy({ id: userId });

        //si no existe el usuario
        if (!usuario) {
            return res.status(401).json({ message: "No autorizado." });
        }

        //el includes verifica si el rol del usuario esta en el array de roles permitidos
        if (!rolesPermitidos.includes(usuario.rol)) { //en parametros le paso el id de usuario y el rol 
            return res.status(403).json({ message: "No autorizado." }); //retorno un error 403 (forbidden)
        }

        next(); //si el rol es valido, continuo con la ejecucion de la ruta en el archivo de rutas ej: categorias.ts

    };

};