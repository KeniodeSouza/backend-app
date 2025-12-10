import { Resposta } from "@bbts/teya-webservice-node-lib";
import { Body, Controller, Get, Param, Post, Put, Query } from "@nestjs/common";
import { ApiBearerAuth, ApiHeader } from "@nestjs/swagger";
import { RedePvvService } from "src/business/rede-pvv.service";
import { CentralDTO, RedeDTO } from "./requests/telefonia-distribuido/rede-pvv.dto";

@ApiBearerAuth()
@ApiHeader({ name: 'x-cliente-uuid', required: true })
@Controller('rede-pvv')
export class RedePvvController {

    constructor(private service: RedePvvService){ }

    @Get('/central/uor/:uor')
    public async retornarCentralPorUor(@Param('uor') uor: number): Promise<Resposta> {
        const dados = await this.service.retornarCentralPorUor(uor)
        return new Resposta('Retorno de dados central pvv com sucesso', dados)
    }

    @Post('/central/uor/:uor')
    public async salvar(@Body() request: CentralDTO, @Param('uor') uor: number): Promise<Resposta> {
        const dados = await this.service.salvarCentral(request, uor)
        return new Resposta('Dados central pvv salvos com sucesso', [])
    }

    @Get('/rede/uor/:uor')
    public async retornarRedesPorUor(
        @Param('uor') uor: number,                     
        @Query('pagina') pagina: number = 1,
        @Query('tamanho') tamanho: number = 10
    ): Promise<Resposta> {
        const dados = await this.service.retornarRedesPorUor(uor, pagina, tamanho)
        return new Resposta('Retorno de dados redes e faixas com sucesso', dados.lista, dados.paginacao)
    }

    @Post('/rede')
    public async cadastrarRede(@Body() request: RedeDTO): Promise<Resposta> {
        const dados = await this.service.cadastrarRede(request)
        return new Resposta('Dados de redes e faixas cadastrados com sucesso', [])
    }

    @Put('/rede/:id')
    public async editarRede(@Body() request: RedeDTO, @Param('id') id: number): Promise<Resposta> {
        const dados = await this.service.editarRede(id, request);
        return new Resposta('Dados de redes e faixas editados com sucesso', [])
    }

}