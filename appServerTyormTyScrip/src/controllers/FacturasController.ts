
import { AppDataSource } from "../data-source";
import { Factura } from "../entities/Factura";

import { Request, Response } from "express";
import { FacturaMapper } from "../mappers/FacturaMapper";
import { Productos } from "../entities/Productos";
import { DetalleFactura } from "../entities/DetalleFactura";
import { Clientes } from "../entities/Clientes";


export class FacturasController {
    // Aquí irían los métodos del controlador para manejar las facturas

    static getAllFacturas = async (req: Request, res: Response) => {
        // Lógica para obtener todas las facturas
        try {
            //obtengo el repositorio de facturas de la base de datos
            const repositorioFacturas = AppDataSource.getRepository(Factura);

            //busco todas las facturas con sus relaciones de cliente y detalles
            const facturas = await repositorioFacturas.find({
                where: { estado: true },
                //incluyo las relaciones de cliente y detalles
                relations: {
                    cliente: true,
                    detalles: {
                        producto: true
                    }
                }
            });

            //devuelvo las facturas con estado 200 ok
            return res.status(200).json({
                message: "Facturas obtenidas exitosamente",
                data: FacturaMapper.toDtoList(facturas), //retorno la lista de dtos mapeados
            });

        } catch (error) {
            //devuelvo error 400 bad request
            return res.status(400).json({ 
                message: "Error al obtener las facturas" + ": " + (error as Error).message.toUpperCase()
            });
        }

    }

    static getFacturaById = async (req: Request, res: Response) => {
        // Lógica para obtener una factura por ID   
        try {

            //destructuro el id de los parametros de la solicitud
            const { id } = req.params;

            //accedo al repositorio de facturas de la base de datos
            const repositorioFacturas = AppDataSource.getRepository(Factura);

            //busco la factura por id con sus relaciones de cliente y detalles
            const factura = await repositorioFacturas.findOne({
                where: {
                    id: Number(id),
                    estado: true,
                },
                //incluyo las relaciones de cliente y detalles para devolver toda la info necesaria
                //para q el tyorm llege no solo a la tabla facturas sino tambien a las tablas relacionadas clientes y detalles
                relations: {
                    cliente: true,
                    detalles: {
                        producto: true
                    },
                }
            });

            //valido si la factura existe
            if (!factura) {
                //si no existe la factura devuelvo error 404 not found
                return res.status(400).json({ message: "Factura no encontrada" });
            }

            //devuelvo la factura con estado 200 ok
            return res.status(200).json({
                message: "Factura obtenida exitosamente",
                data: FacturaMapper.toDto(factura), //retorno el dto mapeado
            });


        } catch (error) {
            //devuelvo error 400 bad request
            return res.status(400).json({ 
                message: "Error al obtener la factura" + ": " + (error as Error).message.toUpperCase()
            });
        }
    }


