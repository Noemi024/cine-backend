import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { Pelicula } from '../../peliculas/entities/pelicula.entity';
import { Sala } from '../../salas/entities/sala.entity';
import { Boleto } from '../../boletos/entities/boleto.entity';

@Entity('funciones')
export class Funcion {
  @PrimaryGeneratedColumn()
  idFuncion: number;

  @Column({ type: 'datetime' })
  fechaHora: Date; // Alineado al nombre exacto de la práctica

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  precio: number;

  // Columnas explícitas para las llaves foráneas (esenciales para los DTOs)
  @Column({ type: 'int' })
  idSala: number;

  @Column({ type: 'int' })
  idPelicula: number;

  @CreateDateColumn()
  creadoEn: Date;

  @UpdateDateColumn()
  actualizadoEn: Date;

  @DeleteDateColumn()
  eliminadoEn: Date;

  // Relaciones
  @ManyToOne(() => Pelicula, (pelicula) => pelicula.funciones, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'idPelicula' })
  pelicula: Pelicula;

  @ManyToOne(() => Sala, (sala) => sala.funciones, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'idSala' })
  sala: Sala;

  // Relación OneToMany con Boleto
  @OneToMany(() => Boleto, (boleto) => boleto.funcion)
  boletos: Boleto[];
}