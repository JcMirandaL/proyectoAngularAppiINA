//aqui va la subruta de productos

//importo el router de express para definir las rutas de la aplicacion
import { Router } from "express";

import ProductosController from "../controllers/ProductosController"; //importo el controlador de productos para usar sus metodos
//importo el middleware para validar los dtos
import { validateRequest } from "../middleware/validateRequest";
//importo el dto de id params para usarlo en la validacion del middleware
import { IdParamsDto } from "../dtos/idParamsDto";
//importo el dto de producto para usarlo en la validacion del middleware
import { ProductoCreateUpdateDto } from "../dtos/ProductoDto";

const ROUTES = Router(); //creo una constante ROUTES que es igual a Router() para definir las rutas de la aplicacion

//esta es la subRuta para productos QUE DICE QUE
//esta linea lo que quiere decir es que cuando se haga una peticion get y esate vacia a la ruta /productos/ me ejecute el metodo metodo del controlador 
ROUTES.get("/", ProductosController.getAllProductos); //ruta para productos, la ProductosController es el controlador importado arriba y el metodo getAllProductos es el metodo del controlador que maneja la logica de negocio para esta ruta
//ruta para consulta en postman = http://localhost:3000/api/productos/


//ruta para obtener un producto por id como parametro por eso id se pasa por parametro con :
ROUTES.get("/:id", 
    //aqui uso el middleware para validar el dto antes de llegar al controlador con validateRequest y le paso el  dto que quiero validar y espesifico que es los params
    validateRequest({
        params: IdParamsDto
    }), ProductosController.getProductoById); 


//ruta para crear un nuevo producto
ROUTES.post("/",
    //aqui uso el middleware para validar el dto antes de llegar al controlador con validateRequest y le paso el  dto que quiero validar y espesifico que es el body 
    validateRequest({
       body: ProductoCreateUpdateDto 
}), ProductosController.crearProducto); 


//ruta para actualizar con id cxomo parametro por eso id se pasa por parametro con :
ROUTES.patch("/:id", 
//aqui uso el middleware para validar el dto antes de llegar al controlador con validateRequest y le paso el dto que quiero validar tanto en params como en body    
    validateRequest({
       params: IdParamsDto,
       body: ProductoCreateUpdateDto 
    }), ProductosController.actualizarProducto); 


//ruta para actualizar se pasa el id como parametro con :
ROUTES.delete("/:id", 
//aqui uso el middleware para validar el dto antes de llegar al controlador con validateRequest y le paso el  dto que quiero validar y espesifico que es los params
    validateRequest({
       params: IdParamsDto
    }), ProductosController.eliminarProducto); 


export default ROUTES; //exporto las rutas para usarlas en otro lado