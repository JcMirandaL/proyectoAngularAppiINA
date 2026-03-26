//importo los decoradores de typeorm para definir la entidad y sus columnas
import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";

//importo la entidad Cliente para la relacion muchos a uno
import { Clientes } from "./Clientes";

//importo la entidad DetalleFactura para la relacion uno a muchos
import { DetalleFactura } from "./DetalleFactura";


@Entity({ name: "tbFacturas" }) // nombre de la tabla en la base de datos
//el export es para poder usar esta clase en otro lado por ejemplo en el data-source.ts para crear la tabla en la base de datos
export class Factura {
    // decorador para decir que esta propiedad es la clave primaria (id: number) autogenerada
    @PrimaryGeneratedColumn() 
    id: number;

    @Column({ nullable: false, type: "int" }) // decorador para decir que esta propiedad es una columna en la tabla
    idCliente: number;

    //el defaul "CURRENT_TIMESTAMP" es para que tome la fecha y hora actual al momento de crear la factura
    //el type timestamp es para que guarde fecha y hora al mismo tiempo
    @Column({ nullable: false, type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
    fecha: Date;

    @Column({ nullable: false, type: "decimal", precision: 10, scale: 2 })
    total: number;

    @Column({ nullable: false, default: true }) 
    estado: boolean;
    
    @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" }) // tipo timestamp para fecha y hora, valor por defecto la fecha y hora actual
    fechaCreacion: Date;

    @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP", onUpdate: "CURRENT_TIMESTAMP" }) // onUpdate para que se actualice la fecha cada vez que se modifique el registro
    fechaActualizacion: Date;



    //IMPORTANTE: Esdta es una relacion unidireccional 
    // Relación muchos a uno con Clientes (muchas facturas un cliente)
    @ManyToOne(() => Clientes)
    //el JoinColumn es para definir la columna que hace de llave foranea en esta tabla
    @JoinColumn({ name: "idCliente" })
    //aqui defino la propiedad cliente para acceder a los datos de Clientes.ts desde la factura
    cliente: Clientes;


    //relacion de uno a muchos con el detalle de factura(una factura tiene muchos detalles)
    //factura es la propiedad de la clase DetalleFactura que define la relacion muchos a uno
    //cascade true para que al crear una factura se creen sus detalles automaticamente, 
    //Le puedo pner tru o espesificar que acciones quiero que se hagan en cascada (insert, update, remove)
    @OneToMany(() => DetalleFactura, detalleFactura => detalleFactura.factura, { cascade: true }) 
    detalles: DetalleFactura[]; //propiedad detalles que es un array para acceder a todos los detalles de la factura
}