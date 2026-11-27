import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Boleto } from './entities/boleto.entity';
import { Funcion } from '../funciones/entities/funcion.entity';
import { Cliente } from '../clientes/entities/cliente.entity';
import { CreateBoletoDto } from './dto/create-boleto.dto';
import { UpdateBoletoDto } from './dto/update-boleto.dto';

@Injectable()
export class BoletosService {
  constructor(
    @InjectRepository(Boleto)
    private readonly boletoRepository: Repository<Boleto>,
    @InjectRepository(Funcion)
    private readonly funcionRepository: Repository<Funcion>,
    @InjectRepository(Cliente)
    private readonly clienteRepository: Repository<Cliente>,
  ) {}

  async create(createBoletoDto: CreateBoletoDto): Promise<Boleto> {
    const { idFuncion, idCliente, numeroAsiento, precioPagado } = createBoletoDto;

    // 1. Verificar que la función exista (y traer la sala para ver su capacidad)
    const funcion = await this.funcionRepository.findOne({
      where: { idFuncion },
      relations: {
        sala: true,
      },
    });

    if (!funcion) {
      throw new NotFoundException(`La función con ID ${idFuncion} no existe`);
    }

    // 2. Verificar que el cliente exista
    const cliente = await this.clienteRepository.findOne({
      where: { idCliente },
    });

    if (!cliente) {
      throw new NotFoundException(`El cliente con ID ${idCliente} no existe`);
    }

    // 3. Regla de negocio: Validar que el asiento no rebase la capacidad de la sala
    if (numeroAsiento > funcion.sala.capacidad) {
      throw new BadRequestException(
        `El asiento ${numeroAsiento} no es válido. La capacidad máxima de la sala "${funcion.sala.nombre}" es de ${funcion.sala.capacidad} asientos.`,
      );
    }

    // 4. Regla de negocio: Validar que el asiento no esté ya ocupado en esta función
    const asientoOcupado = await this.boletoRepository.findOne({
      where: { 
        idFuncion, 
        numeroAsiento,
      },
    });

    if (asientoOcupado) {
      throw new BadRequestException(`El asiento ${numeroAsiento} ya se encuentra ocupado para esta función.`);
    }

    // 5. Crear el boleto (si no mandan precioPagado, toma el precio de la función por defecto)
    const nuevoBoleto = this.boletoRepository.create({
      idFuncion,
      idCliente,
      numeroAsiento,
      precioPagado: precioPagado ?? funcion.precio,
    });

    return await this.boletoRepository.save(nuevoBoleto);
  }

  async findAll(): Promise<Boleto[]> {
    return await this.boletoRepository.find({
      relations: {
        cliente: true,
        funcion: {
          pelicula: true,
          sala: true,
        },
      },
    });
  }

  async findOne(id: number): Promise<Boleto> {
    const boleto = await this.boletoRepository.findOne({
      where: { idBoleto: id },
      relations: {
        cliente: true,
        funcion: {
          pelicula: true,
          sala: true,
        },
      },
    });

    if (!boleto) {
      throw new NotFoundException(`El boleto con ID ${id} no existe`);
    }

    return boleto;
  }

  async update(id: number, updateBoletoDto: UpdateBoletoDto): Promise<Boleto> {
    const boleto = await this.findOne(id);
    const boletoActualizado = Object.assign(boleto, updateBoletoDto);
    return await this.boletoRepository.save(boletoActualizado);
  }

  async remove(id: number): Promise<void> {
    const boleto = await this.findOne(id);
    await this.boletoRepository.softRemove(boleto);
  }
}