//los dto son los objetos que se envian y reciben de las peticiones http, esto para pasar solo los datos necesarios y evitar enviar datos innecesarios(sensibles como contraseñas o datos que no se necesitan en la peticion)
//esto funciona en conju8nto con la carpeta mappers que se encarga de mapear los dtos a las entidades y viceversa
//biuena practica x temas de seguridad y para no enviar datos innecesarios en las peticiones http

//importo los decoradores de class-validator para las validaciones y poder usarlos en los dtos
import { IsNotEmpty, IsString, IsOptional, MaxLength } from "class-validator";

//lo exporto para usarlo en el mapper de categorias
//esta cklase es para devolver datos
export class CategoriaResponseDto {
    //lleva ! para decirle a typescript que este campo siempre va a estar definido y no es opcional
    id!: number; //el id de la categoria
    nombre!: string; //el nombre de la categoria

    //? indica que el campo es opcional
    descripcion?: string; //la descripcion de la categoria 

    //los campoos de auditoria y estado no los incluyo en el dto porque no son necesarios para las peticiones http
}


//este dto es para las validaciones al crear o actualizar una categoria aunq se puede hacer por separado
//va con decopradores de class-validator para validar los datos recibidos en las peticiones http
//lo exporto para usarlo en el controlador de categorias
export class CategoriaCreateUpdateDto {

    //decorador para validar la longitud maxima del nombre
    @MaxLength(100, { message: "El nombre de la categoria no debe exceder los 100 caracteres" }) 
    //decorador para validar que el nombre no este vacio
    @IsNotEmpty({ message: "El nombre de la categoria no debe estar vacio" }) 
    //decorador para validar que el nombre es una cadena de texto
    @IsString({ message: "El nombre de la categoria debe ser una cadena de texto" })
    nombre!: string; //el nombre de la categoria

    //decorador para validar la longitud maxima de la descripcion
    @MaxLength(500, { message: "La descripcion de la categoria no debe exceder los 500 caracteres" })
    //decorador para validar que la descripcion es una cadena de texto
    @IsString({ message: "La descripcion de la categoria debe ser una cadena de texto" })
    @IsOptional() //decorador para decir que este campo es opcional
    descripcion?: string; //la descripcion de la categoria es opcional
    //el campo estado y los de auditoria no los incluyo en este dto porque no son necesarios al crear o actualizar una categoria
}