import "reflect-metadata"; // necesario para TypeORM
import { DataSource } from "typeorm"; // importo EL ARXCHIVO DataSource de typeorm
import { Usuario } from "./entities/Usuario"; // importo la entidad Usuario
import { Productos } from "./entities/Productos"; // importo la entidad Productos
import { Clientes } from "./entities/Clientes"; // importo la entidad Clientes
import { Categorias } from "./entities/Categorias";
import { Factura } from "./entities/Factura";
import { DetalleFactura } from "./entities/DetalleFactura";


//creo una constante AppDataSource que es una nueva instancia de DataSource
//aqui va la configuracion de la base de datos
export const AppDataSource = new DataSource({
  type: "mysql", // tipo de base de datos
  host: "localhost",   // este es para mysql local
  port: 3306, // puerto por defecto mysql
  username: "root",
  password: "1234",          // mi contraseña de mysql
  database: "miappdb",  // crea esta DB
  //en desarrollo uso synchronize: true para que cree las tablas automaticamente
  //pero en produccion siempre va a ser false para no perder datos
  //lo ideal es usar migraciones para hacer los cambios en la base de datos de forma controlada si no puedo borrar la base de datos xq tiene datos importantes
  synchronize: false, // cambio a true para que cree las tablas automaticamente
  logging: false, // esto es para ver las consultas en consola
  entities: [Usuario, Productos, Clientes, Categorias, Factura, DetalleFactura], // aqui van las entidades en un array para generar las tablas  en la base de datos
});
 
//el synchronize: true es para que cada vez que inicie la aplicacion sincronize las entidades con la base de datos
//el synchronize: false es para que no modifique la base de datos cada vez que se inicie la aplicacion
//en produccion siempre va a ser false para no perder datos
//en desarrollo puede ser true para ir viendo los cambios en la base de datos automaticamente
//pero lo ideal es usar migraciones para hacer los cambios en la base de datos de forma controlada

//cuando hago cambios de configuracion en el data-source.ts debo bajar el servvidor con ctrl + c y volver a iniciarlo con npm run dev para que tome los cambios
//si no hago esto no va a tomar los cambios y puede generar errores al iniciar la aplicacion

