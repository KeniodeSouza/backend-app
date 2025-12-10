import { Controller, Get, Post, Param, Body, Query } from "@nestjs/common";
import { ApiBearerAuth, ApiHeader } from "@nestjs/swagger";
import { ServicoRequest, ServicoValorRequest, FiltroServicoRequest, InativarServicoValorRequest, AtualizarServicoRequest } from "src/controller/requests/gestao.servico.request";
import { EncerrarServicoRequest } from './requests/gestao.servico.request';
import { LogService, Resposta } from "@bbts/teya-webservice-node-lib";
import { SolicitacaoServicoService } from "src/business/solicitacao-servico.service";

@Controller('gestaoServico')
export class SolicitacaoServicoController {

    constructor(private solicitacaoServicoService: SolicitacaoServicoService, private logService: LogService) { }

    @ApiBearerAuth()
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/')
    public async listarServicos(): Promise<Resposta> {
        const resposta: Resposta = await this.solicitacaoServicoService.listarServicos();
        return resposta;
    }

    @ApiBearerAuth()
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Post('/listarFiltro')
    public async listarServicosPorFiltro(
                    @Query('page') page: number = 1,
                    @Query('perPage') perPage: number = 10,
                    @Body() filtro: FiltroServicoRequest): Promise<Resposta> {

        const resposta: Resposta = await this.solicitacaoServicoService.listarServicosPorFiltro(page,perPage,filtro);
        return resposta;
    }

    @ApiBearerAuth()
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/buscarServicoPorId/:id')
    public async buscarServicoPorId(
                    @Param('id') id: number): Promise<Resposta> {

        const resposta: Resposta = await this.solicitacaoServicoService.buscarServicoPorId(id);
        return resposta;
    }

    @ApiBearerAuth()
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Post('/cadastrarServico')
    public async cadastrarServico(
                    @Body() servico: ServicoRequest): Promise<Resposta> {

        const resposta: Resposta = await this.solicitacaoServicoService.cadastrarServico(servico);
        return resposta;
    }

    @ApiBearerAuth()
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Post('/atualizarServico')
    public async atualizarServico(
                    @Body() dados: AtualizarServicoRequest): Promise<Resposta> {

        const resposta: Resposta = await this.solicitacaoServicoService.atualizarServico(dados)
        return resposta;
    }

    @ApiBearerAuth()
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Post('/encerrarServico')
    public async encerrarServico(
                    @Body() dados: EncerrarServicoRequest): Promise<Resposta> {

        const resposta: Resposta = await this.solicitacaoServicoService.encerrarServico(dados);
        return resposta;
    }

    /**
     * Procedimentos de: Serviços Valores
     */
    @ApiBearerAuth()
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/listarServicosValoresPorServico')
    public async listarServicosValoresPorServico(
                    @Query('page') page: number = 1,
                    @Query('perPage') perPage: number = 10,
                    @Query('idServico') idServico: number): Promise<Resposta> {

        const resposta: Resposta = await this.solicitacaoServicoService.listarServicosValoresPorServico(page,perPage,idServico);
        return resposta;
    }

    @ApiBearerAuth()
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/buscarServicoValorPorId/:id/:idServico')
    public async buscarServicosValorPorid(
                    @Param('id') id: number,
                    @Param('idServico') idServico: number): Promise<Resposta> {

        const resposta: Resposta = await this.solicitacaoServicoService.buscarServicoValorPorId(id, idServico);
        return resposta;
    }
    @ApiBearerAuth()
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Post('/cadastrarServicoValor')
    public async cadastrarServicoValor(
                    @Body() dados: ServicoValorRequest): Promise<Resposta> {

        const resposta: Resposta = await this.solicitacaoServicoService.cadastrarServicoValor(dados);
        return resposta;
    }

    @ApiBearerAuth()
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Post('/inativarServicoValor')
    public async inativarServicoValor(
                    @Body() dados: InativarServicoValorRequest): Promise<Resposta> {

        const resposta: Resposta = await this.solicitacaoServicoService.inativarServicoValor(dados);
        return resposta;
    }
}
