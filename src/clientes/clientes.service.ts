import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cliente } from './entities/cliente.entity';
import { CreateClienteDto } from './dto/create-cliente.dto';
import { UpdateClienteDto } from './dto/update-cliente.dto';

@Injectable()
export class ClientesService {
  constructor(
    @InjectRepository(Cliente)
    private readonly clienteRepository: Repository<Cliente>,
  ) {}

  async create(createClienteDto: CreateClienteDto): Promise<Cliente> {
    // Validar que el correo no esté duplicado
    const correoExistente = await this.clienteRepository.findOne({
      where: { email: createClienteDto.email },
    });

    if (correoExistente) {
      throw new BadRequestException(`El correo electrónico ${createClienteDto.email} ya se encuentra registrado.`);
    }

    const nuevoCliente = this.clienteRepository.create(createClienteDto);
    return await this.clienteRepository.save(nuevoCliente);
  }

  async findAll(): Promise<Cliente[]> {
    return await this.clienteRepository.find();
  }

  async findOne(id: number): Promise<Cliente> {
    const cliente = await this.clienteRepository.findOne({
      where: { idCliente: id },
      relations: {
        boletos: true, // <-- Sintaxis de objeto corregida para TypeORM 0.3+
      },
    });

    if (!cliente) {
      throw new NotFoundException(`El cliente con ID ${id} no existe`);
    }

    return cliente;
  }

  async update(id: number, updateClienteDto: UpdateClienteDto): Promise<Cliente> {
    const cliente = await this.findOne(id);
    const clienteActualizado = Object.assign(cliente, updateClienteDto);
    return await this.clienteRepository.save(clienteActualizado);
  }

  async remove(id: number): Promise<void> {
    const cliente = await this.findOne(id);
    // Realiza el borrado lógico gracias a @DeleteDateColumn()
    await this.clienteRepository.softRemove(cliente);
  }
}