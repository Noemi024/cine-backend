import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { PeliculasService } from './peliculas.service';
import { CreatePeliculadto } from './dto/create-pelicula.dto';
import { UpdatePeliculadto } from './dto/update-pelicula.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('Películas')
@Controller('peliculas')
export class PeliculasController {
  constructor(private readonly peliculasService: PeliculasService) {}

  @Post()
  @ApiOperation({ summary: 'Crear una nueva película' })
  @ApiResponse({ status: 201, description: 'Película creada exitosamente.' })
  @ApiResponse({ status: 400, description: 'Géneros no encontrados o datos inválidos.' })
  create(@Body() createPeliculaDto: CreatePeliculadto) {
    return this.peliculasService.create(createPeliculaDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todas las películas' })
  findAll() {
    return this.peliculasService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener una película por su ID (incluye géneros y funciones)' })
  @ApiResponse({ status: 404, description: 'Película no encontrada.' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.peliculasService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar una película' })
  update(@Param('id', ParseIntPipe) id: number, @Body() updatePeliculaDto: UpdatePeliculadto) {
    return this.peliculasService.update(id, updatePeliculaDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar una película (borrado lógico)' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.peliculasService.remove(id);
  }
}