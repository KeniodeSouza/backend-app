import { Resposta, StatusResposta } from "@bbts/teya-webservice-node-lib";
import { Body, Controller, Get, Put, Query } from "@nestjs/common";
import { ApiHeader } from "@nestjs/swagger";
import { TelefoniaDistribuidoPresenceQueryDto } from "./requests/telefonia-distribuido/telefonia-distribuido-presence-query.dto";
import { TelefoniaDistribuidoClickToCallBodyDto } from "./requests/telefonia-distribuido/telefonia-distribuido-click-to-call-body.dto";
import { TelefoniaDistribuidoLoginBodyDto } from "./requests/telefonia-distribuido/telefonia-distribuido-login-body.dto";
import { TelefoniaDistribuidoBusiness } from "src/business/telefonia-distribuido.business";
import { TelefoniaDistribuidoLogoffBodyDto } from "./requests/telefonia-distribuido/telefonia-distribuido-logoff-body.dto";

@Controller('telefonia-distribuido')
export class TelefoniaDistribuidoController {
    constructor(private business: TelefoniaDistribuidoBusiness) { }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/presence')
    public async presence(@Query() query: TelefoniaDistribuidoPresenceQueryDto): Promise<Resposta> {
        const resposta = await this.business.presence(query)
        return new Resposta('Presence realizado com sucesso', [resposta], null, new StatusResposta(true, 200, '/telefonia-distribuido/presence', 'Status recuperado com sucesso'))
    }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Put('/click-to-call')
    public async clickToCall(@Body() body: TelefoniaDistribuidoClickToCallBodyDto): Promise<Resposta> {
        const resposta = await this.business.clickToCall(body)
        return new Resposta('Click to call realizado com sucesso', [resposta], null, new StatusResposta(true, 200, '/telefonia-distribuido/click-to-call', 'Status recuperado com sucesso'))
    }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Put('/login')
    public async login(@Body() body: TelefoniaDistribuidoLoginBodyDto): Promise<Resposta> {
        const resposta = await this.business.login(body)
        return new Resposta('Login realizado com sucesso', [resposta], null, new StatusResposta(true, 200, '/telefonia-distribuido/login', 'Status recuperado com sucesso'))
    }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Put('/logoff')
    public async logoff(@Body() body: TelefoniaDistribuidoLogoffBodyDto): Promise<Resposta> {
        const resposta = await this.business.logoff(body)
        return new Resposta('Logoff realizado com sucesso', [resposta], null, new StatusResposta(true, 200, '/telefonia-distribuido/logoff', 'Status recuperado com sucesso'))
    }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/pin')
    public async pin(): Promise<Resposta> {
        const resposta = await this.business.pin()
        return new Resposta('PIN gerado com sucesso', [resposta], null, new StatusResposta(true, 200, '/telefonia-distribuido/pin', 'Pin recuperado com sucesso'))
    }

    @ApiHeader({ name: 'x-cliente-uuid', required: true })
    @Get('/actionId')
    public async actionId(): Promise<Resposta> {
        const resposta = await this.business.actionId()
        return new Resposta('Action ID gerado com sucesso', [resposta], null, new StatusResposta(true, 200, '/telefonia-distribuido/actionId', 'Action ID recuperado com sucesso'))
    }
}