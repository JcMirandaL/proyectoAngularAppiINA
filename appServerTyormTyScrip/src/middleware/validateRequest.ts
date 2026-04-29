//este es un middleware para validar los dtos recibidos en las peticiones http usando class-validator
//un middleware es un puente entre la peticion y la respuesta, se ejecuta antes de llegar al controlador y sirve para procesar la peticion antes de que llegue al controlador
//por ejemplo para validar datos, autenticar usuarios, manejar errores, etc.

//importo las funciones necesarias de class-transformer y class-validator
import { plainToInstance } from "class-transformer";
//importo la funcion validate para validar los dtos
import { validate } from "class-validator";
//importo los tipos de express para tipar las variables, el next function es para pasar al siguiente middleware o controlador
import { Request, Response, NextFunction } from "express";
 

//defini el tipo de validacion que se va a hacer en el middleware
type ValidateConfig = {
  //el params es opcional y es una clase que representa el dto para validar los parametros de la url
  params?: new () => object;

  //el body es opcional y es una clase que representa el dto para validar el cuerpo de la peticion
  body?: new () => object;

  //el query es opcional y es una clase que representa el dto para validar los parametros de consulta
  query?: new () => object;

};
 
//aqui le da formato a los errores
const formatErrors = (errors: any[]) =>
//uso flatMap para aplanar el array de errores y devolver un array con los campos y sus respectivas restricciones
  errors.flatMap(e =>
    //si el error tiene constraints (restricciones) las mapeo a un array con el campo y sus restricciones
    e.constraints
      //esta linea devuelve un array con los campos y sus respectivas restricciones
      ? [{ field: e.property, constraints: e.constraints }]
      //si el error no tiene constraints (restricciones) mapeo los hijos del error (children) para obtener los campos y sus restricciones
      : (e.children ?? []).map((c: any) => ({
          //devuelve el campo concatenado con el campo hijo
          field: `${e.property}.${c.property}`,
          //devuelve las restricciones del campo hijo
          constraints: c.constraints,

        }))

  );
 

//aqui valida una parte de la peticion (params, body o query)
async function validatePart(
  //el valor a validar (puede ser req.params, req.body o req.query)
  value: any,
  //la clase del dto para validar
  DtoClass: new () => object,
  //opciones de validacion opcionales
  options = { whitelist: true, forbidNonWhitelisted: false }

) {
  //convierto el valor plano a una instancia de la clase del dto
  const dto = plainToInstance(DtoClass, value);
  //valido la instancia del dto y obtengo los errores si los hay
  const errors = await validate(dto, options);
  //devuelvo el dto y los errores encontrados
  return { dto, errors };

}
 

//este es el metod que se exporta y se usa como middleware en las rutas para validar los dtos
export const validateRequest =
  //recibe la configuracion de validacion
  (config: ValidateConfig) =>
  //el middleware que se ejecuta en cada peticion
  async (req: Request, res: Response, next: NextFunction) => {
    //uso un try catch para manejar errores inesperados
    try {
      //array para almacenar todos los errores encontrados
      const allErrors: Array<{ source: "params" | "body" | "query"; errors: any[] }> = [];
 
      // PARAMS
      //si en la configuracion hay un dto para params, valido los params
      if (config.params) {
        //valido los params usando la funcion validatePart definida arriba
        const { dto, errors } = await validatePart(req.params, config.params);
        //si hay errores, los agrego al array de errores
        if (errors.length) allErrors.push({ source: "params", errors });
        //si no hay errores, asigno el dto validado a req.params
        else req.params = dto as any;

      }
 
      // QUERY
      //si en la configuracion hay un dto para query, valido los query
      if (config.query) {
        //valido los query usando la funcion validatePart definida arriba
        const { dto, errors } = await validatePart(req.query, config.query);
        //si hay errores, los agrego al array de errores
        if (errors.length) allErrors.push({ source: "query", errors });
        //si no hay errores, asigno el dto validado a req.query
        else req.query = dto as any;

      }
 
      // BODY
      //si en la configuracion hay un dto para body, valido el body
      if (config.body) {
        //valido el body usando la funcion validatePart definida arriba
        const { dto, errors } = await validatePart(req.body, config.body);
        //si hay errores, los agrego al array de errores
        if (errors.length) allErrors.push({ source: "body", errors });
        //si no hay errores, asigno el dto validado a req.body
        else req.body = dto as any;

      }
      //si hay errores en alguna parte (params, body o query), retorno un error 400 con los detalles de los errores
      if (allErrors.length) {   
        //formateo los errores y los envio en la respuesta
        return res.status(400).json({
          //mensaje general de error
          message: "Validación fallida",
          //detalles de los errores por cada parte (params, body o query)
          errors: allErrors.map(e => ({
            //fuente del error (params, body o query)
            source: e.source,
            //detalles formateados de los errores
            details: formatErrors(e.errors),

          })),

        });

      }
 
      //si todo esta bien, paso al siguiente middleware o controlador
      next();

    } catch {
    
      //si hay un error en la validacion, retorno un error 500
      return res.status(500).json({ message: "Error ejecutando validaciones" });

    }

};

 