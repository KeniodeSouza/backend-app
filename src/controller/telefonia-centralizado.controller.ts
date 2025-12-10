import { TelefoniaCentralizadoService } from './../business/telefonia-centralizado.service';
import { Body, Controller, Delete, Get, Param, Post, Put, Query, Req } from '@nestjs/common';
import { ApiBearerAuth, ApiHeader, ApiQuery } from '@nestjs/swagger';
import { DesvincularNumeroImpessoalRequest } from './requests/desvincular.numero.impessoal.request';
import { VincularNumeroImpessoalRequest } from './requests/vincular.numero.impessoal.request';
import { PabxLegadoService } from 'src/business/pabxLegado.service';
import { listarPabxLegadosRequest } from './requests/pabx-legados/listar.pabx.legados.request';
import { CadastrareAtualizarPabxLegadosRequest } from './requests/pabx-legados/cadastrar.pabx.legados.request';
import { CadastroRamalRequest } from './requests/ramal/cadastro.ramal.request';
import { RamalService } from 'src/business/ramal.service';
import { PesquisaRamalRequest } from './requests/ramal/pesquisa.ramal.request';
import { DacService } from 'src/business/dac.service';
import { LogService, Resposta } from '@bbts/teya-webservice-node-lib';

@Controller('telefonia-centralizado')
export class TelefoniaCentralizadoController {

    constructor(
        private telefoniaCentralizadoService: TelefoniaCentralizadoService,
        private pabxLegadoService: PabxLegadoService,
        private ramalService: RamalService,
        private dacService: DacService, private logService: LogService
    ) { }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/dominios')
    public async retornarDominios(
    ): Promise<Resposta> {
        const dados: any[] = await this.telefoniaCentralizadoService.retornaDominios();

        const resposta: Resposta = new Resposta('Retorno de telefonia centralizado.', dados);
        return resposta;
    }

    @Get('/numero-impessoal/usuarios')
    public async retornarNumeroImpessoalUsuarios(
        @Query('page') page: number = 1,
        @Query('limit') limit: number = 10,
    ): Promise<Resposta> {
        const dados: any[] = await this.telefoniaCentralizadoService.retornarNumeroImpessoalUsuarios(page, limit);

        const resposta: Resposta = new Resposta('Retorno de telefonia centralizado.', dados[0], dados[1]);
        return resposta;
    }

    @Get('/numero-impessoal/usuario/dominio')
    @ApiQuery({ name: 'matriculaApelido', required: false })
    public async rettornarNumeroImpessoalUsuarioPorDominio(
        @Query('dominio') dominio: string | null,
        @Query('matriculaApelido') matriculaApelido?: string,
        @Query('page') page: number = 1,
        @Query('limit') limit: number = 10,
    ): Promise<Resposta> {
        const dados: any[] = await this.telefoniaCentralizadoService.rettornarNumeroImpessoalUsuarioPorDominio(dominio, matriculaApelido, page, limit);

        const resposta: Resposta = new Resposta('Retorno de telefonia centralizado.', dados[0], dados[1]);
        return resposta;
    }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Put('/numero-impessoal/desvincular')
    public async desvincularNumeroImpessoal(@Body() numeroImpessoalRequest: DesvincularNumeroImpessoalRequest): Promise<Resposta> {
        const dados: any[] = await this.telefoniaCentralizadoService.desvincularNumeroImpessoal(numeroImpessoalRequest);

        const resposta: Resposta = new Resposta('Dados editados com sucesso', dados);
        return resposta;
    }

    @Post('/numero-impessoal/vincular')
    public async vincularNumeroImpessoal(
        @Body() vincularNumeroImpessoalRequest: VincularNumeroImpessoalRequest
    ): Promise<Resposta> {
        const dados: any[] = await this.telefoniaCentralizadoService.vincularNumeroImpessoal(vincularNumeroImpessoalRequest);

        const resposta: Resposta = new Resposta('Dados editados com sucesso', dados);
        return resposta;
    }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/tronco/:uf/consultar')
    public async retornarTroncoPorUf(
        @Query('uf') uf: string
    ): Promise<Resposta> {
        const dados: any[] = await this.telefoniaCentralizadoService.retornarTroncoPorUf(uf);

        const resposta: Resposta = new Resposta('Retorno de telefonia centralizado tronco.', dados);
        return resposta;
    }


