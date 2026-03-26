//este dto es para las validaciones al crear o actualizar un producto
//va con decopradores de class-validator para validar los datos recibidos en las peticiones http
//lo exporto para usarlo en el controlador de productos
import { IsNotEmpty, IsString, IsOptional, MaxLength, IsNumber, Min } from "class-validator";

//clase dto para transferir datos de productos, solo los que quiero exponer omitiendo campos sensibles o innecesarios
//importante para la seguridad y optimizacion de las peticiones http
//lo expoorto para usarlo en el mapper
export class ProductoDto {
    //uso ! para indicar que estos campos siempre van a estar definidos y no son opcionales
    id!: number;
    nombre!: string;
    precio!: number;
    stock!: number; 
}
//los campos de auditoria y estado no los incluyo en el dto porque no son necesarios para las peticiones http
export class ProductoCreateUpdateDto {

    //decorador para validar la longitud maxima del nombre
    @MaxLength(100, { message: "El nombre del producto no debe exceder los 100 caracteres" }) 
    //decorador para validar que el nombre no este vacio
    @IsNotEmpty({ message: "El nombre del producto no debe estar vacio" }) 
    //decorador para validar que el nombre es una cadena de texto
    @IsString({ message: "El nombre del producto debe ser una cadena de texto" })
    nombre!: string; //el nombre del producto   

    //decorador para validar que el precio es un numero
    @IsNumber({}, { message: "El precio del producto debe ser un numero" })
    //decorador para validar que el precio es mayor o igual a 1
    @Min(1, { message: "El precio del producto debe ser al menos 1" })
    //valido que no este vaciuo ni null
    @IsNotEmpty({ message: "El precio del producto no debe estar vacio" })
    precio!: number; //el precio del producto

    //decorador para validar que el stock es un numero
    @IsNumber({}, { message: "El stock del producto debe ser un numero" })
    //decorador para validar que el stock es mayor o igual a 1
    @Min(1, { message: "El stock del producto debe ser al menos 1" })
    //valido que no este vaciuo ni null
    @IsNotEmpty({ message: "El stock del producto no debe estar vacio" })
    stock!: number; //el stock del producto
}