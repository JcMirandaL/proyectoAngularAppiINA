//importo la entidad de Clientes para mapearla al dto
import { Clientes } from "../entities/Clientes";

//importo el dto de Cliente para usarlo en el mapper
import { ClienteResponseDto } from "../dtos/ClienteDto";

//lo exporto para usarlo en el controlador de clientes
export class ClienteMapper {

    //metodo estatico para mapear una entidad de cliente a un dto de cliente
    static toDto(entity: Clientes): ClienteResponseDto {

        //retorno un objeto con las propiedades del dto mapeadas desde la entidad, solo las que quiero exponer
        return {
            id: entity.id,
            nombre: entity.nombre,
            email: entity.email,
            telefono: entity.telefono,
        };
    }

    //metodo estatico para mapear una lista de entidades de clientes a una lista de dtos de clientes
    static toDtoList(entities: Clientes[]): ClienteResponseDto[] {

        //uso el metodo map para mapear cada entidad a un dto usando el metodo toDto definido arriba
        //y devolver un array de dtos con todas las entidades mapeadas
        return entities.map(this.toDto);
    }
}

    