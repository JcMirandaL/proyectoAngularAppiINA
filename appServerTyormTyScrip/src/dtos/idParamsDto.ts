//este es para validar los id que se reciben como parametros en las rutas

//importo el decorador IsInt y Min de class-validator para validar que el id sea un entero y mayor a 0
import { Type } from "class-transformer";

//importo el decorador IsInt y Min de class-validator para validar que el id sea un entero y mayor a 0
import { IsInt, Min } from "class-validator";

//lo exporto para usarlo en el middleware de validacion de dtos
export class IdParamsDto {

    @Type(() => Number) // convierte el valor a número xq cuando se destructura de los parametros siempre llegan como string
    @IsInt({ message: "El id debe ser un número entero" }) // valida que el id sea un entero
    @Min(1, { message: "El id debe ser un número entero mayor a 0" }) // valida que el id sea mayor a 0
    id!: number; //el id que se recibe como parametro en la ruta
}


