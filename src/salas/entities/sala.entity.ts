import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, OneToMany } from 'typeorm';
import { Funcion } from '../../funciones/entities/funcion.entity';

@Entity('salas')
export class Sala {
  @PrimaryGeneratedColumn()
  idSala: number;

  @Column({ type: 'varchar', length: 100 })
  nombre: string;

  @Column({ type: 'int' })
  capacidad: number;

  @Column({ type: 'varchar', length: 50 })
  tipo: string; // 2D, 3D, IMAX

  @CreateDateColumn()
  creadoEn: Date;

  @UpdateDateColumn()
  actualizadoEn: Date;

  @DeleteDateColumn()
  eliminadoEn: Date;

  // Relación 1 a N con Función
  @OneToMany(() => Funcion, (funcion) => funcion.sala)
  funciones: Funcion[];
}