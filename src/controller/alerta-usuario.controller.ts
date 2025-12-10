import { Body, Controller, Get, Param, ParseIntPipe, Post, Put, Query, Req } from "@nestjs/common";
import { ApiBearerAuth, ApiHeader } from "@nestjs/swagger";
import { FastifyRequest } from 'fastify';
import { AutenticacaoSession, ControllerUtil, Resposta, RespostaPaginada } from "@bbts/teya-webservice-node-lib";
import { AlertaUsuarioService } from "../business/alerta-usuario.service";
import { AlertaUsuario } from "../model/alerta-usuario";
import { AlertaUsuarioRequest } from "./requests/alerta-usuario.request";
import { AlertaUsuarioLidoRequest } from "./requests/alerta-usuario-lido.request";

@Controller('alerta-usuario')
export class AlertaUsuarioController {

    constructor(private alertaUsuarioService: AlertaUsuarioService, 
                private controllerUtil: ControllerUtil) { }

    @ApiBearerAuth()
    @ApiHeader({name: 'x-cliente-uuid', required: true})
    @Get('/ultimos')
    public async buscarLimitadoPorUsuario(@Req() fastify: FastifyRequest): Promise<Resposta> {
        const usuario: AutenticacaoSession = await this.controllerUtil.getUsuarioLogado(fastify);
        const dados: any[]  = await this.alertaUsuarioService.retornarPorUsuarioLimitado(usuario);

        const resposta: Resposta = new Resposta('Retorno de alerta usuario logado', dados);
        return resposta;
    }

    @ApiBearerAuth()
    @ApiHeader({name: 'x-cliente-uuid', required: true})
    @Get()
    public async filtrar(@Req() fastify: FastifyRequest, @Query() dto: AlertaUsuarioRequest): Promise<Resposta> {
        const usuario: AutenticacaoSession = await this.controllerUtil.getUsuarioLogado(fastify);
        const dados: RespostaPaginada<AlertaUsuario>  = await this.alertaUsuarioService.filtrar(dto, usuario);

        const resposta: Resposta = new Resposta('Retorno de filtro de alertas usuario logado', dados.dados, dados.paginacao);
        return resposta;
    }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Put('/visualizar')
    public async marcarLidos(@Body() alertaUsuarioLidoRequest: AlertaUsuarioLidoRequest, @Req() request: FastifyRequest): Promise<Resposta> {
        await this.alertaUsuarioService.marcarLidos(alertaUsuarioLidoRequest);
        
        const resposta: Resposta = new Resposta('Alertas marcados como lidos.');
        return resposta;
    }
}
