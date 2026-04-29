
//2 tipos de enviroment 1 para desarrollo y otro para produccion, para manejar las variables 
//de entorno de manera global en todo el proyecto, si cambia algo solo vengo a modificar aqui y no andar x todo lado dnd la use
//para usar las variables de entorno, tengo que importar el enviroment en el servicio 
// o componente donde lo quiero usar, y luego acceder a las variables de entorno con environment.nombreVariable, 
//por ejemplo, environment.apiUrl para acceder a la url de la api, y asi puedo cambiar la url de la api 
//dependiendo del entorno, para desarrollo uso la url de desarrollo, y para produccion uso la url de produccion, 
//sin tener que cambiar nada en el codigo, solo cambiando el valor de la variable de entorno en este archivo.

//variables de entorno de manera global en todo el proyecto, si cambia algo solo vengo a modificar aqui y no andar x todo lado dnd la use
export const environment = {
    //false xq es un entorno de desarrollo, y cuando se suba a produccion se cambia a true, para activar las optimizaciones de angular, como la minificacion del codigo, etc.
    production: true,
    //esta variable de entorno para q cuando se sube a hosting o a produccion, se cambie la url de la api, 
    //para que apunte a la url de produccion, y no a la url de desarrollo
    apiUrl: 'http://localhost:3000/', // URL base de la API para desarrollo

    //endpoints de la API, para tenerlos centralizados y no andar escribiendo la url completa cada vez que quiero hacer 
    //una peticion a la API, por ejemplo, para obtener las categorias, en vez de escribir http://localhost:3000/api/categorias, 
    //solo escribo environment.endPoints.categorias, y asi puedo cambiar la url de la API en un solo lugar, 
    //sin tener que cambiarla en todos lados donde la use
    endPoints: {
        checkPhone: 'checkPhone',
        clientes: 'api/clientes',
        categorias: 'api/categorias',
        productos: 'api/productos',
        usuarios: 'api/usuarios',
        facturas: 'api/facturas',
        auth: 'api/auth',
    },
};


