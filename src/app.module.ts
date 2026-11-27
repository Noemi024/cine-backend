import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';

// Importación de todos los módulos del sistema de cine
import { SalasModule } from './salas/salas.module';
import { GeneroModule } from './genero/genero.module';
import { PeliculasModule } from './peliculas/peliculas.module';
import { FuncionesModule } from './funciones/funciones.module';
import { ClientesModule } from './clientes/clientes.module';
import { BoletosModule } from './boletos/boletos.module';
import { AuthModule } from './auth/auth.module'; // <-- NUEVO: Importar el módulo de autenticación

// Importación de las Entidades para que TypeORM las reconozca globalmente
import { Sala } from './salas/entities/sala.entity';
import { Genero } from './genero/entities/genero.entity';
import { Pelicula } from './peliculas/entities/pelicula.entity';
import { Funcion } from './funciones/entities/funcion.entity';
import { Cliente } from './clientes/entities/cliente.entity';
import { Boleto } from './boletos/entities/boleto.entity';
import { Usuario } from './auth/entities/usuario.entity'; // <-- NUEVO: Importar la entidad Usuario

@Module({
  imports: [
    // Configuración de la conexión a la base de datos MySQL con TypeORM
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '',
      database: 'cine_db',
      entities: [Sala, Genero, Pelicula, Funcion, Cliente, Boleto, Usuario], // <-- NUEVO: Agregar Usuario aquí
      synchronize: true,
      logging: true,
    }),

    // Registro de los módulos de la aplicación (incluyendo Auth)
    SalasModule,
    GeneroModule,
    PeliculasModule,
    FuncionesModule,
    ClientesModule,
    BoletosModule,
    AuthModule, // <-- NUEVO: Registrar el módulo aquí
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}