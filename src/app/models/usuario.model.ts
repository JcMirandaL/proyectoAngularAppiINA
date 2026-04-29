import { UserRole } from "../shared/enums/enums";

export interface Usuario {

    id: number;

    userName: string;

    password: string;

    rol: UserRole;// el rol del usuario puede ser ADMIN, USER o GUEST tpoipo UserRole q es el enumerador q cree en el archivo enums.ts56
    
    estado: boolean; //borrado logico
    
    fechaCreacion: Date;

    fechaActualizacion: Date;
    
}