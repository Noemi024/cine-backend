import { IsString, IsNotEmpty, IsNumber, MaxLength, Min, IsPositive } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateSalaDto {
  @ApiProperty({ description: 'Nombre o número identificador de la sala (ej. Sala 1, Sala VIP)' })
  @IsString({ message: 'El nombre de la sala debe ser una cadena de texto' })
  @IsNotEmpty({ message: 'El nombre de la sala no puede estar vacío' })
  @MaxLength(50, { message: 'El nombre no puede superar los 50 caracteres' })
  nombre: string;

  @ApiProperty({ description: 'Capacidad máxima de asientos que tiene la sala' })
  @IsNumber({}, { message: 'La capacidad debe ser un número' })
  @IsPositive({ message: 'La capacidad debe ser un número mayor a cero' })
  capacidad: number;
}