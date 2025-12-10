import { Body, Controller, Get, Param, Post, Put, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiHeader, ApiParam, ApiQuery } from '@nestjs/swagger';
import { LogService, Resposta } from '@bbts/teya-webservice-node-lib';
import { EnderecoService } from 'src/business/endereco.service';

@Controller('endereco')
export class EnderecoController {

    constructor(private enderecoService: EnderecoService, private logService: LogService) { }

    @ApiBearerAuth()
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @ApiQuery({ name: 'uf', required: false})
    @Get('/uf')
    public async retornaTodasUf(@Query('uf') uf?: string): Promise<Resposta> {
        const dados: any = await this.enderecoService.retornaTodasUf(uf);

        const resposta: Resposta = new Resposta('Retorno de ufs.', dados);
        return resposta;
    }

    @ApiBearerAuth()
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @ApiQuery({ name: 'uf', required: false})
    @Get('/br/uf')
    public async retornaTodasUfBr(@Query('uf') uf?: string): Promise<Resposta> {
        const dados: any = await this.enderecoService.retornaTodasUfBr(uf);

        const resposta: Resposta = new Resposta('Retorno de ufs br.', dados);
        return resposta;
    }
    

    @ApiBearerAuth()
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/uf/por-ddr/:ddr')
    public async retornaUfPorDdr(@Param('ddr') ddr: number) {
        const dados = await this.enderecoService.retornaUfPorDdr(ddr);

        const resposta: Resposta = new Resposta('Retorno de uf buscando com ddr com sucesso.', dados);
        return resposta;
    }
}

