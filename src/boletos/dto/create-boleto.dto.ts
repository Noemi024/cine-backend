import { IsInt, IsNumber, IsPositive, IsOptional, Min } from 'class-validator';

export class CreateBoletoDto {
  @IsInt({ message: 'El idFuncion debe ser un número entero' })
  @IsPositive({ message: 'El idFuncion debe ser un valor positivo' })
  idFuncion: number;

  @IsInt({ message: 'El idCliente debe ser un número entero' })
  @IsPositive({ message: 'El idCliente debe ser un valor positivo' })
  idCliente: number;

  @IsInt({ message: 'El número de asiento debe ser un entero' })
  @Min(1, { message: 'El número de asiento debe ser al menos 1' })
  numeroAsiento: number;

  @IsNumber({ maxDecimalPlaces: 2 }, { message: 'El precio pagado debe ser un decimal válido' })
  @Min(0, { message: 'El precio pagado no puede ser negativo' })
  @IsOptional()
  precioPagado?: number;
}