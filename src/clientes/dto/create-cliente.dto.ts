import { IsString, IsNotEmpty, IsEmail, IsOptional } from 'class-validator';

export class CreateClienteDto {
  @IsString()
  @IsNotEmpty({ message: 'Los nombres son obligatorios' })
  nombres: string;

  @IsString()
  @IsNotEmpty({ message: 'El apellido paterno es obligatorio' })
  paterno: string;

  @IsString()
  @IsOptional()
  materno: string;

  @IsEmail({}, { message: 'El correo electrónico no es válido' })
  @IsNotEmpty({ message: 'El email es obligatorio' })
  email: string;
}