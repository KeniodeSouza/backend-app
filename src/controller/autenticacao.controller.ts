import { Body, Controller, Get, Param, Post, Put, Query, Req, Res } from '@nestjs/common';
import { FastifyRequest, FastifyReply } from 'fastify';
import * as secureSession from '@fastify/secure-session'; //nao remover
import { AutenticacaoService } from 'src/business/autenticacao.service';
import { LoginRequest } from './requests/login.request';
import { ApiBearerAuth, ApiHeader } from '@nestjs/swagger';
import { AtualizarUsuarioRequest } from './requests/atualizar.usuario.request';
import { Usuario } from 'src/model/usuario';
import { AutenticacaoSession, ControllerUtil, LogService, Resposta } from '@bbts/teya-webservice-node-lib';
import { AlertaUsuarioService } from 'src/business/alerta-usuario.service';

@Controller('autenticacao')
export class AutenticacaoController {

    constructor(private autenticacaoService: AutenticacaoService, private alertaUsuarioService: AlertaUsuarioService,
                private controllerUtil: ControllerUtil, private logService: LogService) { }

    @ApiBearerAuth()
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/usuarios')
    public async retornaTodosUsuariosPorPagina(
        @Query('page') page: number = 1,
        @Query('limit') limit: number = 10,
        @Query('nome') nome: string = '',
        @Query('matricula') matricula: string = '',
    ): Promise<Resposta> {
        const dados: any = await this.autenticacaoService.retornarTodosUsuariosPorPagina(page, limit, nome, matricula)
        const resposta: Resposta = new Resposta("Retorno de usuarios", dados)
        return resposta;
    }

    @ApiBearerAuth()
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/usuario')
    public async retornarTodosUsuarios(): Promise<Resposta> {
        const dados: any[] = await this.autenticacaoService.retornarTodosUsuarios();

        const resposta: Resposta = new Resposta('Retorno de usuarios.', dados);
        return resposta;
    }

    @ApiBearerAuth()
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Put("/usuario/matricula")
    public async atualizarPorMatricula(
        @Body() atualizarUsuarioDTO: AtualizarUsuarioRequest
    ): Promise<any> {
        const dados: Usuario = await this.autenticacaoService.atualizaPorMatricula(atualizarUsuarioDTO);
        const resposta: Resposta = new Resposta('Usuário atualizado!', [dados]);
        return resposta;

    }

    @ApiBearerAuth()
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/usuario/matricula/:matricula')
    public async retornarUsuarioPorMatricula(@Param('matricula') matricula: string): Promise<Resposta> {
        const dados: any = await this.autenticacaoService.retornarUsuarioPorMatricula(matricula);

        const resposta: Resposta = new Resposta('Retorno de usuarios.', [dados]);
        return resposta;
    }

    @ApiBearerAuth()
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/usuario/logado')
    public async usuarioLogado(@Req() request: FastifyRequest) {
        const usuarioSession: AutenticacaoSession = await this.controllerUtil.getUsuarioLogado(request);
        if (usuarioSession) {
            const permissoes: String[] = await this.autenticacaoService.retornarPermissoes(usuarioSession.idPerfil);
            usuarioSession.permissoes = permissoes;
        }

        const resposta: Resposta = new Resposta('Retorno do usuario logado com sucesso.', [usuarioSession]);
        return resposta;
    }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Post('/logar')
    public async logar(@Body() loginRequest: LoginRequest, @Req() request: FastifyRequest): Promise<Resposta> {
        loginRequest.usuario = loginRequest.usuario.trim();
        const usuarioSession: AutenticacaoSession = await this.autenticacaoService.validarESalvarLocalmente(loginRequest);

        this.controllerUtil.setUsuarioLogado(request, usuarioSession);
        request.session.touch();

        this.alertaUsuarioService.criarAlertaBoasVindas(usuarioSession);
        
        const resposta: Resposta = new Resposta('Usuario criado e logado.', [usuarioSession]);
        return resposta;
    }

    @ApiBearerAuth()
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/sair')
    public async deslogar(@Req() request: FastifyRequest, @Res({ passthrough: true }) response: FastifyReply) {
        const token = this.controllerUtil.getHeaderToken(request);

        this.controllerUtil.invalidarUsuarioLogado(request);
        this.autenticacaoService.invalidar(token);
    
        response.cookie("BBSSOToken", "", { expires: new Date(0), domain: 'bb.com.br', path: '/' });
        response.clearCookie('BBSSOToken', { domain: 'bb.com.br', path: '/' });

        const resposta: Resposta = new Resposta('Sessao invalida com sucesso.');
        return resposta;
    }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/sso/usuario')
    public async tokenUsuarioSSO(@Query('code') code: string) {
        const dados = await this.autenticacaoService.retornarUsuarioETokenSSO(code);

        const resposta: Resposta = new Resposta('Retorno do usuario sso com sucesso.', dados);
        return resposta;
    }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/jwt/usuario')
    public async tokenUsuarioJWT(@Query('code') code: string) {
        const dados = await this.autenticacaoService.retornarUsuarioTokenJwt(code);

        const resposta: Resposta = new Resposta('Retorno do usuario jwt com sucesso.', dados);
        return resposta;
    }

}