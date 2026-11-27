import { PartialType } from '@nestjs/swagger';
import { CreatePeliculadto } from './create-pelicula.dto';

export class UpdatePeliculadto extends PartialType(CreatePeliculadto) {}