    @Get('/numerotronco')
    public async retornarTodosNumerosPorDdr(
        @Query('id') id?: number,
        @Query('ddr') ddr?: string,
        @Query('numerotronco') numerotronco?: number,
        @Query('ambiente') ambiente?: string,
        @Query('page') page?: number,
        @Query('limit') limit?: number,
        @Query('envfilter') envfilter: boolean = false,
    ): Promise<Resposta> {
        const dados: any[] = await this.telefoniaCentralizadoService.retornarTodosNumerosFiltro(id, ddr, numerotronco, ambiente, page, limit, envfilter);

        const resposta: Resposta = new Resposta('Retorno de telefonia centralizado tronco.', dados[0], dados[1]);
        return resposta;
    }


    @Post('/numerotronco')
    public async adicionarTodosNumerosPorDdr(
        @Body() body?: any
    ): Promise<Resposta> {
        const dados: any[] = await this.telefoniaCentralizadoService.adicionarNumeroTronco(body.ddr, body.numerotronco, body.ambiente, body?.uf);

        const resposta: Resposta = new Resposta('foi criado novo numero tronco', dados);
        return resposta;
    }


    @Put('/numerotronco')
    public async atualizarTodosNumerosPorDdr(
        @Query('id') id?: number,
        @Body() body: any = {}
    ): Promise<Resposta> {
        const dados: any[] = await this.telefoniaCentralizadoService.atualizarNumeroTronco(id, body.ddr, body.numerotronco, body.ambiente, body.uf);

        const resposta: Resposta = new Resposta('Novo numero tronco atualizado.', dados);
        return resposta;
    }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Delete('/numerotronco')
    public async DeleteTodosNumerosPorDdr(
        @Query('id') id: number,
    ): Promise<Resposta> {
        const dados: any[] = await this.telefoniaCentralizadoService.deletarNumeroTronco(id);

        const resposta: Resposta = new Resposta('Retorno de telefonia centralizado tronco.', dados);
        return resposta;
    }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Post('/pabx-legados/listar')
    public async listarPabxLegados(
        @Body() listarPabxLegadosRequest: listarPabxLegadosRequest
    ): Promise<Resposta> {
        const dados: any[] = await this.pabxLegadoService.listarPabxLegados(listarPabxLegadosRequest);

        const resposta: Resposta = new Resposta('PABX Legados recuperados com sucesso.', dados[0], dados[1]);
        return resposta;
    }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Post('/pabx-legados/cadastrar')
    public async cadastrarPabxLegado(
        @Body() cadastrarPabxLegadosRequest: CadastrareAtualizarPabxLegadosRequest
    ): Promise<Resposta> {
        const dados: any[] = await this.pabxLegadoService.cadastrarPabxLegados(cadastrarPabxLegadosRequest);

        const resposta: Resposta = new Resposta('PABX Legado cadastrado com sucesso.', dados);
        return resposta;
    }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Put('/pabx-legados/atualizar')
    public async atualizarPabxLegado(
        @Body() atualizarPabxLegadosRequest: CadastrareAtualizarPabxLegadosRequest
    ): Promise<Resposta> {

        const dados: any[] = await this.pabxLegadoService.atualizarPabxLegados(atualizarPabxLegadosRequest);

        const resposta: Resposta = new Resposta('PABX Legado atualizado com sucesso.', dados);
        return resposta;
    }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Post('/ramal')
    public async cadastroRamal(
        @Body() cadastroRamalRequest: CadastroRamalRequest
    ): Promise<Resposta> {

        const dados: any[] = await this.ramalService.cadastroRamal(cadastroRamalRequest);

        const resposta: Resposta = new Resposta('Ramal cadastrado com sucesso.', dados);
        return resposta;
    }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Put('/ramal/:uuid')
    public async atualizarRamal(
        @Body() atualizarRamalRequest: CadastroRamalRequest,
        @Param('uuid') id: string
    ): Promise<Resposta> {

        const dados: any[] = await this.ramalService.atualizarRamal(id, atualizarRamalRequest);

        const resposta: Resposta = new Resposta('Ramal editado com sucesso.', dados);
        return resposta;
    }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/ramal')
    public async listarRamais(
        @Query('pagina') pagina: number,
        @Query('tamanho') tamanho: number
    ): Promise<Resposta> {

        const dados: any[] = await this.ramalService.listarRamais(pagina, tamanho);

        const resposta: Resposta = new Resposta('Ramais retornados com sucesso.', dados[0], dados[1]);
        return resposta;
    }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/ramal/:uuid')
    public async buscarPorUuid(
        @Param('uuid') uuid: string
    ): Promise<Resposta> {

        const dados: any[] = await this.ramalService.buscarPorUuid(uuid);

        const resposta: Resposta = new Resposta('Ramal retornado com sucesso.', dados);
        return resposta;
    }


    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Delete('/ramal/:uuid')
    public async excluirPorUuid(
        @Param('uuid') uuid: string
    ): Promise<Resposta> {

        const dados: any[] = await this.ramalService.excluirPorUuid(uuid);

        const resposta: Resposta = new Resposta('Ramal retornado com sucesso.', dados);
        return resposta;
    }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/ramal/pesquisar')
    public async buscarPorFiltro(
        @Query() pesquisa: PesquisaRamalRequest
    ): Promise<Resposta> {
        const dados: any[] = await this.ramalService.buscarPorFiltro(pesquisa);

        const resposta: Resposta = new Resposta('Ramal retornado com sucesso.', dados[0], dados[1]);
        return resposta;
    }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/ramal/permitidos/pesquisar')
    public async buscarRamaisPermitidos(
        @Query('id') id: any,
        @Query('page') page: any = 1,
        @Query('limit') limit: any = 10,
        @Query('extensionUuid') extensionUuid?: string,
        @Query('matricula') matricula?: string,
        @Query('ramal') ramal?: string
    ): Promise<Resposta> {
        const dados: any[] = await this.ramalService.buscarRamaisPermitidos(id, extensionUuid, matricula, ramal, page, limit);

        const resposta: Resposta = new Resposta('Ramal retornado com sucesso.', dados[0], dados[1]);
        return resposta;
    }


    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Put('/ramal/permitidos/alterar')
    public async alterarRamaisPermitidos(
        @Body() body: any
    ): Promise<Resposta> {
        const dados: any[] = await this.ramalService.alterarRamaisPermitidos(body);
        const resposta: Resposta = new Resposta('Ramal retornado com sucesso.', dados);
        return resposta;
    }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/contatos/pabx/paginado')
    public async buscarContatos(
        @Query('page') page: any = 1,
        @Query('limit') limit: any = 10,
        @Query('busca') busca: any,
        @Query('matriculaRamalLogado') matriculaRamalLogado: string,
    ): Promise<Resposta> {
        const dados: any[] = await this.ramalService.buscarContatos(page, limit, busca, matriculaRamalLogado);
        const resposta: Resposta = new Resposta('Ramal retornado com sucesso.', dados[0], dados[1]);
        return resposta;
    }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/usuarios/ramal/permitidos/paginado')
    public async buscarUsurioscomRamaisPermitidos(
        @Query('page') page: any = 1,
        @Query('limit') limit: any = 10,
        @Query('busca') busca: any,
        @Query('matriculaRamalLogado') matriculaRamalLogado: string,
    ): Promise<Resposta> {
        const dados: any[] = await this.ramalService.buscarUsurioscomRamaisPermitidos(page, limit, busca, matriculaRamalLogado);
        const resposta: Resposta = new Resposta('Ramal retornado com sucesso.', dados[0], dados[1]);
        return resposta;
    }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/dac/listar')
    public async buscarFilasDac(
        @Query('page') page: number = 1,
        @Query('limit') limit: number = 10,
        @Query('id') id?: string,
        @Query('nome') nome?: string,
        @Query('apelido') apelido?: string,
        @Query('dominioUUID') dominioUUID?: string
    ): Promise<Resposta> {

        const dados: any[] = await this.dacService.retornaFilas(page, limit, id, nome, apelido, dominioUUID);

        const resposta: Resposta = new Resposta('Fila DAC retornado com sucesso.', dados[0], dados[1]);
        return resposta;
    }

    @ApiBearerAuth()
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Delete('/dac/delete')
    public async removerFilaDac(
        @Query('id') id: string
    ): Promise<any> {

        if (!id) {
            const resposta: Resposta = new Resposta('Erro ao deletar fila DAC, necessário envio da query id.');
            return resposta;
        }

        const dados: any[] = await this.dacService.excluirFila(id);


        const resposta: Resposta = new Resposta('Fila DAC deletada com Sucesso.', dados);
        return resposta;
    }


    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Post('/dac/adicionar')
    public async adicionarFilaDac(
        @Body() body?: any
    ): Promise<Resposta> {
        const dados: any[] = await this.dacService.adicionarFila(body);

        const resposta: Resposta = new Resposta('Fila DAC adicionada com sucesso.', dados);
        return resposta;
    }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Put('/dac/atualizar')
    public async atualizarFilaDac(
        @Query('id') id: string,
        @Body() body?: any
    ): Promise<Resposta> {
        const dados: any[] = await this.dacService.atualizarFila(id, body);

        const resposta: Resposta = new Resposta('Fila DAC atualizada com sucesso.', dados);
        return resposta;
    }
}
