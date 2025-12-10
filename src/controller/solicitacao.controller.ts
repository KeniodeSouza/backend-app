import { LogService, Resposta } from "@bbts/teya-webservice-node-lib";
import { Controller, Get, Patch, Injectable, Post, Query, Param, Req, Body, HttpException, HttpStatus, Put } from "@nestjs/common";
import { ApiBearerAuth, ApiHeader } from "@nestjs/swagger";
import { SolicitacaoService } from "src/business/solicitacao.service";
import { CadastrarSolicitacaoRequest, FiltroSolicitacaoRequest } from "./requests/solicitacao.request";
import { AtualizarDependenciaPagadoraRequest } from "./requests/atualizar-dependnecia-pagadora.request";

@Controller('solicitacao')
export class SolicitacaoController {

    constructor(private solicitacaoService: SolicitacaoService, private logService: LogService) { }

    @ApiBearerAuth()
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/')
    public async listar(): Promise<Resposta> {
            const resposta: Resposta = await this.solicitacaoService.listar();
            return resposta;
    }

    @ApiBearerAuth()
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/listar')
    public async listarTodos(
                    @Query('page') page: number,
                    @Query('perPage') perPage: number
                ): Promise<Resposta> {
            const resposta: Resposta = await this.solicitacaoService.listarTodos(page,perPage);
            return resposta;
    }

    @ApiBearerAuth()
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Post('/listarFiltro')
    public async listarPorFiltro(
                @Query('page') page: number,
                @Query('perPage') perPage: number,
                @Body() filtro: FiltroSolicitacaoRequest): Promise<Resposta> {
        const resposta: Resposta = await this.solicitacaoService.listarPorFiltro(page,perPage,filtro);
        return resposta;
    }

    @ApiBearerAuth()
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Post('/')
    public async cadastrarSolicitacao(@Body() dados: CadastrarSolicitacaoRequest): Promise<Resposta> {
        const resposta: Resposta = await this.solicitacaoService.cadastrarSolicitacao(dados);
        return resposta;
    }


    @ApiBearerAuth()
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/tipoAtendimento')
    public async tipoAtendimento(): Promise<Resposta> {
            const resposta: Resposta = await this.solicitacaoService.tipoAtendimento();
            return resposta;
    }

    @ApiBearerAuth()
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/pendencia/:idSolicitacao')
    public async pendenciaByIdSolicitacao(@Param('idSolicitacao') idSolicitacao: number): Promise<Resposta> {
            const resposta: Resposta = await this.solicitacaoService.pendenciaByIdSolicitacao(idSolicitacao);
            return resposta;
    }

    @ApiBearerAuth()
    @ApiHeader({name: 'x-cliente-uuid', required: true})
    @Get('/pagadora/:idSolicitacao')
    public async buscaDadosDepenenciaPagadora(@Param('idSolicitacao') idSolicitacao: number){
        const dados = await this.solicitacaoService.buscaDadosDepenenciaPagadora(idSolicitacao);

        return new Resposta('Dependência pagadora retornada com sucesso!', dados);
    }

    @ApiBearerAuth()
    @ApiHeader({name: 'x-cliente-uuid', required: true})
    @Put('/pagadora')
    public async alterarDependencia(@Body() request: AtualizarDependenciaPagadoraRequest){
        await this.solicitacaoService.atualizarDependenciaPagadora(request);

        return new Resposta('Dependência pagadora atualizada com sucesso!', []);
    }

}
