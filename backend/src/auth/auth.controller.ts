import {
    Body,
    Controller,
    Get,
    HttpCode,
    HttpStatus,
    Post,
    Req,
    UseGuards,
} from '@nestjs/common';

import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';

import { CadastroDto } from './dto/cadastro.dto.js';
import { AuthService } from './auth.service.js';
import { LoginDto } from './dto/login.dto.js';
import { JwtAuthGuard } from './guards/jwt-auth.guard.js';
import { Roles } from './decorators/roles.decorator.js';
import { RolesGuard } from './guards/roles.guard.js';
import { Throttle } from '@nestjs/throttler';

type UsuarioAutenticado = {
    sub: string;
    tipo: 'aluno' | 'docente';
};

@ApiTags('Autenticação')
@Controller('auth')
export class AuthController {
    constructor(
        private readonly authService: AuthService,
    ) { }

    @ApiOperation({ summary: 'Realizar login' })
    @ApiResponse({ status: 200, description: 'Login realizado com sucesso' })
    @ApiResponse({ status: 400, description: 'Dados inválidos' })
    @ApiResponse({ status: 401, description: 'Credenciais inválidas' })
    @Post('login')
    @Throttle({
        default: {
            limit: 5,
            ttl: 60_000,
        },
    })
    @HttpCode(HttpStatus.OK)
    login(@Body() dados: LoginDto) {
        return this.authService.login(
            dados.email,
            dados.senha,
        );
    }


    @ApiOperation({ summary: 'Cadastrar novo usuário' })
    @ApiResponse({ status: 201, description: 'Usuário cadastrado com sucesso' })
    @ApiResponse({ status: 400, description: 'Dados inválidos' })
    @ApiResponse({ status: 409, description: 'Usuário já existe' })
    @Post('cadastro')
    cadastrar(@Body() dados: CadastroDto) {
        return this.authService.cadastrar(dados);
    }

    @ApiBearerAuth()
    @ApiOperation({ summary: 'Consultar usuário autenticado' })
    @ApiResponse({ status: 200, description: 'Dados do usuário autenticado' })
    @ApiResponse({ status: 401, description: 'Usuário não autenticado' })
    @Get('me')
    @UseGuards(JwtAuthGuard)
    obterUsuario(
        @Req() requisicao: { user: UsuarioAutenticado },
    ) {
        return requisicao.user;
    }

    @ApiBearerAuth()
    @ApiOperation({ summary: 'Acessar área exclusiva dos docentes' })
    @ApiResponse({ status: 200, description: 'Acesso autorizado' })
    @ApiResponse({ status: 401, description: 'Usuário não autenticado' })
    @ApiResponse({ status: 403, description: 'Acesso negado ao perfil do usuário' })
    @Get('area-docente')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles('docente')
    areaDocente() {
        return {
            mensagem: 'Acesso autorizado para docente',
        };
    }
}