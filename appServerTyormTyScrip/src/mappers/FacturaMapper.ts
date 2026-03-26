//importo la entidad de Factura para usarla en el mapper
import { Factura } from "../entities/Factura";

//importo el dto de Factura para usarlo en el mapper
import { FacturaResponseDto } from "../dtos/FacturaDto";

//lo exporto para usarlo en el controlador de facturas
export class FacturaMapper {
    //metodo estatico para mapear una entidad de factura a un dto de factura
    static toDto(entity: Factura): FacturaResponseDto {
        return {
            //devuelvo los campos del dto mapeados desde la entidad
            idCliente: entity.idCliente,
            fecha: entity.fecha,
            total: entity.total,

            //aqui mapeo el array de detalles de la factura para devolver solo los campos necesarios en el dto
            detalles: entity.detalles.map(detalle => ({
                idFactura: detalle.idFactura,
                idProducto: detalle.idProducto, 
                cantidad: detalle.cantidad,
                precio: detalle.precio, 
                subTotal: detalle.subTotal, //el subtotal se saca en el controller al crear la factura segun la cantidad y el precio del producto
            })),
        };
    }

    //metodo estatico para mapear una lista de entidades de facturas a una lista de dtos de facturas
    static toDtoList(entities: Factura[]): FacturaResponseDto[] {
        //uso el metodo map para mapear cada entidad a un dto usando el metodo toDto definido arriba
        //y devolver un array de dtos con todas las entidades mapeadas
        return entities.map(this.toDto);
    }
}

//el mapper es para mapear solo los datos de la base de dsatos que quiero devolver en el response en postnman omitiendo lo que no hace falta o datos senmsibles