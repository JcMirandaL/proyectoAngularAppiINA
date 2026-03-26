//importo los decoradores necesarios de typeorm para definir la entidad y sus columnas
import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";


@Entity({ name: "tbCategorias" }) // nombre de la tabla en la base de datos
export class Categorias {
    
    @PrimaryGeneratedColumn() // decorador para decir que esta propiedad es la clave primaria autogenerada
    id: number;

    @Column({ length: 100, unique: true, nullable: false }) // decorador para decir que esta propiedad es una columna en la tabla
    nombre: string;

    @Column({ default: null, length: 500, nullable: true }) // decorador para decir que esta propiedad es una columna en la tabla
    descripcion: string;

    @Column({ default: true, nullable: false }) // decorador para decir que esta propiedad es una columna en la tabla
    estado: boolean;
    
    @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" }) // tipo timestamp para fecha y hora, valor por defecto la fecha y hora actual
    fechaCreacion: Date;

    @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP", onUpdate: "CURRENT_TIMESTAMP" }) // onUpdate para que se actualice la fecha cada vez que se modifique el registro
    fechaActualizacion: Date;


}