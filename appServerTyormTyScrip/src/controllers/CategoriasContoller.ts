// este es el controlador de categorias

import { Request, Response } from "express"; //importo los tipos Request y Response de express para definir los tipos de los parametros de los metodos

//importo el dataSource PARA HACER OPERACIONES CON LA BASE DE DATOS
import { AppDataSource } from "../data-source"; //importo el data source para hacer operaciones con la base de datos

//importo la entidad Categorias para usarla en el controlador, necesario para operaciones con la base de datos
import { Categorias } from "../entities/Categorias"; 

//importo el mapper de categorias para mapear las entidades a dtos y viceversa
import { CategoriasMapper } from "../mappers/CategoriasMapper";

//defino la clase CategoriaController que va a tener los metodos para manejar la logica de negocio de las categorias
class CategoriaController {
    //metodos del controlador dnd va la logica de negocio CRUD

    //metodo para obtener todas las categorias es asincronico xq va a hacer una consulta a la base de datos
    //el req es = a la peticion que llega al servidor y el res es la respuesta que se va a enviar al cliente
    static getAllCategorias = async (req: Request, res: Response) => {
        //manehjo errores con try catch
        try {

            //creo una variable repositorioCategoria que es igual al repositorio de la entidad Categorias para hacer operaciones en la tabla de categorias(crud)
            const repositorioCategoria = AppDataSource.getRepository(Categorias);

            //obtengo todas las categorias de la base de datos en la variable listaCategorias
            //uso un find pero con una condicion where para obtener solo las categorias activas (estado: true)
            const listaCategorias = await repositorioCategoria.find({
        
                where: { estado: true }  //solo obtengo las categorias activas

            }); 

            //si no hay categorias activas retorno un codigo de estado 404 que significa no encontrado y un mensaje de error
            if (listaCategorias.length === 0) {
                //RETORNO UN CODIGO DE ESTADO 404 QUE SIGNIFICA NO ENCONTRADO Y UN MENSAJE DE ERROR
                return res.status(404).json({
                    message: "No se encontraron categorias activas",
                });
            }


            //para no devolver la lista con las entidades completas tengo que mapear la lista y devolver solo los campos necesarios en dtos
            //esto para evitar pasar campos innecesarios o sensibles
            //esto lo hago con el mapper de categorias que convierte las entidades a dtos
            //dentro del json llamo a CategoriasMapper.toResponseDtoList y le paso la lista de categorias para que me devuelva la lista mapeada a dtos
            //retorno un 200 todo bien
            return res.status(200).json(
                CategoriasMapper.toResponseDtoList(listaCategorias)
            );

        } catch (error) {

            //RETORNO UN CODIGO DE ESTADO 400 QUE SIGNIFICA ERROR AL PROCESAR LA SOLICITUD Y UN MENSAJE DE ERROR
            return res.status(400).json({
                message: "Error al obtener las categorias" + ": " + (error as Error).message.toUpperCase()
            });
        }
    }


    //metodo para obtener una categoria por id
    static getCategoriaById = async (req: Request, res: Response) => {
     
        try {
            //se desestructura por eso va entre llaves para obtener el id de los parametros de la ruta x eso params
            //pueden ir mas parametros si es necesario y genera una variable por cada parametro dentro de las llaves
            const { id } = req.params; //obtengo el id de los parametros de la ruta del request xq es la peticion del cliente

            // //isNaN es para validar que el id sea un numero
            // if (!id || isNaN(Number(id))) {
            //     return res.status(400).json({
            //         message: "El parametro de id es invalido y debe ser un numero",
            //     });
            // } ya no xq ya lo hace el middleware de validacion de dto

            //uso el repositorio de typeorm para hacer operaciones en la tabla de categorias y buscar el id q ya obtuve arriba
            const repositorioCategoria = AppDataSource.getRepository(Categorias);

            //busco la categoria por id usando el metodo findOneBy de typeorm q busca un solo registro por una condicion
            const categoria = await repositorioCategoria.findOneBy({
                id: Number(id), //busco la categoria por id convirtiendo el id a numero, xq cuando se desestructura de req.params siempre viene como string
                estado: true //solo busco categorias activas
            });

            //si no existe la categoria con ese id o no esta activa retorno un codigo de estado 404 que significa no encontrado y un mensaje de error
            if (!categoria) {
                return res.status(404).json({
                    message: `La categoria con id ${id} no existe o no esta activa`,
                });
            }

            //retorno un cod 200 todo ok
            return res.status(200).json(
                //uso el mapper para mapear la entidad a dto y devolver solo los campos necesarios
                //aqui ya no va una lista si no solo una categoria xq uso el metodo toResponseDto que mapea una sola entidad a dto
                CategoriasMapper.toResponseDto(categoria)
            );

        } catch (error) {
            
            return res.status(400).json({
                message: "Error al obtener la categoria por id" + ": " + (error as Error).message.toUpperCase()
            });
        }
        
    }


