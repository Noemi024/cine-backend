import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Usuario } from './entities/usuario.entity';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Usuario)
    private usuarioRepository: Repository<Usuario>,
    private jwtService: JwtService,
  ) {}

  async register(registerDto: RegisterDto) {
    const existe = await this.usuarioRepository.findOne({ where: { email: registerDto.email } });
    if (existe) {
      throw new BadRequestException('El correo ya está registrado');
    }

    const hashedPassword = await bcrypt.hash(registerDto.password, 10);
    const nuevoUsuario = this.usuarioRepository.create({
      ...registerDto,
      password: hashedPassword,
    });

    await this.usuarioRepository.save(nuevoUsuario);
    return { message: 'Usuario registrado exitosamente', email: nuevoUsuario.email };
  }

  async login(loginDto: LoginDto) {
    const usuario = await this.usuarioRepository.findOne({ where: { email: loginDto.email } });
    if (!usuario) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const isMatch = await bcrypt.compare(loginDto.password, usuario.password);
    if (!isMatch) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const payload = { sub: usuario.idUsuario, email: usuario.email };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}