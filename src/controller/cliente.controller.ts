import { Body, Controller, Delete, Get, Post, Put, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiHeader } from '@nestjs/swagger';
import { ParametroWebphoneLimiteLicencaRequest } from './requests/parametro.webphone.limite.licenca';
import { LogService, Resposta } from '@bbts/teya-webservice-node-lib';
import { ClienteApiService } from 'src/business/cliente-api.service';

@Controller('cliente')
export class ClienteController {

    constructor(private clientesApiService: ClienteApiService, private logService: LogService) { }

    @Get('/sistemas')
    public async retornarSistemas(): Promise<Resposta> {
        const dados: any[] = await this.clientesApiService.retornarSistemas();

        const resposta: Resposta = new Resposta('Retorno de sistemas.', dados);
        return resposta;
    }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/clientes')
    public async retornarClientes(): Promise<Resposta> {
        const dados: any[] = await this.clientesApiService.retornarClientes();

        const resposta: Resposta = new Resposta('Retorno de clientes.', dados);
        return resposta;
    }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/servicos')
    public async retornarServicos(): Promise<Resposta> {
        const dados: any[] = await this.clientesApiService.retornarServicos();

        const resposta: Resposta = new Resposta('Retorno de servicos.', dados);
        return resposta;
    }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/dashboard')
    public async dashboard(@Query('ambiente') ambiente: string, @Query('sistema') sistema: string, @Query('servico') servico: string, @Query('cliente') cliente: number): Promise<Resposta> {
        const dados: any[] = await this.clientesApiService.dashboard(ambiente, sistema, servico, cliente);
        const resposta: Resposta = new Resposta('Retorno de dominios.', dados);
        return resposta;
    }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/buscarClientes')
    public async buscarTodosClientes(
        @Query('page') page: number = 1,
        @Query('limit') limit: number = 10,
        @Query('uuid') uuid?: string,
        @Query('ambiente') ambiente?: string,
        @Query('servicos') servicos?: string,
        @Query('sistema') sistema?: string,
        @Query('cliente') cliente?: string,
        @Query('url') url?: string,
    ): Promise<Resposta> {
        const dados: any[] = await this.clientesApiService.buscarTodosClientes(page, limit, uuid, ambiente, servicos, sistema, cliente, url);
        const resposta: Resposta = new Resposta('Retorno de dominios.', dados);
        return resposta;
    }

    @ApiBearerAuth()
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Delete('/deletarVariaveis')
    public async deletarVariaveis(
        @Body() body: any
    ): Promise<Resposta> {
        const {id} = body
        const dados: any[] = await this.clientesApiService.deletarVariaveis(id);
        const resposta: Resposta = new Resposta('Retorno de dominios.', dados);
        return resposta;
    }

    @ApiBearerAuth()
    @Put('/atualizarTodosCampos')
    public async atualizarTodosCampos(
        @Body() body: any
    ): Promise<Resposta> {

        const { uuid, nomeCliente, url, descricaoSistema, descricaoServico } = body;

        const dados: any[] = await this.clientesApiService.atualizarTodosCampos({ uuid, nomeCliente, url, descricaoSistema, descricaoServico });

        const resposta: Resposta = new Resposta('Retorno de clientes.', dados);
        return resposta;
    }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Put('/atualizarVars')
    public async atualizarVars(
        @Body() body: any
    ): Promise<Resposta> {

        const dados: any = await this.clientesApiService.atualizarVars(body);

        const resposta: Resposta = new Resposta('Retorno de clientes.', dados);
        return resposta;
    }


    @ApiBearerAuth()
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Post('criarVariaveis')
    public async criarVariaveis(
        @Body() body: any
    ): Promise<Resposta> {
        const dados: any = await this.clientesApiService.criarVariaveis(body);

        const resposta: Resposta = new Resposta('Retorno de clientes.', dados);
        return resposta;
    }

    @ApiBearerAuth()
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Post('parametro/licenca')
    public async parametroLicenca(
        @Body() body: ParametroWebphoneLimiteLicencaRequest
    ): Promise<Resposta> {
        const dados: any = await this.clientesApiService.parametroWebphoneLimiteLicenca(body)
        const resposta: Resposta = new Resposta('Retorno de clientes.', dados);
        return resposta;
    }

    @ApiBearerAuth()
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('parametro/licenca')
    public async RetornarParametroLicenca(): Promise<Resposta> {
        const dados: any = await this.clientesApiService.retornarParametroWebphoneLimiteLicenca()
        const resposta: Resposta = new Resposta('Retorno de clientes.', dados);
        return resposta;
    }

}

