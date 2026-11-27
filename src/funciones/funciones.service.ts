import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Funcion } from './entities/funcion.entity';
import { Sala } from '../salas/entities/sala.entity';
import { Pelicula } from '../peliculas/entities/pelicula.entity';
import { CreateFuncionDto } from './dto/create-funcion.dto';
import { UpdateFuncionDto } from './dto/update-funcion.dto';

@Injectable()
export class FuncionesService {
  constructor(
    @InjectRepository(Funcion)
    private readonly funcionRepository: Repository<Funcion>,
    @InjectRepository(Sala)
    private readonly salaRepository: Repository<Sala>,
    @InjectRepository(Pelicula)
    private readonly peliculaRepository: Repository<Pelicula>,
  ) {}

  async create(createFuncionDto: CreateFuncionDto): Promise<Funcion> {
    const { idSala, idPelicula } = createFuncionDto;

    // 1. Validar que la sala exista
    const sala = await this.salaRepository.findOne({ where: { idSala } });
    if (!sala) {
      throw new NotFoundException(`La sala con ID ${idSala} no existe`);
    }

    // 2. Validar que la película exista
    const pelicula = await this.peliculaRepository.findOne({ where: { idPelicula } });
    if (!pelicula) {
      throw new NotFoundException(`La película con ID ${idPelicula} no existe`);
    }

    const nuevaFuncion = this.funcionRepository.create(createFuncionDto);
    return await this.funcionRepository.save(nuevaFuncion);
  }

  async findAll(): Promise<Funcion[]> {
    return await this.funcionRepository.find({
      relations: {
        sala: true,
        pelicula: true,
        boletos: true,
      },
    });
  }

  async findOne(id: number): Promise<Funcion> {
    const funcion = await this.funcionRepository.findOne({
      where: { idFuncion: id },
      relations: {
        sala: true,
        pelicula: true,
        boletos: true,
      },
    });

    if (!funcion) {
      throw new NotFoundException(`La función con ID ${id} no existe`);
    }

    return funcion;
  }

  async update(id: number, updateFuncionDto: UpdateFuncionDto): Promise<Funcion> {
    const funcion = await this.findOne(id);

    // Si se envían nuevos IDs, validar que existan
    if (updateFuncionDto.idSala) {
      const sala = await this.salaRepository.findOne({ where: { idSala: updateFuncionDto.idSala } });
      if (!sala) {
        throw new NotFoundException(`La sala con ID ${updateFuncionDto.idSala} no existe`);
      }
    }

    if (updateFuncionDto.idPelicula) {
      const pelicula = await this.peliculaRepository.findOne({ where: { idPelicula: updateFuncionDto.idPelicula } });
      if (!pelicula) {
        throw new NotFoundException(`La película con ID ${updateFuncionDto.idPelicula} no existe`);
      }
    }

    const funcionActualizada = Object.assign(funcion, updateFuncionDto);
    return await this.funcionRepository.save(funcionActualizada);
  }

  async remove(id: number): Promise<void> {
    const funcion = await this.findOne(id);
    await this.funcionRepository.softRemove(funcion);
  }
}