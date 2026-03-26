
//importo el request y response
import { Request, Response } from "express"; 

//importo la entidad Productos para hacer operaciones con la tabla productos
import { Productos } from "../entities/Productos"; 

import { AppDataSource } from "../data-source"; //importo el data source para hacer operaciones con la base de datos
//importo el mapper de productos para mapear las entidades a dtos
import { ProductosMapper } from "../mappers/ProductosMapper";

//defino la clase ProductosController que va a tener los metodos para manejar la logica de negocio de los productos
class ProductosController {
    //metodos del controlador dnd va la logica de negocio

    
    //metodo para obtener todos los productos es asincronico xq va a hacer una consulta a la base de datos
    //el req es = a la peticion que llega al servidor y el res es la respuesta que se va a enviar al cliente
    static getAllProductos = async (req: Request, res: Response) => {
        try {
            //creo una variable productosRepositorio que es igual al repositorio de la entidad Productos para hacer operaciones en la tabla de productos(crud)
            const productosRepositorio = AppDataSource.getRepository(Productos);

            //obtengo todos los productos de la base de datos en la variable productos
            const productos = await productosRepositorio.find({
                where: { estado: true } //solo obtengo los productos activos
            });

            //valido si la lista de productos esta vacia
            if (productos.length === 0) {
                return res.status(404).json({
                    message: "No hay productos disponibles",
                });
            }
        
            //retorno una respuesta en formato json con un mensaje de prueba Y UN CODIGO DE ESTADO 200 QUE SIGNIFICA QUE TODO SALIO BIEN
            return res.status(200).json({
                message: "Obteniendo todos los productos",
                //aqui devuelvo los datos de los productos obtenidos de la base de datos
                //usando el maper para mapear las entidades a dtos
                data: ProductosMapper.toDtoList(productos)
            });

        } catch (error) {
            //si hay un error retorno un codigo de estado 400 que significa error al procesar la solicitud y un mensaje de error
            return res.status(400).json({
                message: "Error al obtener los productos" + ": " + (error as Error).message.toUpperCase() //con esto devuelvo el mensaje de error real del error que se produjo en el servidor, casteo el error a tipo Error para acceder a la propiedad message y lo convierto a mayusculas para que resalte mas en el response
            });
        }
    }



    //metodo para consuiltar un producto por id
    static getProductoById = async (req: Request, res: Response) => {
        try {
            //desestructuro el id desde los parametros de la url
            const { id } = req.params;

            //creo una variable productosRepositorio que es igual al repositorio de la entidad Productos para hacer operaciones en la tabla de productos(crud)
            const productosRepositorio = AppDataSource.getRepository(Productos);

            //busco el producto por id usando el metodo findOneBy de typeorm q busca un solo registro por una condicion, en este caso por id
            const producto = await productosRepositorio.findOneBy({ 
                id: Number(id), //lo casteo a number xq siempre viene como string desde req.params
                estado: true //solo busco productos activos
            });

            //si no existe el producto con ese id retorno un codigo de estado 404 que significa no encontrado y un mensaje de error
            if (!producto) {
                return res.status(404).json({
                    message: "Producto no existe",
                });
            }

            //retorno una respuesta en formato json con un mensaje de prueba Y UN CODIGO DE ESTADO 200 QUE SIGNIFICA QUE TODO SALIO BIEN
            return res.status(200).json({
                message: "Producto: ",
                //aqui devuelvo los datos del producto encontrado
                //usando el mapper para mapear la entidad a dto
                data: ProductosMapper.toDto(producto)
            });
        } catch (error) {
            //si hay un error retorno un codigo de estado 400 que significa error al procesar la solicitud y un mensaje de error
            return res.status(400).json({
                message: "Error al obtener el producto" + ": " + (error as Error).message.toUpperCase() //con esto devuelvo el mensaje de error real del error que se produjo en el servidor, casteo el error a tipo Error para acceder a la propiedad message y lo convierto a mayusculas para que resalte mas en el response
            });
        }
    }


