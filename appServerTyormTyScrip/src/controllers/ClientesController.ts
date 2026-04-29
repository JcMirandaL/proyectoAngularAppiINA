//importo los tipos Request y Response de express para definir los tipos de los parametros de los metodos
import { Request, Response } from "express"; 

import { Clientes } from "../entities/Clientes"; //importo la entidad Clientes para usarla en el controlador, necesario para operaciones con la base de datos

import { AppDataSource } from "../data-source"; //importo el data source para hacer operaciones con la base de datos

import { ClienteMapper } from "../mappers/ClientesMapper"; //importo el mapper de clientes para mapear las entidades a dtos y viceversa


//defino la clase ClientesController que va a tener los metodos para manejar la logica de negocio de los clientes
class ClientesController {
    //metodos del controlador dnd va la logica de negocio


    //metodo para obtener todos los clientes es asincronico xq va a hacer una consulta a la base de datos
    //el req es = a la peticion que llega al servidor y el res es la respuesta que se va a enviar al cliente
    static getAllClientes = async (req: Request, res: Response) => {
        try {

        //creo una variable repositorioCliente que es igual al repositorio de la entidad Clientes para hacer operaciones en la tabla de clientes(crud)
        const repositorioClente = AppDataSource.getRepository(Clientes); 
        const clientes = await repositorioClente.find({
            where: { estado: true } //solo obtengo los clientes activos
        }); //obtengo todos los clientes de la base de datos en la variable clientes

        //retorno una respuesta en formato json con un mensaje de prueba Y UN CODIGO DE ESTADO 200 QUE SIGNIFICA QUE TODO SALIO BIEN
        return res.status(200).json({
            message: "Obteniendo todos los clientes",
            //aqui devuelvo los datos de los clientes obtenidos de la variable clientes, en base de datos
            data: ClienteMapper.toDtoList(clientes) //uso el mapper para mapear la lista de entidades a lista de dtos
        });
        } catch (error) {
            //si hay un error retorno un codigo de estado 400 que significa error al procesar la solicitud y un mensaje de error
            return res.status(400).json({
                message: "Error al obtener los clientes" + ": " + (error as Error).message.toUpperCase() //con esto devuelvo el mensaje de error real del error que se produjo en el servidor, casteo el error a tipo Error para acceder a la propiedad message y lo convierto a mayusculas para que resalte mas en el response
            });
        } 
    }


    //mnetodo para obtener un cliente por id
    static getClienteById = async (req: Request, res: Response) => {
        try {
            //desestructuro el id de los parametros de la url para obtener el id del cliente
            const { id } = req.params;

            //creo una variable repositorioCliente que es igual al repositorio de la entidad Clientes para hacer operaciones en la tabla de clientes(crud)
            const repositorioClente = AppDataSource.getRepository(Clientes);

            //busco el cliente por id usando el metodo findOneBy de typeorm q busca un solo registro por una condicion, en este caso por id
            const cliente = await repositorioClente.findOneBy({ 
                id: Number(id), //lo casteo a number xq siempre viene como string cuando se destructura desde req.params 
                estado: true //solo busco clientes activos
            });  
            
            //si no existe el cliente con ese id retorno un codigo de estado 404 que significa no encontrado y un mensaje de error
            if (!cliente) {
                return res.status(404).json({
                    message: "Cliente no existe, verifique el id",
                });
            }

            //retorno una respuesta en formato json con un mensaje de prueba Y UN CODIGO DE ESTADO 200 QUE SIGNIFICA todo bien
            return res.status(200).json({
                message: "Cliente: ",
                //aqui devuelvo los datos del cliente encontrado para confirmar que se recibieron correctamente
                //usando el mapper para mapear la entidad a dto
                data: ClienteMapper.toDto(cliente)
            });
        } catch (error) {
            //si hay un error retorno un codigo de estado 400 que significa error al procesar la solicitud y un mensaje de error
            return res.status(400).json({   
                message: "Error al obtener el cliente" + ": " + (error as Error).message.toUpperCase()
            });
        }   
    }
    

    //metodop para crear un nuevo cliente
    //uso static para poder llamar al metodo sin crear una instancia de la clase
    //y async xq va a hacer una operacion asincronica en la base de datos
    static crearCliente = async (req: Request, res: Response) => {
        try {
            //guardo los datos del cliente en una variable 
            //el req.body es para obtener los datos que envia el cliente en el archivo json
            //el estado no lo pongo xq tiene un valor por defecto true
            //la fecha de creacion y actualizacion tampoco xq se generan automaticamente
            const { nombre, email, telefono } = req.body; 


            //el repositorio es para hacer operaciones en la tabla de clientes ya que maneja los metodos del CRUD
            const repositorioClente = AppDataSource.getRepository(Clientes); //creo una variable repositorioCliente que es igual al repositorio de la entidad Clientes para hacer operaciones en la tabla de clientes

            //creo un nuevo cliente usando el repositorio de la entidad Clientes
            const nuevoCliente = repositorioClente.create({
                nombre,
                email,
                telefono
            });

            
            //valido que no exista otro cliente con el mismo email
            const emailExistente = await repositorioClente.findOneBy({
                email: email, //busco por email xq es unico
            });
            if (emailExistente) {
                return res.status(400).json({
                    message: "Ya existe un cliente con ese EMAIL"
                });
            }

            //guardo el nuevo cliente en la base de datos
            //el await es para esperar a que se guarde el cliente antes de continuar con la ejecucion del codigo
            await repositorioClente.save(nuevoCliente);

            //retorno una respuesta en formato json con un mensaje de prueba Y UN CODIGO DE ESTADO 200 QUE SIGNIFICA todo bien
            return res.status(200).json({
                message: "Cliente creado exitosamente",
                //aqui devuelvo los datos del cliente creado para confirmar que se recibieron correctamente
                //usando el mapper para mapear la entidad a dto
                data: ClienteMapper.toDto(nuevoCliente)
            });
        }
        catch (error) {
            //si hay un error retorno un codigo de estado 400 que significa error al procesar la solicitud y un mensaje de error
            return res.status(400).json({
                message: "Error al crear el cliente" + ": " + (error as Error).message.toUpperCase() //con esto devuelvo el mensaje de error real del error que se produjo en el servidor, casteo el error a tipo Error para acceder a la propiedad message y lo convierto a mayusculas para que resalte mas en el response
            });
        }
    }


