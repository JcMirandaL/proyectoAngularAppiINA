import { Type } from "class-transformer";
import { ArrayMinSize, IsArray, IsNotEmpty, IsNumber, Min, ValidateNested } from "class-validator";

//lo que se devuelve cuando coinsulktan una factura
export class FacturaResponseDto {
    //campos que voy a devolver en la respuesta solo los necesrarios los q no quiero los omito para no exponerlos

    //cuando tiene ! significa que ese campo siempre va a estar definido y no es opcional
    //si tuviera ? significaria que el campo es opcional
    idCliente!: number;
    fecha!: Date;
    total!: number;

    //aqui le digo que detalles es un array de objetos con esas propiedades q son las q voy a devolver
    //aqui si le pongo !
    detalles!: {
        idFactura: number;
        idProducto: number;
        cantidad: number;
        precio: number;
        subTotal: number;         
    }[];
}


//class validator no valida los campos de un objeto dentro de un array por eso tengo que crear una clase para validar cada detalle de la factura y otro para validar la factura
export class DetalleFacturaDto {

    @IsNotEmpty({ message: "El id del producto no debe estar vacio" })
    @IsNumber({}, { message: "El id del producto debe ser un número" })
    idProducto!: number;

    @IsNotEmpty({ message: "La cantidad no debe estar vacia" })
    @IsNumber({}, { message: "La cantidad debe ser un número" })
    @Min(1, { message: "La cantidad debe ser al menos 1" })
    cantidad!: number;
    //subtotal no lo pongo xq se saca en el controller
    //precio tampoco xq se saca de la base de datos segun el id del producto
}

export class FacturaCreateDto {

    //campos quye voy A validar para crear o actualizar una factura
    @IsNotEmpty({ message: "El cliente no debe estar vacio" })
    @IsNumber({}, { message: "El cliente debe ser un número" })
    idCliente!: number;

    @IsArray({ message: "Los detalles deben ser un arreglo" })
    @ArrayMinSize(1, { message: "Debe enviar al menos un detalle" })
    @ValidateNested({ each: true }) //valido cada objeto dentro del array
    @Type(() => DetalleFacturaDto) 
    //esta linea es para que valide el array de detalles de la factura
    detalles!: DetalleFacturaDto[];
}

