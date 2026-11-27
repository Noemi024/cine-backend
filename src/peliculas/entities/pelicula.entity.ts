import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, ManyToMany, JoinTable, OneToMany } from 'typeorm';
import { Genero } from '../../genero/entities/genero.entity';
import { Funcion } from '../../funciones/entities/funcion.entity';

@Entity('peliculas')
export class Pelicula {
  @PrimaryGeneratedColumn()
  idPelicula: number;

  @Column({ type: 'varchar', length: 150 })
  titulo: string;

  @Column({ type: 'text', nullable: true })
  sinopsis: string;

  @Column({ type: 'int' })
  duracionMin: number; // Ajustado al nombre exacto de la práctica

  @Column({ type: 'varchar', length: 50 })
  clasificacion: string; // ATP, +13, +18

  @CreateDateColumn()
  creadoEn: Date;

  @UpdateDateColumn()
  actualizadoEn: Date;

  @DeleteDateColumn()
  eliminadoEn: Date;

  // Relación ManyToMany con Género (tabla intermedia automática)
  @ManyToMany(() => Genero, (genero) => genero.peliculas, { cascade: true })
  @JoinTable({
    name: 'pelicula_genero', // Ajustado al nombre exacto de la práctica
    joinColumn: { name: 'idPelicula', referencedColumnName: 'idPelicula' },
    inverseJoinColumn: { name: 'idGenero', referencedColumnName: 'idGenero' },
  })
  generos: Genero[];

  // Relación OneToMany con Función
  @OneToMany(() => Funcion, (funcion) => funcion.pelicula)
  funciones: Funcion[];
}