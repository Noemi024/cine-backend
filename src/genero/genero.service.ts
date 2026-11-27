import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Genero } from './entities/genero.entity';
import { CreateGeneroDto } from './dto/create-genero.dto';
import { UpdateGeneroDto } from './dto/update-genero.dto';

@Injectable()
export class GeneroService {
  constructor(
    @InjectRepository(Genero)
    private readonly generoRepository: Repository<Genero>,
  ) {}

  async create(createGeneroDto: CreateGeneroDto): Promise<Genero> {
    // Validar que no exista un género con el mismo nombre
    const generoExistente = await this.generoRepository.findOne({
      where: { nombre: createGeneroDto.nombre },
    });

    if (generoExistente) {
      throw new BadRequestException(`El género "${createGeneroDto.nombre}" ya está registrado.`);
    }

    const nuevoGenero = this.generoRepository.create(createGeneroDto);
    return await this.generoRepository.save(nuevoGenero);
  }

  async findAll(): Promise<Genero[]> {
    return await this.generoRepository.find();
  }

  async findOne(id: number): Promise<Genero> {
    const genero = await this.generoRepository.findOne({
      where: { idGenero: id },
      relations: {
        peliculas: true, // <-- Sintaxis de objeto corregida para TypeORM 0.3+
      },
    });

    if (!genero) {
      throw new NotFoundException(`El género con ID ${id} no existe`);
    }

    return genero;
  }

  async update(id: number, updateGeneroDto: UpdateGeneroDto): Promise<Genero> {
    const genero = await this.findOne(id);
    const generoActualizado = Object.assign(genero, updateGeneroDto);
    return await this.generoRepository.save(generoActualizado);
  }

  async remove(id: number): Promise<void> {
    const genero = await this.findOne(id);
    await this.generoRepository.softRemove(genero);
  }
}