//contoller para manejar la logica de negocio relacionada con usuarios cambio de contraseña, recuperacion de cuenta, etc.

//importo Request y Response de express para tipar los parametros de los metodos
import { Request, Response } from "express";
//importo el data source para acceder a la base de datos
import { AppDataSource } from "../data-source";
//importo la entidad Usuario para usarla en el repositorio
import { Usuario } from "../entities/Usuario";
import { UsuarioMapper } from "../mappers/UsuarioMapper";


//lo exporto para usarlo en las rutas de usuarios
export class UsuarioController {
    // métodos para manejar la lógica de negocio relacionada con usuarios

    static getAllUsuarios = async (req: Request, res: Response) => {

        try {
            const repositorioUsuario = AppDataSource.getRepository(Usuario); //obtengo el repositorio de usuarios

            const listaUsuarios = await repositorioUsuario.find({
                where: { estado: true }//solo busco los usuarios activos, es decir, con estado true
            }); //busco todos los usuarios en la base de datos
    
            if (listaUsuarios.length === 0) {
                return res.status(404).json({ message: "No se encontraron usuarios." });
            }

            return res.json(
                UsuarioMapper.toResponseDtoList(listaUsuarios)
            ); //retorno los usuarios encontrados

        } catch (error) {
            return res.status(500).json({ message: "Error al obtener los usuarios." + ": " + (error as Error).message.toUpperCase() });
        }


    }


    static getUsuarioById = async (req: Request, res: Response) => {

        try {
            const { id } = req.params; //desestructuro el id de los parametros de la req
            const repositorioUsuario = AppDataSource.getRepository(Usuario); //obtengo el repositorio de usuarios

            const usuario = await repositorioUsuario.findOneBy({ 
                id: Number(id), 
                estado: true 
            }); //busco un usuario por su id y que este activo (estado true)
            
            if (!usuario) {
                return res.status(404).json({ 
                    message: `El usuario con id ${id} no existe o no esta activo` 
                });
            }

            return res.status(200).json({
                message: "Usuario encontrado exitosamente.",
            
                data: UsuarioMapper.toResponseDto(usuario)
            }); //retorno el usuario encontrado
        } catch (error) {
            return res.status(500).json({ message: "Error al obtener el usuario." + ": " + (error as Error).message.toUpperCase() });
        }
    };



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
            return  res.status(201).json({
                message: "Usuario creado exitosamente.",
                //aqui devuelvo el usuario creado con los datos como para q confirme con q datos se creo
                data: UsuarioMapper.toResponseDto(nuevoUsuario)
            });

        } catch (error) {
            //con codigo 500 indico que hubo un error del servidor
            return res.status(500).json({ 
                message: "Error al crear el usuario." + ": " + (error as Error).message.toUpperCase() 
            });
        }

    };



    static updateUsuario = async (req: Request, res: Response) => {

        try {
            const { id } = req.params; //desestructuro el id de los parametros de la req
            const { userName, password, rol } = req.body; //desestructuro el body de la req para obtener los datos a actualizar

            const repositorioUsuario = AppDataSource.getRepository(Usuario); //obtengo el repositorio de usuarios

            const usuario = await repositorioUsuario.findOneBy({ id: Number(id) }); //busco un usuario por su id

            if (!usuario) {
                return res.status(404).json({ message: `El usuario con id ${id} no existe` });
            }

            const userNameExist = await repositorioUsuario.findOneBy({ userName }); //busco un usuario con ese userName

             //valido si existe un usuario con el mismo userName y que no sea el mismo que estoy actualizando
             //diferente id, lo casteo xq siempre viene como string desde req.params
             if (userNameExist && userNameExist.id !== Number(id)) {
                return res.status(400).json({
                    message: `Ya existe un usuario con ese userName, debe ser diferente`,
                });
             }
            
            //si el usuario existe, actualizo sus datos
            usuario.userName = userName;
            usuario.password = password;
            usuario.rol = rol;

            //antes de guardar el usuario encripto la contraseña
            //llamo al metodo hashPassword q esta en la entidad Usuario
            //hasheo la contraseña antes de guardar el usuario
            usuario.hashPassword();

            //guardo el usuario actualizado en la base de datos
            await repositorioUsuario.save(usuario);

            //retorno el usuario actualizado con codigo 200 (ok)
            return res.status(200).json({
                message: "Usuario actualizado exitosamente.",
                data: UsuarioMapper.toResponseDto(usuario)
            });


        } catch (error) {
            //con codigo 500 indico que hubo un error del servidor
            return res.status(500).json({ 
                message: "Error al actualizar el usuario." + ": " + (error as Error).message.toUpperCase() 
            });
        }

    }




    static deleteUsuario = async (req: Request, res: Response) => {

        try {
            const { id } = req.params; //desestructuro el id de los parametros de la req
            const repositorioUsuario = AppDataSource.getRepository(Usuario); //obtengo el repositorio de usuarios

            const usuario = await repositorioUsuario.findOneBy({ id: Number(id) }); //busco un usuario por su id
            if (!usuario) {
                return res.status(404).json({ message: `El usuario con id ${id} no existe` });
            }

            //en vez de eliminar el usuario de la base de datos, hago un borrado logico cambiando su estado a false
            usuario.estado = false;

            //guardo el usuario actualizado en la base de datos
            await repositorioUsuario.save(usuario);

            //retorno un mensaje de exito con codigo 200 (ok)
            return res.status(200).json({ message: "Usuario eliminado exitosamente." });

        } catch (error) {
            //con codigo 500 indico que hubo un error del servidor
            return res.status(500).json({ 
                message: "Error al eliminar el usuario." + ": " + (error as Error).message.toUpperCase() 
            });
        }

    }



}