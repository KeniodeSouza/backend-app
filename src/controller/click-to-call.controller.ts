import { Body, Controller, Get, Param, Post, Put, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiHeader, ApiParam, ApiQuery } from '@nestjs/swagger';
import { LogService, Resposta } from '@bbts/teya-webservice-node-lib';
import { ClickToCallService } from 'src/business/click-to-call.service';
import { ClickToCallChamadasRequest } from './requests/click-to-call-chamadas.request';

@Controller('click-to-call')
export class ClickToCallController {

    constructor(private clickToCallService: ClickToCallService, private logService: LogService) { }
 
    @ApiBearerAuth()
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/presence/:ramal')
    public async presence(@Param('ramal') ramal: string): Promise<Resposta> {
        const dados: any = await this.clickToCallService.presence(ramal);

        const resposta: Resposta = new Resposta('Presence retornado com sucesso', dados);
        return resposta;
    }

    @ApiBearerAuth()
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/pin')
    public async retornarPin(): Promise<Resposta> {
        const dados: any = await this.clickToCallService.retornarPin();

        const resposta: Resposta = new Resposta('Pin gerado com sucesso', dados);
        return resposta;
    }
    
    @ApiBearerAuth()
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Post('/login')
    public async login(@Body() clickToCallChamadasRequest: ClickToCallChamadasRequest): Promise<Resposta> {
        const dados: any[] = await this.clickToCallService.login(clickToCallChamadasRequest);

        const resposta: Resposta = new Resposta('Login realizado com sucesso', dados);
        return resposta;
    }
    
    @ApiBearerAuth()
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Post('/logout')
    public async logout(@Body() clickToCallChamadasRequest: ClickToCallChamadasRequest): Promise<Resposta> {
        const dados: any[] = await this.clickToCallService.logout(clickToCallChamadasRequest);

        const resposta: Resposta = new Resposta('Logout realizado com sucesso', dados);
        return resposta;
    }
    
    @ApiBearerAuth()
    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Post('/chamadas')
    public async chamadas(@Body() clickToCallChamadasRequest: ClickToCallChamadasRequest): Promise<Resposta> {
        const dados: any[] = await this.clickToCallService.chamadas(clickToCallChamadasRequest);

        const resposta: Resposta = new Resposta('Chamada realizada com sucesso', dados);
        return resposta;
    }
    
}

