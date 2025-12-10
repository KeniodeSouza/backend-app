import { Body, Controller, Get, Param, Post, Put, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiHeader } from '@nestjs/swagger';
import { LogService, Resposta } from '@bbts/teya-webservice-node-lib';
import { DashboardWebphoneService } from 'src/business/dashboard-webphone.service';

@Controller('dashboard/webphone')
export class DashboardWebphoneController {

    constructor(private dashboardWebphoneService: DashboardWebphoneService) { }

    @ApiBearerAuth()
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/')
    public async agruparGraficos(@Query('data-inicial') dataInicial: string, @Query('data-final') dataFinal: string): Promise<Resposta> {
        const dados: any[] = await this.dashboardWebphoneService.agruparGraficos(dataInicial, dataFinal);
          
        const resposta: Resposta = new Resposta('Retorno de dashboard log conexao webphone.', dados);
        return resposta;
    }

}

