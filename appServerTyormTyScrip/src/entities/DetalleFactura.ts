//importo los decoradores necesarios de typeorm
import { Column, Entity, JoinColumn, ManyToOne, PrimaryColumn } from "typeorm";

//importo la entidad Factura para la relacion muchos a uno
import { Factura } from "./Factura";

//importo la entidad Productos para la relacion muchos a uno
import { Productos } from "./Productos";

@Entity({ name: "tbDetalleFacturas" }) // nombre de la tabla en la base de datos
//el export es para poder usar esta clase en otro lado por ejemplo en el data-source.ts para crear la tabla en la base de datos
export class DetalleFactura {

    //defino las llaves primarias compuestas idFactura e idProducto de tipo int
    @PrimaryColumn({ type: "int" }) 
    idFactura: number;
    @PrimaryColumn({ type: "int" }) 
    idProducto: number;


    @Column({ type: "int", nullable: false })
    cantidad: number;

    @Column({ type: "decimal", precision: 10, scale: 2, nullable: false })
    precio: number; //precio del producto al momento de crear la factura, se saca de la base de datos segun el id del producto para que no se pueda modificar el precio en la solicitud y se mantenga el precio historico en caso de que el precio del producto cambie en el futuro

    //precision es el total de digitos y scale es la cantidad de digitos despues del punto decimal
    @Column({ type: "decimal", precision: 10, scale: 2, nullable: false }) 
    subTotal: number;


    //relacion muchos a uno con la entidad Factura (llave foranea idFactura)
    //muchos detalles pertenecen a una factura
    //detalles es la propiedad de la clase Factura que define la relacion uno a muchos
    //onDelete cascade para que al eliminar una factura se eliminen sus detalles automaticamente(no necesario cuando se hace borrado logico con un campo estado, pero es una buena practica para mantener la integridad referencial en caso de que se elimine una factura fisicamente)
    @ManyToOne(() => Factura, factura => factura.detalles) 
    @JoinColumn({ name: "idFactura" }) //llave foranea
    factura: Factura; //propiedad de tipo Factura para acceder a la factura desde el detalle



    //relacion muchos a uno con la entidad Productos (llave foranea idProducto)
    //muchos detalles pertenecen a un producto
    @ManyToOne(() => Productos, (producto) => producto.detalles)
    @JoinColumn({ name: "idProducto" }) //llave foranea
    producto: Productos; //propiedad de tipo Productos para acceder al producto desde el detalle
    
}