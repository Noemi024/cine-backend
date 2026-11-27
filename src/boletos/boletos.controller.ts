import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { BoletosService } from './boletos.service';
import { CreateBoletoDto } from './dto/create-boleto.dto';
import { UpdateBoletoDto } from './dto/update-boleto.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('Boletos')
@Controller('boletos')
export class BoletosController {
  constructor(private readonly boletosService: BoletosService) {}

  @Post()
  @ApiOperation({ summary: 'Vender / Registrar un nuevo boleto' })
  @ApiResponse({ status: 201, description: 'Boleto creado y vendido exitosamente.' })
  @ApiResponse({ status: 400, description: 'Asiento ocupado, fuera de rango o datos inválidos.' })
  create(@Body() createBoletoDto: CreateBoletoDto) {
    return this.boletosService.create(createBoletoDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos los boletos vendidos' })
  findAll() {
    return this.boletosService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un boleto específico por su ID' })
  @ApiResponse({ status: 404, description: 'Boleto no encontrado.' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.boletosService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar los datos de un boleto' })
  update(@Param('id', ParseIntPipe) id: number, @Body() updateBoletoDto: UpdateBoletoDto) {
    return this.boletosService.update(id, updateBoletoDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Cancelar / Eliminar un boleto (borrado lógico)' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.boletosService.remove(id);
  }
}