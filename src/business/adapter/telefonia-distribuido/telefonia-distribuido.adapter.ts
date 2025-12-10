import { Injectable } from "@nestjs/common";
import { TelefoniaDistribuidoPresenceQueryDto } from "src/controller/requests/telefonia-distribuido/telefonia-distribuido-presence-query.dto";
import { AmbienteService, ConexaoAdapter, Resposta } from "@bbts/teya-webservice-node-lib";
import { AdapterTelefoniaDistribuidoPresenceResponse } from "./response/adapter-telefonia-distribuido-presence.response";
import { AdapterTelefoniaDistribuidoPresenceRequest } from "./request/adapter-telefonia-distribuido-presence.request";
import { AdapterTelefoniaDistribuidoClickToCallRequest } from "./request/adapter-telefonia-distribuido-click-to-call.request";
import { AdapterTelefoniaDistribuidoClickToCallResponse } from "./response/adapter-telefonia-distribuido-click-to-call.response";
import { AdapterTelefoniaDistribuidoLoginRequest } from "./request/adapter-telefonia-distribuido-login.request";
import { AdapterTelefoniaDistribuidoLogoffRequest } from "./request/adapter-telefonia-distribuido-logoff.request";
import { AdapterTelefoniaDistribuidoLoginResponse } from "./response/adapter-telefonia-distribuido-login.response";
import { AdapterTelefoniaDistribuidoLogoffResponse } from "./response/adapter-telefonia-distribuido-logoff.response";
import { TelefoniaDistribuidoClickToCallBodyDto } from "src/controller/requests/telefonia-distribuido/telefonia-distribuido-click-to-call-body.dto";
import { TelefoniaDistribuidoLoginBodyDto } from "src/controller/requests/telefonia-distribuido/telefonia-distribuido-login-body.dto";
import { TelefoniaDistribuidoLogoffBodyDto } from "src/controller/requests/telefonia-distribuido/telefonia-distribuido-logoff-body.dto";
import { AdapterTelefoniaDistribuidoPinResponse } from "./response/adapter-telefonia-distribuido-pin.response";

@Injectable()
export class TelefoniaDistribuidoAdapter {
    constructor(private ambienteService: AmbienteService, private conexaoAdapter: ConexaoAdapter) { }

    public async presence(query: TelefoniaDistribuidoPresenceQueryDto): Promise<AdapterTelefoniaDistribuidoPresenceResponse> {
        const dadosRequest: AdapterTelefoniaDistribuidoPresenceRequest = { origemMatricula: query.origemMatricula, origemRamal: query.origemRamal, actionId: query.actionId}

        const url = `${this.getTelefoniaDistribuidoHost()}/voz-video/presence?actionId=${dadosRequest.actionId}&origemMatricula=${dadosRequest.origemMatricula}&origemRamal=${dadosRequest.origemRamal}`

        const resposta: Resposta = await this.conexaoAdapter.sendGet(url, '', {}, dadosRequest)

        return resposta.lista[0] as AdapterTelefoniaDistribuidoPresenceResponse
    }

    public async clickToCall(body: TelefoniaDistribuidoClickToCallBodyDto): Promise<AdapterTelefoniaDistribuidoClickToCallResponse> {
        const url = `${this.getTelefoniaDistribuidoHost()}/voz-video/click-to-call`

        const dadosRequest: AdapterTelefoniaDistribuidoClickToCallRequest = {
            origemMatricula: body.origemMatricula,
            origemRamal: body.origemRamal,
            destinoNumero: body.destinoNumero,
            actionId: body.actionId
        }

        const dadosResponse: Resposta = await this.conexaoAdapter.sendPut(url, '', {}, dadosRequest)

        return dadosResponse.lista[0] as AdapterTelefoniaDistribuidoClickToCallResponse
    }

    public async login(body: TelefoniaDistribuidoLoginBodyDto): Promise<AdapterTelefoniaDistribuidoLoginResponse> {
        const url = `${this.getTelefoniaDistribuidoHost()}/voz-video/login`

        const dadosRequest: AdapterTelefoniaDistribuidoLoginRequest = {
            origemMatricula: body.origemMatricula,
            origemRamal: body.origemRamal,
            origemPin: body.origemPin,
            actionId: body.actionId
        }

        const dadosResponse: Resposta = await this.conexaoAdapter.sendPut(url, '', {}, dadosRequest)

        return dadosResponse.lista[0] as AdapterTelefoniaDistribuidoLoginResponse
    }

    public async logoff(body: TelefoniaDistribuidoLogoffBodyDto): Promise<AdapterTelefoniaDistribuidoLogoffResponse> {
        const url = `${this.getTelefoniaDistribuidoHost()}/voz-video/logoff`

        const dadosRequest: AdapterTelefoniaDistribuidoLogoffRequest = {
            origemMatricula: body.origemMatricula,
            origemRamal: body.origemRamal,
            actionId: body.actionId
        }

        const dadosResponse: Resposta = await this.conexaoAdapter.sendPut(url, '', {}, dadosRequest)

        return dadosResponse.lista[0] as AdapterTelefoniaDistribuidoLogoffResponse
    }

    public async pin(): Promise<AdapterTelefoniaDistribuidoPinResponse> {
        const url = `${this.getTelefoniaDistribuidoHost()}/voz-video/pin`

        const dadosResponse: Resposta = await this.conexaoAdapter.sendGet(url)

        return dadosResponse.lista[0] as AdapterTelefoniaDistribuidoPinResponse
    }

    public async actionId(): Promise<AdapterTelefoniaDistribuidoPinResponse> {
        const url = `${this.getTelefoniaDistribuidoHost()}/voz-video/actionId`

        const dadosResponse: Resposta = await this.conexaoAdapter.sendGet(url)

        return dadosResponse.lista[0] as AdapterTelefoniaDistribuidoPinResponse
    }

    private getTelefoniaDistribuidoHost(): string {
        return this.ambienteService.get('WEBSERVICE_TELEFONIA_API')
    }
}