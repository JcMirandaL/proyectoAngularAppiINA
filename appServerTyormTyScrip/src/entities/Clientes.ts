//importo COLUM q es para definir las columnas de la tabla, ENTITY es para definir la entidad y PrimaryGeneratedColumn es para definir la clave primaria autogenerada
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

import { IsEmail } from "class-validator"; //importo el IsEmail para validar q el formato sea de email    
import { Factura } from "./Factura";

//los objetos siempre se definen con la primera letra mayuscula (Clientes) y el archivo con la misma nomenclatura
//esto es un objeto de tipo Clientes con sus propiedades o atributos
//el @Entity es un decorador para decirle a typeorm que esto es una entidad y va a mapear esta clase con una tabla en la base de datos

@Entity({ name: "tbClientes" }) // nombre de la tabla en la base de datos
//el export es para poder usar esta clase en otro lado por ejemplo en el data-source.ts para crear la tabla en la base de datos

export class Clientes {
    @PrimaryGeneratedColumn() // decorador para decir que esta propiedad es la clave primaria (id: number) y se autogenera automaticamente
    id: number; 

    @Column({ length: 100, nullable: false }) // decorador para decir que esta propiedad es una columna en la tabla
    nombre: string; 

    @IsEmail() // decorador para validar que el formato sea de email, lo q hace es validar q tenga un @ y un dominio
    @Column({ length: 100, nullable: false, unique: true }) // nullable: false para que no acepte valores nulos
    email: string;

    @Column({ unique: true }) // length: 15 para definir la longitud maxima de la cadena
    telefono: string;

    @Column({ default: true }) // default true = valor por defecto true
    estado: boolean;

    @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" }) // tipo timestamp para fecha y hora, valor por defecto la fecha y hora actual
    fechaCreacion: Date;

    @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP", onUpdate: "CURRENT_TIMESTAMP" }) // onUpdate para que se actualice la fecha cada vez que se modifique el registro
    fechaActualizacion: Date;

    //relacion con facturasa
    @OneToMany(() => Factura, factura => factura.cliente)
    facturas: Factura[]; //propiedad facturas que es un array de Factura

}