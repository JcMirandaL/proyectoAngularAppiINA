//aqui van la subruta de clientes

import { Router } from "express"; //importo el router de express para definir las rutas de la aplicacion
import ClientesController from "../controllers/ClientesController"; //importo el controlador de clientes para usar sus metodos
//importo el middleware para validar los dtos
import { validateRequest } from "../middleware/validateRequest";
//importo el dto de id para usarlo en la validacion del middleware
import { IdParamsDto } from "../dtos/idParamsDto";
//importo el dto de cliente para usarlo en la validacion del middleware
import { ClienteCreateUpdateDto } from "../dtos/ClienteDto";

const ROUTES = Router(); //creo una constante ROUTES que es igual a Router() para definir las rutas de la aplicacion

//esta es la subRuta para clientes QUE DICE QUE
//esta linea lo que quiere decir es que cuando se haga una peticion get y esate vacia a la ruta /clientes/ me ejecute el metodo metodo del controlador 
ROUTES.get("/", ClientesController.getAllClientes); //ruta para clientes, la ClientesController es el controlador importado arriba y el metodo getAllClientes es el metodo del controlador que maneja la logica de negocio para esta ruta
//ruta para consultar en postman = http://localhost:3000/api/clientes/


//ruta para consultar x id por eso id se pasa por parametro con :
ROUTES.get("/:id",
    //uso el middleware para validar el dto antes de llegar al controlador con validateRequest y le paso el  dto que quiero validar y espesifico que es los params
    validateRequest({
        params: IdParamsDto
    }), ClientesController.getClienteById); 


//ruta para crear un cliente, sin parametros en la url
ROUTES.post("/", 
    //uso el middleware para validar el dto antes de llegar al controlador con validateRequest y le paso el  dto que quiero validar en este caso es el body
    validateRequest({
        body: ClienteCreateUpdateDto
    }),ClientesController.crearCliente); 


//ruta para actualizar un cliente, con el id como parametro en la url
ROUTES.patch("/:id", 
//uso el middleware para validar el dto antes de llegar al controlador con validateRequest y le paso el dto que quiero validar tanto en params como en body    
    validateRequest({
        params: IdParamsDto,
        body: ClienteCreateUpdateDto
    }), ClientesController.actualizarCliente); 

    
//ruta para eliminar un cliente, con el id como parametro en la url
//uso el middleware para validar el dto antes de llegar al controlador con validateRequest y le paso el  dto que quiero validar y espesifico que es los params
ROUTES.delete("/:id", 
    validateRequest({
        params: IdParamsDto
    }), ClientesController.eliminarCliente); 


//ruta para verificar si el telefono del cliente ya existe, con el telefono 
//como parametro en la url
ROUTES.get("/checkPhone",
    ClientesController.checkPhone)

export default ROUTES; //exporto las rutas para usarlas en otro lado