
//importo la entidad Usuario para mapearla al DTO
import { Usuario } from "../entities/Usuario";
//importo el DTO para devolver al usuario la informacion del usuario creado
import { UsuarioResponseDto } from "../dtos/UsuarioDto";

//clase para mapear la entidad Usuario al DTO UsuarioResponseDto
//lo exporto para usarlo en el controlador de usuarios
export class UsuarioMapper {

    //metodo estatico para mapear la entidad(usuario) al DTO(UsuarioResponseDto)
    static toResponseDto(entity: Usuario): UsuarioResponseDto {
        //retorno un objeto del tipo UsuarioResponseDto con los datos mapeados usarlos en el controlador
        return {            
            id: entity.id,
            userName: entity.userName,
            password: entity.password,
            rol: entity.rol,
        };
    }

    static toResponseDtoList(entities: Usuario[]): UsuarioResponseDto[] {
        //mapeo cada entidad de la lista a un DTO usando el metodo toResponseDto y retorno la lista de DTOs
        return entities.map(this.toResponseDto);
    }

}