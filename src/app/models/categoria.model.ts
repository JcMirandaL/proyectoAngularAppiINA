
//interface para definr la estructura de la categoria que son los mismos campos que la entidad de typeorm, 
//pero sin los decoradores, porque esta interface es para usarla en el frontend, y la entidad es para usarla en el backend,
export interface Categoria {
    id: number;

    nombre: string;

    descripcion: string;

    estado: boolean;
    
    fechaCreacion: Date;

    fechaActualizacion: Date;
}






