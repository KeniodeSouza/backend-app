import { Body, Controller, Get, Param, Post, Put, Query } from '@nestjs/common';
import { DependenciaService } from 'src/business/dependencia.service';
import { ApiBearerAuth, ApiHeader } from '@nestjs/swagger';
import { LogService, Resposta } from '@bbts/teya-webservice-node-lib';

@Controller('dependencia')
export class DependenciaController {

    constructor(private dependenciaService: DependenciaService, private logService: LogService) { }

    @ApiBearerAuth()
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/')
    public async retornardependenciasPaginadas(
        @Query('page') page: number = 1,
        @Query('limit') limit: number = 10,
    ): Promise<Resposta> {
        const dados: any[] = await this.dependenciaService.retornaTodasDependencia(page, limit);

        const resposta: Resposta = new Resposta('Retorno de dependencias.', dados);
        return resposta;
    }

    @ApiBearerAuth()
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/filtrar')
    public async retornardependencias(
        @Query('prefixo') prefixo: string,
        @Query('sb') sb: string,
        @Query('page') page: number = 1,
        @Query('limit') limit: number = 10,
        @Query('uor') uor?: string,
        @Query('uf') uf?: string,
        @Query('nome') nome?: string,
    ): Promise<Resposta> {
        const dados: any[] = await this.dependenciaService.retornaTodasDependenciaFiltrar(page, limit, uor, uf, nome, prefixo, sb);

        const resposta: Resposta = new Resposta('Retorno de dependencias.', dados);
        return resposta;
    }

    @ApiBearerAuth()
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/uor/:uor')
    public async retornarDependenciasPorUor(
        @Param('uor') uor: string
    ): Promise<Resposta> {
        const dados: any = await this.dependenciaService.retornarDependenciasPorUor(uor);

        const resposta: Resposta = new Resposta('Retorno de dependencias.', [dados]);
        return resposta;
    }

    @ApiBearerAuth()
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/:dependencia')
    public async retornarDependenciasPorNome(
        @Param('dependencia') dependencia: string
    ): Promise<Resposta> {
        const dados: any[] = await this.dependenciaService.retornarDependenciasPorNome(dependencia);

        const resposta: Resposta = new Resposta('Retorno de dependencias.', dados);
        return await resposta;
    }


    @ApiBearerAuth()
    @Put('/')
    public async atualizarDependenciaPorUOr(
        @Body() body: any
    ): Promise<Resposta> {
        const dados: any[] = await this.dependenciaService.atualizarDependenciaPorUor(body?.emailResponsavel, body?.uor, body?.descricao, body?.sb, body?.prefixo, body?.responsavel);

        const resposta: Resposta = new Resposta('Retorno de dependencias.', dados);
        return await resposta;
    }

    @ApiBearerAuth()
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Post("/")
    public async criarDependenciaPorUor(
        @Body() criarDependencia: any,
    ): Promise<any> {
        const dados: any = await this.dependenciaService.criarDependenciaPorUor(criarDependencia?.emailResponsavel, criarDependencia?.uor, criarDependencia?.descricao, criarDependencia?.sb, criarDependencia?.prefixo, criarDependencia?.responsavel);
        
        return await dados;
    }


    @ApiBearerAuth()
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/id/:id')
    public async retornarDependenciasPorId(
        @Param('id') id: string
    ): Promise<Resposta> {
        const dados: any[] = await this.dependenciaService.retornarDependenciasPorId(id);

        const resposta: Resposta = new Resposta('Retorno de dependencias.', dados);
        return resposta;
    }


}

