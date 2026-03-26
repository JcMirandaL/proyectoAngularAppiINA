//contoller para manejar la logica de negocio relacionada con usuarios cambio de contraseña, recuperacion de cuenta, etc.

//importo Request y Response de express para tipar los parametros de los metodos
import { Request, Response } from "express";
//importo el data source para acceder a la base de datos
import { AppDataSource } from "../data-source";
//importo la entidad Usuario para usarla en el repositorio
import { Usuario } from "../entities/Usuario";

//lo exporto para usarlo en las rutas de usuarios
export class UsuarioController {
    // métodos para manejar la lógica de negocio relacionada con usuarios

    static createUsuario = async (req: Request, res: Response) => {
        // lógica para crear un usuario

        //manejo de errores
        try {
            //destrructuro el body de la req para obtener los datos del usuario
            const { userName, password, rol } = req.body;

            //validaciones de reglas de negocio para crear un usuario, primero voy a la base de datos a ver si ya existe un usuario con ese userName

            const repositorioUsuario = AppDataSource.getRepository(Usuario); //obtengo el repositorio de usuarios

            //el await espera a que se resuelva la promesa de la busqueda en la base de datos
            const usuarioExistente = await repositorioUsuario.findOneBy({ userName }); //busco un usuario con ese userName

            if (usuarioExistente) {
                //si ya existe un usuario con ese userName, retorno un error 400 (bad request)
                return res.status(400).json({ message: "El userName(correo electronico) ya está en uso." });
            }
        


            //si no existe, creo un nuevo usuario
            const nuevoUsuario = repositorioUsuario.create({
                userName,
                password,
                rol
            });
            
            //antes de guardar el usuario encripto la contraseña
            //llamo al metodo hashPassword q esta en la entidad Usuario
            //hasheo la contraseña antes de guardar el usuario
            nuevoUsuario.hashPassword();

            //guardo el nuevo usuario en la base de datos
            await repositorioUsuario.save(nuevoUsuario);

            //retorno el usuario creado con codigo 201 (created)
            return  res.status(201).json(
                {message: "Usuario creado exitosamente.",
                //aqui devuelvo el usuario creado con los datos como para q confirme con q datos se creo
                data: nuevoUsuario});

        } catch (error) {
            //con codigo 500 indico que hubo un error del servidor
            return res.status(500).json({ 
                message: "Error al crear el usuario." + ": " + (error as Error).message.toUpperCase() 
            });
        }

    };

}