    //metodo para crear un nuevo producto
    static crearProducto = async (req: Request, res: Response) => {
        try {
            //guardo los datos del producto en una variable 
            //el req.body es para obtener los datos que envia el cliente en el archivo json
            //el estado no lo pongo xq tiene un valor por defecto true
            //la fecha de creacion y actualizacion tampoco xq se generan automaticamente
            const { nombre, precio, stock } = req.body;


            //el repositorio es para hacer operaciones en la tabla de productos ya que maneja los metodos del CRUD
            const productosRepositorio = AppDataSource.getRepository(Productos); //creo una variable productosRepositorio que es igual al repositorio de la entidad Productos para hacer operaciones en la tabla de productos   
            //creo un nuevo producto usando el repositorio de la entidad Productos
            const nuevoProducto = productosRepositorio.create({
                nombre,
                precio,
                stock
            });

            //guardo el nuevo producto en la base de datos
            await productosRepositorio.save(nuevoProducto);

            //retorno una respuesta en formato json con un mensaje de prueba Y UN CODIGO DE ESTADO 200 QUE SIGNIFICA todo bien
            return res.status(200).json({
                message: "Producto creado correctamente",
                //usando el mapper para mapear la entidad a dto
                data: ProductosMapper.toDto(nuevoProducto) //aqui devuelvo los datos del nuevo producto creado
            });

        } catch (error) {
            //si hay un error retorno un codigo de estado 400 que significa error al procesar la solicitud y un mensaje de error
            return res.status(400).json({
                message: "Error al crear el producto" + ": " + (error as Error).message.toUpperCase() //con esto devuelvo el mensaje de error real del error que se produjo en el servidor, casteo el error a tipo Error para acceder a la propiedad message y lo convierto a mayusculas para que resalte mas en el response
            });
        }
    }


    //metodo para actualizar
    static actualizarProducto = async (req: Request, res: Response) => {
        try {
            //destructuro el id desde los parametros de la url
            const { id } = req.params;

            //destructuro los datos del producto desde el body de la peticion
            const { nombre, precio, stock, estado } = req.body;


            //creo una variable productosRepositorio que es igual al repositorio de la entidad Productos para hacer operaciones en la tabla de productos(crud)
            const productosRepositorio = AppDataSource.getRepository(Productos);

            //busco el producto por id usando el metodo findOneBy de typeorm q busca un solo registro por una condicion, en este caso por id
            const producto = await productosRepositorio.findOneBy({ 
                id: Number(id), //lo casteo a number xq siempre viene como string desde req.params
            });

            //si no existe el producto con ese id retorno un codigo de estado 404 que significa no encontrado y un mensaje de error
            if (!producto) {
                return res.status(404).json({
                    message: "Producto no existe",
                });
            }

            //actualizo los datos del producto solo si vienen en el body de la peticion
            producto.nombre = nombre
            producto.precio = precio
            producto.stock = stock
            producto.estado = estado

            //guardo el producto actualizado en la base de datos
            await productosRepositorio.save(producto);

            //retorno una respuesta en formato json con un mensaje de prueba Y UN CODIGO DE ESTADO 200 QUE SIGNIFICA todo bien
            return res.status(200).json({
                message: "Producto actualizado correctamente",
                //usando el mapper para mapear la entidad a dto
                data: ProductosMapper.toDto(producto) //aqui devuelvo los datos del producto actualizado
            });

        } catch (error) {
            
            //si hay un error retorno un codigo de estado 400 que significa error al procesar la solicitud y un mensaje de error
            return res.status(400).json({
                message: "Error al actualizar el producto" + ": " + (error as Error).message.toUpperCase() //con esto devuelvo el mensaje de error real del error que se produjo en el servidor, casteo el error a tipo Error para acceder a la propiedad message y lo convierto a mayusculas para que resalte mas en el response
            });
        }
    }

    //metodo para eliminar
    static eliminarProducto = async (req: Request, res: Response) => {
        try {
            //destructuro el id desde los parametros de la url
            const { id } = req.params;
            

            //creo una variable productosRepositorio que es igual al repositorio de la entidad Productos para hacer operaciones en la tabla de productos(crud)
            const productosRepositorio = AppDataSource.getRepository(Productos);

            //busco el producto por id usando el metodo findOneBy de typeorm q busca un solo registro por una condicion, en este caso por id
            const producto = await productosRepositorio.findOneBy({
                id: Number(id) //lo casteo a number xq siempre viene como string desde req.params
            });

            //si no existe el producto con ese id retorno un codigo de estado 404 que significa no encontrado y un mensaje de error
            if (!producto) {
                return res.status(404).json({
                    message: "Producto no existe",
                });
            }

            //cambio el estado del producto a false para eliminarlo logicamente
            producto.estado = false;
            
            //elimino el producto borrado logicamente cambiando su estado a false
            await productosRepositorio.save(producto);

            //retorno una respuesta en formato json con un mensaje de prueba Y UN CODIGO DE ESTADO 200 QUE SIGNIFICA todo bien
            return res.status(200).json({
                message: "Producto eliminado correctamente",
            });

        } catch (error) {
            
            //si hay un error retorno un codigo de estado 400 que significa error al procesar la solicitud y un mensaje de error
            return res.status(400).json({
                message: "Error al eliminar el producto" + ": " + (error as Error).message.toUpperCase()
            });
        }
    }

}

// exporto el controlador para usarlo en otro lado, para poder acceder a los metodos del controlador desde las rutas
export default ProductosController;