import { Body, Controller, Delete, Get, Param, Post, Put, Query } from "@nestjs/common";
import { GatewayService } from "src/business/gateway.service";
import { GatewayRequest } from "./requests/gateway.request";
import { ApiHeader } from "@nestjs/swagger";
import { LogService, Resposta } from "@bbts/teya-webservice-node-lib";

@Controller('telefonia')
export class GatewayController {

    constructor(private gatewayService: GatewayService, private logService: LogService) { }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/gateway/pabx')
    public async retornarGateway(
        @Query('pagina') pagina: number = 1,
        @Query('tamanho') tamanho: number = 10,
        @Query('tronco') tronco: string = "",
        @Query('id') id: string = "",
        @Query('gateway_uuid') gateway_uuid: string = "",
        @Query('register') register: boolean = null,
        @Query('enabled') enabled: boolean = null,
    ): Promise<Resposta> {
        const dados: any[] = await this.gatewayService.retornarGateway(pagina, tamanho, tronco, id, gateway_uuid, register, enabled);

        const resposta: Resposta = new Resposta('Retorno de telefonia centralizado.', dados[0], dados[1]);
        return resposta;
    }


    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/gateway/proxy')
    public async retornarGatewayProxy(
        @Query('pagina') pagina: number = 1,
        @Query('tamanho') tamanho: number = 10,
        @Query('tronco') tronco: string = "",
        @Query('id') id: string = "",
        @Query('gateway_uuid') gateway_uuid: string = "",
        @Query('register') register: boolean = null,
        @Query('enabled') enabled: boolean = null,
    ): Promise<Resposta> {
        const dados: any[] = await this.gatewayService.retornarGatewayProxy(pagina, tamanho, tronco, id, gateway_uuid, register, enabled);

        const resposta: Resposta = new Resposta('Retorno de telefonia centralizado.', dados[0], dados[1]);
        return resposta;
    }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/gateway/pabx/:tronco')
    public async retornarGatewayTronco(
        @Param('tronco') tronco: string,
    ): Promise<Resposta> {
        const dados: any[] = await this.gatewayService.retornarGatewayTronco(tronco);

        const resposta: Resposta = new Resposta('Retorno de telefonia centralizado.', dados);
        return resposta;
    }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Put('/gateway/pabx/:id/ativar')
    public async ativarGatewayTronco(
        @Param('id') id: string,
    ): Promise<Resposta> {
        const dados: any[] = await this.gatewayService.ativarGatewayTronco(id);

        const resposta: Resposta = new Resposta('Retorno de telefonia centralizado.', dados);
        return resposta;
    }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Put('/gateway/pabx/:id/desativar')
    public async desativarGatewayTronco(
        @Param('id') id: string,
    ): Promise<Resposta> {
        const dados: any[] = await this.gatewayService.desativarGatewayTronco(id);

        const resposta: Resposta = new Resposta('Retorno de telefonia centralizado.', dados);
        return resposta;
    }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Put('/gateway/pabx/:id/atualizar')
    public async atualizarGatewayPabx(
        @Param('id') id: string,
        @Body() gatewayRequest: GatewayRequest,
    ): Promise<Resposta> {
        const dados: any[] = await this.gatewayService.atualizarGatewayPabx(id, gatewayRequest);

        const resposta: Resposta = new Resposta('Retorno de telefonia centralizado.', dados);
        return resposta;
    }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Put('/gateway/proxy/:id/atualizar')
    public async atualizarGatewayProxy(
        @Param('id') id: string,
        @Body() gatewayRequest: GatewayRequest,
    ): Promise<Resposta> {
        const dados: any[] = await this.gatewayService.atualizarGatewayProxy(id, gatewayRequest);

        const resposta: Resposta = new Resposta('Retorno de telefonia centralizado.', dados);
        return resposta;
    }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Post('/gateway/pabx/cadastrar')
    public async cadastrarGatewayPabx(
        @Body() gatewayRequest: GatewayRequest,
    ): Promise<Resposta> {
        const dados: any[] = await this.gatewayService.cadastrarGatewayPabx(gatewayRequest);

        const resposta: Resposta = new Resposta('Retorno de telefonia centralizado.', dados);
        return resposta;
    }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Post('/gateway/proxy/cadastrar')
    public async cadastrarGatewayProxy(
        @Body() gatewayRequest: GatewayRequest,
    ): Promise<Resposta> {
        const dados: any[] = await this.gatewayService.cadastrarGatewayProxy(gatewayRequest);

        const resposta: Resposta = new Resposta('Retorno de telefonia centralizado.', dados);
        return resposta;
    }


    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/gateway/pabx/:id/consultar')
    public async consultarGatewayPabx(
        @Param('id') id: string,
    ): Promise<Resposta> {
        const dados: any[] = await this.gatewayService.consultarGatewayPabx(id);

        const resposta: Resposta = new Resposta('Retorno de telefonia centralizado.', dados[0], dados[1]);
        return resposta;
    }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/gateway/proxy/:id/consultar')
    public async consultarGatewayProxy(
        @Param('id') id: string,
    ): Promise<Resposta> {
        const dados: any[] = await this.gatewayService.consultarGatewayProxy(id);

        const resposta: Resposta = new Resposta('Retorno de telefonia centralizado.', dados[0], dados[1]);
        return resposta;
    }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/sip')
    public async listarSipProfiles(): Promise<Resposta> {
        const dados: any[] = await this.gatewayService.listarSipProfiles();

        const resposta: Resposta = new Resposta('Retorno de telefonia centralizado.', dados);
        return resposta;
    }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Put('/gateway/pabx/:id/parar')
    public async pararGatewayTronco(
        @Param('id') id: string,
    ): Promise<Resposta> {
        const dados: any[] = await this.gatewayService.pararGatewayTronco(id);

        const resposta: Resposta = new Resposta('Retorno de telefonia centralizado.', dados);
        return resposta;
    }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Put('/gateway/proxy/:id/parar')
    public async pararGatewayProxyTronco(
        @Param('id') id: string,
    ): Promise<Resposta> {
        const dados: any[] = await this.gatewayService.pararGatewayTronco(id);

        const resposta: Resposta = new Resposta('Retorno de telefonia centralizado.', dados);
        return resposta;
    }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Put('/gateway/pabx/:id/iniciar')
    public async iniciarGatewayTronco(
        @Param('id') id: string,
    ): Promise<Resposta> {
        const dados: any[] = await this.gatewayService.iniciarGatewayTronco(id);

        const resposta: Resposta = new Resposta('Retorno de telefonia centralizado.', dados);
        return resposta;
    }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Put('/gateway/proxy/:id/iniciar')
    public async iniciarGatewayProxyTronco(
        @Param('id') id: string,
    ): Promise<Resposta> {
        const dados: any[] = await this.gatewayService.iniciarGatewayTronco(id);

        const resposta: Resposta = new Resposta('Retorno de telefonia centralizado.', dados);
        return resposta;
    }


    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Delete('/gateway/pabx/:id/remover')
    public async removerGatewayPabx(
        @Param('id') id: string,
    ): Promise<Resposta> {
        const dados: any[] = await this.gatewayService.removerGatewayPabx(id);

        const resposta: Resposta = new Resposta('Retorno de telefonia centralizado.', dados);
        return resposta;
    }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Delete('/gateway/proxy/:id/remover')
    public async removerGatewayProxy(
        @Param('id') id: string,
    ): Promise<Resposta> {
        const dados: any[] = await this.gatewayService.removerGatewayProxy(id);

        const resposta: Resposta = new Resposta('Retorno de telefonia centralizado.', dados);
        return resposta;
    }
}