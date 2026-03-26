
//importo el dto de producto para mapear la entidad a dto
import { ProductoDto } from "../dtos/ProductoDto";
//importo la entidad Productos para usarla en el mapper
import { Productos } from "../entities/Productos";

//eporto la clase ProductosMapper para usarla en el controlador de productos
export class ProductosMapper {
    //metodo estatico para mapear una entidad a dto de una en una
    //recibe una entidad de tipo Productos y devuelve un dto de tipo ProductoDto
    static toDto(entity: Productos): ProductoDto {
        return {
            //id es igual al id de la entidad
            id: entity.id,
            nombre: entity.nombre,
            precio: entity.precio,
            stock: entity.stock,
        };
    }

    //metodo estatico para mapear una lista de entidades a una lista de dtos
//recibe un array de entidades de tipo Productos y devuelve un array de dtos de tipo ProductoDto
    static toDtoList(entities: Productos[]): ProductoDto[] {

        //uso el metodo map para mapear cada entidad a un dto usando el metodo toDto definido arriba 
        //para cada entidad y devolver un array de dtos con todas las entidades mapeadas
        return entities.map(this.toDto);
    }
}

