import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, UseGuards } from '@nestjs/common';
import { SalasService } from './salas.service';
import { CreateSalaDto } from './dto/create-sala.dto';
import { UpdateSalaDto } from './dto/update-sala.dto';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard'; // <-- Importar el Guard

@ApiTags('Salas')
@Controller('salas')
export class SalasController {
  constructor(private readonly salasService: SalasService) {}

  @Post()
  @UseGuards(JwtAuthGuard)     // <-- Protegido con JWT
  @ApiBearerAuth()             // <-- Activa el candado en Swagger
  @ApiOperation({ summary: 'Crear una nueva sala' })
  @ApiResponse({ status: 201, description: 'Sala creada exitosamente.' })
  @ApiResponse({ status: 400, description: 'Datos inválidos.' })
  @ApiResponse({ status: 401, description: 'No autorizado.' })
  create(@Body() createSalaDto: CreateSalaDto) {
    return this.salasService.create(createSalaDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todas las salas' })
  findAll() {
    return this.salasService.findAll(); // <-- Queda PÚBLICO (sin guard)
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener una sala por su ID (incluye sus funciones asociadas)' })
  @ApiResponse({ status: 404, description: 'Sala no encontrada.' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.salasService.findOne(id); // <-- Queda PÚBLICO (sin guard)
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)     // <-- Protegido con JWT
  @ApiBearerAuth()             // <-- Activa el candado en Swagger
  @ApiOperation({ summary: 'Actualizar una sala' })
  @ApiResponse({ status: 401, description: 'No autorizado.' })
  update(@Param('id', ParseIntPipe) id: number, @Body() updateSalaDto: UpdateSalaDto) {
    return this.salasService.update(id, updateSalaDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)     // <-- Protegido con JWT
  @ApiBearerAuth()             // <-- Activa el candado en Swagger
  @ApiOperation({ summary: 'Eliminar una sala (borrado lógico)' })
  @ApiResponse({ status: 401, description: 'No autorizado.' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.salasService.remove(id);
  }
}