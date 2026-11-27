import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { Pelicula } from './entities/pelicula.entity';
import { Genero } from '../genero/entities/genero.entity';
import { CreatePeliculadto } from './dto/create-pelicula.dto';
import { UpdatePeliculadto } from './dto/update-pelicula.dto';

@Injectable()
export class PeliculasService {
  constructor(
    @InjectRepository(Pelicula)
    private readonly peliculaRepository: Repository<Pelicula>,
    @InjectRepository(Genero)
    private readonly generoRepository: Repository<Genero>,
  ) {}

  async create(createPeliculadto: CreatePeliculadto): Promise<Pelicula> {
    const { idGeneros, ...peliculaData } = createPeliculadto;

    let generos: Genero[] = [];
    if (idGeneros && idGeneros.length > 0) {
      generos = await this.generoRepository.findBy({
        idGenero: In(idGeneros),
      });

      if (generos.length !== idGeneros.length) {
        throw new NotFoundException('Uno o más géneros especificados no existen');
      }
    }

    const nuevaPelicula = this.peliculaRepository.create({
      ...peliculaData,
      generos,
    });

    return await this.peliculaRepository.save(nuevaPelicula);
  }

  async findAll(): Promise<Pelicula[]> {
    return await this.peliculaRepository.find({
      relations: {
        generos: true,
        funciones: true,
      },
    });
  }

  async findOne(id: number): Promise<Pelicula> {
    const pelicula = await this.peliculaRepository.findOne({
      where: { idPelicula: id },
      relations: {
        generos: true,
        funciones: {
          sala: true, // <-- Relación anidada corregida para TypeORM 0.3+
        },
      },
    });

    if (!pelicula) {
      throw new NotFoundException(`La película con ID ${id} no existe`);
    }

    return pelicula;
  }

  async update(id: number, updatePeliculadto: UpdatePeliculadto): Promise<Pelicula> {
    const pelicula = await this.findOne(id);
    const { idGeneros, ...peliculaData } = updatePeliculadto;

    if (idGeneros) {
      const generos = await this.generoRepository.findBy({
        idGenero: In(idGeneros),
      });

      if (generos.length !== idGeneros.length) {
        throw new NotFoundException('Uno o más géneros especificados no existen');
      }
      pelicula.generos = generos;
    }

    Object.assign(pelicula, peliculaData);
    return await this.peliculaRepository.save(pelicula);
  }

  async remove(id: number): Promise<void> {
    const pelicula = await this.findOne(id);
    await this.peliculaRepository.softRemove(pelicula);
  }
}