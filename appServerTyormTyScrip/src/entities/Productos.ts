
//importo COLUM q es para definir las columnas de la tabla, ENTITY es para definir la entidad y PrimaryGeneratedColumn es para definir la clave primaria autogenerada
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { DetalleFactura } from "./DetalleFactura";

//los objetos siempre se definen con la primera letra mayuscula (Productos) y el archivo con la misma nomenclatura
//esto es un objeto de tipo Productos con sus propiedades o atributos
//el @Entity es un decorador para decirle a typeorm que esto es una entidad y va a mapear esta clase con una tabla en la base de datos
@Entity({ name: "tbProductos" }) // nombre de la tabla en la base de datos

//el export es para poder usar esta clase en otro lado por ejemplo en el data-source.ts para crear la tabla en la base de datos
export class Productos {
    @PrimaryGeneratedColumn() // decorador para decir que esta propiedad es la clave primaria (id: number) y se autogenera automaticamente
    id: number; 
    
    @Column({ length: 100, nullable: false }) // decorador para decir que esta propiedad es una columna en la tabla
    nombre: string;   //length: 100 para definir la longitud maxima de la cadena no acepta null
    
    @Column({ type: "decimal", precision: 10, scale: 2, nullable: false }) // tipo decimal para numeros con decimales, precision es el total de digitos y scale es la cantidad de digitos despues del punto decimal
    precio: number; // precio del producto

    @Column({ type: "int", nullable: false }) // tipo int para numeros enteros, no null
    stock: number; // cantidad de productos disponibles

    @Column({ default: true }) // default true = valor por defecto true
    estado: boolean; // estado del producto (activo/inactivo)

    @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" }) // tipo timestamp para fecha y hora, valor por defecto la fecha y hora actual
    fechaCreacion: Date;

    @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP", onUpdate: "CURRENT_TIMESTAMP" }) // onUpdate para que se actualice la fecha cada vez que se modifique el registro
    fechaActualizacion: Date;

    //relacion uno a muchos con el detalle de factura
    //un producto puede estar en muchos detalles de factura
    //producto es la propiedad de la clase DetalleFactura que define la relacion muchos a uno
    @OneToMany(() => DetalleFactura, detalleFactura => detalleFactura.producto)
    detalles: DetalleFactura[]; //propiedad detalles que es un array de DetalleFactura
}

