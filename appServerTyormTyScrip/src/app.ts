//el aplication va entre llaves xq es un framework y trae varias cosas
import express, { Application } from "express"; // esto es para importar express que es el framework de nodejs
import cors from "cors"; // Importing cors middleware
import helmet from "helmet"; //import para poder usar helmet

//cuando se importa un framework se hace entre llaves xq traee varioas cosas
import {AppDataSource} from "./data-source" //el appDataSource es la conexion a la base de datos Y FROM data-source es la ruta del archivo dat
import { STATUS_CODES } from "node:http"; //importo los codigos de estado http de nodejs
import ROUTES from "./routes"; //importo las rutas principales de la aplicacion(LA VARIABLE ROUTES VIENE DE routes/index.ts DONDE SE DEFINEN LAS RUTAS PRINCIPALES DE LA APLICACION)


//el process es una variable global de nodejs que tiene toda la informacion del entorno donde se esta ejecutando la aplicacion para poner el port y si no hay ningun port definido por defecto va a usar el 3000
const PORT = process.env.PORT || 3000; // puerto donde va a correr el servidor, va en mayuscula xq las constantes se escriben asi por convencion


//este es el typeorm para conectar la base de datos con el servidor express
//inicializo la conexion a la base de datos el then es para cuando se conecta bien y el catch es para cuando hay un error se lo muestre en consola
AppDataSource.initialize()
    .then(async()=>{

    const app : Application = express(); // variabla app de tipo Application que es igual a express esto para crear el servidor

    app.use(express.json()); // le digo a express que voy a usar json
    app.use(cors()); // le digo a express que voy a usar cors para peticiones hhtp
    app.use(helmet()); // le digo que voy a usar helmet para seguridad en rutas


    app.use("/api", ROUTES); //le pongo api delante de todas las rutas para tener un prefijo común en las rutas de la aplicación
    //ejemplo de rutya completa para consultar en postman = http://localhost:3000/api/clientes/
        
    // //este el es servidor apartir de aqui va empezxar a correr la app
    // //el req es la peticion que hace el cliente y el res es la respuesta que le doy
    // este get es para hacer una peticion get a la ruta / y me devuelve un json con un mensaje de prueba en postman x ewjemplo
    //en postman pongo http://localhost:3000/ y me devuelve el json con el mensaje hello world
    // app.get("/", (req, res) => {
    //     // ruta basica para probar el servidor
    //     //el ok: true es para decir que todo esta bien y el message es un mensaje de prueba
    //     res.json({ 
    //         //EL status es para poner el codigo de estado http 200 es ok
    //         STATUS_CODES: 200,
    //         // el ok: true es para decir que todo esta bien y el message es un mensaje de prueba
    //         ok: true, 
    //         // el message es un mensaje de prueba
    //         message: "Hello, World!" }); // Basic route to test the server
    // });


    //servidor escuchando en el puerto 3000 q muestra un mensaje en consola cuando el servidor esta corriendo
    app.listen(PORT, () => {
        //el port es la variable q tiene el puerto donde va a correr el servidor y se usa ese tipo de comilla ` ` para poder usar la variable dentro del string
        //el signo de dollar $ es para indicar que lo que sigue es una variable y las llaves {} son para encerrar la variable
        console.log(`Server is running on http://localhost:${PORT}`); // mensaje en consola para saber que el servidor esta corriendo
    });

}).catch((error) => console.log(error));


//cuando le doy npm run o npm start en terminal es para que ejecute este archivo app.ts

//******IMPORTANTE********
// el dev es un script que cree en el package.json para usar nodemon en la linea 7 del package.json
// cuando le doy npm run dev es para que use nodemon y cada vez que haga un cambio en el codigo se reinicie el servidor automaticamente
//y para salirmos de nodemon (npm run dev) en la terminal es con ctrl + c

// export default app; // exporta la app para usarla en otro lado


//*******************IMPORTANTE*****************
//todo esto es para crear un servidor con express y conectarlo a una base de datos mysql con typeorm y tener peticiones http de reques y response
//paras eso la conexion en archivos clomo el data-source.ts y las entidades como Usuario.ts, app.ts es para crear el servidor y manejar las peticiones http, package.json es para manejar las dependencias y scripts del proyecto.
//ejemplo si quiero ir a guardar un producto en la base de datos debo crear la entidad Producto.ts en la carpeta entities, luego crear la ruta en app.ts para manejar la peticion http y en data-source.ts agregar la entidad Producto para que typeorm cree la tabla en la base de datos.
//luego en app.ts crear la logica para guardar el producto en la base de datos usando los metodos de typeorm como save, find, update, delete etc.(CRUD)
//LA RUTA ES LA DIRECCION QUE USA EL CLIENTE PARA HACER LA PETICION HTTP Y EL CONTROLADOR ES LA LOGICA QUE MANEJA ESA PETICION Y HACE LAS OPERACIONES NECESARIAS CON LA BASE DE DATOS USANDO TYPEORM. POR EJEMPLO http://localhost:3000/usuarios ES LA RUTA Y EL CONTROLADOR ES LA FUNCION QUE MANEJA ESA RUTA Y HACE LAS OPERACIONES NECESARIAS CON LA BASE DE DATOS. dentro de la categoria voy a tener una subruta para manejar las peticiones http de categorias como get, post, put, delete etc. 
//ejemplo de ruta y subruta http://localhost:3000/categorias y http://localhost:3000/categorias/:id,cotroller.getById y obtener el id 5 de la categoria para hacer operaciones con esa categoria en particular. EJEMPLO http://localhost:3000/categorias/5 (ruta para obtener la categoria con id 5 en psotman) la SUBCATEGORIA se pone en el crud del controlador para manejar las operaciones con esa categoria en particular.
//el :id es un parametro dinamico que puede cambiar segun la categoria que quiera obtener el cliente.

//ejemplo para guardar un producto en postman seria http://localhost:300/productos/, la subruta que va en el crud seria post("", guardarProducto()) y en el controlador estaria la logica para guardar el producto en la base de datos usando typeorm.



//el flujo correcto seria app.ts -> routes/index.ts -> routes/categorias.ts -> controlador.ts que signidfica que
//app.ts es el punto de entrada de la aplicacion donde se define el servidor y se importan las rutas
//routes/index.ts es el archivo donde se definen las rutas principales de la aplicacion y se importan las subrutas
//routes/categorias.ts es la subruta para categorias donde se definen las rutas especificas para categorias y se importan los controladores
//controlador.ts es el archivo donde se definen los metodos que manejan la logica de negocio para cada ruta

