
import { Router } from "express"; //importo el router de express para definir las rutas de la aplicacion

//importo el middleware para validar los dtos
import { validateRequest } from "../middleware/validateRequest";
//importo el dto de id para usarlo en la validacion del middleware
import { IdParamsDto } from "../dtos/idParamsDto";

import { FacturasController } from "../controllers/FacturasController"; //importo el controlador de facturas para usar sus metodos
//importo el dto de factura para usarlo en la validacion del middleware
import { FacturaCreateDto } from "../dtos/FacturaDto";

const ROUTES = Router(); //creo una constante ROUTES que es igual a Router() para definir las rutas de la aplicacion


ROUTES.get(
    "/", 
    FacturasController.getAllFacturas
); //ruta para obtener todas las facturas

ROUTES.get(
    "/:id",
    //uso el middleware para validar el dto antes de llegar al controlador con validateRequest y le paso el  dto que quiero validar y espesifico que es los params
    validateRequest({
        params: IdParamsDto //metod de idParamsDto 
    }), 
    FacturasController.getFacturaById
); //ruta para obtener una factura por id


ROUTES.post(
    "/",
    validateRequest({
        body: FacturaCreateDto //metodo de facturaCreateDto para validar el cuerpo de la solicitud al crear una factura
    }), 
    FacturasController.crearFacturaDetalle
); //ruta para crear una factura


ROUTES.patch(
    "/:id",
    //middleware para validar el dto de id en los parametros de la solicitud antes de llegar al controlador
    validateRequest({
        params: IdParamsDto, //metodo de idParamsDto para validar el id en los parametros de la solicitud
        body: FacturaCreateDto //metodo de facturaCreateDto para validar el cuerpo de la solicitud al actualizar una factura
    }), 
    FacturasController.actualizarFactura
); //ruta para actualizar una factura por id

ROUTES.delete(
    "/:id",
    //middleware para validar el dto de id en los parametros de la solicitud antes de llegar al controlador
    validateRequest({
        params: IdParamsDto
    }), 
    FacturasController.eliminarFactura
); //ruta para eliminar una factura por id (borrado logico)


export default ROUTES; //exporto las rutas para usarlas en app.ts