    static crearFacturaDetalle = async (req: Request, res: Response) => {
        // Lógica para crear una nueva factura
        try {
            //destruycturo los datos de la factura del cuerpo de la solicitud
            //detalles es un array de objetos con idProducto, cantidad, precio y total
            const { idCliente, detalles } = req.body;

            //accedo al repositorio de facturas de la base de datos
            const repositorioFacturas = AppDataSource.getRepository(Factura);
            //accedo al repositorio de productos de la base de datos
            const repositorioProductos = AppDataSource.getRepository(Productos);
            //accedo al repositorio de clientes de la base de datos
            const repositorioClientes = AppDataSource.getRepository(Clientes);

            //busco el id q viene en la solicitud para validar que exista un cliente activo con ese id
            const clienteExiste = await repositorioClientes.findOneBy({ id: idCliente, estado: true });

            if (!clienteExiste) {
                return res.status(400).json({ message: "ERROR: No hay ningun cliente activo con ese id" });
            }

            const nuevaFactura = repositorioFacturas.create({
                idCliente,
                fecha: new Date(), //asigno la fecha actual si no se envia en la solicitud
                total: 0, //inicializo el total en 0 y luego lo voy a actualizar segun los detalles
                detalles: [], //inicializo el array de detalles vacio y luego lo voy a llenar con los detalles que vienen en la solicitud
            });


            //recorro el array de detalles que viene en la solicitud para crear cada detalle de la factura
            for (const detalle of detalles) {
                //busco el producto por id para obtener su precio y validar que exista
                const producto = await repositorioProductos.findOneBy({ id: detalle.idProducto });

                //valido si el producto existe
                if (!producto) {
                    return res.status(400).json({ message: "ERROR: No hay ningun producto activo con ese id" });
                }

                
                //calculo el subtotal del detalle segun la cantidad y el precio del producto
                const subTotal = detalle.cantidad * producto.precio;
                
                const nuevoDetalle = new DetalleFactura();
                nuevoDetalle.producto = producto; //asigno el producto al detalle para que se guarde la relacion en la base de datos
                nuevoDetalle.idProducto = detalle.idProducto; //asigno el id del producto al detalle
                nuevoDetalle.cantidad = detalle.cantidad; //asigno la cantidad al detalle
                nuevoDetalle.precio = producto.precio; //asigno el precio del producto al detalle
                nuevoDetalle.subTotal = subTotal; //asigno el subtotal al detalle
                
                
                //actualizo el total de la factura sumando el subtotal de cada detalle
                nuevaFactura.total += subTotal;

                //agrego los detalles a la factura para guardar en cascada en la base de datos
                nuevaFactura.detalles.push(nuevoDetalle);

                producto.stock -= detalle.cantidad; //resto la cantidad del detalle al stock del producto para actualizar el stock en la base de datos
                await repositorioProductos.save(producto); //guardo el producto actualizado con el stock restado en la base de datos
            }

            //guardo la factura con sus detalles en la base de datos
            const facturaGuardad = await repositorioFacturas.save(nuevaFactura);


            //devuelvo la factura creada con estado 200 OK
            return res.status(200).json({
                message: "Factura creada exitosamente",
                data: FacturaMapper.toDto(facturaGuardad), //retorno el dto mapeado
            });

        } catch (error) {
            //devuelvo error 400 bad request
            return res.status(400).json({ 
                message: "Error al crear la factura"+ ": " + (error as Error).message.toUpperCase()
            });
        }
    }



