import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Sala } from './entities/sala.entity';
import { CreateSalaDto } from './dto/create-sala.dto';
import { UpdateSalaDto } from './dto/update-sala.dto';

@Injectable()
export class SalasService {
  constructor(
    @InjectRepository(Sala)
    private readonly salaRepository: Repository<Sala>,
  ) {}

  async create(createSalaDto: CreateSalaDto): Promise<Sala> {
    const nuevaSala = this.salaRepository.create(createSalaDto);
    return await this.salaRepository.save(nuevaSala);
  }

  async findAll(): Promise<Sala[]> {
    return await this.salaRepository.find();
  }

  async findOne(id: number): Promise<Sala> {
    // Incluye sus funciones según los requerimientos de la práctica usando el formato de objeto de TypeORM 0.3+
    const sala = await this.salaRepository.findOne({
      where: { idSala: id },
      relations: {
        funciones: true, // <-- Sintaxis de objeto corregida
      },
    });

    if (!sala) {
      throw new NotFoundException(`La sala con ID ${id} no existe`);
    }

    return sala;
  }

  async update(id: number, updateSalaDto: UpdateSalaDto): Promise<Sala> {
    const sala = await this.findOne(id); // Valida si existe
    const salaActualizada = Object.assign(sala, updateSalaDto);
    return await this.salaRepository.save(salaActualizada);
  }

  async remove(id: number): Promise<void> {
    const sala = await this.findOne(id); // Valida si existe
    // Realiza el borrado lógico gracias a @DeleteDateColumn()
    await this.salaRepository.softRemove(sala);
  }
}