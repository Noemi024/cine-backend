import { IsInt, IsNumber, IsDateString, Min, IsPositive } from 'class-validator';

export class CreateFuncionDto {
  @IsInt({ message: 'El idSala debe ser un número entero' })
  @IsPositive({ message: 'El idSala debe ser un valor positivo' })
  idSala: number;

  @IsInt({ message: 'El idPelicula debe ser un número entero' })
  @IsPositive({ message: 'El idPelicula debe ser un valor positivo' })
  idPelicula: number;

  @IsDateString({}, { message: 'La fecha y hora deben tener un formato válido (ISO 8601)' })
  fechaHora: string;

  @IsNumber({ maxDecimalPlaces: 2 }, { message: 'El precio debe ser un número decimal válido' })
  @Min(0, { message: 'El precio no puede ser negativo' })
  precio: number;
}