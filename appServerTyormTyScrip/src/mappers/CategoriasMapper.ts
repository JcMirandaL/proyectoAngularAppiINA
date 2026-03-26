//este archivo es para mapear los datos de la entidad al dto de categoria a las entidades de categoria y viceversa
//buena practica x temas de seguridad y para no enviar datos innecesarios en las peticiones http

//importo el dto de categoria para usarlo en el mapper
import { CategoriaResponseDto } from "../dtos/CategoriaDto";
//importo la entidad Categorias para usarla en el mapper
import { Categorias } from "../entities/Categorias";

//lo exporto para usarlo en el controlador de categorias
export class CategoriasMapper {

    //metodo estatico para mapear una entidad a dto de una en una
    //recibe una entidad de tipo Categorias y devuelve un dto de tipo CategoriaResponseDto
    static toResponseDto(entity: Categorias): CategoriaResponseDto {
        return {
            //id es igual al id de la entidad
            id: entity.id,
            nombre: entity.nombre,
            //si la descripcion es null o undefined, se asigna undefined para que el dto lo tome como opcional
            descripcion: entity.descripcion || undefined,
        };
    }


    //metodo estatico para mapear una lista de entidades a una lista de dtos
    //recibe un array de entidades de tipo Categorias y devuelve un array de dtos de tipo CategoriaResponseDto
    static toResponseDtoList(entities: Categorias[]): CategoriaResponseDto[] {

        //uso el metodo map para mapear cada entidad a un dto usando el metodo toResponseDto definido arriba 
        //para cada entidad y devolver un array de dtos con todas las entidades mapeadas
        return entities.map(this.toResponseDto);
    }

}
