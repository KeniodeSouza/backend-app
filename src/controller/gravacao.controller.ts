import { LogService, Resposta } from "@bbts/teya-webservice-node-lib";
import { Controller, Get, Param, ParseIntPipe, Query, Req } from "@nestjs/common";
import { ApiHeader } from "@nestjs/swagger";
import { GravacaoService } from "src/business/gravacao.service";
import { FastifyRequest } from 'fastify';
import { SituacaoAudioEnum } from "src/model/enums/situacao-audio.enum";

@Controller('gravacao')
export class GravacaoController {

    constructor(private service: GravacaoService, private logService: LogService) { }

    @ApiHeader({name: 'x-cliente-uuid', required: true})
    @Get('/dados')
    public async retornarGravacaoCentralizado(       
        @Req() req: FastifyRequest, 
        @Query('pagina') pagina: number,
        @Query('tamanho') tamanho: number,
        @Query('data') data: string,
        @Query('uor') uor: string,
        @Query('situacao') situacao: SituacaoAudioEnum
    ){
        const dados: any = await this.service.retornarDadosGravacoes(pagina, tamanho, data, uor, situacao);

        const resposta: Resposta = new Resposta('Dados de audio retornados com sucesso', dados.lista, dados.paginacao);
        return resposta;
    }
    
    @ApiHeader({name: 'x-cliente-uuid', required: true})
    @Get('/log/:id')
    public async buscarPorArquivoAudio(
        @Query('pagina') pagina: number,
        @Query('tamanho') tamanho: number,
        @Param('id', new ParseIntPipe()) id: number
    ){
        const dados: any = await this.service.buscarPorArquivoAudio(id, pagina, tamanho);

        const resposta: Resposta = new Resposta('Dados de logs de audio retornados com sucesso', dados.lista, dados.paginacao);
        return resposta;
    }
}