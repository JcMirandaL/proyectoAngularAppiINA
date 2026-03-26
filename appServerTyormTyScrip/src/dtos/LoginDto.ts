//dto para el login de usuarios y hacer validaciones con decoradores\

//importo los validadores de class-validator
import { IsNotEmpty, IsEmail } from "class-validator";

//clase para el loginDto y validar los datos de login
//lo exporto para usarlo en las rutas de autenticacion
export class loginDto {

    //los mensajes de error son genericos para no dar pistas a un posible atacante x seguridad  
    //los de max y min los quito ya q es obligacion del usuario saber su password y userName

    //decoradores con validaciones y mensaje de error al usuario si no se cumplen
    @IsEmail({}, { message: "Datos incorrectos al autenticarse" }) //validador para que el userName sea un email valido
    @IsNotEmpty({ message: "Datos incorrectos al autenticarse" }) //validador para que el password no este vacio
    userName: string;
    
    @IsNotEmpty({ message: "Datos incorrectos al autenticarse" }) //validador para que el password no este vacio
    password: string;
}