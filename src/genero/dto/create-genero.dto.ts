import { IsString, IsNotEmpty, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateGeneroDto {
  @ApiProperty({ description: 'Nombre del género de la película (ej. Acción, Comedia, Terror)' })
  @IsString({ message: 'El nombre del género debe ser una cadena de texto' })
  @IsNotEmpty({ message: 'El nombre del género no puede estar vacío' })
  @MaxLength(50, { message: 'El nombre no puede superar los 50 caracteres' })
  nombre: string;
}