    //metodo para modificar
    static actualizarCliente = async (req: Request, res: Response) => {
        try {
            //desestructuro el id de los parametros de la url para obtener el id del cliente
            const { id } = req.params;

            //desestructuro los datos del cliente que vienen en el body de la peticion
            const { nombre, email, telefono, estado } = req.body;
            
            //creo una variable repositorioCliente que es igual al repositorio de la entidad Clientes para hacer operaciones en la tabla de clientes(crud)
            const repositorioClente = AppDataSource.getRepository(Clientes);

            //busco el cliente por id usando el metodo findOneBy de typeorm q busca un solo registro por una condicion, en este caso por id
            const cliente = await repositorioClente.findOneBy({ 
                id: Number(id) //lo casteo a number xq siempre viene como string cuando se destructura desde req.params 
            });
            
            //si no existe el cliente con ese id retorno un codigo de estado 404 que significa no encontrado y un mensaje de error
            if (!cliente) {
                return res.status(404).json({
                    message: "Cliente no existe, verifique el id",
                });
            }

            //actualizo los datos del cliente
            cliente.nombre = nombre; 
            cliente.email = email;
            cliente.telefono = telefono;
            cliente.estado = estado;

            //guardo los cambios en la base de datos
            await repositorioClente.save(cliente);

            //retorno una respuesta en formato json con un mensaje de prueba Y UN CODIGO DE ESTADO 200 QUE SIGNIFICA todo bien
            return res.status(200).json({
                message: "Cliente actualizado exitosamente",
                //aqui devuelvo los datos del cliente actualizado para confirmar que se recibieron correctamente
                //usando el mapper para mapear la entidad a dto
                data: ClienteMapper.toDto(cliente)
            });
        }
        catch (error) {
            //si hay un error retorno un codigo de estado 400 que significa error al procesar la solicitud y un mensaje de error
            return res.status(400).json({
                message: "Error al actualizar el cliente" + ": " + (error as Error).message.toUpperCase()
            });
        }
    }



    //metodo para eliminar (borrado logico)
    static eliminarCliente = async (req: Request, res: Response) => {
        try {
            //desestructuro el id de los parametros de la url para obtener el id del cliente
            const { id } = req.params;

            //creo una variable repositorioCliente que es igual al repositorio de la entidad Clientes para hacer operaciones en la tabla de clientes(crud)
            const repositorioClente = AppDataSource.getRepository(Clientes);

            //busco el cliente por id usando el metodo findOneBy de typeorm q busca un solo registro por una condicion, en este caso por id 
            const cliente = await repositorioClente.findOneBy({
                id: Number(id) //lo casteo a number xq siempre viene como string cuando se destructura desde req.params
            });

            //si no existe el cliente con ese id retorno un codigo de estado 404 que significa no encontrado y un mensaje de error
            if (!cliente) {
                return res.status(404).json({
                    message: "Cliente no existe, verifique el id",
                });
            }   

            //elimino el cliente cambiando su estado a false (borrado logico)
            cliente.estado = false;

            //guardo los cambios en la base de datos
            await repositorioClente.save(cliente);

            //retorno una respuesta en formato json con un mensaje de prueba Y UN CODIGO DE ESTADO 200 QUE SIGNIFICA todo bien
            return res.status(200).json({
                message: "Cliente eliminado exitosamente",
                //aqui devuelvo los datos del cliente eliminado para confirmar que se recibieron correctamente
                //usando el mapper para mapear la entidad a dto
                data: ClienteMapper.toDto(cliente)
            });
        }catch (error) {
            //si hay un error retorno un codigo de estado 400 que significa error al procesar la solicitud y un mensaje de error
            return res.status(400).json({
                message: "Error al eliminar el cliente" + ": " + (error as Error).message.toUpperCase()
            });
        }
    }



    static checkPhone = async (req: Request, res: Response) => {
        try {
            //desestructuro el telefono de los query params de la url para obtener 
            // el telefono a verificar
            const { telefono } = req.query;

            const repositorioClente = AppDataSource.getRepository(Clientes);

            const telefonoExistente = await repositorioClente.findOneBy({    
                estado: true, //solo verifico entre los clientes activos
                //lo casteo a string xq cuando se destructura desde req.query
                //TS no sabe que tipo de dato es, entonces lo casteo a string 
                //para poder usarlo en la consulta a la base de datos
                telefono: telefono as string 
              });

            return res.status(200).json(!!telefonoExistente); //devuelvo true si el telefono no existe y false si el telefono ya existe en la base de datos
        } catch (error) {
            return res.status(400).json({
                message: "Error al verificar el teléfono" + ": " + (error as Error).message.toUpperCase()
            });
        }
    }


}

// exporto el controlador para usarlo en otro lado, para poder acceder a los metodos del controlador desde las rutas
export default ClientesController;