    //metodo para crear una nueva categoria
    static crearCategoria = async (req: Request, res: Response) => {
    
        try {
            //desestructuro el req.body para obtener los datos que envia el cliente en el cuerpo de la peticion en formato json
            const { nombre, descripcion } = req.body; //obtengo los datos del cuerpo de la peticion que envia el cliente en formato json

            
            // //valido que el nombre no este vacio
            // if (!nombre || nombre.trim().length === 0) {
            //     return res.status(400).json({
            //         message: "El nombre de la categoria es obligatorio",
            //     });
            // } ya no xq ya lo hace el middleware de validacion de dto

            
            //el repositorio es para hacer operaciones en la tabla de categorias ya que maneja los metodos del CRUD
            const repositorioCategoria = AppDataSource.getRepository(Categorias);

            //busco si ya existe una categoria y q este activa con el mismo nombre usando el metodo findOneBy de typeorm
            const nombreExistente = await repositorioCategoria.findOneBy({ 
                nombre: nombre, 
                estado: true, 
            });
            
            //valido si existe una categoria con el mismo nombre
            if (nombreExistente) {
                return res.status(400).json({
                    message: `Ya existe una categoria con ese nombre, debe ser diferente`,
                });
            }

            //creo una nueva categoria usando el repositorio de la entidad Categorias
            const nuevaCategoria = repositorioCategoria.create({
                nombre,
                descripcion, 
                estado: true //por defecto la nueva categoria esta activa
            });

            //guardo la nueva categoria en la base de datos
            await repositorioCategoria.save(nuevaCategoria);

            //retorno codigo de estado 200 que significa todo bien
            return res.status(200).json(
                //uso el mapper para mapear la entidad a dto y devolver solo los campos necesarios(no sensibles en este caso auditoria y estado que son lops q imiti en categoriaDto y CategoriaMapper)
                CategoriasMapper.toResponseDto(nuevaCategoria)
            );

        } catch (error) {
            //si hay un error retorno un codigo de estado 400 que significa error al procesar la solicitud y un mensaje de error
            return res.status(400).json({
                message: "Error al crear la categoria" + ": " + (error as Error).message.toUpperCase()
            });
        }
    }


