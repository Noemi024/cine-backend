import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Cliente } from '../../clientes/entities/cliente.entity';
import { Funcion } from '../../funciones/entities/funcion.entity';

@Entity('boletos')
export class Boleto {
  @PrimaryGeneratedColumn()
  idBoleto: number;

  @Column({ type: 'int' })
  numeroAsiento: number; // Alineado al nombre y tipo exacto de la práctica

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  precioPagado: number;

  // Columnas explícitas para las llaves foráneas
  @Column({ type: 'int' })
  idCliente: number;

  @Column({ type: 'int' })
  idFuncion: number;

  @CreateDateColumn()
  creadoEn: Date;

  @UpdateDateColumn()
  actualizadoEn: Date;

  @DeleteDateColumn()
  eliminadoEn: Date;

  // Relaciones
  @ManyToOne(() => Cliente, (cliente) => cliente.boletos, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'idCliente' })
  cliente: Cliente;

  @ManyToOne(() => Funcion, (funcion) => funcion.boletos, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'idFuncion' })
  funcion: Funcion;
}