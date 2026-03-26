import { IsEmail, IsNotEmpty, IsNumber, IsString, MaxLength, Max } from "class-validator";

//dto para devolver los datos del cliente
//lo exporto para usarlko en el mapper de clientes
export class ClienteResponseDto {

    //cuando tiene ! significa que ese campo siempre va a estar definido y no es opcional
    //si tuviera ? significaria que el campo es opcional
    id!: number;
    nombre!: string;
    email!: string;
    telefono!: string;
}

//dto para crear o actualizar un cliente
//lo exporto para usarlo en el controlador de clientes
export class ClienteCreateUpdateDto {

    //decoradores con las validaciones para el nombre del cliente
    @IsNotEmpty({ message: "El nombre del cliente no debe estar vacio" })
    @MaxLength(100, { message: "El nombre del cliente no debe exceder los 100 caracteres" })
    @IsString({ message: "El nombre del cliente debe ser una cadena de texto" })
    nombre!: string;

    //decoradores con las validaciones para el email del cliente
    @IsNotEmpty({ message: "El email del cliente no debe estar vacio" })
    @MaxLength(100, { message: "El email del cliente no debe exceder los 100 caracteres" })
    @IsString({ message: "El email del cliente debe ser una cadena de texto" })
    @IsEmail({}, { message: "El email del cliente debe tener un formato valido" })
    email!: string;

    //decoradores con las validaciones para el telefono del cliente
    @IsNotEmpty({ message: "El telefono del cliente no debe estar vacio" })
    @MaxLength(15, { message: "El telefono del cliente no debe exceder los 15 digitos" })
    telefono!: string;
}

