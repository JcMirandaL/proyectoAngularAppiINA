

//importo los decoradores de typeorm para definir la entidad y sus columnas
import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

//importo bcrypt para hashear la contraseña
import * as bcrypt from "bcryptjs";
import { UserRole } from "../enums/enums";

//los objetos siempre se definen con la primera letra mayuscula (Usuario) y el archivo con la misma nomenclatura
//esto es un objeto de tipo usuario con sus propiedades o atributos
//el @Entity es un decorador para decirle a typeorm que esto es una entidad y va a mapear esta clase con una tabla en la base de datos
@Entity({ name: "tbUsuarios" }) // nombre de la tabla en la base de datos
//el export es para poder usar esta clase en otro lado por ejemplo en el data-source.ts para crear la tabla en la base de datos
export class Usuario {
    //en ts se define el tipo de dato de cada propiedad y luego el nombre de la propiedad
    @PrimaryGeneratedColumn() // decorador para decir que esta propiedad es la clave primaria (id: number) autogenerada
    id: number;


    //los decoradores se definen con un @ antes del nombre del decorador
    @Column({ length: 50, nullable: false, unique: true }) // decorador para decir que esta propiedad es una columna en la tabla
    userName: string;


    @Column({ length: 100, nullable: false }) // nullable: false para que no acepte valores nulos
    password: string;

    //columna de tipo enumerador para el rol del usuario por defecto es USER
    @Column({ type: "enum", enum: UserRole, nullable: false, default: UserRole.USER })   // nullable: false para que no acepte valores nulos
    rol: UserRole;// el rol del usuario puede ser ADMIN, USER o GUEST tpoipo UserRole q es el enumerador q cree en el archivo enums.ts56

    @Column({ nullable: false, default: true }) 
    estado: boolean; //borrado logico
    
    @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" }) // tipo timestamp para fecha y hora, valor por defecto la fecha y hora actual
    fechaCreacion: Date;

    @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP", onUpdate: "CURRENT_TIMESTAMP" }) // onUpdate para que se actualice la fecha cada vez que se modifique el registro
    fechaActualizacion: Date;
    

    //metodo para hashear la contraseña antes de guardarla en la base de datos podria ir aqui o en el controlador
    //lo hashea con la libreria bcryptjs
    //void xq no devuelve nada
    hashPassword() : void {
        //logica para hashear la contraseña

        //el salt es la cantidad de ciclos para hashear la contraseña en este caso 10 q es lo recomendado
        //el bcrypt.genSaltSync genera un salt de forma sincrona
        const saltRounds = bcrypt.genSaltSync(10); //genera un salt con 10 rondas de complejidad

        //le digo que esta contraseña se hashee con el salt generado
        //el bcrypt.hashSync hashea la contraseña de forma sincrona
        //this.password es la contraseña que quiero hashear
        //el saltRounds es el salt que quiero usar para hashear la contraseña
        this.password = bcrypt.hashSync(this.password, saltRounds);
    }

    //metoido para comparar la contraseña ingresada con la hasheada almacenada en la base de datos
    //devuelve true si coinciden, false si no
    checkPassword(unHashedPassword: string): boolean {
        //logica para comparar la contraseña

        //el bcrypt.compareSync compara la contraseña ingresada con la hasheada de forma sincrona
        //el compareSync es el metodo de la libreria bcryptjs q hace la comparacion
        //el usHashedPassword es la contraseña ingresada por el usuario y el this.password es la contraseña hasheada almacenada en la base de datos
        return bcrypt.compareSync(unHashedPassword, this.password);
    }
}

//esta es una forma de exportar la clase Usuario para usarla en otro lado
// export { Usuario };
//esta es otra forma de exportar la clase Usuario
// export default Usuario; // exporto la clase para usarla en otro lado x ejemplo en el data-source.ts para crear la tabla en la base de datos
//la otra forma es poner export antes de la clase por ejemplo export class Usuario {}