    //metodo para actualizar una categoria
    static actualizarCategoria = async (req: Request, res: Response) => {
        
        try {
            //destructuro el id de los params de la ruta para obtener el id de la categoria a actualizar
            const { id } = req.params; 

            // //isNaN es para validar que el id no es numero
            // if (!id || isNaN(Number(id))) {
            //     return res.status(400).json({
            //         message: "El parametro de id es invalido y debe ser un numero",
            //     });
            // } ya no xq ya lo hace el middleware de validacion de dto


            //Tambiuen destructuro el req.body para obtener los datos que envia el cliente en el cuerpo de la peticion en formato json
            //para obtener los datos a actualizar
            const { nombre, descripcion, estado } = req.body; 

            //valido que el nombre no este vacio
            // if (!nombre || nombre.trim().length === 0) {
            //     return res.status(400).json({
            //         message: "El nombre de la categoria es obligatorio",
            //     });
            // } ya no xq ya lo hace el middleware de validacion de dto


            //uso el repositorio de typeorm para hacer operaciones en la tabla de categorias (CRUD)
            const repositorioCategoria = AppDataSource.getRepository(Categorias);

            //busco la categoria por id usando el metodo findOneBy de typeorm q busca un solo registro por una condicion, en este caso por id
            //lo casteo a number xq siempre viene como string desde req.params
            const categoria = await repositorioCategoria.findOneBy({ 
                id: Number(id)
            }); 

            //si no existe la categoria con ese id retorno un codigo de estado 404 que significa no encontrado y un mensaje de error
            if (!categoria) {
                return res.status(404).json({
                    message: `La categoria con id ${id} no existe` 
                });
            }
             
            //regla de negocio nombre unico
            //busco si ya existe una categoria con el mismo nombre usando el metodo findOneBy de typeorm
            const nombreExistente =  await repositorioCategoria.findOneBy({ 
                nombre: nombre, 
                estado: true
             });

            //valido si existe una categoria con el mismo nombre y que no sea la misma que estoy actualizando
            //diferente id, lo casteo xq siempre viene como string desde req.params
            if (nombreExistente && nombreExistente.id !== Number(id)) {
                return res.status(400).json({
                    message: `Ya existe una categoria con ese nombre, debe ser diferente`,
                });
            }

            //actualizo los datos de la categoria
            categoria.nombre = nombre;
            categoria.descripcion = descripcion;
            categoria.estado = estado;

            //guardo los cambios en la base de datos
            await repositorioCategoria.save(categoria);
            
            //retorno la categoria actualizada en formato json con codigo de estado 200 que significa todo bien
            return res.status(200).json(
                //uso el mapper para mapear la entidad a dto y devolver solo los campos necesarios
                CategoriasMapper.toResponseDto(categoria)
            ); 

        } catch (error) {
            //retorno un 400 error al procesar la solicitud y un mensaje de error
            return res.status(400).json({
                message: "Error al actualizar la categoria" + ": " + (error as Error).message.toUpperCase()
            });
        }

    }


    //metodo para eliminar una categoria
    static eliminarCategoria = async (req: Request, res: Response) => {
    
        try {
            
            //destructuro el id de los params de la ruta para obtener el id de la categoria a eliminar
            const { id } = req.params;

            // //isNaN es para validar que el id no es numero
            // if (!id || isNaN(Number(id))) {
            //     return res.status(400).json({
            //         message: "El parametro de id es invalido y debe ser un numero",
            //     });
            // } ya no xq ya lo hace el middleware de validacion de dto
            
 
            //uso el repositorio de typeorm para hacer operaciones en la tabla de categorias (CRUD)
            const repositorioCategoria = AppDataSource.getRepository(Categorias);

            //busco la categoria por id usando el metodo findOneBy de typeorm q busca un solo registro por una condicion, en este caso por id
            //lo casteo a number xq siempre viene como string desde req.params
            const categoria = await repositorioCategoria.findOneBy({ id: Number(id) });

            //si no existe la categoria con ese id retorno un codigo de estado 404 que significa no encontrado y un mensaje de error
            if (!categoria) {
                return res.status(404).json({
                    message: `La categoria con id ${id} no existe`,
                });
            }

            //actualizo el estado a false para eliminar la categoria logicamente
            categoria.estado = false;

            await repositorioCategoria.save(categoria); //guardo el cambio en la base de datos

            //retorno un codigo de estado 200 que significa todo bien y un mensaje de exito
            return res.status(200).json({
                message: `La categoria con id ${id} ha sido eliminada correctamente`,
            });

        } catch (error) {
            //retorno un error 400 q significa error al procesar la solicitud y un mensaje de error            
            return res.status(400).json({
                message: "Error al eliminar la categoria" + ": " + (error as Error).message.toUpperCase()
            });
        }

    }

}


//exporto el controlador para usarlo en otro lado, para poder acceder a los metodos del controlador desde las rutas
export default CategoriaController; 



//el flujo correcto seria app.ts -> routes/index.ts -> routes/categorias.ts -> controlador.ts que signidfica que
//app.ts es el punto de entrada de la aplicacion donde se define el servidor y se importan las rutas
//routes/index.ts es el archivo donde se definen las rutas principales de la aplicacion y se importan las subrutas
//routes/categorias.ts es la subruta para categorias donde se definen las rutas especificas para categorias y se importan los controladores
//controlador.ts es el archivo donde se definen los metodos que manejan la logica de negocio para cada ruta


//esta ruta se llama endpoint = http://localhost:3000/categorias/ que es la ruta para obtener todas las categorias
//y el metodo getAllCategorias es el metodo del controlador que maneja la logica de negocio para esta ruta
//cuando el cliente haga una peticion get a la ruta /categorias/ se va a ejecutar el metodo getAllCategorias del controlador CategoriaController