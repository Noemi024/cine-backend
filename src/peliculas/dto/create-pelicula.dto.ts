import { IsString, IsNotEmpty, IsNumber, IsOptional, IsArray, MaxLength, Min, IsPositive } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreatePeliculadto {
  @ApiProperty({ description: 'Título de la película' })
  @IsString({ message: 'El título debe ser una cadena de texto' })
  @IsNotEmpty({ message: 'El título no puede estar vacío' })
  @MaxLength(150, { message: 'El título no puede superar los 150 caracteres' })
  titulo: string;

  @ApiProperty({ description: 'Descripción o sinopsis de la película' })
  @IsString({ message: 'La descripción debe ser una cadena de texto' })
  @IsNotEmpty({ message: 'La descripción no puede estar vacía' })
  descripcion: string;

  @ApiProperty({ description: 'Duración de la película en minutos' })
  @IsNumber({}, { message: 'La duración debe ser un número' })
  @IsPositive({ message: 'La duración debe ser mayor a cero' })
  duracionMinutos: number;

  @ApiPropertyOptional({ description: 'Clasificación de la película (ej. A, B, C, +18)' })
  @IsString({ message: 'La clasificación debe ser una cadena de texto' })
  @IsOptional()
  clasificacion?: string;

  @ApiPropertyOptional({ description: 'Arreglo con los IDs de los géneros asociados a la película' })
  @IsArray({ message: 'Los géneros deben enviarse en un arreglo de IDs' })
  @IsNumber({}, { each: true, message: 'Cada ID de género debe ser un número entero' })
  @IsOptional()
  idGeneros?: number[];
}