    static actualizarFactura = async (req: Request, res: Response) => {
        try {
            //destruyo el id de los parametros de la solicitud y los datos de la factura del cuerpo de la solicitud
            const { id } = req.params;
            const { idCliente, detalles } = req.body;

            //accedo a los repositorios de facturas, productos y clientes de la base de datos
            const repositorioFacturas = AppDataSource.getRepository(Factura);
            const repositorioProductos = AppDataSource.getRepository(Productos);
            const repositorioClientes = AppDataSource.getRepository(Clientes);
            const repositorioDetalles = AppDataSource.getRepository(DetalleFactura);

            //vusco la factura por id y estado true para validar que exista una factura activa con ese id
            const factura = await repositorioFacturas.findOne({
                where: { id: Number(id), estado: true },
                //relacion de detalles para traer la factura y sus detalles
                relations: { detalles: true } 
            });

            if (!factura) {
                return res.status(404).json({ message: "No existe una factura activa con ese ID" });
            }

            //valido que el cliente exista y este activo
            const clienteExiste = await repositorioClientes.findOneBy({ id: idCliente, estado: true });
            if (!clienteExiste) {
                return res.status(400).json({ message: "ERROR: No hay ningun cliente activo con ese id" });
            } 

            //busco los detalles anteriores con la relac con producto para poder actualizar el stock de los productos 
            const detallesAnteriores = await repositorioDetalles.find({
                where: { factura: { id: Number(id) } },
                relations: { producto: true }
            });

            //recorro los detalles aNTERIORES para sumar la cantidad de cada detalle al stock del producto correspondiente y devolver el stock a su estado original antes de actualizar la factura con los nuevos detalles
            for (const detalle of detallesAnteriores) {
                
                //relacion con detalle y producto
                const producto = detalle.producto;

                //sumo la cantidad del detalle al stock del producto para devolver el stock a su estado original antes de actualizar la factura
                producto.stock += detalle.cantidad;

                await repositorioProductos.save(producto); //guardo el producto actualizado con el stock sumado en la base de datos
            }


            //actualizo los datos de la factura
            factura.idCliente = idCliente;
            factura.fecha = new Date(); //actualizo la fecha a la fecha actual  
            factura.total = 0; //reinicializo el total en 0 y luego lo voy a actualizar segun los detalles

            //elimino los detalles anteriores de la factura para luego agregar los nuevos detalles que vienen en la solicitud
            factura.detalles = [];

            //recorro el array de detalles que viene en la solicitud para crear cada detalle de la factura
            for (const detalle of detalles) {
                //busco el producto por id para obtener su precio y validar que exista
                const producto = await repositorioProductos.findOneBy({ id: detalle.idProducto });
                //valido si el producto existe
                if (!producto) {
                    return res.status(400).json({ message: "ERROR: No hay ningun producto activo con ese id" });
                }
                
                //calculo el subtotal del detalle segun la cantidad y el precio del producto
                const subTotal = detalle.cantidad * producto.precio;
                
                //instancio un objeto de tipo DetalleFactura para cada detalle de la factura y le asigno los datos correspondientes
                const nuevoDetalle = new DetalleFactura();

                nuevoDetalle.producto = producto; //asigno el producto al detalle para que se guarde la relacion en la base de datos
                nuevoDetalle.idProducto = detalle.idProducto; //asigno el id del producto al detalle
                nuevoDetalle.cantidad = detalle.cantidad; //asigno la cantidad al detalle
                nuevoDetalle.precio = producto.precio; //asigno el precio del producto al detalle
                nuevoDetalle.subTotal = subTotal; //asigno el subtotal al detalle

                //actualizo el total de la factura sumando el subtotal de cada detalle
                factura.total += subTotal;
                
                //agrego los detalles a la factura para guardar en cascada en la base de datos
                factura.detalles.push(nuevoDetalle);
            
                producto.stock -= detalle.cantidad; //resto la cantidad del detalle al stock del producto para actualizar el stock en la base de datos
                await repositorioProductos.save(producto); //guardo el producto actualizado con el stock restado en la base de datos
            
            }

            //guardo la factura actualizada con sus detalles en la base de datos
            const facturaActualizada = await repositorioFacturas.save(factura);
            
            //devuelvo la factura actualizada con estado 200 OK
            return res.status(200).json({
                message: "Factura actualizada exitosamente",
                data: FacturaMapper.toDto(facturaActualizada), //retorno el dto mapeado
            });

        } catch (error) {
            res.status(400).json({ 
                message: "Error al actualizar la factura" + ": " + (error as Error).message.toUpperCase()
            });
        }
    }



    static eliminarFactura = async (req: Request, res: Response) => {

        try {
            //destructuro el id de los parametros de la solicitud
            const { id } = req.params;

            //accedo al repositorio de facturas de la base de datos
            const repositorioFacturas = AppDataSource.getRepository(Factura);

            //busco la factura por id y estado true para validar que exista una factura activa con ese id
            const factura = await repositorioFacturas.findOneBy({ id: Number(id), estado: true });

            //valido si la factura existe 
            if (!factura) {
                return res.status(404).json({ message: "No existe una factura activa con ese ID" });
            }

            factura.estado = false; //cambio el estado a false para hacer un borrado logico

            //guardo el cambio en la base de datos
            await repositorioFacturas.save(factura);

            res.status(200).json({ 
                message: "Factura eliminada exitosamente",
                data: FacturaMapper.toDto(factura) //retorno el dto mapeado de la factura eliminada para confirmar que se elimino la factura con esos datos
            });

        } catch (error) {
            res.status(400).json({ 
                //EL as error para castear el error a un objeto tipo Error y poder acceder a su propiedad message
                message: "Error al eliminar la factura" + ": " + (error as Error).message.toUpperCase()
            });
        }

    }


}