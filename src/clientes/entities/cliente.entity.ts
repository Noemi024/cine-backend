import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, OneToMany } from 'typeorm';
import { Boleto } from '../../boletos/entities/boleto.entity';

@Entity('clientes')
export class Cliente {
  @PrimaryGeneratedColumn()
  idCliente: number;

  @Column({ type: 'varchar', length: 100 })
  nombres: string; // Alineado a la práctica

  @Column({ type: 'varchar', length: 100 })
  paterno: string; // Alineado a la práctica

  @Column({ type: 'varchar', length: 100, nullable: true })
  materno: string; // Alineado a la práctica

  @Column({ type: 'varchar', length: 150, unique: true })
  email: string;

  @CreateDateColumn()
  creadoEn: Date;

  @UpdateDateColumn()
  actualizadoEn: Date;

  @DeleteDateColumn()
  eliminadoEn: Date;

  // Relación OneToMany con Boleto (Un cliente puede comprar muchos boletos)
  @OneToMany(() => Boleto, (boleto) => boleto.cliente)
  boletos: Boleto[];
}