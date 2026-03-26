//importo los validadores de class-validator
import { IsNotEmpty, MinLength, MaxLength, IsEmail, IsEnum } from "class-validator";
import { UserRole } from "../enums/enums";

//DTO para devolver al usuario la informacion del usuario creado, solo los campoos que quiero mostrar
export class UsuarioResponseDto {

    //propiedades del DTO son las que quiero devolver al usuario\
    //el ! es para decir q es obligatorio, si fuera opcional se pone ?
    id!: number;
    userName!: string;
    password!: string;
    rol!: UserRole; //tipo UserRole q es el enumerador q cree en el archivo enums.ts
}


//PARA APLICAR VALIDACIOES CON CLASS VALIDATOR
export class createUpdateUsuarioDto {
    //El id no lo pongo xq es autogenerado por la base de datos no lo validare
    
    //decoradores con validaciones y mensaje de error al usuario si no se cumplen
    @MinLength(6, { message: "El userName debe tener al menos 6 caracteres" }) //validador para que el userName tenga al menos 6 caracteres
    @MaxLength(100, { message: "El userName debe tener como máximo 100 caracteres" }) //validador para que el userName tenga maximo 100 caracteres
    @IsEmail({}, { message: "El userName debe ser un email válido" }) //validador para que el userName sea un email valido
    @IsNotEmpty({ message: "El userName no debe estar vacío" }) //validador para que el password no este vacio
    userName: string;

    @MinLength(6, { message: "El password debe tener al menos 6 caracteres" }) //validador para que el userName tenga al menos 6 caracteres
    @MaxLength(100, { message: "El password debe tener como máximo 100 caracteres" }) //validador para que el userName tenga maximo 100 caracteres
    @IsNotEmpty({ message: "El password no debe estar vacío" }) //validador para que el password no este vacio
    password: string;

    //al decirle q es num valida q si o si tenga un dato xc lo q el no null esta de mas
    //@IsNotEmpty({ message: "El rol no debe estar vacío" }) //validador para que el nombre no este vacio
    @IsEnum(UserRole, { message: "El rol debe ser 'admin', 'user' o 'guest'" }) //validador para que el rol sea uno de los valores del enum UserRole
    rol: UserRole; //tipo UserRole q es el enumerador q cree en el archivo enums.ts
}   